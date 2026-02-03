import { t } from '../utils/i18n.js';

export function Navbar() {
    const currentLang = localStorage.getItem('lang') || 'es';
    
    return `
    <nav class="fixed w-full z-[100] px-6 md:px-12 py-4 border-b border-steel-accent/10 dark:border-steel-muted/10 backdrop-blur-md bg-white/90 dark:bg-steel-dark/90 transition-all duration-500">
        <div class="max-w-[100rem] mx-auto flex justify-between items-center">
            
            <div class="font-title text-xl md:text-2xl tracking-tighter uppercase text-steel-dark dark:text-white relative z-[120]">
                IRON <span class="text-orange-600">&</span> ARCH<span class="text-orange-600">.</span>
            </div>
            
            <div class="flex gap-4 md:gap-10 items-center relative z-[120]">
                <ul class="hidden lg:flex gap-8 text-[10px] uppercase tracking-[0.4em] font-bold text-steel-dark/70 dark:text-white/70">
                    <li><a href="#works" class="hover:text-orange-600 transition-all border-b border-transparent hover:border-orange-600 pb-1">${t('works.title')}</a></li>
                    <li><a href="#systems" class="hover:text-orange-600 transition-all border-b border-transparent hover:border-orange-600 pb-1">${t('systems.title')}</a></li>
                    <li><a href="#forge" class="hover:text-orange-600 transition-all border-b border-transparent hover:border-orange-600 pb-1">${t('forge.title')}</a></li>
                    <li><a href="#contact" class="hover:text-orange-600 transition-all border-b border-transparent hover:border-orange-600 pb-1">${t('navbar.contact')}</a></li>
                </ul>
                
                <div class="flex items-center gap-4 border-l border-steel-dark/10 dark:border-white/10 pl-4 md:pl-10">
                    <button id="theme-toggle" class="text-steel-dark dark:text-white p-2 hover:bg-steel-dark/5 dark:hover:bg-white/5 transition-colors">
                        <i class="fa-solid fa-bolt-lightning dark:hidden text-base"></i>
                        <i class="fa-solid fa-fire-burner hidden dark:block text-orange-500 text-base animate-pulse"></i>
                    </button>
                    
                    <div class="flex gap-3 text-[9px] font-bold tracking-widest text-steel-dark dark:text-white italic">
                        <button class="lang-btn ${currentLang === 'es' ? 'text-orange-600 underline underline-offset-4' : 'opacity-30'}" data-lang="es">ES</button>
                        <button class="lang-btn ${currentLang === 'en' ? 'text-orange-600 underline underline-offset-4' : 'opacity-30'}" data-lang="en">EN</button>
                    </div>

                    <button id="menu-open" class="lg:hidden text-steel-dark dark:text-white ml-2">
                        <i class="fa-solid fa-ellipsis-vertical text-xl hover:text-orange-600 transition-colors"></i>
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <div id="mobile-menu" class="not-ready fixed inset-0 bg-white dark:bg-steel-dark translate-y-full z-[150] flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)]">
        <div class="flex justify-between items-center p-8 border-b border-steel-dark/5 dark:border-white/5">
             <div class="font-title text-sm tracking-widest uppercase text-steel-dark dark:text-white">Menu<span class="text-orange-600">.sys</span></div>
             <button id="menu-close" class="text-steel-dark dark:text-white p-2 hover:rotate-90 hover:text-orange-600 transition-all">
                <i class="fa-solid fa-xmark text-2xl"></i>
            </button>
        </div>
        
        <div class="flex-1 flex flex-col justify-center px-12">
            <ul class="flex flex-col gap-4">
                ${['works', 'systems', 'forge', 'contact'].map((item, idx) => `
                    <li>
                        <a href="#${item}" class="mobile-link group flex items-end gap-4 text-5xl md:text-8xl font-title uppercase tracking-tighter text-steel-dark dark:text-white">
                            <span class="text-xs font-sans tracking-[0.5em] text-orange-600 opacity-20 group-hover:opacity-100 transition-opacity mb-4">0${idx + 1}</span>
                            <span class="group-hover:italic group-hover:text-orange-600 transition-all">${t(item === 'contact' ? 'navbar.contact' : item + '.title')}</span>
                        </a>
                    </li>
                `).join('')}
            </ul>
        </div>

        <div class="p-12 border-t border-steel-dark/5 dark:border-white/5 flex justify-between items-end">
            <div class="text-[10px] uppercase tracking-architect opacity-40 text-steel-dark dark:text-white">
                Architectural <span class="text-orange-600">Forge</span> <br> Engineering Studio
            </div>
            <div class="text-[10px] font-bold uppercase text-orange-600 tracking-widest">
                2026 ©
            </div>
        </div>
    </div>
    `;
}

export function initNavbar(reRenderCallback) {
    const themeBtn = document.getElementById('theme-toggle');
    const langBtns = document.querySelectorAll('.lang-btn');
    const menuOpen = document.getElementById('menu-open');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    setTimeout(() => {
        mobileMenu?.classList.remove('not-ready');
    }, 100);

    const toggleMenu = (open) => {
        // Cambiamos de translate-x a translate-y para un efecto más de "cortina industrial"
        mobileMenu.classList.toggle('translate-y-full', !open);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    menuOpen?.addEventListener('click', () => toggleMenu(true));
    menuClose?.addEventListener('click', () => toggleMenu(false));
    mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

    langBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const newLang = btn.getAttribute('data-lang');
            localStorage.setItem('lang', newLang);
            if (reRenderCallback) await reRenderCallback();
        });
    });

    themeBtn?.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}