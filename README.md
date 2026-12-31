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
| Archiwalna strona (zwykły HTML) | `public/kulturalne-centrum-samopomocy/` |
| Napisy do filmu | `src/data/napisy/` |
| Daty i telefon w deklaracji dostępności | `src/data/dostepnosc.ts` |

Zmianę w treści trzeba wprowadzić w trzech językach. Podstrony mają w każdym języku tę samą
nazwę, np. `/grupy/`, `/en/grupy/`, `/ua/grupy/`.

## Formularze i wdrożenie

Stronę hostuje Netlify. Ustawienia budowania są w `netlify.toml`, a każda zmiana w głównej gałęzi
wdraża stronę od nowa.

Formularz kontaktowy i zapis na newsletter obsługuje Netlify Forms. Lokalnie niczego nie wysyłają,
tylko pokazują komunikat z adresem e-mail.

## Kodeks postępowania

W projekcie obowiązuje Polityka Ochrony Dobrostanu. Skrót i kontakt do zgłoszeń są
w [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Licencja

- **Kod**: [MIT](LICENSE).
- **Treści**: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pl).
- **Poza licencjami**: m.in. logotypy, zdjęcia, film i przewodniki PDF.

Szczegóły są w [LICENSE.md](LICENSE.md), a wersja dla odwiedzających na podstronie `/licencja/`.

Licencja, kodeks i link do Netlify w stopce to warunki
[darmowego planu Netlify dla projektów open source](https://www.netlify.com/legal/open-source-policy/).
Nie usuwaj ich.
