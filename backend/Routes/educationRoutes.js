import {
  getAllEducationData,
  addEducationDataValidate,
  addEducationData,
  updateEducationDetails,
  deleteEducationData,
} from "../Controllers/educationController.js";
import express from "express";

const route = express.Router();

route.get("/education", getAllEducationData);
route.post("/education", addEducationDataValidate, addEducationData);
route.put("/education/:id", updateEducationDetails);
route.delete("/education/:id", deleteEducationData);

export default route;
