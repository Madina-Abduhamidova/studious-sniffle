import { countries } from "../data/data.js";
let countriesEl = document.querySelector(`.countries`);
let filterEl = document.querySelector(`#region`);
let searchEl = document.querySelector(`#search`);

function countryCard(arr) {
  countriesEl.innerHTML = "";
  arr.forEach((item) => {
    let { name, flag, capital, population, region } = item;
    countriesEl.innerHTML += `
    <article class="country-card">

        <img
          src="${flag}"
          alt="Flag"
          class="country-card__flag"
        />
        <div class="country-card__body">
          <h2 class="country-card__title"> ${name}</h2>
          <ul class="country-card__info">
            <li><span>Population:</span> ${population}</li>
            <li><span>Region:</span> ${region}</li>
            <li><span>Capital:</span> ${capital}</li>
          </ul>
        </div> 

    </article>`;
  });
}
countryCard(countries);
searchEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    let search = e.target.value.toLowerCase();

    let filtred = countries.filter((item) =>
      item.name.toLowerCase().includes(search),
    );
    countryCard(filtred);
  }
});
filterEl.addEventListener("change", (e) => {
  let region = e.target.value;
  if (!region.includes("All")) {
    let filtredReg = countries.filter((item) => item.region.includes(region));
    countryCard(filtredReg);
  } else {
    countryCard(countries);
  }
});

let lightBtn = document.querySelector(".btnlight");
let darkBtn = document.querySelector(".btndark");

let mode = localStorage.getItem("mode") || "light";

if (mode == "light") {
  document.body.classList.remove("darkmode");
  lightBtn.classList.add("hidden");
  darkBtn.classList.remove("hidden");
} else if (mode == "dark") {
  document.body.classList.add("darkmode");
  lightBtn.classList.remove("hidden");
  darkBtn.classList.add("hidden");
}

darkBtn.addEventListener("click", () => {
  document.body.classList.add("darkmode");
  localStorage.setItem("mode", "dark");

  lightBtn.classList.remove("hidden");
  darkBtn.classList.add("hidden");
});

lightBtn.addEventListener("click", () => {
  document.body.classList.remove("darkmode");
  localStorage.setItem("mode", "light");

  lightBtn.classList.add("hidden");
  darkBtn.classList.remove("hidden");
});
