/** Kod języka jest też początkiem adresu: `/en/…`, `/ua/…`. Polski nie ma przedrostka. */
export type Jezyk = 'pl' | 'en' | 'ua';

export const jezyki: { kod: Jezyk; skrot: string; nazwa: string; lang: string }[] = [
  { kod: 'pl', skrot: 'PL', nazwa: 'Polski', lang: 'pl' },
  { kod: 'en', skrot: 'EN', nazwa: 'English', lang: 'en' },
  { kod: 'ua', skrot: 'UA', nazwa: 'Українська', lang: 'uk' },
];

const sciezki = {
  glowna: '',
  grupy: 'grupy',
  instytucje: 'instytucje',
  aktualnosci: 'aktualnosci',
  'o-nas': 'o-nas',
  projekty: 'projekty',
  wesprzyj: 'wesprzyj',
  mecenasi: 'mecenasi',
  kontakt: 'kontakt',
  regulamin: 'regulamin-darowizn',
  prywatnosc: 'polityka-prywatnosci',
  licencja: 'licencja',
  deklaracja: 'deklaracja-dostepnosci',
};

export type KluczStrony = keyof typeof sciezki;

/**
 * Adres strony w danym języku, np. `adres('grupy', 'en')` to `/en/grupy/`.
 * Ukośnik na końcu jest potrzebny: bez niego Netlify przekierowuje.
 */
export function adres(strona: KluczStrony, jezyk: Jezyk): string {
  return '/' + [jezyk === 'pl' ? '' : jezyk, sciezki[strona]].filter(Boolean).map((c) => `${c}/`).join('');
}

/** Kod dla atrybutu `lang`: ukraiński to `uk`, nie `ua`. */
export const lang = (jezyk: Jezyk): string => jezyki.find((j) => j.kod === jezyk)!.lang;
