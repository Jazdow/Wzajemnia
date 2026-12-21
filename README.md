# Wzajemnia: strona www

Statyczna strona w [Astro](https://astro.build). Wymaga Node 22.23.4 lub nowszego.

```bash
npm install
npm run dev      # podgląd: http://localhost:4321
npm run check    # sprawdzenie typów
npm run build    # gotowa strona w dist/
```

## Gdzie co jest

- `src/pages/`: strony, jeden plik na adres
- `src/data/`: treści, które się zmieniają (grupy, aktualności, miasta, kroki, etapy, publikacje, kontakt)
- `src/components/`, `src/layouts/`: wspólne elementy, nagłówek i stopka
- `src/styles/global.css`: kolory, typografia, przyciski, karty i klasy pomocnicze

## Formularze

Formularze wysyłają dane jako JSON (POST) na adres z `PUBLIC_FORM_ENDPOINT` (patrz `.env.example`).
Pole `formularz` mówi, który to formularz: `grupa`, `instytucja`, `kontakt` albo `newsletter`.
Bez tego adresu strona pokazuje komunikat z adresem e-mail i niczego nie wysyła.

## Wdrożenie (Cloudflare Workers)

Konfiguracja jest w `wrangler.jsonc`. Ustawienia w panelu Cloudflare:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build variables: `PUBLIC_FORM_ENDPOINT` (Astro wstawia go podczas budowania)

**Przed oficjalnym startem** usuń `public/_headers`: ten plik ukrywa stronę przed wyszukiwarkami.
