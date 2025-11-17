
"use strict";

let temperaturc = +prompt("Write a a tmperature in Celsius")

function celsiusToFahrenheit(temperaturc) {
    const CTOF = (temperaturc * 9 / 5) + 32;
    console.log(CTOF);
}

celsiusToFahrenheit(temperaturc);