# WEB DEVELOPMENT WITH NODE AND EXPRESS
# PAPER CODE: CSEN 4239
# SEMESTER EXAM SUGGESTION QUESTIONS

============================================================
QUESTION 1
============================================================
Say you have written following lines of code in JavaScript:

function Animal(legs) { this.legs = legs; }
Animal.prototype.walk = function() {
    console.log('walking on ' + this.legs + ' legs');
}

Now write a code snippet to do following activities:

• Create a Bird object inheriting the animal object using classical inheritance pattern with object.create().
• Add a fly method in Bird prototype object which will display “Bird can fly too”.
• Create a pigeon object and call the walk and fly methods.

============================================================
QUESTION 2
============================================================
ECMAScript 2015 or ES2015 or often called ES6 is a significant update to JavaScript programming language.

Write at least four new features introduced by ES6.

You have defined a class as shown below:

let Comedy = class Book2 {
    constructor(title, author){
        this.title = title;
        this.author = author;
    }
};

What is the output of Comedy.name?

============================================================
QUESTION 3
============================================================
Define the modules in Node.js.

What is the purpose of the module.exports and require()?
Explain with an example.

function Animal(legs) { this.legs = legs; }
Animal.prototype.walk = function() {
    console.log('walking on ' + this.legs + ' legs');
}

Now write a code snippet to do following activities:

• Create a Bird object inheriting the animal object using classical inheritance pattern with object.create().
• Add a fly method in Bird prototype object which will display “Bird can fly too”.
• Create a pigeon object and call the walk and fly methods.

============================================================
QUESTION 4
============================================================
What is promise in Node.js?

What is the function of resolve and reject in promise?

Who is providing these two arguments?

What is the initial state and result of a promise?

How the state of promise changed to fulfilled and rejected?

What are the methods used to register/subscribe the consuming function in promise?

============================================================
QUESTION 5
============================================================
What is the Spread Syntax or Spread Operator?
Explain its operation with an example.

What are the main features of async/await syntax?

How can you handle error in this syntax?

What is destructuring in JavaScript ES6?

Say you have defined following object:

const task = {
    id : “TSK001”,
    name : “Tiling and Flooring”,
    dates : {
        startDate : 1644551200000,
        endDate : 1644969599000,
    },
    status : “Completed”,
    tags : [ “Tower A”, “First Floor”, [“Tiling”, “Flooring”] ]
};

How can you get dates and tags properties in individual variables by performing nested destructuring on object and array?

============================================================
QUESTION 6
============================================================
Explain the purpose of the module.exports and require() in Node.js with an example.

What is the difference between exports and module.exports?

What will happen if you write two module.exports in a file?

How can you define a local module consists of more than one .js files in a folder and import it to other module?

Say you have written following code in a file app.js and run it in Node.
What will be the output?

module.exports = {name: 'Heritage'};
exports.institute = 'Kolkata';
console.log(exports === module.exports);
console.log(module);

============================================================
QUESTION 7
============================================================
In a normal login scenario you need to call the login function with in_email and in_password as parameters.

This function will get the user from database by calling an asynchronous function getUser(in_email) which will return the user object.

Next check the validity of password by calling another asynchronous function checkPassword(in_password, usrPassword) which will return true if password matches.

If matched then call another asynchronous function genJWT(in_password) to generate JWT token.

Implement this login function using async/await syntax with appropriate error handling.

============================================================
QUESTION 8
============================================================
What is the function of resolve and reject in promise?

Who is providing these two arguments?

What is the initial state and result of a promise?

How the state of promise changed to fulfilled and rejected?

What are the methods used to registered/subscribed the consuming function in promise?

“Imagine you are a kid. Your mom promises you that she’ll get you a new phone next week.”

You don’t know if you will get that phone until next week.

This is an example of promise which has three states:

• Pending: You don’t know if you will get that phone
• Fulfilled: Mom is happy, she buys you a brand new phone
• Rejected: Mom is unhappy, she doesn’t buy you a phone

Write code snippet for creating above promise and consuming that promise.

============================================================
QUESTION 9
============================================================
What is the function of Spread operator (…) in JavaScript?

Say you have declared two variable:

var myName = [["Pinaki","is", "my"]];
var aboutMe = ["Hi", ...myName, "name."];

Now answer following questions:

i. Write a command to clone myName’s content into aboutMe using spread operator.

ii. What will be output of console.log(aboutMe)?

iii. Write a command to add one more value "imaginary" in the myName.

iv. What will be output of console.log(aboutMe) after above change?

If this output differs from earlier one what is the reason behind it?

============================================================
QUESTION 10
============================================================
Define Lexical scope.

What is the output of the following code snippet?
Explain the reason.

var noLeg = 4;

function animal() {
    noLeg = 2;
    walk();
}

function walk() {
    var noLeg = 6;
}

animal();
console.log(noLeg);

============================================================
QUESTION 11
============================================================
Say a function outerFun(x) takes a single argument x, and returns a new function divFun(y) which returns the division of x by y.

The divFun is defined inside the outerFun.

What will be the value of result after execution of the following statement and what is the reason?

const result = outFn(40)(8);

What is Destructuring and where can you use this syntax?

Say you have defined following person objects:

const person1 = { name: 'Dipak Mukherjee', country: 'USA' };
const person2 = { name: 'Pratip Kumar', country: 'India', age: 35 };

Write suitable destructuring syntax to transfer the property values of the above objects in local variables fullname, place and years respectively.

If no age property is defined in the object consider default value 50.

Write the syntax for swapping two local variables using array destructuring.

============================================================
QUESTION 12
============================================================
What are the three ways of making objects in JavaScript?
Give example of each.

What are the three ways of writing asynchronous program in JavaScript?

Say you want to access movies from a web site using an API and display the movie list in a console application.

Write the code snippet in each way.

You can use request object or Axios for this purpose.

Create a Rectangle object by inheriting Shape object using classical inheritance with Object.create() and ES6 syntax.

The following code won’t print the person's name.
It will print undefined.
Can you explain why?
And how can we fix it?

function Person(name) {
    this.name = name;
}

Person.prototype.getName = () => {
    return this.name;
};

const tom = new Person('Tom');
console.log(tom.getName());

============================================================
QUESTION 13
============================================================
What is Hoisting in JavaScript?

Create an animal object with leg and ear properties and bark() and jump() methods using object initialization and Object.create function syntax.

Suppose you have following code snippet in the global scope:

console.log(rollNo); // 1
rollNo = 1004;
console.log(rollNo); // 2
console.log(greet("Prakash")); // 3

function greet(name){
    return 'Hello ' + name + '!';
}

var rollNo;

What will be the output of the lines 1,2 and 3?
Justify your answer.

What is the output printed in the console and why?

var noBr = 4;

function tree() {
    noBr = 8;
    branch();
}

function branch() {
    var noBr = 6;
}

tree();
console.log(noBr);

============================================================
QUESTION 14
============================================================
Say you have stored three questions in an array.

These questions will be asked one by one and after receiving answer from user the answer will be stored in another array.

After exiting the process you write all the answers stored in the array.

Write a code snippet using process module of Node.js to satisfy above use case.

What are the names of two core modules which are managing module dependency?

What are the steps followed to process the require function for loading a file?

============================================================
QUESTION 15
============================================================
What is the purpose of the process module in NodeJs?

Why importing of process module is not necessary while using its constructs?

Write the names of four events exposed by process object.

Write a code snippet to display a message:

“Process ends ${msg}”

when process exited, where msg parameter value is “successfully”.

Explain the difference between Event and Callback with suitable example.

Write a code snippet and explain how custom event is raised and handled in NodeJs.

============================================================
QUESTION 16
============================================================
What is the function of body-parser middleware?

How can you use it to extract URL encoded data submitted through Post request?

Explain briefly the function of error handling middleware with an example.

Following route handler in express will generate an error which will be display in browser as “Internal Server Error”.

Who is responsible for generating that error response?

router.get("/bad", (req, res) => {
    const a = 1;
    res.send(a + b);
})

Following route handler will throw an error and your application crashes and exits.

What is the reason behind it?

How can you handle this error gracefully?

app.get('/myroute', async (req, res) => {
    throw new Error('My error!');
});

============================================================
QUESTION 17
============================================================
Write down at least five advantages of Express.js.

Create an express application that will handle following request urls and generate the response.

Use Router module of express in separate file exprouter.js and use it in server.js.

Request URL:

localhost:5000/rt/                  -> Heritage Home Page
localhost:5000/rt/about            -> About Us
localhost:5000/rt/student/rollNo   -> If rollNo = 0 display Not a Student Page otherwise display Student Page

For every access of the request url the server date will be displayed in console.

You must display “Node server is running” in console after starting of the web server.

What is the command for running the above web server in node.js?

============================================================
QUESTION 18
============================================================
Following route handler in express will generate an error which will be display in browser “Internal Server Error”.

Who is responsible for generating that error response?

router.get("/bad", (req, res) => {
    const a = 1;
    res.send(a + b);
})

Following route handler will throw an error and your application crashes and exits.

What is the reason behind it?

How can you handle this error gracefully?

============================================================
QUESTION 19
============================================================
Explain the process model of Node.js and how is it differ from traditional web server model.

Write at least four advantages of Node.js.

What are the two main dependencies of Node.js?

What is the main function of Libuv library in NodeJs?

How many additional threads are provided by this library by default?

Write a code snippet for creating web server using http module of Node.js.

============================================================
QUESTION 20
============================================================
What are the two types of Web frameworks available in the market?

Briefly describe Express.Js.

Write name of at least four frameworks for Node.js used for web application development.

What are the tasks generally performed by middleware?

Define middleware in context of Node JS and briefly describe how Node JS middleware works.

============================================================
QUESTION 21
============================================================
You have to create an ActivityGr table in MySql database name ActivityDB.

Assume MySQL credentials:

USER: root
PASSWORD: hit
HOST: localhost

Create code snippets in Node to perform following functions:

• Create database named ActivityDB
• Create ActivityGr table
• Show all records stored in the table
• Write command to execute above code snippets

============================================================
QUESTION 22
============================================================
What is template engine?

Specify few advantages of Template engine.

Give name of at least three template engines for Node.js.

How to use EJS in Express application?

Write down the steps with brief explanation of using EJS template in an Express application.

============================================================
QUESTION 23
============================================================
What is partial in EJS?

Develop an EJS template student.ejs in views folder which will show a list of student names.

Use partials:

• title.ejs
• header.ejs
• footer.ejs

============================================================
QUESTION 24
============================================================
Write down the difference between validation and sanitization.

Why do you need server-side validation?

What is express-validator?

Why should you use it?

Give names of three standard validator and sanitizer available in express-validator.

============================================================
QUESTION 25
============================================================
What is Template?

What is the function of Template Engine for Node.js?

Write the names of at least four template engines for Node.js.

Write fundamental rules of Jade Template Engine.

============================================================
QUESTION 26
============================================================
What is Validation and sanitization?

What is express-validator and write down its features?

Explain the syntax and function of check() method of express-validator.

============================================================
QUESTION 27
============================================================
Explain the syntax and function of check() method of express-validator.

What is the function of validationResult() in express-validator?

============================================================
QUESTION 28
============================================================
What is cookie and its usage in browser environment?

Explain how cookies work with an example.

Write names of different types of cookies.

What is the main difference between a session and a cookie?

============================================================
QUESTION 29
============================================================
Describe briefly Net module.

Explain at least three key functionalities of this module.

Write a simple TCP client-server application in node.js using net module.

============================================================
QUESTION 30
============================================================
What is the purpose of the Nodemailer and Mailgen packages?

Describe briefly the steps to be followed for sending emails using nodemailer API.

What is Multer?

What is the purpose of Multer storage engine?

============================================================
QUESTION 31
============================================================
Develop an Express application using MVC pattern to perform CRUD operation in MySQL table Institute.

Use separate:

• Model
• Controller
• Routes
• server.js

============================================================
QUESTION 32
============================================================
Create an email body using mailgen module.

Generate HTML email.

Send generated mail body using nodemailer package.

============================================================
QUESTION 33
============================================================
Develop an Express application using MVC pattern to perform CRUD operation in MySQL table Item.

============================================================
QUESTION 34
============================================================
Write a simple express application to upload a file using multer package.

Conditions:

• Allow only jpeg/jpg/png
• Rename uploaded file using Date.now()
• File size less than 1 MB

============================================================
QUESTION 35
============================================================
What is Multipart Data?

Briefly describe features of Multer module.

Write a simple express application for uploading a single file using Multer package.

============================================================
QUESTION 36
============================================================
Create a REST API using MVC pattern for faculty table in MySQL database InstDB.

Perform following operations:

• Create faculty
• Find faculty by id
• Update faculty by id

============================================================
QUESTION 37
============================================================
What is socket?

Which node.js module provides an asynchronous network wrapper over operating system level sockets?

What is the purpose of createServer() and createConnection() functions?

Write a TCP server program which will serve multiple clients.

After receiving data from a client it will echo it to all other clients.

When a client terminates its connection server will notify all other clients.

Write a simple TCP client to test this functionality.

