import jwt from "jsonwebtoken";
import db from "../models/index.js";
import { where } from "sequelize";
async function GenJWT(payload) {
  const secretKey = process.env.JWT_SECRET;
  const token = jwt.sign(payload, secretKey, {
    expiresIn: "10h",
  });

  return token;
}

export { GenJWT };
