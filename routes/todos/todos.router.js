let express = require("express");
const { getAllTodos, getMyTodos } = require("./todos.controller");
let router = express.Router();

router.get("/allTodos", getAllTodos);
router.get("/myTodos", getMyTodos);
module.exports = router;
