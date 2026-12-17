# -*- coding: utf-8 -*-
"""Build the recorded audio for the letters unit: one MP3 sprite per language,
plus letters-times.json and the JS data tables."""
import asyncio, json, os, subprocess, wave
import edge_tts
from letters_data import AR_LETTERS, EN_LETTERS, AR_PARTS, EN_PARTS, build_lines

OUT = "/tmp/kg2/lbuild"
RAW = os.path.join(OUT, "raw")
WAV = os.path.join(OUT, "wav")
SITE = "/tmp/kg2/site"

HEAD_PAD = 0.12
TAIL_PAD = 0.26
SR = 24000
SEM = asyncio.Semaphore(3)

VOICES = {
    "ar": {"voice": "ar-EG-SalmaNeural", "rate": "-10%"},
    "en": {"voice": "en-US-AvaNeural", "rate": "-10%"},
}


async def one(lang, cid, text):
    path = os.path.join(RAW, f"{lang}_{cid}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 500:
        return
    for attempt in range(3):
        try:
            async with SEM:
                c = edge_tts.Communicate(text, VOICES[lang]["voice"], rate=VOICES[lang]["rate"])
                await c.save(path)
            if os.path.getsize(path) > 500:
                return
        except Exception:
            await asyncio.sleep(2.0 * (attempt + 1))
    raise RuntimeError(f"failed: {lang}/{cid}")


def to_wav(lang, cid):
    src = os.path.join(RAW, f"{lang}_{cid}.mp3")
    dst = os.path.join(WAV, f"{lang}_{cid}.wav")
    af = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,"
          "areverse,"
          "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,"
          "areverse,volume=3dB,alimiter=limit=0.95,aresample=24000")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", af,
                    "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", dst], check=True)
    return dst


def read_wav(path):
    with wave.open(path, "rb") as w:
        return w.readframes(w.getnframes())


def build_lang(lang, lines):
    ids = list(lines.keys())
    print(f"[{lang}] {len(ids)} lines", flush=True)

    async def run_all():
        await asyncio.gather(*[one(lang, cid, lines[cid]) for cid in ids])
    asyncio.run(run_all())

    times, blocks, pos = {}, [], 0
    head = b"\x00\x00" * int(HEAD_PAD * SR)
    tail = b"\x00\x00" * int(TAIL_PAD * SR)
    for cid in ids:
        pcm = read_wav(to_wav(lang, cid))
        block = head + pcm + tail
        times[cid] = [round(pos / SR * 1000), round(len(block) / 2 / SR * 1000), lines[cid]]
        blocks.append(block)
        pos += len(block) // 2

    sprite_wav = os.path.join(OUT, f"{lang}.wav")
    with wave.open(sprite_wav, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(b"".join(blocks))

    out_mp3 = os.path.join(SITE, f"letters-{lang}.mp3")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", sprite_wav, "-c:a", "libmp3lame",
                    "-b:a", "48k", "-ar", "24000", "-ac", "1", "-write_xing", "1", out_mp3], check=True)
    print(f"[{lang}] sprite {os.path.getsize(out_mp3)/1024:.0f} KB, {pos/SR:.1f}s", flush=True)
    return times


def js_tables():
    def rows(letters):
        return ",\n".join(
            '{"ch":%s,"name":%s,"sound":%s,"word":%s,"emoji":%s}' % (
                json.dumps(ch, ensure_ascii=False), json.dumps(name, ensure_ascii=False),
                json.dumps(sound, ensure_ascii=False), json.dumps(word, ensure_ascii=False),
                json.dumps(em, ensure_ascii=False))
            for (ch, name, sound, word, em) in letters)

    def parts(ps):
        return ",\n".join('{"label":%s,"from":%d,"to":%d}' % (json.dumps(l, ensure_ascii=False), a, b)
                          for (l, a, b) in ps)

    return (
        "var LETTERS = {\n  ar: [\n" + rows(AR_LETTERS) + "\n  ],\n  en: [\n" + rows(EN_LETTERS) + "\n  ]\n};\n\n"
        "var PARTS = {\n  ar: [\n" + parts(AR_PARTS) + "\n  ],\n  en: [\n" + parts(EN_PARTS) + "\n  ]\n};\n"
    )


def main():
    for d in (RAW, WAV):
        os.makedirs(d, exist_ok=True)
    ar, en = build_lines()
    t_ar = build_lang("ar", ar)
    t_en = build_lang("en", en)
    with open(os.path.join(SITE, "letters-times.json"), "w", encoding="utf-8") as f:
        json.dump({"ar": t_ar, "en": t_en}, f, ensure_ascii=False, separators=(",", ":"))
    with open("/tmp/kg2/src/parts/L0.js", "w", encoding="utf-8") as f:
        f.write(js_tables())
    print("done", os.path.getsize(os.path.join(SITE, "letters-times.json")))


if __name__ == "__main__":
    main()
