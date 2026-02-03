import { t } from '../utils/i18n.js';

/**
 * Simulación de base de datos técnica (WS/API)
 */
const fetchSystemsFromWS = (lang) => {
    const data = [
        { id: 'SYS-01', icon: 'fa-microchip', img: 'assets/img/system1.png', es: { title: "Fachadas Cinéticas", desc: "Paneles de aluminio perforado con servomotores industriales para control térmico dinámico." }, en: { title: "Kinetic Facades", desc: "Perforated aluminum panels with industrial servomotors for dynamic thermal control." } },
        { id: 'SYS-02', icon: 'fa-shield-halved', img: 'assets/img/system2.png', es: { title: "Accesos Blindados", desc: "Puertas Pivotantes con alma de acero al manganeso y cerraduras electromecánicas invisibles." }, en: { title: "Armored Access", desc: "Pivoting doors with manganese steel core and invisible electromechanical locks." } },
        { id: 'SYS-03', icon: 'fa-compass-drafting', img: 'assets/img/system3.png', es: { title: "Estructuras Vistas", desc: "Nodos de conexión IPR con soldadura de cordón continuo y acabados epóxicos." }, en: { title: "Exposed Structures", desc: "IPR connection nodes with continuous bead welding and epoxy finishes." } },
        { id: 'SYS-04', icon: 'fa-stairs', img: 'assets/img/system4.png', es: { title: "Escaleras Suspendidas", desc: "Peldaños de placa de 1/2 pulgada con anclaje químico Hilti a muro de carga." }, en: { title: "Floating Stairs", desc: "1/2 inch plate steps with Hilti chemical anchoring to load-bearing walls." } },
        { id: 'SYS-05', icon: 'fa-border-all', img: 'assets/img/system5.png', es: { title: "Cancelería de Acero", desc: "Perfiles esbeltos de acero inoxidable con rotura de puente térmico y cristal insulado." }, en: { title: "Steel Window Systems", desc: "Slender stainless steel profiles with thermal bridge break and insulated glass." } },
        { id: 'SYS-06', icon: 'fa-window-maximize', img: 'assets/img/system6.png', es: { title: "Cubiertas Retráctiles", desc: "Sistemas de techumbre motorizada con sensores de lluvia y estructura de aluminio extruido." }, en: { title: "Retractable Roofs", desc: "Motorized roofing systems with rain sensors and extruded aluminum structure." } },
        { id: 'SYS-07', icon: 'fa-bars-staggered', img: 'assets/img/system7.png', es: { title: "Rejas Paramétricas", desc: "Diseño generado por algoritmos y ejecutado en corte láser de alta definición sobre acero corten." }, en: { title: "Parametric Gates", desc: "Algorithm-generated design executed in high-definition laser cutting on Corten steel." }, img: 'https://images.unsplash.com/photo-1507300547287-0759b81d7630?q=80&w=1200' },
        { id: 'SYS-08', icon: 'fa-pallet', img: 'assets/img/system8.png', es: { title: "Mobiliario Industrial", desc: "Piezas de autor combinando acero al carbón y maderas tratadas para exteriores premium." }, en: { title: "Industrial Furniture", desc: "Designer pieces combining carbon steel and treated woods for premium exteriors." } },
        { id: 'SYS-09', icon: 'fa-fire-extinguisher', img: 'assets/img/system9.png', es: { title: "Sistemas Cortafuego", desc: "Puertas y mamparas certificadas RF-90 para protección pasiva contra incendios." }, en: { title: "Fireproof Systems", desc: "RF-90 certified doors and partitions for passive fire protection." } }
    ];

    return data.map(item => ({
        ...item,
        title: item[lang].title,
        desc: item[lang].desc
    }));
};

export function Systems() {
    const lang = localStorage.getItem('lang') || 'es';
    const systems = fetchSystemsFromWS(lang);

    return `
    <section id="systems" class="py-32 bg-steel-light dark:bg-steel-dark transition-colors duration-700">
        <div class="max-w-[100rem] mx-auto px-6">
            
            <div class="flex flex-col mb-24 reveal-box">
                <div class="flex items-center gap-4 mb-4 text-steel-muted">
                    <div class="h-[1px] w-12 bg-orange-600"></div> <span class="font-title text-[9px] tracking-architect uppercase">${t('systems.subtitle')}</span>
                </div>
                <h2 class="font-title text-4xl md:text-7xl uppercase tracking-tighter text-steel-dark dark:text-white">
                    ${t('systems.title')}<span class="text-orange-600">.sys</span> </h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-steel-dark/10 dark:bg-white/10 border border-steel-dark/10 dark:border-white/10">
                ${systems.map((sys, index) => `
                    <div class="system-card group relative bg-steel-light dark:bg-steel-dark p-10 h-[450px] overflow-hidden flex flex-col justify-between transition-all duration-700 reveal-box cursor-pointer" 
                         data-id="${sys.id}"
                         style="transition-delay: ${index * 100}ms">
                        
                        <div class="absolute -right-4 -top-4 font-title text-9xl opacity-[0.03] group-hover:opacity-[0.1] group-hover:text-orange-600 transition-all duration-700 pointer-events-none text-steel-dark dark:text-white">
                            ${index + 1}
                        </div>

                        <div class="relative z-10 flex justify-between items-start pointer-events-none">
                            <div class="p-3 border border-steel-dark/10 dark:border-white/10 group-hover:border-orange-600 transition-colors">
                                <i class="fa-solid ${sys.icon} text-xl text-steel-muted group-hover:text-orange-600 transition-colors"></i>
                            </div>
                            <span class="font-sans text-[10px] tracking-[0.3em] opacity-40 uppercase text-steel-dark dark:text-white italic"># ${sys.id}</span>
                        </div>

                        <div class="relative z-10 translate-y-24 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] pointer-events-none">
                            <h3 class="font-title text-2xl mb-4 uppercase tracking-widest text-steel-dark dark:text-white leading-tight">
                                ${sys.title}
                            </h3>
                            
                            <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                                <p class="font-sans text-sm text-steel-accent dark:text-gray-400 mb-8 line-clamp-3 leading-relaxed border-l-2 border-orange-600/30 pl-4">
                                    ${sys.desc}
                                </p>
                                <div class="relative overflow-hidden inline-block px-6 py-3 border border-steel-dark dark:border-white text-[10px] font-bold uppercase tracking-widest text-steel-dark dark:text-white transition-all">
                                    <span class="relative z-10 group-hover:text-white transition-colors">Technical Specs +</span>
                                    <div class="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                </div>
                            </div>
                        </div>

                        <div class="absolute inset-0 bg-orange-600 opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none"></div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div id="spec-modal" class="fixed inset-0 z-[200] bg-white/95 dark:bg-steel-dark/95 backdrop-blur-xl flex items-center justify-center opacity-0 pointer-events-none transition-all duration-500">
            <button id="close-modal" class="absolute top-8 right-8 text-steel-dark/50 dark:text-white/50 hover:text-orange-600 text-4xl hover:rotate-90 transition-all p-4">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <div id="modal-content" class="max-w-6xl w-full p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"></div>
        </div>
    </section>
    `;
}

export function initSystems() {
    const systems = fetchSystemsFromWS(localStorage.getItem('lang') || 'es');
    const modal = document.getElementById('spec-modal');
    const modalContent = document.getElementById('modal-content');
    const closeBtn = document.getElementById('close-modal');

    // Observer para animaciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-box').forEach(el => observer.observe(el));

    // Nueva Lógica: Clic en toda la tarjeta
    document.querySelectorAll('.system-card').forEach(card => {
        card.addEventListener('click', () => {
            const sysId = card.getAttribute('data-id');
            const data = systems.find(s => s.id === sysId);

            if (data) {
                // Generar contenido del modal (misma lógica que tenías)
                modalContent.innerHTML = `
                    <div class="animate-hero-content-in">
                        <div class="flex items-center gap-4 mb-6">
                            <span class="font-title text-orange-600 text-[10px] tracking-architect uppercase">
                                ${data.id} // SPECIFICATION
                            </span>
                        </div>
                        <h2 class="font-title text-4xl md:text-6xl text-steel-dark dark:text-white uppercase mb-8 leading-none">
                            ${data.title}<span class="text-orange-600">.</span>
                        </h2>
                        <div class="w-24 h-[1px] bg-orange-600 mb-10"></div>
                        <p class="font-sans text-steel-muted dark:text-gray-400 leading-relaxed mb-12 text-lg md:text-xl font-light italic border-l-4 border-orange-600/20 pl-6">
                            "${data.desc}"
                        </p>
                        <div class="grid grid-cols-2 gap-8 border-t border-steel-dark/10 dark:border-white/10 pt-10">
                            <div>
                                <p class="text-[9px] uppercase tracking-widest text-orange-600 mb-2">Technical Grade</p>
                                <p class="text-steel-dark dark:text-white font-title text-xs uppercase">ASTM A36 / SS304</p>
                            </div>
                            <div>
                                <p class="text-[9px] uppercase tracking-widest text-orange-600 mb-2">Assembly System</p>
                                <p class="text-steel-dark dark:text-white font-title text-xs uppercase">TIG / MIG Continuous</p>
                            </div>
                        </div>
                    </div>
                    <div class="relative group overflow-hidden aspect-square lg:aspect-video rounded-sm border border-steel-dark/10 dark:border-white/5">
                        <img src="${data.img}" alt="${data.title}" 
                            class="w-full h-full object-cover grayscale opacity-80 dark:opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100">
                    </div>
                `;
                modal.classList.remove('opacity-0', 'pointer-events-none');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    const closeModal = () => {
        modal.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = '';
    };

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });
}