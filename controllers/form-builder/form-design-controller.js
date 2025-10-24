import { FormDesign } from "../../model/form-builder/form-design.js";
import ErrorController from "../errors/errorController.js";

export const getAllFormDesigns = async (req, res, next) => {
  let formDesigns;
  try {
    formDesigns = await FormDesign.find();
    if (!formDesigns) {
      ErrorController.throwNotFoundError("Forms");
    }
    return res.status(200).json({
      status: "sucess",
      results: formDesigns.length,
      data: formDesigns,
    });
  } catch (error) {
    next(error);
  }
};

// use create function to add form design
export const addFormDesign = async (req, res, next) => {
  try {
    const formDesign = await FormDesign.create(req.body);
    return res.status(201).json({
      status: "sucess",
      data: formDesign,
    });
  } catch (error) {
    next(error);
  }
};

export const getFormDesignById = async (req, res, next) => {
  let formDesign;
  try {
    formDesign = await FormDesign.findById(req.params.id);
    if (!formDesign) {
      ErrorController.throwNotFoundError(`Form with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "sucess",
      data: formDesign,
    });
  } catch (error) {
    next(error);
  }
};

export const updateFormDesign = async (req, res, next) => {
  try {
    const updateForm = await FormDesign.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updateForm) {
      ErrorController.throwNotFoundError(`Form with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "sucess",
      data: updateForm,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFormDesign = async (req, res, next) => {
  try {
    const formDesign = await FormDesign.findByIdAndDelete(req.params.id);
    if (!formDesign) {
      ErrorController.throwNotFoundError(`Form with id ${req.params.id}`);
    }
    return res.status(204).json({
      status: "sucess",
      data: `Form with id ${req.params.id} deleted`,
    });
  } catch (error) {
    next(error);
  }
};
