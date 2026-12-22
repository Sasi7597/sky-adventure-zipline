const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const mobileNav = document.getElementById('mobileNav');
const whatsappFloat = document.querySelector('.whatsapp-float');
const faqToggle = document.getElementById('faqToggle');
const faqList = document.getElementById('faqList');
const hero = document.querySelector('.hero-carousel');
const heroPhotos = Array.from(document.querySelectorAll('.hero-photo'));
const heroCaption = document.getElementById('heroCaption');
const heroStatus = document.getElementById('heroStatus');
const heroControls = document.getElementById('heroControls');
const heroPause = document.getElementById('heroPause');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.documentElement.classList.add('has-js');
menuToggle.hidden = false;
menuClose.hidden = false;
mobileNav.inert = true;
faqToggle.hidden = false;
faqList.hidden = true;
heroControls.hidden = false;

let heroIndex = 0;
let heroPaused = reducedMotion.matches;
let heroTimer;

function showHeroPhoto(index, announce = false) {
  heroPhotos[heroIndex].classList.remove('active');
  heroIndex = (index + heroPhotos.length) % heroPhotos.length;
  heroPhotos[heroIndex].classList.add('active');
  heroCaption.textContent = heroPhotos[heroIndex].dataset.caption;
  if (announce) heroStatus.textContent = `Photo ${heroIndex + 1} of ${heroPhotos.length}: ${heroCaption.textContent}`;
}

function updateHeroTimer() {
  clearInterval(heroTimer);
  heroPause.textContent = heroPaused ? 'Play' : 'Pause';
  heroPause.setAttribute('aria-label', heroPaused ? 'Play slideshow' : 'Pause slideshow');
  if (!heroPaused && !hero.matches(':hover') && !hero.contains(document.activeElement) && !document.hidden) {
    heroTimer = setInterval(() => showHeroPhoto(heroIndex + 1), 6500);
  }
}

document.getElementById('heroPrevious').addEventListener('click', () => showHeroPhoto(heroIndex - 1, true));
document.getElementById('heroNext').addEventListener('click', () => showHeroPhoto(heroIndex + 1, true));
heroPause.addEventListener('click', () => {
  heroPaused = !heroPaused;
  updateHeroTimer();
});
hero.addEventListener('mouseenter', updateHeroTimer);
hero.addEventListener('mouseleave', updateHeroTimer);
hero.addEventListener('focusin', updateHeroTimer);
hero.addEventListener('focusout', event => {
  if (!hero.contains(event.relatedTarget)) setTimeout(updateHeroTimer, 0);
});
document.addEventListener('visibilitychange', updateHeroTimer);
reducedMotion.addEventListener('change', event => {
  if (event.matches) heroPaused = true;
  updateHeroTimer();
});
updateHeroTimer();

function setMenuOpen(open) {
  mobileNav.classList.toggle('open', open);
  mobileNav.inert = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  setMenuOpen(open);
  if (open) menuClose.focus();
});

menuClose.addEventListener('click', () => {
  setMenuOpen(false);
  menuToggle.focus();
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', event => {
  if (!mobileNav.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

window.matchMedia('(min-width: 1051px)').addEventListener('change', event => {
  if (event.matches) setMenuOpen(false);
});

faqToggle.addEventListener('click', () => {
  const isExpanded = faqToggle.getAttribute('aria-expanded') === 'true';
  faqToggle.setAttribute('aria-expanded', String(!isExpanded));
  faqToggle.textContent = isExpanded ? 'Show FAQs' : 'Hide FAQs';
  faqList.hidden = isExpanded;
});

setTimeout(() => whatsappFloat.classList.add('is-collapsed'), 5000);
