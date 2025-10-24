import { RwPar } from "../../model/master-mapping/rm-parameters.js";
import { Parameter } from "../../model/master table/parameters.js";
import { RawMaterial } from "../../model/master table/raw-materials.js";
import ErrorController from "../errors/errorController.js";

// Get all Raw Material Parameters
export const getAllRwPars = async (req, res, next) => {
  try {
    const rwPars = await RwPar.find();
    if (!rwPars) {
      ErrorController.throwNotFoundError("Raw Material Parameters");
    }
    return res.status(200).json({
      status: "success",
      results: rwPars.length,
      data: rwPars
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @swagger
 * /rwpars:
 *   post:
 *     summary: Add a new Raw Material Parameter
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rawMaterialId:
 *                 type: string
 *               parameters:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Bad Request
 */
// Add a new Raw Material Parameter
export const addRwPar = async (req, res, next) => {
  try {
    // ensure that the parameters field is an array
    if (!Array.isArray(req.body.parameters)) {
      ErrorController.throwBadRequestError("Parameters must be an array.");
    }

    // ensure that the rawMaterialId exists
    const rawMaterial = await RawMaterial.findById(req.body.rawMaterialId);
    if (!rawMaterial) {
      ErrorController.throwNotFoundError(
        `Raw Material with ID ${req.body.rawMaterialId}`
      );
    }

    // ensure that all parameters exist
    for (let parameterId of req.body.parameters) {
      const parameter = await Parameter.findById(parameterId);
      if (!parameter) {
        ErrorController.throwNotFoundError(`Parameter with ID ${parameterId}`);
      }
    }

    // Create a new RW-Par document
    const rwPar = await RwPar.create(req.body);
    return res.status(201).json({
      status: "success",
      data: rwPar
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @swagger
 * /rwpars/{id}:
 *   get:
 *     summary: Get a Raw Material Parameter by id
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
// Get a Raw Material Parameter by id
export const getRwPar = async (req, res, next) => {
  try {
    const rwParId = req.params.id;
    const rwPar = await RwPar.findById(rwParId);
    if (!rwPar) {
      ErrorController.throwNotFoundError(`RW-Par with ID ${rwParId}`);
    }
    return res.status(200).json({
      status: "success",
      data: rwPar
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @swagger
 * /rwpars/{id}:
 *   put:
 *     summary: Update a Raw Material Parameter by id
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
 *     responses:
 *       200:
 *         description: Success
 *       404:
 *         description: Not Found
 */
// Update a Raw Material Parameter by id
export const updateRwPar = async (req, res, next) => {
  try {
    const rwParId = req.params.id;
    const rwPar = await RwPar.findByIdAndUpdate(rwParId, req.body, {
      new: true,
      runValidators: true
    });
    if (!rwPar) {
      ErrorController.throwNotFoundError(`RW-Par with ID ${rwParId}`);
    }
    if (req.body.rawMaterialId) {
      const rawMaterial = await RawMaterial.findById(req.body.rawMaterialId);
      if (!rawMaterial) {
        ErrorController.throwNotFoundError(
          `Raw Material with ID ${req.body.rawMaterialId}`
        );
      }
    }
    if (req.body.parameters) {
      for (let parameterId of req.body.parameters) {
        const parameter = await Parameter.findById(parameterId);
        if (!parameter) {
          ErrorController.throwNotFoundError(
            `Parameter with ID ${parameterId}`
          );
        }
      }
    }
    return res.status(200).json({
      status: "success",
      data: rwPar
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @swagger
 * /rwpars/{id}:
 *   delete:
 *     summary: Delete a Raw Material Parameter by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: No Content
 *       404:
 *         description: Not Found
 */
// Delete a Raw Material Parameter by id
export const deleteRwPar = async (req, res, next) => {
  try {
    const rwParId = req.params.id;
    const rwPar = await RwPar.findByIdAndDelete(rwParId);
    if (!rwPar) {
      ErrorController.throwNotFoundError(`RW-Par with ID ${rwParId}`);
    }
    return res.status(204).json({
      status: "success",
      data: `Rw-Par with ID ${rwParId} has been deleted.`
    });
  } catch (err) {
    next(err);
  }
};
