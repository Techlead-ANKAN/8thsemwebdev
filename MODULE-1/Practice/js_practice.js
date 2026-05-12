// PART - 1

// Assignment - 1
// function greet(){
//     console.log("Welcome to JavaScript")
// }

// greet();



// Assignment - 2
// const addNumbers = (a, b) => {
//     console.log(a+b);
// }

// addNumbers(10, 20);



// Assignment - 3
// const multiply = (a, b) => {
//     return(a*b);
// }

// const c = multiply(2, 3);
// console.log(c);



// PART - 2


// Assignment - 1
// const student = {
//     name: "Ankan",
//     age: 25,
//     course: "PEGA"
// };

// console.log(student.name);
// console.log(student.age);
// console.log(student.course);


// Assignment - 2
// const employee = {
//     name: "Ankan",
//     salary: 26000,
//     introduce: () => {
//         console.log("My name is " + employee.name)
//     }
// }

// employee.introduce();


// Assignment - 3 & 4
// function Car(brand, model){
//     this.brand = brand;
//     this.model = model;
// }

// const car1 = new Car("BMW", "220i");
// console.log(car1);


// Car.prototype.display = function() {
//     console.log(`Model: ${this.model} & Brand: ${this.brand}`);
// }

// car1.display();


// Assignment - 5
// class Person {
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }

//     greet(){
//         console.log(`Hello my name is ${this.name}`);
//     }
// }

// const p1 = new Person("Ankan", 22);

// p1.greet();



// Assignement - 6
// class Animal{
//     constructor(name){
//         this.name = name;
//     }
// }

// class Dog extends Animal{
//     constructor(name){
//         super(name);
//     }

//     bark(){
//         console.log("Dog is barking")
//     }
// }

// const dog1 = new Dog("Tommy");

// console.log(dog1.name);

// dog1.bark();



// PART - 3


// Assignment - 1
// console.log('start');
// console.log('processing');
// console.log('end');


// Assignment - 2
// console.log("start");

// setTimeout(() => {
//     console.log("processing")
// }, 2000)

// console.log("end")


// Assignment - 3
// const greet = () => {
//     console.log("Welcome user")
// }

// const processUser = (callback) => {
//     callback();
// }

// processUser(greet);



// Assignment - 4
// setTimeout(() => {
//     console.log("step 1")
//     setTimeout(()=>{
//         console.log("step 2")
//         setTimeout(() => {
//             console.log("step 3")
//         }, 1000)
//     }, 1000)
// }, 1000)


// Assignment - 5 & 6
// const myPromise = new Promise((resolve, reject) => {
//     const flag = false;

//     if(flag){
//         resolve("Login successful");
//     }else {
//         reject("Login failure");
//     }
// })

// myPromise
//     .then((resolve) => {
//         console.log(resolve)
//     })
//     .catch((error) => {
//         console.log(error)
//     })


// Assignment - 7
// const login = new Promise((resolve, reject) => {

//     let success = true;

//     if(success){
//         resolve("Login Successful");
//     }
//     else{
//         reject("Login Failed");
//     }

// });

// async function checkLogin(){
//     const result = await login;

//     console.log(result);
// }

// checkLogin();



// Assignment - 8
// const login = new Promise((resolve, reject) => {

//     let success = true;

//     if(success){
//         resolve("Login Successful");
//     }
//     else{
//         reject("Login Failed");
//     }

// });

// async function checkLogin(){
//     try {
//         const result = await login;
//         console.log(result);
//     } catch (error) {
//         console.log(error)
//     }

// }