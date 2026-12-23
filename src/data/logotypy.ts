import type { ImageMetadata } from 'astro';
import type { Jezyk } from '../i18n/jezyki';
import boris from '../assets/partnerzy/boris.png';
import fers from '../assets/partnerzy/fers.png';
import frsi from '../assets/partnerzy/frsi.png';
import inkubatorPomyslow from '../assets/partnerzy/inkubator-pomyslow.png';
import kik from '../assets/partnerzy/kik.png';
import komitetPozytku from '../assets/partnerzy/komitet-pozytku.png';
import niw from '../assets/partnerzy/niw.svg';
import nowefio from '../assets/partnerzy/nowefio.png';
import osrodekEwaluacji from '../assets/partnerzy/osrodek-ewaluacji.png';
import stocznia from '../assets/partnerzy/stocznia.png';
import warszawa from '../assets/partnerzy/warszawa.png';
import wolnyJazdow from '../assets/partnerzy/wolny-jazdow.png';

export interface Logotyp {
  adres: string;
  plik: ImageMetadata;
  nazwa: Record<Jezyk, string>;
  /** Wysokość w pikselach: w stopce i w ruchomym pasku na stronie „O nas”. */
  wStopce: number;
  wPasku: number;
}

export const finansujacy: Logotyp[] = [
  {
    adres: 'https://niw.gov.pl/',
    plik: niw,
    nazwa: {
      pl: 'Narodowy Instytut Wolności, Centrum Rozwoju Społeczeństwa Obywatelskiego',
      en: 'National Freedom Institute, Centre for Civil Society Development',
      ua: 'Національний інститут свободи, Центр розвитку громадянського суспільства',
    },
    wStopce: 46,
    wPasku: 74,
  },
  {
    adres: 'https://www.gov.pl/web/pozytek',
    plik: komitetPozytku,
    nazwa: {
      pl: 'Komitet do spraw Pożytku Publicznego',
      en: 'Committee for Public Benefit',
      ua: 'Комітет у справах суспільної користі',
    },
    wStopce: 38,
    wPasku: 58,
  },
  {
    adres: 'https://niw.gov.pl/',
    plik: nowefio,
    nazwa: {
      pl: 'Program NOWEFIO',
      en: 'NOWEFIO Programme',
      ua: 'Програма NOWEFIO',
    },
    wStopce: 38,
    wPasku: 58,
  },
  {
    adres: 'https://um.warszawa.pl/',
    plik: warszawa,
    nazwa: {
      pl: 'Miasto stołeczne Warszawa',
      en: 'The Capital City of Warsaw',
      ua: 'Столичне місто Варшава',
    },
    wStopce: 44,
    wPasku: 74,
  },
  {
    adres: 'https://www.rozwojspoleczny.gov.pl/',
    plik: fers,
    nazwa: {
      pl: 'Fundusze Europejskie dla Rozwoju Społecznego, Rzeczpospolita Polska, dofinansowane przez Unię Europejską',
      en: 'European Funds for Social Development, Republic of Poland, co-funded by the European Union',
      ua: 'Європейські фонди для соціального розвитку, Республіка Польща, співфінансовано Європейським Союзом',
    },
    wStopce: 34,
    wPasku: 56,
  },
];

export const partnerzy: Logotyp[] = [
  {
    adres: 'https://wolnyjazdow.pl/',
    plik: wolnyJazdow,
    nazwa: {
      pl: 'Wolny Jazdów',
      en: 'Wolny Jazdów',
      ua: 'Wolny Jazdów',
    },
    wStopce: 40,
    wPasku: 70,
  },
  {
    adres: 'https://stocznia.org.pl/',
    plik: stocznia,
    nazwa: {
      pl: 'Fundacja Stocznia',
      en: 'Stocznia Foundation',
      ua: 'Фундація Stocznia',
    },
    wStopce: 46,
    wPasku: 84,
  },
  {
    adres: 'https://boris.org.pl/',
    plik: boris,
    nazwa: {
      pl: 'Stowarzyszenie BORIS',
      en: 'BORIS Association',
      ua: 'Об’єднання BORIS',
    },
    wStopce: 46,
    wPasku: 90,
  },
  {
    adres: 'https://frsi.org.pl/',
    plik: frsi,
    nazwa: {
      pl: 'Fundacja Rozwoju Społeczeństwa Informacyjnego',
      en: 'Information Society Development Foundation (FRSI)',
      ua: 'Фундація розвитку інформаційного суспільства (FRSI)',
    },
    wStopce: 28,
    wPasku: 46,
  },
  {
    adres: 'https://www.kik.waw.pl/',
    plik: kik,
    nazwa: {
      pl: 'Klub Inteligencji Katolickiej w Warszawie',
      en: 'Club of Catholic Intelligentsia (KIK) in Warsaw',
      ua: 'Клуб католицької інтелігенції (KIK) у Варшаві',
    },
    wStopce: 44,
    wPasku: 74,
  },
  {
    adres: 'https://ewaluacja.eu/',
    plik: osrodekEwaluacji,
    nazwa: {
      pl: 'Ośrodek Ewaluacji',
      en: 'Ośrodek Ewaluacji',
      ua: 'Ośrodek Ewaluacji',
    },
    wStopce: 34,
    wPasku: 58,
  },
  {
    adres: 'https://inkubatorpomyslow.org.pl/',
    plik: inkubatorPomyslow,
    nazwa: {
      pl: 'Inkubator pomysłów',
      en: 'Inkubator pomysłów (Ideas Incubator)',
      ua: 'Inkubator pomysłów (Інкубатор ідей)',
    },
    wStopce: 32,
    wPasku: 56,
  },
];
