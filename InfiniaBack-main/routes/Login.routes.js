const express = require("express");
const { LoginModel } = require("../model/Login.model");
const { requireAuth } = require("../middleware/auth");
const { createUser, verifyUser, updateUser, verifyToken } = require("../controller/Login.controller");

const LoginRouter = express.Router();

// The very first admin can be created without a token; after that a token is required.
const bootstrapOrAuth = async (req, res, next) => {
  try {
    const count = await LoginModel.countDocuments();
    if (count === 0) return next();
    return requireAuth(req, res, next);
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

LoginRouter.post("/create", bootstrapOrAuth, createUser);
LoginRouter.post("/verify", verifyUser);
LoginRouter.post("/verifyToken", verifyToken);
LoginRouter.patch("/update/:id", requireAuth, updateUser);

module.exports = { LoginRouter };
