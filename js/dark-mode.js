const knop = document.querySelector('#dark-mode-knop');
const html = document.documentElement;
const bewaard = localStorage.getItem('modus');

if (bewaard === 'donker' || (bewaard === null && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
}

function zetKnopTekst() {
    if (html.classList.contains('dark')) {
        knop.textContent = 'Lichte modus';
    } else {
        knop.textContent = 'Donkere modus';
    }
}

zetKnopTekst();

knop.addEventListener('click', () => {
    html.classList.toggle('dark');

    if (html.classList.contains('dark')) {
        localStorage.setItem('modus', 'donker');
    } else {
        localStorage.setItem('modus', 'licht');
    }

    zetKnopTekst();
});