// DARK / LIGHT MODE TOGGLE
// The starting theme is already set by the small script in <head>.
// This file only handles clicking the button.

const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement; // the <html> element

themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';

    // Changing this attribute makes the [data-theme="dark"] CSS rules turn on/off
    root.setAttribute('data-theme', next);

    // Remember the choice for the next visit
    try {
        localStorage.setItem('theme', next);
    } catch (e) {
        // localStorage can be blocked (e.g. private browsing) — the toggle still works, it just won't be remembered
    }
});
