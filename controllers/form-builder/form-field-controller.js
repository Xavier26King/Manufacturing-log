import { FormField } from "../../model/form-builder/form-field.js";
import ErrorController from "../errors/errorController.js";

export const getAllFormFields = async (req, res, next) => {
  try {
    const formFields = await FormField.find();
    if (!formFields) {
      ErrorController.throwNotFoundError("Form Fields");
    }
    return res.status(200).json({
      status: "success",
      results: formFields.length,
      data: formFields,
    });
  } catch (error) {
    next(error);
  }
};

export const addFormField = async (req, res, next) => {
  try {
    const formField = await FormField.create(req.body);
    return res.status(201).json({
      status: "success",
      data: formField,
    });
  } catch (error) {
    next(error);
  }
};

export const getFormFieldById = async (req, res, next) => {
  try {
    const formField = await FormField.findById(req.params.id);
    if (!formField) {
      ErrorController.throwNotFoundError(`Form Field with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: formField,
    });
  } catch (error) {
    next(error);
  }
};

export const updateFormField = async (req, res, next) => {
  try {
    const updateFormField = await FormField.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updateFormField) {
      ErrorController.throwNotFoundError(`Form Field with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: updateFormField,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFormField = async (req, res, next) => {
  try {
    const formField = await FormField.findByIdAndDelete(req.params.id);
    if (!formField) {
      ErrorController.throwNotFoundError(`Form Field with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: `Form Field with id ${req.params.id} deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};
