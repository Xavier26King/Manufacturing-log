import { Shift } from "../../model/master table/shifts.js";
import ErrorController from "../errors/errorController.js";

// get all shifts
export const getShifts = async (req, res, next) => {
  try {
    const shifts = await Shift.find();
    if (!shifts) {
      ErrorController.throwNotFoundError("Shifts");
    }
    res.status(200).json({
      status: "success",
      results: shifts.length,
      data: shifts
    });
  } catch (error) {
    next(error);
  }
};

// get shift by id
export const getShift = async (req, res, next) => {
  try {
    const shift = await Shift.findById(req.params.id);
    if (!shift) {
      ErrorController.throwNotFoundError(`Shift with id ${req.params.id}`);
    }
    res.status(200).json({
      status: "success",
      data: shift
    });
  } catch (error) {
    next(error);
  }
};

// create a new shift
export const createShift = async (req, res, next) => {
  try {
    const shift = await Shift.create(req.body);
    res.status(201).json({
      status: "success",
      data: shift
    });
  } catch (error) {
    next(error);
  }
};

// update shift
export const updateShift = async (req, res, next) => {
  try {
    const shift = await Shift.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!shift) {
      ErrorController.throwNotFoundError(`Shift with id ${req.params.id}`);
    }
    res.status(200).json({
      status: "success",
      data: shift
    });
  } catch (error) {
    next(error);
  }
};

// delete shift
export const deleteShift = async (req, res, next) => {
  try {
    const shift = await Shift.findByIdAndDelete(req.params.id);
    if (!shift) {
      ErrorController.throwNotFoundError(`Shift with id ${req.params.id}`);
    }
    res.status(204).json({
      status: "success",
      data: `Shift with id ${req.params.id} has been deleted`
    });
  } catch (error) {
    next(error);
  }
};
