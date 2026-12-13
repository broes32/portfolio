const dias = document.querySelectorAll('.dia');
let huidige = 0;

function toonDia(nummer) {
    dias[huidige].classList.add('hidden');
    huidige = (nummer + dias.length) % dias.length;
    dias[huidige].classList.remove('hidden');
}

document.querySelector('#vorige').addEventListener('click', () => {
    toonDia(huidige - 1);
});

document.querySelector('#volgende').addEventListener('click', () => {
    toonDia(huidige + 1);
});