// ===============================
// BUFFER COMPLETE PRACTICE FILE
// ===============================


// 1. Buffer.alloc(n)
// Creates buffer of size n filled with 0
const buf1 = Buffer.alloc(5);
console.log("1. Buffer.alloc:", buf1);


// 2. Buffer.from("string")
// Converts string to buffer (ASCII / UTF-8 values)
const buf2 = Buffer.from("Ankan");
console.log("\n2. Buffer.from:", buf2);


// 3. Reading from buffer (byte-wise)
console.log("\n3. Reading buffer:");
console.log(buf2[0]); // A
console.log(buf2[1]); // n
console.log(buf2[2]); // k
console.log(buf2[3]); // a
console.log(buf2[4]); // n


// 4. Buffer → String
console.log("\n4. Buffer to String:");
console.log(buf2.toString());


// 5. Writing into buffer
const buf3 = Buffer.alloc(5);
buf3.write("Hi");
console.log("\n5. Writing into buffer:");
console.log(buf3.toString());


// 6. Modifying buffer (byte level)
const buf6 = Buffer.from("Ankan");
buf6[1] = 65; // ASCII of 'A'
console.log("\n6. Modified buffer:");
console.log(buf6.toString());


// 7. Buffer → JSON
const buf4 = Buffer.from("Ankan");
console.log("\n7. Buffer to JSON:");
console.log(buf4.toJSON());


// 8. Filling buffer
const buf5 = Buffer.alloc(5);
buf5.fill(1);
console.log("\n8. Buffer.fill:");
console.log(buf5);


// ===============================
// ADVANCED METHODS
// ===============================


// 9. Buffer.copy()
// Copy contents from one buffer to another
const source = Buffer.from("Hello");
const target = Buffer.alloc(10);

source.copy(target);
console.log("\n9. Buffer.copy:");
console.log("Target:", target.toString());


// 10. Buffer.concat()
// Join multiple buffers
const b1 = Buffer.from("Hello ");
const b2 = Buffer.from("World");

const combined = Buffer.concat([b1, b2]);
console.log("\n10. Buffer.concat:");
console.log(combined.toString());


// 11. Buffer.slice()
// Extract part of buffer
const buf7 = Buffer.from("Hello World");

const sliced = buf7.slice(0, 5);
console.log("\n11. Buffer.slice:");
console.log(sliced.toString());


// 12. Buffer.compare()
// Compare two buffers
const c1 = Buffer.from("ABC");
const c2 = Buffer.from("ABD");

const result = Buffer.compare(c1, c2);

console.log("\n12. Buffer.compare:");
if (result === 0) {
    console.log("Buffers are equal");
} else if (result < 0) {
    console.log("c1 comes before c2");
} else {
    console.log("c1 comes after c2");
}


// ===============================
// EXTRA (IMPORTANT UNDERSTANDING)
// ===============================


// Overflow example
const overflowBuf = Buffer.alloc(3);
overflowBuf.write("Hello");

console.log("\nExtra: Overflow behavior:");
console.log(overflowBuf.toString()); // Only "Hel"



// Sequential writing example
const seqBuf = Buffer.alloc(6);
seqBuf.write("Hi");
seqBuf.write("JS", 2); // write starting from index 2

console.log("\nExtra: Sequential write:");
console.log(seqBuf.toString());


// ===============================
// END
// ===============================


// ============================================================
// NODE.JS PROCESS MODULE - REQUIRED PROPERTIES (FROM NOTES)
// ============================================================

/*
============================================================
1. process.stdout
------------------------------------------------------------
- Writable stream
- Used to display output on terminal
*/
process.stdout.write("This is stdout output\n");


/*
============================================================
2. process.stderr
------------------------------------------------------------
- Writable stream
- Used to display error messages
*/
process.stderr.write("This is stderr (error output)\n");


/*
============================================================
3. process.stdin
------------------------------------------------------------
- Readable stream
- Used to take input from terminal
*/

// Uncomment to test
/*
process.stdout.write("Enter something: ");
process.stdin.on("data", (data) => {
    console.log("You entered:", data.toString().trim());
    process.exit();
});
*/


/*
============================================================
4. process.argv
------------------------------------------------------------
- Array containing command line arguments
- Format: [node, file.js, arg1, arg2...]
*/
console.log("Arguments:", process.argv);


/*
============================================================
5. process.execPath
------------------------------------------------------------
- Absolute path of Node.js executable
*/
console.log("Exec Path:", process.execPath);


/*
============================================================
6. process.env
------------------------------------------------------------
- Object containing environment variables
*/
console.log("Environment Variables (sample):", process.env.PATH);


/*
============================================================
7. process.exitCode
------------------------------------------------------------
- Exit code of process
*/
console.log("Exit Code:", process.exitCode);


/*
============================================================
8. process.config
------------------------------------------------------------
- Configuration details used to compile Node.js
*/
console.log("Config:", process.config);


/*
============================================================
9. process.pid
------------------------------------------------------------
- Process ID
*/
console.log("Process ID:", process.pid);


// ============================================================
// NODE.JS - STDIN & STDOUT (COMPLETE NOTES + HANDS-ON)
// ============================================================


/*
============================================================
WHAT IS STDOUT?
------------------------------------------------------------
- stdout = Standard Output Stream
- It is a WRITABLE stream
- Used to display output on terminal
- Similar to console.log(), but more low-level
============================================================
*/

// Basic stdout example
process.stdout.write("Hello from stdout\n");


/*
Difference: console.log vs stdout.write

console.log:
✔ Automatically adds newline
✔ Easy to use

stdout.write:
✔ No automatic newline
✔ More control
*/

console.log("Using console.log");
process.stdout.write("Using stdout.write\n");


/*
============================================================
WHAT IS STDIN?
------------------------------------------------------------
- stdin = Standard Input Stream
- It is a READABLE stream
- Used to take input from user (keyboard)
- Works using events (event-driven)
============================================================
*/


/*
============================================================
BASIC INPUT EXAMPLE
------------------------------------------------------------
- "data" event triggers when user enters input
============================================================
*/

// Uncomment to test input
/*
process.stdout.write("Enter your name: ");

process.stdin.on("data", (data) => {
    console.log("Hello", data.toString().trim());
    process.exit(); // stops program after input
});
*/


/*
============================================================
IMPORTANT: data.toString().trim()
------------------------------------------------------------
- data comes as BUFFER
- toString() converts buffer → string
- trim() removes newline (\n)
============================================================
*/


/*
============================================================
MULTIPLE INPUT HANDLING (ADVANCED)
------------------------------------------------------------
- Taking multiple inputs one by one
============================================================
*/

// Uncomment to test
/*
const questions = [
    "What is your name?",
    "What are you doing?",
    "Favorite language?"
];

let index = 0;
const answers = [];

process.stdout.write(questions[index] + " ");

process.stdin.on("data", (data) => {
    answers.push(data.toString().trim());
    index++;

    if (index < questions.length) {
        process.stdout.write(questions[index] + " ");
    } else {
        console.log("\nAll Answers:", answers);
        process.exit();
    }
});
*/


/*
============================================================
KEY CONCEPTS
============================================================

✔ stdin → input (Readable Stream)
✔ stdout → output (Writable Stream)

✔ Both are STREAMS (very important concept)

✔ stdin works with events:
   process.stdin.on("data", callback)

✔ stdout is used for printing:
   process.stdout.write()

✔ Input comes as BUFFER → convert to string

✔ process.exit() is often used to stop program


============================================================
REAL LIFE USE CASES
============================================================

✔ CLI tools (like npm, git)
✔ Taking user input
✔ Building terminal apps
✔ Interactive scripts


============================================================
FINAL UNDERSTANDING
============================================================

stdin  = input (keyboard → program)
stdout = output (program → terminal)

Node.js is event-driven → input handled using events

============================================================
*/

// ============================================================
// NODE.JS EVENTS (COMPLETE NOTES + HANDS-ON)
// ============================================================


/*
============================================================
WHAT ARE EVENTS IN NODE.JS?
------------------------------------------------------------
- Node.js is EVENT-DRIVEN
- Everything works using events (click, data, request, etc.)

Definition:
👉 Event = An action or occurrence (like user input, file read)

👉 Node.js reacts to events instead of running line-by-line like normal programs
============================================================
*/


/*
============================================================
EVENT EMITTER (CORE CONCEPT)
------------------------------------------------------------
- Node.js uses EventEmitter class
- It allows:
   ✔ Create events
   ✔ Listen to events
   ✔ Trigger events

Think:
👉 "Emitter" = creates event
👉 "Listener" = listens and reacts
============================================================
*/


// Import EventEmitter class
const EventEmitter = require("events");

// Create object of EventEmitter
const emitter = new EventEmitter();


/*
============================================================
1. ADDING EVENT LISTENER (on)
------------------------------------------------------------
- .on(eventName, callback)
- Listens to an event
============================================================
*/

emitter.on("greet", () => {
    console.log("Hello Ankan 👋");
});


/*
============================================================
2. EMITTING EVENT (emit)
------------------------------------------------------------
- .emit(eventName)
- Triggers the event
============================================================
*/

emitter.emit("greet"); // triggers above listener


/*
============================================================
3. PASSING DATA WITH EVENTS
------------------------------------------------------------
- You can pass arguments while emitting
============================================================
*/

emitter.on("welcome", (name) => {
    console.log("Welcome", name);
});

emitter.emit("welcome", "Ankan");


/*
============================================================
4. MULTIPLE LISTENERS
------------------------------------------------------------
- One event → multiple listeners
============================================================
*/

emitter.on("multi", () => {
    console.log("Listener 1");
});

emitter.on("multi", () => {
    console.log("Listener 2");
});

emitter.emit("multi");


/*
============================================================
5. ONCE EVENT
------------------------------------------------------------
- .once() runs ONLY one time
============================================================
*/

emitter.once("onlyOnce", () => {
    console.log("This runs only once");
});

emitter.emit("onlyOnce");
emitter.emit("onlyOnce"); // won't run again


/*
============================================================
6. REMOVING LISTENER
------------------------------------------------------------
- removeListener / off()
============================================================
*/

const myFunc = () => {
    console.log("This should be removed");
};

emitter.on("removeTest", myFunc);

// Remove it
emitter.off("removeTest", myFunc);

emitter.emit("removeTest"); // nothing happens


/*
============================================================
7. ERROR EVENT (IMPORTANT ⚠️)
------------------------------------------------------------
- If 'error' event is not handled → program crashes
============================================================
*/

emitter.on("error", (err) => {
    console.log("Handled Error:", err.message);
});

emitter.emit("error", new Error("Something went wrong"));


/*
============================================================
REAL LIFE CONNECTION
------------------------------------------------------------

Node uses events everywhere:

✔ HTTP request received
✔ File read complete
✔ User input received
✔ Database response

👉 Example:
server.on("request", callback)
============================================================
*/


/*
============================================================
RELATION WITH PROCESS MODULE
------------------------------------------------------------

👉 process is ALSO an EventEmitter

Example:
process.on("exit", (code) => {
    console.log("Process exiting with code:", code);
});

process.on("uncaughtException", (err) => {
    console.log("Unhandled Error:", err.message);
});
============================================================
*/


// Example of process events
process.on("exit", (code) => {
    console.log("Process ended with code:", code);
});

// Trigger exit manually
// process.exit(0);


/*
============================================================
KEY TAKEAWAYS
============================================================

✔ Node.js = Event Driven
✔ EventEmitter = Core class
✔ .on() → listen
✔ .emit() → trigger
✔ .once() → one-time event
✔ process is also EventEmitter

============================================================
*/