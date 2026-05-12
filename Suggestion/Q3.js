/* 
Modules: These are files that contains reusable code (functions, objects, variables).

Node.js follows a modular architecture, meaning you can split your application into smaller, manageable pieces.

Module.exports is used to export code from one module so that it can be used in another file.

require() is used to import code from another module or file.

Example:

// exporting from math.js
fucntion add(a, b){
    return (a+b)
}

// importing in app.js
const math = require("./math")
console.log(math.add(2, 4))

*/