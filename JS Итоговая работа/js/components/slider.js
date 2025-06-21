import { createProductCard } from './productRenderer.js';
import { loadProducts } from './dataLoader.js';

// Функция для фильтрации товаров по свойству goodsOfDay
async function filterGoodsOfDay() {
  const products = await loadProducts();
  return products.filter(product => product.goodsOfDay);
}

// Функция для создания слайдов
async function createSlides() {
  const goodsOfDay = await filterGoodsOfDay();
  const dayProductsList = document.querySelector('.day-products__list.swiper-wrapper');

  if (!dayProductsList) return;

  dayProductsList.innerHTML = '';

  goodsOfDay.forEach(product => {
    const slide = document.createElement('li');
    slide.className = 'day-products__item swiper-slide';
    slide.innerHTML = createProductCard(product);
    dayProductsList.appendChild(slide);
  });
}

// Функция для инициализации слайдера
function initializeSlider() {
  return new Swiper('.day-products__slider', {
    navigation: {
      nextEl: '.day-products__navigation-btn--next',
      prevEl: '.day-products__navigation-btn--prev',
    },
    spaceBetween: 20,
    slidesPerView: 4,
  });
}

export async function setupSlider() {
  await createSlides();
  return initializeSlider();
}