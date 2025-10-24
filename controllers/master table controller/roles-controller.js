import { Roles } from "../../model/master table/roles.js";
import ErrorController from "../errors/errorController.js";

// Get all roles
export const getRoles = async (req, res, next) => {
  try {
    const roles = await Roles.find();
    if (!roles) {
      ErrorController.throwNotFoundError("Roles");
    }
    res.status(200).json({
      status: "success",
      results: roles.length,
      data: roles,
    });
  } catch (error) {
    next(error);
  }
};

// Get role by id
export const getRole = async (req, res, next) => {
  try {
    const role = await Roles.findById(req.params.id);
    if (!role) {
      ErrorController.throwNotFoundError(`Role with id ${req.params.id}`);
    }
    res.status(200).json({
      status: "success",
      data: role,
    });
  } catch (error) {
    next(error);
  }
};

// Create role
export const createRole = async (req, res, next) => {
  try {
    const role = await Roles.create(req.body);
    res.status(201).json({
      status: "success",
      data: role,
    });
  } catch (error) {
    next(error);
  }
};

// Update role
export const updateRole = async (req, res, next) => {
  try {
    const role = await Roles.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!role) {
      ErrorController.throwNotFoundError(`Role with id ${req.params.id}`);
    }
    res.status(200).json({
      status: "success",
      data: role,
    });
  } catch (error) {
    next(error);
  }
};

// Delete role
export const deleteRole = async (req, res, next) => {
  try {
    const role = await Roles.findByIdAndDelete(req.params.id);
    if (!role) {
      Error;
    }
    res.status(204).json({
      status: "success",
      data: `Role with id ${req.params.id} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};
