const express = require("express");
const {
  handleCreateproduct,
  handleGetproduct,
  handleGetAllProducts,
  handleUpdateProduct,
  handleDeleteProduct,
  handleGetProductById,
} = require("../controller/products.controller");

const ProductRouter = express.Router();

ProductRouter.post("/create", handleCreateproduct);
ProductRouter.get("/", handleGetAllProducts);               // all products (admin list)
ProductRouter.get("/productid/:id", handleGetProductById);  // single product
ProductRouter.get("/:category", handleGetproduct);          // products of one category
ProductRouter.patch("/update/:id", handleUpdateProduct);
ProductRouter.delete("/:id", handleDeleteProduct);

module.exports = { ProductRouter };
