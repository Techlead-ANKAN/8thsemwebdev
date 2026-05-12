// // Objects
// const student = {
//     fullName: "Ankan Maity",
//     marks: 90.0,
//     printMarks: function () {
//         console.log("Marks = ", this.marks);
//     }
// }

// // Prototype
// const employee = {
//     calcTax() {
//         console.log("tax rate is 10%")
//     }
// }

// const ankan = {
//     salary: 50000
// }

// const josh = {
//     salary: 100000,
//     calcTax() {
//         console.log("tax rate is 22%");
//     }
// }

// ankan.__proto__ = employee

// // Class

// class ToyotaCar {

//     constructor(){
//         console.log("creating new object")
//     }

//     start(){
//         console.log("start");
//     }

//     stop(){
//         console.log("stop");
//     }

//     setBrand(brand){
//         this.brandName = brand
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("Fortuner car")

// let data = "secret info"
// class User {
//     constructor(name, email){
//         this.name = name;
//         this.email = email;
//     }

//     viewData() {
//         console.log("Website data = ", data);
//     }
// }

// class Admin extends User{
//     constructor(name, email){
//         super(name, email);
//     }

//     editData(){
//         data = "new data";
//     }
// }


// let student1 = new User("Ankan", "ankan@gmail.com");

// let admin1 = new Admin("Admin", "admin@gmail.com");


// Sync
// console.log("1");
// console.log("2");
// console.log("3");


// Async
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

console.log("End");