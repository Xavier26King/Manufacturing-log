import express from "express";
import {
  createLocation,
  getAllLocations,
  getLocation,
  updateLocation,
  deleteLocation,
} from "../../controllers/master table controller/location-controller.js";

const router = express.Router();

router.route("/").get(getAllLocations).post(createLocation);

router
  .route("/:id")
  .get(getLocation)
  .patch(updateLocation)
  .delete(deleteLocation);

export default router;
