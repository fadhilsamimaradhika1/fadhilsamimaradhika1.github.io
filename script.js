// Hamburger menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}
// Tutup menu saat klik link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Navbar transparan saat scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = document.documentElement.getAttribute('data-theme') === 'dark' ? 'rgba(11,18,32,0.95)' : 'rgba(255,255,255,0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--bg-color)';
        navbar.style.backdropFilter = 'none';
    }
});

// Dark mode toggle
const toggleBtn = document.getElementById('themeToggle');
if (toggleBtn) {
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    const updateLabel = () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        toggleBtn.querySelector('.theme-label').textContent = isDark ? 'Light' : 'Dark';
    };
    updateLabel();
    toggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        updateLabel();
    });
}

// Animasi skill bar saat muncul
const skillBars = document.querySelectorAll('.skill-progress');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skill = entry.target.getAttribute('data-skill');
            entry.target.style.width = skill + '%';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
skillBars.forEach(bar => observer.observe(bar));

// Tombol back to top
const backBtn = document.createElement('button');
backBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backBtn.className = 'back-to-top';
document.body.appendChild(backBtn);
window.addEventListener('scroll', () => {
    backBtn.style.opacity = window.scrollY > 300 ? '1' : '0';
    backBtn.style.visibility = window.scrollY > 300 ? 'visible' : 'hidden';
});
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Copyright dinamis
const year = new Date().getFullYear();
const footer = document.createElement('p');
footer.innerHTML = `&copy; ${year} ITTS - (Institut Teknologi Tangerang Selatan) All rights reserved.`;
footer.style.cssText = 'text-align:center; padding:2rem; color:var(--text-light); background:var(--bg-secondary); margin-top:2rem;';
document.body.appendChild(footer);

// Inisialisasi Formspree dengan endpoint Anda
window.formspree = window.formspree || function() { (formspree.q = formspree.q || []).push(arguments); };
formspree('initForm', { formElement: '#contact-form', formId: 'xqenwkov' });   // ← endpoint Anda

console.log('Portfolio siap!');