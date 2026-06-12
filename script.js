function convertidorTemperatura() {
    let celsius;

    while (true) {
        let entrada = prompt("Por favor, ingresa la temperatura en grados Celsius:");

        if (entrada === null) {
            alert("Conversión cancelada.");
            return; 
        }

        celsius = parseFloat(entrada);

        if (!isNaN(celsius) && entrada.trim() !== "") {
            break;
        } else {
            alert("❌ Error: Debes ingresar un valor numérico válido. Intenta de nuevo.");
        }
    }

    let fahrenheit = (celsius * 9 / 5) + 32;
    let kelvin = celsius + 273.15;

    console.log(`--- Resultados para ${celsius}°C ---`);
    console.log(`Grados Kelvin: ${kelvin.toFixed(2)}`);
    console.log(`Grados Fahrenheit: ${fahrenheit.toFixed(1)}`);

    alert(`Resultados para ${celsius}°C:\n\nGrados Kelvin: ${kelvin.toFixed(2)}\nGrados Fahrenheit: ${fahrenheit.toFixed(1)}`);
}

convertidorTemperatura();