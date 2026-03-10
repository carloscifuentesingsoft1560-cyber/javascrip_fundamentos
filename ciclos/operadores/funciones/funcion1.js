function calculateDiscountedPrice (price, disconuntePercentage) {
    const discount =(price * disconuntePercentage) / 100;
    const priceWhitdiscount = price - discount;
    
    return priceWhitdiscount
}

const originalPrice = 1000;
const disconuntePercentage = 15;
const finalPrice = calculateDiscountedPrice (originalPrice, disconuntePercentage);

console.log('Original Price $' + originalPrice);
console.log('Discount: ' +disconuntePercentage + '%');
console.log('Price whith discount: $' + finalPrice);
