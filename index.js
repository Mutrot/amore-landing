// телефон, копируется по клику
const PHONE_NUMBER = '+7 (000) 123-45-67';

// открытие и закрытие мобильного меню
const menu = document.querySelector('.menu');
const menuToggle = document.querySelector('.menu__toggle');

menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('menu--open');
  menuToggle.classList.toggle('menu__toggle--active', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

// клик по ссылке или телефону в открытом меню закрывает его
menu.addEventListener('click', (event) => {
  if (!menu.classList.contains('menu--open')) {
    return;
  }
  if (event.target.closest('a')) {
    menu.classList.remove('menu--open');
    menuToggle.classList.remove('menu__toggle--active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Открыть меню');
  }
});

// фильтр пицц: показывает только карточки выбранной категории
const tabButtons = document.querySelectorAll('[data-filter]');
const catalogItems = document.querySelectorAll('.catalog__item');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((other) => {
      other.classList.remove('catalog__tab-button--active');
    });
    button.classList.add('catalog__tab-button--active');

    const filter = button.getAttribute('data-filter');
    catalogItems.forEach((item) => {
      const categories = item.getAttribute('data-category').split(' ');
      const isMatch = filter === 'all' || categories.includes(filter);
      item.classList.toggle('catalog__item--hidden', !isMatch);
    });
  });
});

// копирует номер и показывает "Скопировано!"
const copyPhone = (link) => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(PHONE_NUMBER).then(() => {
      showCopied(link);
    }, () => {
      copyPhoneFallback();
      showCopied(link);
    });
  } else {
    copyPhoneFallback();
    showCopied(link);
  }
};

// запасной способ копирования, работает даже когда сайт открыт с диска
const copyPhoneFallback = () => {
  const textarea = document.createElement('textarea');
  textarea.value = PHONE_NUMBER;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
};

// меняет текст ссылки на "Скопировано!" и через 1.5 сек возвращает назад
const showCopied = (link) => {
  const originalText = link.textContent;
  link.textContent = 'Скопировано!';
  setTimeout(() => {
    link.textContent = originalText;
  }, 1500);
};

// клик по телефону: на компе номер копируется, на телефоне открывается звонилка
const phoneLinks = document.querySelectorAll('[data-phone]');

phoneLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouchDevice) {
      event.preventDefault();
      copyPhone(link);
    }
  });
});

// открытие формы заказа с названием выбранной пиццы
const orderButtons = document.querySelectorAll('[data-order]');
const modal = document.querySelector('.modal');
const modalPizza = document.querySelector('.modal__pizza');
const orderForm = document.querySelector('.order-form');
const successMessage = document.querySelector('.order-form__success');

orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    orderForm.hidden = false;
    successMessage.hidden = true;
    orderForm.reset();

    // показывает название выбранной пиццы, если оно передано
    const pizzaName = button.getAttribute('data-pizza');
    if (pizzaName) {
      modalPizza.textContent = 'Вы заказываете: ' + pizzaName;
      modalPizza.hidden = false;
    } else {
      modalPizza.hidden = true;
    }

    modal.showModal();
    orderForm.querySelector('.order-form__input').focus();
  });
});

// закрыть модалку крестиком
document.querySelector('.modal__close').addEventListener('click', () => {
  modal.close();
});

// клик мимо окна тоже закрывает
modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

// после отправки вместо формы показывается "Заказ принят!"
orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  orderForm.hidden = true;
  successMessage.hidden = false;
});