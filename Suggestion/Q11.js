// 🔹 Closure Example with Nested Function

/*
A closure is created when an inner function
can access variables of the outer function
even after the outer function finishes execution.
*/

// Outer function
function outFn(x) {

    // Inner function
    function divFun(y) {
        return x / y;
    }

    return divFun;
}

// Function Call
const result = outFn(40)(8);

console.log(result); // 5

/*
🔍 Step-by-step:

1. outFn(40) is called
   → x = 40

2. outFn returns divFun

3. divFun(8) executes
   → returns 40 / 8

4. Final result = 5

✅ Output: 5

Reason:
divFun remembers the value of x
from the outer function using closure.
*/


// 🔹 Destructuring in JavaScript

/*
Destructuring:
Destructuring is a syntax used to extract
values from arrays or objects and store
them into local variables.

Used in:
1. Arrays
2. Objects
3. Function parameters
4. Swapping variables
*/


// Given Objects
const person1 = {
    name: 'Dipak Mukherjee',
    country: 'USA'
};

const person2 = {
    name: 'Pratip Kumar',
    country: 'India',
    age: 35
};


// Object Destructuring

// From person1
const {
    name: fullname1,
    country: place1,
    age: years1 = 50
} = person1;


// From person2
const {
    name: fullname2,
    country: place2,
    age: years2 = 50
} = person2;


// Output
console.log(fullname1, place1, years1);
console.log(fullname2, place2, years2);

/*
✅ Output:
Dipak Mukherjee USA 50
Pratip Kumar India 35

Reason:
- person1 has no age property
  so default value 50 is used.
- person2 has age = 35
  so default value is ignored.
*/


// 🔹 Swapping Variables using Array Destructuring

let a = 10;
let b = 20;

// Swapping
[a, b] = [b, a];

console.log(a, b);

/*
✅ Output:
20 10
*/