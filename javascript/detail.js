const detailEl = document.querySelector(".detail-section");
let id = window.location.href.split("=").at(-1);
import { countries } from "./javascript/data.js";

let findEl = countries.find((item) => item.id == id);
console.log(findEl);

function UdateDetail(country) {
  detailEl.innerHTML = `  <div class="container detail-container">
          <div class="detail-img">
            <img src="${findEl.flag}" alt="" />
          </div>

          <div class="detail-intro">
            <div class="desc-top">
              <div class="desc-r">
                <h1>${findEl.name}</h1>
                <p>Native Name:<span>${findEl.nativeName}</span></p>
                <p>papulation:<span>${findEl.population}</span></p>
                <p>region:<span>${findEl.region}</span></p>
                <p>sub Region:<span>${findEl.subRegion}</span></p>
                <p>capital:<span>${findEl.capital}</span></p>
              </div>
              <div class="desc-l">
                <p>Top Level Domain:<span>${findEl.topLevelDomain}</span></p>
                <p>Currencies:<span>${findEl.currencies}</span></p>
                <p>Languages:<span>${findEl.languages}</span></p>
              </div>
            </div>
            <div class="desc-bottom">
              <p>Boreder Countries:</p>
              <span>france</span>
              <span>germany</span>
              <span>uzbekistan</span>
            </div>
          </div>
        </div>`;
}

UdateDetail(findEl);
