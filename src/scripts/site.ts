// Wspólny ruch całej strony: płynne przewijanie, magnes w menu i przejście kołem.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Nowa strona rozwija się z miejsca kliknięcia.
document.addEventListener('click', (event) => {
  if (!(event.target as Element).closest('a[href]')) return;
  // Kliknięcie z klawiatury nie ma pozycji, więc koło startuje ze środka.
  const origin = event.detail === 0 ? null : [event.clientX, event.clientY];
  sessionStorage.setItem('vt-origin', JSON.stringify(origin));
});

if (motionAllowed) {
  const lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}

if (motionAllowed && finePointer) {
  document.querySelectorAll<HTMLElement>('.header-item').forEach((item) => {
    const text = item.textContent?.trim() ?? '';
    item.setAttribute('aria-label', text);
    const letters = Array.from(text, (character) => {
      const letter = document.createElement('span');
      letter.className = 'header-char';
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = character;
      return letter;
    });
    item.replaceChildren(...letters);

    item.addEventListener('pointermove', (event) => {
      const bounds = item.getBoundingClientRect();
      letters.forEach((letter) => {
        const dx = event.clientX - bounds.left - (letter.offsetLeft + letter.offsetWidth / 2);
        const dy = event.clientY - bounds.top - (letter.offsetTop + letter.offsetHeight / 2);
        const near = Math.max(0, 1 - Math.hypot(dx, dy) / 24);
        letter.style.transform = `translate(${dx * 0.4 * near}px, ${(dy * 0.3 - 1) * near}px) scale(${1 + 0.09 * near})`;
      });
    });
    item.addEventListener('pointerleave', () => {
      letters.forEach((letter) => letter.style.removeProperty('transform'));
    });
  });
}
