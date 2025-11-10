import express from "express";
import { postEmployee, getAllEmployees, putEmployeeById, deleteEmployeeById } from "../controllers/employees.controller.js";


// 2. Configurar las rutas
export const employeesRouter = express.Router();

// Ruta para el POST
employeesRouter.post("/", postEmployee);

// Ruta para el GET
employeesRouter.get("/",  getAllEmployees);

// Ruta para el PUT
employeesRouter.put("/:id", putEmployeeById);

// Ruta para el DELETE
employeesRouter.delete("/:id", deleteEmployeeById);