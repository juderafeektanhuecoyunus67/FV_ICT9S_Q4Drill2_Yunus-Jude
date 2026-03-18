function checkHeat() {
    // 1. Create variables from user input
    var temp = parseFloat(document.getElementById("temp").value);
    var humid = parseFloat(document.getElementById("humid").value);
    var status = "";

    // Validation
    if (isNaN(temp) || isNaN(humid)) {
        alert("Please enter valid numbers!");
        return;
    }

    // 2. Heat Index Formula
    // HeatIndex = temp + (0.33 * humidity) - 4
    var heatIndex = temp + (0.33 * humid) - 4;

    // 3. Conditional Statements (Switch True)
    switch (true) {
        case (heatIndex <= 27):
            status = "Comfortable / Cool";
            break;
        case (heatIndex >= 28 && heatIndex <= 32):
            status = "Warm";
            break;
        case (heatIndex >= 33 && heatIndex <= 37):
            status = "Hot";
            break;
        case (heatIndex >= 38 && heatIndex <= 41):
            status = "Very Hot / Caution";
            break;
        case (heatIndex >= 42):
            status = "Extreme Heat / Danger";
            break;
        default:
            status = "Unknown Status";
    }

    // 4. JavaScript Output (Alert as shown in sample output)
    var resultText = "Heat Index: " + heatIndex.toFixed(1) + "°C\nStatus: " + status;
    alert(resultText);

    // Optional: Also display on the page
    document.getElementById("displayResult").innerHTML = "Index: " + heatIndex.toFixed(1) + "°C<br>Status: " + status;
}
