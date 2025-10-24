import express from "express";
import {
  getRoles,
  getRole,
  createRole,
  updateRole,
  deleteRole,
} from "../../controllers/master table controller/roles-controller.js";

const router = express.Router();

router.route("/").get(getRoles).post(createRole);

router.route("/:id").get(getRole).patch(updateRole).delete(deleteRole);

export default router;
