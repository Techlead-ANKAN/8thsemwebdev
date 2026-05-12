/*
====================================================================
                    NODE.JS HTTP MODULE (FULL NOTES)
====================================================================

WHAT IS HTTP MODULE?
------------------------------------------------------------
- Built-in Node.js module
- Used to create web servers
- Handles HTTP requests & responses

IMPORT:
------------------------------------------------------------
const http = require("http");

====================================================================
CORE CONCEPT:
------------------------------------------------------------
👉 http.createServer(requestListener)

- requestListener = function(req, res)
- req → request object (client → server)
- res → response object (server → client)

====================================================================
*/


const http = require("http");


/*
====================================================================
STEP 1: REQUEST LISTENER FUNCTION
------------------------------------------------------------
Good practice: Name function based on purpose
====================================================================
*/

const requestListener = (req, res) => {

    console.log("\n===== NEW REQUEST =====");

    /*
    ============================================================
    REQUEST OBJECT PROPERTIES
    ============================================================
    */

    console.log("URL:", req.url);          // path
    console.log("Method:", req.method);    // GET, POST
    console.log("Headers:", req.headers);  // metadata


    /*
    ============================================================
    ROUTING (VERY IMPORTANT)
    ============================================================
    */

    if (req.url === "/") {

        // HOME ROUTE
        res.writeHead(200, { "Content-Type": "text/html" });

        res.write("<h1>🏠 Home Page</h1>");
        res.write("<p>Welcome to Node.js Server</p>");
        res.end();


    } else if (req.url === "/about") {

        // ABOUT ROUTE
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end("<h1>📄 About Page</h1>");


    } else if (req.url === "/contact") {

        // CONTACT ROUTE
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end("<h1>📞 Contact Page</h1>");


    } else if (req.url === "/api") {

        /*
        ============================================================
        JSON RESPONSE (API)
        ============================================================
        */

        res.writeHead(200, { "Content-Type": "application/json" });

        const data = {
            name: "Ankan",
            role: "Full Stack Developer",
            status: "Learning Node.js 🚀"
        };

        res.end(JSON.stringify(data));


    } else if (req.url === "/write-demo") {

        /*
        ============================================================
        res.write() vs res.end()
        ============================================================
        */

        res.writeHead(200, { "Content-Type": "text/html" });

        res.write("<h1>Writing Part 1</h1>");
        res.write("<h2>Writing Part 2</h2>");
        res.end("<p>Final End</p>");


    } else {

        /*
        ============================================================
        404 HANDLING
        ============================================================
        */

        res.writeHead(404, { "Content-Type": "text/html" });

        res.end("<h1>❌ 404 Page Not Found</h1>");
    }
};


/*
====================================================================
STEP 2: CREATE SERVER
====================================================================
*/

const server = http.createServer(requestListener);


/*
====================================================================
STEP 3: START SERVER
------------------------------------------------------------
server.listen(port, host, callback)
====================================================================
*/

server.listen(3000, "localhost", () => {
    console.log("\n🚀 Server running at http://localhost:3000");
});


/*
====================================================================
EXTRA: HTTP METHODS & STATUS CODES
====================================================================
*/

console.log("\nAvailable HTTP Methods:");
console.log(http.METHODS);

console.log("\nHTTP Status Codes:");
console.log(http.STATUS_CODES);


/*
====================================================================
HOW TO TEST (IMPORTANT)
====================================================================

Open browser:

http://localhost:3000/
http://localhost:3000/about
http://localhost:3000/contact
http://localhost:3000/api
http://localhost:3000/write-demo
http://localhost:3000/random

====================================================================


KEY TAKEAWAYS
====================================================================

✔ http module = create server
✔ req = incoming request
✔ res = outgoing response
✔ res.write() = send partial data
✔ res.end() = finish response
✔ writeHead() = set headers
✔ routing = req.url
✔ JSON response = API creation
✔ listen() = start server

====================================================================
*/