import { departments } from "../../model/master table/departments.js";
import ErrorController from "../errors/errorController.js";

// Get all departments
export const getAllDepartments = async (req, res, next) => {
  try {
    const allDepartments = await departments.find();
    if (!allDepartments) {
      ErrorController.throwNotFoundError("Departments");
    }
    return res.status(200).json({
      status: "success",
      results: allDepartments.length,
      data: allDepartments
    });
  } catch (error) {
    next(error);
  }
};

// Add a new department
export const addDepartment = async (req, res, next) => {
  try {
    const department = req.body;
    const newDepartment = await departments.create(department);
    return res.status(201).json({
      status: "success",
      data: newDepartment
    });
  } catch (error) {
    next(error);
  }
};

// Get a department by id
export const getDepartment = async (req, res, next) => {
  try {
    const departmentID = await req.params.id;
    const department = await departments.findById(departmentID);
    if (!department) {
      ErrorController.throwNotFoundError(`Department with id ${departmentID}`);
    }
    return res.status(200).json({
      status: "success",
      data: department
    });
  } catch (error) {
    next(error);
  }
};

// Update a department by id
export const updateDepartment = async (req, res, next) => {
  try {
    const departmentID = await req.params.id;
    const department = await departments.findByIdAndUpdate(
      departmentID,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    if (!department) {
      ErrorController.throwNotFoundError(
        `Department with id ${departmentID} not found`
      );
    }
    return res.status(200).json({
      status: "success",
      data: department
    });
  } catch (error) {
    next(error);
  }
};

// Delete a department by id
export const deleteDepartment = async (req, res, next) => {
  try {
    const departmentID = await req.params.id;
    const department = await departments.findByIdAndDelete(departmentID);
    if (!department) {
      ErrorController.throwNotFoundError(
        `Department with id ${departmentID} not found`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Department with id ${departmentID} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
