import { error } from "console";
import { GenJWT } from "../services/jwtgeneration.js";
import e from "express";
import db from "../models/index.js";
import { hashpassword, compare } from "../utilizes/passwordhash.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await db.Users.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await db.Users.findOne({ where: { email } });
    if (!user) {
      return res.send({ success: false, message: "User not found" });
    }

    const isValid = await compare(password, user.password);
    if (!isValid) {
      return res.send({ success: false, message: "Incorrect password" });
    }
    const token = await GenJWT({
      id: user.id,
      username: user.username,
      role: user.role,
      email: user.email,
    });
    res.cookie("jwttoken", token, {
      httpOnly: true,
      maxAge: 10 * 60 * 60 * 1000,
      sameSite: "lax",
    });
    return res.send("success");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
