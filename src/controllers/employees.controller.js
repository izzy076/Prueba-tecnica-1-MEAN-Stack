import { employeeModel } from "../models/employee.model";
import bcryptjs from "bcryptjs";

export const postEmployee = async (request, response) => {
    try {
        const {name, lastName1, lastName2, departmentCode} = request.body;
        const codedDepartment = await bcryptjs.hash(departmentCode, 10)

        await employeeModel.create({
            name,
            lastName1,
            lastName2,
            departmentCode: codedDepartment
        });

        return response.status(201).json({
            "mensaje": "El usuario se creó correctamente"
        });

    } catch (error) {
        return response.status(400).json({
            "mensaje": "Ocurrió un error al crear un usuario",
            "error": error.menssage || error
        })
        
    }
}

export const getAllEmployee = async (request, response) => {
    try {
        const allEmployee = await employeeModel.find();

        return response.status(200).json({
            "mensaje": "Petición exitosa",
            "data": allEmployee
        });

    } catch (error) {
        return response.status(500).json({
            "mensaje": "Ocurrió un error al mostrar los empleados",
            "error": error.message || error
        })
    }
}

export const putEmployeeById = async (request, response) => {
    try {
        const idForUpdate = request.params.id;
        const dataForUpdate = request.body;

        await employeeModel.findByIdAndUpdate(idForUpdate,dataForUpdate);

        return response.status(200).json({
            "mensaje": "Se actualizó el usuario exitosamente"
        });

    } catch (error) {
        return response.status(500).json({
            "mensaje": "Ocurrió un error al actualizar el usuario"
        })
    }
}

export const deleteEmployeeById = async (request, response) => {
    try {
        const idForDelete = request.params.id;
        await employeeModel.findByIdAndDelete(idForDelete);

        return response.status(200).json({
            "mensaje": "Se eliminó el usuario correctamente"
        })
    } catch (error) {
        return response.status(500).json({
            "mensaje": "Ocurrió un error al eliminar el usuario"
        })
    }
}