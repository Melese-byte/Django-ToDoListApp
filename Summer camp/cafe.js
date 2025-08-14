// =========================
// 1. Declare Variables
// =========================

// Constant value (doesn't change)
const cafeName = "Brew Haven Cafe";

// Variables that can change
let customerName = "John Doe";     // String
let isMember = true;               // Boolean
let coffeePrice = "25";            // String (will convert later)
let pastryPrice = 15;              // Number
let coffeeQty = "3";               // String (will convert later)
let pastryQty = 2;                  // Number
let specialOffer = null;           // Null for now

// =========================
// 2. Type Conversion
// =========================
coffeePrice = Number(coffeePrice);
coffeeQty = parseInt(coffeeQty);   // String → Integer

// =========================
// 3. Calculate Total Bill Before Discount
// =========================
let totalCoffeeCost = coffeePrice * coffeeQty;
let totalPastryCost = pastryPrice * pastryQty;
let totalBeforeDiscount = totalCoffeeCost + totalPastryCost;

// =========================
// 4. Apply Discount Rules
// =========================
let discountPercent = 0;

if (isMember && totalBeforeDiscount >= 100) {
    discountPercent = 20;
} else if (isMember && totalBeforeDiscount < 100) {
    discountPercent = 10;
} else if (!isMember && totalBeforeDiscount >= 150) {
    discountPercent = 5;
} else {
    discountPercent = 0;
}

let discountAmount = (discountPercent / 100) * totalBeforeDiscount;
let finalBill = totalBeforeDiscount - discountAmount;

// =========================
// 5. Check Special Offer
// =========================
if (finalBill >= 200) {
    specialOffer = "You get a free cake!";
} else {
    specialOffer = "No special offer.";
}

// =========================
// 6. Display Output
// =========================
console.log("===== Brew Haven Cafe Receipt =====");
console.log("Cafe Name: " + cafeName);
console.log("Customer Name: " + customerName);
console.log("Loyalty Member: " + (isMember ? "Yes" : "No"));
console.log("Total Before Discount: $" + totalBeforeDiscount.toFixed(2));
console.log("Discount Applied: " + discountPercent + "%");
console.log("Final Bill: $" + finalBill.toFixed(2));
console.log("Special Offer: " + specialOffer);
console.log("====================================");
