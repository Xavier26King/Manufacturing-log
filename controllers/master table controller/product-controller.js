import { Product } from "../../model/master table/products.js";
import ErrorController from "../errors/errorController.js";

// Get all products
export const getAllProducts = async (req, res, next) => {
  try {
    const allProducts = await Product.find();
    if (!allProducts) {
      ErrorController.throwNotFoundError("Products");
    }
    return res.status(200).json({
      status: "success",
      results: allProducts.length,
      data: allProducts,
    });
  } catch (error) {
    next(error);
  }
};

// Add a new product
export const addProduct = async (req, res, next) => {
  try {
    const product = req.body;
    const newProduct = await Product.create(product);
    return res.status(201).json({
      status: "success",
      data: newProduct,
    });
  } catch (error) {
    next(error);
  }
};

// Get a product by id
export const getProduct = async (req, res, next) => {
  try {
    const productID = await req.params.id;
    const product = await Product.findById(productID);
    if (!product) {
      ErrorController.throwNotFoundError(`Product with id ${productID}`);
    }
    return res.status(200).json({
      status: "success",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// Update a product by id
export const updateProduct = async (req, res, next) => {
  try {
    const productID = await req.params.id;
    const updatedProduct = await Product.findByIdAndUpdate(
      productID,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      ErrorController.throwNotFoundError(`Product with id ${productID}`);
    }
    return res.status(200).json({
      status: "success",
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a product by id
export const deleteProduct = async (req, res, next) => {
  try {
    const productID = await req.params.id;
    const deletedProduct = await Product.findByIdAndDelete(productID);
    if (!deletedProduct) {
      ErrorController.throwNotFoundError(`Product with id ${productID}`);
    }
    return res.status(200).json({
      status: "success",
      data: `Product with id ${productID} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};
