let animePersonages = ["Naruto Uzumaki", "Monkey D. Luffy",
"Goku", "Sailor Moon", "Spike Spiegel"]; // eerste opdracht

const resultaat = animePersonages.find(p => p === "Goku");

console.log(resultaat); // Goku

let animePersonages1 = ["Naruto Uzumaki", "Monkey D. Luffy",
"Goku", "Sailor Moon", "Spike Spiegel", "Goku", "Goku"]; // tweede opdracht

const resultaat1 = animePersonages1.find(p => p === "Goku");

console.log(resultaat1); // return eerste Goku