import { ProductMapping } from "../../model/master-mapping/product-mapping.js";
import { PrPar } from "../../model/master-mapping/process-parameters.js"; // Import ProcessParameter mapping model
import { RwPar } from "../../model/master-mapping/rm-parameters.js"; // Import RawMaterialParameter mapping model
import ErrorController from "../errors/errorController.js";

/**
 * Get all mappings
 */
export const getMappings = async (req, res, next) => {
  try {
    const mappings = await ProductMapping.find()
      .populate("productId")
      .populate("processIds")
      .populate("rawMaterialIds")
      .populate("processParameters.prParId")
      .populate("rawMaterialParameters.rmParId")
      .exec();
    if (!mappings) {
      ErrorController.throwNotFoundError("Product Mappings");
    }
    return res.status(200).json({
      status: "success",
      results: mappings.length,
      data: mappings,
    });
  } catch (error) {
    next(error); // Pass the error to the error-handling middleware
  }
};

// Create a new mapping
export const createMapping = async (req, res, next) => {
  try {
    const {
      productId,
      processIds,
      rawMaterialIds,
      processParameters,
      rawMaterialParameters,
    } = req.body;

    // Validate required fields
    if (!productId || !processIds || !rawMaterialIds || !processParameters || !rawMaterialParameters) {
      throw new Error("Missing required fields in the request body.");
    }

    // to get parameters from processParameters using processIds
    const processParameter = [];
    for (const processId of processIds) {
      const prPar = await PrPar.findOne({ processId });
      if (!prPar) {
        ErrorController.throwNotFoundError(`PrPar with processId: ${processId}`);
      }
      processParameter.push({
        processId,
        prParId: prPar._id,
      });
    }

    // to get parameters from rawMaterialParameters using rawMaterialIds
    const rawMaterialParameter = [];
    for (const rawMaterialId of rawMaterialIds) {
      const rwPar = await RwPar.findOne({ rawMaterialId });
      if (!rwPar) {
        ErrorController.throwNotFoundError(`RwPar with rawMaterialId: ${rawMaterialId}`);
      }
      rawMaterialParameter.push({
        rawMaterialId,
        rmParId: rwPar._id,
      });
    }

    // Create the new mapping
    const newMapping = new ProductMapping({
      productId,
      processIds,
      rawMaterialIds,
      processParameters: processParameter,
      rawMaterialParameters: rawMaterialParameter,
    });

    // Save the new mapping to the database
    const savedMapping = await newMapping.save();
    return res.status(201).json({
      status: "success",
      data: savedMapping,
    });
  } catch (error) {
    next(error); // Pass the error to the error-handling middleware
  }
};

// Get a mapping by id
export const getMapping = async (req, res, next) => {
  try {
    const mappingId = req.params.id;
    const mapping = await ProductMapping.findOne({ _id: mappingId })
      .populate("productId", "name")
      .populate("processIds", "name")
      .populate("rawMaterialIds", "name")
      .populate("processParameters.prParId", "parameters")
      .populate("rawMaterialParameters.rmParId", "parameters")
      .exec();
    if (!mapping) {
      ErrorController.throwNotFoundError(`Mapping with id ${mappingId}`);
    }
    return res.status(200).json({
      status: "success",
      data: mapping,
    });
  } catch (error) {
    next(error); // Pass the error to the error-handling middleware
  }
};

// Update a mapping by id
export const updateMapping = async (req, res, next) => {
  try {
    const mappingId = req.params.id;
    const mapping = await ProductMapping.findOneAndUpdate(
      { _id: mappingId },
      req.body,
      { new: true } // Return the updated document
    );
    if (!mapping) {
      ErrorController.throwNotFoundError(`Mapping with id ${mappingId}`);
    }
    return res.status(200).json({
      status: "success",
      data: mapping,
    });
  } catch (error) {
    next(error); // Pass the error to the error-handling middleware
  }
};

// Delete a mapping by id
export const deleteMapping = async (req, res, next) => {
  try {
    const mappingId = req.params.id;
    const mapping = await ProductMapping.findOneAndDelete({ _id: mappingId });
    if (!mapping) {
      ErrorController.throwNotFoundError(`Mapping with id ${mappingId}`);
    }
    return res.status(204).json({
      status: "success",
      data: `Mapping with id ${mappingId} deleted successfully`,
    });
  } catch (error) {
    next(error); // Pass the error to the error-handling middleware
  }
};
