/**
 * Portfolio Website JavaScript
 * Essential functionality for Nkululeko Zungu's Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navOverlay = document.querySelector('.nav-overlay');
    
    function toggleMobileMenu() {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('is-open');
        navOverlay.classList.toggle('is-visible');
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    }
    
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    if (navOverlay) {
        navOverlay.addEventListener('click', toggleMobileMenu);
    }
    
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1023) {
                toggleMobileMenu();
            }
        });
    });
    
    // Dropdown Menu Toggle (mobile)
    const navDropdowns = document.querySelectorAll('.nav-dropdown');
    navDropdowns.forEach(dropdown => {
        const dropdownLink = dropdown.querySelector('.nav-link');
        dropdownLink.addEventListener('click', (e) => {
            if (window.innerWidth < 1023) {
                e.preventDefault();
                dropdown.classList.toggle('is-open');
            }
        });
    });
    
    // Handle resize
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1023) {
            if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
            if (navMenu) navMenu.classList.remove('is-open');
            if (navOverlay) navOverlay.classList.remove('is-visible');
            document.body.style.overflow = '';
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // PDF Loading and Error Handling
    const cvIframe = document.getElementById('cv-iframe');
    const pdfLoader = document.querySelector('.pdf-loader');
    const pdfError = document.getElementById('pdf-error');
    
    function handlePDFLoad() {
        if (pdfLoader) pdfLoader.style.display = 'none';
        if (cvIframe) cvIframe.style.display = 'block';
    }
    
    function handlePDFError() {
        if (pdfLoader) pdfLoader.style.display = 'none';
        if (cvIframe) cvIframe.style.display = 'none';
        if (pdfError) pdfError.style.display = 'flex';
    }
    
    if (cvIframe) {
        cvIframe.addEventListener('load', handlePDFLoad);
        cvIframe.addEventListener('error', handlePDFError);
    }
    
    // Contact form handling - Formspree + WhatsApp Notification
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    
    function createWhatsAppMessage(data) {
        return `*New Contact Form Submission*%0A%0A` +
            `*Name:* ${encodeURIComponent(data.name)}%0A` +
            `*Email:* ${encodeURIComponent(data.email)}%0A` +
            `*Subject:* ${encodeURIComponent(data.subject)}%0A` +
            `*Message:* ${encodeURIComponent(data.message)}%0A%0A` +
            `Sent from Portfolio Website`;
    }
    
    function handleFormSuccess(whatsappMessage) {
        alert('Thank you for your message! I will get back to you soon.');
        const whatsappUrl = `https://wa.me/27604405957?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank');
        contactForm.reset();
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    }
    
    function handleFormError(whatsappMessage) {
        const whatsappUrl = `https://wa.me/27604405957?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank');
        alert('There was an issue sending the email. WhatsApp has been opened with your message.');
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    }
    
    if (contactForm) {
        contactForm.addEventListener('formspree:success', function(event) {
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            const whatsappMessage = createWhatsAppMessage(data);
            handleFormSuccess(whatsappMessage);
        });
        
        contactForm.addEventListener('formspree:error', function(event) {
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            const whatsappMessage = createWhatsAppMessage(data);
            handleFormError(whatsappMessage);
        });
        
        contactForm.addEventListener('submit', function(e) {
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }
        });
    }
    
    // Scroll-triggered Animations
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.classList.add('fade-in-up');
        section.style.transitionDelay = (index * 0.1) + 's';
        observer.observe(section);
    });
    
    // Add animations to grid items
    const gridItems = document.querySelectorAll('.skill-card, .project-card, .education-card, .service-card, .stat-item, .addon-card, .pricing-card, .marketing-card');
    gridItems.forEach((item, index) => {
        item.classList.add('fade-in-up');
        item.style.transitionDelay = (index * 0.05) + 's';
        observer.observe(item);
    });
    
    // Counter animation for stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                let count = 0;
                const increment = target / 50;
                
                const updateCounter = () => {
                    if (count < target) {
                        count += increment;
                        counter.textContent = Math.ceil(count);
                        setTimeout(updateCounter, 30);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => counterObserver.observe(stat));
    
    // Floating Navbar - Auto-hide on scroll
    const floatNavbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    let navTicking = false;
    
    function updateFloatNavbar() {
        const currentScrollY = window.scrollY;
        
        if (window.innerWidth < 1023) {
            floatNavbar.classList.remove('hidden');
            floatNavbar.classList.add('visible');
            navTicking = false;
            return;
        }
        
        if (currentScrollY < 100) {
            floatNavbar.classList.remove('hidden');
            floatNavbar.classList.add('visible');
        } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
            floatNavbar.classList.add('hidden');
            floatNavbar.classList.remove('visible');
        } else {
            floatNavbar.classList.remove('hidden');
            floatNavbar.classList.add('visible');
        }
        
        lastScrollY = currentScrollY;
        navTicking = false;
    }
    
    window.addEventListener('scroll', () => {
        if (!navTicking) {
            requestAnimationFrame(updateFloatNavbar);
            navTicking = true;
        }
    });
    
    if (window.scrollY < 100 || window.innerWidth < 1023) {
        floatNavbar.classList.add('visible');
    }
    
    // Quick Menu Functionality
    const fabToggle = document.getElementById('fab-toggle');
    const quickMenuPanel = document.getElementById('quick-menu-panel');
    const quickMenuBackdrop = document.getElementById('quick-menu-backdrop');
    const backToTopBtn = document.getElementById('back-to-top');
    const quickMenu = document.querySelector('.quick-menu');
    
    setTimeout(() => {
        if (quickMenu) quickMenu.classList.add('visible');
    }, 1500);
    
    function toggleQuickMenu() {
        if (!fabToggle || !quickMenuPanel || !quickMenuBackdrop) return;
        
        const isActive = fabToggle.classList.contains('active');
        
        if (isActive) {
            fabToggle.classList.remove('active');
            quickMenuPanel.classList.remove('active');
            quickMenuBackdrop.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            fabToggle.classList.add('active');
            quickMenuPanel.classList.add('active');
            quickMenuBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    if (fabToggle) fabToggle.addEventListener('click', toggleQuickMenu);
    if (quickMenuBackdrop) quickMenuBackdrop.addEventListener('click', toggleQuickMenu);
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (fabToggle && fabToggle.classList.contains('active')) {
                toggleQuickMenu();
            }
        });
    }
    
    const quickMenuLinks = document.querySelectorAll('.quick-menu-link');
    quickMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (fabToggle && fabToggle.classList.contains('active')) {
                toggleQuickMenu();
            }
        });
    });
    
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && fabToggle && fabToggle.classList.contains('active')) {
            toggleQuickMenu();
        }
    });
    
    // Navigation Active State on Scroll
    const scrollNavLinks = document.querySelectorAll('.nav-menu .nav-link');
    const scrollSections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 150;
        
        scrollSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                scrollNavLinks.forEach(link => link.classList.remove('active'));
                const correspondingLink = document.querySelector(`.nav-menu .nav-link[href="#${sectionId}"]`);
                if (correspondingLink) correspondingLink.classList.add('active');
            }
        });
    }
    
    let navActiveTicking = false;
    window.addEventListener('scroll', () => {
        if (!navActiveTicking) {
            requestAnimationFrame(updateActiveNavLink);
            navActiveTicking = true;
        }
    });
    
    updateActiveNavLink();
});

/* Scroll Progress Indicator */
const scrollProgress = document.getElementById('scroll-progress');

function updateScrollProgress() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    
    if (scrollProgress) {
        scrollProgress.style.width = scrollPercentage + '%';
    }
}

let scrollProgressTicking = false;
window.addEventListener('scroll', () => {
    if (!scrollProgressTicking) {
        requestAnimationFrame(updateScrollProgress);
        scrollProgressTicking = true;
    }
});

updateScrollProgress();
