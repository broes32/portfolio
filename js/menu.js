const submenuKnop = document.querySelector('#submenu-knop');
const submenu = document.querySelector('#submenu-portfolio');

submenuKnop.addEventListener('click', () => {
    submenu.classList.toggle('hidden');
    const open = !submenu.classList.contains('hidden');
    submenuKnop.setAttribute('aria-expanded', open);
});