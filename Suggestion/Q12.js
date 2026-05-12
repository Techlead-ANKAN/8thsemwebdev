// 🔹 Three Ways of Creating Objects in JavaScript


// 1. Object Literal
const student = {
    name: "Ankan",
    age: 22
};

console.log(student);


// 2. Constructor Function
function Car(brand) {
    this.brand = brand;
}

const car1 = new Car("Toyota");

console.log(car1);


// 3. ES6 Class
class Employee {

    constructor(name) {
        this.name = name;
    }
}

const emp1 = new Employee("Rahul");

console.log(emp1);




// ==========================================================
// 🔹 Three Ways of Writing Asynchronous Code
// ==========================================================


/*
Methods:
1. Callback
2. Promise
3. Async / Await
*/


// ----------------------------------------------------------
// 1. Callback
// ----------------------------------------------------------

function getMovies(callback) {

    setTimeout(() => {

        callback(["Kalki", "Avengers", "Batman"]);

    }, 1000);
}

getMovies(function(movies) {

    console.log(movies);
});


/*
✅ Output after 1 second:
[ 'Kalki', 'Avengers', 'Batman' ]
*/




// ----------------------------------------------------------
// 2. Promise
// ----------------------------------------------------------

function getMoviesPromise() {

    return new Promise((resolve, reject) => {

        resolve(["KGF", "Pushpa", "Jawan"]);
    });
}

getMoviesPromise()
    .then((movies) => {

        console.log(movies);
    });


/*
✅ Output:
[ 'KGF', 'Pushpa', 'Jawan' ]
*/




// ----------------------------------------------------------
// 3. Async / Await
// ----------------------------------------------------------

function fetchMovies() {

    return Promise.resolve(["Iron Man", "Thor", "Hulk"]);
}


async function showMovies() {

    const movies = await fetchMovies();

    console.log(movies);
}

showMovies();


/*
✅ Output:
[ 'Iron Man', 'Thor', 'Hulk' ]
*/





// ==========================================================
// 🔹 Classical Inheritance using Object.create()
// ==========================================================


// Parent Object
const Shape = {

    showShape() {
        console.log("This is Shape");
    }
};


// Child Object
const Rectangle = Object.create(Shape);

Rectangle.showRectangle = function() {

    console.log("This is Rectangle");
};


Rectangle.showShape();
Rectangle.showRectangle();





// ==========================================================
// 🔹 Inheritance using ES6 Classes
// ==========================================================


// Parent Class
class ShapeClass {

    showShape() {
        console.log("This is Shape");
    }
}


// Child Class
class RectangleClass extends ShapeClass {

    showRectangle() {
        console.log("This is Rectangle");
    }
}


const rect = new RectangleClass();

rect.showShape();
rect.showRectangle();





// ==========================================================
// 🔹 Why undefined is printed?
// ==========================================================


function Person(name) {

    this.name = name;
}


// Wrong Way
Person.prototype.getName = () => {

    return this.name;
};


const tom = new Person("Tom");

console.log(tom.getName());


/*
❌ Output:
undefined

Reason:
Arrow functions do not have their own this.
*/


// ==========================================================
// 🔹 Correct Solution
// ==========================================================


function PersonFixed(name) {

    this.name = name;
}


// Correct Function
PersonFixed.prototype.getName = function() {

    return this.name;
};


const tom2 = new PersonFixed("Tom");

console.log(tom2.getName());


/*
✅ Output:
Tom
*/