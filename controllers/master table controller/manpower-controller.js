import { Manpower } from "../../model/master table/manpowers.js";
import ErrorController from "../errors/errorController.js";
// get all manpowers
export const getManpowers = async (req, res, next) => {
  try {
    const manpower = await Manpower.find()
      .populate("roleId", "roleName authorisedFor")
      .select("-roleId._id")
      .populate("deptId", "deptCode deptName desc")
      .populate("shiftId", "shiftName shiftTiming");
    if (!manpower) {
      ErrorController.throwNotFoundError("Manpower");
    }
    res.json({
      status: "success",
      results: manpower.length,
      data: manpower
    });
  } catch (error) {
    next(error);
  }
};

// get single manpower
export const getManpower = async (req, res, next) => {
  try {
    const manpower = await Manpower.findById(req.params.id)
      .populate("roleId", "roleName authorisedFor")
      .populate("deptId", "deptCode deptName desc")
      .populate("shiftId", "shiftName shiftTiming")
      .populate(
        "processId",
        "proc_name proc_description estimate_time created_at"
      );
    if (!manpower) {
      ErrorController.throwNotFoundError(
        `Manpower with id of ${req.params.id}`
      );
    }
    res.status(200).json({
      status: "success",
      data: manpower
    });
  } catch (error) {
    next(error);
  }
};

// add manpower
export const addManpower = async (req, res, next) => {
  try {
    const manpower = await Manpower.create(req.body);
    res.status(201).json({
      status: "success",
      data: manpower
    });
  } catch (error) {
    next(error);
  }
};

// update manpower
export const updateManpower = async (req, res, next) => {
  try {
    const manpower = await Manpower.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    })
      .populate("roleId", "roleName authorisedFor")
      .populate("deptId", "deptCode deptName desc")
      .populate("shiftId", "shiftName shiftTiming")
      .populate(
        "processId",
        "proc_name proc_description estimate_time created_at"
      );
    if (!manpower) {
      ErrorController.throwNotFoundError(
        `Manpower with id of ${req.params.id}`
      );
    }
    res.status(201).json({
      status: "success",
      data: manpower
    });
  } catch (error) {
    next(error);
  }
};

// delete manpower
export const deleteManpower = async (req, res, next) => {
  try {
    const manpower = await Manpower.findByIdAndDelete(req.params.id);
    if (!manpower) {
      ErrorController.throwNotFoundError(
        `Manpower with id of ${req.params.id}`
      );
    }
    return res.status(204).json({
      status: "success",
      data: `Manpower with id of ${req.params.id} deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};
