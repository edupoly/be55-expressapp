var fs = require("fs");

async function getAllTodos(req, res) {
  var data = await fs.promises.readFile("./todos.txt");
  res.send(data.toString());
}
async function getMyTodos(req, res) {
  var data = await fs.promises.readFile("./todos.txt");
  let allTodos = JSON.parse(data.toString());
  var userTodos = allTodos.filter((todo) => {
    console.log(todo.userId);
    console.log(req.cookies.userId);
    return todo.userId === +req.cookies.userId;
  });
  res.send(userTodos);
}

module.exports = {
  getAllTodos,
  getMyTodos,
};
