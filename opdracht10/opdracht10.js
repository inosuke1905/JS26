const getallen = [
    1,
    2,
    3,
    4,
    5,
];

const som = getallen.reduce((totaal, huidig) => totaal + huidig);

console.log(som);