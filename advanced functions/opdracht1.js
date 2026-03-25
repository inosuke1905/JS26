function toCelsius(fahrenheit) {
return (5/9) * (fahrenheit-32);
}
let value1 = toCelsius(10);
let value2 = toCelsius;
console.log(typeof value1, typeof value2); // Console output: number function, value1 is een nummer en value2 wordt de functie toCelsius