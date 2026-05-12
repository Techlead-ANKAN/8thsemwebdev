// ==========================================================
// 🔹 Asking Questions using process module in Node.js
// ==========================================================


const readline = require("readline");


// Create interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// Questions Array
const questions = [
    "What is your name?",
    "What is your age?",
    "What is your country?"
];


// Answers Array
const answers = [];


// Question Counter
let index = 0;


// Function to ask questions
function askQuestion() {

    // Stop condition
    if (index === questions.length) {

        console.log("\nAnswers:");

        answers.forEach((ans, i) => {
            console.log(`Q${i + 1}: ${ans}`);
        });

        rl.close();

        return;
    }

    // Ask Question
    rl.question(questions[index] + " ", (answer) => {

        answers.push(answer);

        index++;

        askQuestion();
    });
}


// Start Process
askQuestion();





// ==========================================================
// 🔹 Two Core Modules managing module dependency
// ==========================================================


/*
1. require()
2. module.exports
*/





// ==========================================================
// 🔹 Steps followed by require() function
// ==========================================================


/*
1. Resolve the file path

2. Load the file

3. Wrap the module code inside a function

4. Execute the module code

5. Return module.exports object
*/





// ==========================================================
// 🔹 Student.js Module
// ==========================================================


/*
// Student.js

module.exports = function (stdName, rollNo) {

    this.stdName = stdName;
    this.rollNo = rollNo;

    this.stdInfo = function () {

        return this.stdName + " " + this.rollNo;
    };
}
*/




// ==========================================================
// 🔹 app.js File
// ==========================================================


// Import Module
const Student = require("./Student");


// Create Object
const std1 = new Student("Ankan Maity", 101);


// Display Data
console.log(std1.stdInfo());



/*
✅ Output:
Ankan Maity 101
*/