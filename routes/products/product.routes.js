let express = require("express");
let router = express.Router();
let fs = require("fs");
let productController = require("./product.controller");

router.get("/", productController.getAllProducts);

router.get(
  "/filterProducts",
  productController.getFilteredProductsByRatingAndPrice,
);

router.get("/:id", productController.getProductDetailsById);

module.exports = router;
