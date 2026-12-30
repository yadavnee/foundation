/* ============================================
   She Can Foundation - Interactive Scripts
   Smooth Scrolling, Animations, Dark Mode, Counters
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==================== Element Selectors ====================
    const loader = document.getElementById('loader');
    const navbar = document.getElementById('navbar');
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const scrollTopBtn = document.getElementById('scroll-top');
    const fadeElements = document.querySelectorAll('.fade-in');
    const counters = document.querySelectorAll('.impact-number');
    const rippleBtns = document.querySelectorAll('.ripple-btn');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section, header');

    // ==================== 1. Loading Animation ====================
    // Wait until all assets (images, etc.) are fully loaded
    window.addEventListener('load', () => {
        // Small delay so the loader doesn't flash too quickly
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 400);
    });

    // ==================== 2. Dark Mode Toggle ====================
    // Check for saved user preference, default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ==================== 3. Mobile Navigation Toggle ====================
    mobileToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active', isOpen);
        // Change hamburger to X animation
        const bars = mobileToggle.querySelectorAll('span');
        if (isOpen) {
            bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            const bars = mobileToggle.querySelectorAll('span');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    // ==================== 4. Sticky Navbar & Scroll-to-Top ====================
    window.addEventListener('scroll', () => {
        // Add background blur to navbar after scrolling down
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            scrollTopBtn.classList.add('active');
        } else {
            navbar.classList.remove('scrolled');
            scrollTopBtn.classList.remove('active');
        }

        // Active link highlighting based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Offset for navbar height
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ==================== 5. Smooth Scroll with Offset ====================
    // Ensures anchored sections don't hide behind the fixed navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offset = navbar.offsetHeight + 20;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==================== 6. Scroll Fade-In Animations ====================
    // Uses IntersectionObserver for performance-friendly scroll detection
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -60px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target); // Only animate once
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // ==================== 7. Impact Number Count-Up Animation ====================
    // Animates numbers from 0 to their target value when section is visible
    let hasCounted = false;

    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    const duration = 2000; // Total animation time in ms
                    const frameRate = 1000 / 60; // ~60fps
                    const totalFrames = duration / frameRate;
                    const increment = target / totalFrames;

                    let current = 0;

                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.innerText = Math.ceil(current).toLocaleString() + '+';
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.innerText = target.toLocaleString() + '+';
                        }
                    };

                    updateCounter();
                });
            }
        });
    }, { threshold: 0.5 });

    const impactSection = document.getElementById('impact');
    if (impactSection) {
        countObserver.observe(impactSection);
    }

    // ==================== 8. Button Ripple Effect ====================
    // Creates a material-style ripple on click
    rippleBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Get click coordinates relative to button
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.style.width = ripple.style.height = `${Math.max(rect.width, rect.height)}px`;
            ripple.style.marginLeft = ripple.style.marginTop = `-${Math.max(rect.width, rect.height) / 2}px`;

            this.appendChild(ripple);

            // Remove ripple element after animation finishes
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

}); // End DOMContentLoaded
