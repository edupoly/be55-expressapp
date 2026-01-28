let express = require("express");
let router = express.Router();
let fs = require("fs");
//POST request handling bodyParser
router.get("/", (req, res) => {
  console.log("body::", req.body);
  console.log("cookies::", req.cookies);
  var buf = fs.readFileSync("./students.txt");
  var students = JSON.parse(buf.toString());
  res.send(students);
});

router.post("/addStudent", (req, res) => {
  console.log(req.body);
  var buf = fs.readFileSync("./students.txt");
  var students = JSON.parse(buf.toString());
  students.push(req.body);
  fs.writeFileSync("./students.txt", JSON.stringify(students));
  res.send("ipoindi ra babu");
});

router.delete("/deleteStudent/:index", (req, res) => {
  var buf = fs.readFileSync("./students.txt");
  var students = JSON.parse(buf.toString());
  students.splice(req.params.index, 1);
  fs.writeFileSync("./students.txt", JSON.stringify(students``));
  res.send("delete Ipoindi");
});

module.exports = router;
