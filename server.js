let fs = require("fs");
let cors = require("cors");
let express = require("express");
let bodyParser = require("body-parser");
let { checkCredentials } = require("./utils");
let { mid1 } = require("./middlewares/product-middlewares");
let productsRouter = require("./routes/products/product.routes");
let studentsRouter = require("./routes/students/student.routes");
let todosRouter = require("./routes/todos/todos.router");

const cookieParser = require("cookie-parser");

let app = express();

app.use(express.static(__dirname + "/public"));

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cookieParser());

app.use("/products", mid1);

async function checkCookieAuth(req, res, next) {
  let user = await checkCredentials(req.cookies);

  if (user) {
    next();
  } else {
    res.redirect("/login.html");
  }
}
app.post("/login", async (req, res) => {
  var user = await checkCredentials(req.body);
  if (user) {
    res.cookie("username", user.username);
    res.cookie("password", user.password);
    res.cookie("userId", user.id);
    res.redirect("/UserTodos.html");
  } else {
    res.redirect("/login-error-page.html");
  }
});
app.get("/logout", (req, res) => {
  res.clearCookie("username");
  res.clearCookie("password");
  res.clearCookie("userId");
  res.send("Cookie cleared");
});
app.use("/products", productsRouter);
app.use("/students", checkCookieAuth, studentsRouter);
app.use("/todos", checkCookieAuth, todosRouter);

app.get("/abc", (req, res) => {
  res.cookie("coo1", "praveen");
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
