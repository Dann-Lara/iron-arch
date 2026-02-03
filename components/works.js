import { t } from '../utils/i18n.js';

// Datos con soporte para ES y EN
const worksData = [
    { 
        id: 'W-2401', cat: "Res", size: "tall", img: "assets/img/w1.jpg",
        es: { title: "Residencia MT", desc: "Integración de vigas IPR con acabados en madera de encino y cristal templado de 12mm." },
        en: { title: "MT Residence", desc: "Integration of IPR beams with oak wood finishes and 12mm tempered glass." }
    },
    { 
        id: 'W-2402', cat: "Ind", size: "wide", img: "assets/img/w2.jpg",
        es: { title: "Nave Nexus", desc: "Estructura de alma abierta para claros de 30 metros sin columnas intermedias." },
        en: { title: "Nexus Warehouse", desc: "Open-web structure for 30-meter spans without intermediate columns." }
    },
    { 
        id: 'W-2403', cat: "Art", size: "small", img: "assets/img/w3.jpg",
        es: { title: "Escultura V", desc: "Acero corten con oxidación controlada y diseño paramétrico por corte láser." },
        en: { title: "V Sculpture", desc: "Corten steel with controlled oxidation and parametric laser-cut design." }
    },
    { 
        id: 'W-2404', cat: "Ind", size: "tall", img: "assets/img/w4.jpg",
        es: { title: "Torre Acero", desc: "Fachada estructural autoportante con conectores de alta resistencia." },
        en: { title: "Steel Tower", desc: "Self-supporting structural facade with high-resistance connectors." }
    },
    { 
        id: 'W-2405', cat: "Res", size: "small", img: "assets/img/w5.jpg",
        es: { title: "Loft Industrial", desc: "Escalera helicoidal suspendida con peldaños de placa de acero de 1/2\"." },
        en: { title: "Industrial Loft", desc: "Suspended helical staircase with 1/2\" steel plate treads." }
    },
    { 
        id: 'W-2406', cat: "Art", size: "wide", img: "assets/img/w6.jpg",
        es: { title: "Pabellón Metal", desc: "Malla metálica micro-perforada con sistema de iluminación LED integrado." },
        en: { title: "Metal Pavilion", desc: "Micro-perforated metal mesh with integrated LED lighting system." }
    }
];

export function Works() {
    // Se mantiene igual el retorno del HTML base
    return `
    <section id="works" class="py-32 bg-white dark:bg-steel-dark transition-colors duration-700 relative overflow-hidden">
        <div id="work-detail-panel" class="fixed top-0 left-0 w-full bg-white/95 dark:bg-steel-dark/95 backdrop-blur-xl text-steel-dark dark:text-white z-[200] h-0 overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)]">
            <div class="max-w-[100rem] mx-auto px-6 h-full flex items-center">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-12 w-full">
                    <div id="detail-text-content"></div>
                    <div id="detail-img-content" class="hidden md:block h-[400px]"></div>
                </div>
                <button id="close-detail" class="absolute top-10 right-10 text-steel-dark/50 dark:text-white/50 hover:text-orange-600 transition-colors text-3xl p-4">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </div>

        <div class="max-w-[100rem] mx-auto px-6">
            <div class="flex flex-col md:flex-row md:items-end justify-between mb-24 reveal-box">
                <div>
                    <div class="flex items-center gap-4 mb-4">
                        <div class="h-[1px] w-12 bg-orange-600"></div>
                        <span class="font-title text-[10px] tracking-architect text-steel-muted uppercase">${t('works.subtitle')}</span>
                    </div>
                    <h2 class="font-title text-4xl md:text-7xl uppercase tracking-tighter text-steel-dark dark:text-white leading-[0.8]">
                        ${t('works.title')}<span class="text-orange-600">.</span>
                    </h2>
                </div>
                
                <nav class="flex gap-8 mt-12 md:mt-0 font-sans text-[10px] uppercase tracking-widest">
                    <button data-filter="all" class="filter-btn text-steel-dark dark:text-white border-b border-orange-600 pb-1 transition-all">${t('works.categoriesAll')}</button>
                    <button data-filter="Res" class="filter-btn text-steel-muted hover:text-steel-dark dark:hover:text-white transition-colors pb-1 opacity-60 hover:opacity-100">${t('works.categoriesRes')}</button>
                    <button data-filter="Ind" class="filter-btn text-steel-muted hover:text-steel-dark dark:hover:text-white transition-colors pb-1 opacity-60 hover:opacity-100">${t('works.categoriesInd')}</button>
                </nav>
            </div>

            <div id="works-container" class="works-grid"></div>
        </div>
    </section>
    `;
}

export function initWorks() {
    const lang = localStorage.getItem('lang') || 'es';
    const container = document.getElementById('works-container');
    const detailPanel = document.getElementById('work-detail-panel');
    const detailText = document.getElementById('detail-text-content');
    const detailImg = document.getElementById('detail-img-content');
    const closeDetail = document.getElementById('close-detail');

    const renderWorks = (filter = 'all') => {
        const filtered = filter === 'all' ? worksData : worksData.filter(w => w.cat === filter);
        
        container.innerHTML = filtered.map((work, index) => {
            const content = work[lang];
            return `
            <div class="work-item ${work.size} group relative overflow-hidden bg-steel-muted/10 dark:bg-steel-muted/20 reveal-box active cursor-pointer" 
                 data-id="${work.id}"
                 style="transition-delay: ${index * 100}ms">
                <img src="${work.img}" class="work-img grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100 object-cover w-full h-full">
                
                <div class="absolute inset-0 bg-white/90 dark:bg-steel-dark/90 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm flex flex-col justify-end p-10 pointer-events-none">
                    <span class="text-[9px] text-steel-muted tracking-[0.3em] uppercase mb-2 block">${work.id} // ${t(`works.categories${work.cat}`)}</span>
                    <h3 class="text-3xl text-steel-dark dark:text-white font-title uppercase mb-6 leading-tight">${content.title}</h3>
                    <div class="w-12 h-[1px] bg-orange-600/50 mb-8"></div>
                    
                    <div class="flex items-center gap-4 text-steel-dark dark:text-white text-[9px] font-black uppercase tracking-widest group/btn">
                        <span class="border-b border-transparent group-hover/btn:border-orange-500">${t('works.view_project')}</span>
                        <i class="fa-solid fa-arrow-right-long -rotate-45 group-hover:rotate-0 transition-transform text-orange-600"></i>
                    </div>
                </div>
            </div>
        `}).join('');

        // Evento de clic en toda la tarjeta
        document.querySelectorAll('.work-item').forEach(item => {
            item.addEventListener('click', () => {
                const workId = item.getAttribute('data-id');
                const work = worksData.find(w => w.id === workId);
                if (work) showDetail(work);
            });
        });
    };

    // (La función showDetail y la lógica de filtros se mantienen igual)
    const showDetail = (work) => {
        const content = work[lang];
        detailText.innerHTML = `
            <span class="font-title text-[10px] text-orange-600 tracking-architect uppercase mb-4 block">${work.id}</span>
            <h2 class="font-title text-4xl md:text-7xl uppercase mb-8 text-steel-dark dark:text-white">${content.title}<span class="text-orange-600">.</span></h2>
            <p class="font-sans text-xl text-steel-muted dark:text-gray-400 leading-relaxed mb-10 italic">"${content.desc}"</p>
            <div class="flex gap-10">
                <div><p class="text-[9px] text-orange-600 uppercase tracking-widest mb-1">Type</p><p class="font-title text-xs uppercase text-steel-dark dark:text-white">${t(`works.categories${work.cat}`)}</p></div>
                <div><p class="text-[9px] text-orange-600 uppercase tracking-widest mb-1">Year</p><p class="font-title text-xs uppercase text-steel-dark dark:text-white">2024</p></div>
            </div>
        `;
    
        detailImg.innerHTML = `
            <div class="relative w-full h-full overflow-hidden group/detail">
                <img src="${work.img}" 
                     class="w-full h-full object-cover grayscale opacity-80 dark:opacity-40 
                            group-hover/detail:grayscale-0 group-hover/detail:opacity-100 
                            transition-all duration-1000 ease-out 
                            border border-steel-dark/10 dark:border-white/10 group-hover/detail:border-orange-600/50">
            </div>
        `;
        
        detailPanel.classList.replace('h-0', 'h-full');
        document.body.style.overflow = 'hidden';
    }

    closeDetail.addEventListener('click', () => {
        detailPanel.classList.replace('h-full', 'h-0');
        document.body.style.overflow = '';
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('border-b', 'border-orange-600', 'opacity-100');
                b.classList.add('text-steel-muted', 'opacity-60');
            });
            btn.classList.add('border-b', 'border-orange-600', 'opacity-100');
            btn.classList.remove('text-steel-muted', 'opacity-60');
            renderWorks(btn.dataset.filter);
        });
    });

    renderWorks();
}