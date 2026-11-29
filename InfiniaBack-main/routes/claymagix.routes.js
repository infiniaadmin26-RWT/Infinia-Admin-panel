const express = require("express");
const ClaymagixRouter = express.Router();
const { handleCreateClaymagix, handleGetClaymagix, handleUpdateClaymagix, handleDeleteClaymagix } = require("../controller/claymagix.controller");

ClaymagixRouter.patch("/update/:id", handleUpdateClaymagix);
ClaymagixRouter.post("/create", handleCreateClaymagix);
ClaymagixRouter.get("/", handleGetClaymagix);
ClaymagixRouter.delete("/:id", handleDeleteClaymagix);

module.exports = { ClaymagixRouter };
