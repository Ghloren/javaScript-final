let basket = [];

function addToBasket(product) {
  basket.push(product);
  updateBasketCount();
  renderBasket();
}

function removeFromBasket(index) {
  basket.splice(index, 1);
  updateBasketCount();
  renderBasket();
}

function updateBasketCount() {
  const basketCountElement = document.querySelector(".header__user-count");
  if (basketCountElement) {
    basketCountElement.textContent = basket.length;
  }
}

function renderBasket() {
  const basketListElement = document.querySelector(".basket__list");
  const emptyBlock = document.querySelector(".basket__empty-block");
  const checkoutButton = document.querySelector(".basket__link");

  if (!basketListElement) return;

  basketListElement.innerHTML = "";

  if (basket.length === 0) {
    if (emptyBlock) emptyBlock.style.display = "block";
    if (checkoutButton) checkoutButton.style.display = "none";
  } else {
    if (emptyBlock) emptyBlock.style.display = "none";
    if (checkoutButton) checkoutButton.style.display = "flex";

    basket.forEach((product, index) => {
      const basketItemElement = document.createElement("li");
      basketItemElement.className = "basket__item";
      basketItemElement.innerHTML = `
        <div class="basket__img">
          <img src="${product.image}" alt="${product.name}" height="60" width="60">
        </div>
        <span class="basket__name">${product.name}</span>
        <span class="basket__price">${product.price.new.toLocaleString("ru-RU")} руб</span>
        <button class="basket__item-close" type="button" data-index="${index}">
          <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
            <use xlink:href="images/sprite.svg#icon-close"></use>
          </svg>
        </button>
      `;
      basketListElement.appendChild(basketItemElement);
    });
  }
}

export { basket, addToBasket, removeFromBasket, updateBasketCount, renderBasket };
