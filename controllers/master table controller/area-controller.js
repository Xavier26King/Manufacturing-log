import { Area } from "../../model/master table/areas.js";
import ErrorController from "../errors/errorController.js";

// To get all areas
export const getAllAreas = async (req, res, next) => {
  try {
    // Fetch all areas and populate the lineIds field with Line documents
    const areas = await Area.find().populate("lineIds");
    res.status(200).json({
      status: "success",
      results: areas.length,
      data: areas
    });
  } catch (error) {
    next(error);
  }
};

// To add an area
export const addArea = async (req, res, next) => {
  try {
    const area = req.body;
    const newArea = await Area.create(area);
    return res.status(201).json({
      status: "success",
      data: newArea
    });
  } catch (error) {
    next(error);
  }
};

// To get a single area
export const getArea = async (req, res, next) => {
  try {
    const areaID = await req.params.id;
    const area = await Area.findById(areaID).populate("lineIds");
    if (!area) {
      ErrorController.throwNotFoundError(`Area with id ${areaID}`);
    }
    res.status(200).json({
      status: "success",
      data: area
    });
  } catch (error) {
    next(error);
  }
};

// To update an area
export const updateArea = async (req, res, next) => {
  try {
    const areaID = await req.params.id;
    const updatedArea = await Area.findByIdAndUpdate(areaID, req.body, {
      new: true
    });
    if (!updatedArea) {
      ErrorController.throwNotFoundError(`Area with id ${areaID}`);
    }
    res.status(200).json({
      status: "success",
      data: updatedArea
    });
  } catch (error) {
    next(error);
  }
};

// To delete an area
export const deleteArea = async (req, res, next) => {
  try {
    const areaID = await req.params.id;
    const deletedArea = await Area.findByIdAndDelete(areaID);
    if (!deletedArea) {
      ErrorController.throwNotFoundError(`Area with id ${areaID}`);
    }
    res.status(204).json({
      status: "success",
      data: `Area with id ${areaID} has been deleted`
    });
  } catch (error) {
    next(error);
  }
};
