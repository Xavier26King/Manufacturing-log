
import { Batch } from "../../model/transaction table/batch.js";
import { ProductMapping } from "../../model/master-mapping/product-mapping.js";
// import { Process } from "../../model/master-mapping/process.js";
// import { RawMaterial } from "../../model/master-mapping/raw-material.js";
// import { Parameter } from "../../model/master-mapping/parameter.js";
import ErrorController from "../../controllers/errors/errorController.js";

// Create a new batch
export const createBatch = async (req, res, next) => {
  try {
    const batch = new Batch(req.body);
    await batch.save();
    res.status(201).json({
      status: "success",
      data: batch,
    });
  } catch (err) {
    next(err); // Pass errors to the error-handling middleware
  }
};

// Get all batches
export const getAllBatches = async (req, res, next) => {
  try {
    const batches = await Batch.find().populate([
      { path: "productMapId", select: "name" },
      { path: "processParameterValues.processId", select: "name" },
      { path: "processParameterValues.parameters.parameterId", select: "name" },
      { path: "rawMaterialParameterValues.rawMaterialId", select: "name" },
      { path: "rawMaterialParameterValues.parameters.parameterId", select: "name" },
    ]);
    res.status(200).json({
      status: "success",
      data: batches,
    });
  } catch (err) {
    next(err); // Pass errors to the error-handling middleware
  }
};

// Get a batch by ID
export const getBatchById = async (req, res, next) => {
  try {
    const batch = await Batch.findById(req.params.id).populate([
      { path: "productMapId", select: "name" },
      { path: "processParameterValues.processId", select: "name" },
      { path: "processParameterValues.parameters.parameterId", select: "name" },
      { path: "rawMaterialParameterValues.rawMaterialId", select: "name" },
      { path: "rawMaterialParameterValues.parameters.parameterId", select: "name" },
    ]);
    if (!batch) {
      ErrorController.throwNotFoundError(`Batch with id ${req.params.id} not found`);
    }
    res.status(200).json({
      status: "success",
      data: batch,
    });
  } catch (err) {
    next(err); // Pass errors to the error-handling middleware
  }
};

// Update a batch by ID
export const updateBatch = async (req, res, next) => {
  try {
    const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // Return the updated document
      runValidators: true, // Run validation on the update
    }).populate([
      { path: "productMapId", select: "name" },
      { path: "processParameterValues.processId", select: "name" },
      { path: "processParameterValues.parameters.parameterId", select: "name" },
      { path: "rawMaterialParameterValues.rawMaterialId", select: "name" },
      { path: "rawMaterialParameterValues.parameters.parameterId", select: "name" },
    ]);

    if (!batch) {
      ErrorController.throwNotFoundError(`Batch with id ${req.params.id} not found`);
    }
    res.status(200).json({
      status: "success",
      data: batch,
    });
  } catch (err) {
    next(err); // Pass errors to the error-handling middleware
  }
};

// Delete a batch by ID
export const deleteBatch = async (req, res, next) => {
  try {
    const batch = await Batch.findByIdAndDelete(req.params.id);
    if (!batch) {
      ErrorController.throwNotFoundError(`Batch with id ${req.params.id} not found`);
    }
    res.status(200).json({
      status: "success",
      message: `Batch with id ${req.params.id} deleted successfully`
    });
  } catch (err) {
    next(err); // Pass errors to the error-handling middleware
  }
};