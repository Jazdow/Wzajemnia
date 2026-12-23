# Strona Wzajemni

Strona w [Astro](https://astro.build), statyczna, po polsku, angielsku i ukraińsku.

```bash
npm install
npm run dev      # podgląd na http://localhost:4321
npm run check    # kontrola typów
npm run build    # gotowa strona w katalogu dist/
```

## Gdzie co jest

| Co | Gdzie |
| --- | --- |
| Grupy otwarte i zamknięte | `src/data/grupy.ts` |
| Aktualności | `src/data/aktualnosci.ts` |
| Miasta na mapie | `src/data/miasta.ts` |
| Logotypy partnerów i finansujących | `src/data/logotypy.ts` |
| E-mail, Facebook, Instagram | `src/data/kontakt.ts` |
| Menu, stopka, numery pomocy | `src/i18n/teksty.ts` |
| Treść podstron | `src/pages/` (polski), `src/pages/en/`, `src/pages/ua/` |
| Style wspólne i style podstron | `src/styles/global.css`, `src/styles/strony/` |
| Zdjęcia i logotypy | `src/assets/` |
| PDF-y i film | `public/pliki/`, `public/film/` |

Zmianę w treści trzeba wprowadzić w trzech językach. Podstrony mają w każdym języku tę samą
nazwę, np. `/grupy`, `/en/grupy`, `/ua/grupy`.

## Formularze

Kontakt i newsletter wysyłają dane jako JSON (`POST`) na adres ze zmiennej
`PUBLIC_FORM_ENDPOINT` (wzór w `.env.example`). Pole `formularz` ma wartość `kontakt` albo
`newsletter`, a pole `jezyk` `pl`, `en` albo `ua`. Dopóki adresu nie ma, formularz pokazuje
komunikat z adresem e-mail i niczego nie wysyła.

Wpłaty (`src/components/Wplata.astro`) kończą się ekranem zastępczym. Trzeba tam podłączyć
bramkę płatności.

## Wdrożenie: GitHub i Cloudflare Worker

1. W panelu Cloudflare: Workers & Pages → Create → połącz repozytorium z GitHuba.
2. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
3. Nazwa Workera musi być taka sama jak `name` w `wrangler.jsonc`.
4. `PUBLIC_FORM_ENDPOINT` dodaj w zmiennych **budowania** (Build variables), nie w zmiennych Workera.

Jeden plik na Workerze może mieć najwyżej 25 MiB. Film ma prawie tyle, więc dłuższą wersję
trzeba będzie trzymać gdzie indziej (np. Cloudflare R2 albo Stream).

## Przed startem

- Usuń `public/_headers`: ten plik ukrywa stronę przed wyszukiwarkami.
- Wpisz domenę w `astro.config.mjs` (`site`).
- Dodaj politykę prywatności i deklarację dostępności. Linki w stopce i w formularzu
  kontaktowym prowadzą na razie do `#`.
- Ustaw `PUBLIC_FORM_ENDPOINT` i podłącz bramkę płatności.
