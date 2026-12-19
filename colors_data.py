# -*- coding: utf-8 -*-
"""Unit 3 — colours and the numbers 11 to 20.
One source for: the audio lines, the on-screen data and the JS tables."""

# id, Arabic name, English name, friendly shape, colour, Arabic example, English example
COLOURS = [
    ("red",    "أحمر",     "red",    "circle",    "#E8453C", "زي الفراولة",  "like a strawberry"),
    ("blue",   "أزرق",     "blue",   "square",    "#2F80ED", "زي السما",     "like the sky"),
    ("green",  "أخضر",     "green",  "triangle",  "#2FA85B", "زي الشجرة",    "like a tree"),
    ("yellow", "أصفر",     "yellow", "star",      "#F5C233", "زي الشمس",     "like the sun"),
    ("orange", "برتقالي",  "orange", "rectangle", "#F2994A", "زي البرتقانة", "like an orange"),
    ("purple", "بنفسجي",   "purple", "heart",     "#9B51E0", "زي الباذنجان", "like an aubergine"),
    ("black",  "أسود",     "black",  "hexagon",   "#2B2B33", "زي الليل",     "like the night"),
    ("white",  "أبيض",     "white",  "oval",      "#FFFFFF", "زي اللبن",     "like milk"),
]

# number, Arabic spoken name, English spoken name
NUMS = [
    (11, "حداشر",    "eleven"),
    (12, "اتناشر",   "twelve"),
    (13, "تلتاشر",   "thirteen"),
    (14, "أربعتاشر", "fourteen"),
    (15, "خمستاشر",  "fifteen"),
    (16, "ستاشر",    "sixteen"),
    (17, "سبعتاشر",  "seventeen"),
    (18, "تمانتاشر", "eighteen"),
    (19, "تسعتاشر",  "nineteen"),
    (20, "عشرين",    "twenty"),
]


def build_lines():
    ar, en = {}, {}
    ar["welcome"] = "أهلاً بيك! أنا نور. هنلعب ونتعلم الألوان والأرقام من حداشر لعشرين."
    en["welcome"] = "Hi! I am Nour. We will play and learn the colours and the numbers from eleven to twenty."

    for cid, a, e, shape, hexv, arx, enx in COLOURS:
        ar["intro_" + cid] = "ده %s. ال%s لونه %s. دوس على ال%s." % (a, a, arx, a)
        en["intro_" + cid] = "This is %s. %s %s. Tap the %s shape." % (e, e.capitalize(), enx, e)
        ar["tap_" + cid] = "أحسنت! ده %s" % a
        en["tap_" + cid] = "Well done! This is %s" % e
        ar["g1_" + cid] = "دوس على ال%s" % a
        en["g1_" + cid] = "Tap the %s shape" % e

    for n, a, e in NUMS:
        ar["num_%d" % n] = a
        en["num_%d" % n] = e
        ar["g1n_%d" % n] = "دوس على الرقم %s" % a
        en["g1n_%d" % n] = "Tap the number %s" % e

    ar.update({
        "numbers_say": "دوس على أي رقم وأنا أقولك اسمه. عدّ معايا.",
        "g2_say": "فيه كام بالونة؟ عدّهم ودوس على الرقم الصح.",
        "g3_say": "بص على آخر مكان فاضي. دوس على اللي يكمل النمط.",
        "praise_1": "أحسنت!", "praise_2": "برافو!", "praise_3": "شاطر!", "praise_4": "جميل جداً!",
        "retry_1": "قربت خالص، جرب تاني", "retry_2": "حاول تاني، إنت شاطر", "retry_3": "مش مشكلة، جرب كمان مرة",
        "finish_a": "شاطر جداً! اتعلمت الألوان والأرقام.",
        "stars_1": "وخدت نجمة واحدة", "stars_2": "وخدت نجمتين", "stars_3": "وخدت تلات نجوم",
        "stars_4": "وخدت أربع نجوم", "stars_5": "وخدت خمس نجوم", "stars_6": "وخدت ست نجوم",
        "stars_7": "وخدت سبع نجوم", "stars_8": "وخدت تمان نجوم", "stars_9": "وخدت تسع نجوم",
        "stars_10": "وخدت عشر نجوم", "stars_11": "وخدت حداشر نجمة", "stars_12": "وخدت اتناشر نجمة",
        "stars_many": "وخدت نجوم كتير",
    })
    en.update({
        "numbers_say": "Tap any number and I will say it. Count with me.",
        "g2_say": "How many balloons? Count them, then tap the right number.",
        "g3_say": "Look at the last empty place. Tap the one that finishes the pattern.",
        "praise_1": "Great job!", "praise_2": "Well done!", "praise_3": "Awesome!", "praise_4": "You did it!",
        "retry_1": "Almost! Try again", "retry_2": "Nice try, you can do it", "retry_3": "Not that one. Try again",
        "finish_a": "Great job! You learned the colours and the numbers.",
        "stars_1": "You got one star", "stars_2": "You got two stars", "stars_3": "You got three stars",
        "stars_4": "You got four stars", "stars_5": "You got five stars", "stars_6": "You got six stars",
        "stars_7": "You got seven stars", "stars_8": "You got eight stars", "stars_9": "You got nine stars",
        "stars_10": "You got ten stars", "stars_11": "You got eleven stars", "stars_12": "You got twelve stars",
        "stars_many": "You got lots of stars",
    })
    return ar, en


def js_tables():
    rows = []
    for cid, a, e, shape, hexv, arx, enx in COLOURS:
        rows.append('{"id":"%s","ar":"%s","en":"%s","shape":"%s","hex":"%s"}' % (cid, a, e, shape, hexv))
    nrows = []
    for n, a, e in NUMS:
        nrows.append('{"n":%d,"ar":"%s","en":"%s"}' % (n, a, e))
    return ("var COLOURS = [\n" + ",\n".join(rows) + "\n];\n\n"
            "var NUMS = [\n" + ",\n".join(nrows) + "\n];\n")
