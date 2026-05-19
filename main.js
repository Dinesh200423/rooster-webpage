document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.cinematic-card');
    const rightSide = document.querySelector('.hero-right');
    const float1 = document.querySelector('.float-1');
    const float2 = document.querySelector('.float-2');

    // =========================================
    // NAVIGATION LOGIC
    // =========================================
    const navbar = document.getElementById('navbar');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Scrollspy for active nav links
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const scrollSpyOptions = {
        threshold: 0.3,
        rootMargin: "-20% 0px -50% 0px"
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (id && link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        if (section.getAttribute('id')) {
            scrollSpyObserver.observe(section);
        }
    });

    // Smooth 3D tilt effect on the cinematic card for desktop users
    if (window.innerWidth > 1024 && card && rightSide) {
        rightSide.addEventListener('mousemove', (e) => {
            const rect = rightSide.getBoundingClientRect();
            // Calculate mouse position relative to the container
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Center points
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation (max 12 degrees)
            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;

            card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            card.style.transition = 'transform 0.1s ease-out';
        });

        // Reset transform when mouse leaves
        rightSide.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1200px) rotateX(0) rotateY(0)`;
            card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    }

    // Parallax effect for the floating glassmorphism elements
    document.addEventListener('mousemove', (e) => {
        // Calculate a gentle movement based on mouse position from center of screen
        const moveX = (window.innerWidth / 2 - e.clientX) / 40;
        const moveY = (window.innerHeight / 2 - e.clientY) / 40;

        if (float1) {
            float1.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
        if (float2) {
            // Move in opposite direction for depth
            float2.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
        }
    });

    // =========================================
    // SERVICES SECTION INTERACTIVITY
    // =========================================

    // 1. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get delay if it exists
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Bento Card Mouse-Follow Glow Effect
    const bentoCards = document.querySelectorAll('.bento-card');

    bentoCards.forEach(card => {
        const glow = card.querySelector('.card-glow-effect');
        if (glow) {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                glow.style.left = `${x}px`;
                glow.style.top = `${y}px`;
            });
        }
    });

    // 3. Generate Floating Particles
    function generateParticles(containerId, count) {
        const container = document.getElementById(containerId);
        if (container) {
            for (let i = 0; i < count; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');

                // Random properties
                const size = Math.random() * 8 + 2; // 2px to 10px
                const left = Math.random() * 100; // 0% to 100%
                const duration = Math.random() * 10 + 10; // 10s to 20s
                const delay = Math.random() * 10; // 0s to 10s

                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${left}%`;
                particle.style.animationDuration = `${duration}s`;
                particle.style.animationDelay = `${delay}s`;

                container.appendChild(particle);
            }
        }
    }

    generateParticles('particles', 15);
    generateParticles('team-particles', 15);
    generateParticles('story-particles', 20);
    generateParticles('contact-particles', 15);

    // =========================================
    // TEAM SECTION INTERACTIVITY
    // =========================================
    const teamCards = document.querySelectorAll('.team-card');

    teamCards.forEach(card => {
        const glow = card.querySelector('.team-glow');
        if (glow) {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Adjust for -50% translation used in CSS
                glow.style.left = `${x}px`;
                glow.style.top = `${y}px`;
            });
        }
    });
});
