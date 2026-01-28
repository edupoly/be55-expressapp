let express = require("express");
const { getAllTodos } = require("./todos.controller");
let router = express.Router();

router.get("/allTodos", getAllTodos);

module.exports = router;
