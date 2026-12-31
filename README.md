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
| Napisy do filmu | `src/data/napisy/` |
| Daty i telefon w deklaracji dostępności | `src/data/dostepnosc.ts` |

Zmianę w treści trzeba wprowadzić w trzech językach. Podstrony mają w każdym języku tę samą
nazwę, np. `/grupy/`, `/en/grupy/`, `/ua/grupy/`.

## Formularze

Kontakt i newsletter obsługuje Netlify Forms (formularze `kontakt` i `newsletter`, pole `jezyk`
ma wartość `pl`, `en` albo `ua`). Lokalnie formularz niczego nie wysyła, tylko pokazuje komunikat
z adresem e-mail. Tak samo działa na Netlify, dopóki nie włączysz wykrywania formularzy.

1. W panelu Netlify: Forms → Enable form detection. Potem wdróż stronę jeszcze raz.
2. Forms → Submission notifications → Add notification: dodaj adres, na który mają przychodzić
   zgłoszenia, i potwierdź go w mailu od Netlify.
3. Wyślij próbne zgłoszenie z obu formularzy. Zaglądaj też do „Spam submissions”.

Netlify tylko zbiera adresy na newsletter. Nie wysyła listów ani maila z potwierdzeniem zapisu.
Zgłoszenia usuwaj zgodnie z polityką prywatności: wiadomości do 12 miesięcy od zakończenia sprawy,
adresy po wypisaniu się.

Formularz wpłat (`src/components/Wplata.astro`) jest zablokowany i ma komunikat, że wkrótce
będzie aktywny. Po podłączeniu bramki płatności zmień w tym pliku `AKTYWNY` na `true`.

## Wdrożenie: GitHub i Netlify

1. W panelu Netlify: Add new project → Import an existing project → wybierz repozytorium z GitHuba.
2. Komendy budowania nie wpisuj: jest w `netlify.toml` razem z folderem `dist` i wersją Node.
3. Każda zmiana w głównej gałęzi repozytorium wdraża stronę od nowa.

## Przed startem

- Podłącz domenę `wzajemnia.pl` w panelu Netlify: Domain management → Add a domain.
  Ten sam adres jest wpisany w `astro.config.mjs` (`site`).
- W `src/data/dostepnosc.ts` wpisz telefon do spraw dostępności i popraw datę publikacji,
  jeśli strona ruszy innego dnia niż 31 grudnia 2026 r.
  Deklarację przeglądaj co roku do 31 marca i po każdej dużej zmianie strony.
- Sprawdź napisy do filmu (`src/data/napisy/`). Z tych samych plików powstaje tekst pod filmem.
- Zanim uruchomisz płatności, wysyłkę newslettera, statystyki (także te w Netlify) albo osadzone
  filmy, popraw politykę prywatności (`polityka-prywatnosci.astro`, trzy języki): dopisz firmy.
- Włącz formularze (sekcja „Formularze”) i podłącz bramkę płatności. Wpisz wtedy dane operatora i formy
  płatności do regulaminu darowizn (`regulamin-darowizn.astro`, trzy języki, § 2 i § 3).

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
