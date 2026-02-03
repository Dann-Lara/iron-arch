import { t } from '../utils/i18n.js';

export function Contact() {
    return `
    <section id="contact" class="py-32 bg-steel-light dark:bg-steel-dark transition-colors duration-700">
        <div class="max-w-7xl mx-auto px-6">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                
                <div class="reveal-box">
                    <span class="font-title text-[10px] tracking-architect text-steel-muted uppercase block mb-4">
                        ${t('contact.subtitle')}
                    </span>
                    <h2 class="font-title text-4xl md:text-7xl uppercase tracking-tight text-steel-dark dark:text-white mb-10 leading-none">
                        ${t('contact.title')}<span class="text-orange-600">.</span>
                    </h2>
                    
                    <div class="space-y-6 font-sans text-[10px] tracking-[0.3em] uppercase opacity-70 dark:text-gray-400 border-l border-orange-600/30 pl-6">
                        <p class="flex flex-col gap-1">
                            <span class="text-orange-600 font-bold">Location</span> 
                            <span class="text-steel-dark dark:text-white">0101 Industrial Blvd, Steel City</span>
                        </p>
                        <p class="flex flex-col gap-1">
                            <span class="text-orange-600 font-bold">Inquiries</span>
                            <span class="text-steel-dark dark:text-white">projects@ironarch.com</span>
                        </p>
                    </div>
                </div>

                <div class="bg-white dark:bg-zinc-900/30 p-8 md:p-14 border border-steel-dark/5 dark:border-white/5 relative reveal-box">
                    <div class="absolute top-0 left-0 w-4 h-4 border-t border-l border-orange-600"></div>
                    <div class="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-orange-600"></div>

                    <form id="contact-form" class="space-y-10" novalidate>
                        <div class="relative group">
                            <input type="text" name="name" id="form-name" required 
                                class="w-full bg-transparent border-b border-steel-muted/30 py-3 outline-none focus:border-orange-600 transition-colors peer text-steel-dark dark:text-white">
                            <label class="absolute left-0 top-3 text-[10px] uppercase tracking-widest text-steel-muted transition-all peer-focus:-top-4 peer-valid:-top-4 peer-focus:text-orange-600">
                                ${t('contact.form_name')}
                            </label>
                            <span class="error-msg absolute -bottom-5 left-0 text-[9px] text-red-500 uppercase hidden italic">
                                ${t('contact.error_name')}
                            </span>
                        </div>

                        <div class="relative group">
                            <input type="email" name="email" id="form-email" required 
                                class="w-full bg-transparent border-b border-steel-muted/30 py-3 outline-none focus:border-orange-600 transition-colors peer text-steel-dark dark:text-white">
                            <label class="absolute left-0 top-3 text-[10px] uppercase tracking-widest text-steel-muted transition-all peer-focus:-top-4 peer-valid:-top-4 peer-focus:text-orange-600">
                                ${t('contact.form_email')}
                            </label>
                            <span class="error-msg absolute -bottom-5 left-0 text-[9px] text-red-500 uppercase hidden italic">
                                ${t('contact.error_email')}
                            </span>
                        </div>

                        <div class="relative">
                            <label class="text-[10px] uppercase tracking-widest text-steel-muted block mb-4 italic">${t('contact.form_type')}</label>
                            <div class="flex flex-wrap gap-3" id="type-container">
                                ${t('contact.types').map(type => `
                                    <label class="cursor-pointer">
                                        <input type="radio" name="project_type" value="${type}" class="hidden peer">
                                        <span class="px-4 py-2 border border-steel-muted/20 text-[9px] uppercase tracking-widest peer-checked:bg-orange-600 peer-checked:text-white peer-checked:border-orange-600 transition-all block">
                                            ${type}
                                        </span>
                                    </label>
                                `).join('')}
                            </div>
                        </div>

                        <div class="relative group">
                            <textarea name="description" id="form-desc" rows="3" required
                                class="w-full bg-transparent border-b border-steel-muted/30 py-3 outline-none focus:border-orange-600 transition-colors peer text-steel-dark dark:text-white resize-none"></textarea>
                            <label class="absolute left-0 top-3 text-[10px] uppercase tracking-widest text-steel-muted transition-all peer-focus:-top-4 peer-valid:-top-4 peer-focus:text-orange-600">
                                ${t('contact.form_desc')}
                            </label>
                        </div>

                        <button type="submit" class="w-full bg-steel-dark dark:bg-white text-white dark:text-steel-dark font-title text-[10px] uppercase tracking-architect py-6 hover:bg-orange-600 dark:hover:bg-orange-600 dark:hover:text-white transition-all duration-500 group disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed">
                            <span class="group-hover:tracking-[0.6em] transition-all">${t('contact.form_send')}</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
    `;
}

export function initContact() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Diccionario de validaciones
    const validators = {
        'form-name': (val) => val.trim().length > 0,
        'form-email': (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        'form-desc': (val) => val.trim().length >= 10
    };

    const toggleError = (input, isValid) => {
        const errorSpan = input.parentElement.querySelector('.error-msg');
        if (!isValid && input.value !== "") {
            errorSpan?.classList.remove('hidden');
            input.classList.add('border-red-500');
            input.classList.remove('border-orange-600');
        } else {
            errorSpan?.classList.add('hidden');
            input.classList.remove('border-red-500');
            if (document.activeElement === input) input.classList.add('border-orange-600');
        }
    };

    const checkFormValidity = () => {
        const name = form.querySelector('#form-name').value;
        const email = form.querySelector('#form-email').value;
        const desc = form.querySelector('#form-desc').value;
        const typeSelected = form.querySelector('input[name="project_type"]:checked');

        const isFormValid = validators['form-name'](name) && 
                           validators['form-email'](email) && 
                           validators['form-desc'](desc) && 
                           typeSelected;

        submitBtn.disabled = !isFormValid;
        if (isFormValid) {
            submitBtn.classList.remove('opacity-30', 'grayscale', 'cursor-not-allowed');
        } else {
            submitBtn.classList.add('opacity-30', 'grayscale', 'cursor-not-allowed');
        }
    };

    // Validación individual on-blur (al salir del campo)
    form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('blur', () => {
            if (validators[input.id]) {
                toggleError(input, validators[input.id](input.value));
            }
        });

        // Limpiar error mientras escribe si ya es válido
        input.addEventListener('input', () => {
            if (validators[input.id] && validators[input.id](input.value)) {
                toggleError(input, true);
            }
            checkFormValidity();
        });
    });

    // Cambios en los radio buttons
    form.querySelectorAll('input[name="project_type"]').forEach(radio => {
        radio.addEventListener('change', () => {
            document.getElementById('type-error')?.classList.add('hidden');
            checkFormValidity();
        });
    });

    // Envío a WhatsApp
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const data = {
            name: form.querySelector('#form-name').value,
            email: form.querySelector('#form-email').value,
            type: form.querySelector('input[name="project_type"]:checked').value,
            desc: form.querySelector('#form-desc').value
        };

        const phoneNumber = "5215589001234";
        const message = encodeURIComponent(
            `🏛 *IRON & ARCH - ORDEN DE TRABAJO*\n\n` +
            `👤 *Firma:* ${data.name}\n` +
            `📧 *Email:* ${data.email}\n` +
            `🏗 *Proyecto:* ${data.type}\n` +
            `📝 *Especificaciones:* ${data.desc}`
        );

        // Feedback de carga
        submitBtn.innerText = t('contact.success');
        submitBtn.classList.replace('bg-steel-dark', 'bg-green-600');

        setTimeout(() => {
            window.open(`https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`, '_blank');
            form.reset();
            checkFormValidity(); // Vuelve a bloquear el botón post-envío
            submitBtn.innerText = t('contact.form_send');
            submitBtn.classList.replace('bg-green-600', 'bg-steel-dark');
        }, 800);
    });
}