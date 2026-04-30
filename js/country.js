import countries from "./data.js";

const CountriesWrap = document.querySelector(".countires-list");

countries.forEach((country) => {
  CountriesWrap.innerHTML += `<div class="country">
            <img src="${country.image}" alt="germany png" />
            <div class="country-intro">
              <h3>${country.name}</h3>
              <p>Population:<span> ${country.population}</span></p>
              <p>Region:<span> ${country.region}</span></p>
              <p>Capital:<span>${country.capital}</span></p>
            </div>
          </div>`;
});
