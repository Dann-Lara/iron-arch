import { t } from '../utils/i18n.js';

export function Hero() {
    return `
    <section id="hero-section" class="relative h-screen flex items-center px-6 bg-white dark:bg-steel-dark overflow-hidden transition-colors duration-700">
        
        <div class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-80">
            <svg viewBox="0 0 1000 300" class="w-full h-auto max-w-[140rem] overflow-visible">
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"></feMergeNode>
                            <feMergeNode in="SourceGraphic"></feMergeNode>
                        </feMerge>
                    </filter>
                    <radialGradient id="arc-flare">
                        <stop offset="0%" stop-color="white" />
                        <stop offset="30%" stop-color="#fb923c" stop-opacity="0.8" />
                        <stop offset="100%" stop-color="#ea580c" stop-opacity="0" />
                    </radialGradient>
                </defs>

                <g fill="none" fill-rule="evenodd">
                    <path id="suzuka-path" 
                        d="M-50,150 L200,150 L250,100 L450,100 C550,100 550,250 650,250 L850,250 L900,200 L1100,200" 
                        stroke="currentColor" stroke-width="0.1" class="text-steel-muted/10"></path>
                    
                    <path id="weld-draw" d="" 
                        stroke="#ea580c" stroke-width="1.8" stroke-linecap="round" filter="url(#glow)"></path>

                    <circle id="flare" cx="0" cy="0" r="12" fill="url(#arc-flare)" style="mix-blend-mode: screen;"></circle>
                    <circle id="electrode" cx="0" cy="0" r="2.5" fill="white"></circle>
                    <g id="spark-group"></g>
                </g>
            </svg>
        </div>

       <div class="relative z-10 max-w-[100rem] mx-auto w-full h-full flex flex-col pt-[15vh] pb-[10vh]">
            
            <h1 class="font-title tracking-[0.2em] leading-none text-steel-dark dark:text-white uppercase"
                style="font-size: clamp(1.5rem, 4vw, 4.5rem);">
                ${t('hero.title')}<span class="text-orange-600">.</span>
            </h1>

            <div class="flex-grow"></div>

            <div class="animate-hero-content-in">
                <p class="font-sans text-lg md:text-xl max-w-sm md:max-w-xl mb-10 text-steel-muted dark:text-gray-400 font-light border-l-2 border-orange-600 pl-6">
                    ${t('hero.subtitle')}
                </p>
                <a href="#works" class="group relative overflow-hidden inline-block px-10 py-4 border border-steel-dark dark:border-white text-steel-dark dark:text-white uppercase text-[10px] tracking-[0.5em] font-bold">
                    <span class="relative z-10 group-hover:text-white transition-colors duration-300">${t('hero.cta')}</span>
                    <div class="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                </a>
            </div>
        </div>
    </section>
    `;
}

export function initHero() {
    const anime = window.anime;
    if (!anime) return;

    const weldPath = document.querySelector('#suzuka-path');
    const weldDraw = document.querySelector('#weld-draw');
    const electrode = document.querySelector('#electrode');
    const flare = document.querySelector('#flare');
    const sparkGroup = document.querySelector('#spark-group');
    
    weldDraw.setAttribute('d', weldPath.getAttribute('d'));
    const pathInfo = anime.path(weldPath);
    const totalLength = weldDraw.getTotalLength();

    weldDraw.style.strokeDasharray = totalLength;
    weldDraw.style.strokeDashoffset = totalLength;

    function createSpark(x, y) {
        const spark = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        // Ángulo de explosión (hacia arriba y atrás del movimiento)
        const angle = (Math.random() * Math.PI) + Math.PI; 
        const dist = 15 + Math.random() * 35;
        
        // Seteamos la posición inicial exacta donde está el electrodo
        spark.setAttribute("cx", x);
        spark.setAttribute("cy", y);
        spark.setAttribute("r", Math.random() * 1.8);
        spark.setAttribute("fill", "#fb923c");
        spark.style.opacity = "1";
        
        sparkGroup.appendChild(spark);

        // Animación de expansión desde ese punto (x, y)
        anime({
            targets: spark,
            translateX: Math.cos(angle) * dist,
            translateY: Math.sin(angle) * dist,
            opacity: [1, 0],
            scale: [1, 0.2],
            easing: 'easeOutQuad',
            duration: Math.random() * 400 + 400,
            complete: () => spark.remove()
        });
    }

    const tl = anime.timeline({
        duration: 10000,
        loop: true,
        easing: 'linear'
    });

    tl.add({
        targets: [electrode, flare],
        translateX: pathInfo('x'),
        translateY: pathInfo('y'),
        opacity: [0, 1, 1, 0],
        update: function(anim) {
            const currentOffset = totalLength - (anim.progress / 100) * totalLength;
            weldDraw.style.strokeDashoffset = currentOffset;

            // Obtenemos el punto exacto del progreso actual para las partículas
            const p = pathInfo(anim.progress);
            
            const blink = Math.sin(Date.now() * 0.05) * 0.4 + 1.2;
            flare.setAttribute('r', 10 * blink);
            
            // Generar partículas en la ubicación actual del electrodo
            if (Math.random() > 0.8) {
                // Pasamos las coordenadas x, y actuales del path
                createSpark(p.x, p.y);
            }
        }
    });
}