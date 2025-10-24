import { Equipment } from "../../model/master table/equipments.js";
import ErrorController from "../errors/errorController.js";

// Get all equipments
export const getAllEquipments = async (req, res, next) => {
  try {
    const allEquipments = await Equipment.find();
    if (!allEquipments) {
      ErrorController.throwNotFoundError("Equipments");
    }
    return res.status(200).json({
      results: allEquipments.length,
      data: allEquipments
    });
  } catch (error) {
    next(error);
  }
};

// Add a new equipment
export const addEquipment = async (req, res, next) => {
  try {
    const equipment = req.body;
    const newEquipment = await Equipment.create(equipment);
    return res.status(201).json({
      status: "success",
      data: newEquipment
    });
  } catch (error) {
    next(error);
  }
};

// Get a equipment by id
export const getEquipment = async (req, res, next) => {
  try {
    const equipmentID = await req.params.id;
    const equipment = await Equipment.findById(equipmentID);
    if (!equipment) {
      ErrorController.throwNotFoundError(
        `Equipment with id ${equipmentID} not found`
      );
    }
    return res.status(200).json({
      status: "success",
      data: equipment
    });
  } catch (error) {
    next(error);
  }
};

// Update a equipment by id
export const updateEquipment = async (req, res, next) => {
  try {
    const equipmentID = await req.params.id;
    const equipment = await Equipment.findByIdAndUpdate(equipmentID, req.body, {
      new: true,
      runValidators: true
    });
    if (!equipment) {
      ErrorController.throwNotFoundError(
        `Equipment with id ${equipmentID} not found`
      );
    }
    return res.status(200).json({
      status: "success",
      data: equipment
    });
  } catch (error) {
    next(error);
  }
};

// Delete a equipment by id
export const deleteEquipment = async (req, res, next) => {
  try {
    const equipmentID = await req.params.id;
    const equipment = await Equipment.findByIdAndDelete(equipmentID);
    if (!equipment) {
      ErrorController.throwNotFoundError(
        `Equipment with id ${equipmentID} not found`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Equipment with id ${equipmentID} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
