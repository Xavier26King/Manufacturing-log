import express from "express";
import {
  getAllDepartments,
  addDepartment,
  getDepartment,
  updateDepartment,
  deleteDepartment,
} from "../../controllers/master table controller/department-controller.js";

const router = express.Router();

router.route("/").get(getAllDepartments).post(addDepartment);

router
  .route("/:id")
  .get(getDepartment)
  .patch(updateDepartment)
  .delete(deleteDepartment);

export default router;
