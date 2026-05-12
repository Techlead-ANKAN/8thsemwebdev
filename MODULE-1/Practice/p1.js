// Assignment - 1
// const express = require("express");
// const app = express();

// app.get("/", (req, res) => {
//     res.send("Welcome to my express server.")
// })

// app.listen(3000, () => {
//     console.log("server listening on port 3000");
// })

// Assignment - 2
// const express = require("express");
// const app = express();

// app.get("/", (req, res) => {
//     res.send("Welcome to Home page.")
// })

// app.get("/about", (req, res) => {
//     res.send("Welcome to about page.")
// })

// app.get("/contact", (req, res) => {
//     res.send("Welcome to contact page.")
// })

// app.get("/services", (req, res) => {
//     res.send("Welcome to services page.")
// })

// app.use((req, res) => {
//     res.send("404 page not found")
// })

// app.listen(3000, () => {
//     console.log("server listening on port 3000");
// })

// Assignment - 3
// const express = require("express");
// const app = express();

// app.get("/", (req, res) => {
//     res.send("Welcome to Home page.")
// })

// app.get("/about", (req, res) => {
//     res.send("Welcome to about page.")
// })

// app.get("/contact", (req, res) => {
//     res.send("Welcome to contact page.")
// })

// app.get("/services", (req, res) => {
//     res.send("Welcome to services page.")
// })

// app.get("/html", (req, res) => {
//     res.send(`<h1>Express Server</h1>
// <p>Learning HTML response in Express.js</p>
// <button>Start Learning</button>`)
// })

// app.use((req, res) => {
//     res.send("404 page not found")
// })

// app.listen(3000, () => {
//     console.log("server listening on port 3000");
// })

// // Assignment - 4
// const express = require("express");
// const app = express();

// app.get("/", (req, res) => {
//   res.send("Welcome to Home page.");
// });

// app.get("/about", (req, res) => {
//   res.send("Welcome to about page.");
// });

// app.get("/contact", (req, res) => {
//   res.send("Welcome to contact page.");
// });

// app.get("/services", (req, res) => {
//   res.send("Welcome to services page.");
// });

// app.get("/html", (req, res) => {
//   res.send(`<h1>Express Server</h1>
// <p>Learning HTML response in Express.js</p>
// <button>Start Learning</button>`);
// });

// const student = {
//   name: "Ankan",
//   course: "B.Tech CSE",
//   technology: "MERN Stack",
// };

// app.get("/student", (req, res) => {
//     res.json(student)
// });

// app.use((req, res) => {
//   res.send("404 page not found");
// });

// app.listen(3000, () => {
//   console.log("server listening on port 3000");
// });



// Assignment - 5
// Assignment - 5
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Home page.");
});

app.get("/about", (req, res) => {
  res.send("Welcome to about page.");
});

app.get("/contact", (req, res) => {
  res.send("Welcome to contact page.");
});

app.get("/services", (req, res) => {
  res.send("Welcome to services page.");
});

app.get("/html", (req, res) => {
  res.send(`<h1>Express Server</h1>
<p>Learning HTML response in Express.js</p>
<button>Start Learning</button>`);
});

const student = {
  name: "Ankan",
  course: "B.Tech CSE",
  technology: "MERN Stack",
};

app.get("/student", (req, res) => {
    res.json(student)
});

app.use((req, res) => {
  res.send("404 page not found");
});

app.listen(3000, () => {
  console.log("server listening on port 3000");
});
