var fs = require("fs");

async function getAllTodos(req, res) {
  var data = await fs.promises.readFile("./todos.txt");
  console.log(data.toString());
  res.send(data.toString());
}

module.exports = {
  getAllTodos,
};
