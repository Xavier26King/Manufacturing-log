import { Location } from "../../model/master table/locations.js";
import ErrorController from "../errors/errorController.js";

// create a location
export const createLocation = async (req, res, next) => {
  try {
    const location = await Location.create(req.body);
    if (!location) {
      ErrorController.throwNotFoundError("Location");
    }
    res.status(201).json({
      status: "success",
      data: location
    });
  } catch (error) {
    next(error);
  }
};

// get all locations
export const getAllLocations = async (req, res, next) => {
  try {
    const Locations = await Location.find();
    res.status(200).json({
      status: "success",
      results: Locations.length,
      data: Locations
    });
  } catch (error) {
    next(error);
  }
};

// get a location
export const getLocation = async (req, res, next) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) {
      ErrorController.throwNotFoundError(`Location with id ${req.params.id}`);
    }
    res.status(200).json({
      status: "success",
      data: location
    });
  } catch (error) {
    next(error);
  }
};

// update a location
export const updateLocation = async (req, res, next) => {
  try {
    const location = await Location.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!location) {
      ErrorController.throwNotFoundError(`Location with id ${req.params.id}`);
    }
    res.status(200).json({
      status: "success",
      data: location
    });
  } catch (error) {
    next(error);
  }
};

// delete a location
export const deleteLocation = async (req, res, next) => {
  try {
    const location = await Location.findByIdAndDelete(req.params.id);
    if (!location) {
      ErrorController.throwNotFoundError(`Location with id ${req.params.id}`);
    }
    res.status(204).json({
      status: "success",
      data: `Location with id ${req.params.id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
