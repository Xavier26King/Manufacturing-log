import PermissionRouteMapping from "../../model/master table/permission-route-mappings.js.js";
import ErrorController from "../errors/errorController.js";

// Create a new permission-to-route mapping
export const createPermissionRouteMapping = async (req, res, next) => {
  try {
    const { permissionName, routes, routeName } = req.body;
    if (!permissionName || !routes || !routeName || !Array.isArray(routes)) {
      return ErrorController.throwBadRequestError(
        "permissionName, routeName, and routes (as an array) are required"
      );
    }

    const mapping = new PermissionRouteMapping({
      permissionName,
      routes,
      routeName
    });
    await mapping.save();

    res.status(201).json({
      status: "success",
      data: mapping
    });
  } catch (error) {
    next(error);
  }
};

// Get all permission-to-route mappings
export const getAllPermissionRouteMappings = async (req, res, next) => {
  try {
    const mappings = await PermissionRouteMapping.find();

    if (!mappings.length) {
      return ErrorController.throwNotFoundError("Permission route mappings");
    }

    res.status(200).json({
      status: "success",
      results: mappings.length,
      data: mappings
    });
  } catch (error) {
    next(error);
  }
};

// Get a single permission-to-route mapping by ID
export const getPermissionRouteMappingById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const mapping = await PermissionRouteMapping.findById(id);

    if (!mapping) {
      return ErrorController.throwNotFoundError(
        `Permission route mapping with ID ${id}`
      );
    }

    res.status(200).json({
      status: "success",
      data: mapping
    });
  } catch (error) {
    next(error);
  }
};

// Update a permission-to-route mapping by ID
export const updatePermissionRouteMapping = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { permissionName, routes, routeName } = req.body;

    const updatedMapping = await PermissionRouteMapping.findByIdAndUpdate(
      id,
      { permissionName, routes, routeName },
      { new: true, runValidators: true }
    );

    if (!updatedMapping) {
      return ErrorController.throwNotFoundError(
        `Permission route mapping with ID ${id}`
      );
    }

    res.status(200).json({
      status: "success",
      data: updatedMapping
    });
  } catch (error) {
    next(error);
  }
};

// Delete a permission-to-route mapping by ID
export const deletePermissionRouteMapping = async (req, res, next) => {
  try {
    const { id } = req.params;

    const mapping = await PermissionRouteMapping.findByIdAndDelete(id);

    if (!mapping) {
      return ErrorController.throwNotFoundError(
        `Permission route mapping with ID ${id}`
      );
    }

    res.status(204).json({
      status: "success",
      message: `Permission route mapping with ID ${id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
