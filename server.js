let fs = require("fs");
let cors = require("cors");
let express = require("express");
let bodyParser = require("body-parser");
let cookieParser = require("cookie-parser");
let session = require("express-session");
let productsRouter = require("./routes/products/product.routes");
let studentsRouter = require("./routes/students/student.routes");

let app = express();

app.use(express.static(__dirname + "/public"));

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use((req, res, next) => {
  console.log("req recieved", req.session, req.cookies);
  next();
});

app.use(cookieParser());

app.use((req, res, next) => {
  console.log("req recieved", req.session, req.cookies);
  next();
});

app.use(session({ secret: "Evariki cheppaku" }));

app.use((req, res, next) => {
  console.log("req recieved", req.session, req.cookies);
  next();
});

app.get("/count", (req, res) => {
  console.log(req.session);
  if (req.session.count) {
    req.session.count++;
  } else {
    req.session.count = 1;
  }
  res.send(`<h1>Count:${req.session.count}</h1>`);
});

function mid1(req, res, next) {
  console.log("simple middleware called");
  next();
}

app.use("/products", mid1, productsRouter);
app.use("/students", studentsRouter);

app.get("/", (req, res) => {
  res.send("Hi ra chinna... etlunnaru");
});

app.get("/durga", (req, res) => {
  res.send("This is durga");
});

app.listen(3400, () => {
  console.log("server running on 3400");
});
/*
  1. frontend
  (
    UI/UX developers
      1. Layout Design
      2. SRS Doc (user story design)
      3. UX enhance
      4. html,css,bootstap,tailwindcss

  )
      Javascript,
      Typescript,

      ReactJS(19)
        custom
        reusability
        refactoring
        decoupling
        scalability
        readability
        maintainabiilty
        Robustness
        Reliability
      
      NextJS
      Tanstack

      NodeJS
      ExpressJS
      MongoDB
      Mongoose

      GIT
      Deployment(AWS/netlify/vercel/firebase/docker)
      
*/
