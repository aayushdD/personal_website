// Keep links visible when scripting is unavailable.
const links = document.querySelector('.nav-links');
const menu = document.createElement('button');
menu.type = 'button';
menu.className = 'mobile-menu-toggle';
links.id = 'portfolio-links';
menu.setAttribute('aria-controls', links.id);
function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
}
showMenu(false);
links.before(menu);
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        showMenu(false);
        menu.focus();
    }
});
