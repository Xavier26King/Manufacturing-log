import { Line } from "../../model/master table/lines.js";
import ErrorController from "../errors/errorController.js";
// Get all lines
export const getAllLines = async (req, res, next) => {
  try {
    const allLines = await Line.find();
    if (!allLines) {
      ErrorController.throwNotFoundError("Lines");
    }
    return res.status(200).json({
      status: "success",
      results: allLines.length,
      data: allLines
    });
  } catch (error) {
    next(error);
  }
};

// Add a new line
export const addLine = async (req, res, next) => {
  try {
    const line = req.body;
    const newLine = await Line.create(line);
    return res.status(201).json({
      status: "success",
      data: newLine
    });
  } catch (error) {
    next(error);
  }
};

// Get a line by id
export const getLine = async (req, res, next) => {
  try {
    const lineID = await req.params.id;
    const line = await Line.findById(lineID);
    if (!line) {
      ErrorController.throwNotFoundError(`Line with id ${lineID}`);
    }
    return res.status(200).json({
      status: "success",
      data: line
    });
  } catch (error) {
    next(error);
  }
};

// Update a line by id
export const updateLine = async (req, res, next) => {
  try {
    const lineID = await req.params.id;
    const updatedLine = await Line.findByIdAndUpdate(lineID, req.body, {
      new: true
    });
    if (!updatedLine) {
      ErrorController.throwNotFoundError(`Line with id ${lineID}`);
    }
    return res.status(200).json({
      status: "success",
      data: updatedLine
    });
  } catch (error) {
    next(error);
  }
};

// Delete a line by id
export const deleteLine = async (req, res, next) => {
  try {
    const lineID = await req.params.id;
    const deletedLine = await Line.findByIdAndDelete(lineID);
    if (!deletedLine) {
      ErrorController.throwNotFoundError(`Line with id ${lineID}`);
    }
    return res.status(204).json({
      status: "success",
      data: `Line with id ${lineID} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
