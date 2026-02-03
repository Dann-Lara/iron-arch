export function SparkAnimation() {
    return `
        <canvas id="sparks-canvas" 
                class="fixed inset-0 pointer-events-none z-[1] opacity-100 transition-opacity duration-1000">
        </canvas>
    `;
}

export function initSparkAnimation() {
    const canvas = document.getElementById('sparks-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let beads = [];
    let sparks = [];
    const beadCount = 2;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class WeldBead {
        constructor() {
            this.reset();
        }

        reset() {
            // Decidir desde qué lado entra (0: Arriba, 1: Izquierda, 2: Derecha)
            const side = Math.floor(Math.random() * 3);
            
            if (side === 0) { // Arriba
                this.x = Math.random() * canvas.width;
                this.y = -50;
                this.speedX = (Math.random() - 0.5) * 4;
                this.speedY = 2;
            } else if (side === 1) { // Izquierda
                this.x = -50;
                this.y = Math.random() * (canvas.height * 0.7);
                this.speedX = Math.random() * 5 + 2;
                this.speedY = (Math.random() - 0.5) * 4;
            } else { // Derecha
                this.x = canvas.width + 50;
                this.y = Math.random() * (canvas.height * 0.7);
                this.speedX = -(Math.random() * 5 + 2);
                this.speedY = (Math.random() - 0.5) * 4;
            }

            this.size = Math.random() * 2 + 2; 
            this.gravity = 0.35; // Gravedad constante para la caída
        }

        update() {
            this.speedY += this.gravity;
            this.x += this.speedX;
            this.y += this.speedY;

            // IMPACTO: Detecta suelo
            if (this.y > canvas.height - 5) {
                this.explode();
                this.reset();
            }
            // Reset si se sale por los lados sin tocar el suelo
            if (this.x < -100 || this.x > canvas.width + 100) {
                this.reset();
            }
        }

        explode() {
            for (let i = 0; i < 18; i++) {
                sparks.push(new MiniSpark(this.x, canvas.height - 5));
            }
        }

        draw() {
            ctx.save();
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#ea580c';
            ctx.fillStyle = '#fb923c';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    class MiniSpark {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 1.5 + 0.5;
            this.vx = (Math.random() - 0.5) * 7; 
            this.vy = Math.random() * -5 - 1;   
            this.life = 1.0; 
            this.decay = 0.015;
            this.friction = 0.95; 
            this.gravity = 0.06; 
        }

        update() {
            this.vx *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.life -= this.decay;
        }

        draw() {
            if (this.life <= 0) return;
            ctx.fillStyle = this.life > 0.6 ? '#fff' : '#ea580c';
            ctx.globalAlpha = this.life;
            ctx.fillRect(this.x, this.y, this.size, this.size);
            ctx.globalAlpha = 1;
        }
    }

    function init() {
        resize();
        beads = Array.from({ length: beadCount }, () => new WeldBead());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        beads.forEach(b => {
            b.update();
            b.draw();
        });
        sparks = sparks.filter(s => s.life > 0);
        sparks.forEach(s => {
            s.update();
            s.draw();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    init();
    animate();
}