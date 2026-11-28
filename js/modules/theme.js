// Toggle dark mode (disimpan di localStorage).

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    const themeIcon = themeToggle.querySelector('i');

    let saved = null;
    try {
        saved = localStorage.getItem('dark-mode');
    } catch (e) {
        saved = null;
    }

    // Pilihan tersimpan diutamakan; jika belum ada, ikuti preferensi sistem.
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const startDark = saved === 'enabled' || (saved === null && prefersDark);

    function applyTheme(isDark) {
        document.body.classList.toggle('dark-mode', isDark);
        if (isDark) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
        themeToggle.setAttribute('aria-pressed', String(isDark));
        themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }

    applyTheme(startDark);

    themeToggle.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark-mode');
        applyTheme(isDark);
        try {
            localStorage.setItem('dark-mode', isDark ? 'enabled' : 'disabled');
        } catch (e) {
            /* penyimpanan tidak tersedia, abaikan */
        }
    });
}
