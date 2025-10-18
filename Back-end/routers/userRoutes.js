import express from "express";
import { getAllUsers, loginuser } from "../controllers/Userscontrollers.js";
const router = express.Router();

router.post("/login", loginuser);
export default router;
