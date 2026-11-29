const express = require("express");
const { handleGetSkyace, handleCreateSkyace, handleUpdate, handleDeleteSkyace } = require("../controller/skyace.controller");

const SkyaceRouter = express.Router();
SkyaceRouter.get("/", handleGetSkyace);
SkyaceRouter.post("/create", handleCreateSkyace);
SkyaceRouter.patch("/update/:id", handleUpdate);
SkyaceRouter.delete("/:id", handleDeleteSkyace);

module.exports = { SkyaceRouter };
