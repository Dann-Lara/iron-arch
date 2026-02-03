import { t } from '../utils/i18n.js';

export function Footer() {
    return `
    <footer class="relative py-24 px-6 border-t border-steel-dark/10 dark:border-white/5 bg-white dark:bg-steel-dark transition-colors duration-700 overflow-hidden">
        <div class="absolute -bottom-10 -left-10 text-[15rem] font-title font-black opacity-[0.03] dark:opacity-[0.02] pointer-events-none select-none text-steel-dark dark:text-white">
            I+A
        </div>

        <div class="max-w-[100rem] mx-auto relative z-10">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-16 mb-32">
                
                <div class="col-span-1 md:col-span-1">
                    <h3 class="text-2xl font-title tracking-tighter uppercase mb-8 text-steel-dark dark:text-white">
                        IRON <span class="text-orange-600">&</span> ARCH<span class="text-orange-600">.</span>
                    </h3>
                    <p class="text-sm font-sans font-light text-steel-muted dark:text-gray-400 leading-relaxed italic">
                        ${t('footer.description')}
                    </p>
                </div>

                <div class="space-y-4">
                    <p class="text-[10px] uppercase tracking-[0.4em] font-bold text-orange-600 mb-8 opacity-80">${t('footer.explore')}</p>
                    <ul class="space-y-4 text-[11px] uppercase tracking-[0.2em] font-medium text-steel-dark dark:text-white">
                        <li>
                            <a href="#works" class="hover:text-orange-600 transition-all duration-300 flex items-center gap-2 group transform hover:translate-x-2">
                                <span class="w-0 group-hover:w-4 h-[1px] bg-orange-600 transition-all"></span>
                                ${t('works.title') || 'Obras'}
                            </a>
                        </li>
                        <li>
                            <a href="#systems" class="hover:text-orange-600 transition-all duration-300 flex items-center gap-2 group transform hover:translate-x-2">
                                <span class="w-0 group-hover:w-4 h-[1px] bg-orange-600 transition-all"></span>
                                ${t('systems.title') || 'Sistemas'}
                            </a>
                        </li>
                        <li>
                            <a href="#forge" class="hover:text-orange-600 transition-all duration-300 flex items-center gap-2 group transform hover:translate-x-2">
                                <span class="w-0 group-hover:w-4 h-[1px] bg-orange-600 transition-all"></span>
                                ${t('forge.title') || 'La Forja'}
                            </a>
                        </li>
                        <li>
                            <a href="#contact" class="hover:text-orange-600 transition-all duration-300 flex items-center gap-2 group transform hover:translate-x-2">
                                <span class="w-0 group-hover:w-4 h-[1px] bg-orange-600 transition-all"></span>
                                ${t('navbar.contact') || 'Contacto'}
                            </a>
                        </li>
                    </ul>
                </div>

                <div class="space-y-4">
                    <p class="text-[10px] uppercase tracking-[0.4em] font-bold text-orange-600 mb-8 opacity-80">${t('navbar.contact')}</p>
                    <div class="flex flex-col gap-6">
                        <a href="mailto:projects@ironarch.com" class="text-sm font-sans font-light hover:text-orange-600 transition-colors text-steel-dark dark:text-white">projects@ironarch.com</a>
                        <div class="flex gap-6 mt-2 text-steel-dark dark:text-white">
                            <a href="#" class="opacity-50 hover:opacity-100 hover:text-orange-600 hover:scale-110 transition-all"><i class="fa-brands fa-instagram text-xl"></i></a>
                            <a href="#" class="opacity-50 hover:opacity-100 hover:text-orange-600 hover:scale-110 transition-all"><i class="fa-brands fa-linkedin-in text-xl"></i></a>
                            <a href="#" class="opacity-50 hover:opacity-100 hover:text-orange-600 hover:scale-110 transition-all"><i class="fa-brands fa-whatsapp text-xl"></i></a>
                        </div>
                    </div>
                </div>

                <div class="space-y-4">
                    <p class="text-[10px] uppercase tracking-[0.4em] font-bold text-orange-600 mb-8 opacity-80">Location</p>
                    <div class="flex items-start gap-4 text-steel-dark dark:text-white">
                        <i class="fa-solid fa-industry mt-1 text-sm text-orange-600"></i>
                        <div class="text-sm font-sans font-light leading-relaxed opacity-60">
                            <p>0101 Industrial Blvd, Steel City</p>
                            <p>Metal District, HQ</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="pt-12 border-t border-steel-dark/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                <div class="text-[9px] text-steel-muted uppercase tracking-[0.3em]">
                    &copy; ${new Date().getFullYear()} IRON & ARCHITECTURE. ${t('footer.rights')}
                </div>

                <div class="flex items-center gap-8">
                    <div class="flex gap-4 opacity-20 text-xs grayscale text-steel-dark dark:text-white">
                        <i class="fa-solid fa-screwdriver-wrench"></i>
                        <i class="fa-solid fa-compass-drafting"></i>
                        <i class="fa-solid fa-fire-burner"></i>
                    </div>
                    <div class="h-4 w-[1px] bg-steel-dark/10 dark:bg-white/10"></div>
                    <div class="text-[9px] tracking-[0.4em] uppercase opacity-40 text-steel-dark dark:text-white">
                        ENGINEERED BY <a href="#" class="font-bold hover:text-orange-600 transition-colors">DANN LARA</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    `;
}