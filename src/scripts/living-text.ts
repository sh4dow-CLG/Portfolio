// Ten sam efekt co w nazwisku na stronie głównej, przygotowany dla dłuższych tekstów.
// Grubość liter reaguje na kursor, a na dotyku układa się w falę podczas przesuwania.
import { gsap } from 'gsap';

interface Letter {
  element: HTMLElement;
  x: number;
  y: number;
  rest: number;
  light: number;
  heavy: number;
  weight: number;
}

// Rozbija tekst na litery o stałej szerokości, więc zmiana grubości nie przełamuje wierszy.
function split(element: HTMLElement) {
  const original = element.textContent ?? '';
  const node = element.firstChild as Text;
  const fontSize = parseFloat(getComputedStyle(element).fontSize);
  const range = document.createRange();
  const widths = Array.from({ length: original.length }, (_, index) => {
    range.setStart(node, index);
    range.setEnd(node, index + 1);
    return range.getBoundingClientRect().width / fontSize;
  });

  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  const letters: HTMLElement[] = [];
  let offset = 0;
  original.split(/(\s+)/).forEach((part) => {
    if (/^\s*$/.test(part)) {
      visual.append(part);
    } else {
      const word = document.createElement('span');
      word.className = 'living-word';
      Array.from(part).forEach((character, index) => {
        const letter = document.createElement('span');
        letter.className = 'living-letter';
        letter.textContent = character;
        letter.style.width = `${widths[offset + index]}em`;
        word.append(letter);
        letters.push(letter);
      });
      visual.append(word);
    }
    offset += part.length;
  });

  // Czytniki ekranu dostają zwykły, niepodzielony tekst.
  const readable = document.createElement('span');
  readable.className = 'sr-only';
  readable.textContent = original;
  element.replaceChildren(readable, visual);

  return { letters, restore: () => (element.textContent = original) };
}

export function livingText(blocks: HTMLElement[]) {
  const touch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let pointer: { x: number; y: number } | undefined;
  let active = true;
  const restores: Array<() => unknown> = [];
  const groups: { block: HTMLElement; letters: Letter[] }[] = [];

  const measure = () => {
    groups.forEach(({ letters }) => {
      letters.forEach((letter) => {
        letter.x = letter.element.offsetLeft + letter.element.offsetWidth / 2;
        letter.y = letter.element.offsetTop + letter.element.offsetHeight / 2;
      });
    });
  };

  const tick = () => {
    const radius = window.innerWidth * 0.14;
    groups.forEach(({ block, letters }) => {
      const box = block.getBoundingClientRect();
      // Bloki poza ekranem nie są przeliczane.
      if (box.right < 0 || box.left > window.innerWidth || box.bottom < 0 || box.top > window.innerHeight) return;
      const phase = (box.left / window.innerWidth) * Math.PI * 4;
      // Na dotyku fala działa tylko w ruchu. W lewym górnym rogu grubość jest równa, żeby dało się czytać.
      const shift = box.left - (block.offsetParent?.getBoundingClientRect().left ?? 0) - block.offsetLeft;
      const motion = Math.min(1, Math.abs(shift) / (window.innerWidth * 0.5));

      letters.forEach((letter, index) => {
        let target = letter.rest;
        if (touch) {
          target += Math.sin(phase - index * 0.12) * (letter.heavy - letter.rest) * 0.7 * motion;
        } else if (pointer) {
          const near = Math.max(0, 1 - Math.hypot(pointer.x - box.left - letter.x, pointer.y - box.top - letter.y) / radius);
          target = letter.light + (letter.heavy - letter.light) * near;
        }
        const weight = letter.weight + (target - letter.weight) * 0.14;
        if (Math.round(weight / 5) !== Math.round(letter.weight / 5)) {
          letter.element.style.fontWeight = String(Math.round(weight / 5) * 5);
        }
        letter.weight = weight;
      });
    });
  };

  const move = (event: PointerEvent) => (pointer = { x: event.clientX, y: event.clientY });
  const leave = () => (pointer = undefined);
  const observer = new ResizeObserver(measure);

  void document.fonts.ready.then(() => {
    if (!active) return;
    blocks.forEach((block) => {
      const letters = Array.from(block.querySelectorAll<HTMLElement>('h2, p')).flatMap((element) => {
        const heading = element.tagName === 'H2';
        const { letters, restore } = split(element);
        restores.push(restore);
        const range = heading ? { rest: 700, light: 420, heavy: 900 } : { rest: 650, light: 500, heavy: 800 };
        return letters.map((letter) => ({ element: letter, x: 0, y: 0, weight: range.rest, ...range }));
      });
      groups.push({ block, letters });
      observer.observe(block);
    });
    measure();
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    gsap.ticker.add(tick);
  });

  return () => {
    active = false;
    observer.disconnect();
    window.removeEventListener('pointermove', move);
    document.documentElement.removeEventListener('pointerleave', leave);
    gsap.ticker.remove(tick);
    restores.forEach((restore) => restore());
  };
}
