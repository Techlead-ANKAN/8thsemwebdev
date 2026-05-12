// 🔹 Q: Define Lexical Scope and explain output

/*
Lexical Scope:
Variables are accessed based on where they are written in the code.
Inner functions can access outer variables, but local variables do not affect outer scope.
*/

// Given Code
var noLeg = 4;   // global variable

function animal() {
    noLeg = 2;   // modifies global variable
    walk();      // calls another function
}

function walk() {
    var noLeg = 6;  // local variable (only inside walk)
    // This does NOT affect global noLeg
}

// Call function
animal();

// Final output
console.log(noLeg); // 2

/*
🔍 Step-by-step:

1. Initially → noLeg = 4 (global)
2. animal() runs → noLeg = 2 (global updated)
3. walk() runs → creates local noLeg = 6 (only inside walk)
4. Global noLeg remains 2

✅ Output: 2
*/