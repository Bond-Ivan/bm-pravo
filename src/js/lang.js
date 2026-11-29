import { ru } from '../../translations/ru.js';
import { en } from '../../translations/en.js';
import { cn } from '../../translations/cn.js';

const translations = { ru, en, cn };
let activeLanguage = 'ru';

function updateFooterYear() {
    const footer = document.getElementById('footerTitle');
    if (footer) footer.textContent = translations[activeLanguage].footerTitle.replace('{year}', String(new Date().getFullYear()));
}

export function switchLanguage(language) {
    activeLanguage = language;
    const elements = document.querySelectorAll("[id]");
    elements.forEach((el) => {
        const key = el.id;
        if (key !== 'footerTitle' && translations[language][key]) {
            el.textContent = translations[language][key];
        }
    });

    updateFooterYear();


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
    // Keep an open page current when the year changes at midnight.
    setInterval(updateFooterYear, 60_000);
});
