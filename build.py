# -*- coding: utf-8 -*-
"""Build the recorded audio for the KG2 lesson: one MP3 sprite per language
plus times.json with [start_ms, dur_ms] for every line."""
import asyncio, json, os, subprocess, sys, wave, shutil
import edge_tts
from lines import AR, EN, VOICES

OUT = "/tmp/kg2/build"
RAW = os.path.join(OUT, "raw")
WAV = os.path.join(OUT, "wav")
SITE_AUDIO = "/tmp/kg2/site/audio"

HEAD_PAD = 0.12   # seconds of silence before each clip
TAIL_PAD = 0.28   # seconds after each clip (gap)
SR = 24000
SEM = asyncio.Semaphore(3)


async def one(lang, cid, text):
    path = os.path.join(RAW, f"{lang}_{cid}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 800:
        return
    for attempt in range(3):
        try:
            async with SEM:
                c = edge_tts.Communicate(text, VOICES[lang]["voice"], rate=VOICES[lang]["rate"])
                await c.save(path)
            if os.path.getsize(path) > 800:
                return
        except Exception as e:
            await asyncio.sleep(2.0 * (attempt + 1))
    raise RuntimeError(f"failed: {lang}/{cid}")


def to_wav(lang, cid):
    src = os.path.join(RAW, f"{lang}_{cid}.mp3")
    dst = os.path.join(WAV, f"{lang}_{cid}.wav")
    af = (
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,"
        "areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,"
        "areverse,"
        "volume=3dB,alimiter=limit=0.95,aresample=24000"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", src, "-af", af,
         "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", dst],
        check=True,
    )
    return dst


def read_wav(path):
    with wave.open(path, "rb") as w:
        assert w.getframerate() == SR and w.getnchannels() == 1, path
        return w.readframes(w.getnframes())


def build_lang(lang, lines):
    ids = list(lines.keys())
    print(f"[{lang}] {len(ids)} lines", flush=True)
    # sequential-ish async run with semaphore
    async def run_all():
        await asyncio.gather(*[one(lang, cid, lines[cid]) for cid in ids])
    asyncio.run(run_all())

    times = {}
    blocks = []
    pos = 0  # samples
    head = b"\x00\x00" * int(HEAD_PAD * SR)
    tail = b"\x00\x00" * int(TAIL_PAD * SR)
    for cid in ids:
        wav = to_wav(lang, cid)
        pcm = read_wav(wav)
        block = head + pcm + tail
        times[cid] = [round(pos / SR * 1000), round(len(block) / 2 / SR * 1000), lines[cid]]
        blocks.append(block)
        pos += len(block) // 2

    sprite_wav = os.path.join(OUT, f"{lang}.wav")
    with wave.open(sprite_wav, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(b"".join(blocks))

    os.makedirs(SITE_AUDIO, exist_ok=True)
    sprite_mp3 = os.path.join(SITE_AUDIO, f"{lang}.mp3")
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", sprite_wav, "-c:a", "libmp3lame",
         "-b:a", "48k", "-ar", "24000", "-ac", "1", "-write_xing", "1", sprite_mp3],
        check=True,
    )
    total = os.path.getsize(sprite_mp3)
    print(f"[{lang}] sprite {total/1024:.0f} KB, {pos/SR:.1f}s, {len(ids)} clips", flush=True)
    return times, total


def main():
    for d in (RAW, WAV, SITE_AUDIO):
        os.makedirs(d, exist_ok=True)
    t_ar, s_ar = build_lang("ar", AR)
    t_en, s_en = build_lang("en", EN)
    out = {"ar": t_ar, "en": t_en}
    with open(os.path.join(SITE_AUDIO, "times.json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(f"TOTAL {(s_ar+s_en)/1024:.0f} KB")
    # also write the spoken text map for the on-screen caption fallback
    with open(os.path.join(OUT, "say.json"), "w", encoding="utf-8") as f:
        json.dump({"ar": AR, "en": EN}, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
