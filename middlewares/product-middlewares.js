function mid1(req, res, next) {
  console.log("simple middleware called");
  next();
}
module.exports = {
  mid1,
};
