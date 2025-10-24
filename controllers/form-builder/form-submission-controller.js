import { FormSubmission } from "../../model/form-builder/form-submission.js";
import ErrorController from "../errors/errorController.js";

export const getAllFormSubmissions = async (req, res, next) => {
  try {
    const formSubmissions = await FormSubmission.find();
    if (!formSubmissions) {
      ErrorController.throwNotFoundError("Form Submissions");
    }
    return res.status(200).json({
      status: "success",
      results: formSubmissions.length,
      data: formSubmissions,
    });
  } catch (error) {
    next(error);
  }
};

export const addFormSubmission = async (req, res, next) => {
  try {
    const formSubmission = await FormSubmission.create(req.body);
    return res.status(201).json({
      status: "success",
      data: formSubmission,
    });
  } catch (error) {
    next(error);
  }
};

export const getFormSubmissionById = async (req, res, next) => {
  try {
    const formSubmission = await FormSubmission.findById(req.params.id);
    if (!formSubmission) {
      ErrorController.throwNotFoundError(
        `Form Submission with id ${req.params.id}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: formSubmission,
    });
  } catch (error) {
    next(error);
  }
};

export const updateFormSubmission = async (req, res, next) => {
  try {
    const updateFormSubmission = await FormSubmission.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updateFormSubmission) {
      ErrorController.throwNotFoundError(
        `Form Submission with id ${req.params.id}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: updateFormSubmission,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFormSubmission = async (req, res, next) => {
  try {
    const formSubmission = await FormSubmission.findByIdAndDelete(
      req.params.id
    );
    if (!formSubmission) {
      ErrorController.throwNotFoundError(
        `Form Submission with id ${req.params.id}`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Form Submission with id ${req.params.id} has been deleted`,
    });
  } catch (error) {
    next(error);
  }
};
