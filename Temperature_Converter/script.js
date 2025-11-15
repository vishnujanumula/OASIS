function convertTemperature() {
    const temp = parseFloat(document.getElementById("tempInput").value);
    const unit = document.getElementById("unitSelect").value;
    const resultBox = document.getElementById("resultBox");

    if (isNaN(temp)) {
        resultBox.style.display = "block";
        resultBox.innerHTML = "❗ Please enter a valid number";
        return;
    }

    let celsius, fahrenheit, kelvin;

    if (unit === "celsius") {
        celsius = temp;
        fahrenheit = (temp * 9/5) + 32;
        kelvin = temp + 273.15;
    }
    else if (unit === "fahrenheit") {
        celsius = (temp - 32) * 5/9;
        fahrenheit = temp;
        kelvin = celsius + 273.15;
    }
    else if (unit === "kelvin") {
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9/5) + 32;
        kelvin = temp;
    }

    resultBox.style.display = "block";
    resultBox.innerHTML = `
        <strong>Converted Values:</strong><br><br>
        🌡️ Celsius: ${celsius.toFixed(2)} °C <br>
        🔥 Fahrenheit: ${fahrenheit.toFixed(2)} °F <br>
        ❄️ Kelvin: ${kelvin.toFixed(2)} K
    `;
}
