// Kokaya — project slider
{
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  document.querySelector('.hero').style.backgroundImage = `url("assets/work/${HERO}")`;
  const slider = document.querySelector('.slider');
  slider.innerHTML = WORK.map(w => `
    <figure class="slide">
      <img src="assets/work/${esc(w.image)}" alt="${esc(w.title)}" loading="lazy">
      <figcaption><span>${esc(w.title)}</span><span>${esc(w.category)}</span></figcaption>
    </figure>`).join('');
  const slides = [...slider.children];
  const current = () => {
    const x = slider.scrollLeft;
    return slides.reduce((best, s, i) => Math.abs(s.offsetLeft - slider.offsetLeft - x) < Math.abs(slides[best].offsetLeft - slider.offsetLeft - x) ? i : best, 0);
  };
  const go = dir => {
    let i = current() + dir;
    if (i < 0) i = slides.length - 1;
    if (i >= slides.length) i = 0;
    slider.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
  };
  document.querySelector('.prev').addEventListener('click', () => go(-1));
  document.querySelector('.next').addEventListener('click', () => go(1));
  slider.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  document.getElementById('year').textContent = new Date().getFullYear();
}
