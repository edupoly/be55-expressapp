let fs = require("fs");
let cors = require("cors");
let express = require("express");
let bodyParser = require("body-parser");
let app = express();

app.use(express.static(__dirname + "/public"));

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hi ra chinna... etlunnaru");
});

app.get("/durga", (req, res) => {
  res.send("This is durga");
});

app.get("/products", (req, res) => {
  var buf = fs.readFileSync("./products.txt");
  res.send(buf.toString());
});

//routing with queryParams
app.get("/filterProducts", (req, res) => {
  console.log(req.query);
  var buf = fs.readFileSync("./products.txt");
  var { products } = JSON.parse(buf.toString());
  var filteredProducts = products.filter((product) => {
    return (
      product.price <= +req.query.price && product.rating >= +req.query.rating
    );
  });
  res.send(filteredProducts);
});

//parameterized routing
app.get("/products/:id", (req, res) => {
  console.log(req.params);
  var buf = fs.readFileSync("./products.txt");
  var { products } = JSON.parse(buf.toString());
  var selectedProduct = products.find((product) => product.id == req.params.id);

  res.send(selectedProduct);
});

//POST request handling bodyParser
app.post("/addStudent", (req, res) => {
  console.log(req.body);
  var buf = fs.readFileSync("./students.txt");
  var students = JSON.parse(buf.toString());
  students.push(req.body);
  fs.writeFileSync("./students.txt", JSON.stringify(students));
  res.send("ipoindi ra babu");
});

app.delete("/deleteStudent/:index", (req, res) => {
  var buf = fs.readFileSync("./students.txt");
  var students = JSON.parse(buf.toString());
  students.splice(req.params.index, 1);
  fs.writeFileSync("./students.txt", JSON.stringify(students``));
  res.send("delete Ipoindi");
});

app.listen(3400, () => {
  console.log("server running on 3400");
});
