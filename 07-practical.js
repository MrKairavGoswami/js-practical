// Enhanced Discount Percentage Calculator
let discount = 10;
let laptopPrice = 50000;
let headphonePrice = 2000;
let speakerPrice = 5000;
let laptopDiscount = (laptopPrice * discount) / 100;
let laptopFinalPrice = laptopPrice - laptopDiscount;
let headphoneDiscount = (headphonePrice * discount) / 100;
let headphoneFinalPrice = headphonePrice - headphoneDiscount;
let speakerDiscount = (speakerPrice * discount) / 100;
let speakerFinalPrice = speakerPrice - speakerDiscount;

console.log(`Flat Discount: ${discount}%`);
console.log(
  `Laptop: ${laptopPrice}/- (Discount: -${laptopDiscount}/-) = ${laptopFinalPrice}/-`,
);

console.log(
  `Headphone: ${headphonePrice}/- (Discount: -${headphoneDiscount}/-) = ${headphoneFinalPrice}/-`,
);

console.log(
  `Speaker: ${speakerPrice}/- (Discount: -${speakerDiscount}/-) = ${speakerFinalPrice}/-`,
);
