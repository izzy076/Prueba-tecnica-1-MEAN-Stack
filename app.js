import express from "express";
import dotenv  from "dotenv";
import { mongoConnect } from "./src/config/db.js";
import {departmentsRouter} from "./src/routes/departments.routes.js";
import { employeesRouter } from "./src/routes/employees.routes.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";


const app = express();
dotenv.config();
const port = process.env.PORT;
mongoConnect();
const _filename = fileURLToPath(import.meta.url); 
const _dirname = path.dirname(_filename); 


app.get("/",(req,rest)=>{
  response.send("Servidor funcionando!")
});

app.use(cors()); 
app.use(express.json());
app.use("/departments", departmentsRouter);
app.use("/employees", employeesRouter);
app.use("/uploads", express.static(path.join(_dirname, "src/uploads")));

app.listen(port, ()=>{
  console.log(`El servidor se esta ejecutando en http://localhost:${port}`)
});