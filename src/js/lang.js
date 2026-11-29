import { ru } from '../../translations/ru.js';
import { en } from '../../translations/en.js';
import { cn } from '../../translations/cn.js';

export function switchLanguage(language) {
    const elements = document.querySelectorAll("[id]");
    elements.forEach((el) => {
        const key = el.id;
        if ({
            ru,
            en,
            cn,
        }[language][key]) {
            el.textContent = {
                ru,
                en,
                cn,
            }[language][key];
        }
    });


    const languageButton = document.getElementById("language-button");
    languageButton.textContent = language.toUpperCase();
    document.documentElement.lang = language === 'cn' ? 'zh' : language;
}

const dropdownContent = document.getElementById("language-dropdown");
const languageButton = document.getElementById("language-button");

function setDropdownOpen(isOpen) {
    dropdownContent.classList.toggle("show", isOpen);
    languageButton.setAttribute('aria-expanded', String(isOpen));
}

document.querySelectorAll("#language-dropdown a").forEach(item => {
    item.addEventListener("click", (event) => {
        event.preventDefault();
        const language = event.target.getAttribute("data-value");
        switchLanguage(language);

        setDropdownOpen(false);
    });
});

languageButton.addEventListener("click", () => {
    setDropdownOpen(!dropdownContent.classList.contains('show'));
});

document.addEventListener("click", (event) => {
    if (!languageButton.contains(event.target) && !dropdownContent.contains(event.target)) {
        setDropdownOpen(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dropdownContent.classList.contains('show')) {
        setDropdownOpen(false);
        languageButton.focus();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const defaultLanguage = 'ru';
    switchLanguage(defaultLanguage);
});
