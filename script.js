// CyberFamily - Interactive JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initMobileMenu();
    initCounterAnimation();
    initSmoothScroll();
    initParticles();
    initFormHandler();
    initScrollAnimations();
});

// Navbar scroll effect
function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link update on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navbar = document.getElementById('navbar');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            // Create mobile menu if doesn't exist
            let mobileMenu = document.querySelector('.mobile-nav');
            if (!mobileMenu) {
                mobileMenu = document.createElement('div');
                mobileMenu.className = 'mobile-nav';
                mobileMenu.innerHTML = `
                    <a href="#home">Home</a>
                    <a href="#services">PC Services</a>
                    <a href="#pc-cleaning">PC Cleaning</a>
                    <a href="#mobile-services">Mobile</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                    <a href="https://cyberfamily.salla.sa" target="_blank" class="mobile-store-link">🛒 Store</a>
                `;
                mobileMenu.style.cssText = `
                    position: fixed;
                    top: 70px;
                    left: 0;
                    right: 0;
                    background: rgba(10, 10, 15, 0.98);
                    padding: 20px;
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    transform: translateY(-100%);
                    opacity: 0;
                    transition: all 0.3s ease;
                    z-index: 999;
                `;
                document.body.appendChild(mobileMenu);

                // Style links
                mobileMenu.querySelectorAll('a').forEach(link => {
                    const isStoreLink = link.classList.contains('mobile-store-link');

                    if (isStoreLink) {
                        link.style.cssText = `
                            background: linear-gradient(135deg, #00f5ff, #7c3aed);
                            -webkit-background-clip: text;
                            -webkit-text-fill-color: transparent;
                            background-clip: text;
                            text-decoration: none;
                            font-size: 1.1rem;
                            font-weight: 700;
                            padding: 12px 20px;
                            border: 1px solid rgba(0, 245, 255, 0.4);
                            border-radius: 8px;
                            margin-top: 10px;
                            display: inline-block;
                            transition: all 0.3s ease;
                        `;
                        link.addEventListener('mouseenter', () => {
                            link.style.borderColor = '#00f5ff';
                            link.style.boxShadow = '0 0 20px rgba(0, 245, 255, 0.3)';
                        });
                        link.addEventListener('mouseleave', () => {
                            link.style.borderColor = 'rgba(0, 245, 255, 0.4)';
                            link.style.boxShadow = 'none';
                        });
                    } else {
                        link.style.cssText = `
                            color: #a0a0b0;
                            text-decoration: none;
                            font-size: 1.1rem;
                            padding: 10px 20px;
                            border-left: 2px solid transparent;
                            transition: all 0.3s ease;
                        `;
                        link.addEventListener('mouseenter', () => {
                            link.style.color = '#00f5ff';
                            link.style.borderLeftColor = '#00f5ff';
                        });
                        link.addEventListener('mouseleave', () => {
                            link.style.color = '#a0a0b0';
                            link.style.borderLeftColor = 'transparent';
                        });
                    }

                    link.addEventListener('click', () => {
                        if (!isStoreLink) {
                            mobileMenu.style.transform = 'translateY(-100%)';
                            mobileMenu.style.opacity = '0';
                            mobileBtn.classList.remove('active');
                        }
                    });
                });
            }

            // Toggle menu
            if (mobileBtn.classList.contains('active')) {
                mobileMenu.style.transform = 'translateY(0)';
                mobileMenu.style.opacity = '1';
            } else {
                mobileMenu.style.transform = 'translateY(-100%)';
                mobileMenu.style.opacity = '0';
            }
        });
    }
}

// Counter animation for stats
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText;
        const increment = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(() => animateCounter(counter), 1);
        } else {
            counter.innerText = target + '+';
        }
    };

    // Intersection Observer for triggering animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Particle background effect
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;

    for (let i = 0; i < 50; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 5 + 2;
    const x = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;

    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${Math.random() > 0.5 ? '#00f5ff' : '#7c3aed'};
        border-radius: 50%;
        left: ${x}%;
        bottom: -10px;
        opacity: ${Math.random() * 0.5 + 0.1};
        animation: floatUp ${duration}s linear ${delay}s infinite;
    `;

    container.appendChild(particle);
}

// Add float animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.5;
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translateY(-100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Form submission handler
function initFormHandler() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Show success message
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<span>✓ Message Sent!</span>';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        // Reset form
        form.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 3000);

        console.log('Form submitted:', data);
    });
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .about-feature, .contact-method');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

// Typing effect for hero (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Cursor glow effect (follows mouse)
document.addEventListener('mousemove', (e) => {
    let glow = document.querySelector('.cursor-glow');

    if (!glow) {
        glow = document.createElement('div');
        glow.className = 'cursor-glow';
        glow.style.cssText = `
            position: fixed;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, rgba(0, 245, 255, 0.1), transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            transform: translate(-50%, -50%);
            transition: opacity 0.3s;
        `;
        document.body.appendChild(glow);
    }

    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// Console easter egg
console.log('%c⚡ CyberFamily', 'font-size: 24px; font-weight: bold; color: #00f5ff;');
console.log('%cPC Solving • Cleaning • Sales', 'font-size: 14px; color: #7c3aed;');
