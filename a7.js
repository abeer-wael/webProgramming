const API_KEY = "56b2e72d9d99060c5a083cd72f02ae04";

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

function createWeatherCache() {
    const cache = {};

    return async function (city) {
        const key = city.toLowerCase();

        if (cache[key]) {
            return cache[key];
        }

        const url = "https://api.openweathermap.org/data/2.5/weather?q=" +
            encodeURIComponent(city) + "&appid=" + API_KEY;
        const response = await fetch(url);

        if (response.status === 404) {
            throw new Error("City not found.");
        }
        if (response.status === 401) {
            throw new Error("API key is not valid.");
        }
        if (!response.ok) {
            throw new Error("Something went wrong, try again.");
        }

        const data = await response.json();
        cache[key] = data; 
        return data;
    };
}

const getWeather = createWeatherCache();

searchBtn.addEventListener("click", async function () {
    const city = cityInput.value.trim();
    result.innerHTML = "";
    result.classList.remove("error");

    if (city === "") {
        result.textContent = "Please enter a city name.";
        result.classList.add("error");
        return;
    }

    loading.classList.remove("hidden");

    try {
        const data = await getWeather(city);
        const celsius = data.main.temp - 273.15;

        result.innerHTML =
            "<h3>" + data.name + "</h3>" +
            "<p>" + celsius.toFixed(1) + " &deg;C</p>" +
            "<p>" + data.weather[0].main + "</p>" +
            "<img src='https://openweathermap.org/img/wn/" + data.weather[0].icon + "@2x.png' alt='weather icon'>";
    } catch (error) {
        result.textContent = error instanceof TypeError ? "Network error, check your connection." : error.message;
        result.classList.add("error");
    }

    loading.classList.add("hidden");
});
