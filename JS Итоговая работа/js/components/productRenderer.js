import { applyFilters } from './filterSorter.js';
import { initTooltips } from '../main.js'

const CARDS_PER_PAGE = 6;
let currentPage = 1;
let globalProducts = [];

function createProductCard(product) {
  const formattedNewPrice = product.price.new.toLocaleString("ru-RU");
  const formattedOldPrice = product.price.old.toLocaleString("ru-RU");

  // Создаем содержимое для подсказки
  const tooltipContent = `
    <div class="tooltip-content">
      <p class="tooltip-title">Наличие товара по городам:</p>
      <ul class="tooltip-list">
        <li class="tooltip-item">Москва: <strong>${product.availability.moscow}</strong></li>
        <li class="tooltip-item">Оренбург: <strong>${product.availability.orenburg}</strong></li>
        <li class="tooltip-item">Санкт-Петербург: <strong>${product.availability.saintPetersburg}</strong></li>
      </ul>
    </div>
  `.replace(/'/g, "&apos;").replace(/"/g, "&quot;");

  return `
    <li class="catalog__item">
      <div class="product-card">
        <div class="product-card__visual">
          <img class="product-card__img" src="${product.image}" alt="${product.name}" loading="lazy">
          <div class="product-card__more">
            <a href="#" class="product-card__link btn btn--icon" data-id="${product.id}">
              <span class="btn__text">В корзину</span>
              <svg width="24" height="24" aria-hidden="true">
                <use xlink:href="images/sprite.svg#icon-basket"></use>
              </svg>
            </a>
            <a href="#" class="product-card__link btn btn--secondary">
              <span class="btn__text">Подробнее</span>
            </a>
          </div>
        </div>
        <div class="product-card__info">
          <h2 class="product-card__title">${product.name}</h2>
          <span class="product-card__old">
            <span class="product-card__old-number">${formattedOldPrice}</span>
            <span class="product-card__old-add">₽</span>
          </span>
          <span class="product-card__price">
            <span class="product-card__price-number">${formattedNewPrice}</span>
            <span class="product-card__price-add">₽</span>
          </span>
          <div class="product-card__tooltip">
            <button class="tooltip__btn" data-tippy-content="${tooltipContent}" aria-label="Информация о наличии">
              <svg class="tooltip__icon" width="5" height="10" aria-hidden="true">
                <use xlink:href="images/sprite.svg#icon-i"></use>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </li>
  `;
}

function renderProducts(products, page = 1) {
  globalProducts = products;
  const catalogList = document.querySelector(".catalog__list");
  const paginationContainer = document.querySelector(".catalog__pagination");
  
  if (!catalogList) return;

  currentPage = page;

  if (paginationContainer) {
    const startIndex = (page - 1) * CARDS_PER_PAGE;
    const endIndex = startIndex + CARDS_PER_PAGE;
    const paginatedProducts = products.slice(startIndex, endIndex);
    
    catalogList.innerHTML = paginatedProducts
      .map(product => createProductCard(product))
      .join('');
    
    renderPagination(products.length, page, paginationContainer);
  } else {
    catalogList.innerHTML = products
      .map(product => createProductCard(product))
      .join('');
  }

  // Инициализация подсказок после рендера
  setTimeout(() => {
    initTooltips();
  }, 100);
}

function renderPagination(totalItems, currentPage, container) {
  const totalPages = Math.ceil(totalItems / CARDS_PER_PAGE);
  
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let paginationHTML = '';
  for (let i = 1; i <= totalPages; i++) {
    const activeClass = i === currentPage ? ' catalog__pagination-link--active' : '';
    paginationHTML += `
      <li class="catalog__pagination-item">
        <button class="catalog__pagination-link${activeClass}" data-page="${i}">${i}</button>
      </li>
    `;
  }
  
  container.innerHTML = paginationHTML;
}

function setupPagination() {
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('catalog__pagination-link')) {
      e.preventDefault();
      const page = parseInt(e.target.dataset.page);
      if (page !== currentPage) {
        const filteredProducts = applyFilters(globalProducts);
        renderProducts(filteredProducts, page);
      }
    }
  });
}

export { renderProducts, createProductCard, setupPagination };