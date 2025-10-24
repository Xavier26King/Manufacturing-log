import { RawMaterial } from "../../model/master table/raw-materials.js";
import ErrorController from "../errors/errorController.js";

// Get all raw materials
export const getAllRawMaterials = async (req, res, next) => {
  try {
    const rawMaterials = await RawMaterial.find();
    if (!rawMaterials) {
      ErrorController.throwNotFoundError("Raw Materials");
    }
    res.status(200).json({
      status: "success",
      results: rawMaterials.length,
      data: rawMaterials,
    });
  } catch (error) {
    next(error);
  }
};

// Add a new raw material
export const addRawMaterial = async (req, res, next) => {
  try {
    const rawMaterial = req.body;
    const newRawMaterial = await RawMaterial.create(rawMaterial);
    res.status(201).json({
      status: "success",
      data: newRawMaterial,
    });
  } catch (error) {
    next(error);
  }
};

// Get a raw material by id
export const getRawMaterial = async (req, res, next) => {
  try {
    const rawmaterialID = await req.params.id;
    const rawmaterial = await RawMaterial.findById(rawmaterialID);
    if (!rawmaterial) {
      ErrorController.throwNotFoundError(`Material with id ${rawmaterialID}`);
    }
    res.status(200).json({
      status: "success",
      data: rawmaterial,
    });
  } catch (error) {
    next(error);
  }
};

// Update a raw material by id
export const updateRawMaterial = async (req, res, next) => {
  try {
    const rawmaterialID = await req.params.id;
    const updatedRawMaterial = await RawMaterial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedRawMaterial) {
      ErrorController.throwNotFoundError(`Material with id ${rawmaterialID}`);
    }
    res.status(200).json({
      status: "success",
      data: updatedRawMaterial,
    });
  } catch (error) {
    next(error);
  }
};

// Delete a raw material by id
export const deleteRawMaterial = async (req, res, next) => {
  try {
    const rawmaterialID = await req.params.id;
    const rawmaterial = await RawMaterial.findByIdAndDelete(rawmaterialID);
    if (!rawmaterial) {
      ErrorController.throwNotFoundError(`Material with id ${rawmaterialID}`);
    }
    return res.status(204).json({
      status: "success",
      data: `Material with id ${rawmaterialID} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};
