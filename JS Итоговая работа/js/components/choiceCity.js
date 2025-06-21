const cityBtn = document.querySelector(".location__city");
const cityName = document.querySelector(".location__city-name");
const cityList = document.querySelector(".location__sublist");

cityBtn.addEventListener(`click`, () => {
  cityBtn.classList.toggle(`location__city--active`);
});

cityList.addEventListener("click", (choice) => {
  if (choice.target.classList.contains("location__sublink")) {
    const selectedCity = choice.target.textContent;

    cityName.textContent = selectedCity;
    cityBtn.classList.remove("location__city--active");
    localStorage.setItem("selectedCity", selectedCity);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const savedCity = localStorage.getItem("selectedCity");
  if (savedCity) {
    cityName.textContent = savedCity;
  }
});
