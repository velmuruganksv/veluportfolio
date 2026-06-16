/*=============== FLOATING PARTICLES ===============*/
(function () {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    });

    const isDark = () => !document.body.classList.contains('light-theme');

    const PARTICLE_COUNT = 90;

    class Particle {
        constructor() { this.reset(true); }
        reset(init) {
            this.x = Math.random() * W;
            this.y = init ? Math.random() * H : H + 10;
            this.r = Math.random() * 2.2 + 0.5;
            this.speedY = -(Math.random() * 0.5 + 0.2);
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.alpha = Math.random() * 0.5 + 0.15;
            this.fadeDir = Math.random() > 0.5 ? 1 : -1;
            this.fadeSpeed = Math.random() * 0.003 + 0.001;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha += this.fadeDir * this.fadeSpeed;
            if (this.alpha > 0.65 || this.alpha < 0.05) this.fadeDir *= -1;
            if (this.y < -10) this.reset(false);
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = isDark() ? '#a78bfa' : '#7c5cff';
            ctx.fill();
            ctx.restore();
        }
    }

    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

    /* Connection lines */
    function drawConnections() {
        const maxDist = 120;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < maxDist) {
                    ctx.save();
                    ctx.globalAlpha = (1 - dist / maxDist) * 0.12;
                    ctx.strokeStyle = isDark() ? '#7c5cff' : '#5b3fe0';
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(animate);
    }
    animate();
})();


/*=============== SHOW / HIDE MENU ===============*/
const navMenu   = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
}

const navLinks = document.querySelectorAll('.nav__link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
});


/*=============== ACTIVE NAV LINK ON SCROLL ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop    = section.offsetTop - 80;
        const sectionId     = section.getAttribute('id');
        const navLink       = document.querySelector(`.nav__menu a[href="#${sectionId}"]`);
        if (!navLink) return;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLink.classList.add('active');
        } else {
            navLink.classList.remove('active');
        }
    });
}
window.addEventListener('scroll', scrollActive);


/*=============== HEADER SHADOW ===============*/
const header = document.querySelector('.l-header');
function scrollHeader() {
    if (window.scrollY >= 50) {
        header.style.boxShadow = '0 4px 24px rgba(124,92,255,0.15)';
    } else {
        header.style.boxShadow = 'none';
    }
}
window.addEventListener('scroll', scrollHeader);


/*=============== DARK / LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-toggle');
const lightTheme  = 'light-theme';
const iconSun     = 'bx-sun';

const savedTheme = localStorage.getItem('selected-theme');
const savedIcon  = localStorage.getItem('selected-icon');

if (savedTheme) {
    document.body.classList[savedTheme === 'light' ? 'add' : 'remove'](lightTheme);
    if (themeButton) {
        themeButton.classList[savedIcon === iconSun ? 'add' : 'remove'](iconSun);
    }
}

if (themeButton) {
    themeButton.addEventListener('click', () => {
        document.body.classList.toggle(lightTheme);
        themeButton.classList.toggle(iconSun);
        localStorage.setItem('selected-theme', document.body.classList.contains(lightTheme) ? 'light' : 'dark');
        localStorage.setItem('selected-icon',  themeButton.classList.contains(iconSun) ? 'bx-sun' : 'bx-moon');
    });
}


/*=============== SCROLL REVEAL ANIMATIONS ===============*/
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'bottom',
        distance: '50px',
        duration: 900,
        delay: 150,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        reset: false
    });

    sr.reveal('.home__data',        { origin: 'left' });
    sr.reveal('.home__img',         { origin: 'right', delay: 300 });

    sr.reveal('.about__img',        { origin: 'left' });
    sr.reveal('.about__subtitle, .about__text', { origin: 'right', interval: 120 });

    sr.reveal('.highlight__card',   { interval: 120 });
    sr.reveal('.timeline__item',    { interval: 180 });
    sr.reveal('.skills__intro');
    sr.reveal('.skills__marquee-wrapper', { delay: 200 });
    sr.reveal('.project__card',     { interval: 150 });
    sr.reveal('.contact__description');
    sr.reveal('.contact__input',    { interval: 100 });
    sr.reveal('.button--send',      { delay: 200 });
    sr.reveal('.footer__title, .footer__subtitle, .footer__quote', { interval: 120 });
    sr.reveal('.footer__icon',      { interval: 100 });
}


/*=============== INIT =====*/
scrollActive();
scrollHeader();
