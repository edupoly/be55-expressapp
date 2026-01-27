let fs = require("fs");

let getAllProducts = (req, res) => {
  var buf = fs.readFileSync("./products.txt");
  res.send(buf.toString());
};

let getFilteredProductsByRatingAndPrice = (req, res) => {
  console.log(req.query);
  var buf = fs.readFileSync("./products.txt");
  var { products } = JSON.parse(buf.toString());
  var filteredProducts = products.filter((product) => {
    return (
      product.price <= +req.query.price && product.rating >= +req.query.rating
    );
  });
  res.send(filteredProducts);
};

let getProductDetailsById = (req, res) => {
  console.log(req.params);
  var buf = fs.readFileSync("./products.txt");
  var { products } = JSON.parse(buf.toString());
  var selectedProduct = products.find((product) => product.id == req.params.id);
  res.send(selectedProduct);
};

module.exports = {
  getAllProducts,
  getFilteredProductsByRatingAndPrice,
  getProductDetailsById,
};
