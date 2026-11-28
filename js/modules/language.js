// Ganti bahasa EN / ID. Mendeklarasikan global currentLang yang dibaca modul lain.
// Bergantung pada global: translations (data/translations.js).

let currentLang = localStorage.getItem('website_lang') || 'en';

function initLanguage() {
    const langSwitchBtn = document.getElementById('lang-switch');

    function applyLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                element.setAttribute('placeholder', translations[lang][key]);
            }
        });

        if (langSwitchBtn) {
            if (lang === 'id') {
                langSwitchBtn.classList.add('active-id');
            } else {
                langSwitchBtn.classList.remove('active-id');
            }
        }
    }

    if (langSwitchBtn) {
        applyLanguage(currentLang);

        langSwitchBtn.addEventListener('click', () => {
            currentLang = (currentLang === 'en') ? 'id' : 'en';
            localStorage.setItem('website_lang', currentLang);
            applyLanguage(currentLang);
        });
    }
}
