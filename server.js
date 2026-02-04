let fs = require("fs");
let cors = require("cors");
let express = require("express");
let jwt = require("jsonwebtoken");
let bodyParser = require("body-parser");
let {
  mid1,
  checkAuthentication,
} = require("./middlewares/product-middlewares");
let productsRouter = require("./routes/products/product.routes");
let studentsRouter = require("./routes/students/student.routes");
const { checkCredentials } = require("./utils/user.utils");

let app = express();

app.use(express.static(__dirname + "/public"));

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.post("/login", async (req, res) => {
  let user = await checkCredentials(req.body);
  if (user) {
    var token = jwt.sign({ ...user }, "edo secret");
    res.header("token", token);
    res.send("Bagunnava");
  } else {
    res.send("evarra nuvvu");
  }
});

app.use(checkAuthentication);

app.use("/products", productsRouter);
app.use("/students", studentsRouter);

app.get("/abc", (req, res) => {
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
