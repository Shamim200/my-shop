import { Schema, model } from "mongoose";

const productSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    stock: {
      type: Number,
      default: 1,
    },
    available: {
      type: Boolean,
      default: true,
    },
    category: {
      type: Array,
    },

    thumbnail: {
      type: String, // from cloude
      // required: true,
    },
  },
  { timestamps: true }
);

const Product = model("Product", productSchema);

export default Product;
