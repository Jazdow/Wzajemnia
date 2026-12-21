/**
 * „Zostaw kontakt” przy grupie ustawia tę grupę w formularzu, także po przejściu
 * ze strony głównej. Wybór idzie przez sessionStorage, a nie adres, żeby nazwa
 * grupy nie zostawała w historii przeglądarki.
 */
const KLUCZ = 'wybrana-grupa';
const lista = document.querySelector<HTMLSelectElement>('[data-lista-grup]');

document.querySelectorAll<HTMLElement>('[data-wybierz-grupe]').forEach((link) =>
  link.addEventListener('click', () => {
    if (lista) lista.value = link.dataset.wybierzGrupe!;
    else sessionStorage.setItem(KLUCZ, link.dataset.wybierzGrupe!);
  }),
);

const zapamietana = lista && sessionStorage.getItem(KLUCZ);
if (lista && zapamietana) {
  lista.value = zapamietana;
  sessionStorage.removeItem(KLUCZ);
}
