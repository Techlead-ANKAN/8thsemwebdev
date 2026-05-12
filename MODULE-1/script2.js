/*
  MODULE-1 — JavaScript Prerequisites (Notes + Runnable Demos)

  How to run this file:
  1) In Browser:
     - Open MODULE-1/index.html
     - Change the script tag to:
       <script src="script2.js"></script>
     - Open DevTools Console to see output

  2) In Node.js (optional):
     - From the WEB DEV folder, run:
       node MODULE-1/script2.js

  ----------------------------------------------------------------------
  This file covers:
  - Prototype in JavaScript
  - Inheritance in JavaScript (prototype chain)
  - ES6 Classes (and how they relate to prototypes)
  - Functions: normal vs arrow
  - Synchronous vs Asynchronous
  - Async callbacks
  - Promise
  - Callback vs Promise
  - Async/Await
*/

// Small helper to make console output easy to read.
function section(title) {
  console.log("\n==================================================");
  console.log(title);
  console.log("==================================================");
}

/*
  1) FUNCTIONS IN JAVASCRIPT

  A function is a reusable block of code.
  Common ways to define functions:

  - Function Declaration:
      function add(a, b) { return a + b; }

  - Function Expression:
      const add = function(a, b) { return a + b; };

  - Arrow Function (ES6):
      const add = (a, b) => a + b;

  Key Arrow Function points:
  - Shorter syntax.
  - Implicit return for single-expression bodies.
  - Does NOT have its own `this` (captures `this` from the surrounding scope).
*/
section("1) Functions (normal vs arrow)");

function add(a, b) {
  return a + b;
}

const multiply = function (a, b) {
  return a * b;
};

const subtract = (a, b) => a - b; // implicit return
const square = (n) => n * n; // parentheses optional for one param
const makeUser = (name) => ({ name, createdAt: new Date().toISOString() });

console.log("add(2, 3) =", add(2, 3));
console.log("multiply(2, 3) =", multiply(2, 3));
console.log("subtract(10, 7) =", subtract(10, 7));
console.log("square(5) =", square(5));
console.log("makeUser('Ankan') =", makeUser("Ankan"));

// Arrow functions are super common as callbacks in arrays.
const nums = [1, 2, 3, 4];
const doubled = nums.map((n) => n * 2);
console.log("doubled =", doubled);

/*
  Arrow `this` vs normal function `this` (important in callbacks)

  - A normal function has its own `this`, depending on how it is called.
  - An arrow function does NOT create its own `this`.
    It uses the `this` value from the surrounding scope.

  In async callbacks like setTimeout, arrow functions often help keep `this`.
*/
section("1.1) Arrow `this` vs function `this`");

const greeter = {
  name: "Copilot",

  // Method call: greeter.start() => inside start(), `this` is greeter.
  start: function () {
    setTimeout(function () {
      // In Node, this may be a Timeout object; in browsers it may be window/undefined.
      // So we safely access using: this && this.name
      console.log("normal function callback -> this && this.name =", this && this.name);
    }, 10);

    setTimeout(() => {
      // Arrow captures `this` from start() i.e., greeter
      console.log("arrow callback -> this.name =", this.name);
    }, 20);
  },
};

greeter.start();

/*
  2) SYNCHRONOUS vs ASYNCHRONOUS

  - Synchronous code runs line-by-line (blocking).
  - Asynchronous code lets JS continue, and schedules work for later
    (e.g., timers, network requests, file I/O).

  In JS, async behavior is handled through the event loop.
*/
section("2) Synchronous vs Asynchronous");

console.log("Sync: 1");
console.log("Sync: 2");

setTimeout(() => {
  console.log("Async (setTimeout): runs later");
}, 0);

console.log("Sync: 3 (this prints before the timeout)");

/*
  3) PROTOTYPE IN JAVASCRIPT

  Every object in JS has an internal link to another object called its prototype.
  When you access a property/method:
    - JS checks the object itself
    - if not found, it checks the prototype
    - then prototype's prototype... until null

  Common ways to work with prototypes:
  - Object.create(proto)
  - Constructor functions + .prototype
  - ES6 class syntax (still prototype under the hood)
*/
section("3) Prototype basics");

// (A) Object.create: create an object that delegates to a prototype object.
const personProto = {
  greet: function () {
    console.log(`Hello, I am ${this.name}`);
  },
};

const alice = Object.create(personProto);
alice.name = "Alice";
alice.greet();

console.log("Object.getPrototypeOf(alice) === personProto ?",
  Object.getPrototypeOf(alice) === personProto
);

// (B) Constructor function + prototype methods (classic JS style)
function Person(name) {
  this.name = name;
}

Person.prototype.sayHi = function () {
  console.log(`Hi! My name is ${this.name}`);
};

const p1 = new Person("Ankan");
const p2 = new Person("Josh");

p1.sayHi();
p2.sayHi();

// Same function shared by all instances (memory efficient)
console.log("p1.sayHi === p2.sayHi ?", p1.sayHi === p2.sayHi);
console.log("Object.getPrototypeOf(p1) === Person.prototype ?",
  Object.getPrototypeOf(p1) === Person.prototype
);

/*
  4) INHERITANCE IN JAVASCRIPT (Prototype Chain)

  Inheritance in JS is mainly prototype-based.

  We can make one "type" inherit from another by linking prototypes:
    Child.prototype = Object.create(Parent.prototype)

  Then:
    - childInstance can access Parent.prototype methods
    - plus its own methods on Child.prototype
*/
section("4) Inheritance using prototypes (constructor functions)");

function Student(name, rollNo) {
  // Call the parent constructor to initialize shared fields
  Person.call(this, name);
  this.rollNo = rollNo;
}

// Inherit methods from Person.prototype
Student.prototype = Object.create(Person.prototype);

// Fix the constructor reference (good practice)
Student.prototype.constructor = Student;

Student.prototype.introduce = function () {
  console.log(`I am ${this.name} and my roll no is ${this.rollNo}`);
};

const s1 = new Student("Riya", 101);
s1.sayHi();        // inherited from Person.prototype
s1.introduce();    // on Student.prototype

console.log("s1 instanceof Student ?", s1 instanceof Student);
console.log("s1 instanceof Person ?", s1 instanceof Person);

/*
  5) ES6 CLASSES (Understanding Classes)

  ES6 classes provide a cleaner syntax to create constructor + prototype methods.
  IMPORTANT: classes are NOT a new inheritance system.
  They are syntax sugar over prototypes.

  - constructor() runs when you do: new MyClass(...)
  - methods defined in the class body go to MyClass.prototype
  - extends + super() set up inheritance
*/
section("5) ES6 Classes (and prototype relation)");

class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // calls Animal constructor
    this.breed = breed;
  }

  speak() {
    console.log(`${this.name} barks (breed: ${this.breed})`);
  }
}

const d1 = new Dog("Buddy", "Labrador");
d1.speak();

// Class methods live on the prototype (same idea as function constructors)
console.log("Object.getPrototypeOf(d1) === Dog.prototype ?",
  Object.getPrototypeOf(d1) === Dog.prototype
);
console.log("Dog.prototype.speak === d1.speak ?", Dog.prototype.speak === d1.speak);

/*
  6) ASYNC CALLBACKS

  A callback is a function passed as an argument to another function.

  Async callbacks are used when an operation finishes later
  (like timers or network requests).

  A common Node-style callback pattern is "error-first":
    callback(error, result)
*/
section("6) Async callbacks");

function fakeRequestWithCallback(data, delayMs, callback) {
  setTimeout(() => {
    // simulate success for now
    callback(null, { ok: true, data, delayMs });
  }, delayMs);
}

fakeRequestWithCallback("CB: Hello", 100, (err, result) => {
  if (err) {
    console.log("Callback error:", err);
    return;
  }
  console.log("Callback result:", result);
});

/*
  7) PROMISE

  A Promise represents a value you will get in the future.
  States:
    - pending
    - fulfilled (resolved)
    - rejected

  Consume a promise using:
    promise.then(...).catch(...).finally(...)
*/
section("7) Promises");

function fakeRequestWithPromise(data, delayMs, shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Something went wrong"));
      } else {
        resolve({ ok: true, data, delayMs });
      }
    }, delayMs);
  });
}

fakeRequestWithPromise("P: Hello", 150, false)
  .then((result) => {
    console.log("Promise resolved:", result);
  })
  .catch((err) => {
    console.log("Promise rejected:", err.message);
  })
  .finally(() => {
    console.log("Promise finished (finally)");
  });

/*
  8) CALLBACK vs PROMISE (same task, different style)

  Callback approach can become deeply nested ("callback hell")
  when you have to run many async operations one after another.

  Promise chains can be flatter and easier to read.
*/
section("8) Callback vs Promise");

// (A) Callback nesting example (2 steps)
fakeRequestWithCallback("Step 1", 80, (err1, r1) => {
  if (err1) return console.log("Step 1 failed");

  console.log("Callback step 1 =>", r1.data);
  fakeRequestWithCallback("Step 2", 80, (err2, r2) => {
    if (err2) return console.log("Step 2 failed");

    console.log("Callback step 2 =>", r2.data);
  });
});

// (B) Promise chain example (same idea)
fakeRequestWithPromise("Step 1", 80, false)
  .then((r1) => {
    console.log("Promise step 1 =>", r1.data);
    return fakeRequestWithPromise("Step 2", 80, false);
  })
  .then((r2) => {
    console.log("Promise step 2 =>", r2.data);
  })
  .catch((err) => {
    console.log("Promise chain failed:", err.message);
  });

/*
  9) ASYNC / AWAIT

  - `async` makes a function always return a Promise.
  - `await` pauses execution *inside* an async function until the Promise settles.

  It reads like synchronous code but remains non-blocking.
*/
section("9) Async/Await");

async function runAsyncAwaitDemo() {
  try {
    const r1 = await fakeRequestWithPromise("AA: Step 1", 120, false);
    console.log("await step 1 =>", r1.data);

    const r2 = await fakeRequestWithPromise("AA: Step 2", 120, false);
    console.log("await step 2 =>", r2.data);

    // Uncomment to see error handling
    // await fakeRequestWithPromise("AA: Fail", 120, true);

    return "Async/Await demo finished";
  } catch (err) {
    console.log("Async/Await caught error:", err.message);
    return "Async/Await demo failed";
  }
}

runAsyncAwaitDemo().then((msg) => console.log(msg));

/*
  Quick recap (1-liners):
  - Prototype: objects can delegate property/method lookup to another object.
  - Inheritance: link prototypes so child can use parent methods.
  - Class: nicer syntax, still prototype-based.
  - Callback: function called later; can get nested.
  - Promise: future value; then/catch.
  - Async/Await: cleaner Promise consumption with try/catch.
*/
