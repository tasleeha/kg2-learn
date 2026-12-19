/* تعلّم مع نور — الألوان والأرقام من 11 لـ 20 | Learn with Nour — colours and numbers 11-20
   Unit 3 of the KG2 lessons. Same template as the shapes and letters units:
   recorded clips, no device voices, big targets, no punishment. */

var COLOURS = [
{"id":"red","ar":"أحمر","en":"red","shape":"circle","hex":"#E8453C"},
{"id":"blue","ar":"أزرق","en":"blue","shape":"square","hex":"#2F80ED"},
{"id":"green","ar":"أخضر","en":"green","shape":"triangle","hex":"#2FA85B"},
{"id":"yellow","ar":"أصفر","en":"yellow","shape":"star","hex":"#F5C233"},
{"id":"orange","ar":"برتقالي","en":"orange","shape":"rectangle","hex":"#F2994A"},
{"id":"purple","ar":"بنفسجي","en":"purple","shape":"heart","hex":"#9B51E0"},
{"id":"black","ar":"أسود","en":"black","shape":"hexagon","hex":"#2B2B33"},
{"id":"white","ar":"أبيض","en":"white","shape":"oval","hex":"#FFFFFF"}
];

var NUMS = [
{"n":11,"ar":"حداشر","en":"eleven"},
{"n":12,"ar":"اتناشر","en":"twelve"},
{"n":13,"ar":"تلتاشر","en":"thirteen"},
{"n":14,"ar":"أربعتاشر","en":"fourteen"},
{"n":15,"ar":"خمستاشر","en":"fifteen"},
{"n":16,"ar":"ستاشر","en":"sixteen"},
{"n":17,"ar":"سبعتاشر","en":"seventeen"},
{"n":18,"ar":"تمانتاشر","en":"eighteen"},
{"n":19,"ar":"تسعتاشر","en":"nineteen"},
{"n":20,"ar":"عشرين","en":"twenty"}
];

(function () {
  'use strict';

  /* ------------------------------------------------------------------ text */

  var PRAISE_IDS = ['praise_1', 'praise_2', 'praise_3', 'praise_4'];
  var RETRY_IDS = ['retry_1', 'retry_2', 'retry_3'];
  var BALLOON_COLORS = ['#E8453C', '#2F80ED', '#2FA85B', '#F5C233', '#F2994A', '#9B51E0'];

  var TXT = {
    ar: {
      next: 'التالي',
      start: 'يلا نبدأ',
      again: 'العب تاني',
      langBtn: 'EN',
      lessonName: 'الدرس التالت',
      welcomeTitle: 'هيا نتعلم',
      welcomeSub: 'الألوان والأرقام',
      tapHint: 'دوس عليّ',
      numbersTitle: 'الأرقام',
      g1Title: 'هات اللون',
      g1TitleN: 'هات الرقم',
      g2Title: 'عدّ واختار',
      g3Title: 'كمّل النمط',
      finishTitle: 'خلصت الدرس!',
      finishSay: 'شاطر جداً! اتعلمت الألوان والأرقام، وخدت {s}.',
      starWords: {
        1: 'نجمة واحدة', 2: 'نجمتين', 3: 'تلات نجوم', 4: 'أربع نجوم', 5: 'خمس نجوم',
        6: 'ست نجوم', 7: 'سبع نجوم', 8: 'تمان نجوم', 9: 'تسع نجوم', 10: 'عشر نجوم',
        11: 'حداشر نجمة', 12: 'اتناشر نجمة', many: 'نجوم كتير'
      },
      learned: 'اتعلمت',
      parentTitle: 'للوالد أو الوالدة',
      parentBody: 'الدرس بيشتغل على أي موبايل من غير تحميل. الصوت كله مسجّل وجاهز، فمش محتاج أي صوت على الجهاز: زرار EN بيغيّر اللغة، وزرار السماعة بيعيد الكلام، والكلام مكتوب تحت على الشاشة. مفيش إعلانات ولا روابط خارجية.',
      home: 'من الأول',
      repeat: 'اسمع تاني',
      tapSun: 'دوس عليّ',
      linkLetters: 'الدرس التاني: الحروف',
      linkShapes: 'الدرس الأول: الأشكال والأرقام'
    },
    en: {
      langBtn: 'ع',
      next: 'Next',
      start: "Let's start",
      again: 'Play again',
      lessonName: 'Lesson three',
      welcomeTitle: "Let's learn",
      welcomeSub: 'Colours and numbers',
      tapHint: 'Tap me',
      numbersTitle: 'Numbers',
      g1Title: 'Find the colour',
      g1TitleN: 'Find the number',
      g2Title: 'Count and choose',
      g3Title: 'Finish the pattern',
      finishTitle: 'You finished!',
      finishSay: 'Great job! You learned the colours and the numbers. You got {s}.',
      starWords: {
        1: 'one star', 2: 'two stars', 3: 'three stars', 4: 'four stars', 5: 'five stars',
        6: 'six stars', 7: 'seven stars', 8: 'eight stars', 9: 'nine stars', 10: 'ten stars',
        11: 'eleven stars', 12: 'twelve stars', many: 'lots of stars'
      },
      learned: 'You learned',
      parentTitle: 'For the parent',
      parentBody: 'This lesson runs on any phone with no download. Every line is a recorded clip, so it never needs a voice on the device: the EN button switches language, the speaker button repeats the line, and the words are written under the screen. No ads and no outside links.',
      home: 'Start over',
      repeat: 'Say it again',
      tapSun: 'Tap me',
      linkLetters: 'Lesson two: letters',
      linkShapes: 'Lesson one: shapes and numbers'
    }
  };

  var state = { lang: 'ar', stars: 0, sound: true, idx: 0 };

  /* ------------------------------------------------------------------ dom */

  var stage, foot, btnNext, btnLang, btnRepeat, btnHome, starCountEl, captionEl;
  var nextEnabled = false;
  var currentScreen = null;

  /* --------------------------------------------------------------- helpers */

  function t() { return TXT[state.lang]; }

  function fmt(s, o) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; });
  }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = rnd(i + 1);
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html).trim();
    return d.firstElementChild;
  }
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  function colourById(id) {
    for (var i = 0; i < COLOURS.length; i++) if (COLOURS[i].id === id) return COLOURS[i];
    return COLOURS[0];
  }
  function colourName(c) { return state.lang === 'ar' ? c.ar : c.en; }
  function otherColourName(c) { return state.lang === 'ar' ? c.en : c.ar; }
  function numWord(n) {
    for (var i = 0; i < NUMS.length; i++) if (NUMS[i].n === n) return state.lang === 'ar' ? NUMS[i].ar : NUMS[i].en;
    return String(n);
  }

  /* ----------------------------------------------------------------- audio */
  /* One MP3 per language holds every line back to back; colors-times.json says
     where each line starts and how long it runs. Nothing here touches the
     voices installed on the phone. */

  var AUDIO_FILES = { ar: 'colors-ar.mp3', en: 'colors-en.mp3' };
  var CLIPS = null;
  var els = {};
  var token = 0;
  var pending = null;
  var lastLine = null;

  function audioEl(lang) {
    if (!els[lang]) {
      var a = document.createElement('audio');
      a.preload = 'auto';
      a.setAttribute('playsinline', '');
      a.setAttribute('webkit-playsinline', '');
      a.src = AUDIO_FILES[lang];
      a.style.display = 'none';
      document.body.appendChild(a);
      els[lang] = a;
    }
    return els[lang];
  }

  function loadClips(cb) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'colors-times.json', true);
    xhr.onload = function () {
      try { CLIPS = JSON.parse(xhr.responseText); } catch (e) { CLIPS = null; }
      cb();
    };
    xhr.onerror = function () { CLIPS = null; cb(); };
    xhr.send();
  }

  function clipOf(lang, id) { return (CLIPS && CLIPS[lang]) ? CLIPS[lang][id] : null; }

  function setCaption(text) {
    if (!captionEl) return;
    if (!text) { captionEl.textContent = ''; captionEl.classList.remove('on'); return; }
    captionEl.textContent = text;
    captionEl.classList.add('on');
  }

  function stopAudio() {
    token += 1;
    Object.keys(els).forEach(function (k) { try { els[k].pause(); } catch (e) {} });
  }

  function playLine(ids, opts) {
    opts = opts || {};
    var lang = opts.lang || state.lang;
    var list = [].concat(ids);
    stopAudio();
    var my = token;
    lastLine = list;

    var words = [];
    list.forEach(function (id) { var c = clipOf(lang, id); if (c && c[2]) words.push(c[2]); });
    setCaption(words.join(' '));

    var i = 0;
    function finish() { if (opts.onDone) opts.onDone(); }

    if (!state.sound || !CLIPS || !CLIPS[lang]) {
      if (opts.onDone) setTimeout(finish, 800);
      return;
    }

    var a = audioEl(lang);
    function step() {
      if (my !== token) return;
      if (i >= list.length) { finish(); return; }
      var c = clipOf(lang, list[i]);
      if (!c) { i += 1; step(); return; }
      var start = c[0] / 1000;
      var dur = c[1] / 1000;
      var moved = false;
      var nextUp = function () { if (moved) return; moved = true; i += 1; step(); };
      var begin = function () {
        if (my !== token) return;
        var p = a.play();
        if (p && p.catch) { p.catch(function () { pending = list.slice(i); }); }
        var t0 = nowMs();
        (function tick() {
          if (my !== token) return;
          if (a.currentTime - start >= dur - 0.04) { nextUp(); return; }
          if ((nowMs() - t0) / 1000 >= dur + 0.45) { nextUp(); return; }
          requestAnimationFrame(tick);
        })();
      };
      var started = false;
      var afterSeek = function () {
        if (started) return;
        started = true;
        try { a.removeEventListener('seeked', afterSeek); } catch (e) {}
        begin();
      };
      var doSeek = function () {
        if (Math.abs(a.currentTime - start) < 0.04) { afterSeek(); return; }
        a.addEventListener('seeked', afterSeek);
        try { a.currentTime = start; } catch (e) { afterSeek(); return; }
        setTimeout(afterSeek, 1500);
      };
      if (a.readyState >= 1) {
        doSeek();
      } else {
        var onMeta = function () { a.removeEventListener('loadedmetadata', onMeta); doSeek(); };
        a.addEventListener('loadedmetadata', onMeta);
        try { a.load(); } catch (e) {}
      }
    }
    step();
  }

  /* The phone may refuse to make a sound until it has been touched once.
     Keep the line and play it on the first tap. */
  function unlockAudio() {
    if (pending) {
      var line = pending;
      pending = null;
      playLine(line);
    }
  }

  /* --------------------------------------------------------------- effects */

  var actx = null;
  function ac() {
    if (!actx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (C) { try { actx = new C(); } catch (e) { actx = null; } }
    }
    if (actx && actx.state === 'suspended') { try { actx.resume(); } catch (e) {} }
    return actx;
  }
  function beep(seq) {
    if (!state.sound) return;
    var a = ac();
    if (!a) return;
    var t0 = a.currentTime;
    seq.forEach(function (note, i) {
      var o = a.createOscillator();
      var g = a.createGain();
      var start = t0 + i * 0.12;
      var dur = note[1] || 0.16;
      o.type = 'sine';
      o.frequency.value = note[0];
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o.connect(g);
      g.connect(a.destination);
      o.start(start);
      o.stop(start + dur + 0.03);
    });
  }
  function goodSound() { beep([[523, 0.14], [659, 0.14], [784, 0.22]]); }
  function softSound() { beep([[330, 0.16], [294, 0.2]]); }
  function popSound() { beep([[700, 0.1]]); }

  /* --------------------------------------------------------------- drawing */

  var FACE = {
    circle:    { ex: 38, ey: 44, ex2: 62, mouth: 'M36 58 Q50 72 64 58' },
    square:    { ex: 38, ey: 44, ex2: 62, mouth: 'M36 58 Q50 72 64 58' },
    rectangle: { ex: 38, ey: 44, ex2: 62, mouth: 'M36 58 Q50 70 64 58' },
    oval:      { ex: 38, ey: 46, ex2: 62, mouth: 'M36 58 Q50 68 64 58' },
    hexagon:   { ex: 38, ey: 46, ex2: 62, mouth: 'M36 60 Q50 72 64 60' },
    star:      { ex: 41, ey: 42, ex2: 59, mouth: 'M40 52 Q50 62 60 52' },
    heart:     { ex: 39, ey: 40, ex2: 61, mouth: 'M38 50 Q50 62 62 50' },
    triangle:  { ex: 42, ey: 56, ex2: 58, mouth: 'M40 66 Q50 74 60 66' }
  };

  function shapeBody(kind, c, stroke) {
    var s = stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '';
    if (kind === 'circle') return '<circle cx="50" cy="50" r="43" fill="' + c + '"' + s + '/>';
    if (kind === 'square') return '<rect x="9" y="9" width="82" height="82" rx="14" fill="' + c + '"' + s + '/>';
    if (kind === 'triangle') return '<polygon points="50,10 90,84 10,84" fill="' + c + '" stroke="' + c + '" stroke-width="9" stroke-linejoin="round"/>';
    if (kind === 'rectangle') return '<rect x="4" y="25" width="92" height="50" rx="14" fill="' + c + '"' + s + '/>';
    if (kind === 'star') return '<polygon points="50,4 61.3,34.5 93.7,35.8 68.3,55.9 77,87.2 50,69.2 23,87.2 31.7,55.9 6.3,35.8 38.7,34.5" fill="' + c + '" stroke="' + c + '" stroke-width="6" stroke-linejoin="round"/>';
    if (kind === 'heart') return '<path d="M50 88 C18 66 10 46 10 34 C10 18 24 10 38 10 C44 10 48 13 50 17 C52 13 56 10 62 10 C76 10 90 18 90 34 C90 46 82 66 50 88 Z" fill="' + c + '"' + s + '/>';
    if (kind === 'hexagon') return '<polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="' + c + '"' + s + '/>';
    return '<ellipse cx="50" cy="50" rx="46" ry="33" fill="' + c + '"' + s + '/>';
  }

  function shapeSVG(kind, color, opts) {
    opts = opts || {};
    var stroke = (color === '#FFFFFF' || color === '#fff') ? '#D7DFEA' : null;
    var body = shapeBody(kind, color || '#CCCCCC', stroke);
    var face = '';
    if (opts.face) {
      var f = FACE[kind] || FACE.circle;
      face = '<g fill="#26364F">' +
        '<circle cx="' + f.ex + '" cy="' + f.ey + '" r="4.4"/>' +
        '<circle cx="' + f.ex2 + '" cy="' + f.ey + '" r="4.4"/>' +
        '</g>' +
        '<path d="' + f.mouth + '" fill="none" stroke="#26364F" stroke-width="4" stroke-linecap="round"/>';
    }
    return '<svg class="svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + body + face + '</svg>';
  }

  function balloonSVG(color) {
    return '<svg class="svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<ellipse cx="50" cy="40" rx="30" ry="36" fill="' + color + '"/>' +
      '<ellipse cx="40" cy="28" rx="7" ry="10" fill="#FFFFFF" opacity=".45"/>' +
      '<path d="M46 74 L54 74 L50 84 Z" fill="' + color + '"/>' +
      '<path d="M50 84 q7 9 0 16" fill="none" stroke="#8A93A3" stroke-width="2.6" stroke-linecap="round"/>' +
      '</svg>';
  }

  function starSVG() {
    return '<svg class="star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 2.4l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.47l-5.9 3.1 1.13-6.57L2.45 9.34l6.6-.96z" ' +
      'fill="#FFC12E" stroke="#E39A00" stroke-width="1.2" stroke-linejoin="round"/>' +
      '</svg>';
  }

  function sunSVG() {
    return '<svg class="svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<circle cx="50" cy="50" r="27" fill="#FFC94A"/>' +
      '<g stroke="#FFC94A" stroke-width="6" stroke-linecap="round">' +
      '<line x1="50" y1="6" x2="50" y2="16"/><line x1="50" y1="84" x2="50" y2="94"/>' +
      '<line x1="6" y1="50" x2="16" y2="50"/><line x1="84" y1="50" x2="94" y2="50"/>' +
      '<line x1="19" y1="19" x2="26" y2="26"/><line x1="74" y1="74" x2="81" y2="81"/>' +
      '<line x1="81" y1="19" x2="74" y2="26"/><line x1="26" y1="74" x2="19" y2="81"/>' +
      '</g>' +
      '<g fill="#26364F"><circle cx="41" cy="45" r="4"/><circle cx="59" cy="45" r="4"/></g>' +
      '<path d="M38 58 Q50 70 62 58" fill="none" stroke="#26364F" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* -------------------------------------------------------------- feedback */

  function celebrate() {
    var wrap = document.createElement('div');
    wrap.className = 'sparkles';
    for (var i = 0; i < 12; i++) {
      var s = document.createElement('span');
      s.innerHTML = starSVG();
      s.style.left = (6 + rnd(88)) + '%';
      s.style.animationDelay = (rnd(220) / 1000) + 's';
      s.style.width = (16 + rnd(18)) + 'px';
      s.style.height = s.style.width;
      wrap.appendChild(s);
    }
    stage.appendChild(wrap);
    setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 1500);
  }

  function addStar(n) {
    state.stars += (n || 1);
    if (starCountEl) {
      starCountEl.textContent = String(state.stars);
      starCountEl.classList.remove('pop');
      void starCountEl.offsetWidth;
      starCountEl.classList.add('pop');
    }
  }

  function resetStars() {
    state.stars = 0;
    if (starCountEl) starCountEl.textContent = '0';
  }

  function setNext(on) {
    nextEnabled = !!on;
    btnNext.disabled = !on;
    btnNext.classList.toggle('is-off', !on);
  }

  function setNextLabel(text) {
    var span = btnNext.querySelector('.label');
    if (span) span.textContent = text;
  }

  /* --------------------------------------------------------------- screens */

  function colourScreen(id) {
    var c = colourById(id);
    return {
      id: 'colour-' + id,
      build: function () {
        return el(
          '<div class="screen">' +
          '<button class="hero colour-hero" data-act="tapColour" data-colour="' + id + '" aria-label="' + colourName(c) + '">' +
          '<span class="hero-shape">' + shapeSVG(c.shape, c.hex, { face: true }) + '</span>' +
          '<span class="hero-name">' + colourName(c) + '</span>' +
          '<span class="otherword">' + otherColourName(c) + '</span>' +
          '<span class="hero-hint">' + t().tapHint + '</span>' +
          '</button>' +
          '</div>'
        );
      },
      say: function () { return 'intro_' + id; }
    };
  }

  function numbersScreen(from, to) {
    return {
      id: 'numbers-' + from,
      build: function () {
        var cards = '';
        for (var n = from; n <= to; n++) {
          var dots = '';
          for (var i = 0; i < n; i++) dots += '<i></i>';
          cards += '<button class="numcard" data-act="num" data-n="' + n + '">' +
            '<span class="numeral">' + n + '</span>' +
            '<span class="dots">' + dots + '</span>' +
            '<span class="numname">' + numWord(n) + '</span>' +
            '</button>';
        }
        return el(
          '<div class="screen numbers">' +
          '<h2 class="h2">' + t().numbersTitle + ' <span class="range">' + from + ' - ' + to + '</span></h2>' +
          '<div class="numgrid">' + cards + '</div>' +
          '</div>'
        );
      },
      say: function () { return 'numbers_say'; }
    };
  }

  /* Generic game engine: rounds of {say, mid, options:[{html, ok}]} */

  function gameScreen(cfg) {
    var rounds = cfg.makeRounds();
    var i = 0;
    var solved = false;

    return {
      id: cfg.id,
      startLocked: true,
      build: function () {
        var node = el(
          '<div class="screen game">' +
          '<div class="game-head">' +
          '<span class="badge"></span>' +
          '<h2 class="h2 q"></h2>' +
          '</div>' +
          '<div class="game-body">' +
          '<div class="mid"></div>' +
          '<div class="opts"></div>' +
          '</div>' +
          '</div>'
        );
        var badge = node.querySelector('.badge');
        var q = node.querySelector('.q');
        var mid = node.querySelector('.mid');
        var opts = node.querySelector('.opts');

        function paint() {
          var r = rounds[i];
          solved = false;
          setNext(false);
          badge.textContent = (i + 1) + ' / ' + rounds.length;
          q.textContent = r.title ? r.title() : cfg.title();
          mid.innerHTML = r.mid || '';
          opts.className = 'opts ' + (r.optionClass || '');
          opts.innerHTML = r.options.map(function (o) {
            return '<button class="tile' + (o.cls ? ' ' + o.cls : '') + '" data-act="pick" data-ok="' + (o.ok ? '1' : '0') + '">' + o.html + '</button>';
          }).join('');
          playLine(r.say);
        }

        node._paint = paint;
        paint();
        return node;
      },
      say: function () { return rounds[i] ? rounds[i].say : rounds[0].say; },
      onPick: function (btn) {
        if (solved) return;
        var ok = btn.getAttribute('data-ok') === '1';
        if (ok) {
          solved = true;
          goodSound();
          btn.classList.add('is-right');
          Array.prototype.forEach.call(btn.parentNode.children, function (b) { b.disabled = true; });
          celebrate();
          addStar(1);
          playLine(pick(PRAISE_IDS));
          setNext(true);
        } else {
          softSound();
          btn.classList.add('is-wrong');
          setTimeout(function () { btn.classList.remove('is-wrong'); }, 600);
          playLine(pick(RETRY_IDS));
        }
      },
      onNext: function () {
        if (!solved) return;
        i += 1;
        if (i < rounds.length) {
          var node = stage.firstElementChild;
          if (node && node._paint) node._paint();
        } else {
          go(state.idx + 1);
        }
      }
    };
  }

  function numberOptions(n) {
    var pool = [];
    for (var v = 11; v <= 20; v++) if (v !== n) pool.push(v);
    var near = shuffle(pool).slice(0, 2);
    return shuffle([n].concat(near)).map(function (v) {
      return { html: '<span class="numbtn">' + v + '</span>', ok: v === n, cls: 'numtile' };
    });
  }

  function game1Rounds() {
    var ids = shuffle(COLOURS.map(function (c) { return c.id; })).slice(0, 2);
    var ns = shuffle(NUMS.map(function (x) { return x.n; })).slice(0, 2);

    var colourRounds = ids.map(function (id) {
      var c = colourById(id);
      var others = shuffle(COLOURS.filter(function (x) { return x.id !== id; })).slice(0, 2);
      var list = shuffle([c].concat(others));
      return {
        say: 'g1_' + id,
        title: function () { return t().g1Title; },
        mid: '<div class="target">' + shapeSVG(c.shape, c.hex, { face: true }) +
             '<span class="target-name">' + colourName(c) + '</span></div>',
        optionClass: 'grid3',
        options: list.map(function (o) {
          return { html: shapeSVG(c.shape, o.hex), ok: o.id === id };
        })
      };
    });

    var numberRounds = ns.map(function (n) {
      return {
        say: 'g1n_' + n,
        title: function () { return t().g1TitleN; },
        mid: '<div class="target"><span class="numword">' + numWord(n) + '</span></div>',
        optionClass: 'grid3',
        options: numberOptions(n)
      };
    });

    return shuffle(colourRounds.concat(numberRounds));
  }

  function game2Rounds() {
    return shuffle(NUMS.map(function (x) { return x.n; })).slice(0, 3).map(function (n) {
      var col = pick(BALLOON_COLORS);
      var balloons = '';
      for (var i = 0; i < n; i++) balloons += '<span class="balloon">' + balloonSVG(col) + '</span>';
      return {
        say: 'g2_say',
        mid: '<div class="balloons">' + balloons + '</div>',
        optionClass: 'grid3',
        options: numberOptions(n)
      };
    });
  }

  var PATTERNS = [
    { kind: 'num', seq: [11, 12, 13, 14], answer: 15 },
    { kind: 'num', seq: [12, 14, 16, 18], answer: 20 },
    { kind: 'num', seq: [20, 19, 18, 17], answer: 16 },
    { kind: 'num', seq: [13, 15, 17, 19], answer: 20 },
    { kind: 'colour', seq: ['red', 'blue', 'red', 'blue'], answer: 'red' },
    { kind: 'colour', seq: ['yellow', 'yellow', 'green', 'yellow', 'yellow'], answer: 'green' },
    { kind: 'colour', seq: ['orange', 'purple', 'orange', 'purple'], answer: 'orange' }
  ];

  function game3Rounds() {
    return shuffle(PATTERNS.slice()).slice(0, 3).map(function (p) {
      if (p.kind === 'num') {
        var mid = p.seq.map(function (v) {
          return '<span class="seqnum">' + v + '</span>';
        }).join('');
        mid += '<span class="seqnum is-blank">?</span>';
        return {
          say: 'g3_say',
          mid: '<div class="pattern">' + mid + '</div>',
          optionClass: 'grid3',
          options: numberOptions(p.answer)
        };
      }
      var seqHTML = p.seq.map(function (id) {
        var c = colourById(id);
        return '<span class="seq-tile">' + shapeSVG(c.shape, c.hex) + '</span>';
      }).join('');
      seqHTML += '<span class="seq-tile is-blank">?</span>';
      var ans = colourById(p.answer);
      var others = shuffle(COLOURS.filter(function (x) { return x.id !== p.answer; })).slice(0, 2);
      var list = shuffle([ans].concat(others));
      return {
        say: 'g3_say',
        mid: '<div class="pattern">' + seqHTML + '</div>',
        optionClass: 'grid3',
        options: list.map(function (o) {
          return { html: shapeSVG(o.shape, o.hex), ok: o.id === p.answer };
        })
      };
    });
  }

  function starLine(n) {
    return (n >= 1 && n <= 12) ? 'stars_' + n : 'stars_many';
  }

  function starWord(n) {
    var w = t().starWords;
    return (n >= 1 && n <= 12) ? w[n] : w.many;
  }

  function finishScreen() {
    return {
      id: 'finish',
      hideNext: true,
      build: function () {
        var chips = COLOURS.map(function (c) {
          return '<span class="learned-chip">' + shapeSVG(c.shape, c.hex) + '<b>' + colourName(c) + '</b></span>';
        }).join('');
        var nums = NUMS.map(function (x) { return x.n; }).join(' ');
        var stars = '';
        for (var i = 0; i < Math.min(state.stars, 12); i++) stars += starSVG();
        return el(
          '<div class="screen finish">' +
          '<div class="stars-big">' + stars + '</div>' +
          '<h1 class="h1">' + t().finishTitle + '</h1>' +
          '<p class="sub">' + fmt(t().finishSay, { s: starWord(state.stars) }) + '</p>' +
          '<div class="learned">' + chips + '</div>' +
          '<div class="learned"><span class="learned-chip wide"><span class="numeral small">' + nums + '</span></span></div>' +
          '<button class="again" data-act="again">' + t().again + '</button>' +
          '<a class="again nextlesson" href="letters.html">' + t().linkLetters + '</a>' +
          '<a class="linkbtn" href="index.html">' + t().linkShapes + '</a>' +
          '<div class="parent"><h3>' + t().parentTitle + '</h3><p>' + t().parentBody + '</p></div>' +
          '</div>'
        );
      },
      say: function () { return ['finish_a', starLine(state.stars)]; }
    };
  }

  function makeScreens() {
    var list = [
      {
        id: 'welcome',
        build: function () {
          var minis = COLOURS.slice(0, 5).map(function (c) {
            return '<span class="mini">' + shapeSVG(c.shape, c.hex) + '</span>';
          }).join('');
          return el(
            '<div class="screen welcome">' +
            '<button class="mascot" data-act="hello" aria-label="' + t().tapSun + '">' + sunSVG() +
            '<span class="mascot-hint">' + t().tapSun + '</span></button>' +
            '<h1 class="h1">' + t().welcomeTitle + '</h1>' +
            '<p class="sub">' + t().welcomeSub + '</p>' +
            '<div class="minis">' + minis + '</div>' +
            '<span class="badge">' + t().lessonName + '</span>' +
            '</div>'
          );
        },
        say: function () { return 'welcome'; },
        nextLabel: function () { return t().start; }
      }
    ];
    COLOURS.forEach(function (c) { list.push(colourScreen(c.id)); });
    list.push(numbersScreen(11, 15));
    list.push(numbersScreen(16, 20));
    list.push(gameScreen({ id: 'game1', title: function () { return t().g1Title; }, makeRounds: game1Rounds }));
    list.push(gameScreen({ id: 'game2', title: function () { return t().g2Title; }, makeRounds: game2Rounds }));
    list.push(gameScreen({ id: 'game3', title: function () { return t().g3Title; }, makeRounds: game3Rounds }));
    list.push(finishScreen());
    return list;
  }

  var screens = makeScreens();

  /* ------------------------------------------------------------ navigation */

  function go(i) {
    state.idx = Math.max(0, Math.min(screens.length - 1, i));
    var s = screens[state.idx];
    currentScreen = s;
    stage.innerHTML = '';
    stage.appendChild(s.build());
    setNext(!s.startLocked);
    setNextLabel(s.nextLabel ? s.nextLabel() : t().next);
    foot.classList.toggle('hidden', !!s.hideNext);
    if (s.say) playLine(s.say());
    else setCaption('');
  }

  function restart() {
    resetStars();
    go(0);
  }

  function setLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    btnLang.textContent = TXT[lang].langBtn;
    btnRepeat.setAttribute('aria-label', TXT[lang].repeat);
    btnHome.setAttribute('aria-label', TXT[lang].home);
    audioEl(lang);
    screens = makeScreens();
    go(state.idx);
  }

  /* --------------------------------------------------------------- events */

  function bind() {
    stage = document.getElementById('stage');
    foot = document.getElementById('foot');
    captionEl = document.getElementById('caption');
    btnNext = document.getElementById('btnNext');
    btnLang = document.getElementById('btnLang');
    btnRepeat = document.getElementById('btnRepeat');
    btnHome = document.getElementById('btnHome');
    starCountEl = document.getElementById('starCount');

    btnNext.addEventListener('click', function () {
      if (!nextEnabled) return;
      if (currentScreen && currentScreen.id === 'welcome' && pending) {
        pending = null;
        var moved = false;
        var advance = function () { if (moved) return; moved = true; go(1); };
        playLine('welcome', { onDone: advance });
        setTimeout(advance, 12000);
        return;
      }
      if (currentScreen && currentScreen.onNext) { currentScreen.onNext(); return; }
      go(state.idx + 1);
    });

    btnLang.addEventListener('click', function () {
      ac();
      setLang(state.lang === 'ar' ? 'en' : 'ar');
    });

    btnRepeat.addEventListener('click', function () {
      ac();
      var line = lastLine || (currentScreen && currentScreen.say && currentScreen.say());
      if (line) playLine(line);
    });

    btnHome.addEventListener('click', function () {
      ac();
      restart();
    });

    stage.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!btn) return;
      var act = btn.getAttribute('data-act');
      ac();

      if (act === 'hello') { pending = null; playLine('welcome'); return; }
      if (act === 'pick' && currentScreen && currentScreen.onPick) { currentScreen.onPick(btn); return; }
      if (act === 'tapColour') {
        var id = btn.getAttribute('data-colour');
        popSound();
        btn.classList.remove('tapped');
        void btn.offsetWidth;
        btn.classList.add('tapped');
        celebrate();
        playLine('tap_' + id);
        return;
      }
      if (act === 'num') {
        var n = parseInt(btn.getAttribute('data-n'), 10);
        popSound();
        btn.classList.remove('tapped');
        void btn.offsetWidth;
        btn.classList.add('tapped');
        playLine('num_' + n);
        return;
      }
      if (act === 'again') { restart(); return; }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bind();
    loadClips(function () {
      audioEl(state.lang);
      go(0);
    });
  });
})();
