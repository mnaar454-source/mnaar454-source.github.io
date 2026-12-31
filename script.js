const $$ = s => [...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu
const btn = document.querySelector('[aria-label="Toggle menu"]');
const panel = document.getElementById('mobile');
const setMenu = open => { panel.hidden = !open; btn.setAttribute('aria-expanded', open); };
btn.addEventListener('click', () => setMenu(panel.hidden));
panel.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// Scroll progress bar
const bar = document.querySelector('header > div');
const progress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
};
addEventListener('scroll', progress, { passive: true });
progress();

// Highlight the current section
const nav = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('header a[href^="#"]:not([href="#home"])').forEach(a => {
    const on = a.hash === '#' + e.target.id;
    a.classList.toggle('text-white', on);
    a.classList.toggle('text-mist', !on);
  });
}), { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach(s => nav.observe(s));

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('rv-done'); e.target.classList.remove('rv'); io.unobserve(e.target); }
}), { threshold: 0.05 });
$$('section:not(#home) > div').forEach(el => { el.classList.add('rv'); io.observe(el); });

// Rotating role
const role = document.querySelector('#home [aria-hidden="true"] span');
const roles = ['AI & ML Enthusiast', 'Aspiring Developer', 'Tech Explorer'];
let r = 0;
if (role && !calm) setInterval(() => { r = (r + 1) % roles.length; role.textContent = `> ${roles[r]}_`; }, 2600);

// Featured project preview tabs
const views = [
  ['kidney-samples', 'Sample kidney CT images for each of the four classes'],
  ['kidney-classes', 'Bar chart of images per class'],
  ['kidney-confusion', 'Confusion matrix on the test set']
];
const tabs = $$('[aria-label="Project preview"] button');
const shot = document.querySelector('img[src*="kidney-samples"]');
tabs.forEach((tab, i) => tab.addEventListener('click', () => {
  shot.src = `images/${views[i][0]}.webp`;
  shot.alt = views[i][1];
  tabs.forEach((t, j) => {
    t.setAttribute('aria-pressed', i === j);
    ['bg-violet', 'text-white'].forEach(c => t.classList.toggle(c, i === j));
    ['bg-white/5', 'text-mist'].forEach(c => t.classList.toggle(c, i !== j));
  });
}));

// Contact form opens the visitor's email app
const form = document.querySelector('#contact form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const text = `${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`;
  location.href = `mailto:mnaar454@gmail.com?subject=${encodeURIComponent('Portfolio enquiry')}&body=${encodeURIComponent(text)}`;
  form.querySelector('[role="status"]').textContent = 'Opening your email app…';
});
