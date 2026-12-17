
// =================================
// MOBILE MENU
// =================================

const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

if (burger && nav) {
    burger.addEventListener('click', () => {
        const isActive = nav.classList.toggle('active');

        burger.classList.toggle('active', isActive);
        burger.setAttribute('aria-expanded', String(isActive));
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            burger.classList.remove('active');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
}

// =================================
// CONTACT FORM
// =================================


 // =================================
 // CONTACT FORM + WHEEL ANIMATION
 // =================================


const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');
const submitButton = document.getElementById('submitButton');

if (form && message && submitButton) {
    const buttonLabel = submitButton.querySelector('.button-label');

    let isAnimating = false;

    form.addEventListener('submit', event => {
        event.preventDefault();

        if (isAnimating) return;

        isAnimating = true;

        // Запускаем прокат колеса
        submitButton.classList.remove('is-driving');
        void submitButton.offsetWidth;
        submitButton.classList.add('is-driving');

        message.textContent = '';

        setTimeout(() => {
            submitButton.classList.remove('is-driving');

            buttonLabel.textContent = 'Заявка готова!';

            message.textContent =
                'Форма пока не подключена к отправке.';

            setTimeout(() => {
                buttonLabel.textContent = 'Отправить заявку';
                isAnimating = false;
            }, 1600);

        }, 1150);
    });
}


// =================================
// SCROLL REVEAL
// =================================

const revealElements = document.querySelectorAll(
    '.about-grid > *, .course-card, .advantage, .cta-inner, .contacts-grid > *'
);

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach((element, index) => {
        element.classList.add('reveal');
        element.style.transitionDelay = `${(index % 4) * 100}ms`;
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add('visible');
    });
}


