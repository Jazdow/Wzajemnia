import type { Jezyk, KluczStrony } from './jezyki';

export interface Odnosnik { adres: string; tekst: string }

export interface Teksty {
  haslo: string;
  stronaGlowna: string;
  doTresci: string;
  menuGlowne: string;
  menu: string;
  zamknij: string;
  pokazPodstrony: string;
  dostepnosc: Record<'przycisk' | 'wielkosc' | 'kontrast' | 'podkresl' | 'przywroc', string>;
  pomoc: Record<'pytanie' | 'opis' | 'lub' | 'dorosli' | 'czat' | 'dzieci' | 'zycie', string>;
  /** Ostatnia pozycja to żółty przycisk wpłat. */
  nawigacja: { strona: KluczStrony; tekst: string; podstrony: Odnosnik[] }[];
  stopka: {
    innowacja: string;
    skroty: string;
    skrotyLinki: Odnosnik[];
    kontakt: string;
    instagram: string;
    finansowanie: string;
    partnerzy: string;
    /** Noty o finansowaniu mogą zawierać <strong>. */
    noty: string[];
    prywatnosc: string;
    deklaracja: string;
    sprawozdania: string;
    regulamin: string;
    licencja: string;
    archiwum: string;
  };
}

export const teksty: Record<Jezyk, Teksty> = {
  pl: {
    haslo: 'miejsce spotkań grupowych',
    stronaGlowna: 'strona główna',
    doTresci: 'Przejdź do treści',
    menuGlowne: 'Menu główne',
    menu: 'Menu',
    zamknij: 'Zamknij',
    pokazPodstrony: 'pokaż podstrony',
    dostepnosc: {
      przycisk: 'Ułatwienia dostępu',
      wielkosc: 'Wielkość tekstu',
      kontrast: 'Wysoki kontrast',
      podkresl: 'Podkreśl linki',
      przywroc: 'Przywróć domyślne',
    },
    pomoc: {
      pytanie: 'Potrzebujesz pilnej pomocy?',
      opis: 'Wzajemnia to nie terapia ani pomoc kryzysowa. Te numery są bezpłatne i działają całą dobę.',
      lub: 'lub',
      dorosli: 'dorośli',
      czat: 'czat',
      dzieci: 'dzieci i młodzież',
      zycie: 'zagrożone życie',
    },
    nawigacja: [
      {
        strona: 'grupy',
        tekst: 'Znajdź grupę',
        podstrony: [
          { adres: '/grupy/#lista', tekst: 'Grupy na Jazdowie' },
          { adres: '/grupy/#zaloz', tekst: 'Nie ma grupy dla Ciebie?' },
          { adres: '/grupy/#pierwszy-raz', tekst: 'Pierwszy raz w grupie' },
          { adres: '/grupy/#miasta', tekst: 'Wzajemnie w innych miastach' },
        ],
      },
      {
        strona: 'instytucje',
        tekst: 'Wzajemnia u Ciebie',
        podstrony: [
          { adres: '/instytucje/#szkolenia', tekst: 'Szkolenia' },
          { adres: '/instytucje/#dlaczego', tekst: 'Dlaczego warto' },
          { adres: '/instytucje/#liczby', tekst: 'Wzajemnia w liczbach' },
          { adres: '/instytucje/#sciezka', tekst: 'Ścieżka wdrożenia' },
          { adres: '/instytucje/#wiedza', tekst: 'Wiedza do pobrania' },
          { adres: '/instytucje/#gdzie', tekst: 'Gdzie już działamy' },
          { adres: '/instytucje/#faq-inst', tekst: 'Częste pytania' },
          { adres: '/instytucje/#kontakt-inst', tekst: 'Napisz do nas' },
        ],
      },
      {
        strona: 'aktualnosci',
        tekst: 'Aktualności',
        podstrony: [
          { adres: '/aktualnosci/#wpisy', tekst: 'Najnowsze wpisy' },
          { adres: '/aktualnosci/#wydarzenia', tekst: 'Wydarzenia otwarte' },
          { adres: '/aktualnosci/#list-mailowy', tekst: 'Newsletter' },
          { adres: '/aktualnosci/#media', tekst: 'Dla mediów' },
          { adres: '/aktualnosci/#obserwuj', tekst: 'Obserwuj nas' },
        ],
      },
      {
        strona: 'o-nas',
        tekst: 'O nas',
        podstrony: [
          { adres: '/o-nas/#historia', tekst: 'Skąd się wzięliśmy' },
          { adres: '/o-nas/#wartosci', tekst: 'Co jest dla nas ważne' },
          { adres: '/o-nas/#zespol', tekst: 'Zespół' },
          { adres: '/o-nas/#jazdow', tekst: 'Wolny Jazdów' },
          { adres: '/o-nas/#partnerzy', tekst: 'Partnerzy i sponsorzy' },
          { adres: '/projekty/', tekst: 'Projekty i sprawozdania' },
        ],
      },
      {
        strona: 'kontakt',
        tekst: 'Kontakt',
        podstrony: [
          { adres: '/kontakt/#formularz', tekst: 'Formularz' },
          { adres: '/kontakt/#kryzys', tekst: 'Pilna pomoc' },
          { adres: '/kontakt/#adres', tekst: 'Mapa i dojazd' },
          { adres: '/kontakt/#media', tekst: 'E-mail i media' },
        ],
      },
      {
        strona: 'wesprzyj',
        tekst: 'Wesprzyj',
        podstrony: [
          { adres: '/wesprzyj/#wplata', tekst: 'Wpłać darowiznę' },
          { adres: '/wesprzyj/#naco', tekst: 'Na co przeznaczamy wpłaty' },
          { adres: '/wesprzyj/#przelew', tekst: 'Przelew tradycyjny' },
          { adres: '/wesprzyj/#procent', tekst: '1,5% podatku' },
          { adres: '/wesprzyj/#inaczej', tekst: 'Inne formy pomocy' },
          { adres: '/mecenasi/', tekst: 'Darczyńcy i mecenasi' },
        ],
      },
    ],
    stopka: {
      innowacja: 'Innowacja społeczna Wolnego Jazdowa',
      skroty: 'Na skróty',
      skrotyLinki: [
        { adres: '/grupy/', tekst: 'Znajdź grupę' },
        { adres: '/instytucje/', tekst: 'Wzajemnia u Ciebie' },
        { adres: '/aktualnosci/', tekst: 'Aktualności' },
        { adres: '/o-nas/', tekst: 'O nas' },
        { adres: '/projekty/', tekst: 'Projekty i finansowanie' },
        { adres: '/wesprzyj/', tekst: 'Wesprzyj' },
        { adres: '/mecenasi/', tekst: 'Darczyńcy i mecenasi' },
      ],
      kontakt: 'Kontakt',
      instagram: 'Instagram Wolnego Jazdowa',
      finansowanie: 'Finansowanie',
      partnerzy: 'Partnerzy',
      noty: [
        'Wzajemnię prowadzi Związek Stowarzyszeń Wolny Jazdów.',
        'Sfinansowano ze środków Biura Kultury M.St. Warszawy.',
        '<strong>Ta strona internetowa powstała dzięki dotacji.</strong> Sfinansowano przez Narodowy Instytut Wolności - Centrum Rozwoju Społeczeństwa Obywatelskiego ze środków Rządowego Programu Fundusz Inicjatyw Obywatelskich NOWEFIO na lata 2021–2030.',
        '„Wzajemnia, miejsce spotkań grupowych” jest innowacją społeczną stworzoną przez Wojciecha Matejko w ramach Wolnego Jazdowa, rozwijaną i wspieraną przez Fundację Stocznia, KIK, Ośrodek Ewaluacji w ramach Inkubatora pomysłów finansowanego z Programu Fundusze Europejskie dla Rozwoju Społecznego. Partnerem merytorycznym Wzajemni jest Stowarzyszenie BORIS.',
        'Zdjęcia: Viktoryia Antsipava.',
      ],
      prywatnosc: 'Polityka prywatności',
      deklaracja: 'Deklaracja dostępności',
      sprawozdania: 'Sprawozdania',
      regulamin: 'Regulamin darowizn',
      licencja: 'Licencja: kod MIT, treści CC BY-NC-SA 4.0',
      archiwum: 'Archiwalna strona',
    },
  },
  en: {
    haslo: 'a place for group meetings',
    stronaGlowna: 'home page',
    doTresci: 'Skip to content',
    menuGlowne: 'Main menu',
    menu: 'Menu',
    zamknij: 'Close',
    pokazPodstrony: 'show subpages',
    dostepnosc: {
      przycisk: 'Accessibility',
      wielkosc: 'Text size',
      kontrast: 'High contrast',
      podkresl: 'Underline links',
      przywroc: 'Reset',
    },
    pomoc: {
      pytanie: 'Do you need urgent help?',
      opis: 'Wzajemnia is not therapy or crisis support. These numbers are free and open 24 hours a day.',
      lub: 'or',
      dorosli: 'adults',
      czat: 'chat',
      dzieci: 'children and teenagers',
      zycie: 'life in danger',
    },
    nawigacja: [
      {
        strona: 'grupy',
        tekst: 'Find a group',
        podstrony: [
          { adres: '/en/grupy/#lista', tekst: 'Groups at Jazdów' },
          { adres: '/en/grupy/#zaloz', tekst: 'No group for you yet?' },
          { adres: '/en/grupy/#pierwszy-raz', tekst: 'Your first time in a group' },
          { adres: '/en/grupy/#miasta', tekst: 'Wzajemnia in other cities' },
        ],
      },
      {
        strona: 'instytucje',
        tekst: 'Start your own',
        podstrony: [
          { adres: '/en/instytucje/#szkolenia', tekst: 'Training' },
          { adres: '/en/instytucje/#dlaczego', tekst: 'Why it is worth it' },
          { adres: '/en/instytucje/#liczby', tekst: 'Wzajemnia in numbers' },
          { adres: '/en/instytucje/#sciezka', tekst: 'Steps to get started' },
          { adres: '/en/instytucje/#wiedza', tekst: 'Guides to download' },
          { adres: '/en/instytucje/#gdzie', tekst: 'Where we already work' },
          { adres: '/en/instytucje/#faq-inst', tekst: 'Frequently asked questions' },
          { adres: '/en/instytucje/#kontakt-inst', tekst: 'Write to us' },
        ],
      },
      {
        strona: 'aktualnosci',
        tekst: 'News',
        podstrony: [
          { adres: '/en/aktualnosci/#wpisy', tekst: 'Latest news' },
          { adres: '/en/aktualnosci/#wydarzenia', tekst: 'Open events' },
          { adres: '/en/aktualnosci/#list-mailowy', tekst: 'Newsletter' },
          { adres: '/en/aktualnosci/#media', tekst: 'For the media' },
          { adres: '/en/aktualnosci/#obserwuj', tekst: 'Follow us' },
        ],
      },
      {
        strona: 'o-nas',
        tekst: 'About us',
        podstrony: [
          { adres: '/en/o-nas/#historia', tekst: 'Where we come from' },
          { adres: '/en/o-nas/#wartosci', tekst: 'What matters to us' },
          { adres: '/en/o-nas/#zespol', tekst: 'Our team' },
          { adres: '/en/o-nas/#jazdow', tekst: 'Wolny Jazdów' },
          { adres: '/en/o-nas/#partnerzy', tekst: 'Partners and funders' },
          { adres: '/en/projekty/', tekst: 'Projects and reports' },
        ],
      },
      {
        strona: 'kontakt',
        tekst: 'Contact',
        podstrony: [
          { adres: '/en/kontakt/#formularz', tekst: 'Contact form' },
          { adres: '/en/kontakt/#kryzys', tekst: 'Urgent help' },
          { adres: '/en/kontakt/#adres', tekst: 'Map and directions' },
          { adres: '/en/kontakt/#media', tekst: 'Email and media' },
        ],
      },
      {
        strona: 'wesprzyj',
        tekst: 'Donate',
        podstrony: [
          { adres: '/en/wesprzyj/#wplata', tekst: 'Make a donation' },
          { adres: '/en/wesprzyj/#naco', tekst: 'What your donation pays for' },
          { adres: '/en/wesprzyj/#przelew', tekst: 'Bank transfer' },
          { adres: '/en/wesprzyj/#procent', tekst: '1.5% of your tax' },
          { adres: '/en/wesprzyj/#inaczej', tekst: 'Other ways to help' },
          { adres: '/en/mecenasi/', tekst: 'Donors and patrons' },
        ],
      },
    ],
    stopka: {
      innowacja: 'A social innovation by Wolny Jazdów',
      skroty: 'Quick links',
      skrotyLinki: [
        { adres: '/en/grupy/', tekst: 'Find a group' },
        { adres: '/en/instytucje/', tekst: 'Start your own' },
        { adres: '/en/aktualnosci/', tekst: 'News' },
        { adres: '/en/o-nas/', tekst: 'About us' },
        { adres: '/en/projekty/', tekst: 'Projects and funding' },
        { adres: '/en/wesprzyj/', tekst: 'Donate' },
        { adres: '/en/mecenasi/', tekst: 'Donors and patrons' },
      ],
      kontakt: 'Contact',
      instagram: 'Wolny Jazdów on Instagram',
      finansowanie: 'Funding',
      partnerzy: 'Partners',
      noty: [
        'Wzajemnia is run by Związek Stowarzyszeń Wolny Jazdów (the Wolny Jazdów Union of Associations).',
        'Funded by the Culture Department of the Capital City of Warsaw.',
        '<strong>This website was made possible by a grant.</strong> Funded by the National Freedom Institute – Centre for Civil Society Development from the Government Programme Civil Initiatives Fund NOWEFIO (NEWCIF) for 2021–2030.',
        '“Wzajemnia, a place for group meetings” is a social innovation created by Wojciech Matejko at Wolny Jazdów. It is developed and supported by the Stocznia Foundation, KIK and Ośrodek Ewaluacji within the Inkubator pomysłów (Ideas Incubator), financed from the European Funds for Social Development Programme. The BORIS Association is Wzajemnia’s expert partner.',
        'Photos: Viktoryia Antsipava.',
      ],
      prywatnosc: 'Privacy policy',
      deklaracja: 'Accessibility statement',
      sprawozdania: 'Reports',
      regulamin: 'Donation terms',
      licencja: 'Licence: code MIT, content CC BY-NC-SA 4.0',
      archiwum: 'Archived website (in Polish)',
    },
  },
  ua: {
    haslo: 'місце групових зустрічей',
    stronaGlowna: 'головна сторінка',
    doTresci: 'Перейти до вмісту',
    menuGlowne: 'Головне меню',
    menu: 'Меню',
    zamknij: 'Закрити',
    pokazPodstrony: 'показати підрозділи',
    dostepnosc: {
      przycisk: 'Доступність',
      wielkosc: 'Розмір тексту',
      kontrast: 'Високий контраст',
      podkresl: 'Підкреслити посилання',
      przywroc: 'Скинути',
    },
    pomoc: {
      pytanie: 'Потрібна термінова допомога?',
      opis: 'Wzajemnia це не терапія і не кризова допомога. Ці номери безкоштовні та працюють цілодобово.',
      lub: 'або',
      dorosli: 'дорослі',
      czat: 'чат',
      dzieci: 'діти та молодь',
      zycie: 'загроза життю',
    },
    nawigacja: [
      {
        strona: 'grupy',
        tekst: 'Знайти групу',
        podstrony: [
          { adres: '/ua/grupy/#lista', tekst: 'Групи на Яздові' },
          { adres: '/ua/grupy/#zaloz', tekst: 'Немає групи для вас?' },
          { adres: '/ua/grupy/#pierwszy-raz', tekst: 'Уперше в групі' },
          { adres: '/ua/grupy/#miasta', tekst: 'Wzajemnia в інших містах' },
        ],
      },
      {
        strona: 'instytucje',
        tekst: 'Відкрити у себе',
        podstrony: [
          { adres: '/ua/instytucje/#szkolenia', tekst: 'Навчання' },
          { adres: '/ua/instytucje/#dlaczego', tekst: 'Чому це варто' },
          { adres: '/ua/instytucje/#liczby', tekst: 'Wzajemnia в цифрах' },
          { adres: '/ua/instytucje/#sciezka', tekst: 'Шлях до власної групи' },
          { adres: '/ua/instytucje/#wiedza', tekst: 'Матеріали для завантаження' },
          { adres: '/ua/instytucje/#gdzie', tekst: 'Де ми вже працюємо' },
          { adres: '/ua/instytucje/#faq-inst', tekst: 'Часті запитання' },
          { adres: '/ua/instytucje/#kontakt-inst', tekst: 'Напишіть нам' },
        ],
      },
      {
        strona: 'aktualnosci',
        tekst: 'Новини',
        podstrony: [
          { adres: '/ua/aktualnosci/#wpisy', tekst: 'Останні новини' },
          { adres: '/ua/aktualnosci/#wydarzenia', tekst: 'Відкриті події' },
          { adres: '/ua/aktualnosci/#list-mailowy', tekst: 'Розсилка' },
          { adres: '/ua/aktualnosci/#media', tekst: 'Для медіа' },
          { adres: '/ua/aktualnosci/#obserwuj', tekst: 'Стежте за нами' },
        ],
      },
      {
        strona: 'o-nas',
        tekst: 'Про нас',
        podstrony: [
          { adres: '/ua/o-nas/#historia', tekst: 'Звідки ми взялися' },
          { adres: '/ua/o-nas/#wartosci', tekst: 'Що для нас важливо' },
          { adres: '/ua/o-nas/#zespol', tekst: 'Команда' },
          { adres: '/ua/o-nas/#jazdow', tekst: 'Wolny Jazdów' },
          { adres: '/ua/o-nas/#partnerzy', tekst: 'Партнери та спонсори' },
          { adres: '/ua/projekty/', tekst: 'Проєкти та звіти' },
        ],
      },
      {
        strona: 'kontakt',
        tekst: 'Контакт',
        podstrony: [
          { adres: '/ua/kontakt/#formularz', tekst: 'Форма' },
          { adres: '/ua/kontakt/#kryzys', tekst: 'Термінова допомога' },
          { adres: '/ua/kontakt/#adres', tekst: 'Мапа і як дістатися' },
          { adres: '/ua/kontakt/#media', tekst: 'Пошта та медіа' },
        ],
      },
      {
        strona: 'wesprzyj',
        tekst: 'Підтримати',
        podstrony: [
          { adres: '/ua/wesprzyj/#wplata', tekst: 'Зробити внесок' },
          { adres: '/ua/wesprzyj/#naco', tekst: 'На що йдуть внески' },
          { adres: '/ua/wesprzyj/#przelew', tekst: 'Банківський переказ' },
          { adres: '/ua/wesprzyj/#procent', tekst: '1,5% податку' },
          { adres: '/ua/wesprzyj/#inaczej', tekst: 'Інші способи допомогти' },
          { adres: '/ua/mecenasi/', tekst: 'Благодійники та меценати' },
        ],
      },
    ],
    stopka: {
      innowacja: 'Соціальна інновація Wolny Jazdów',
      skroty: 'Швидкі посилання',
      skrotyLinki: [
        { adres: '/ua/grupy/', tekst: 'Знайти групу' },
        { adres: '/ua/instytucje/', tekst: 'Відкрити у себе' },
        { adres: '/ua/aktualnosci/', tekst: 'Новини' },
        { adres: '/ua/o-nas/', tekst: 'Про нас' },
        { adres: '/ua/projekty/', tekst: 'Проєкти та фінансування' },
        { adres: '/ua/wesprzyj/', tekst: 'Підтримати' },
        { adres: '/ua/mecenasi/', tekst: 'Благодійники та меценати' },
      ],
      kontakt: 'Контакт',
      instagram: 'Instagram Wolny Jazdów',
      finansowanie: 'Фінансування',
      partnerzy: 'Партнери',
      noty: [
        'За Wzajemnia стоїть Związek Stowarzyszeń Wolny Jazdów (Спілка об’єднань Wolny Jazdów).',
        'Профінансовано з коштів Бюро культури столичного міста Варшави.',
        '<strong>Цей сайт створено завдяки гранту.</strong> Профінансовано Національним інститутом свободи - Центром розвитку громадянського суспільства з коштів Урядової програми Фонд громадянських ініціатив NOWEFIO на 2021–2030 роки.',
        '«Wzajemnia, місце групових зустрічей» є соціальною інновацією, яку створив Войцех Матейко у Wolny Jazdów. Її розвивають і підтримують Фундація Stocznia, KIK та Ośrodek Ewaluacji в межах Inkubator pomysłów (Інкубатора ідей), що фінансується з Програми «Європейські фонди для соціального розвитку». Експертним партнером Wzajemnia є Об’єднання BORIS.',
        'Фото: Viktoryia Antsipava.',
      ],
      prywatnosc: 'Політика конфіденційності',
      deklaracja: 'Декларація доступності',
      sprawozdania: 'Звіти',
      regulamin: 'Правила надання внесків',
      licencja: 'Ліцензія: код MIT, тексти CC BY-NC-SA 4.0',
      archiwum: 'Архівний сайт (польською)',
    },
  },
};
