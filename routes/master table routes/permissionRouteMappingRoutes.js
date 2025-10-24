import express from "express";
import {
  createPermissionRouteMapping,
  getAllPermissionRouteMappings,
  getPermissionRouteMappingById,
  updatePermissionRouteMapping,
  deletePermissionRouteMapping,
} from "../../controllers/master table controller/permissionRouteMappingController.js";

const router = express.Router();

router
  .route("/")
  .get(getAllPermissionRouteMappings)
  .post(createPermissionRouteMapping);

router
  .route("/:id")
  .get(getPermissionRouteMappingById)
  .patch(updatePermissionRouteMapping)
  .delete(deletePermissionRouteMapping);

export default router;
