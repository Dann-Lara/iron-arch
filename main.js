import { Navbar, initNavbar } from './components/navbar.js';
import { SparkAnimation, initSparkAnimation } from './components/sparkAnimation.js';
import { Hero, initHero } from './components/hero.js';
import { Systems, initSystems } from './components/systems.js';
import { Works, initWorks } from './components/works.js';
import { Forge, initForge } from './components/forge.js';
import { Contact, initContact } from './components/contact.js';
import { Footer } from './components/footer.js';
import { initI18n } from './utils/i18n.js';

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

async function render() {
    const app = document.getElementById('app');
    const savedLang = localStorage.getItem('lang') || 'es';
    
    await initI18n(savedLang);

    app.innerHTML = `
        ${Navbar()}
        ${SparkAnimation()}
        <main>
            ${Hero()}
            ${Systems()}
            ${Works()}
            ${Forge()}
            ${Contact()}
        </main>
        ${Footer()}
    `;

    initNavbar(render);
    initHero(render);
    initSparkAnimation(render);
    initSystems(render);
    initWorks(render);
    initForge(render);
    initContact(render);
    
    window.dispatchEvent(new Event('scroll'));
}

if (localStorage.getItem('theme') === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark');
}

render();

window.addEventListener('load', () => window.scrollTo(0, 0));