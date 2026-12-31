import { lang, type Jezyk } from '../i18n/jezyki';

/**
 * Dane do deklaracji dostępności (`src/pages/…/deklaracja-dostepnosci.astro`).
 * Daty w formacie rrrr-mm-dd. Wartość `null` ukrywa wiersz na stronie.
 */
export const deklaracja = {
  /** Dzień startu strony pod wzajemnia.pl. Wymagany przez ustawę: popraw, jeśli start się przesunie. */
  publikacja: '2026-12-31' as string | null,
  /** Ostatnia duża zmiana wyglądu lub układu strony. */
  aktualizacja: '2026-12-31' as string | null,
  sporzadzenie: '2026-12-31',
  /** Coroczny przegląd deklaracji, do 31 marca. */
  przeglad: null as string | null,
  /** Telefon do spraw dostępności, np. '+48 22 000 00 00'. */
  telefon: null as string | null,
};

/** Data słownie, np. „31 grudnia 2026 r.” */
export function slownie(data: string, jezyk: Jezyk): string {
  const tekst = new Date(`${data}T12:00:00Z`).toLocaleDateString(jezyk === 'en' ? 'en-GB' : lang(jezyk), { dateStyle: 'long', timeZone: 'UTC' });
  return jezyk === 'pl' ? `${tekst} r.` : tekst;
}
