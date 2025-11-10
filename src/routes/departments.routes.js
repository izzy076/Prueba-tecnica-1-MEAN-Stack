import express from "express";
import { postDepartment, getAllDepartments, putDepartmentById, deleteDepartmentById } from "../controllers/departments.controller.js";
import { upload } from "../config/multer.js"


export const departmentsRouter = express.Router();

// Ruta para el POST
departmentsRouter.post("/crear",  upload.single("image"), postDepartment);

// Ruta para el GET
departmentsRouter.get("/mostrar", getAllDepartments);

// Ruta para el PUT
departmentsRouter.put("/actualizar/:id", putDepartmentById);

// Ruta para el DELETE
departmentsRouter.delete("/eliminar/:id", deleteDepartmentById);