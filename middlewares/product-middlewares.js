const jwt = require("jsonwebtoken");
function mid1(req, res, next) {
  console.log("simple middleware called");
  next();
}
function checkAuthentication(req, res, next) {
  // console.log(req.headers);
  try {
    var x = jwt.verify(req.headers.token, "edo secret");
    console.log(x);
    return next();
  } catch (e) {
    console.log("error::", e);
    res.send({msg:"login again"});
  }
}
module.exports = {
  mid1,
  checkAuthentication,
};
