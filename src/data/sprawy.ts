/** Sprawy do wyboru na stronie kontaktu; podpowiedź kieruje na właściwą podstronę. */
export const SPRAWY: { id: string; nazwa: string; tekst?: string; cta?: string; href?: string }[] = [
  {
    id: 'dolacz',
    nazwa: 'Chcę dołączyć do grupy',
    tekst: 'Zanim napiszesz: zobacz grupy otwarte. Na nie możesz po prostu przyjść, bez zapisów. Jeśli grupa ma pełny skład, napisz, zapiszemy Cię na listę.',
    cta: 'Zobacz grupy',
    href: '/grupy',
  },
  {
    id: 'zaloz',
    nazwa: 'Chcę założyć grupę',
    tekst: 'Napisz w kilku zdaniach, dla kogo miałaby być grupa i co Cię do niej skłania. Umówimy rozmowę na Jazdowie.',
    cta: 'Jak założyć grupę',
    href: '/wiedza#krok',
  },
  {
    id: 'inst',
    nazwa: 'Reprezentuję instytucję',
    tekst: 'Szybciej pójdzie przez formularz dla instytucji: zapytamy tam od razu o etap, na którym jesteście.',
    cta: 'Formularz dla instytucji',
    href: '/instytucje#kontakt-inst',
  },
  {
    id: 'media',
    nazwa: 'Media i współpraca',
    tekst: 'Materiały prasowe, zdjęcia i logotypy znajdziesz w aktualnościach. Napisz, jeśli potrzebujesz rozmowy albo komentarza.',
    cta: 'Materiały prasowe',
    href: '/aktualnosci',
  },
  {
    id: 'inne',
    nazwa: 'Coś innego',
  },
];
