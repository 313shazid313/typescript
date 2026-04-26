// variables
let sales: number = 123_456_789;
let course: string = "bangla";
let isPublished = true;
let lavel;

function render(document: number) {
  console.log(document);
}

//! Arrays
let number: number[] = [1, 2, 3, 4, 5];

//! tuples
// this is usefull when there is only two values
let user: [number, string] = [123, "asd"];
user.push(1);
console.log(user);

//! enums
const small = 1;
const medium = 2;
const large = 4;

// without const (enum)
enum Size {
  Small = 1,
  Medium,
  Large,
}

let mySize = Size.Medium;

console.log(mySize);

// with const (enum)
const enum Size2 {
  Small = 1,
  Medium,
  Large,
}

let mySize2: Size2 = Size2.Medium;
console.log(mySize2);

// ! functions
function calculateTax(income: number): number {
  if (income > 5000) {
    return income;
  } else {
    return income * 12;
  }
}

console.log(calculateTax(123));

const calculateSum = (x: number, y: number): number => {
  return x + y;
};

console.log(calculateSum(12, 465));

function anotherOne(a: number, b?: string): string {
  return `this my age ${a} and this is my name ${b}`;
}

anotherOne(123);

//! objects
let employee: {
  id: number;
  name: string;
} = { id: 1, name: "" };

//! union types
employee.name = "shazid";

function kgToLbs(weight: string | number): number {
  if (typeof weight === "number") {
    return weight * 2;
  } else {
    return parseInt(weight) * 2;
  }
}

//! intersection type
type Draggable = {
  drag: () => void;
};

type Resizable = {
  resize: () => void;
};

type UIWidget = Draggable & Resizable;

let textBook: UIWidget = {
  drag: () => {},
  resize: () => {},
};

//! literal types (exact or specfic values)
type Quantity = 50 | 100;
let quantity: Quantity = 100;

type Metric = "cm" | "inch";
let metric: Metric = "inch";

//! nullable types
function greet(name: string | null | undefined) {
  if (name) {
    console.log(name);
  } else {
    console.log("hello!");
  }
}

greet("something!");

//! optional chaining
type Customer = {
  birthday: Date;
};

function getCustomer(id: number): Customer | null | undefined {
  return id === 0 ? null : { birthday: new Date() };
}

let customer = getCustomer(1);
// optional property access parameter
console.log(customer?.birthday);
