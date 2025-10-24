import { Category } from "../../model/master table/categories.js";
import ErrorController from "../errors/errorController.js";

// Get all categories
export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    if (!categories) {
      ErrorController.throwNotFoundError("Categories");
    }
    res.status(200).json({
      status: "success",
      results: categories.length,
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

// Get a single category
export const getCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      ErrorController.throwNotFoundError(
        `Category with id of ${req.params.id}`
      );
    }
    res.status(200).json({
      status: "success",
      data: category
    });
  } catch (error) {
    next(error);
  }
};

// Create a new category
export const createCategory = async (req, res, next) => {
  try {
    const category = await Category.create(req.body);
    return res.status(201).json({
      status: "success",
      data: category
    });
  } catch (error) {
    next(error);
  }
};

// Update a category
export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!category) {
      ErrorController.throwNotFoundError(
        `Category with id of ${req.params.id}`
      );
    }
    res.status(200).json({
      status: "success",
      data: category
    });
  } catch (error) {
    next(error);
  }
};

// Delete a category
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      ErrorController.throwNotFoundError(
        `Category with id of ${req.params.id}`
      );
    }
    res.status(204).json({
      status: "success",
      data: `Category with id of ${req.params.id} has been deleted`
    });
  } catch (error) {
    next(error);
  }
};
