import express from "express";
import {
  SearchByCategory,
  SearchByPriceRang,
  SearchByStocklevel,
} from "../controllers/Searchcontroller.js";
import passport from "../config/passport.js";
import jwttoheader from "../middleware/tokenToheader.js";
const router = express.Router();

router.get(
  "/by-category",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  SearchByCategory
);
router.get(
  "/by-price",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  SearchByPriceRang
);
router.get(
  "/by-stcok",
  jwttoheader,
  passport.authenticate("jwt", { session: false }),
  SearchByStocklevel
);

export default router;
