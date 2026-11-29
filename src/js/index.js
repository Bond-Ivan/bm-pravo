"use strict";

import './lang.js';
import './swiper.js';
import './form.js';
import './links.js';

const burgerButton = document.getElementById('burger-button');
const menu = document.getElementById('menu');

function setMenuOpen(isOpen) {
    burgerButton.classList.toggle('active', isOpen);
    burgerButton.setAttribute('aria-expanded', String(isOpen));
    burgerButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    menu.classList.toggle('active', isOpen);
    menu.setAttribute('aria-hidden', String(!isOpen));
    menu.inert = !isOpen;
    document.body.classList.toggle('no-scroll', isOpen);
}

burgerButton.addEventListener('click', () => {
    setMenuOpen(!menu.classList.contains('active'));
});

menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !burgerButton.contains(event.target)) {
        setMenuOpen(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
        setMenuOpen(false);
        burgerButton.focus();
    }
});
