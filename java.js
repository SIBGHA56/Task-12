// 1. Total price in e-commerce cart
let cart = [100, 200, 50, 300];
let totalPrice = cart.reduce((sum, price) => sum + price, 0);
console.log("Total Price: $" + totalPrice);

// 2. Discounted price with 10% coupon
let discountRate = 0.10;
let discountedPrice = totalPrice * (1 - discountRate);
console.log("Discounted Price: $" + discountedPrice);

// 3. Total bill including 18% tax
let taxRate = 0.18;
let totalBill = totalPrice * (1 + taxRate);
console.log("Total Bill with tax: $" + totalBill);

// 4. BMI Calculator (weight in kg, height in meters)
let weight = 70;
let height = 1.75;
let bmi = weight / (height ** 2);
console.log("BMI: " + bmi.toFixed(2));

// 5. Monthly salary after tax deduction
let salary = 5000;
let taxPercent = 20;
let afterTaxSalary = salary * (1 - taxPercent / 100);
console.log("Salary after tax: $" + afterTaxSalary);

// 6. Average rating from 5 user ratings
let ratings = [4, 5, 3, 4, 5];
let averageRating = ratings.reduce((a, b) => a + b, 0) / ratings.length;
console.log("Average Rating: " + averageRating.toFixed(2));

// 7. Shopping delivery charge calculator
let orderAmount = 150;
let deliveryCharge = 0;
if (orderAmount < 100) {
  deliveryCharge = 20;
} else if (orderAmount < 200) {
  deliveryCharge = 10;
} else {
  deliveryCharge = 0; // Free delivery
}
console.log("Delivery Charge: $" + deliveryCharge);

// 8. Simple interest calculator
let principal = 1000;
let rate = 5; // 5%
let time = 2; // 2 years
let simpleInterest = (principal * rate * time) / 100;
console.log("Simple Interest: $" + simpleInterest);

// 9. Remaining balance after withdrawal
let balance = 2000;
let withdrawal = 500;
let remainingBalance = balance - withdrawal;
console.log("Remaining Balance: $" + remainingBalance);

// 10. Time converter (convert minutes into hours and minutes)
let totalMinutes = 135;
let hours = Math.floor(totalMinutes / 60);
let minutes = totalMinutes % 60;
console.log(`Time: ${hours} hour(s) and ${minutes} minute(s)`);