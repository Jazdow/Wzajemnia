import type { ImageMetadata } from 'astro';
import type { Jezyk } from '../i18n/jezyki';
import balfolk from '../assets/zdjecia/balfolk.jpg';
import biblioteka from '../assets/zdjecia/biblioteka.jpg';
import brzmiec from '../assets/zdjecia/brzmiec.jpg';
import juka from '../assets/zdjecia/juka.jpg';
import komunikacja from '../assets/zdjecia/komunikacja.jpg';
import krwawnik from '../assets/zdjecia/krwawnik.jpg';
import ksiazki from '../assets/zdjecia/ksiazki.jpg';
import mieta from '../assets/zdjecia/mieta.jpg';
import welna from '../assets/zdjecia/welna.jpg';
import zeszyt from '../assets/zdjecia/zeszyt.jpg';

export interface Aktualnosc {
  zdjecie: ImageMetadata;
  /** Punkt kadrowania, jak `object-position`. Domyślnie środek. */
  kadr?: string;
  data: string;
  dzial: string;
  tytul: string;
  zajawka: string;
  /** Bez adresu tytuł nie jest linkiem. */
  adres?: string;
}

/** Od najnowszych. Pierwszy wpis jest wyświetlany w dużym formacie. */
export const aktualnosci: Record<Jezyk, Aktualnosc[]> = {
  pl: [
    {
      zdjecie: brzmiec,
      kadr: '50% 40%',
      data: 'niedziela 27 grudnia 2026',
      dzial: 'Wydarzenia otwarte',
      tytul: 'Pośpiewajmy razem kolędy na Jazdowie',
      zajawka: 'Świąteczne kolędowanie poprowadzi chór Recha Hučyć, jedna z naszych grup. Od 10:00 do 13:00, w domku Sołectwo przy ul. Jazdów 10/5. Nie trzeba umieć śpiewać, można przyjść w pojedynkę albo z dziećmi. Wstęp wolny.',
      adres: 'https://www.facebook.com/events/1176300661437752/',
    },
    {
      zdjecie: balfolk,
      kadr: '44% 60%',
      data: 'grudzień 2026',
      dzial: 'Grupy i nabory',
      tytul: 'Kończymy rok: 13 grup i ponad 250 osób',
      zajawka: 'Tyle grup spotyka się teraz regularnie na Jazdowie. Są wśród nich osoby z ADHD i AuDHD, rodzice, seniorki, grupa 40+, uchodźczynie z Ukrainy i chór kobiet z Białorusi. Dziękujemy wszystkim, którzy tworzyli z nami Wzajemnię.',
      adres: '/grupy/',
    },
    {
      zdjecie: zeszyt,
      data: '26 stycznia, 2 i 24 lutego 2027',
      dzial: 'Szkolenia',
      tytul: 'Trzy bezpłatne warsztaty dla instytucji',
      zajawka: 'Dwa razy na Jazdowie i raz w Krakowie pokażemy, jak działa Wzajemnia i od czego zacząć u siebie. Zapraszamy biblioteki, domy kultury i inne instytucje. Zapisy trwają, liczba miejsc jest ograniczona.',
      adres: '/instytucje/#szkolenia',
    },
    {
      zdjecie: mieta,
      kadr: '50% 90%',
      data: '10 grudnia 2026',
      dzial: 'W mediach',
      tytul: 'W Radiu dla Ciebie o samotności w wielkim mieście',
      zajawka: 'Zofia Stopa i Wojciech Matejko opowiadają w audycji „Jest sprawa”, dlaczego można czuć się samotnie wśród ludzi i co daje rozmowa z kimś, kto przeżył coś podobnego. Można jej posłuchać w internecie.',
      adres: 'https://www.rdc.pl/podcast/jest-sprawa_4WqzHf5d0xMG8uocYoWD?episode=a9XH8ccE1dmqan5FPLHz&active_page=1',
    },
    {
      zdjecie: krwawnik,
      kadr: '50% 90%',
      data: 'grudzień 2026',
      dzial: 'Grupy i nabory',
      tytul: 'Grupa dla rodziców dzieci i młodzieży w kryzysie psychicznym czeka na nowe osoby',
      zajawka: 'W grudniu spotkaliśmy się, żeby porozmawiać o zdrowiu psychicznym dzieci i młodzieży. Grupa rodziców działa dalej i można do niej dołączyć.',
      adres: '/grupy/',
    },
    {
      zdjecie: ksiazki,
      data: 'jesień 2026',
      dzial: 'Konferencje i wystąpienia',
      tytul: 'Wzajemnia na Kongresie Bibliotek',
      zajawka: 'Na 17. Kongresie Bibliotek rozmawialiśmy z bibliotekarkami i bibliotekarzami z całej Polski o tym, jak otworzyć u siebie miejsce dla grup wzajemnego wsparcia. Po kongresie wysłaliśmy chętnym nasz podręcznik.',
      adres: '/instytucje/#wiedza',
    },
    {
      zdjecie: komunikacja,
      kadr: '60% 12%',
      data: 'wrzesień do grudnia 2026',
      dzial: 'Grupy i nabory',
      tytul: 'Jesień warsztatów: biały głos, WenDo i empatyczna komunikacja',
      zajawka: 'Osoby z grup uczyły się białego głosu, asertywności i samoobrony oraz tego, jak oddzielać fakty od uczuć. Były też balfolk, malowanie witrażowe, wełniana akwarela i wizyta u jazdowskich pszczół. Wszystko bezpłatnie.',
    },
    {
      zdjecie: biblioteka,
      kadr: '40% 40%',
      data: '15 października 2026',
      dzial: 'Konferencje i wystąpienia',
      tytul: 'Biblioteka Otwarta w Toruniu',
      zajawka: 'Wojciech Matejko opowiadał o Wzajemni na konferencji naukowej Uniwersytetu Mikołaja Kopernika o bibliotece jako miejscu, w którym tworzą się relacje.',
      adres: 'https://bibliotekaotwarta.umk.pl/',
    },
    {
      zdjecie: juka,
      data: 'marzec do czerwca 2026',
      dzial: 'Wzajemnia w Polsce',
      tytul: 'Osiem bibliotek sprawdziło Wzajemnię u siebie',
      zajawka: 'Miało powstać 9 grup, działało od 12 do 14, a przyszło na nie od 120 do 140 osób. Najczęściej spotykały się mamy dzieci neuroróżnorodnych i z niepełnosprawnością. Większość bibliotek prowadzi grupy dalej.',
      adres: '/instytucje/#gdzie',
    },
    {
      zdjecie: welna,
      kadr: '55% 60%',
      data: 'kwiecień 2026',
      dzial: 'Projekty i dotacje',
      tytul: 'Rusza projekt w programie NOWEFIO',
      zajawka: 'Do listopada 2027 roku rozwijamy grupy na Jazdowie dzięki dotacji Narodowego Instytutu Wolności. Z tych środków powstała też ta strona.',
      adres: '/projekty/',
    },
  ],
  en: [
    {
      zdjecie: brzmiec,
      kadr: '50% 40%',
      data: 'Sunday 27 December 2026',
      dzial: 'Open events',
      tytul: 'Let’s sing carols together at Jazdów',
      zajawka: 'The carol singing will be led by the Recha Hučyć choir, one of our groups. From 10:00 to 13:00, in the Sołectwo house at ul. Jazdów 10/5. You do not have to know how to sing, and you can come on your own or with children. Free entry.',
      adres: 'https://www.facebook.com/events/1176300661437752/',
    },
    {
      zdjecie: balfolk,
      kadr: '44% 60%',
      data: 'December 2026',
      dzial: 'Groups',
      tytul: 'The year in numbers: 13 groups and over 250 people',
      zajawka: 'This is how many groups now meet regularly at Jazdów. They include people with ADHD and AuDHD, parents, older women, the 40+ group, refugee women from Ukraine and a choir of women from Belarus. Thank you to everyone who created Wzajemnia with us.',
      adres: '/en/grupy/',
    },
    {
      zdjecie: zeszyt,
      data: '26 January, 2 and 24 February 2027',
      dzial: 'Training',
      tytul: 'Three free workshops for institutions',
      zajawka: 'Twice at Jazdów and once in Kraków, we will show how Wzajemnia works and where to start. Libraries, cultural centres and other institutions are welcome. Sign-up is open, places are limited.',
      adres: '/en/instytucje/#szkolenia',
    },
    {
      zdjecie: mieta,
      kadr: '50% 90%',
      data: '10 December 2026',
      dzial: 'In the media',
      tytul: 'On Radio dla Ciebie: loneliness in a big city',
      zajawka: 'On the programme “Jest sprawa”, Zofia Stopa and Wojciech Matejko talk about why you can feel lonely among people and what it gives you to talk with someone who has been through something similar. You can listen online, in Polish.',
      adres: 'https://www.rdc.pl/podcast/jest-sprawa_4WqzHf5d0xMG8uocYoWD?episode=a9XH8ccE1dmqan5FPLHz&active_page=1',
    },
    {
      zdjecie: krwawnik,
      kadr: '50% 90%',
      data: 'December 2026',
      dzial: 'Groups',
      tytul: 'The group for parents of children and teenagers in a mental health crisis welcomes new people',
      zajawka: 'In December we met to talk about the mental health of children and teenagers. The parents’ group continues and you can join it.',
      adres: '/en/grupy/',
    },
    {
      zdjecie: ksiazki,
      data: 'autumn 2026',
      dzial: 'Conferences and talks',
      tytul: 'Wzajemnia at the Congress of Libraries',
      zajawka: 'At the 17th Congress of Libraries we talked with librarians from all over Poland about how to open a place for peer support groups. After the congress we sent our handbook to those who asked for it.',
      adres: '/en/instytucje/#wiedza',
    },
    {
      zdjecie: komunikacja,
      kadr: '60% 12%',
      data: 'September to December 2026',
      dzial: 'Groups',
      tytul: 'An autumn of workshops: open-throat singing, WenDo and empathic communication',
      zajawka: 'People from the groups learned traditional open-throat singing, assertiveness and self-defence, and how to separate facts from feelings. There was also balfolk dancing, stained-glass painting, wool watercolour and a visit to the bees of Jazdów. All free of charge.',
    },
    {
      zdjecie: biblioteka,
      kadr: '40% 40%',
      data: '15 October 2026',
      dzial: 'Conferences and talks',
      tytul: 'The Open Library conference in Toruń',
      zajawka: 'Wojciech Matejko talked about Wzajemnia at an academic conference of the Nicolaus Copernicus University on the library as a place where relationships are made.',
      adres: 'https://bibliotekaotwarta.umk.pl/',
    },
    {
      zdjecie: juka,
      data: 'March to June 2026',
      dzial: 'Wzajemnia across Poland',
      tytul: 'Eight libraries tried out Wzajemnia',
      zajawka: 'The plan was for 9 groups, between 12 and 14 were active, and 120 to 140 people came. Most often these were mothers of neurodivergent children and children with disabilities. Most of the libraries are continuing their groups.',
      adres: '/en/instytucje/#gdzie',
    },
    {
      zdjecie: welna,
      kadr: '55% 60%',
      data: 'April 2026',
      dzial: 'Projects and grants',
      tytul: 'Our NOWEFIO project begins',
      zajawka: 'Until November 2027 we are developing the groups at Jazdów with a grant from the National Freedom Institute. This website was also made with these funds.',
      adres: '/en/projekty/',
    },
  ],
  ua: [
    {
      zdjecie: brzmiec,
      kadr: '50% 40%',
      data: 'неділя 27 грудня 2026',
      dzial: 'Відкриті події',
      tytul: 'Поспіваймо разом колядок на Яздові',
      zajawka: 'Різдвяні колядки поведе хор Recha Hučyć, одна з наших груп. З 10:00 до 13:00, у будиночку Sołectwo, ul. Jazdów 10/5. Уміти співати не обов’язково, можна прийти самим або з дітьми. Вхід вільний.',
      adres: 'https://www.facebook.com/events/1176300661437752/',
    },
    {
      zdjecie: balfolk,
      kadr: '44% 60%',
      data: 'грудень 2026',
      dzial: 'Групи та набори',
      tytul: 'Завершуємо рік: 13 груп і понад 250 людей',
      zajawka: 'Саме стільки груп зараз регулярно зустрічається на Яздові. Серед них люди з РДУГ та AuDHD, батьки, старші жінки, група 40+, біженки з України та хор жінок із Білорусі. Дякуємо всім, хто творив Wzajemnia разом із нами.',
      adres: '/ua/grupy/',
    },
    {
      zdjecie: zeszyt,
      data: '26 січня, 2 і 24 лютого 2027',
      dzial: 'Навчання',
      tytul: 'Три безкоштовні воркшопи для установ',
      zajawka: 'Двічі на Яздові та один раз у Кракові ми покажемо, як працює Wzajemnia і з чого почати у себе. Запрошуємо бібліотеки, будинки культури та інші установи. Запис триває, кількість місць обмежена.',
      adres: '/ua/instytucje/#szkolenia',
    },
    {
      zdjecie: mieta,
      kadr: '50% 90%',
      data: '10 грудня 2026',
      dzial: 'У медіа',
      tytul: 'У Radio dla Ciebie про самотність у великому місті',
      zajawka: 'Зофія Стопа і Войцех Матейко розповідають у передачі «Jest sprawa», чому можна почуватися самотньо серед людей і що дає розмова з кимось, хто пережив щось подібне. Її можна послухати в інтернеті, польською мовою.',
      adres: 'https://www.rdc.pl/podcast/jest-sprawa_4WqzHf5d0xMG8uocYoWD?episode=a9XH8ccE1dmqan5FPLHz&active_page=1',
    },
    {
      zdjecie: krwawnik,
      kadr: '50% 90%',
      data: 'грудень 2026',
      dzial: 'Групи та набори',
      tytul: 'Група для батьків дітей і молоді у психічній кризі чекає на нових людей',
      zajawka: 'У грудні ми зустрілися, щоб поговорити про психічне здоров’я дітей і молоді. Група батьків працює далі, і до неї можна приєднатися.',
      adres: '/ua/grupy/',
    },
    {
      zdjecie: ksiazki,
      data: 'осінь 2026',
      dzial: 'Конференції та виступи',
      tytul: 'Wzajemnia на Конгресі бібліотек',
      zajawka: 'На 17-му Конгресі бібліотек ми говорили з бібліотекарками та бібліотекарями з усієї Польщі про те, як відкрити у себе місце для груп взаємної підтримки. Після конгресу ми надіслали охочим наш посібник.',
      adres: '/ua/instytucje/#wiedza',
    },
    {
      zdjecie: komunikacja,
      kadr: '60% 12%',
      data: 'вересень до грудня 2026',
      dzial: 'Групи та набори',
      tytul: 'Осінь воркшопів: білий голос, WenDo та емпатична комунікація',
      zajawka: 'Люди з груп вчилися співати білим голосом, асертивності та самооборони, а також того, як відрізняти факти від почуттів. Були також балфолк, вітражний розпис, вовняна акварель і візит до яздовських бджіл. Усе безкоштовно.',
    },
    {
      zdjecie: biblioteka,
      kadr: '40% 40%',
      data: '15 жовтня 2026',
      dzial: 'Конференції та виступи',
      tytul: '«Відкрита бібліотека» в Торуні',
      zajawka: 'Войцех Матейко розповів про Wzajemnia на науковій конференції Університету Миколая Коперника про бібліотеку як місце, де творяться стосунки.',
      adres: 'https://bibliotekaotwarta.umk.pl/',
    },
    {
      zdjecie: juka,
      data: 'березень до червня 2026',
      dzial: 'Wzajemnia в Польщі',
      tytul: 'Вісім бібліотек випробували Wzajemnia у себе',
      zajawka: 'Планували створити 9 груп, діяло від 12 до 14, а прийшло до них від 120 до 140 людей. Найчастіше зустрічалися мами нейровідмінних дітей і дітей з інвалідністю. Більшість бібліотек ведуть групи далі.',
      adres: '/ua/instytucje/#gdzie',
    },
    {
      zdjecie: welna,
      kadr: '55% 60%',
      data: 'квітень 2026',
      dzial: 'Проєкти та гранти',
      tytul: 'Стартує проєкт у програмі NOWEFIO',
      zajawka: 'До листопада 2027 року ми розвиваємо групи на Яздові завдяки гранту Національного інституту свободи. За ці кошти створено і цей сайт.',
      adres: '/ua/projekty/',
    },
  ],
};
