# -*- coding: utf-8 -*-
"""Unit 2 — the letters. Arabic alphabet and English alphabet, in short parts.
One source for: the audio lines, the on-screen data and the JS tables."""

# ch, name (as spoken), sound (as spoken), word, emoji
AR_LETTERS = [
    ("أ", "ألف", "أَ", "أرنب", "🐰"),
    ("ب", "باء", "بَ", "بطة", "🦆"),
    ("ت", "تاء", "تَ", "تفاحة", "🍎"),
    ("ث", "ثاء", "ثَ", "ثعلب", "🦊"),
    ("ج", "جيم", "جَ", "جمل", "🐪"),
    ("ح", "حاء", "حَ", "حصان", "🐴"),
    ("خ", "خاء", "خَ", "خروف", "🐑"),
    ("د", "دال", "دَ", "دب", "🐻"),
    ("ذ", "ذال", "ذَ", "ذرة", "🌽"),
    ("ر", "راء", "رَ", "راديو", "📻"),
    ("ز", "زاي", "زَ", "زرافة", "🦒"),
    ("س", "سين", "سَ", "سمكة", "🐟"),
    ("ش", "شين", "شَ", "شمس", "☀️"),
    ("ص", "صاد", "صَ", "صقر", "🦅"),
    ("ض", "ضاد", "ضَ", "ضفدع", "🐸"),
    ("ط", "طاء", "طَ", "طماطم", "🍅"),
    ("ظ", "ظاء", "ظَ", "ظرف", "✉️"),
    ("ع", "عين", "عَ", "عنب", "🍇"),
    ("غ", "غين", "غَ", "غزال", "🦌"),
    ("ف", "فاء", "فَ", "فيل", "🐘"),
    ("ق", "قاف", "قَ", "قمر", "🌙"),
    ("ك", "كاف", "كَ", "كتاب", "📖"),
    ("ل", "لام", "لَ", "ليمون", "🍋"),
    ("م", "ميم", "مَ", "موز", "🍌"),
    ("ن", "نون", "نَ", "نحلة", "🐝"),
    ("ه", "هاء", "هَ", "هاتف", "📱"),
    ("و", "واو", "وَ", "وردة", "🌹"),
    ("ي", "ياء", "يَ", "يد", "✋"),
]

# ch, name spoken phonetically, sound spoken, word, emoji
EN_LETTERS = [
    ("A", "ay", "ah", "apple", "🍎"),
    ("B", "bee", "buh", "ball", "⚽"),
    ("C", "see", "kuh", "cat", "🐱"),
    ("D", "dee", "duh", "dog", "🐶"),
    ("E", "ee", "eh", "egg", "🥚"),
    ("F", "ef", "fuh", "fish", "🐟"),
    ("G", "jee", "guh", "goat", "🐐"),
    ("H", "aitch", "huh", "hat", "🎩"),
    ("I", "eye", "ih", "ice cream", "🍦"),
    ("J", "jay", "juh", "jeep", "🚙"),
    ("K", "kay", "kuh", "key", "🔑"),
    ("L", "el", "luh", "lion", "🦁"),
    ("M", "em", "muh", "moon", "🌙"),
    ("N", "en", "nuh", "nose", "👃"),
    ("O", "oh", "aw", "orange", "🍊"),
    ("P", "pee", "puh", "pencil", "✏️"),
    ("Q", "cue", "kwuh", "queen", "👑"),
    ("R", "ar", "ruh", "rabbit", "🐰"),
    ("S", "ess", "suh", "sun", "☀️"),
    ("T", "tee", "tuh", "tree", "🌳"),
    ("U", "you", "uh", "umbrella", "☂️"),
    ("V", "vee", "vuh", "van", "🚐"),
    ("W", "double-you", "wuh", "water", "💧"),
    ("X", "ex", "ks", "xylophone", "🎶"),
    ("Y", "why", "yuh", "yellow", "🟡"),
    ("Z", "zee", "zuh", "zebra", "🦓"),
]

AR_PARTS = [
    ("الجزء الأول", 0, 7),
    ("الجزء التاني", 7, 14),
    ("الجزء التالت", 14, 21),
    ("الجزء الرابع", 21, 28),
]
EN_PARTS = [
    ("Part one", 0, 7),
    ("Part two", 7, 14),
    ("Part three", 14, 21),
    ("Part four", 21, 26),
]


def ar_part_line(a, b):
    names = [l[1] for l in AR_LETTERS[a:b]]
    return "يلا نتعلم: " + "، ".join(names) + "."


def en_part_line(a, b):
    names = [l[1] for l in EN_LETTERS[a:b]]
    return "Let's learn: " + ", ".join(names) + "."


def build_lines():
    ar, en = {}, {}
    ar["menu"] = "دوس على الحروف. اختار جزء ويلا نبدأ."
    en["menu"] = "Letters. Pick a part and let's start."
    for i, (ch, name, sound, word, em) in enumerate(AR_LETTERS):
        ar["n_ar_%d" % i] = name
        ar["s_ar_%d" % i] = sound + "، " + sound
        ar["w_ar_%d" % i] = word
    for i, (ch, name, sound, word, em) in enumerate(EN_LETTERS):
        en["n_en_%d" % i] = name
        en["s_en_%d" % i] = sound + ", " + sound
        en["w_en_%d" % i] = word
    for k, (label, a, b) in enumerate(AR_PARTS):
        ar["p_ar_%d" % k] = ar_part_line(a, b)
    for k, (label, a, b) in enumerate(EN_PARTS):
        en["p_en_%d" % k] = en_part_line(a, b)
    ar.update({
        "g1": "دوس على الحرف اللي اسمه زي اللي سمعته.",
        "g2": "الكلمة دي بتبدأ بأنهي حرف؟",
        "g3": "كمّل الحروف: مين الحرف الناقص؟",
        "praise_1": "أحسنت!", "praise_2": "برافو!", "praise_3": "شاطر!", "praise_4": "جميل جداً!",
        "retry_1": "قربت خالص، جرب تاني", "retry_2": "حاول تاني، إنت شاطر", "retry_3": "مش مشكلة، جرب كمان مرة",
        "finish_a": "شاطر جداً! اتعلمت حروف جديدة.",
        "stars_1": "وخدت نجمة واحدة", "stars_2": "وخدت نجمتين", "stars_3": "وخدت تلات نجوم",
        "stars_4": "وخدت أربع نجوم", "stars_5": "وخدت خمس نجوم", "stars_6": "وخدت ست نجوم",
        "stars_7": "وخدت سبع نجوم", "stars_8": "وخدت تمان نجوم", "stars_9": "وخدت تسع نجوم",
        "stars_10": "وخدت عشر نجوم", "stars_11": "وخدت حداشر نجمة", "stars_12": "وخدت اتناشر نجمة",
        "stars_many": "وخدت نجوم كتير",
    })
    en.update({
        "g1": "Tap the letter you hear.",
        "g2": "Which letter does this word start with?",
        "g3": "Which letter is missing?",
        "praise_1": "Great job!", "praise_2": "Well done!", "praise_3": "Awesome!", "praise_4": "You did it!",
        "retry_1": "Almost! Try again", "retry_2": "Nice try, you can do it", "retry_3": "Not that one. Try again",
        "finish_a": "Great job! You learned new letters.",
        "stars_1": "You got one star", "stars_2": "You got two stars", "stars_3": "You got three stars",
        "stars_4": "You got four stars", "stars_5": "You got five stars", "stars_6": "You got six stars",
        "stars_7": "You got seven stars", "stars_8": "You got eight stars", "stars_9": "You got nine stars",
        "stars_10": "You got ten stars", "stars_11": "You got eleven stars", "stars_12": "You got twelve stars",
        "stars_many": "You got lots of stars",
    })
    return ar, en
