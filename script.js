// Bionegocios Ecuador - JavaScript Estático (Mockup)
document.addEventListener('DOMContentLoaded', function() {
    // Mockup estático - sin animaciones

    // Variables globales
    let currentProjectIndex = 0;
    const projectsPerView = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    const totalProjects = 3;

    // Funcionalidades básicas para mockup
    initSmoothScrolling();
    initMobileMenu();
    initGalleryModal();
    initScrollToTop();

    // Funciones de inicialización
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80; // Ajuste para navbar fijo
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar menú móvil si está abierto
                    const mobileMenu = document.querySelector('.mobile-menu');
                    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                        toggleMobileMenu();
                    }
                }
            });
        });
    }

    function initMobileMenu() {
        const mobileMenuButton = document.querySelector('.mobile-menu-button');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', toggleMobileMenu);
        }
        
        function toggleMobileMenu() {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuButton.querySelector('i');
            
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            } else {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            }
        }
    }

    // Función simplificada para scroll effects (mockup)
    function initScrollEffects() {
        const navbar = document.getElementById('navbar');
        const scrollTopButton = document.getElementById('scroll-top');
        
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            
            // Efecto navbar simple
            if (scrollY > 100) {
                navbar.classList.add('scrolled');
                scrollTopButton.classList.add('visible');
                scrollTopButton.style.opacity = '1';
                scrollTopButton.style.visibility = 'visible';
            } else {
                navbar.classList.remove('scrolled');
                scrollTopButton.classList.remove('visible');
                scrollTopButton.style.opacity = '0';
                scrollTopButton.style.visibility = 'hidden';
            }
        });
    }

    // Carrusel simplificado para mockup
    function initProjectsCarousel() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        if (prevBtn) prevBtn.addEventListener('click', function() {
            console.log('Botón anterior clickeado (mockup)');
        });
        
        if (nextBtn) nextBtn.addEventListener('click', function() {
            console.log('Botón siguiente clickeado (mockup)');
        });
    }

    function initGalleryModal() {
        const modal = document.getElementById('gallery-modal');
        const modalImage = document.getElementById('modal-image');
        const modalCaption = document.getElementById('modal-caption');
        
        // Función para abrir modal (definida globalmente)
        window.openModal = function(imageSrc, caption) {
            modalImage.src = imageSrc;
            modalImage.alt = caption;
            modalCaption.textContent = caption;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        };
        
        // Función para cerrar modal (definida globalmente)
        window.closeModal = function() {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        };
        
        // Cerrar modal al hacer clic fuera de la imagen
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // Cerrar modal con tecla Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });
    }

    // Carrusel de aliados simplificado para mockup
    function initPartnersCarousel() {
        const carousel = document.getElementById('aliados-carousel');
        if (carousel) {
            console.log('Carrusel de aliados cargado (mockup)');
        }
    }

    // Newsletter simplificado para mockup
    function initNewsletter() {
        const newsletterForm = document.querySelector('form[data-newsletter]');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Newsletter (mockup) - Formulario enviado');
            });
        }
    }

    function initScrollToTop() {
        const scrollTopBtn = document.getElementById('scroll-top');
        
        if (scrollTopBtn) {
            scrollTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }

    console.log('Bionegocios Ecuador - Mockup estático cargado correctamente');
});

// Funciones globales para uso externo
window.BionegociosEcuador = {
    openModal: window.openModal,
    closeModal: window.closeModal,
    showNotification: function(message, type) {
        // Implementación de notificación global
        console.log(`${type.toUpperCase()}: ${message}`);
    }
};
