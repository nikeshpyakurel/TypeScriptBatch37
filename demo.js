"use strict";
// ==================================================
// 1. GENERIC FUNCTION: getFirst<T>
// ==================================================
Object.defineProperty(exports, "__esModule", { value: true });
// T is a placeholder for a data type
// The function receives an array of T and returns one T
function getFirst(items) {
    return items[0];
}
// T becomes number
const firstMark = getFirst([85, 90, 95]);
// T becomes string
const firstName = getFirst(["Aarav", "Priya"]);
// TypeScript automatically infers T as boolean
const firstFlag = getFirst([true, false]);
console.log("\n--- Generic Function ---");
console.log("First Mark:", firstMark);
console.log("First Name:", firstName);
console.log("First Flag:", firstFlag);
// ==================================================
// 2. GENERIC FUNCTION WITH TWO TYPES: <T, U>
// ==================================================
// T represents the first value's type
// U represents the second value's type
// The function returns a tuple [T, U]
function makePair(first, second) {
    return [first, second];
}
// T = string, U = number
const studentPair = makePair("RollNo", 101);
// TypeScript automatically infers the types
const countryPair = makePair("Nepal", true);
console.log("\n--- Multiple Generics ---");
console.log("Student Pair:", studentPair);
console.log("Country Pair:", countryPair);
// ==================================================
// 3. GENERIC CLASS: Box<T>
// ==================================================
// A generic class can store different types of data
class Box {
    item;
    // Store one item of type T
    constructor(item) {
        this.item = item;
    }
    // Return the stored item
    open() {
        return this.item;
    }
}
// Box containing a number
const numberBox = new Box(42);
// Box containing a string
const textBox = new Box("Hello");
console.log("\n--- Generic Class ---");
console.log("Number Box:", numberBox.open());
console.log("Number + 8:", numberBox.open() + 8);
console.log("Text Box:", textBox.open());
console.log("Uppercase:", textBox.open().toUpperCase());
// Response containing a number
const score = {
    success: true,
    data: 98
};
// Response containing an array of strings
const names = {
    success: true,
    data: ["Ram", "Sita"]
};
const studentResponse = {
    success: true,
    data: {
        id: 1,
        name: "Aarav"
    }
};
console.log("\n--- Generic Interface ---");
console.log("Score Response:", score);
console.log("Names:", names.data);
console.log("Names Count:", names.data.length);
console.log("Student Name:", studentResponse.data.name);
// ==================================================
// 5. GENERIC CONSTRAINT: T extends { length: number }
// ==================================================
// T can be any type as long as it has a length property
// The function returns nothing, so its return type is void
function printLength(item) {
    console.log("Length:", item.length);
}
// String has a length property
printLength("TypeScript");
// Array has a length property
printLength([10, 20, 30]);
// Error: number does not have a length property
// printLength(12345);
console.log("\n--- Generic Constraint ---");
// Generic Repository class
// T must follow the HasId interface
class Repository {
    // Store multiple items of type T
    items = [];
    // CREATE: Add a new item
    add(item) {
        this.items.push(item);
    }
    // READ: Get all items
    getAll() {
        return this.items;
    }
    // READ: Get one item by ID
    // Returns T if found, otherwise undefined
    getById(id) {
        return this.items.find(item => item.id === id);
    }
    // UPDATE: Update an existing item
    update(id, updatedItem) {
        this.items = this.items.map(item => item.id === id ? updatedItem : item);
    }
    // DELETE: Remove an item by ID
    remove(id) {
        this.items = this.items.filter(item => item.id !== id);
    }
}
class Repo {
    items = [];
    add(item) {
        this.items.push(item);
    }
    getAllItem() {
        return this.items;
    }
    getItemById(id) {
        return this.items.find(item => item.id === id);
    }
    updateItem(id, updatedItem) {
        this.items = this.items.map(item => item.id === id ? updatedItem : item);
    }
    removeItem(id) {
        this.items = this.items.filter(item => item.id !== id);
    }
}
const data = new Repo();
data.add({ id: 1, title: "nukesh", address: "address" });
data.add({ id: 2, title: "nukesh", address: "address" });
data.add({ id: 3, title: "nukesh", address: "address" });
console.log(data.getAllItem());
// Create a repository for Course objects
const courses = new Repository();
// CREATE
courses.add({ id: 1, title: "TypeScript 101" });
courses.add({ id: 2, title: "Database Basics" });
console.log("\n--- Course Repository ---");
// READ ALL
console.log("All Courses:", courses.getAll());
// READ ONE
console.log("Found Course:", courses.getById(1));
// UPDATE
courses.update(1, {
    id: 1,
    title: "Advanced TypeScript"
});
console.log("After Update:", courses.getAll());
// DELETE
courses.remove(2);
console.log("After Delete:", courses.getAll());
// Create a repository for Book objects
// We do not need to create another Repository class
const books = new Repository();
// Add a book
books.add({
    id: 7,
    author: "Anders"
});
// Find the book
const foundBook = books.getById(7);
console.log("\n--- Book Repository ---");
console.log("All Books:", books.getAll());
console.log("Book 7 by:", foundBook?.author);
// ==================================================
// END OF GENERICS EXAMPLES
// ==================================================
//# sourceMappingURL=Demo.js.map