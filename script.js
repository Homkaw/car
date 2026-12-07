
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

// Мобильное меню
burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    burger.classList.toggle('active');
});

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.classList.remove('active');
    });
});

// Форма заявки
const form = document.getElementById('contactForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    message.textContent = 'Форма пока не подключена к отправке. Позвоните нам или напишите в мессенджер.';
});
