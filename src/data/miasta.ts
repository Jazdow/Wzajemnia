import type { Jezyk } from '../i18n/jezyki';

export interface Miasto {
  id: string;
  miasto: string;
  /** Położenie na mapie Polski. */
  x: string;
  y: string;
  podpisZLewej: boolean;
  miejsce: string;
  opis: string;
  email: string;
}

/** Pierwsze miasto jest zaznaczone po wejściu na stronę. */
export const miasta: Record<Jezyk, Miasto[]> = {
  pl: [
    {
      id: 'waw',
      miasto: 'Warszawa',
      x: '67.98%',
      y: '45.66%',
      podpisZLewej: false,
      miejsce: 'Osiedle Jazdów, Wolny Jazdów',
      opis: 'Tu zaczęła się Wzajemnia. Grupy spotykają się na Osiedlu Jazdów od 2022 roku.',
      email: 'wzajemnia@jazdow.pl',
    },
    {
      id: 'leg',
      miasto: 'Legionowo',
      x: '67.04%',
      y: '42.77%',
      podpisZLewej: true,
      miejsce: 'Miejska Biblioteka Publiczna w Legionowie',
      opis: 'Stała grupa rodziców.',
      email: 'biblioteka@bibliotekalegionowo.pl',
    },
    {
      id: 'lask',
      miasto: 'Łask',
      x: '50.07%',
      y: '55.79%',
      podpisZLewej: false,
      miejsce: 'Biblioteka w Łasku',
      opis: 'Stała grupa, spotkania raz w miesiącu.',
      email: 'czytelnia@biblioteka.lask.pl',
    },
    {
      id: 'nt',
      miasto: 'Nowy Tomyśl',
      x: '21.78%',
      y: '44.05%',
      podpisZLewej: false,
      miejsce: 'Miejska i Powiatowa Biblioteka Publiczna w Nowym Tomyślu',
      opis: 'Kameralna grupa, spotkania raz w miesiącu, za każdym razem na inny temat.',
      email: 'info@bibliotekant.pl',
    },
  ],
  en: [
    {
      id: 'waw',
      miasto: 'Warsaw',
      x: '67.98%',
      y: '45.66%',
      podpisZLewej: false,
      miejsce: 'Jazdów estate, Wolny Jazdów',
      opis: 'This is where Wzajemnia began. Groups have been meeting at the Jazdów estate since 2022.',
      email: 'wzajemnia@jazdow.pl',
    },
    {
      id: 'leg',
      miasto: 'Legionowo',
      x: '67.04%',
      y: '42.77%',
      podpisZLewej: true,
      miejsce: 'Legionowo Public Library',
      opis: 'A regular group for parents.',
      email: 'biblioteka@bibliotekalegionowo.pl',
    },
    {
      id: 'lask',
      miasto: 'Łask',
      x: '50.07%',
      y: '55.79%',
      podpisZLewej: false,
      miejsce: 'Łask Library',
      opis: 'A regular group that meets once a month.',
      email: 'czytelnia@biblioteka.lask.pl',
    },
    {
      id: 'nt',
      miasto: 'Nowy Tomyśl',
      x: '21.78%',
      y: '44.05%',
      podpisZLewej: false,
      miejsce: 'Nowy Tomyśl Public Library',
      opis: 'A small group that meets once a month, each time on a different topic.',
      email: 'info@bibliotekant.pl',
    },
  ],
  ua: [
    {
      id: 'waw',
      miasto: 'Варшава',
      x: '67.98%',
      y: '45.66%',
      podpisZLewej: false,
      miejsce: 'Селище Яздів, Wolny Jazdów',
      opis: 'Тут почалася Wzajemnia. Групи зустрічаються в селищі Яздів із 2022 року.',
      email: 'wzajemnia@jazdow.pl',
    },
    {
      id: 'leg',
      miasto: 'Легіоново',
      x: '67.04%',
      y: '42.77%',
      podpisZLewej: true,
      miejsce: 'Міська публічна бібліотека в Легіоново',
      opis: 'Постійна група батьків.',
      email: 'biblioteka@bibliotekalegionowo.pl',
    },
    {
      id: 'lask',
      miasto: 'Ласк',
      x: '50.07%',
      y: '55.79%',
      podpisZLewej: false,
      miejsce: 'Бібліотека в Ласку',
      opis: 'Постійна група, зустрічі раз на місяць.',
      email: 'czytelnia@biblioteka.lask.pl',
    },
    {
      id: 'nt',
      miasto: 'Новий Томишль',
      x: '21.78%',
      y: '44.05%',
      podpisZLewej: false,
      miejsce: 'Міська та повітова публічна бібліотека в Новому Томишлі',
      opis: 'Невелика група, зустрічі раз на місяць, щоразу на іншу тему.',
      email: 'info@bibliotekant.pl',
    },
  ],
};
