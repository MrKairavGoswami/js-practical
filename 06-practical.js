//  Discount Percentage Calculator
let discount = 10;
let laptopPrice = 50000;
let headphonePrice = 2000;
let speakerPrice = 5000;
let laptopDiscount = (laptopPrice * discount) / 100;
let headphoneDiscount = (headphonePrice * discount) / 100;
let speakerDiscount = (speakerPrice * discount) / 100;

console.log(`Flat Discount: ${discount}%`);
console.log(`Laptop: ${laptopPrice}/- (Discount: -${laptopDiscount}/-)`);
console.log(
  `Headphone: ${headphonePrice}/- (Discount: -${headphoneDiscount}/-)`,
);
console.log(`Speaker: ${speakerPrice}/- (Discount: -${speakerDiscount}/-)`);
