/* تعلّم مع نور — درس KG2: الأشكال والأرقام | Learn with Nour — KG2: shapes & numbers
   Vanilla JS. No build step. Every spoken line is a recorded clip in audio/<lang>.mp3
   (a single sprite per language, indexed by audio/times.json), so the lesson never
   depends on the voices installed on the phone. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ data */

  var SHAPES = ['circle', 'square', 'triangle', 'rectangle'];
  var SHAPE_COLORS = { circle: '#FF7A6B', square: '#4EA8FF', triangle: '#57D9A3', rectangle: '#FFC94A' };
  var GAME_COLORS = ['#FF7A6B', '#4EA8FF', '#57D9A3', '#FFC94A', '#A78BFA', '#FF9F45'];

  var PRAISE_IDS = ['praise_1', 'praise_2', 'praise_3', 'praise_4'];
  var RETRY_IDS = ['retry_1', 'retry_2', 'retry_3'];

  var TXT = {
    ar: {
      next: 'التالي',
      start: 'يلا نبدأ',
      again: 'العب تاني',
      langBtn: 'EN',
      shapeNames: { circle: 'دايرة', square: 'مربع', triangle: 'مثلث', rectangle: 'مستطيل' },
      numWords: ['', 'واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة', 'عشرة'],
      welcomeTitle: 'هيا نتعلم',
      welcomeSub: 'الأشكال والأرقام',
      welcomeSay: 'أهلاً بيك! أنا نور. هنلعب مع بعض ونتعلم الأشكال والأرقام.',
      introSay: {
        circle: 'ده دايرة. الدايرة مدورة زي الكورة. دوس على الدايرة.',
        square: 'ده مربع. المربع عنده أربع أضلاع زي الشباك. دوس على المربع.',
        triangle: 'ده مثلث. المثلث عنده تلات أضلاع زي السندوتش. دوس على المثلث.',
        rectangle: 'ده مستطيل. المستطيل طويل زي الباب. دوس على المستطيل.'
      },
      tapHint: 'دوس عليّ',
      tapPraise: 'أحسنت! ده {shape}',
      g1Title: 'هات الشكل',
      g1Say: 'دوس على {shape}',
      numbersTitle: 'الأرقام',
      numbersSay: 'دوس على أي رقم وأنا أقولك اسمه. عدّ النقط معايا.',
      g2Title: 'عدّ واختار',
      g2Say: 'فيه كام تفاحة؟ عدّهم ودوس على الرقم الصح.',
      g3Title: 'كمّل النمط',
      g3Say: 'بص على الشكل اللي جاي في الآخر. دوس على الشكل اللي يكمل النمط.',
      finishTitle: 'خلصت الدرس!',
      finishSay: 'شاطر جداً! اتعلمت الأشكال والأرقام، وخدت {s}.',
      starWords: {
        1: 'نجمة واحدة', 2: 'نجمتين', 3: 'تلات نجوم', 4: 'أربع نجوم', 5: 'خمس نجوم',
        6: 'ست نجوم', 7: 'سبع نجوم', 8: 'تمان نجوم', 9: 'تسع نجوم', 10: 'عشر نجوم',
        11: 'حداشر نجمة', 12: 'اتناشر نجمة', many: 'نجوم كتير'
      },
      learned: 'اتعلمت',
      numbersLabel: 'من 1 لـ 10',
      parentTitle: 'للوالد أو الوالدة',
      parentBody: 'الدرس بيشتغل على أي موبايل من غير تحميل. الصوت كله مسجّل وجاهز، فمش محتاج أي صوت على الجهاز: زرار EN بيغيّر اللغة، وزرار السماعة بيعيد الكلام، والكلام مكتوب تحت على الشاشة.',
      home: 'من الأول',
      repeat: 'اسمع تاني',
      nextLesson: 'الدرس التاني: الحروف',
      soundOn: 'الصوت شغال',
      noSound: 'الصوت مش شغال — الكلام مكتوب على الشاشة',
      tapSun: 'دوس عليّ'
    },
    en: {
      langBtn: 'ع',
      next: 'Next',
      start: "Let's start",
      again: 'Play again',
      shapeNames: { circle: 'circle', square: 'square', triangle: 'triangle', rectangle: 'rectangle' },
      numWords: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],
      welcomeTitle: "Let's learn",
      welcomeSub: 'Shapes and numbers',
      welcomeSay: 'Hi! I am Nour. We will play and learn shapes and numbers.',
      introSay: {
        circle: 'This is a circle. A circle is round like a ball. Tap the circle.',
        square: 'This is a square. A square has four sides like a window. Tap the square.',
        triangle: 'This is a triangle. A triangle has three sides like a sandwich. Tap the triangle.',
        rectangle: 'This is a rectangle. A rectangle is long like a door. Tap the rectangle.'
      },
      tapHint: 'Tap me',
      tapPraise: 'Well done! This is a {shape}',
      g1Title: 'Find the shape',
      g1Say: 'Tap the {shape}',
      numbersTitle: 'Numbers',
      numbersSay: 'Tap any number and I will say it. Count the dots with me.',
      g2Title: 'Count and choose',
      g2Say: 'How many apples? Count them, then tap the right number.',
      g3Title: 'Finish the pattern',
      g3Say: 'Look at the last empty place. Tap the shape that finishes the pattern.',
      finishTitle: 'You finished!',
      finishSay: 'Great job! You learned the shapes and the numbers. You got {s}.',
      starWords: {
        1: 'one star', 2: 'two stars', 3: 'three stars', 4: 'four stars', 5: 'five stars',
        6: 'six stars', 7: 'seven stars', 8: 'eight stars', 9: 'nine stars', 10: 'ten stars',
        11: 'eleven stars', 12: 'twelve stars', many: 'lots of stars'
      },
      learned: 'You learned',
      numbersLabel: '1 to 10',
      parentTitle: 'For the parent',
      parentBody: 'This lesson runs on any phone with no download. Every line is a recorded clip, so it never needs a voice on the device: the EN button switches language, the speaker button repeats the line, and the words are written under the screen.',
      home: 'Start over',
      repeat: 'Say it again',
      nextLesson: 'Lesson two: letters',
      soundOn: 'Sound is on',
      noSound: 'Sound is off — the words are written on screen',
      tapSun: 'Tap me'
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

  /* ----------------------------------------------------------------- audio */
  /* One MP3 per language holds every line back to back; times.json says where
     each line starts and how long it runs. Nothing here touches the voices
     installed on the phone. */

  var AUDIO_DIR = '';
  var AUDIO_FILES = { ar: 'ar.mp3', en: 'en.mp3' };
  var CLIPS = null;   // { ar: { id: [startMs, durMs, text] }, en: { ... } }
  var els = {};
  var token = 0;
  var pending = null; // a line the browser refused to play before the first tap
  var lastLine = null; // what was said last, for the speaker button

  function audioEl(lang) {
    if (!els[lang]) {
      var a = document.createElement('audio');
      a.preload = 'auto';
      a.setAttribute('playsinline', '');
      a.setAttribute('webkit-playsinline', '');
      a.src = AUDIO_DIR + AUDIO_FILES[lang];
      a.style.display = 'none';
      document.body.appendChild(a);
      els[lang] = a;
    }
    return els[lang];
  }

  function loadClips(cb) {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', 'times.json', true);
    xhr.onload = function () {
      try { CLIPS = JSON.parse(xhr.responseText); } catch (e) { CLIPS = null; }
      cb();
    };
    xhr.onerror = function () { CLIPS = null; cb(); };
    xhr.send();
  }

  function clipOf(lang, id) {
    return (CLIPS && CLIPS[lang]) ? CLIPS[lang][id] : null;
  }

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

  /* Play a line id, or a list of ids one after another. opts.onDone runs when
     the last one has finished (or straight away when there is no audio). */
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

  /* ------------------------------------------------------------- effects */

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
    circle: { ex: 37, ey: 42, ex2: 63, mouth: 'M34 58 Q50 74 66 58' },
    square: { ex: 37, ey: 42, ex2: 63, mouth: 'M34 58 Q50 74 66 58' },
    triangle: { ex: 40, ey: 58, ex2: 60, mouth: 'M38 68 Q50 79 62 68' },
    rectangle: { ex: 37, ey: 44, ex2: 63, mouth: 'M34 58 Q50 72 66 58' }
  };

  function shapeSVG(kind, color, opts) {
    opts = opts || {};
    var c = color || SHAPE_COLORS[kind];
    var body = '';
    if (kind === 'circle') body = '<circle cx="50" cy="50" r="43" fill="' + c + '"/>';
    else if (kind === 'square') body = '<rect x="9" y="9" width="82" height="82" rx="14" fill="' + c + '"/>';
    else if (kind === 'triangle') body = '<polygon points="50,10 90,84 10,84" fill="' + c + '" stroke="' + c + '" stroke-width="9" stroke-linejoin="round"/>';
    else body = '<rect x="4" y="25" width="92" height="50" rx="14" fill="' + c + '"/>';
    var face = '';
    if (opts.face) {
      var f = FACE[kind];
      face = '<g fill="#26364F">' +
        '<circle cx="' + f.ex + '" cy="' + f.ey + '" r="4.4"/>' +
        '<circle cx="' + f.ex2 + '" cy="' + f.ey + '" r="4.4"/>' +
        '</g>' +
        '<path d="' + f.mouth + '" fill="none" stroke="#26364F" stroke-width="4" stroke-linecap="round"/>';
    }
    return '<svg class="svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + body + face + '</svg>';
  }

  function appleSVG() {
    return '<svg class="svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<circle cx="37" cy="58" r="29" fill="#FF6B6B"/>' +
      '<circle cx="63" cy="58" r="29" fill="#FF6B6B"/>' +
      '<rect x="47" y="20" width="6" height="16" rx="3" fill="#8A6234"/>' +
      '<ellipse cx="62" cy="24" rx="12" ry="6.5" fill="#57D9A3" transform="rotate(-18 62 24)"/>' +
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


  function starSVG() {
    return '<svg class="star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 2.4l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.47l-5.9 3.1 1.13-6.57L2.45 9.34l6.6-.96z" ' +
      'fill="#FFC12E" stroke="#E39A00" stroke-width="1.2" stroke-linejoin="round"/>' +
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

  function introScreen(kind) {
    return {
      id: 'intro-' + kind,
      build: function () {
        return el(
          '<div class="screen">' +
          '<button class="hero" data-act="tapShape" data-shape="' + kind + '" aria-label="' + t().shapeNames[kind] + '">' +
          '<span class="hero-shape">' + shapeSVG(kind, SHAPE_COLORS[kind], { face: true }) + '</span>' +
          '<span class="hero-name">' + t().shapeNames[kind] + '</span>' +
          '<span class="hero-hint">' + t().tapHint + '</span>' +
          '</button>' +
          '</div>'
        );
      },
      say: function () { return 'intro_' + kind; }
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
      title: cfg.title,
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
          q.textContent = cfg.title();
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

  function game1Rounds() {
    return shuffle(SHAPES.slice()).map(function (target) {
      var others = shuffle(SHAPES.filter(function (s) { return s !== target; })).slice(0, 2);
      var list = shuffle([target].concat(others));
      var cols = shuffle(GAME_COLORS);
      return {
        say: 'g1_' + target,
        mid: '<div class="target">' + shapeSVG(target, SHAPE_COLORS[target]) +
             '<span class="target-name">' + t().shapeNames[target] + '</span></div>',
        optionClass: 'grid3',
        options: list.map(function (s, k) {
          return { html: shapeSVG(s, cols[k]), ok: s === target };
        })
      };
    });
  }

  function game2Rounds() {
    return shuffle([3, 5, 6, 8]).slice(0, 3).map(function (n) {
      var apples = '';
      for (var i = 0; i < n; i++) apples += '<span class="apple">' + appleSVG() + '</span>';
      var pool = [n - 2, n - 1, n + 1, n + 2, n + 3].filter(function (v) { return v >= 1 && v <= 10; });
      var wrong = shuffle(pool).slice(0, 2);
      var options = shuffle([n].concat(wrong)).map(function (v) {
        return { html: '<span class="numbtn">' + v + '</span>', ok: v === n, cls: 'numtile' };
      });
      return {
        say: 'g2_say',
        mid: '<div class="apples">' + apples + '</div>',
        optionClass: 'grid3',
        options: options
      };
    });
  }

  var PATTERNS = [
    { seq: ['circle', 'square', 'circle', 'square'], answer: 'circle' },
    { seq: ['triangle', 'triangle', 'square', 'triangle', 'triangle'], answer: 'square' },
    { seq: ['circle', 'circle', 'triangle', 'circle', 'circle'], answer: 'triangle' },
    { seq: ['square', 'rectangle', 'square', 'rectangle'], answer: 'square' },
    { seq: ['triangle', 'circle', 'triangle', 'circle'], answer: 'triangle' }
  ];

  function game3Rounds() {
    return shuffle(PATTERNS.slice()).slice(0, 3).map(function (p) {
      var cols = shuffle(GAME_COLORS);
      var seqHTML = p.seq.map(function (s, k) {
        return '<span class="seq-tile">' + shapeSVG(s, cols[k % cols.length]) + '</span>';
      }).join('');
      seqHTML += '<span class="seq-tile is-blank">?</span>';
      var others = shuffle(SHAPES.filter(function (s) { return s !== p.answer; })).slice(0, 2);
      var list = shuffle([p.answer].concat(others));
      var ocols = shuffle(GAME_COLORS);
      return {
        say: 'g3_say',
        mid: '<div class="pattern">' + seqHTML + '</div>',
        optionClass: 'grid3',
        options: list.map(function (s, k) {
          return { html: shapeSVG(s, ocols[k]), ok: s === p.answer };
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
        var chips = SHAPES.map(function (s) {
          return '<span class="learned-chip">' + shapeSVG(s, SHAPE_COLORS[s]) + '<b>' + t().shapeNames[s] + '</b></span>';
        }).join('');
        var stars = '';
        for (var i = 0; i < Math.min(state.stars, 12); i++) stars += starSVG();
        return el(
          '<div class="screen finish">' +
          '<div class="stars-big">' + stars + '</div>' +
          '<h1 class="h1">' + t().finishTitle + '</h1>' +
          '<p class="sub">' + fmt(t().finishSay, { s: starWord(state.stars) }) + '</p>' +
          '<div class="learned">' + chips + '</div>' +
          '<div class="learned"><span class="learned-chip wide"><span class="numeral small">1 2 3 4 5 6 7 8 9 10</span></span></div>' +
          '<button class="again" data-act="again">' + t().again + '</button>' +
          '<a class="again nextlesson" href="letters.html">' + t().nextLesson + '</a>' +
          '<div class="parent"><h3>' + t().parentTitle + '</h3><p>' + t().parentBody + '</p></div>' +
          '</div>'
        );
      },
      say: function () { return ['finish_a', starLine(state.stars)]; }
    };
  }

  function makeScreens() {
   return [
    {
      id: 'welcome',
      build: function () {
        var minis = SHAPES.map(function (s) {
          return '<span class="mini">' + shapeSVG(s, SHAPE_COLORS[s]) + '</span>';
        }).join('');
        return el(
          '<div class="screen welcome">' +
          '<button class="mascot" data-act="hello" aria-label="' + t().tapSun + '">' + sunSVG() +
          '<span class="mascot-hint">' + t().tapSun + '</span></button>' +
          '<h1 class="h1">' + t().welcomeTitle + '</h1>' +
          '<p class="sub">' + t().welcomeSub + '</p>' +
          '<div class="minis">' + minis + '</div>' +
          '</div>'
        );
      },
      say: function () { return 'welcome'; },
      nextLabel: function () { return t().start; }
    },
    introScreen('circle'),
    introScreen('square'),
    introScreen('triangle'),
    introScreen('rectangle'),
    gameScreen({ id: 'game1', title: function () { return t().g1Title; }, makeRounds: game1Rounds }),
    numbersScreen(1, 5),
    numbersScreen(6, 10),
    gameScreen({ id: 'game2', title: function () { return t().g2Title; }, makeRounds: game2Rounds }),
    gameScreen({ id: 'game3', title: function () { return t().g3Title; }, makeRounds: game3Rounds }),
    finishScreen()
   ];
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
      // On the first screen, if the phone blocked the greeting until it was
      // touched, say it now and then move on.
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

      if (act === 'hello') {
        pending = null;
        playLine('welcome');
        return;
      }
      if (act === 'pick' && currentScreen && currentScreen.onPick) {
        currentScreen.onPick(btn);
        return;
      }
      if (act === 'tapShape') {
        var kind = btn.getAttribute('data-shape');
        popSound();
        btn.classList.remove('tapped');
        void btn.offsetWidth;
        btn.classList.add('tapped');
        celebrate();
        playLine('tap_' + kind);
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
      if (act === 'again') {
        restart();
        return;
      }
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
