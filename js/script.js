// Casino Hotels England - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {



    // Scroll Indicator Animation
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                aboutSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');

                // Add staggered animation for feature items
                if (entry.target.classList.contains('feature-item')) {
                    const featureItems = document.querySelectorAll('.feature-item');
                    featureItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.animationDelay = `${index * 0.1}s`;
                            item.classList.add('loading');
                        }, index * 100);
                    });
                }

                // Add staggered animation for resort cards
                if (entry.target.classList.contains('resort-card')) {
                    const resortCards = document.querySelectorAll('.resort-card');
                    resortCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationDelay = `${index * 0.2}s`;
                            card.classList.add('loading');
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-item, .resort-card, .section-header');
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Parallax Effect for Hero Section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');

        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Resort Cards Hover Effects
    const resortCards = document.querySelectorAll('.resort-card');
    resortCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg)';
            this.style.boxShadow = '0 25px 80px rgba(212, 175, 55, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg)';
            this.style.boxShadow = '0 20px 60px rgba(212, 175, 55, 0.2)';
        });
    });

    // Feature Items Animation on Hover
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.color = '#f4e4a0';
            }
        });

        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.color = '#d4af37';
            }
        });
    });

    // Dynamic Text Animation for Hero
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.innerHTML = '';

        // Split text into spans for animation
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.animationDelay = `${index * 0.05}s`;
            span.style.display = 'inline-block';
            heroTitle.appendChild(span);
        });
    }

    // Scroll Progress Indicator
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #d4af37, #f4e4a0);
        z-index: 10000;
        transition: width 0.1s ease-out;
    `;
    document.body.appendChild(scrollProgress);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    });

    // Lazy Loading for Images
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Resort Section Animation
    const resortSections = document.querySelectorAll('.resort-section');
    resortSections.forEach((section, index) => {
        section.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(212, 175, 55, 0.15)';
            this.style.borderLeftColor = '#f4e4a0';
            this.style.borderLeftWidth = '6px';
        });

        section.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(212, 175, 55, 0.05)';
            this.style.borderLeftColor = '#d4af37';
            this.style.borderLeftWidth = '4px';
        });
    });

    // Social Links Animation
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
            this.style.boxShadow = '0 8px 20px rgba(212, 175, 55, 0.4)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(212, 175, 55, 0.3)';
        });
    });

    // CTA Button Enhanced Animation
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
            this.style.boxShadow = '0 15px 40px rgba(212, 175, 55, 0.4)';
        });

        ctaButton.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-3px) scale(1)';
            this.style.boxShadow = '0 12px 35px rgba(212, 175, 55, 0.3)';
        });
    }

    // Performance Optimization - Debounced Scroll
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Apply debouncing to scroll events
    window.addEventListener('scroll', debounce(function() {
        // Scroll-dependent animations go here
    }, 10));

    // Add loading class to elements when they come into view
    const loadingElements = document.querySelectorAll('.about-text, .info-content');
    const loadingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                loadingObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    loadingElements.forEach(element => {
        loadingObserver.observe(element);
    });

    // Initialize all animations
    console.log('Casino Hotels England - Website Loaded Successfully');
    console.log('All interactive features initialized');
});

// Additional utility functions
function smoothScrollTo(element) {
    if (element) {
        const targetPosition = element.offsetTop;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Export functions for external use
window.CasinoHotels = {
    smoothScrollTo: smoothScrollTo,
    version: '1.0.0'
};