const burger = document.getElementById('burger');
const menu = document.getElementById('mobile-menu');
const menuClose = document.getElementById('menu-close');

function openMenu() {
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}
function closeMenu() {
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}
burger.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) closeMenu(); });

const statEls = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();
        function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + (p === 1 ? suffix : '');
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        statObserver.unobserve(el);
    });
}, { threshold: 0.4 });
statEls.forEach(el => statObserver.observe(el));

const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

const form = document.getElementById('contact-form');
const statusBox = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

function setError(field, hasError) {
    field.classList.toggle('error', hasError);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const task = document.getElementById('task');
    const consent = document.getElementById('consent');
    const consentField = document.getElementById('consent-field');

    if (!name.value.trim()) { setError(name.closest('.field'), true); valid = false; } else { setError(name.closest('.field'), false); }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value.trim())) { setError(email.closest('.field'), true); valid = false; } else { setError(email.closest('.field'), false); }
    if (!task.value.trim()) { setError(task.closest('.field'), true); valid = false; } else { setError(task.closest('.field'), false); }
    consentField.style.display = consent.checked ? 'none' : 'block';
    if (!consent.checked) { valid = false; }

    if (!valid) {
        statusBox.className = 'form-status error';
        statusBox.textContent = 'Проверьте правильность заполнения полей.';
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем…';
    statusBox.className = 'form-status';

    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить заявку';
        statusBox.className = 'form-status success';
        statusBox.textContent = 'Заявка отправлена. Мы свяжемся с вами в течение рабочего дня.';
        form.reset();
    }, 900);
});