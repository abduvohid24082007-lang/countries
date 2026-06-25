import { countries } from "./data.js";

const wrapperEl = document.querySelector(".cards");

// function uptadeul() {
//   countries.forEach((item) => {
//     wrapperEl.innerHTML += `   <div class="card">
//           <img
//             class="card__flag"
//             src="./img/flag-germany.svg"
//             alt="Germany flag"
//           />
//           <div class="card__body">
//             <h2 class="card__name">Germany</h2>
//             <p class="card__info"><strong>Population:</strong> 81,770,900</p>
//             <p class="card__info"><strong>Region:</strong> Europe</p>
//             <p class="card__info"><strong>Capital:</strong> Berlin</p>
//           </div>
//         </div>`;
//   });
// }
// uptadeul();

function updateUl() {
  countries.forEach((item) => {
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

updateUl();
