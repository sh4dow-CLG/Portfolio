import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const home = new URL(base, site);
  const about = new URL(`${base}about/`, site);
  const contact = new URL(`${base}contact/`, site);

  const content = `# Franciszek Wawrzeń

> Portfolio Franciszka Wawrzenia, creative developera zajmującego się projektowaniem cyfrowym, tworzeniem stron internetowych, modelowaniem 3D i tworzeniem gier.

Franciszek Wawrzeń jest współzałożycielem niezależnego studia cyfrowego wwweavers. Jest otwarty na współpracę, staże i kreatywne projekty.

## Główne strony

- [Portfolio](${home.href}): wybrane projekty i obszary działalności.
- [O mnie](${about.href}): doświadczenie, podejście do pracy i zainteresowania.
- [Kontakt](${contact.href}): formularz i adres e-mail do kontaktu.

## Wybrane projekty

- [Komornik Chorzów](https://komornik.chorzow.pl): responsywna strona i lekki CMS w React, Vite, Express i SQLite.
- [wwweavers](https://wwweavers.com): niezależna agencja projektowa współzałożona przez Franciszka Wawrzenia.
- Low poly horror game: projekt gry o przestrzeniach liminalnych tworzony w Godot i C#.

## Kontakt

- E-mail: franciszekwawrzen08@gmail.com
- GitHub: https://github.com/sh4dow-CLG
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
