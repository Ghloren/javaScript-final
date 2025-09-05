let allProducts = [];

async function loadProducts() {
  try {
    const response = await fetch("./data/data.json");
    allProducts = await response.json();
    return allProducts;
  } catch (error) {
    console.error(`Ошибка загрузки: `, error);
  }
}

export { allProducts, loadProducts };