import "./components/burger.js";
import "./components/choiceCity.js";
import "./components/validation.js";
import { loadProducts, allProducts } from './components/dataLoader.js';
import { renderProducts, createProductCard, setupPagination } from './components/productRenderer.js';
import { basket, addToBasket, removeFromBasket, renderBasket, updateBasketCount } from './components/basketManager.js';
import { updateTypeCounters, applyFilters } from './components/filterSorter.js';
import { setupSlider } from './components/slider.js';

export function initTooltips() {
  tippy('.tooltip__btn', {
    allowHTML: true,
    placement: 'top',
    theme: 'light',
    animation: 'fade',
    interactive: true,
    appendTo: document.body,
    maxWidth: 250,
    delay: [100, 0],
    onShow(instance) {
      if (!instance.content) {
        const content = instance.reference.getAttribute('data-tippy-content');
        if (content) {
          instance.setContent(content);
        }
      }
    }
  });
}

// Обработчик кнопок "В корзину"
function setupAddToCartHandlers() {
  document.addEventListener("click", (event) => {
    if (event.target.closest(".product-card__link.btn--icon")) {
      event.preventDefault();
      const productId = event.target.closest(".product-card__link.btn--icon").getAttribute("data-id");
      const product = allProducts.find((p) => p.id == productId);
      if (product) {
        addToBasket(product);
        renderBasket();
      }
    }
  });
}

// Удаление из корзины
function setupRemoveFromCartHandlers() {
  document.addEventListener("click", (event) => {
    if (event.target.closest(".basket__item-close")) {
      const index = event.target.closest(".basket__item-close").dataset.index;
      removeFromBasket(index);
      renderBasket();
    }
  });
}

// Оформление заказа
function setupCheckoutHandler() {
  document.addEventListener("click", (event) => {
    if (event.target.closest(".basket__link")) {
      event.preventDefault();
      if (basket.length > 0) {
        window.location.href = "checkout.html";
      }
    }
  });
}

// Коризна
function setupBasketToggle() {
  const basketBtnOpen = document.querySelector(".header__user-btn");
  if (basketBtnOpen) {
    basketBtnOpen.addEventListener('click', () => {
      const headerBasket = document.querySelector(".basket");
      if (headerBasket) {
        headerBasket.classList.toggle('basket--active');
        renderBasket();
      }
    });
  }
}

// Аккордеон
function initAccordion() {
  const accordionBtns = document.querySelectorAll(".accordion__btn");
  accordionBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.currentTarget.classList.toggle("accordion__btn--active");
      const content = e.currentTarget.nextElementSibling;
      content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
    });
  });
}

// Фильтры
function setupFilters(products) {
  const filterForm = document.querySelector(".catalog-form");
  const sortSelect = document.querySelector(".catalog__sort-select");

  if (filterForm) {
    filterForm.addEventListener('change', () => {
      const filteredProducts = applyFilters(products);
      renderProducts(filteredProducts);
      updateTypeCounters(filteredProducts);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const filteredProducts = applyFilters(products);
      renderProducts(filteredProducts);
      updateTypeCounters(filteredProducts);
    });
  }
}

// Функция инициализации
async function initApp() {
  try {

    const products = await loadProducts();
    

    renderProducts(products);
    updateTypeCounters(products);
    setupPagination();
    

    const dayProductsContainer = document.querySelector(".day-products__list");
    if (dayProductsContainer) {
      dayProductsContainer.innerHTML = products.slice(0, 6)
        .map((product) => createProductCard(product))
        .join("");
    }


    await setupSlider();
    initTooltips();
    setupAddToCartHandlers();
    setupRemoveFromCartHandlers();
    setupCheckoutHandler();
    setupBasketToggle();
    initAccordion();
    setupFilters(products);

    updateBasketCount();
    renderBasket();
  } catch (error) {
    console.error('Error initializing app:', error);
  }
}


window.addEventListener("DOMContentLoaded", initApp);