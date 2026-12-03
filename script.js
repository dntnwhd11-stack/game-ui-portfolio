// 내용 수정은 이 파일의 데이터만 바꾸면 됩니다. (이름·경력·연락처는 샘플입니다)
const I18N = {
  ko: {
    brand: 'Aria Kim',
    nav_about: '소개', nav_skills: '스킬', nav_gallery: '작업물', nav_timeline: '경력', nav_contact: '연락처',
    hero_eyebrow: 'GAME UI / GRAPHIC DESIGNER',
    hero_title: '판타지 세계를<br>화면 속에 새깁니다',
    hero_lead: '직관적이고 화려한 게임 UI로 플레이어의 첫 터치부터 마지막 보상까지 설계합니다.',
    hero_cta1: '작업물 보기', hero_cta2: '연락하기',
    about_title: 'About', about_class: 'Class: UI 장인',
    about_p1: '모바일 RPG와 캐주얼 게임의 UI·아이콘·아트 디렉션을 담당해 온 게임 UI 디자이너입니다.',
    about_p2: '가독성과 감성을 동시에 잡는 인터페이스, 그리고 개발팀이 바로 쓸 수 있는 깔끔한 리소스 전달을 중요하게 생각합니다.',
    skills_title: 'Skills', gallery_title: 'Gallery', timeline_title: 'Timeline', contact_title: 'Contact',
    contact_lead: '새로운 퀘스트(프로젝트)를 기다리고 있어요.',
  },
  en: {
    brand: 'Aria Kim',
    nav_about: 'About', nav_skills: 'Skills', nav_gallery: 'Gallery', nav_timeline: 'Timeline', nav_contact: 'Contact',
    hero_eyebrow: 'GAME UI / GRAPHIC DESIGNER',
    hero_title: 'Crafting fantasy worlds<br>one screen at a time',
    hero_lead: 'I design vivid, intuitive game UI that guides players from the first tap to the final reward.',
    hero_cta1: 'View Work', hero_cta2: 'Get in touch',
    about_title: 'About', about_class: 'Class: UI Artisan',
    about_p1: 'A game UI designer who has led UI, icons and art direction for mobile RPGs and casual games.',
    about_p2: 'I value interfaces that balance readability with style, and clean asset hand-offs that developers can use right away.',
    skills_title: 'Skills', gallery_title: 'Gallery', timeline_title: 'Timeline', contact_title: 'Contact',
    contact_lead: 'Ready for my next quest (project).',
  },
};

const SKILLS = [
  { name: 'Game UI Design', v: 95 },
  { name: 'Icon & Illustration', v: 88 },
  { name: 'Figma', v: 92 },
  { name: 'Photoshop / Illustrator', v: 90 },
  { name: 'Unity UI / Spine', v: 70 },
  { name: 'Motion / VFX UI', v: 65 },
];

const WORKS = [
  { src: 'images/gallery-1-inventory.png', ko: '캐릭터 인벤토리', en: 'Character Inventory' },
  { src: 'images/gallery-2-battle-hud.png', ko: '전투 HUD', en: 'Battle HUD' },
  { src: 'images/gallery-3-icons.png', ko: '아이콘 세트', en: 'Icon Set' },
  { src: 'images/gallery-4-world-map.png', ko: '월드맵 스테이지 선택', en: 'World Map' },
  { src: 'images/gallery-5-gacha.png', ko: '소환(가챠) 화면', en: 'Summon Screen' },
  { src: 'images/gallery-6-quests.png', ko: '퀘스트 & 업적', en: 'Quests & Achievements' },
];

const TIMELINE = [
  { year: '2024 – 현재', ko: ['시니어 게임 UI 디자이너 · Studio Aurora', '모바일 RPG UI 전반 설계 및 UI 팀 리드'], en: ['Senior Game UI Designer · Studio Aurora', 'Led UI for a mobile RPG and managed the UI team'] },
  { year: '2021 – 2024', ko: ['게임 UI 디자이너 · Moonlight Games', '캐주얼 퍼즐·RPG 3종 런칭 참여'], en: ['Game UI Designer · Moonlight Games', 'Shipped 3 casual puzzle & RPG titles'] },
  { year: '2019 – 2021', ko: ['그래픽 디자이너 · Pixel Forge', '아이콘 및 이벤트 배너 제작'], en: ['Graphic Designer · Pixel Forge', 'Created icons and event banners'] },
];

let lang = localStorage.getItem('lang') || 'ko';
const $ = (s) => document.querySelector(s);

function render() {
  const t = I18N[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.innerHTML = t[el.dataset.i18n] ?? el.innerHTML;
  });
  $('#langBtn').textContent = lang === 'ko' ? 'EN' : 'KO';

  $('#galleryGrid').innerHTML = WORKS.map((w, i) =>
    `<figure class="card" data-i="${i}"><img src="${w.src}" alt="${w[lang]}" loading="lazy"><span>${w[lang]}</span></figure>`
  ).join('');

  $('#timelineList').innerHTML = TIMELINE.map((x) =>
    `<li class="panel"><div class="year">${x.year}</div><h3>${x[lang][0]}</h3><p>${x[lang][1]}</p></li>`
  ).join('');

  $('#skillList').innerHTML = SKILLS.map((s) =>
    `<div class="skill"><div class="row"><span>${s.name}</span><span>${s.v}</span></div><div class="bar"><i data-v="${s.v}"></i></div></div>`
  ).join('');
  animateBars();
}

function animateBars() {
  document.querySelectorAll('.bar i').forEach((b) => {
    if ($('#skills').classList.contains('show')) b.style.width = b.dataset.v + '%';
  });
}

$('#langBtn').addEventListener('click', () => {
  lang = lang === 'ko' ? 'en' : 'ko';
  localStorage.setItem('lang', lang);
  render();
});

// Lightbox
const lb = $('#lightbox');
$('#galleryGrid').addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const w = WORKS[card.dataset.i];
  lb.querySelector('img').src = w.src;
  lb.querySelector('.cap').textContent = w[lang];
  lb.hidden = false;
});
lb.addEventListener('click', () => (lb.hidden = true));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.hidden = true; });

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add('show');
      if (en.target.id === 'skills') animateBars();
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

render();
