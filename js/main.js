/**
 * BRENDT RAFFIA - Main JavaScript
 * Mobile menu, image gallery, smooth scroll
 */

// ========== MOBILE MENU TOGGLE ==========
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Prevent scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth < 768) {
                    mobileMenuToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });

        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 768) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

// ========== IMAGE GALLERY ==========
document.addEventListener('DOMContentLoaded', function() {
    // Get all product cards with galleries
    const productCards = document.querySelectorAll('.product-card.detailed');

    productCards.forEach(card => {
        const activeImage = card.querySelector('.active-image');
        const thumbnails = card.querySelectorAll('.thumbnail');

        if (activeImage && thumbnails.length > 0) {
            thumbnails.forEach(thumbnail => {
                thumbnail.addEventListener('click', function() {
                    // Remove active class from all thumbnails
                    thumbnails.forEach(t => t.classList.remove('active'));

                    // Add active class to clicked thumbnail
                    this.classList.add('active');

                    // Update main image
                    const newImageSrc = this.src;
                    const newImageAlt = this.alt;

                    // Fade effect
                    activeImage.style.opacity = '0';

                    setTimeout(() => {
                        activeImage.src = newImageSrc;
                        activeImage.alt = newImageAlt;
                        activeImage.style.opacity = '1';
                    }, 300);
                });
            });
        }
    });
});

// ========== SMOOTH SCROLL ==========
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href !== '#' && href !== '') {
                e.preventDefault();

                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// ========== SCROLL TO TOP ==========
document.addEventListener('DOMContentLoaded', function() {
    // Create scroll to top button dynamically
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #d4af37;
        color: #ffffff;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

    document.body.appendChild(scrollToTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top on click
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#b8941f';
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 6px 20px rgba(0,0,0,0.25)';
    });

    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#d4af37';
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });
});

// ========== LAZY LOADING IMAGES ==========
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

// ========== FADE IN ON SCROLL ==========
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all feature cards and product cards
    const elements = document.querySelectorAll('.feature-card, .product-card, .info-card');
    elements.forEach(el => observer.observe(el));
});

// ========== ANALYTICS TRACKING (Optional) ==========
// Track WhatsApp button clicks
document.addEventListener('DOMContentLoaded', function() {
    const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me"]');

    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Log to console (replace with actual analytics code)
            console.log('WhatsApp link clicked:', this.href);

            // Example: Google Analytics event
            // if (typeof gtag !== 'undefined') {
            //     gtag('event', 'click', {
            //         'event_category': 'B2B Contact',
            //         'event_label': 'WhatsApp'
            //     });
            // }
        });
    });
});

// ========== PREVENT FORM RESUBMISSION ==========
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ========== CONSOLE MESSAGE ==========
console.log('%cBRENDT Raffia', 'font-size: 24px; font-weight: bold; color: #d4af37;');
console.log('%cPremium Moroccan Raffia Wholesale', 'font-size: 14px; color: #666;');
console.log('%cInterested in B2B partnership? Contact us on WhatsApp: +33 7 73 43 65 14', 'font-size: 12px; color: #333;');
