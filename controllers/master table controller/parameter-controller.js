import { Parameter } from "../../model/master table/parameters.js";
import ErrorController from "../errors/errorController.js";

// Get all parameters
export const getAllParameters = async (req, res, next) => {
  try {
    const parameters = await Parameter.find();
    if (!parameters) {
      ErrorController.throwNotFoundError("Parameters");
    }
    res.status(200).json({
      status: "success",
      results: parameters.length,
      data: parameters,
    });
  } catch (error) {
    next(error);
  }
};

// Add a new parameter
export const addParameter = async (req, res, next) => {
  try {
    const parameter = req.body;
    const newParameter = await Parameter.create(parameter);
    res.status(201).json({
      status: "success",
      data: newParameter,
    });
  } catch (error) {
    next(error);
  }
};

// Get a parameter by id
export const getParameter = async (req, res) => {
  try {
    const parameterID = await req.params.id;
    const parameter = await Parameter.findById(parameterID);
    if (!parameter) {
      ErrorController.throwNotFoundError(`Parameter with id ${parameterID}`);
    }
    return res.status(200).json({
      status: "success",
      data: parameter,
    });
  } catch (err) {
    next(err);
  }
};

// Update a parameter by id
export const updateParameter = async (req, res) => {
  try {
    const parameterID = await req.params.id;
    const parameter = await Parameter.findByIdAndUpdate(parameterID, req.body, {
      new: true,
    });
    if (!parameter) {
      ErrorController.throwNotFoundError(`Parameter with id ${parameterID}`);
    }
    return res.status(200).json({
      status: "success",
      data: parameter,
    });
  } catch (err) {
    next(err);
  }
};

// Delete a parameter by id
export const deleteParameter = async (req, res) => {
  try {
    const parameterID = await req.params.id;
    const parameter = await Parameter.findByIdAndDelete(parameterID);
    if (!parameter) {
      res.status(404);
      throw new Error(`Parameter with id ${parameterID}`);
    }
    return res.status(200).json({
      status: "success",
      data: `Parameter with id ${parameterID} deleted successfully`,
    });
  } catch (err) {
    next(err);
  }
};
