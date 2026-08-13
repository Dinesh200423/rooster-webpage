document.addEventListener('DOMContentLoaded', () => {
    // =========================================
    // INTRO LOADER
    // =========================================
    const introLoader = document.getElementById('intro-loader');
    const introVideo = document.getElementById('intro-video');
    const heroComp = document.getElementById('hero-comp');

    function startMomentumUI() {
        if (introLoader) introLoader.classList.add('hidden');

        setTimeout(() => {
            if (heroComp) {
                heroComp.classList.remove('hidden-momentum');
                heroComp.classList.add('animate-momentum');
                setTimeout(() => { isMomentumComplete = true; }, 1200);
            }
        }, 100);
    }

    if (introVideo) {
        introVideo.play().catch(() => {
            setTimeout(startMomentumUI, 500);
        });
        introVideo.addEventListener('ended', startMomentumUI);
        setTimeout(() => {
            if (introLoader && !introLoader.classList.contains('hidden')) {
                startMomentumUI();
            }
        }, 6000);
    } else {
        setTimeout(startMomentumUI, 300);
    }

    // =========================================
    // NAVIGATION
    // =========================================
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
    });

    const navToggle = document.getElementById('navToggle');
    const navLinksWrap = document.querySelector('.nav-links');
    if (navToggle && navLinksWrap) {
        navToggle.addEventListener('click', () => {
            navLinksWrap.classList.toggle('open');
        });
        navLinksWrap.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => navLinksWrap.classList.remove('open'));
        });
    }

    // Scrollspy for active nav links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { threshold: 0.3, rootMargin: "-20% 0px -50% 0px" });

    sections.forEach(section => scrollSpyObserver.observe(section));

    // =========================================
    // HERO 3D TILT
    // =========================================
    let isMomentumComplete = false;

    if (window.innerWidth > 1024 && heroComp) {
        document.addEventListener('mousemove', (e) => {
            if (!isMomentumComplete) return;

            const mouseX = (window.innerWidth / 2 - e.clientX);
            const mouseY = (window.innerHeight / 2 - e.clientY);

            const rotateX = (mouseY / window.innerHeight) * 15;
            const rotateY = -(mouseX / window.innerWidth) * 15;

            heroComp.style.transform = `scale(1) translateZ(0) translateY(0) perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            heroComp.style.transition = 'transform 0.1s ease-out';
        });
    }

    // =========================================
    // SCROLL REVEAL ANIMATIONS
    // =========================================
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

    // =========================================
    // FLOATING PARTICLES
    // =========================================
    function generateParticles(containerId, count) {
        const container = document.getElementById(containerId);
        if (!container) return;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');

            const size = Math.random() * 8 + 2;
            const left = Math.random() * 100;
            const duration = Math.random() * 10 + 10;
            const delay = Math.random() * 10;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;

            container.appendChild(particle);
        }
    }

    generateParticles('particles', 20);

    // =========================================
    // CONTACT FORM — PILL SELECTORS
    // =========================================
    document.querySelectorAll('.pill-group').forEach(group => {
        group.addEventListener('click', (e) => {
            const btn = e.target.closest('.pill-option');
            if (!btn) return;
            group.querySelectorAll('.pill-option').forEach(p => p.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // =========================================
    // CONTACT FORM — SUBMIT
    // =========================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const industry = contactForm.querySelector('[data-field="industry"] .pill-option.selected');
            const need = contactForm.querySelector('[data-field="need"] .pill-option.selected');
            const budget = contactForm.querySelector('[data-field="budget"] .pill-option.selected');

            const submission = {
                name: contactForm.name.value,
                phone: contactForm.phone.value,
                company: contactForm.company.value,
                industry: industry ? industry.textContent : null,
                need: need ? need.textContent : null,
                budget: budget ? budget.textContent : null,
                message: contactForm.message.value
            };

            // Placeholder: wire this up to your backend / form endpoint.
            console.log('Rooster Wakeup — new project inquiry', submission);

            contactForm.style.display = 'none';
            if (formSuccess) formSuccess.classList.add('active');
        });
    }
});
