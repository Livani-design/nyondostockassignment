/**
 * NYONDO General Hardware LTD - Stock Management System
 * Author: Richard Blaire
 * File: nyondostock.js
 */

// ==========================================
// PART A — Variable Declaration & Type Checking
// ==========================================

// 1. Variable Declarations
const storeName = "NYONDO General Hardware LTD"; // const: Store name doesn't change
const minimumStockLevel = 50; // const: Standard threshold usually stays fixed
let isStoreOpen = true; // let: Store status toggles between open/closed
let currentManagerName; // let: Manager can be reassigned/changed
const closedDepartments = null; // const: Representing a fixed empty state here

// 2. Type Checking
console.log("--- Part A: Type Checking ---");
console.log(`storeName is of type: ${typeof storeName}`);
console.log(`minimumStockLevel is of type: ${typeof minimumStockLevel}`);
console.log(`isStoreOpen is of type: ${typeof isStoreOpen}`);
console.log(`currentManagerName is of type: ${typeof currentManagerName}`);
console.log(`closedDepartments is of type: ${typeof closedDepartments}`);

/* 3. Comments on Choice:
   I used 'const' for storeName and minimumStockLevel because these values are
   intended to remain constant. I used 'let' for isStoreOpen and currentManagerName
   because their values are expected to change during the application lifecycle.
*/

// 4. Supplier Name Formatting
let rawSupplierInput = "  john HARDWARE  ";
let cleanSupplierName = rawSupplierInput
    .trim()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

console.log(`Supplier Name: ${cleanSupplierName}`);

// ==========================================
// PART B — String Manipulation & Input Validation
// ==========================================

// 5. Supplier Validation
console.log("\n--- Part B: Validations ---");
if (cleanSupplierName.length >= 2 && cleanSupplierName !== "") {
    console.log("Valid supplier name");
} else {
    console.log("Invalid supplier name");
}

// 6. Ugandan Phone Validation
let phoneNumber = "0770000000";
if ((phoneNumber.startsWith("07") && phoneNumber.length === 10) ||
    (phoneNumber.startsWith("256") && phoneNumber.length === 12)) {
    console.log("Valid Ugandan phone number");
} else {
    console.log("Invalid phone number");
}

// 7. Product Description Formatting
let productDesc = " iron sheets — box of 20 ";
let formattedDesc = productDesc.trim().toUpperCase().replace("—", ":");
console.log(formattedDesc);

// 8. Stock Code Generation
const category = 'ROOFING';
const itemId = 204;
const branchCode = 'KLA';
const stockCode = `NYD-${category}-${branchCode}-${itemId}`;
console.log(stockCode);

// ==========================================
// PART C — Conditional Logic & Stock Arrays
// ==========================================

// 9 & 10. Business Rules
console.log("\n--- Part C: Business Rules & Arrays ---");
let userRole = 'Sales Attendant';
let quantityOrdered = 30;
let sellingPriceUgx = '45000';
let costPriceUgx = 38000;

if (userRole === 'Sales Attendant') {
    console.log("Error: Sales Attendants cannot register new stock.");
} else {
    let priceAsNumber = Number(sellingPriceUgx);
    let rule2 = quantityOrdered >= 10;
    let rule3 = priceAsNumber > costPriceUgx;

    if (rule2 && rule3) {
        console.log("Stock entry valid");
    } else {
        console.log("Stock entry invalid");
    }
}

// 11. Array Operations
let hardwareStock = ['Iron Sheets', 'Cement Bags', 'Steel Rods', 'Paint (20L)', 'PVC Pipes'];
hardwareStock.push("Binding Wire");
hardwareStock.shift(); // Removes 'Iron Sheets'

let hasCement = hardwareStock.includes("Cement Bags");
console.log("Final Array:", hardwareStock, "| Length:", hardwareStock.length);

let branchStock = ['Nails', 'Bolts'];
let allStock = hardwareStock.concat(branchStock);

// ==========================================
// PART D — Functions, Objects & Loops
// ==========================================

// 12. Total Sale Function
function calculateSaleAmount(quantityInUnits, pricePerUnit) {
    if (typeof quantityInUnits !== 'number' || typeof pricePerUnit !== 'number' || quantityInUnits < 0 || pricePerUnit < 0) {
        return "Invalid input";
    }
    return quantityInUnits * pricePerUnit;
}

// 13. NIN Validation Arrow Function
const validateNIN = (nin) => nin.length === 14 && nin !== "";

// 14. Switch Permissions
function getUserPermissions(role) {
    switch (role) {
        case 'Store Manager': return "stock_and_pricing";
        case 'Sales Attendant': return "sales_and_receipts";
        case 'Accounts/Admin': return "full_reports";
        default: return "unauthorized";
    }
}

// 15. Sale Record Object
function createSaleRecord(itemName, quantity, buyerContact, amountPaid) {
    return {
        receiptId: Math.floor(1000 + Math.random() * 9000),
        itemName,
        quantityInUnits: quantity,
        buyerContact,
        amountPaid,
        saleDate: new Date(),
        isCredit: false
    };
}

let mySale = createSaleRecord("Cement", 10, "0700123456", 450000);
mySale.branch = "Kampala Main";
mySale.isCredit = true;
mySale["dueDate"] = "2026-05-15";
console.log("\nSale Record Properties:", Object.keys(mySale));

// 16. Loops
let weeklyDeposits = [100000, 150000, 200000, 50000, 300000, 250000, 400000];
let totalDeposit = 0;
for (let i = 0; i < weeklyDeposits.length; i++) {
    totalDeposit += weeklyDeposits[i];
}
console.log(`Total Deposit: ${totalDeposit} | Average: ${totalDeposit / 7}`);

// ==========================================
// PART E — Higher-Order Functions, Sets & Maps
// ==========================================

const procurementRecords = [
    { id: 1, supplierName: "Movit", itemName: "Glue", quantityInUnits: 60, costInUgx: 120000, deliveryDate: new Date() },
    { id: 2, supplierName: "Hima", itemName: "Cement", quantityInUnits: 100, costInUgx: 3500000, deliveryDate: new Date() },
    { id: 3, supplierName: "Movit", itemName: "Paint", quantityInUnits: 20, costInUgx: 400000, deliveryDate: new Date() },
    { id: 4, supplierName: "Roofings", itemName: "Nails", quantityInUnits: 200, costInUgx: 50000, deliveryDate: new Date() },
    { id: 5, supplierName: "Casements", itemName: "Glass", quantityInUnits: 10, costInUgx: 1000000, deliveryDate: new Date() },
    { id: 6, supplierName: "Hima", itemName: "Lime", quantityInUnits: 55, costInUgx: 275000, deliveryDate: new Date() }
];

// 17. Map for Cost Per Unit
const recordsWithUnitCost = procurementRecords.map(record => ({
    ...record,
    costPerUnit: record.costInUgx / record.quantityInUnits
}));

// 18. Filter for Bulk
const bulkOrders = procurementRecords.filter(r => r.quantityInUnits >= 50);
console.log("\nBulk Orders Count:", bulkOrders.length);

// 19. Reduce for Totals
const totalQty = procurementRecords.reduce((acc, curr) => acc + curr.quantityInUnits, 0);
const totalCost = procurementRecords.reduce((acc, curr) => acc + curr.costInUgx, 0);
console.log(`Total Quantity: ${totalQty} | Total Cost: UGX ${totalCost}`);

// 20. Sets & Maps
function getUniqueSuppliers(records) {
    return [...new Set(records.map(r => r.supplierName))];
}

const authorizedRoles = new Set(['Store Manager', 'Accounts/Admin']);
const canRegisterStock = (role) => authorizedRoles.has(role);

const nyondoPriceList = new Map([
    ['Iron Sheets', 50000],
    ['Cement Bags', 38000],
    ['Steel Rods', 25000],
    ['Paint (20L)', 150000],
    ['PVC Pipes', 12000]
]);

function calculateSaleTotal(itemName, quantity) {
    if (!nyondoPriceList.has(itemName)) return "Item not found";
    return nyondoPriceList.get(itemName) * quantity;
}

// Highest priced item logic
const prices = Array.from(nyondoPriceList.values());
const highestPrice = prices.reduce((max, p) => p > max ? p : max, prices[0]);
console.log(`Highest Priced Item: UGX ${highestPrice}`);
