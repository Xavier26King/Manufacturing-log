import express from "express";
import {
  getAllProducts,
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} from "../../controllers/master table controller/product-controller.js";

const router = express.Router();

router.route("/").get(getAllProducts).post(addProduct);

router.route("/:id").get(getProduct).patch(updateProduct).delete(deleteProduct);

export default router;
