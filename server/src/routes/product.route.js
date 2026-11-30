import { Router } from "express";
import {
  addProduct,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = Router();

router.route("/add-product").post(addProduct);
router.route("/get-products").get(getProducts);
router.route("/get-product/:id").get(getProductById);
router.route("/update-product/:id").patch(updateProduct);
router.route("/delete-product/:id").delete(deleteProduct);

export default router;
