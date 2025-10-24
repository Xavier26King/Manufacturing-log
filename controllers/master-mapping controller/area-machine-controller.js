import { AreaMachine } from "../../model/master-mapping/area-machines.js";
import { Area } from "../../model/master table/areas.js";
import { Equipment } from "../../model/master table/equipments.js";
import ErrorController from "../errors/errorController.js";

// Get all Area Machines
export const getAllAreaMachines = async (req, res, next) => {
  try {
    const areaMachines = await AreaMachine.find().populate("machineIds");
    if (!areaMachines) {
      ErrorController.throwNotFoundError("Area Machines");
    }
    return res.status(200).json({
      status: "success",
      results: areaMachines.length,
      data: areaMachines
    });
  } catch (err) {
    next(err);
  }
};

// Add an Area Machine
export const addAreaMachine = async (req, res, next) => {
  try {
    // ensure that the machines field is an array
    if (!Array.isArray(req.body.machineIds)) {
      ErrorController.throwBadRequestError("machineIds field must be an array");
    }
    const area = await Area.findById(req.body.areaId);
    if (!area) {
      ErrorController.throwNotFoundError(`Area with ID ${req.body.areaId}`);
    }
    for (let machineId of req.body.machineIds) {
      const machine = await Equipment.findById(machineId);
      if (!machine) {
        ErrorController.throwNotFoundError(`Machine with ID ${machineId}`);
      }
    }
    const areaMachine = await AreaMachine.create(req.body);
    return res.status(201).json({
      status: "success",
      data: areaMachine
    });
  } catch (err) {
    next(err);
  }
};

// Get an Area Machine by id
export const getAreaMachine = async (req, res, next) => {
  try {
    const areaMachineId = req.params.id;
    const areaMachine = await AreaMachine.findById(areaMachineId);
    if (!areaMachine) {
      ErrorController.throwNotFoundError(
        `Area Machine with id ${areaMachineId}`
      );
    }
    return res.status(200).json({
      status: "success",
      data: areaMachine
    });
  } catch (err) {
    next(err);
  }
};

// Update an Area Machine
// write like this
// export const updateProcessMachine = async (req, res, next) => {
//   try {
//     const processMachineId = req.params.id;
//     const processMachine = await PrMac.findByIdAndUpdate(
//       processMachineId,
//       req.body,
//       {
//         new: true,
//       }
//     );
//     if (!processMachine) {
//       ErrorController.throwNotFoundError(
//         `Process Machine with id ${processMachineId}`
//       );
//     }
//     if (req.body.processId) {
//       const process = await Process.findById(req.body.processId);
//       if (!process) {
//         ErrorController.throwNotFoundError(
//           `Process with ID ${req.body.processId}`
//         );
//       }
//     }
//     if (req.body.machineIds) {
//       for (let machineId of req.body.machineIds) {
//         const machine = await Equipment.findById(machineId);
//         if (!machine) {
//           ErrorController.throwNotFoundError(`Machine with ID ${machineId}`);
//         }
//       }
//     }
//     return res.status(200).json({
//       status: "success",
//       data: processMachine,
//     });
//   } catch (err) {
//     next(err);
//   }
// };
export const updateAreaMachine = async (req, res, next) => {
  try {
    const areaMachineId = req.params.id;
    const areaMachine = await AreaMachine.findByIdAndUpdate(
      areaMachineId,
      req.body,
      {
        new: true
      }
    );
    if (!areaMachine) {
      ErrorController.throwNotFoundError(
        `Area Machine with id ${areaMachineId}`
      );
    }
    if (req.body.areaId) {
      const area = await Area.findById(req.body.areaId);
      if (!area) {
        ErrorController.throwNotFoundError(`Area with ID ${req.body.areaId}`);
      }
    }
    if (req.body.machineIds) {
      for (let machineId of req.body.machineIds) {
        const machine = await Equipment.findById(machineId);
        if (!machine) {
          ErrorController.throwNotFoundError(`Machine with ID ${machineId}`);
        }
      }
    }
    return res.status(200).json({
      status: "success",
      data: areaMachine
    });
  } catch (err) {
    next(err);
  }
};

// Delete an Area Machine
export const deleteAreaMachine = async (req, res, next) => {
  try {
    const areaMachineId = req.params.id;
    const areaMachine = await AreaMachine.findByIdAndDelete(areaMachineId);
    if (!areaMachine) {
      ErrorController.throwNotFoundError(
        `Area Machine with id ${areaMachineId}`
      );
    }
    return res.status(204).json({
      status: "success",
      data: null
    });
  } catch (err) {
    next(err);
  }
};
