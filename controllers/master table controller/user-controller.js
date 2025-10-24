import User from "../../model/master table/users.js";
import ErrorController from "../errors/errorController.js";
import { Roles } from "../../model/master table/roles.js";

// Get all users
export const createUser = async (req, res, next) => {
  try {
    const user = req.body;
    const newUser = await User.create(user);
    return res.status(201).json({
      status: "success",
      data: newUser
    });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      ErrorController.throwDuplicateFieldError(field, req.body[field]);
    }
    next(error);
  }
};

// Get user by id
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .populate("roles", "roleName authorisedFor")
      .select("-password");
    if (!user) {
      ErrorController.throwNotFoundError(`User with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// Update user by id
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    if (!user) {
      ErrorController.throwNotFoundError(`User with id ${req.params.id}`);
    }
    return res.status(200).json({
      status: "success",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// Delete user by id
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      ErrorController.throwNotFoundError(`User with id ${req.params.id}`);
    }
    return res.status(204).json({
      status: "success",
      data: `User with id ${req.params.id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};

// Get all users

export const getAllUsers = async (req, res, next) => {
  try {
    const requesterRole = req.user.roles[0]?.roleName; // Access the first role from req.user
    console.log("Requester Role:", requesterRole); // Debugging

    let filter = {};
    if (requesterRole === "super admin") {
      // Super Admin can view everyone except other super admins
      filter = { "roles.roleName": { $ne: "super admin" } };
    } else if (requesterRole === "admin") {
      // Admin can view only operations managers, admins, and workers
      const allowedRoles = ["operations-manager", "admin", "worker"];

      // Get role IDs from the 'Roles' collection
      const roles = await Roles.find({
        roleName: { $in: allowedRoles }
      }).select("_id");
      const roleIds = roles.map((role) => role._id);

      // Filter users based on the role IDs
      filter = { roles: { $in: roleIds } };
    } else {
      // If the requester role is neither "super admin" nor "admin"
      return ErrorController.throwForbiddenError(
        "You are not authorized to view all users."
      );
    }

    console.log("Filter:", filter); // Debugging the filter object

    // Fetch users based on the constructed filter
    const users = await User.find(filter)
      .populate("roles", "roleName authorisedFor") // Populate role details
      .select("-password"); // Exclude password from the response

    console.log("Users Found:", users); // Debugging the users

    if (users.length === 0) {
      return ErrorController.throwNotFoundError(
        "No users found with the specified roles."
      );
    }

    return res.status(200).json({
      status: "success",
      data: users
    });
  } catch (error) {
    next(error); // Pass the error to the global error handler
  }
};
