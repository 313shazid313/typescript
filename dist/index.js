"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// variables
let sales = 123_456_789;
let course = "bangla";
let isPublished = true;
let lavel;
function render(document) {
    console.log(document);
}
//! Arrays
let number = [1, 2, 3, 4, 5];
//! tuples
// this is usefull when there is only two values
let user = [123, "asd"];
user.push(1);
console.log(user);
//! enums
const small = 1;
const medium = 2;
const large = 4;
// without const (enum)
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
let mySize = Size.Medium;
console.log(mySize);
// with const (enum)
var Size2;
(function (Size2) {
    Size2[Size2["Small"] = 1] = "Small";
    Size2[Size2["Medium"] = 2] = "Medium";
    Size2[Size2["Large"] = 3] = "Large";
})(Size2 || (Size2 = {}));
let mySize2 = Size2.Medium;
console.log(mySize2);
// ! functions
function calculateTax(income) {
    if (income > 5000) {
        return income;
    }
    else {
        return income * 12;
    }
}
console.log(calculateTax(123));
const calculateSum = (x, y) => {
    return x + y;
};
console.log(calculateSum(12, 465));
function anotherOne(a, b) {
    return `this my age ${a} and this is my name ${b}`;
}
anotherOne(123);
//! objects
let employee = { id: 1, name: "" };
//! union types
employee.name = "shazid";
function kgToLbs(weight) {
    if (typeof weight === "number") {
        return weight * 2;
    }
    else {
        return parseInt(weight) * 2;
    }
}
let textBook = {
    drag: () => { },
    resize: () => { },
};
let quantity = 100;
let metric = "inch";
//! nullable types
function greet(name) {
    if (name) {
        console.log(name);
    }
    else {
        console.log("hello!");
    }
}
greet("something!");
function getCustomer(id) {
    return id === 0 ? null : { birthday: new Date() };
}
let customer = getCustomer(1);
// optional property access parameter
console.log(customer?.birthday);
//# sourceMappingURL=index.js.map