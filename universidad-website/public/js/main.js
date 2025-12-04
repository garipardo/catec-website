// Sistema Principal de la Universidad - 100% Funcional
class UniversityWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.setupForms();
        this.setupScrollEffects();
        this.setupAnimations();
        console.log('🎓 Sistema Universidad Excelencia iniciado correctamente');
    }

    // Configurar event listeners
    setupEventListeners() {
        // Header scroll effect
        this.setupHeaderScroll();
        
        // Mobile menu
        this.setupMobileMenu();
        
        // Smooth scrolling
        this.setupSmoothScrolling();
        
        // Modal system
        this.setupModals();
        
        // Form handling
        this.setupFormHandlers();
        
        // Career cards interaction
        this.setupCareerCards();
        
        // Stats animation
        this.setupStatsAnimation();
        
        // Flyers interaction
        this.setupFlyersInteraction();
    }

    // Navegación mejorada
    setupNavigation() {
        // Actualizar navegación activa
        this.updateActiveNavigation();
        
        // Botón scroll to top
        this.setupScrollToTop();
    }

    // Efectos de scroll
    setupScrollEffects() {
        let lastScrollY = window.scrollY;
        const header = document.querySelector('header');
        const scrollBtn = document.getElementById('scrollToTop');

        window.addEventListener('scroll', () => {
            // Header effect
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
                if (window.scrollY > lastScrollY && window.scrollY > 200) {
                    header.classList.add('hidden');
                } else {
                    header.classList.remove('hidden');
                }
            } else {
                header.classList.remove('scrolled', 'hidden');
            }
            lastScrollY = window.scrollY;

            // Scroll to top button
            if (scrollBtn) {
                if (window.scrollY > 500) {
                    scrollBtn.classList.add('visible');
                } else {
                    scrollBtn.classList.remove('visible');
                }
            }

            // Actualizar navegación activa durante scroll
            this.updateActiveNavigationOnScroll();
        });
    }

    // Header scroll effect
    setupHeaderScroll() {
        const header = document.querySelector('header');
        if (!header) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu functionality
    setupMobileMenu() {
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        const navPrimary = document.querySelector('.nav-primary');
        const navLinks = document.querySelectorAll('.nav-link');

        if (mobileBtn && navPrimary) {
            mobileBtn.addEventListener('click', () => {
                navPrimary.classList.toggle('active');
                mobileBtn.innerHTML = navPrimary.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
            });

            // Cerrar menú al hacer click en un link
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navPrimary.classList.remove('active');
                    mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });

            // Cerrar menú al hacer click fuera
            document.addEventListener('click', (e) => {
                if (!navPrimary.contains(e.target) && !mobileBtn.contains(e.target)) {
                    navPrimary.classList.remove('active');
                    mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        }
    }

    // Smooth scrolling para anclas
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Cerrar menú móvil si está abierto
                    const navPrimary = document.querySelector('.nav-primary');
                    const mobileBtn = document.querySelector('.mobile-menu-btn');
                    if (navPrimary && navPrimary.classList.contains('active')) {
                        navPrimary.classList.remove('active');
                        mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
                    }
                }
            });
        });
    }

    // Scroll to top button
    setupScrollToTop() {
        const scrollBtn = document.getElementById('scrollToTop');
        if (scrollBtn) {
            scrollBtn.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    // Sistema de modales
    setupModals() {
        const modals = document.querySelectorAll('.modal');
        const openModalBtns = document.querySelectorAll('[data-modal-target]');
        const closeModalBtns = document.querySelectorAll('.close-modal');

        // Abrir modales
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const modalId = btn.getAttribute('data-modal-target');
                const modal = document.getElementById(modalId);
                if (modal) {
                    this.openModal(modal);
                }
            });
        });

        // Cerrar modales
        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.modal');
                if (modal) {
                    this.closeModal(modal);
                }
            });
        });

        // Cerrar al hacer click fuera
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal);
                }
            });
        });

        // Cerrar con ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modals.forEach(modal => {
                    if (modal.style.display === 'block') {
                        this.closeModal(modal);
                    }
                });
            }
        });
    }

    openModal(modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
    }

    closeModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        document.documentElement.style.overflow = 'auto';
    }

    // Manejo de formularios
    setupFormHandlers() {
        // Formulario de contacto
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactForm(e));
        }

        // Formulario de inscripción
        const inscriptionForm = document.getElementById('inscriptionForm');
        if (inscriptionForm) {
            inscriptionForm.addEventListener('submit', (e) => this.handleInscriptionForm(e));
        }

        // Validación en tiempo real
        this.setupRealTimeValidation();
    }

    // Formulario de contacto
    async handleContactForm(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar estado de carga
        submitBtn.innerHTML = '<span class="loading"></span> Enviando...';
        submitBtn.disabled = true;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            
            if (result.success) {
                this.showNotification(result.message, 'success');
                form.reset();
                
                // Cerrar modal si existe
                const modal = form.closest('.modal');
                if (modal) {
                    this.closeModal(modal);
                }
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            this.showNotification(error.message, 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Formulario de inscripción
    async handleInscriptionForm(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar estado de carga
        submitBtn.innerHTML = '<span class="loading"></span> Procesando...';
        submitBtn.disabled = true;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        try {
            const response = await fetch('/api/inscription', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            
            if (result.success) {
                this.showNotification('🎉 ' + result.message, 'success');
                
                // Mostrar información adicional si existe
                if (result.data) {
                    const modal = document.getElementById('inscriptionSuccess');
                    if (modal) {
                        const solicitudElement = modal.querySelector('#solicitudNumber');
                        const stepsElement = modal.querySelector('#nextSteps');
                        
                        if (solicitudElement) {
                            solicitudElement.textContent = result.data.solicitudId;
                        }
                        
                        if (stepsElement && result.data.nextSteps) {
                            stepsElement.innerHTML = result.data.nextSteps
                                .map(step => `<li>${step}</li>`)
                                .join('');
                        }
                        
                        this.openModal(modal);
                    }
                }
                
                form.reset();
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            this.showNotification('❌ ' + error.message, 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Validación en tiempo real
    setupRealTimeValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
            
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        });
    }

    validateField(field) {
        this.clearFieldError(field);
        
        if (!field.value.trim()) {
            this.showFieldError(field, 'Este campo es requerido');
            return false;
        }
        
        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                this.showFieldError(field, 'Por favor ingresa un email válido');
                return false;
            }
        }
        
        if (field.type === 'tel') {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
                this.showFieldError(field, 'Por favor ingresa un número de teléfono válido');
                return false;
            }
        }
        
        return true;
    }

    showFieldError(field, message) {
        field.style.borderColor = 'var(--primary)';
        
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: var(--primary);
            font-size: 0.8rem;
            margin-top: 0.25rem;
            display: block;
        `;
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    // Career cards interaction
    setupCareerCards() {
        document.querySelectorAll('.career-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Solo redirigir si no se hizo click en un botón o enlace
                if (!e.target.closest('a') && !e.target.closest('button')) {
                    const careerId = card.dataset.careerId;
                    if (careerId) {
                        window.location.href = `/carrera/${careerId}`;
                    }
                }
            });

            // Efectos hover mejorados
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }

    // Stats counter animation
    setupStatsAnimation() {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(statsSection);
        }
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + '+';
                }
            }, 16);
        });
    }

    // Flyers interaction
    setupFlyersInteraction() {
        document.querySelectorAll('.flyer-item').forEach(flyer => {
            flyer.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    const flyerTitle = flyer.querySelector('h3').textContent;
                    this.showNotification(`Información sobre: ${flyerTitle}`, 'info');
                }
            });
        });
    }

    // Navegación activa
    updateActiveNavigation() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath || (currentPath === '/' && href === '/')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    updateActiveNavigationOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Sistema de notificaciones
    showNotification(message, type = 'info') {
        // Remover notificaciones existentes
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <i class="fas ${icons[type] || icons.info}"></i>
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remover después de 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // Animaciones adicionales
    setupAnimations() {
        // Animación de elementos al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observar elementos para animación
        document.querySelectorAll('.career-card, .stat-card, .form-container, .flyer-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new UniversityWebsite();
});

// Funciones globales para acceso desde HTML
window.openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
};

window.closeModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

window.showNotification = (message, type) => {
    const website = new UniversityWebsite();
    website.showNotification(message, type);
};

// Manejar errores no capturados
window.addEventListener('error', (e) => {
    console.error('Error capturado:', e.error);
});