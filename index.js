await fetchWeatherData();

async function fetchWeatherData() {
    let response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=44.020802&longitude=-88.540009&current=temperature_2m,wind_speed_10m,wind_speed_80m,wind_speed_120m&forecast_days=1', { method: "GET" });
    let obj = await response.json();
    console.log(obj);
}

fetchWeatherData();