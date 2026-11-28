// Entry point: menjalankan semua modul setelah DOM siap.
// Urutan dimuat di index.html: data -> modul -> main.js

document.addEventListener("DOMContentLoaded", () => {
    initScrollReset();
    initTyping();
    initLoader();
    initNavbar();
    initContactForm();
    initZora();
    initPortfolioFilter();
    initProjectModal();
    initCertificates();
    initLanguage();
    initTheme();
});
