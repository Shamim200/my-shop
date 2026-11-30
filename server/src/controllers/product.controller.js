import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import Product from "../models/Product.model.js";

export const addProduct = AsyncHandler(async (req, res) => {
  const { name, price, description, stock, available, category } = req.body;
  if (
    [name, price, description, stock, available, category].some((f) => f === "")
  ) {
    throw new ApiError(400, "all fields are required");
  }
  const products = await Product.create({
    name,
    price,
    description,
    stock,
    available,
    category,
  });
  if (!products) {
    throw new ApiError(500, "something went wrong while create a product");
  }

  return res
    .status(201)
    .json(new ApiResponse(200, products, "product created successfully"));
});
export const getProducts = AsyncHandler(async (req, res) => {
  const producs = await Product.find();
  return res
    .status(200)
    .json(new ApiResponse(200, producs, "get product successfully"));
});
export const getProductById = AsyncHandler(async (req, res) => {
  const id = req.params;
  const product = await Product.findById(id);
  return res
    .status(200)
    .json(new ApiResponse(200, product, "fetch sigel product successfully"));
});
export const updateProduct = AsyncHandler(async (req, res) => {
  const id = req.params;
  const updateProduct = await Product.findByIdAndUpdate(
    id,
    {
      name,
      price,
      description,
      stock,
      available,
      category,
    },
    { new: true }
  );
  return res
    .status(200)
    .json(new ApiResponse(200, updateProduct, "update product successfully"));
});
export const deleteProduct = AsyncHandler(async (req, res) => {
  const id = req.params;
  await Product.findByIdAndDelete(id);
  return res
    .status(200)
    .json(new ApiResponse(200, id, "delete product successfully"));
});
