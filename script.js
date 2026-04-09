async function getWeather() {
  const city = document.getElementById("city").value;
  const apiKey = "81ed0f1c58dd91520767cc16cb387f3b";

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      document.getElementById("result").innerHTML = "❌ City not found!";
      return;
    }

    // 👇 REPLACED DESIGN HERE
    document.getElementById("result").innerHTML = `
      <h2>📍 ${data.name}</h2>
      <p>🌡️ Temp: ${data.main.temp}°C</p>
      <p>☁️ Weather: ${data.weather[0].main}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;

  } catch (error) {
    document.getElementById("result").innerHTML = "⚠️ Error fetching data!";
  }
}