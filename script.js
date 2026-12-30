/* =========================================================
   猫豆小窝 · 暖灯夜版
   script.js —— 多语、灯笼、云、气泡、翻页、换背景
   ========================================================= */

const langConfig = {
  'zh-CN': {
    headerTitle:'猫豆小窝', headerSub:'Du 和 Sô 的小小天地',
    navBtn:'菜单', sbTitle:'小窝导航',
    navHome:'首页', navDoors:'十二个角落', navAbout:'关于我们', navPersonal:'个人主页', navNight:'换一张背景',
    kicker:'猫豆小窝 · 我们的小天地', heroL1:'进来坐坐，', heroL2:'这里是我们的窝',
    heroDesc:'这里住着笃笃猫和豆豆猫。日常的小事、喜欢的东西，还有一起做过的项目，我们都慢慢收在这里。地方不大，熟悉的东西倒是不少。',
    stat1:'个角落', stat2:'种语言', stat3:'个小窝',
    lanternsKicker:'窝里窝外', lanternsTitleA:'十二个角落，', lanternsTitleB:'慢慢逛一遍',
    aboutKicker:'关于我们', aboutTitleA:'两个人，', aboutTitleB:'一个小窝', aboutCap:'Du & Sô · 手绘',
    aboutDesc:'笃笃猫和豆豆猫喜欢四处看看，也喜欢把日子里的小事留下来。后来，我们想：不如给这些喜欢的东西一个自己的地方。于是，猫豆小窝就慢慢长出来了。',
    aboutDesc2:'这里有我们的故事、收藏和日常。日子不一定每天都特别，但能一起分享，就值得好好记下来。',
    aboutQuote:'窝不用很大，能挨在一起就好。',
    contactKicker:'各自的小天地', contactTitle:'个人主页',
    btnDu:'笃笃猫的个人主页', btnSo:'豆豆猫的个人主页',
    footNote:'猫豆小窝 · 欢迎常来坐坐', copyright:'喵喵哒咪咪哒咪喵哒咕嘟哒',
    d1n:'笃笃猫', d1d:'我的半边小窝，放着简历、项目，还有一路折腾过来的痕迹。',
    d2n:'豆豆猫', d2d:'她的半边小窝。照片多一点，字少一点，都是她喜欢的样子。',
    d3n:'520 小径', d3d:'一起走过的路、拍下的照片，还有一些想留给彼此的话。',
    d4n:'情人节', d4d:'把一年里的心事和小纪念，悄悄收在这里。',
    d5n:'嘉年华', d5d:'有摊位、有交换，也有热热闹闹的一天。',
    d6n:'求职', d6d:'投出去的简历、准备过的面试，还有继续往前走的自己。',
    d7n:'Crawlr', d7d:'一份关于香港酒吧的小小地图计划。',
    d8n:'地图', d8d:'去过的地方、走过的街道，都想在这里留个记号。',
    d9n:'万龙编年史', d9d:'慢慢整理下来的朝代、人物和那些漫长的故事。',
    d10n:'万宗经', d10d:'用自己造的文字，一笔一画写下来的经卷。',
    d11n:'Wanlon Lesa', d11d:'一门自己造出来的语言，还在一点一点长大。',
    d12n:'课表', d12d:'一周的安排都在这儿。忙归忙，也记得喘口气。',
    langCode:'ZH', langZh:'中文', langEn:'English', langEo:'Esperanto'
  },
  'en-US': {
    headerTitle:'The Petit Nest', headerSub:"the little world of Du & Sô",
    navBtn:'Menu', sbTitle:'NEST NAV',
    navHome:'Home', navDoors:'Twelve Rooms', navAbout:'About', navPersonal:'Homepages', navNight:'Change the backdrop',
    kicker:'PETIT NEST · OUR LITTLE WORLD', heroL1:'Come in and sit a while,', heroL2:'this is our nest',
    heroDesc:'Du and Sô live here. Small everyday things, the things we like, and the projects we made together — we keep them here, slowly. Not a big place, but no shortage of familiar things.',
    stat1:'ROOMS', stat2:'LANGUAGES', stat3:'NEST',
    lanternsKicker:'AROUND THE NEST', lanternsTitleA:'Twelve little rooms, ', lanternsTitleB:'take your time',
    aboutKicker:'ABOUT US', aboutTitleA:'Two people,', aboutTitleB:'one little nest', aboutCap:'Du & Sô · hand-drawn',
    aboutDesc:'Du and Sô like to look around, and like to keep the small things of their days. So we thought, why not give all these liked things a place of their own. And the nest grew, a little at a time.',
    aboutDesc2:'Here are our stories, our collections, our days. Not every day is special, but being able to share them is worth writing down.',
    aboutQuote:'The nest need not be large — just big enough to lean against each other.',
    contactKicker:'A LITTLE WORLD EACH', contactTitle:'Homepages',
    btnDu:"Du's homepage", btnSo:"Sô's homepage",
    footNote:'Petit Nest · come by any time', copyright:'meow meow meow meow meow',
    d1n:'Du', d1d:'My half of the nest — the CV, the projects, and the traces of everything I keep fiddling with.',
    d2n:'Sô', d2d:'Her half. More photos than words, all in the shape she likes.',
    d3n:'520 Path', d3d:'Roads we walked, photos we took, and a few words we meant to leave for each other.',
    d4n:'Valentine', d4d:'A year of small feelings and keepsakes, tucked away here.',
    d5n:'Carnival', d5d:'Stalls, swaps, and one loud, lively day.',
    d6n:'Job Hunt', d6d:'Résumés sent, interviews prepared, and me still walking on.',
    d7n:'Crawlr', d7d:'A little map project about Hong Kong bars.',
    d8n:'Map', d8d:'Places we have been and streets we have walked, all marked down.',
    d9n:'Wanlon Chronicle', d9d:'Dynasties, people and those long stories, slowly sorted out.',
    d10n:'Wanzong Sutra', d10d:'Scrolls written stroke by stroke in a script we made ourselves.',
    d11n:'Wanlon Lesa', d11d:'A language we invented, still growing a little at a time.',
    d12n:'Timetable', d12d:'The week, all here. Busy as it is — remember to breathe.',
    langCode:'EN', langZh:'中文', langEn:'English', langEo:'Esperanto'
  },
  'eo': {
    headerTitle:'La Nesteto', headerSub:'la eta mondo de Du kaj Sô',
    navBtn:'Menuo', sbTitle:'NAVIGADO',
    navHome:'Hejmo', navDoors:'Dek du ĉambroj', navAbout:'Pri Ni', navPersonal:'Paĝetoj', navNight:'Ŝanĝi la fonon',
    kicker:'ETA NESTO · NIA ETA MONDO', heroL1:'Eniru kaj sidiĝu,', heroL2:'ĉi tio estas nia nesto',
    heroDesc:'Ĉi tie loĝas Du kaj Sô. Etaĵoj de la ĉiutago, aferoj, kiujn ni ŝatas, kaj projektoj faritaj kune — ni malrapide kolektas ilin ĉi tie. Ne granda loko, sed kun multe da konataj aferoj.',
    stat1:'ĈAMBROJ', stat2:'LINGVOJ', stat3:'NESTO',
    lanternsKicker:'ĈIRKAŬ LA NESTO', lanternsTitleA:'Dek du ĉambroj, ', lanternsTitleB:'sen haste',
    aboutKicker:'PRI NI', aboutTitleA:'Du homoj,', aboutTitleB:'unu nesteto', aboutCap:'Du & Sô · mane desegnita',
    aboutDesc:'Du kaj Sô ŝatas rigardi ĉirkaŭen kaj konservi la etajn aferojn de la tagoj. Do ni pensis, kial ne doni al ĉiuj ĉi ŝatataj aferoj propran lokon. Kaj la nesto malrapide kreskis.',
    aboutDesc2:'Ĉi tie estas niaj rakontoj, niaj kolektoj, niaj tagoj. Ne ĉiu tago estas speciala, sed povi dividi ĝin indas skribi.',
    aboutQuote:'La nesto ne devas esti granda — sufiĉe por apogiĝi unu al la alia.',
    contactKicker:'ĈIU SIA MONDO', contactTitle:'Personaj paĝetoj',
    btnDu:'La paĝeto de Du', btnSo:'La paĝeto de Sô',
    footNote:'Eta Nesto · venu iam ajn', copyright:'miau miau miau miau miau',
    d1n:'Du', d1d:'Mia duono de la nesto — la CV, la projektoj kaj spuroj de ĉio, kion mi provis.',
    d2n:'Sô', d2d:'Ŝia duono. Pli da fotoj ol da vortoj, ĉio laŭ ŝia gusto.',
    d3n:'Pado 520', d3d:'Vojoj, kiujn ni iris, fotoj, kiujn ni faris, kaj kelkaj vortoj por la alia.',
    d4n:'Valentena tago', d4d:'Jara provizo de etaj sentoj kaj memoraĵoj, kaŝita ĉi tie.',
    d5n:'Karnavalo', d5d:'Budoj, interŝanĝoj kaj unu laŭta, vigla tago.',
    d6n:'LaborSerĉo', d6d:'Senditaj CV-oj, preparitaj intervjuoj, kaj mi plu iranta antaŭen.',
    d7n:'Crawlr', d7d:'Eta mapa projekto pri trinkejoj en Honkongo.',
    d8n:'Mapo', d8d:'Lokoj, kie ni estis, kaj stratoj, kiujn ni iris, ĉiuj markitaj.',
    d9n:'Kroniko de Wanlon', d9d:'Dinastioj, homoj kaj tiuj longaj rakontoj, malrapide ordigitaj.',
    d10n:'Sutro Wanzong', d10d:'Rulaĵoj skribitaj streko post streko en nia propra skribo.',
    d11n:'Wanlon Lesa', d11d:'Lingvo, kiun ni elpensis, ankoraŭ kreskanta iom post iom.',
    d12n:'Horaro', d12d:'La semajno, ĉio ĉi tie. Okupite — sed memoru spiri.',
    langCode:'EO', langZh:'中文', langEn:'English', langEo:'Esperanto'
  }
};

let currentLang = document.documentElement.lang || 'zh-CN';
if (!langConfig[currentLang]) currentLang = 'zh-CN';

const stage = document.getElementById('stage');
const nestBtn = document.getElementById('nest-btn');
const bubbles = Array.prototype.slice.call(document.querySelectorAll('.bubble'));
const sidebar = document.getElementById('sidebar');
const navBtn = document.getElementById('nav-btn');
const langBtn = document.getElementById('lang-btn');
const langMenu = document.getElementById('lang-menu');
const nightLayer = document.getElementById('night-layer');
const bgUpload = document.getElementById('bg-upload');

/* ===== 多语 ===== */
function renderI18n(lang) {
  const d = langConfig[lang] || langConfig['zh-CN'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (d[k] !== undefined) el.textContent = d[k];
  });
  document.documentElement.lang = lang;
  document.title = d.headerTitle + ' - ' + d.headerSub;
  if (typeof updateReaderInd === 'function') updateReaderInd();
}

/* ===== 浮动灯笼 ===== */
(function buildLanterns() {
  const field = document.getElementById('lantern-field');
  const n = window.innerWidth < 760 ? 10 : 18;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'lantern';
    const size = 5 + Math.random() * 14;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = (Math.random() * 98) + '%';
    s.style.animationDuration = (18 + Math.random() * 26) + 's';
    s.style.animationDelay = (-Math.random() * 34) + 's';
    s.style.opacity = 0.3 + Math.random() * 0.5;
    field.appendChild(s);
  }
})();

/* ===== 天上慢慢飘的云（网上下载的云朵图） ===== */
(function buildClouds() {
  const field = document.getElementById('cloud-field');
  const srcs = ['images/cloud-d.webp', 'images/cloud-b.webp', 'images/cloud-a.webp', 'images/cloud-d.webp', 'images/cloud-c.webp'];
  srcs.forEach((src, i) => {
    const img = document.createElement('img');
    img.className = 'cloud-drift';
    img.src = src;
    img.alt = '';
    const w = 120 + Math.random() * 200;
    img.style.width = w + 'px';
    img.style.top = (6 + Math.random() * 80) + '%';
    img.style.opacity = (0.05 + Math.random() * 0.07).toFixed(3);
    img.style.animationDuration = (90 + Math.random() * 110) + 's';
    img.style.animationDelay = (-Math.random() * 120) + 's';
    field.appendChild(img);
  });
})();

/* ===== 气泡：从窝边向上散开，云朵框，双排弧线，不压住猫 ===== */
/* 想固定气泡位置：改下面的 bubbleFixed（宽屏）/ bubbleFixedSm（窄屏）两个数组 */
const bubbleFixed = [
  [75.86, -2.51, 2.00, 1],
  [24.95, 13.30, 2.00, 2],
  [38.97, -4.50, 1.00, 3],
  [55.29, 3.21, 1.00, 4],
  [74.97, 20.73, 1.00, 5],
  [90.98, 47.47, 1.00, 6],
  [14.90, 36.94, 1.00, 7],
  [5.24, 53.43, 1.00, 8],
  [4.34, 17.01, 1.00, 9],
  [43.68, 17.28, 1.00, 10],
  [93.14, 6.91, 1.00, 11],
  [97.01, 33.08, 1.00, 12]
];

/* 窄屏（手机 / 小窗）单独一套：跟桌面同一个思路——大猫在右上、豆豆猫在左中，
   其余小气泡绕在窝上方散开，只是排得更紧、不压到数字卡片和猫窝 */
const bubbleFixedSm = [
  [84.00, 3.00, 1.35, 12],
  [18.00, 25.00, 1.30, 11],
  [11.00, 9.00, 1.00, 3],
  [36.00, 5.00, 1.00, 4],
  [63.00, 24.00, 1.00, 5],
  [87.00, 19.00, 1.00, 6],
  [32.00, 37.00, 1.00, 7],
  [56.00, 42.00, 1.00, 8],
  [10.00, 42.00, 1.00, 9],
  [41.00, 20.00, 1.00, 10],
  [61.00, 9.00, 1.00, 1],
  [80.00, 37.00, 1.00, 2]
];

function bubbleSetForWidth() {
  const w = stage.clientWidth;
  if (w < 901 && bubbleFixedSm.length) return bubbleFixedSm;
  if (w >= 901 && bubbleFixed && bubbleFixed.length) return bubbleFixed;
  return null;
}

function bubbleMetrics() {
  const cs = getComputedStyle(document.documentElement);
  const cw = parseFloat(cs.getPropertyValue('--cw')) || 152;
  return { cw: cw, ch: cw * 0.668 };
}

function layoutBubbles() {
  const fixed = bubbleSetForWidth();
  if (fixed) {
    bubbles.forEach((b, i) => {
      const p = fixed[i];
      if (!p) return;
      b.style.left = p[0] + '%';
      b.style.top = p[1] + '%';
      if (p[2]) b.style.scale = p[2] == 1 ? '' : String(p[2]);
      if (p[3]) b.style.zIndex = String(p[3]);
    });
    return;
  }
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const m = bubbleMetrics();
  const cw = m.cw, ch = m.ch;

  const nestH = nestBtn.offsetHeight || 380;
  const nestTop = h * 0.94 - nestH;

  const cols = w < 720 ? 4 : 6;
  const gapY = ch + (w < 720 ? 22 : 34);
  const baseY = nestTop - ch * 0.55;
  const padX = cw / 2 + 4;
  const padTop = ch / 2 + 6;

  bubbles.forEach((b, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const t = cols > 1 ? col / (cols - 1) : 0.5;
    const arch = Math.sin(Math.PI * t) * (w < 720 ? 16 : 26);
    let x = w * (0.09 + 0.82 * t);
    let y = baseY - row * gapY - arch;
    x = Math.max(padX, Math.min(w - padX, x));
    y = Math.max(padTop, y);
    b.style.left = Math.round(x) + 'px';
    b.style.top = Math.round(y) + 'px';
  });
}

/* ===== 开合气泡 ===== */
function openBubbles() {
  layoutBubbles();
  stage.classList.add('is-open');
}
function closeBubbles() { stage.classList.remove('is-open'); }

nestBtn.addEventListener('click', e => {
  e.stopPropagation();
  if (stage.classList.contains('is-open')) closeBubbles(); else openBubbles();
});
document.addEventListener('click', e => {
  if (!stage.contains(e.target)) closeBubbles();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBubbles(); });
window.addEventListener('resize', () => {
  if (stage.classList.contains('is-open')) layoutBubbles();
});

/* ===== 十二盏灯：一屏一页（wanlon-lesa 式，两侧圆箭头翻页） ===== */
const rdStage = document.getElementById('book-pages');
const rdEl = document.getElementById('book');
const rdPages = Array.prototype.slice.call(rdStage.children);
const rdPrev = document.getElementById('rd-prev');
const rdNext = document.getElementById('rd-next');
const rdNum = document.querySelector('.rd-foot .rd-num');
let rdPage = 0;
let rdLock = false;

function updateReaderInd() {
  if (rdNum) rdNum.textContent = (rdPage + 1) + ' / ' + rdPages.length;
}

function renderReader() {
  rdPages.forEach((p, i) => {
    p.classList.toggle('is-active', i === rdPage);
    p.setAttribute('aria-hidden', i === rdPage ? 'false' : 'true');
  });
  updateReaderInd();
}

function goPage(target) {
  if (rdLock) return;
  const total = rdPages.length;
  const t = ((target % total) + total) % total;   /* 无限循环 */
  if (t === rdPage) return;
  rdLock = true;
  rdPage = t;
  renderReader();
  setTimeout(() => { rdLock = false; }, 320);
}

rdPrev.addEventListener('click', () => goPage(rdPage - 1));
rdNext.addEventListener('click', () => goPage(rdPage + 1));

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') goPage(rdPage - 1);
  if (e.key === 'ArrowRight') goPage(rdPage + 1);
});

let rdTouchX = null;
rdEl.addEventListener('touchstart', e => { rdTouchX = e.touches[0].clientX; }, { passive: true });
rdEl.addEventListener('touchend', e => {
  if (rdTouchX === null) return;
  const dx = e.changedTouches[0].clientX - rdTouchX;
  if (Math.abs(dx) > 46) goPage(rdPage + (dx < 0 ? 1 : -1));
  rdTouchX = null;
}, { passive: true });

/* ===== 顶栏 / 侧栏 ===== */
langBtn.addEventListener('click', e => { e.stopPropagation(); langMenu.classList.toggle('show'); });
langMenu.querySelectorAll('[data-lang]').forEach(item => {
  item.addEventListener('click', () => {
    currentLang = item.getAttribute('data-lang');
    renderI18n(currentLang);
    langMenu.classList.remove('show');
  });
});
document.addEventListener('click', () => langMenu.classList.remove('show'));

navBtn.addEventListener('click', e => {
  e.stopPropagation();
  if (window.innerWidth <= 900) {
    sidebar.classList.toggle('open');
  } else {
    document.body.classList.toggle('collapsed');
  }
});
sidebar.querySelectorAll('a.sb-item').forEach(a => {
  a.addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebar.querySelectorAll('.sb-item').forEach(x => x.classList.remove('is-active'));
    a.classList.add('is-active');
  });
});
document.addEventListener('click', e => {
  if (window.innerWidth <= 900 && !sidebar.contains(e.target) && !navBtn.contains(e.target)) {
    sidebar.classList.remove('open');
  }
});

/* ===== 换夜色 ===== */
bgUpload.addEventListener('change', e => {
  const file = e.target.files[0];
  const tip = { 'zh-CN':'请选择有效的图片文件！', 'en-US':'Please select a valid image file!', 'eo':'Bonvolu elekti validan bilddosieron!' };
  if (!file || !file.type.startsWith('image/')) { alert(tip[currentLang] || tip['zh-CN']); return; }
  const reader = new FileReader();
  reader.onload = ev => {
    nightLayer.style.backgroundImage = 'url(' + ev.target.result + ')';
    nightLayer.classList.add('has-img');
    bgUpload.value = '';
  };
  reader.readAsDataURL(file);
});

/* ===== 滚动出现 ===== */
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });
  items.forEach(i => io.observe(i));
  // 兜底：若观察器在部分环境（内嵌/无窗）未触发，把已在视口内的内容直接显示，避免文字永久隐藏
  function forceVisibleInViewport() {
    items.forEach(i => {
      if (i.classList.contains('in')) return;
      const r = i.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) {
        i.style.transition = 'none';
        i.classList.add('in');
        requestAnimationFrame(() => { i.style.transition = ''; });
      }
    });
  }
  setTimeout(forceVisibleInViewport, 900);
  window.addEventListener('scroll', forceVisibleInViewport, { passive: true });
})();

/* ===== 个人主页入口：喵嗷一声再跳转 ===== */
let meowCtx = null;
function playMeow() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    meowCtx = meowCtx || new AC();
    const ctx = meowCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 1900; filter.Q.value = 1;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680, t);
    osc.frequency.linearRampToValueAtTime(1080, t + 0.13);
    osc.frequency.linearRampToValueAtTime(500, t + 0.42);
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 18; lfoGain.gain.value = 40;
    lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.28, t + 0.07);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    osc.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    osc.start(t); lfo.start(t);
    osc.stop(t + 0.46); lfo.stop(t + 0.46);
  } catch (e) { /* 音频不可用则直接跳转 */ }
}
document.querySelectorAll('[data-meow]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const href = a.href;
    playMeow();
    const meows = ['喵嗷~', '喵~', '喵呜~', '咕噜噜~'];
    const bubble = document.createElement('span');
    bubble.className = 'meow-bubble';
    bubble.textContent = meows[Math.floor(Math.random() * meows.length)];
    a.appendChild(bubble);
    setTimeout(() => { window.location.href = href; }, 460);
  });
});

/* ===== 初始化 ===== */
renderI18n(currentLang);
layoutBubbles();
renderReader();
window.addEventListener('load', layoutBubbles);
