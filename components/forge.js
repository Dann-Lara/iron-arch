import { t } from '../utils/i18n.js';

export function Forge() {
    return `
    <section id="forge" class="py-32 bg-white dark:bg-steel-dark text-steel-dark dark:text-white overflow-hidden transition-colors duration-700">
        <div class="max-w-[100rem] mx-auto px-6">
            
            <div class="mb-24 reveal-box">
                <span class="font-title text-[10px] tracking-architect text-steel-muted uppercase block mb-4">
                    ${t('forge.subtitle')}
                </span>
                <h2 class="font-title text-4xl md:text-7xl uppercase tracking-tighter leading-none italic text-steel-dark dark:text-white">
                    ${t('forge.title')}<span class="text-orange-600">.</span>
                </h2>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-1 bg-steel-dark/5 dark:bg-white/5 border border-steel-dark/5 dark:border-white/5">
                ${[1, 2, 3].map(step => `
                    <div class="group relative bg-white dark:bg-steel-accent/10 p-12 hover:bg-orange-50/50 dark:hover:bg-orange-600/5 transition-all duration-700 reveal-box">
                        <span class="font-title text-6xl opacity-[0.05] dark:opacity-10 absolute top-10 right-10 group-hover:opacity-20 dark:group-hover:opacity-30 transition-opacity text-steel-dark dark:text-white">
                            0${step}
                        </span>
                        
                        <div class="relative z-10">
                            <h3 class="font-title text-2xl uppercase mb-6 group-hover:text-orange-600 transition-colors text-steel-dark dark:text-white">
                                ${t(`forge.step${step}_title`)}
                            </h3>
                            <p class="font-sans text-steel-muted group-hover:text-steel-dark dark:group-hover:text-gray-200 transition-colors leading-relaxed mb-12">
                                ${t(`forge.step${step}_desc`)}
                            </p>
                            
                            <div class="w-full h-[1px] bg-steel-dark/10 dark:bg-white/10 relative overflow-hidden">
                                <div class="absolute inset-0 bg-orange-600 -translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                            </div>
                        </div>

                        <div class="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000 pointer-events-none">
                            <img src="assets/img/forja.jpg" class="w-full h-full object-cover grayscale">
                        </div>
                    </div>
                `).join('')}
            </div>

            <div class="mt-32 border-t border-steel-dark/10 dark:border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 reveal-box">
                <div class="flex items-center gap-6">
                    <div class="w-16 h-16 rounded-full border border-orange-600/30 flex items-center justify-center animate-pulse">
                        <i class="fa-solid fa-shield-halved text-orange-600"></i>
                    </div>
                    <p class="font-title text-[10px] tracking-widest uppercase opacity-60 text-steel-dark dark:text-white">
                        Certified Quality<br>ISO 9001 / AWS D1.1
                    </p>
                </div>
                <div class="text-right">
                    <p class="font-sans text-4xl font-light italic opacity-20 dark:opacity-20 hover:opacity-100 transition-opacity cursor-default text-steel-dark dark:text-white">
                        ${t('forge.quote')}
                    </p>
                </div>
            </div>
        </div>
    </section>
    `;
}

export function initForge() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('#forge .reveal-box').forEach(el => observer.observe(el));
}