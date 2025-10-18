import express from "express";

import passport from "../config/passport.js";
import jwttoheader from "../middleware/tokenToheader.js";
import { CategoryReport } from "../controllers/Reportcontrooler.js";
const router = express.Router();

router.get(
  "/report-category",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  CategoryReport
);
export default router;
