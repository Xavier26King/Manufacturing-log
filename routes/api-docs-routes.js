import express from "express";
import { downloadApiDocsPdf } from "../controllers/api-docs-controller.js";

const router = express.Router();

router.get("/download", downloadApiDocsPdf);

export default router;
