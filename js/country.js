import countries from "./data.js";

const CountriesWrap = document.querySelector(".countires-list");

const searchInput = document.querySelector("#search-input");
const selectEl = document.querySelector("#region-filter");

function updateUI(countryArr) {
  CountriesWrap.innerHTML = "";

  countryArr.forEach((country) => {
    CountriesWrap.innerHTML += `
      <div class="country">
        <img src="${country.image}" alt="${country.name}" />
        <div class="country-intro">
          <h3>${country.name}</h3>
          <p>Population:<span> ${country.population}</span></p>
          <p>Region:<span> ${country.region}</span></p>
          <p>Capital:<span>${country.capital}</span></p>
        </div>
      </div>
    `;
  });
}

const noData = document.createElement("h1");
noData.textContent = "No Data...";
noData.classList.add("no-data");

updateUI(countries);

searchInput.addEventListener("input", (e) => {
  let inputVal = e.target.value;

  if (inputVal.length) {
    let findCountry = countries.find((item) => {
      return item.name.toLowerCase().includes(inputVal.trim().toLowerCase());
    });

    if (findCountry) {
      updateUI([findCountry]);
    } else {
      CountriesWrap.innerHTML = "";
      CountriesWrap.appendChild(noData);
    }
  } else {
    updateUI(countries);
  }
});

selectEl.addEventListener("change", (e) => {
  let regionInput = e.target.value;

  searchInput.value = "";

  if (regionInput.toLowerCase() === "all") {
    updateUI(countries);
  } else {
    let filterArr = countries.filter((item) => {
      return item.region.toLowerCase() === regionInput.toLowerCase();
    });

    if (filterArr.length > 0) {
      updateUI(filterArr);
    } else {
      CountriesWrap.innerHTML = `<h1 class="not-found">No Data found</h1>`;
    }
  }
});
