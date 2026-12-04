// "Living Type": grubość liter nazwiska reaguje na kursor, a na dotyku na przewijanie.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const REST = 500;
const LIGHT = 220;
const HEAVY = 900;

async function start(root: HTMLElement) {
  await document.fonts.ready;
  const words = Array.from(root.querySelectorAll<HTMLElement>('[data-word]'));

  const letters = words.flatMap((word) => {
    if (word.children.length) return Array.from(word.children) as HTMLElement[];
    const text = word.textContent ?? '';
    const node = word.firstChild as Text;
    const range = document.createRange();
    // Pozycje przed podziałem zachowują kerning.
    const edges = Array.from(text, (_, index) => {
      range.setStart(node, index);
      range.setEnd(node, index + 1);
      return range.getBoundingClientRect().left;
    });
    const box = word.getBoundingClientRect();
    edges.push(box.right);
    // Usuwa wpływ skalowania i przesunięcia rodzica.
    const scale = box.width / word.offsetWidth || 1;
    const fontSize = parseFloat(getComputedStyle(word).fontSize);

    const spans = Array.from(text, (character, index) => {
      const span = document.createElement('span');
      span.className = 'living-letter';
      span.textContent = character;
      // Stała szerokość w em: zmiana grubości nie porusza sąsiednich liter.
      span.style.width = `${(edges[index + 1] - edges[index]) / scale / fontSize}em`;
      return span;
    });
    word.replaceChildren(...spans);
    return spans;
  });

  const state = letters.map(() => ({ weight: LIGHT }));
  const apply = (index: number) => {
    letters[index].style.fontWeight = String(Math.round(state[index].weight));
  };
  const to = (index: number, weight: number, duration = 0.5, delay = 0) =>
    gsap.to(state[index], { weight, duration, delay, ease: 'power3.out', overwrite: true, onUpdate: () => apply(index) });

  // Fala powitalna.
  letters.forEach((_, index) => {
    apply(index);
    to(index, REST, 1.2, index * 0.05);
  });

  const hero = root.closest('section') as HTMLElement;

  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', (event) => {
      const radius = window.innerWidth * 0.26;
      letters.forEach((letter, index) => {
        const box = letter.getBoundingClientRect();
        const distance = Math.hypot(
          event.clientX - (box.left + box.width / 2),
          event.clientY - (box.top + box.height / 2),
        );
        const near = Math.max(0, 1 - distance / radius);
        to(index, LIGHT + (HEAVY - LIGHT) * near);
      });
    });
    hero.addEventListener('pointerleave', () => letters.forEach((_, index) => to(index, REST)));
  } else {
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      onUpdate: ({ progress }) => {
        letters.forEach((_, index) => {
          const wave = Math.sin(progress * Math.PI * 3 - index * 0.45);
          to(index, progress < 0.01 ? REST : REST + wave * 330, 0.3);
        });
      },
    });
  }

  // Nazwiska rozsuwają się proporcjonalnie do szerokości ekranu.
  words.forEach((word, index) => {
    gsap.to(word, {
      x: () => (index === 0 ? -0.6 : 0.6) * window.innerWidth,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  });
}

const title = document.querySelector<HTMLElement>('[data-living-type]');

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  if (title) void start(title);
});
