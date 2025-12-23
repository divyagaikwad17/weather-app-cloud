const apiKey = "YOUR_API_KEY_HERE";

function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText =
                "Temperature: " + data.main.temp + " °C";
            document.getElementById("description").innerText =
                "Weather: " + data.weather[0].description;
            document.getElementById("humidity").innerText =
                "Humidity: " + data.main.humidity + "%";
        })
        .catch(error => {
            alert("City not found!");
        });
}
