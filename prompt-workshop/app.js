(function () {
  'use strict';

  /* ---------- data ---------- */

  var CONCEPTS = [
    {
      id: 'hero', title: 'لقطة إعلان كلاسيك',
      why: 'مركزية ونضيفة، الموديل أو المنتج هو البطل. الأنسب للإعلان الرسمي.',
      lead: 'luxury premium campaign photograph of',
      pose: { person: 'confident composed expression, looking straight at camera, centered symmetrical framing', product: 'hero product shot, centered symmetrical, product perfectly upright with crisp edges' },
      camera: 'front-facing eye-level, 85mm f/1.8, shallow depth of field', camAr: 'من قدام وبمستوى العين، عدسة 85 ملم',
      light: 'clean even studio softbox lighting', lightAr: 'سوفت بوكس ستوديو ناعم ومتساوي',
      bg: 'seamless solid-color studio backdrop', bgAr: 'خلفية ستوديو سادة',
      palette: 'warm beige and cream tones', palAr: 'بيج وكريمي دافي'
    },
    {
      id: 'lifestyle', title: 'لقطة حياة طبيعية',
      why: 'شكلها عفوي وقريبة من الناس، بتدي ثقة وإحساس حقيقي.',
      lead: 'authentic lifestyle advertising photograph of',
      pose: { person: 'candid natural moment, relaxed genuine expression, mid-action', product: 'product naturally in use in a hand, candid everyday moment' },
      camera: 'three-quarter angle, 50mm f/2, subtle depth of field', camAr: 'زاوية تلات أرباع، عدسة 50 ملم',
      light: 'soft natural window light, gentle shadows', lightAr: 'ضوء شباك طبيعي ناعم',
      bg: 'bright modern home interior, softly blurred', bgAr: 'ديكور بيت عصري مغبّش بنعومة',
      palette: 'warm neutral tones with a touch of green', palAr: 'ألوان محايدة دافية مع لمسة خضرا'
    },
    {
      id: 'cinematic', title: 'لقطة سينمائية فخمة',
      why: 'درامية وجريئة، بتلفت النظر وتدي إحساس البراند الكبير.',
      lead: 'cinematic high-end advertising still of',
      pose: { person: 'intense confident gaze, strong powerful posture, slightly low camera angle', product: 'dramatic hero angle, product glowing with rim light, subtle reflections on a glossy surface' },
      camera: 'low angle, 35mm anamorphic lens, shallow depth of field', camAr: 'زاوية واطية، عدسة سينمائية 35 ملم',
      light: 'dramatic rim light with soft key light, deep controlled shadows', lightAr: 'إضاءة حواف درامية وظلال عميقة',
      bg: 'dark elegant backdrop with subtle haze', bgAr: 'خلفية غامقة أنيقة مع ضباب خفيف',
      palette: 'deep black with warm gold accents', palAr: 'أسود عميق مع لمسات دهبي'
    },
    {
      id: 'closeup', title: 'كلوز أب تفاصيل',
      why: 'تقريب شديد يبين الجودة والتفاصيل، ممتاز للجلد والخامات.',
      lead: 'ultra close-up editorial beauty photograph of',
      pose: { person: 'tight crop on face and jawline, calm direct gaze, head slightly turned', product: 'extreme close-up macro of the product details and texture' },
      camera: 'close-up, 100mm macro lens, f/2.8, razor-thin focus plane', camAr: 'تقريب شديد، عدسة ماكرو 100 ملم',
      light: 'soft beauty-dish light with gentle fill, sculpting highlights', lightAr: 'إضاءة بيوتي ديش بتبرز الملامح',
      bg: 'smooth neutral gradient backdrop', bgAr: 'خلفية متدرجة محايدة',
      palette: 'soft neutral skin-friendly tones', palAr: 'ألوان ناعمة مريحة للجلد'
    },
    {
      id: 'golden', title: 'لقطة غروب في الخارج',
      why: 'ضوء دافي وأجواء خليجية مفتوحة، مناسبة للسوشيال والحملات.',
      lead: 'golden hour outdoor campaign photograph of',
      pose: { person: 'walking naturally toward camera, warm confident smile, wind in the clothing', product: 'product placed on a sunlit stone surface, natural outdoor setting' },
      camera: 'eye-level, 70mm telephoto compression, f/2', camAr: 'بمستوى العين، عدسة تيليفوتو 70 ملم',
      light: 'warm golden hour backlight with soft rim glow', lightAr: 'ضوء غروب دافي من الخلف',
      bg: 'desert dunes or a modern city skyline at sunset, softly blurred', bgAr: 'كثبان صحراء أو مدينة عصرية وقت الغروب',
      palette: 'warm amber, sand and soft orange', palAr: 'عنبري ورملي وبرتقالي هادي'
    },
    {
      id: 'bold', title: 'لقطة ألوان جريئة',
      why: 'خلفية ملونة وكادر مقصوص، شكل مودرن بيبان في الفيد.',
      lead: 'bold modern fashion-style advertising photograph of',
      pose: { person: 'strong editorial pose, chin slightly raised, tight crop, direct stare', product: 'product floating slightly with a crisp hard shadow, graphic composition' },
      camera: 'straight-on, 85mm f/4, tight crop with sharp focus', camAr: 'من قدام، كادر ضيق، عدسة 85 ملم',
      light: 'crisp direct flash with clean hard shadow', lightAr: 'فلاش مباشر بظل واضح',
      bg: 'saturated solid color studio backdrop', bgAr: 'خلفية ستوديو بلون مشبع',
      palette: 'one bold brand color with white and black', palAr: 'لون براند واحد قوي مع أبيض وأسود'
    }
  ];

  var TAIL = {
    person: 'ultra detailed, sharp focus, 8k, natural realistic skin texture with visible pores, no plastic airbrushed look, correct anatomy, natural hands with five fingers, catchlights in the eyes',
    product: 'ultra detailed, sharp focus, 8k, true-to-life materials and textures, accurate product shape and proportions, clean readable details, realistic reflections'
  };
  var TAIL_AR = {
    person: 'جلد طبيعي بمسام ظاهرة بدون تنعيم بلاستيك، وإيدين وأصابع سليمة',
    product: 'خامات حقيقية وتفاصيل واضحة وأبعاد المنتج مظبوطة'
  };
  var STRONG = [
    '',
    'professional color grading, tack-sharp focal point, rich micro-contrast, subtle film grain, balanced composition',
    'award-winning advertising photography, magazine-cover quality, high dynamic range, flawless art direction, premium finish, perfectly lit subject separation'
  ];
  var NEG = {
    person: 'blurry, plastic skin, airbrushed, distorted face, asymmetrical eyes, extra fingers, deformed hands, extra limbs, garbled text, watermark, logo, harsh shadows, oversaturated, low resolution, cartoon',
    product: 'blurry, distorted shape, wrong proportions, garbled text, fake logo, watermark, harsh shadows, oversaturated, low resolution, cluttered background, cartoon'
  };
  var RATIOS = [
    { value: '4:5', label: '4:5 بوست', text: 'Aspect ratio 4:5' },
    { value: '9:16', label: '9:16 ريلز', text: 'Aspect ratio 9:16, vertical' },
    { value: '1:1', label: '1:1 مربع', text: 'Aspect ratio 1:1, square' }
  ];

  var PHRASES = [
    ['تحديد الذقن', 'jawline contouring'], ['تحديد الفك', 'jawline definition'], ['عرض', 'offer'],
    ['عيادة تجميل', 'aesthetic clinic'], ['عناية بالبشرة', 'skincare'], ['العناية بالبشرة', 'skincare']
  ];
  var WORDS = {
    'سعودي': 'Saudi', 'سعوديه': 'Saudi', 'خليجي': 'Gulf Arab', 'خليجيه': 'Gulf Arab', 'مصري': 'Egyptian', 'مصريه': 'Egyptian', 'اماراتي': 'Emirati', 'اماراتيه': 'Emirati', 'كويتي': 'Kuwaiti', 'قطري': 'Qatari', 'اردني': 'Jordanian', 'عربي': 'Arab', 'عربيه': 'Arab',
    'رجل': 'man', 'راجل': 'man', 'شاب': 'young man', 'شب': 'young man', 'بنت': 'girl', 'فتاه': 'young woman', 'ست': 'woman', 'سيده': 'woman', 'امراه': 'woman', 'طفل': 'child', 'ولد': 'boy', 'عجوز': 'elderly man', 'دكتور': 'doctor', 'دكتوره': 'female doctor', 'موديل': 'model',
    'محجبه': 'woman wearing a hijab', 'عبايه': 'abaya', 'ثوب': 'white thobe', 'غتره': 'ghutra', 'شماغ': 'shemagh', 'لحيه': 'groomed beard', 'ذقن': 'chin', 'فك': 'jawline',
    'يمسك': 'holding', 'ماسك': 'holding', 'بيمسك': 'holding', 'حامل': 'holding', 'لابس': 'wearing', 'يلبس': 'wearing', 'يبتسم': 'smiling', 'مبتسم': 'smiling', 'يضحك': 'laughing', 'ينظر': 'looking', 'بيبص': 'looking', 'يلمس': 'touching', 'بيلمس': 'touching', 'يشرب': 'drinking',
    'منتج': 'product', 'عطر': 'perfume bottle', 'ساعه': 'watch', 'قهوه': 'coffee cup', 'كريم': 'cream jar', 'مرطب': 'moisturizer', 'شامبو': 'shampoo bottle', 'زجاجه': 'bottle', 'علبه': 'box', 'موبايل': 'smartphone', 'سياره': 'car', 'مطعم': 'restaurant', 'اكل': 'food', 'برجر': 'burger', 'بيتزا': 'pizza', 'عياده': 'clinic', 'اسنان': 'teeth', 'ابتسامه': 'smile', 'بشره': 'skin', 'شعر': 'hair', 'مكياج': 'makeup', 'ملابس': 'clothes', 'فستان': 'dress', 'حذاء': 'shoes', 'مجوهرات': 'jewelry', 'خاتم': 'ring', 'ساعات': 'watches',
    'اعلان': 'advertisement', 'حمله': 'campaign', 'فخم': 'luxury', 'فاخر': 'luxury', 'راقي': 'elegant', 'بسيط': 'minimal', 'جديد': 'new',
    'في': 'in', 'مع': 'with', 'علي': 'on', 'من': 'from', 'امام': 'in front of', 'داخل': 'inside', 'و': 'and', 'ب': 'with',
    'مراه': 'mirror', 'حمام': 'bathroom', 'مكتب': 'office', 'بيت': 'home', 'صحراء': 'desert', 'مدينه': 'city', 'بحر': 'sea', 'شاطئ': 'beach', 'ليل': 'night', 'كافيه': 'cafe', 'ذهب': 'gold',
    'ذهبي': 'gold', 'اسود': 'black', 'ابيض': 'white', 'احمر': 'red', 'ازرق': 'blue', 'اخضر': 'green', 'بيج': 'beige', 'وردي': 'pink',
    'واحد': 'one', 'اثنين': 'two'
  };

  function norm(w) {
    return w.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }

  function translate(input) {
    var s = norm(input.trim());
    if (!/[\u0600-\u06FF]/.test(s)) return { text: input.trim(), leftover: false };
    for (var p = 0; p < PHRASES.length; p++) s = s.split(norm(PHRASES[p][0])).join(' ' + PHRASES[p][1] + ' ');
    var leftover = false;
    var out = s.split(/[\s،,.؟!]+/).filter(Boolean).map(function (tok) {
      if (!/[\u0600-\u06FF]/.test(tok)) return tok;
      var tries = [tok, tok.replace(/^ال/, ''), tok.replace(/^[وبل]/, ''), tok.replace(/^[وبل]ال/, '')];
      for (var i = 0; i < tries.length; i++) if (WORDS[tries[i]]) return WORDS[tries[i]];
      leftover = true;
      return tok;
    });
    var text = out.join(' ')
      .replace(/\b(advertisement|campaign|new)\b/g, ' ')
      .replace(/\band\b/g, ',')
      .replace(/\s+,/g, ',')
      .replace(/\s+/g, ' ')
      .trim();
    text = text.replace(/\b(young man|man|woman|girl|boy|child|elderly man|female doctor|doctor) (Saudi|Egyptian|Gulf Arab|Emirati|Kuwaiti|Qatari|Jordanian|Arab)\b/g, '$2 $1');
    var seen = {};
    Object.keys(WORDS).forEach(function (k) {
      var v = WORDS[k];
      if (v.length < 4 || seen[v]) return;
      seen[v] = 1;
      var i = text.indexOf(v), j = text.indexOf(v, i + 1);
      if (i >= 0 && j > i) text = (text.slice(0, j) + text.slice(j + v.length)).replace(/\s+,/g, ',').replace(/\s+/g, ' ');
    });
    text = text.replace(/,\s*$/, '').trim();
    return { text: text, leftover: leftover };
  }

  function kindOf(english) {
    return /\b(man|woman|girl|boy|child|doctor|model|person|guy|lady|elderly|hijab|abaya|thobe|ghutra|beard|jawline|chin|smile|face)\b/i.test(english) ? 'person' : 'product';
  }

  function buildPrompt(c, core, kind, ratio, level) {
    var r = RATIOS.filter(function (x) { return x.value === ratio; })[0].text;
    var art = /^(Saudi|Egyptian|Gulf|Emirati|Kuwaiti|Qatari|Jordanian|Arab|young|elderly|man|woman|girl|boy|child|doctor|female)/i.test(core) ? 'a ' : '';
    var parts = [c.lead + ' ' + art + core, c.pose[kind], c.camera, c.light, c.bg, c.palette, TAIL[kind]];
    if (level > 0) parts.push(STRONG[level]);
    return parts.join(', ') + '. ' + r + '.';
  }

  /* ---------- state ---------- */

  var SAVE = 'pw.idea.v1';
  var state = {
    idea: '',
    sent: '',
    ratio: '4:5',
    level: 0,
    seed: 0,
    prompts: null,
    concepts: null,
    kind: 'person',
    tr: null
  };

  var W = { idea: 300, prompt: 360 };
  var POS0 = {
    idea: { x: 24, y: 40 },
    p0: { x: 400, y: 40 },
    p1: { x: 400, y: 600 },
    p2: { x: 400, y: 900 },
    p3: { x: 400, y: 1200 }
  };
  var pos = JSON.parse(JSON.stringify(POS0));
  var view = { x: 0, y: 0, s: 1 };

  var world = document.getElementById('world');
  var canvas = document.getElementById('canvas');
  var edges = document.getElementById('edges');
  var nodes = {};
  var copyAllBtn = document.querySelector('[data-act="copy-all"]');
  var mq = window.matchMedia('(max-width: 760px)');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function makeNode(id, step, title, w) {
    var n = el('div', 'pw-node');
    n.dataset.node = id;
    n.style.setProperty('--w', w + 'px');
    var head = el('div', 'pw-node-head');
    head.appendChild(el('span', 'pw-step', step));
    head.appendChild(el('b', null, title));
    head.appendChild(el('span', 'pw-grip', '⋮⋮'));
    var body = el('div', 'pw-node-body');
    n.appendChild(head);
    n.appendChild(body);
    n._head = head;
    n._body = body;
    applyPos(id, n);
    world.appendChild(n);
    nodes[id] = n;
    return n;
  }

  function applyPos(id, n) {
    n.style.setProperty('--x', pos[id].x + 'px');
    n.style.setProperty('--y', pos[id].y + 'px');
  }

  /* ---------- copy ---------- */

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function copy(text, btn, label) {
    var done = function () {
      btn.textContent = 'اتنسخ ✓';
      btn.classList.add('is-ok');
      setTimeout(function () {
        btn.textContent = label;
        btn.classList.remove('is-ok');
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text); done(); });
    } else {
      legacyCopy(text);
      done();
    }
  }

  /* ---------- build the canvas ---------- */

  var ideaNode, ideaInput, chipsBox, buildBtn, moreBtn, noteEl;

  function buildIdeaNode() {
    ideaNode = makeNode('idea', '١', 'فكرة الصورة', W.idea);
    ideaInput = el('textarea', 'pw-input');
    ideaInput.rows = 4;
    ideaInput.placeholder = 'مثال: رجل سعودي لابس ثوب وغترة بيمسك عطر فخم';
    ideaInput.setAttribute('aria-label', 'فكرة الصورة');
    ideaInput.addEventListener('input', function () { state.idea = ideaInput.value; save(); });

    var field = el('div');
    field.appendChild(el('span', 'pw-label', 'المقاس'));
    chipsBox = el('div', 'pw-chips');
    RATIOS.forEach(function (r) {
      var b = el('button', 'pw-chip', r.label);
      b.type = 'button';
      b.dataset.ratio = r.value;
      b.setAttribute('aria-pressed', String(r.value === state.ratio));
      b.addEventListener('click', function () {
        state.ratio = r.value;
        Array.prototype.forEach.call(chipsBox.children, function (c) {
          c.setAttribute('aria-pressed', String(c.dataset.ratio === state.ratio));
        });
        save();
        if (state.sent) render();
      });
      chipsBox.appendChild(b);
    });
    field.appendChild(chipsBox);

    var row = el('div', 'pw-row');
    buildBtn = el('button', 'pw-btn is-primary', 'ابني البرومتات');
    buildBtn.type = 'button';
    buildBtn.disabled = true;
    buildBtn.addEventListener('click', function () {
      if (state.idea.trim()) {
        state.sent = state.idea.trim();
        state.level = 0;
        state.seed = 0;
        render();
      }
    });
    moreBtn = el('button', 'pw-btn is-quiet', '٣ أفكار جديدة');
    moreBtn.type = 'button';
    moreBtn.disabled = true;
    moreBtn.addEventListener('click', function () {
      if (state.sent) { state.seed = (state.seed + 1) % 5; render(); }
    });
    row.appendChild(buildBtn);
    row.appendChild(moreBtn);

    noteEl = el('p', 'pw-note', 'في كلمات سبتها زي ما هي. الإنجليزي أدق.');
    noteEl.hidden = true;

    ideaNode._body.appendChild(ideaInput);
    ideaNode._body.appendChild(field);
    ideaNode._body.appendChild(row);
    ideaNode._body.appendChild(noteEl);
  }

  function buildPromptNodes() {
    var ids = ['p0', 'p1', 'p2', 'p3'];
    ids.forEach(function (id, i) {
      var n = makeNode(id, '٢', i === 0 ? 'البرومت الأساسي' : 'فكرة ' + i, W.prompt);
      n._titleEl = n._head.querySelector('b');
    });
  }

  /* ---------- render ---------- */

  function render() {
    var tr = state.sent ? translate(state.sent) : null;
    state.tr = tr;
    state.kind = tr ? kindOf(tr.text) : 'person';
    var start = (state.seed * 3) % 5;
    var concepts = [CONCEPTS[0]].concat([0, 1, 2].map(function (i) { return CONCEPTS[1 + ((start + i) % 5)]; }));
    state.concepts = concepts;
    state.prompts = tr ? concepts.map(function (c) { return buildPrompt(c, tr.text, state.kind, state.ratio, state.level); }) : null;

    moreBtn.disabled = !state.prompts;
    noteEl.hidden = !(tr && tr.leftover);
    copyAllBtn.disabled = !state.prompts;

    renderMain();
    [1, 2, 3].forEach(function (i) { renderIdea(i); });
    requestAnimationFrame(drawEdges);
  }

  function renderMain() {
    var n = nodes.p0;
    var body = n._body;
    body.textContent = '';
    n._titleEl.textContent = 'البرومت الأساسي';
    if (!state.prompts) {
      body.appendChild(el('p', 'pw-empty', 'اكتب الفكرة واضغط «ابني البرومتات».'));
      return;
    }
    var main = state.prompts[0];
    var c = state.concepts[0];
    var kind = state.kind;

    body.appendChild(el('div', 'pw-prompt', main));

    var row = el('div', 'pw-row');
    var copyMain = el('button', 'pw-btn is-primary is-mini', 'انسخ البرومت');
    copyMain.type = 'button';
    copyMain.addEventListener('click', function () { copy(main, copyMain, 'انسخ البرومت'); });
    row.appendChild(copyMain);

    var strong = el('button', 'pw-btn is-quiet is-mini', state.level >= STRONG.length - 1 ? 'وصل أقصى قوة' : 'خليه أقوى');
    strong.type = 'button';
    strong.disabled = state.level >= STRONG.length - 1;
    strong.addEventListener('click', function () {
      state.level = Math.min(state.level + 1, STRONG.length - 1);
      render();
    });
    row.appendChild(strong);
    body.appendChild(row);

    body.appendChild(el('div', 'pw-sublabel', 'البرومت السلبي'));
    var neg = el('div', 'pw-prompt is-neg', NEG[kind]);
    body.appendChild(neg);
    var negRow = el('div', 'pw-row');
    var copyNeg = el('button', 'pw-btn is-quiet is-mini', 'انسخ السلبي');
    copyNeg.type = 'button';
    copyNeg.addEventListener('click', function () { copy(NEG[kind], copyNeg, 'انسخ السلبي'); });
    negRow.appendChild(copyNeg);
    body.appendChild(negRow);

    var why = el('div', 'pw-why');
    [['الزاوية', c.camAr], ['الإضاءة', c.lightAr], ['الخلفية', c.bgAr], ['الألوان', c.palAr], [kind === 'person' ? 'الجلد' : 'الخامة', TAIL_AR[kind]]]
      .forEach(function (pair) {
        var line = el('div');
        line.appendChild(el('b', null, pair[0] + ': '));
        line.appendChild(document.createTextNode(pair[1]));
        why.appendChild(line);
      });
    if (state.level > 0) {
      var extra = el('div');
      extra.appendChild(el('b', null, 'قوة إضافية ' + state.level + ': '));
      extra.appendChild(document.createTextNode('تدريج لوني وتفاصيل أحدّ'));
      why.appendChild(extra);
    }
    body.appendChild(why);
  }

  function renderIdea(i) {
    var n = nodes['p' + i];
    var body = n._body;
    body.textContent = '';
    if (!state.prompts) {
      n._titleEl.textContent = 'فكرة ' + i;
      body.appendChild(el('p', 'pw-empty', 'هتظهر هنا بعد البناء.'));
      return;
    }
    var c = state.concepts[i];
    var p = state.prompts[i];
    n._titleEl.textContent = 'فكرة ' + i + ': ' + c.title;
    body.appendChild(el('p', 'pw-why-line', c.why));
    body.appendChild(el('div', 'pw-prompt', p));
    var row = el('div', 'pw-row');
    var b = el('button', 'pw-btn is-quiet is-mini', 'انسخ');
    b.type = 'button';
    b.addEventListener('click', function () { copy(p, b, 'انسخ'); });
    row.appendChild(b);
    body.appendChild(row);
    body.appendChild(el('p', 'pw-meta', c.camAr + '، ' + c.lightAr + '.'));
  }

  /* ---------- canvas plumbing ---------- */

  function drawEdges() {
    if (mq.matches) { edges.textContent = ''; return; }
    var a = nodes.idea;
    var ax = a.offsetLeft + a.offsetWidth;
    var ay = a.offsetTop + 22;
    var d = '';
    ['p0', 'p1', 'p2', 'p3'].forEach(function (id) {
      var n = nodes[id];
      var bx = n.offsetLeft;
      var by = n.offsetTop + 22;
      var dx = Math.max(50, (bx - ax) / 2);
      d += 'M ' + ax + ' ' + ay + ' C ' + (ax + dx) + ' ' + ay + ', ' + (bx - dx) + ' ' + by + ', ' + bx + ' ' + by + ' ';
    });
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', 'pw-edge');
    edges.textContent = '';
    edges.appendChild(path);
    var h = Math.max.apply(null, ['p0', 'p1', 'p2', 'p3'].map(function (id) {
      return nodes[id].offsetTop + nodes[id].offsetHeight + 60;
    }));
    world.style.height = h + 'px';
    edges.setAttribute('height', h);
  }

  function applyView() {
    if (mq.matches) { world.style.transform = ''; return; }
    world.style.transform = 'translate(' + view.x + 'px, ' + view.y + 'px) scale(' + view.s + ')';
  }

  var CONTENT_W = 784;

  function home() {
    var w = canvas.clientWidth || 900;
    var s = Math.min(1, +((w - 32) / CONTENT_W).toFixed(2));
    view = { x: Math.max(0, Math.round((w - CONTENT_W * s) / 2)), y: 0, s: s };
    applyView();
  }

  function fit() {
    var w = canvas.clientWidth || 900;
    var h = canvas.clientHeight || 640;
    var wh = world.offsetHeight || 1460;
    var s = Math.min(w / 820, h / wh);
    view = { x: 8, y: 8, s: +Math.max(0.35, Math.min(1, s)).toFixed(2) };
    applyView();
  }

  function zoom(d) {
    if (mq.matches) return;
    view.s = Math.max(0.4, Math.min(1.4, +(view.s + d).toFixed(2)));
    applyView();
  }

  function bindDrag() {
    Object.keys(nodes).forEach(function (id) {
      var n = nodes[id];
      var drag = null;
      n._head.addEventListener('pointerdown', function (e) {
        if (mq.matches) return;
        e.stopPropagation();
        n._head.setPointerCapture(e.pointerId);
        drag = { sx: e.clientX, sy: e.clientY, px: pos[id].x, py: pos[id].y };
      });
      n._head.addEventListener('pointermove', function (e) {
        if (!drag) return;
        pos[id] = { x: drag.px + (e.clientX - drag.sx) / view.s, y: drag.py + (e.clientY - drag.sy) / view.s };
        applyPos(id, n);
        drawEdges();
      });
      var stop = function () { drag = null; };
      n._head.addEventListener('pointerup', stop);
      n._head.addEventListener('pointercancel', stop);
    });
  }

  function bindPan() {
    var pan = null;
    canvas.addEventListener('pointerdown', function (e) {
      if (mq.matches) return;
      if (e.target.closest('[data-node]')) return;
      canvas.setPointerCapture(e.pointerId);
      pan = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y };
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!pan) return;
      view.x = pan.vx + (e.clientX - pan.sx);
      view.y = pan.vy + (e.clientY - pan.sy);
      applyView();
    });
    var stop = function () { pan = null; };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
  }

  /* ---------- persistence ---------- */

  function save() {
    try { localStorage.setItem(SAVE, JSON.stringify({ idea: state.idea, ratio: state.ratio })); } catch (e) {}
  }

  function load() {
    try {
      var raw = localStorage.getItem(SAVE);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && typeof d.idea === 'string') state.idea = d.idea;
      if (d && RATIOS.some(function (r) { return r.value === d.ratio; })) state.ratio = d.ratio;
    } catch (e) {}
  }

  /* ---------- boot ---------- */

  load();
  buildIdeaNode();
  buildPromptNodes();
  bindDrag();
  bindPan();
  ideaInput.value = state.idea;
  Array.prototype.forEach.call(chipsBox.children, function (c) {
    c.setAttribute('aria-pressed', String(c.dataset.ratio === state.ratio));
  });

  ideaInput.addEventListener('input', function () { buildBtn.disabled = !state.idea.trim(); });
  buildBtn.disabled = !state.idea.trim();

  document.querySelector('[data-act="zoom-in"]').addEventListener('click', function () { zoom(0.1); });
  document.querySelector('[data-act="zoom-out"]').addEventListener('click', function () { zoom(-0.1); });
  document.querySelector('[data-act="reset"]').addEventListener('click', function () {
    pos = JSON.parse(JSON.stringify(POS0));
    Object.keys(nodes).forEach(function (id) { applyPos(id, nodes[id]); });
    home();
    drawEdges();
  });
  document.querySelector('[data-act="fit"]').addEventListener('click', fit);
  copyAllBtn.addEventListener('click', function () {
    if (!state.prompts) return;
    copy(state.prompts.join('\n\n'), copyAllBtn, 'انسخ الأربعة');
  });

  window.addEventListener('resize', function () {
    applyView();
    drawEdges();
  });
  if (mq.addEventListener) mq.addEventListener('change', function () { applyView(); drawEdges(); });

  home();
  render();
  drawEdges();
  setTimeout(function () { home(); drawEdges(); }, 120);
})();
