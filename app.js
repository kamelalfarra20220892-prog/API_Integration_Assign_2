// Weather App - Assignment 2: API Integration
// تم الإنشاء بواسطة: كامل الفرا
// الحقوق محفوظة © 2026
// API Used: OpenWeatherMap (https://openweathermap.org)

const API_KEY = "e76150410b0772ec6c2eceddb4817bf6";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (!city) {
        showError("الرجاء إدخال اسم المدينة");
        return;
    }

    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    showLoading(true);
    hideError();
    hide("weatherCard");

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            showError("المدينة غير موجودة، تأكد من الاسم بالإنجليزي");
            showLoading(false);
            return;
        }

        displayWeather(data);

    } catch (err) {
        showError("خطأ في الاتصال بالـ API");
        console.error(err);
    }

    showLoading(false);
}

function displayWeather(data) {
    document.getElementById("cityName").textContent = data.name;
    document.getElementById("citySub").textContent =
        `${data.sys.country}  |  Lat: ${data.coord.lat}, Lon: ${data.coord.lon}`;

    document.getElementById("tempBig").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("tempCur").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("tempMax").textContent = `${Math.round(data.main.temp_max)}°C`;
    document.getElementById("tempMin").textContent = `${Math.round(data.main.temp_min)}°C`;
    document.getElementById("feelsLike").textContent =
        `Feels like: ${Math.round(data.main.feels_like)}°C`;

    document.getElementById("weatherDesc").textContent = data.weather[0].description;
    document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("windSpeed").textContent = data.wind.speed;
    document.getElementById("pressure").textContent = data.main.pressure;
    document.getElementById("visibility").textContent =
        data.visibility ? (data.visibility / 1000).toFixed(1) : "N/A";

    document.getElementById("apiEndpoint").textContent =
        `GET ${BASE_URL}?q=${data.name}&units=metric  →  200 OK`;

    show("weatherCard");
}

function showLoading(state) {
    document.getElementById("loading").style.display = state ? "block" : "none";
}

function showError(msg) {
    const el = document.getElementById("error");
    el.textContent = msg;
    el.style.display = "block";
}

function hideError() {
    document.getElementById("error").style.display = "none";
}

function show(id) { document.getElementById(id).style.display = "block"; }
function hide(id) { document.getElementById(id).style.display = "none"; }

// Search on Enter key
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("cityInput").addEventListener("keypress", e => {
        if (e.key === "Enter") getWeather();
    });
    getWeather();
});
