import { countries } from "./data.js";

const dorkEl = document.querySelector(".dark-mode-btn");
const serachEl = document.querySelector(".search-box__input");
const wrapperEl = document.querySelector(".cards");
const slelectEl = document.querySelector(".select");

console.log(window);

window.goDtail = function (id) {
  window.location.href = `http://127.0.0.1:5500/detail.html?id=${id}`;
};

dorkEl.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function updateUl(arr) {
  wrapperEl.innerHTML = "";
  arr.forEach((item) => {
    const { name, population, region, capital, flag, id } = item;
    wrapperEl.innerHTML += `
      <div class="card">
        <img
          class="card__flag"
          src="${item.flag}"
          alt="${item.name} flag"
        />
        <div onclick="goDtail(${id})" class="card__body">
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

slelectEl.addEventListener("change", (e) => {
  let selectVal = e.target.value;
  const inputVAle = e.target.value;
  if (selectVal === "region") {
    updateUl(countries);
  } else {
    const newcount = countries.filter((item) => {
      if (
        item.region.toLocaleLowerCase().includes(selectVal.toLocaleLowerCase())
      ) {
        return item;
      }
    });
    updateUl(newcount);
  }
});
