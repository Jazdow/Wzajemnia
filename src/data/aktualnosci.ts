import type { ImageMetadata } from 'astro';
import krag from '../assets/krag-w-ogrodzie.jpg';
import spacer from '../assets/spacer-jazdow.jpg';

interface Wpis {
  kategoria: string;
  data: string;
  tytul: string;
  lead: string;
  zdjecie?: { src: ImageMetadata; alt: string; pozycja: string };
}

export const KATEGORIE = [
  { id: 'all', nazwa: 'Wszystko' },
  { id: 'wyd', nazwa: 'Wydarzenia otwarte' },
  { id: 'grupy', nazwa: 'Grupy i nabory' },
  { id: 'konf', nazwa: 'Konferencje i wystąpienia' },
  { id: 'polska', nazwa: 'Wzajemnia w Polsce' },
  { id: 'proj', nazwa: 'Projekty i dotacje' },
];

export const AKTUALNOSCI: Wpis[] = [
  {
    kategoria: 'wyd',
    data: '18.11.2026',
    tytul: 'Spotkanie otwarte Otwartego Kręgu JaZnów',
    lead: 'Środa, 15:00, ul. Jazdów 10/5. Zaprosiliśmy szczególnie mężczyzn po pięćdziesiątce, bo w grupie wciąż mało męskiego głosu.',
    zdjecie: { src: krag, alt: 'Grupa osób siedzi w kręgu na leżakach w ogrodzie na Jazdowie', pozycja: '50% 60%' },
  },
  {
    kategoria: 'grupy',
    data: '11.2026',
    tytul: 'Zakończyliśmy nabór do grupy 40+ i grupy kobiet z ADHD i AuDHD',
    lead: 'Zgłoszeń było więcej niż miejsc. O przyjęciu decydowała kolejność zgłoszeń. Osoby z listy rezerwowej zaprosimy przy kolejnym naborze.',
  },
  {
    kategoria: 'wyd',
    data: '10.2026',
    tytul: 'Warsztaty empatycznej komunikacji dla osób z grup',
    lead: 'Cykl warsztatów na Jazdowie: jak mówić o potrzebach, jak słuchać i jak rozmawiać, gdy robi się trudno. [Opis]',
    zdjecie: { src: spacer, alt: 'Trzy osoby idą ścieżką między drzewami na Osiedlu Jazdów', pozycja: '50% 55%' },
  },
  {
    kategoria: 'proj',
    data: '10.2026',
    tytul: 'Działamy dłużej: projekt miejski przedłużony do końca 2026 roku',
    lead: 'Projekt „Wzajemnia, kultura wzajemnej troski”, finansowany przez Biuro Kultury m.st. Warszawy, potrwa do końca roku. Przed nami jeszcze wydarzenia kulturalne dla grup.',
  },
  {
    kategoria: 'polska',
    data: '2026',
    tytul: '20 nowych grup w bibliotekach pilotażu',
    lead: 'Łask, Oleśnica, Nowy Tomyśl, Masłów, Puck, Człuchów, Legionowo i Grodzisk Mazowiecki: w 2026 roku w bibliotekach pilotażu powstało 20 nowych grup wzajemnego wsparcia.',
  },
  {
    kategoria: 'konf',
    data: '[Data]',
    tytul: '[Tytuł konferencji]: opowiadamy o Wzajemni',
    lead: '[Miejsce, temat wystąpienia, kto mówił]',
  },
  {
    kategoria: 'proj',
    data: '04.2026',
    tytul: 'Rusza projekt w programie NOWEFIO',
    lead: 'Do listopada 2027 roku rozwijamy grupy na Jazdowie dzięki wsparciu Narodowego Instytutu Wolności.',
  },
];
