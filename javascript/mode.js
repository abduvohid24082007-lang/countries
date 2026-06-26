import { countries } from "./data.js";

const dorkEl = document.querySelector(".dark-mode-btn");
const serachEl = document.querySelector(".search-box__input");
const wrapperEl = document.querySelector(".cards");

dorkEl.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function updateUl(arr) {
  wrapperEl.innerHTML = "";
  arr.forEach((item) => {
    wrapperEl.innerHTML += `
      <div class="card">
        <img
          class="card__flag"
          src="${item.flag}"
          alt="${item.name} flag"
        />
        <div class="card__body">
          <h2 class="card__name">${item.name}</h2>
          <p class="card__info"><strong>Population:</strong> ${item.population.toLocaleString()}</p>
          <p class="card__info"><strong>Region:</strong> ${item.region}</p>
          <p class="card__info"><strong>Capital:</strong> ${item.capital}</p>
        </div>
      </div>`;
  });
}

updateUl(countries);

serachEl.addEventListener("input", (e) => {
  const inputVAle = e.target.value;
  const newcount = countries.filter((item) => {
    if (item.name.toLocaleLowerCase().includes(inputVAle.toLocaleLowerCase())) {
      return item;
    }
  });
  updateUl(newcount);
});
