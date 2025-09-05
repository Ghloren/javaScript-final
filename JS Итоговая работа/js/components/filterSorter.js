function updateTypeCounters(products) {
  const typeCounts = {
    pendant: 0,
    ceiling: 0,
    overhead: 0,
    point: 0,
    nightlights: 0,
  };

  products.forEach((product) => {
    product.type.forEach((type) => {
      if (typeCounts[type] !== undefined) {
        typeCounts[type]++;
      }
    });
  });

  for (const [type, count] of Object.entries(typeCounts)) {
    const counterElement = document.querySelector(
      `.custom-checkbox--${type} .custom-checkbox__count`
    );
    if (counterElement) {
      counterElement.textContent = count;
    }
  }
}

function applyFilters(products) {
  const filteredByType = filterByType(products);
  const filteredByStock = filterByStock(filteredByType);
  const sortedProducts = sortProducts(filteredByStock);

  return sortedProducts;
}

function filterByStock(products) {
  const selectedStatus = document.querySelector(
    'input[name="status"]:checked'
  ).value;
  const currentCity = document
    .querySelector(".location__city-name")
    .textContent.trim();

  if (selectedStatus === "all-item") return products;

  return products.filter((product) => {
    const cityKey = getCityKey(currentCity);
    return product.availability[cityKey] > 0;
  });
}

function getCityKey(cityName) {
  const cities = {
    Москва: "moscow",
    Оренбург: "orenburg",
    "Санкт-Петербург": "saintPetersburg",
  };
  return cities[cityName];
}

function sortProducts(products) {
  const sortValue = document.querySelector(".catalog__sort-select").value;

  switch (sortValue) {
    case "price-min":
      return [...products].sort((a, b) => a.price.new - b.price.new);
    case "price-max":
      return [...products].sort((a, b) => b.price.new - a.price.new);
    case "rating-max":
      return [...products].sort((a, b) => b.rating - a.rating);
    default:
      return products;
  }
}

function filterByType(products) {
  const checkedTypes = Array.from(
    document.querySelectorAll(".custom-checkbox__field:checked")
  ).map((checkbox) => checkbox.value);

  if (checkedTypes.length === 0) return products;

  return products.filter((product) =>
    product.type.some((type) => checkedTypes.includes(type))
  );
}

export { updateTypeCounters, applyFilters };

