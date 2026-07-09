console.log(`welcome to domino pizza`);
console.log(`a pizza cost 7k`);
console.log(`sauce its 1k`);
console.log(`delivery is 1.5k to any location`);

var pizza = prompt(`how many pizza will you like to order`);
var sauce = prompt(`how many sauce will you like to order along`);

pizza = parseInt(pizza);
sauce = parseInt(sauce);

var pizcal = pizza * 7;
var saucal = sauce * 1;
var delivery = 1.5;

var total = pizcal + saucal + delivery;

console.log(
  `you have purchase pizza of` +
    " " +
    pizcal +
    `k` +
    " " +
    `and sauce of` +
    " " +
    saucal +
    `k` +
    " " +
    " " +
    `and your total bill with delivery is` +
    " " +
    total +
    `k`,
);
