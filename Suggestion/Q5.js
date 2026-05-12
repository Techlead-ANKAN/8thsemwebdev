/* 
The spread operator in javascript (ES6) is used to expand elements of an array, object or iterable.
*/

// Example:
const arr1 = [1,2,3];
const arr2 = [...arr1,4,5];
console.log(arr2);

/*
Features of Async/Await syntax:

    i) async function - always returns a promise
    ii) await keyword - waits for promise to resolve and makes async code look synchronous
    iii) Improves readability - No chaninig like .then()

We can use try and catch block for handling error in async/await

Destructuring: It allows you to extract values from objects or arrays into variables
*/

const task = {
  id: "TSK001",
  name: "Tiling and Flooring",
  dates: {
    startDate: 1644551200000,
    endDate: 1644969599000,
  },
  status: "Completed",
  tags: ["Tower A", "First Floor", ["Tiling", "Flooring"]]
};

// Object + Array Nested Destructuring
const {
  dates,
  tags: [tower, floor, [tag1, tag2]]
} = task;

console.log(dates);
console.log(tower);
console.log(floor);
console.log(tag1);
console.log(tag2);