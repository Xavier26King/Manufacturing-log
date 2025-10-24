import { ProcessWorker } from "../../model/master-mapping/process-workers.js";
import { Process } from "../../model/master table/processes.js";
import { Manpower } from "../../model/master table/manpowers.js";
import ErrorController from "../errors/errorController.js";

// Add a new ProcessWorker mapping
export const addProcessWorker = async (req, res, next) => {
  try {
    const { processId, workerIds } = req.body;

    if (
      !processId ||
      !workerIds ||
      !Array.isArray(workerIds) ||
      workerIds.length === 0
    ) {
      ErrorController.throwBadRequestError(
        "processId and workerIds are required and must be valid"
      );
    }

    // Validate processId
    const process = await Process.findById(processId);
    if (!process) {
      ErrorController.throwNotFoundError(`Process with ID ${processId}`);
    }

    // Validate and filter workerIds
    const validWorkerIds = [];
    for (const workerId of workerIds) {
      const manpower = await Manpower.findById(workerId).populate("roleId");
      if (!manpower) {
        ErrorController.throwNotFoundError(`Worker with ID ${workerId}`);
      }
      if (manpower.roleId.roleName !== "worker") {
        ErrorController.throwCustomError(
          `Manpower ID ${workerId} is not a worker`,
          400
        );
      }
      validWorkerIds.push(workerId);
    }

    // Create the mapping
    const mapping = new ProcessWorker({ processId, workerIds: validWorkerIds });
    await mapping.save();
    res.status(201).json(mapping);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /processworkers/{id}:
 *   put:
 *     summary: Update an existing ProcessWorker mapping
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               processId:
 *                 type: string
 *               workerIdsToAdd:
 *                 type: array
 *                 items:
 *                   type: string
 *               workerIdsToRemove:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Success
 *       400:
 *         description: Bad Request
 *       404:
 *         description: Not Found
 */
// Update an existing ProcessWorker mapping
export const updateProcessWorker = async (req, res, next) => {
  try {
    const { processId, workerIdsToAdd, workerIdsToRemove } = req.body;
    const { id } = req.params;

    // Find existing ProcessWorker mapping
    const processWorker = await ProcessWorker.findById(id);
    if (!processWorker) {
      ErrorController.throwNotFoundError(`ProcessWorker mapping with ID ${id}`);
    }

    // Validate and update processId if provided
    if (processId) {
      const process = await Process.findById(processId);
      if (!process) {
        ErrorController.throwNotFoundError(`Process with ID ${processId}`);
      }
      processWorker.processId = processId;
    }

    // Validate and add workerIdsToAdd if provided
    if (workerIdsToAdd && Array.isArray(workerIdsToAdd)) {
      const validWorkerIdsToAdd = [];
      for (const workerId of workerIdsToAdd) {
        const manpower = await Manpower.findById(workerId).populate("roleId");
        if (!manpower) {
          ErrorController.throwNotFoundError(`Worker with ID ${workerId}`);
        }
        if (manpower.roleId.roleName !== "worker") {
          ErrorController.throwCustomError(
            `Manpower ID ${workerId} is not a worker`,
            400
          );
        }
        validWorkerIdsToAdd.push(workerId);
      }
      processWorker.workerIds.push(...validWorkerIdsToAdd);
    }

    // Remove workerIdsToRemove if provided
    if (workerIdsToRemove && Array.isArray(workerIdsToRemove)) {
      processWorker.workerIds.pull(...workerIdsToRemove);
    }

    // Ensure workerIds is not empty
    if (processWorker.workerIds.length === 0) {
      ErrorController.throwBadRequestError("workerIds cannot be empty");
    }

    await processWorker.save();

    // Populate and return the updated mapping
    const updatedMapping = await ProcessWorker.findById(id)
      .populate("processId")
      .populate({
        path: "workerIds",
        populate: { path: "roleId" }
      });

    res.status(200).json(updatedMapping);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /processworkers/{id}:
 *   delete:
 *     summary: Delete a ProcessWorker mapping
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Not Found
 */
// Delete a ProcessWorker mapping
export const deleteProcessWorker = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedMapping = await ProcessWorker.findByIdAndDelete(id).populate(
      "workerIds"
    );

    if (!deletedMapping) {
      ErrorController.throwNotFoundError(`Mapping with ID ${id}`);
    }

    res
      .status(200)
      .json({ message: "Mapping deleted successfully", deletedMapping });
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /processworkers:
 *   get:
 *     summary: Get all ProcessWorker mappings
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Not Found
 */
// Get all ProcessWorker mappings
export const getAllProcessWorkers = async (req, res, next) => {
  try {
    const mappings = await ProcessWorker.find()
      .populate("processId")
      .populate({
        path: "workerIds",
        populate: { path: "roleId" }
      });

    if (mappings.length === 0) {
      ErrorController.throwNotFoundError("No ProcessWorker mappings found");
    }

    res.status(200).json(mappings);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /processworkers/{id}:
 *   get:
 *     summary: Get a single ProcessWorker mapping by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Not Found
 */
// Get a single ProcessWorker mapping by ID
export const getProcessWorker = async (req, res, next) => {
  try {
    const { id } = req.params;
    const mapping = await ProcessWorker.findById(id)
      .populate("processId")
      .populate({
        path: "workerIds",
        populate: { path: "roleId" }
      });

    if (!mapping) {
      ErrorController.throwNotFoundError(`Mapping with ID ${id}`);
    }

    res.status(200).json(mapping);
  } catch (error) {
    next(error);
  }
};
