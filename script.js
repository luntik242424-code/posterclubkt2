// Мобильное меню.
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');

function closeMenu() {
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
}

menuButton.addEventListener('click', function () {
  const isOpen = menu.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

document.querySelectorAll('.menu a').forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});

document.addEventListener('click', function (event) {
  if (!event.target.closest('.header')) closeMenu();
});

window.addEventListener('resize', function () {
  if (window.innerWidth > 800) closeMenu();
});

// На компьютере переворот также задан через :hover в CSS.
const cards = document.querySelectorAll('.poster-card');
cards.forEach(function (card) {
  const title = card.getAttribute('aria-label').split(':')[0];
  card.addEventListener('click', function () {
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', String(flipped));
    card.setAttribute('aria-label', title + (flipped ? ': показать изображение' : ': показать описание'));
  });
  card.addEventListener('mouseleave', function () {
    card.classList.remove('is-flipped');
    card.setAttribute('aria-pressed', 'false');
    card.setAttribute('aria-label', title + ': показать описание');
  });
});

// Кнопки переключают один из трёх слайдов по кругу.
const slides = document.querySelectorAll('.slide');
const slideTitle = document.querySelector('#slide-title');
const slideDescription = document.querySelector('#slide-description');
const slideCount = document.querySelector('#slide-count');
const titles = ['FORM', 'NIGHT', 'MOTION'];
const descriptions = ['Тёплый акцент для светлой стены.', 'Немного ночного города у тебя дома.', 'Свой ритм в привычном пространстве.'];
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach(function (slide, i) {
    slide.hidden = i !== currentSlide;
  });
  slideTitle.textContent = titles[currentSlide];
  slideDescription.textContent = descriptions[currentSlide];
  slideCount.textContent = (currentSlide + 1) + ' / ' + slides.length;
}

document.querySelector('#next').addEventListener('click', function () { showSlide(currentSlide + 1); });
document.querySelector('#prev').addEventListener('click', function () { showSlide(currentSlide - 1); });

const calculator = document.querySelector('#calculator');
const quantity = document.querySelector('#quantity');
const calcError = document.querySelector('#calc-error');
const total = document.querySelector('#total');
const price = 690;

calculator.addEventListener('submit', function (event) {
  event.preventDefault();
  const count = Number(quantity.value);
  if (!Number.isSafeInteger(count) || count <= 0 || !Number.isSafeInteger(count * price)) {
    calcError.textContent = 'Введи положительное целое число. Количество не должно быть слишком большим.';
    quantity.setAttribute('aria-invalid', 'true');
    total.textContent = 'Не рассчитано';
    quantity.focus();
    return;
  }
  calcError.textContent = '';
  quantity.removeAttribute('aria-invalid');
  total.textContent = (count * price).toLocaleString('ru-RU') + ' ₽';
});

// Перед открытием ответа закрываем все вопросы.
const faqButtons = document.querySelectorAll('.faq-button');
faqButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    faqButtons.forEach(function (item) {
      item.setAttribute('aria-expanded', 'false');
      document.getElementById(item.getAttribute('aria-controls')).hidden = true;
    });
    if (!wasOpen) {
      button.setAttribute('aria-expanded', 'true');
      document.getElementById(button.getAttribute('aria-controls')).hidden = false;
    }
  });
});

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const formMessage = document.querySelector('#form-message');

nameInput.addEventListener('input', function () { nameInput.setCustomValidity(''); });
contactForm.addEventListener('input', function () { formMessage.textContent = ''; });
contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  if (!nameInput.value.trim()) {
    nameInput.setCustomValidity('Введи имя, а не только пробелы.');
    nameInput.reportValidity();
    return;
  }
  formMessage.textContent = 'Данные проверены. Это демонстрационная форма: реальная отправка не подключена. Данные никуда не отправлены.';
});
