// Initialize Lucide
lucide.createIcons();

// Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Lenis Smooth Scroll
const lenis = new Lenis();

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Preloader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    const progress = document.querySelector('.loader-progress');
    
    gsap.to(progress, {
        width: '100%',
        duration: 1.5,
        ease: 'power4.inOut',
        onComplete: () => {
            gsap.to(loader, {
                yPercent: -100,
                duration: 1,
                ease: 'power4.inOut',
                onComplete: () => {
                    initAnimations();
                }
            });
        }
    });
});

// Navbar Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

function initAnimations() {
    // Hero Animations
    const heroTl = gsap.timeline();
    heroTl.from('.animate-title', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.1
    })
    .from('.animate-fade', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.2
    }, '-=0.8');

    // Reveal Animations
    document.querySelectorAll('[data-reveal]').forEach((el) => {
        const type = el.getAttribute('data-reveal');
        const delay = el.getAttribute('data-delay') || 0;
        
        let vars = {
            opacity: 0,
            duration: 1.5,
            ease: 'power4.out',
            delay: delay,
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        };

        if (type === 'up') vars.y = 100;
        if (type === 'left') vars.x = -100;
        if (type === 'right') vars.x = 100;
        if (type === 'fade') vars.opacity = 0;

        gsap.from(el, vars);
    });

    // Stats Counter
    document.querySelectorAll('.counter').forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const isDecimal = counter.getAttribute('data-decimal') === 'true';
        
        ScrollTrigger.create({
            trigger: counter,
            onEnter: () => {
                let obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 2.5,
                    ease: 'power2.out',
                    onUpdate: () => {
                        counter.innerText = isDecimal ? obj.val.toFixed(1) : Math.ceil(obj.val);
                        if (target > 1000 && !isDecimal) {
                            counter.innerText += '+';
                        }
                    }
                });
            }
        });
    });
}

// Before/After Slider Logic
const slider = document.querySelector('.ba-slider');
const afterWrapper = document.querySelector('.ba-after-wrapper');
const handle = document.querySelector('.ba-handle');

if (slider) {
    const moveSlider = (e) => {
        let x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        let rect = slider.getBoundingClientRect();
        let position = ((x - rect.left) / rect.width) * 100;

        if (position >= 0 && position <= 100) {
            afterWrapper.style.width = `${position}%`;
            handle.style.left = `${position}%`;
        }
    };

    slider.addEventListener('mousemove', moveSlider);
    slider.addEventListener('touchmove', moveSlider);
}

// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            lenis.stop();
        } else {
            lenis.start();
        }
    });
}

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        lenis.start();
    });
});

// Magnetic Effect on Buttons
document.querySelectorAll('.btn-primary, .btn-glow').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.3)'
        });
    });
});
