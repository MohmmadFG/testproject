import express from "express";
import passport from "../config/passport.js";
import jwttoheader from "../middleware/tokenToheader.js";
import {
  addProduct,
  addvariation,
  deleteProduct,
  deleteVariation,
  updateProduct,
  updateVariation,
  allproduct,
  allproductVariation,
} from "../controllers/Productcontroller.js";
const router = express.Router();
router.get("/", allproduct);
router.get("/variations", allproductVariation);

router.post(
  "/add-one",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  addProduct
);
router.post(
  "/add-variation",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  addvariation
);
router.delete(
  "/remove-one",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  deleteProduct
);
router.delete(
  "/variation/remove-one",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  deleteVariation
);
router.put(
  "/:id",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  updateProduct
);
router.put(
  "/variation/:id",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  updateVariation
);

export default router;
