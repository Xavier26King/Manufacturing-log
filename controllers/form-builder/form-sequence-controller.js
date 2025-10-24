import { FormSequence } from "../../model/form-builder/form-sequence.js";
import ErrorController from "../errors/errorController.js";

export const getAllFormSequences = async (req, res, next) => {
  try {
    const formSequences = await FormSequence.find();
    if (!formSequences) {
      ErrorController.throwNotFoundError("Form Sequences");
    }
    return res.status(200).json({
      status: "success",
      results: formSequences.length,
      data: formSequences,
    });
  } catch (error) {
    next(error);
  }
};

export const addFormSequence = async (req, res, next) => {
  try {
    const formSequence = await FormSequence.create(req.body);
    return res.status(201).json({
      status: "success",
      data: formSequence,
    });
  } catch (error) {
    next(error);
  }
};

export const getFormSequenceById = async (req, res, next) => {
  try {
    const formSequence = await FormSequence.findById(req.params.id);
    if (!formSequence) {
      ErrorController.throwNotFoundError(
        `Form Sequence with id ${req.params.id}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: formSequence,
    });
  } catch (error) {
    next(error);
  }
};

export const updateFormSequence = async (req, res, next) => {
  try {
    const updateFormSequence = await FormSequence.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updateFormSequence) {
      ErrorController.throwNotFoundError(
        `Form Sequence with id ${req.params.id}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: updateFormSequence,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFormSequence = async (req, res, next) => {
  try {
    const formSequence = await FormSequence.findByIdAndDelete(req.params.id);
    if (!formSequence) {
      ErrorController.throwNotFoundError(
        `Form Sequence with id ${req.params.id}`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Form Sequence with id ${req.params.id} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};
