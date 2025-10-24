import { ManufacturingUnit } from "../../model/master table/manufacturing-units.js";
import ErrorController from "../errors/errorController.js";

// Get all manufacturing units
export const getManufacturingUnits = async (req, res, next) => {
  try {
    const manufacturingUnits = await ManufacturingUnit.find().populate(
      "locationID",
      "locationName"
    );
    if (!manufacturingUnits) {
      ErrorController.throwNotFoundError("Manufacturing Units");
    }
    res.status(200).json({
      status: "success",
      result: manufacturingUnits.length,
      data: manufacturingUnits
    });
  } catch (error) {
    next(error);
  }
};

// Get manufacturing unit by id
export const getManufacturingUnit = async (req, res, next) => {
  try {
    const manufacturingUnit = await ManufacturingUnit.findById(
      req.params.id
    ).populate("locationID", "locationName");
    if (!manufacturingUnit) {
      ErrorController.throwNotFoundError(
        `Manufacturing Unit with id ${req.params.id}`
      );
    }
    res.status(200).json({
      status: "success",
      data: manufacturingUnit
    });
  } catch (error) {
    next(error);
  }
};

// Add manufacturing unit
export const addManufacturingUnit = async (req, res, next) => {
  try {
    const manufacturingUnit = await ManufacturingUnit.create(req.body);
    res.status(201).json({
      status: "success",
      data: manufacturingUnit
    });
  } catch (error) {
    next(error);
  }
};

// Update manufacturing unit
export const updateManufacturingUnit = async (req, res, next) => {
  try {
    const manufacturingUnit = await ManufacturingUnit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("locationID", "locationName");
    if (!manufacturingUnit) {
      ErrorController.throwNotFoundError(
        `Manufacturing Unit with id ${req.params.id}`
      );
    }
    res.status(200).json({
      status: "success",
      data: manufacturingUnit
    });
  } catch (error) {
    next(error);
  }
};

// Delete manufacturing unit
export const deleteManufacturingUnit = async (req, res, next) => {
  try {
    const manufacturingUnit = await ManufacturingUnit.findByIdAndDelete(
      req.params.id
    );
    if (!manufacturingUnit) {
      ErrorController.throwNotFoundError(
        `Manufacturing Unit with id ${req.params.id}`
      );
    }
    res.status(200).json({
      status: "success",
      data: `Manufacturing Unit with id ${req.params.id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
