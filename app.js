import express, { response } from "express";
import dotenv from "dotenv";
import { mongoConnect } from "./src/config/db.js";
import { departmentsRouter } from "./src/routes/departments.routes.js";
import { employeesRouter } from "./src/routes/employees.routes.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { loginRouter } from "./src/routes/login.routes.js";


const app = express();
dotenv.config();
const port = process.env.PORT;
mongoConnect();