const burgerBtnOpen = document.querySelector(".header__catalog-btn");
const burgerBtnClose = document.querySelector(".main-menu__close");

burgerBtnOpen.addEventListener(`click`, () => {
  const mainMenu = document.querySelector(".main-menu");
  mainMenu.classList.add(`main-menu--active`);
});

burgerBtnClose.addEventListener(`click`, () => {
  const mainMenuActive = document.querySelector(".main-menu--active");
  mainMenuActive.classList.remove(`main-menu--active`);
});


