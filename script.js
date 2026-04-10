// --- 1. REMOVER PRELOADER ---
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 1500);
    }, 2000);
});

// --- 2. CURSOR CUSTOMIZADO ---
const cursor = document.getElementById('cursor');
const hoverTargets = document.querySelectorAll('.hover-target');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    target.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// --- 3. MAGNETIC BUTTONS (Efeito desativado a pedido do usuário) ---
const magneticBtns = document.querySelectorAll('.magnetic-btn-wrapper .btn-forge');
// magneticBtns.forEach(btn => {
//     btn.addEventListener('mousemove', function(e) {
//         let x = e.offsetX;
//         let y = e.offsetY;
//         let pWidth = this.clientWidth;
//         let pHeight = this.clientHeight;
//         let transX = (x - pWidth/2);
//         let transY = (y - pHeight/2);
//         btn.style.transform = `translate(${transX * 0.3}px, ${transY * 0.5}px)`;
//     });
//     btn.addEventListener('mouseleave', function() {
//         btn.style.transform = `translate(0px, 0px)`;
//     });
// });

// --- 4. SCROLL REVEAL (INTERSECTION OBSERVER) ---
const reveals = document.querySelectorAll('.reveal');
const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
    });
}, revealOptions);
reveals.forEach(reveal => revealOnScroll.observe(reveal));

// --- 5. COUNTER ANIMATION (STATS) ---
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();

        function updateCount(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased);
            if (progress < 1) requestAnimationFrame(updateCount);
        }
        requestAnimationFrame(updateCount);
        counterObserver.unobserve(el);
    });
}, { threshold: 0.5 });
statNumbers.forEach(num => counterObserver.observe(num));

// --- 6. MENU MOBILE ---
const menuToggle = document.getElementById('menuToggle');
const sideNav = document.getElementById('sideNav');

if (menuToggle && sideNav) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        sideNav.classList.toggle('open');
        document.body.style.overflow = sideNav.classList.contains('open') ? 'hidden' : '';
    });

    sideNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            sideNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// --- 7. FORM SUBMIT (PREVENÇÃO) ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('.btn-forge');
        const originalText = btn.textContent;
        btn.textContent = 'FORJANDO...';
        btn.style.pointerEvents = 'none';
        setTimeout(() => {
            btn.textContent = 'ENVIADO ✓';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.pointerEvents = '';
                contactForm.reset();
            }, 2000);
        }, 1500);
    });
}

// --- 8. PARALLAX SUTIL NO HERO ---
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = 1 - scrolled / window.innerHeight;
    }
});

// --- 9. MOTOR DE PARTÍCULAS CANVAS (AS BRASAS) ---
const canvas = document.getElementById('canvas-embers');
const ctx = canvas.getContext('2d');
let particlesArray = [];

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = { x: null, y: null, radius: 100 };
window.addEventListener('mousemove', (event) => {
    mouse.x = event.x; mouse.y = event.y;
});

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x; this.y = y;
        this.directionX = directionX; this.directionY = directionY;
        this.size = size; this.color = color;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 25;
        ctx.shadowColor = '#ff6600';
        ctx.fill();
    }
    update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx*dx + dy*dy);
        if (distance < mouse.radius) {
            this.x -= dx/10;
            this.y -= dy/10;
        }

        this.y -= this.directionY;
        this.x += this.directionX;

        if (this.y < 0 - this.size) {
            this.y = canvas.height + this.size;
            this.x = Math.random() * canvas.width;
        }
        this.draw();
    }
}

function initParticles() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 10000;
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 3) + 1;
        let x = Math.random() * innerWidth;
        let y = Math.random() * innerHeight;
        let directionX = (Math.random() * 1.5) - 0.75;
        let directionY = (Math.random() * 3) + 1;
        let color = `rgba(255, ${Math.random() * 100 + 50}, 0, ${Math.random() * 0.5 + 0.5})`;
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
}

window.addEventListener('resize', () => {
    canvas.width = innerWidth; canvas.height = innerHeight;
    initParticles();
});

initParticles();
animateParticles();
