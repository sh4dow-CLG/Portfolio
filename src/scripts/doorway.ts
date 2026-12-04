// Jedna przewijana sekwencja: teksty przesuwają się poziomo i ze stałą prędkością po renderach,
// czarne drzwi otwierają drugi render, a trzeci panel wjeżdża z boku.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { livingText } from './living-text';

gsap.registerPlugin(ScrollTrigger);

// Położenie drzwi w renderze 1920 × 1080.
const DOOR = { left: 886 / 1920, right: 975 / 1920, top: 590 / 1080, bottom: 751 / 1080 };

const PORTRAIT_LIFT = 1.28;

const section = document.querySelector<HTMLElement>('[data-doorway]');

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  if (!section) return;
  const stage = section.querySelector<HTMLElement>('[data-doorway-stage]')!;
  const outside = section.querySelector<HTMLElement>('[data-doorway-outside]')!;
  const inside = section.querySelector<HTMLElement>('[data-doorway-inside]')!;
  const insideImage = inside.querySelector<HTMLElement>('img')!;
  const next = section.querySelector<HTMLElement>('[data-doorway-next]')!;
  const [first, second, third] = section.querySelectorAll<HTMLElement>('[data-doorway-text]');
  section.classList.add('is-animated');

  const door = { t: 0 };
  const openDoor = () => {
    const { t } = door;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    // Ten sam kadr, który daje object-fit: cover. W pionie obraz jest powiększony od góry,
    // żeby drzwi znalazły się niżej i zrobiły miejsce na tekst (jak w global.css).
    const portrait = height >= width;
    const lift = portrait ? PORTRAIT_LIFT : 1;
    const coverWidth = Math.max(width, (height * lift * 16) / 9);
    const coverHeight = (coverWidth * 9) / 16;
    const offsetX = (width - coverWidth) / 2;
    const offsetY = portrait ? 0 : (height - coverHeight) / 2;
    const doorWidth = (DOOR.right - DOOR.left) * coverWidth;
    const doorHeight = (DOOR.bottom - DOOR.top) * coverHeight;
    const doorX = offsetX + ((DOOR.left + DOOR.right) / 2) * coverWidth;
    const doorY = offsetY + ((DOOR.top + DOOR.bottom) / 2) * coverHeight;

    const finalScale = Math.max(width / doorWidth, height / doorHeight) * 1.1;
    const scale = Math.pow(finalScale, t);
    const travel = (scale - 1) / (finalScale - 1);
    const x = doorX + (width / 2 - doorX) * travel;
    const y = doorY + (height / 2 - doorY) * travel;

    outside.style.transformOrigin = `${doorX}px ${doorY}px`;
    outside.style.transform = `translate(${x - doorX}px, ${y - doorY}px) scale(${scale})`;

    const w = doorWidth * scale;
    const h = doorHeight * scale;
    inside.style.clipPath = `inset(${Math.max(0, y - h / 2)}px ${Math.max(0, width - x - w / 2)}px ${Math.max(0, height - y - h / 2)}px ${Math.max(0, x - w / 2)}px)`;
    // Drzwi są czarne na starcie, wnętrze wyłania się podczas zbliżania.
    inside.style.opacity = String(gsap.utils.clamp(0, 1, t * 3));
    insideImage.style.transform = `scale(${1.25 - 0.23 * t})`;
  };

  // Pozycja x = 0 to miejsce spoczynku: lewy górny róg z marginesem z CSS.
  const offRight = (element: HTMLElement) => () => stage.clientWidth - element.offsetLeft;
  const offLeft = (element: HTMLElement) => () => -(element.offsetLeft + element.offsetWidth);

  const timeline = gsap.timeline({
    // Bez wygładzania krzywą: ruch jest wprost proporcjonalny do przewijania.
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      invalidateOnRefresh: true,
      onRefresh: openDoor,
    },
  });

  const slide = 1.5; // wjazd lub wyjazd
  const read = 0.8; // krótki postój w lewym górnym rogu
  const enter = (element: HTMLElement, at: number) =>
    timeline.fromTo(element, { x: offRight(element) }, { x: 0, duration: slide }, at);
  const leave = (element: HTMLElement, at: number) =>
    timeline.to(element, { x: offLeft(element), duration: slide }, at);

  // Podejście na drzwiach.
  enter(first, 0);
  leave(first, slide + read);
  // Przejście przez drzwi zaczyna się, gdy tekst jeszcze wyjeżdża.
  timeline.to(door, { t: 1, duration: 2, onUpdate: openDoor }, 3.1);
  // Poza ekranem w korytarzu.
  enter(second, 4.5);
  leave(second, 4.5 + slide + read);
  // Trzeci panel i Co dalej, które zostaje na ekranie.
  timeline.fromTo(next, { xPercent: 100 }, { xPercent: 0, duration: 1.2 }, 7.6);
  enter(third, 8.2);
  timeline.to({}, { duration: 0.5 });

  const stopLivingText = livingText([first, second, third]);
  openDoor();

  return () => {
    stopLivingText();
    section.classList.remove('is-animated');
    [outside, inside, insideImage].forEach((element) => element.removeAttribute('style'));
  };
});
