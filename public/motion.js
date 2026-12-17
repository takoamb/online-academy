// Subtle motion shared by the homepage and the syllabus pages.
// Nothing here runs when the visitor prefers reduced motion, and content stays visible if it never runs.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');

if (!reduce.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion');

  // Headings fade up and fact numbers pop in the first time they scroll into view.
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  for (const heading of document.querySelectorAll('.h2')) {
    heading.classList.add('reveal');
    reveal.observe(heading);
  }
  for (const bar of document.querySelectorAll('.split')) reveal.observe(bar);
  for (const facts of document.querySelectorAll('.facts, .syl-facts')) {
    facts.querySelectorAll('.num').forEach((number, index) => number.style.setProperty('--i', index));
    reveal.observe(facts);
  }

  // Course cards tilt slightly towards the mouse pointer.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const card of document.querySelectorAll('.card')) {
      card.classList.add('tilt');
      card.addEventListener('pointermove', (event) => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        card.style.setProperty('--ry', (x * 3).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (y * -3).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      });
    }
  }
}
