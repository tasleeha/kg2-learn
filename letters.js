var LETTERS = {
  ar: [
{"ch":"أ","name":"ألف","sound":"أَ","word":"أرنب","emoji":"🐰"},
{"ch":"ب","name":"باء","sound":"بَ","word":"بطة","emoji":"🦆"},
{"ch":"ت","name":"تاء","sound":"تَ","word":"تفاحة","emoji":"🍎"},
{"ch":"ث","name":"ثاء","sound":"ثَ","word":"ثعلب","emoji":"🦊"},
{"ch":"ج","name":"جيم","sound":"جَ","word":"جمل","emoji":"🐪"},
{"ch":"ح","name":"حاء","sound":"حَ","word":"حصان","emoji":"🐴"},
{"ch":"خ","name":"خاء","sound":"خَ","word":"خروف","emoji":"🐑"},
{"ch":"د","name":"دال","sound":"دَ","word":"دب","emoji":"🐻"},
{"ch":"ذ","name":"ذال","sound":"ذَ","word":"ذرة","emoji":"🌽"},
{"ch":"ر","name":"راء","sound":"رَ","word":"راديو","emoji":"📻"},
{"ch":"ز","name":"زاي","sound":"زَ","word":"زرافة","emoji":"🦒"},
{"ch":"س","name":"سين","sound":"سَ","word":"سمكة","emoji":"🐟"},
{"ch":"ش","name":"شين","sound":"شَ","word":"شمس","emoji":"☀️"},
{"ch":"ص","name":"صاد","sound":"صَ","word":"صقر","emoji":"🦅"},
{"ch":"ض","name":"ضاد","sound":"ضَ","word":"ضفدع","emoji":"🐸"},
{"ch":"ط","name":"طاء","sound":"طَ","word":"طماطم","emoji":"🍅"},
{"ch":"ظ","name":"ظاء","sound":"ظَ","word":"ظرف","emoji":"✉️"},
{"ch":"ع","name":"عين","sound":"عَ","word":"عنب","emoji":"🍇"},
{"ch":"غ","name":"غين","sound":"غَ","word":"غزال","emoji":"🦌"},
{"ch":"ف","name":"فاء","sound":"فَ","word":"فيل","emoji":"🐘"},
{"ch":"ق","name":"قاف","sound":"قَ","word":"قمر","emoji":"🌙"},
{"ch":"ك","name":"كاف","sound":"كَ","word":"كتاب","emoji":"📖"},
{"ch":"ل","name":"لام","sound":"لَ","word":"ليمون","emoji":"🍋"},
{"ch":"م","name":"ميم","sound":"مَ","word":"موز","emoji":"🍌"},
{"ch":"ن","name":"نون","sound":"نَ","word":"نحلة","emoji":"🐝"},
{"ch":"ه","name":"هاء","sound":"هَ","word":"هاتف","emoji":"📱"},
{"ch":"و","name":"واو","sound":"وَ","word":"وردة","emoji":"🌹"},
{"ch":"ي","name":"ياء","sound":"يَ","word":"يد","emoji":"✋"}
  ],
  en: [
{"ch":"A","name":"ay","sound":"ah","word":"apple","emoji":"🍎"},
{"ch":"B","name":"bee","sound":"buh","word":"ball","emoji":"⚽"},
{"ch":"C","name":"see","sound":"kuh","word":"cat","emoji":"🐱"},
{"ch":"D","name":"dee","sound":"duh","word":"dog","emoji":"🐶"},
{"ch":"E","name":"ee","sound":"eh","word":"egg","emoji":"🥚"},
{"ch":"F","name":"ef","sound":"fuh","word":"fish","emoji":"🐟"},
{"ch":"G","name":"jee","sound":"guh","word":"goat","emoji":"🐐"},
{"ch":"H","name":"aitch","sound":"huh","word":"hat","emoji":"🎩"},
{"ch":"I","name":"eye","sound":"ih","word":"ice cream","emoji":"🍦"},
{"ch":"J","name":"jay","sound":"juh","word":"jeep","emoji":"🚙"},
{"ch":"K","name":"kay","sound":"kuh","word":"key","emoji":"🔑"},
{"ch":"L","name":"el","sound":"luh","word":"lion","emoji":"🦁"},
{"ch":"M","name":"em","sound":"muh","word":"moon","emoji":"🌙"},
{"ch":"N","name":"en","sound":"nuh","word":"nose","emoji":"👃"},
{"ch":"O","name":"oh","sound":"aw","word":"orange","emoji":"🍊"},
{"ch":"P","name":"pee","sound":"puh","word":"pencil","emoji":"✏️"},
{"ch":"Q","name":"cue","sound":"kwuh","word":"queen","emoji":"👑"},
{"ch":"R","name":"ar","sound":"ruh","word":"rabbit","emoji":"🐰"},
{"ch":"S","name":"ess","sound":"suh","word":"sun","emoji":"☀️"},
{"ch":"T","name":"tee","sound":"tuh","word":"tree","emoji":"🌳"},
{"ch":"U","name":"you","sound":"uh","word":"umbrella","emoji":"☂️"},
{"ch":"V","name":"vee","sound":"vuh","word":"van","emoji":"🚐"},
{"ch":"W","name":"double-you","sound":"wuh","word":"water","emoji":"💧"},
{"ch":"X","name":"ex","sound":"ks","word":"xylophone","emoji":"🎶"},
{"ch":"Y","name":"why","sound":"yuh","word":"yellow","emoji":"🟡"},
{"ch":"Z","name":"zee","sound":"zuh","word":"zebra","emoji":"🦓"}
  ]
};

var PARTS = {
  ar: [
{"label":"الجزء الأول","from":0,"to":7},
{"label":"الجزء التاني","from":7,"to":14},
{"label":"الجزء التالت","from":14,"to":21},
{"label":"الجزء الرابع","from":21,"to":28}
  ],
  en: [
{"label":"Part one","from":0,"to":7},
{"label":"Part two","from":7,"to":14},
{"label":"Part three","from":14,"to":21},
{"label":"Part four","from":21,"to":26}
  ]
};
/* تعلّم مع نور — الحروف | Learn with Nour — letters
   Unit 2 of the KG2 lessons. Same template as the shapes unit: recorded clips,
   no device voices, big targets, no punishment. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ text */

  var TXT = {
    ar: {
      next: 'التالي',
      start: 'يلا نبدأ',
      again: 'العب تاني',
      langBtn: 'EN',
      menuTitle: 'الحروف',
      menuSub: 'اختار جزء ونلعب',
      other: 'حروف إنجليزي؟ دوس EN',
      backShapes: 'الدرس الأول: الأشكال والأرقام',
      partNext: 'الجزء اللي بعده',
      pickPart: 'اختار جزء تاني',
      tapLetter: 'دوس على الحرف',
      soundChip: 'صوته',
      repeat: 'اسمع تاني',
      home: 'من الأول',
      parentTitle: 'للوالد أو الوالدة',
      parentBody: 'الجزء ده بيعلم الحرف شكله واسمه وصوته وكلمة بتبدأ بيه، وفيه تلات ألعاب. الصوت كله مسجّل جوه الموقع، والكلام مكتوب تحت على الشاشة. مفيش إعلانات ولا روابط خارجية.',
      lettersWord: 'حروف',
      g1Title: 'هات الحرف',
      g2Title: 'أول حرف',
      g3Title: 'كمّل الحروف',
      nextUnit: 'الدرس التالت: الألوان والأرقام',
      back: 'الرجوع للحروف',
      finishSay: 'شاطر جداً! اتعلمت حروف جديدة، وخدت {s}.',
      starWords: {
        1: 'نجمة واحدة', 2: 'نجمتين', 3: 'تلات نجوم', 4: 'أربع نجوم', 5: 'خمس نجوم',
        6: 'ست نجوم', 7: 'سبع نجوم', 8: 'تمان نجوم', 9: 'تسع نجوم', 10: 'عشر نجوم',
        11: 'حداشر نجمة', 12: 'اتناشر نجمة', many: 'نجوم كتير'
      }
    },
    en: {
      langBtn: 'ع',
      next: 'Next',
      start: "Let's start",
      again: 'Play again',
      menuTitle: 'Letters',
      menuSub: 'Pick a part and play',
      other: 'Arabic letters? Tap ع',
      backShapes: 'Lesson one: shapes and numbers',
      partNext: 'Next part',
      pickPart: 'Pick another part',
      tapLetter: 'Tap the letter',
      soundChip: 'its sound',
      repeat: 'Say it again',
      home: 'Start over',
      parentTitle: 'For the parent',
      parentBody: 'This part teaches the letter shape, its name, its sound and a word that starts with it, with three games. Every line is a recorded clip inside the site, and the words are written under the screen. No ads and no outside links.',
      lettersWord: 'letters',
      g1Title: 'Find the letter',
      g2Title: 'First letter',
      g3Title: 'Finish the line',
      nextUnit: 'Lesson three: colours and numbers',
      back: 'Back to the parts',
      finishSay: 'Great job! You learned new letters. You got {s}.',
      starWords: {
        1: 'one star', 2: 'two stars', 3: 'three stars', 4: 'four stars', 5: 'five stars',
        6: 'six stars', 7: 'seven stars', 8: 'eight stars', 9: 'nine stars', 10: 'ten stars',
        11: 'eleven stars', 12: 'twelve stars', many: 'lots of stars'
      }
    }
  };

  var state = { lang: 'ar', stars: 0, sound: true, part: 0, idx: 0 };

  /* ------------------------------------------------------------------ dom */

  var stage, foot, btnNext, btnLang, btnRepeat, btnHome, starCountEl, captionEl;
  var nextEnabled = false;
  var currentScreen = null;
  var screens = [];

  /* --------------------------------------------------------------- helpers */

  function t() { return TXT[state.lang]; }
  function letters() { return LETTERS[state.lang]; }
  function parts() { return PARTS[state.lang]; }

  function fmt(s, o) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] !== undefined ? o[k] : m; });
  }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = String(html).trim();
    return d.firstElementChild;
  }
  function nowMs() { return (window.performance && performance.now) ? performance.now() : Date.now(); }

  /* ----------------------------------------------------------------- audio */
  /* One MP3 per language holds every line; letters-times.json says where each
     line starts and how long it runs. No device voices involved. */

  var AUDIO_FILES = { ar: 'letters-ar.mp3', en: 'letters-en.mp3' };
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
    xhr.open('GET', 'letters-times.json', true);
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
      o.connect(g); g.connect(a.destination);
      o.start(start); o.stop(start + dur + 0.03);
    });
  }
  function goodSound() { beep([[523, 0.14], [659, 0.14], [784, 0.22]]); }
  function softSound() { beep([[330, 0.16], [294, 0.2]]); }
  function popSound() { beep([[700, 0.1]]); }

  function starSVG() {
    return '<svg class="star" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M12 2.4l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.47l-5.9 3.1 1.13-6.57L2.45 9.34l6.6-.96z" ' +
      'fill="#FFC12E" stroke="#E39A00" stroke-width="1.2" stroke-linejoin="round"/>' +
      '</svg>';
  }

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
  function resetStars() { state.stars = 0; if (starCountEl) starCountEl.textContent = '0'; }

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

  function menuScreen() {
    var lang = state.lang;
    return {
      id: 'menu',
      hideNext: true,
      build: function () {
        var ps = parts();
        var cards = ps.map(function (p, k) {
          var ls = letters().slice(p.from, p.to).map(function (l) {
            return '<span class="lp">' + l.ch + '</span>';
          }).join('');
          return '<button class="partcard" data-act="part" data-part="' + k + '">' +
            '<span class="partname">' + p.label + '</span>' +
            '<span class="partletters">' + ls + '</span>' +
            '</button>';
        }).join('');
        return el('<div class="screen menu">' +
          '<h1 class="h1">' + t().menuTitle + '</h1>' +
          '<p class="sub">' + t().menuSub + '</p>' +
          '<div class="partlist">' + cards + '</div>' +
          '<button class="linkbtn" data-act="switchlang">' + t().other + '</button>' +
          '<a class="linkbtn" href="index.html">' + t().backShapes + '</a>' +
          '<a class="linkbtn" href="colors.html">' + t().nextUnit + '</a>' +
          '</div>');
      },
      say: function () { return 'menu'; }
    };
  }

  function partIntroScreen(k) {
    var p = parts()[k];
    var ls = letters().slice(p.from, p.to);
    return {
      id: 'part' + k,
      build: function () {
        var chips = ls.map(function (l) { return '<span class="chipletter">' + l.ch + '</span>'; }).join('');
        return el('<div class="screen partintro">' +
          '<h1 class="h1">' + p.label + '</h1>' +
          '<div class="letterrow">' + chips + '</div>' +
          '<p class="sub">' + ls.length + ' ' + t().lettersWord + '</p>' +
          '</div>');
      },
      say: function () { return 'p_' + state.lang + '_' + k; },
      nextLabel: function () { return t().start; }
    };
  }

  function letterScreen(i) {
    var L = letters()[i];
    var lang = state.lang;
    return {
      id: 'letter' + i,
      build: function () {
        return el('<div class="screen letter">' +
          '<button class="bigletter" data-act="sayname" data-i="' + i + '">' + L.ch + '</button>' +
          '<div class="lname">' + L.name + '</div>' +
          '<button class="soundchip" data-act="saysound" data-i="' + i + '">' + L.sound + '<i>' + t().soundChip + '</i></button>' +
          '<button class="wordcard" data-act="sayword" data-i="' + i + '">' +
          '<span class="wordemoji">' + L.emoji + '</span>' +
          '<span class="wordtext">' + L.word + '</span>' +
          '</button>' +
          '</div>');
      },
      say: function () { return ['n_' + lang + '_' + i, 's_' + lang + '_' + i, 'w_' + lang + '_' + i]; }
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
        var node = el('<div class="screen game">' +
          '<div class="game-head"><span class="badge"></span><h2 class="h2 q"></h2></div>' +
          '<div class="game-body"><div class="mid"></div><div class="opts"></div></div>' +
          '</div>');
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
          playLine(pick(['praise_1', 'praise_2', 'praise_3', 'praise_4']));
          setNext(true);
        } else {
          softSound();
          btn.classList.add('is-wrong');
          setTimeout(function () { btn.classList.remove('is-wrong'); }, 600);
          playLine(pick(['retry_1', 'retry_2', 'retry_3']));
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

  function partIndexes(k) {
    var p = parts()[k];
    var out = [];
    for (var i = p.from; i < p.to; i++) out.push(i);
    return out;
  }

  function game1Rounds(k) {
    var lang = state.lang;
    var idxs = partIndexes(k);
    var L = letters();
    return shuffle(idxs).slice(0, 4).map(function (target) {
      var others = shuffle(idxs.filter(function (x) { return x !== target; })).slice(0, 2);
      var list = shuffle([target].concat(others));
      return {
        say: ['g1', 'n_' + lang + '_' + target],
        mid: '<div class="bigtarget">' + L[target].ch + '</div>',
        optionClass: 'grid3',
        options: list.map(function (x) {
          return { html: '<span class="optletter">' + L[x].ch + '</span>', ok: x === target };
        })
      };
    });
  }

  function game2Rounds(k) {
    var lang = state.lang;
    var idxs = partIndexes(k);
    var L = letters();
    return shuffle(idxs).slice(0, 3).map(function (target) {
      var others = shuffle(idxs.filter(function (x) { return x !== target; })).slice(0, 2);
      var list = shuffle([target].concat(others));
      return {
        say: ['g2', 'w_' + lang + '_' + target],
        mid: '<div class="wordbig"><span class="wordemoji">' + L[target].emoji + '</span><span class="wordtext">' + L[target].word + '</span></div>',
        optionClass: 'grid3',
        options: list.map(function (x) {
          return { html: '<span class="optletter">' + L[x].ch + '</span>', ok: x === target };
        })
      };
    });
  }

  function game3Rounds(k) {
    var idxs = partIndexes(k);
    var L = letters();
    var starts = idxs.slice(0, Math.max(1, idxs.length - 3));
    return shuffle(starts).slice(0, 3).map(function (s0) {
      var run = [s0, s0 + 1, s0 + 2, s0 + 3];
      var hide = 1 + rnd(3);
      var target = run[hide];
      var mid = run.map(function (x, j) {
        return '<span class="seqletter' + (j === hide ? ' is-blank' : '') + '">' + (j === hide ? '?' : L[x].ch) + '</span>';
      }).join('');
      var others = shuffle(idxs.filter(function (x) { return x !== target; })).slice(0, 2);
      var list = shuffle([target].concat(others));
      return {
        say: ['g3'],
        mid: '<div class="seqrow">' + mid + '</div>',
        optionClass: 'grid3',
        options: list.map(function (x) {
          return { html: '<span class="optletter">' + L[x].ch + '</span>', ok: x === target };
        })
      };
    });
  }

  function starLine(n) { return (n >= 1 && n <= 12) ? 'stars_' + n : 'stars_many'; }

  function starWord(n) {
    var w = t().starWords;
    return (n >= 1 && n <= 12) ? w[n] : w.many;
  }

  function finishScreen(k) {
    var p = parts()[k];
    var L = letters();
    var chips = L.slice(p.from, p.to).map(function (l) {
      return '<span class="learned-chip"><b class="lchip">' + l.ch + '</b><span class="lchipname">' + l.name + '</span></span>';
    }).join('');
    return {
      id: 'finish',
      hideNext: true,
      build: function () {
        var stars = '';
        for (var i = 0; i < Math.min(state.stars, 12); i++) stars += starSVG();
        var hasNext = k + 1 < parts().length;
        return el('<div class="screen finish">' +
          '<div class="stars-big">' + stars + '</div>' +
          '<h1 class="h1">' + t().again + '؟</h1>' +
          '<p class="sub">' + fmt(t().finishSay, { s: starWord(state.stars) }) + '</p>' +
          '<div class="learned">' + chips + '</div>' +
          (hasNext
            ? '<button class="again" data-act="nextpart">' + t().partNext + '</button>'
            : '<button class="again" data-act="menu">' + t().pickPart + '</button>') +
          '<button class="linkbtn" data-act="menu">' + t().pickPart + '</button>' +
          '<a class="again nextlesson" href="colors.html">' + t().nextUnit + '</a>' +
          '<div class="parent"><h3>' + t().parentTitle + '</h3><p>' + t().parentBody + '</p></div>' +
          '</div>');
      },
      say: function () { return ['finish_a', starLine(state.stars)]; }
    };
  }

  function buildPartScreens(k) {
    var p = parts()[k];
    var out = [partIntroScreen(k)];
    for (var i = p.from; i < p.to; i++) out.push(letterScreen(i));
    out.push(gameScreen({ id: 'g1', title: function () { return t().g1Title; }, makeRounds: function () { return game1Rounds(k); } }));
    out.push(gameScreen({ id: 'g2', title: function () { return t().g2Title; }, makeRounds: function () { return game2Rounds(k); } }));
    out.push(gameScreen({ id: 'g3', title: function () { return t().g3Title; }, makeRounds: function () { return game3Rounds(k); } }));
    out.push(finishScreen(k));
    return out;
  }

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

  function showMenu() {
    state.part = -1;
    screens = [menuScreen()];
    go(0);
  }

  function startPart(k) {
    if (k < 0 || k >= parts().length) { showMenu(); return; }
    state.part = k;
    resetStars();
    screens = buildPartScreens(k);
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
    var part = state.part;
    var idx = state.idx;
    if (part < 0) { showMenu(); return; }
    screens = buildPartScreens(part);
    go(Math.min(idx, screens.length - 1));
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
      if (currentScreen && currentScreen.onNext) { currentScreen.onNext(); return; }
      go(state.idx + 1);
    });

    btnLang.addEventListener('click', function () { ac(); setLang(state.lang === 'ar' ? 'en' : 'ar'); });
    btnRepeat.addEventListener('click', function () {
      ac();
      var line = lastLine || (currentScreen && currentScreen.say && currentScreen.say());
      if (line) playLine(line);
    });
    btnHome.addEventListener('click', function () { ac(); showMenu(); });

    stage.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!btn) return;
      var act = btn.getAttribute('data-act');
      ac();

      if (act === 'part') { startPart(parseInt(btn.getAttribute('data-part'), 10)); return; }
      if (act === 'switchlang') { setLang(state.lang === 'ar' ? 'en' : 'ar'); return; }
      if (act === 'menu') { showMenu(); return; }
      if (act === 'nextpart') { startPart(state.part + 1); return; }
      if (act === 'sayname') { popSound(); playLine('n_' + state.lang + '_' + btn.getAttribute('data-i')); return; }
      if (act === 'saysound') { popSound(); playLine('s_' + state.lang + '_' + btn.getAttribute('data-i')); return; }
      if (act === 'sayword') { popSound(); playLine('w_' + state.lang + '_' + btn.getAttribute('data-i')); return; }
      if (act === 'pick' && currentScreen && currentScreen.onPick) { currentScreen.onPick(btn); return; }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bind();
    loadClips(function () {
      audioEl(state.lang);
      showMenu();
    });
  });
})();
