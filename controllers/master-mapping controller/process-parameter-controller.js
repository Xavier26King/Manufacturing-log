import { PrPar } from "../../model/master-mapping/process-parameters.js";
import { Parameter } from "../../model/master table/parameters.js";
import { Process } from "../../model/master table/processes.js";
import ErrorController from "../errors/errorController.js";

// Get all Process Parameters
export const getAllPrPars = async (req, res, next) => {
  try {
    const prPars = await PrPar.find();
    if (!prPars) {
      ErrorController.throwNotFoundError("PR-Par");
    }
    res.status(200).json({
      status: "success",
      results: prPars.length,
      data: prPars,
    });
  } catch (error) {
    next(error);
  }
};

export const addPrPar = async (req, res, next) => {
  try {
    // ensure that the parameters field is an array
    if (!Array.isArray(req.body.parameters)) {
      ErrorController.throwBadRequestError("parameters field must be an array");
    }
    const process = await Process.findById(req.body.processId);
    if (!process) {
      ErrorController.throwNotFoundError(
        `Process with ID ${req.body.processId}`
      );
    }
    for (let parameterId of req.body.parameters) {
      const parameter = await Parameter.findById(parameterId);
      if (!parameter) {
        ErrorController.throwNotFoundError(`Parameter with ID ${parameterId}`);
      }
    }
    const prPar = await PrPar.create(req.body);
    return res.status(201).json({
      status: "success",
      data: prPar,
    });
  } catch (err) {
    next(err);
  }
};

// Get a Process Parameter by id
export const getPrPar = async (req, res, next) => {
  try {
    const prParId = req.params.id;
    const prPar = await PrPar.findById(prParId);
    if (!prPar) {
      ErrorController.throwNotFoundError(`PR-Par with id ${prParId}`);
    }
    return res.status(200).json({
      status: "success",
      data: prPar,
    });
  } catch (err) {
    next(err);
  }
};

// Update a Process Parameter by id
export const updatePrPar = async (req, res, next) => {
  try {
    const prParId = req.params.id;
    const prPar = await PrPar.findByIdAndUpdate(prParId, req.body, {
      new: true,
    });
    if (!prPar) {
      ErrorController.throwNotFoundError(`PR-Par with id ${prParId}`);
    }
    if (req.body.processId) {
      const process = await Process.findById(req.body.processId);
      if (!process) {
        ErrorController.throwNotFoundError(
          `Process with ID ${req.body.processId}`
        );
      }
    }
    if (req.body.parameters) {
      for (let parameterId of req.body.parameters) {
        const parameter = await Parameter.findById(parameterId);
        if (!parameter) {
          ErrorController.throwNotFoundError(
            `Parameter with ID ${parameterId}`
          );
        }
      }
    }
    return res.status(200).json({
      status: "success",
      data: prPar,
    });
  } catch (err) {
    next(err);
  }
};

// Delete a Process Parameter by id
export const deletePrPar = async (req, res) => {
  try {
    const prParId = req.params.id;
    const prPar = await PrPar.findByIdAndDelete(prParId);
    if (!prPar) {
      ErrorController.throwNotFoundError(`PR-Par with id ${prParId}`);
    }
    return res.status(204).json({
      status: "success",
      data: `PR-Par with id ${prParId} deleted successfully`,
    });
  } catch (err) {
    next(err);
  }
};
