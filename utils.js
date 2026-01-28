var fs = require("fs");
async function checkCredentials(details) {
  var usersBuf = await fs.promises.readFile("./users.txt");
  var users = JSON.parse(usersBuf.toString());
  return users.find(
    (user) =>
      user.username === details.username && user.password === details.password,
  );
}
module.exports = { checkCredentials };
