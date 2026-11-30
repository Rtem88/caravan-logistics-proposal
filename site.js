const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  menu.textContent = open ? 'Закрити' : 'Меню';
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const belt = document.querySelector('.belt');
const words = ['Caravan Logistics', 'Карта автопарку', 'Температура вантажу', 'Тривоги', 'Доступ замовника'];
for (const label of [...words, ...words]) {
  const item = document.createElement('span');
  item.textContent = label;
  belt.append(item);
}
const scenes = [...document.querySelectorAll('.scenes details')];
scenes.forEach(scene => scene.addEventListener('toggle', () => {
  if (scene.open) scenes.filter(other => other !== scene).forEach(other => {other.open = false});
}));
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches) {
  document.querySelectorAll('.display').forEach(title => {
    let i = 0;
    for (const child of [...title.childNodes]) {
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const fragment = document.createDocumentFragment();
      child.textContent.split(/(\s+)/).forEach(word => {
        if (!word.trim()) {fragment.append(word); return;}
        const part = document.createElement('span');
        part.className = 'word';
        part.style.setProperty('--delay', (i++ * .065) + 's');
        part.textContent = word;
        fragment.append(part);
      });
      child.replaceWith(fragment);
    }
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    });
  }, {threshold:.1});
  document.querySelectorAll('.display,.eyebrow,.lead,.aboutgrid,.steps article,.gallerygrid figure,.deliverables>div,.agreement,.pricerow').forEach(el => observer.observe(el));
  const lift = document.querySelector('.lift');
  window.addEventListener('scroll', () => {
    if (scrollY < innerHeight * 1.5) lift.style.setProperty('--shift', Math.min(scrollY * .13,95)+'px');
  }, {passive:true});
}
