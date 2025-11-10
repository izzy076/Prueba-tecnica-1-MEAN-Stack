import { departmentModel } from "../models/departments.model.js";

export const postDepartment = async (request, response) => {

    try{

        if(!request.file){
            return response.status(400).json({
                "mensaje": "Debes subir un archivo de imagen"
            });
        }

        const newDepartment = {
            ...request.body,
            image: `/uploads/${request.file.filename}`
        }

        await departmentModel.create(request.body);

        return response.status(201).json({
            "mensaje": "Departamento creado correctamente"
        });

    }catch (error){
        return response.status(400).json({
            "mensaje": "Ocurrió un error al crear el departamento",
            "error": error.message || error
        })
    }
}

export const getAllDepartments = async (request, response) => {
    try {
        const allDepartments = await departmentModel.find();
        
        return response.status(200).json({
            "mensaje": "Petición exitosa",
            "data": allDepartments
        });
        
    } catch (error) {
        return response.status(500).json({
            "mensaje": "Ocurrió un error al mostrar los departamentos",
            "error": error.message || error
        })
    }
}

export const putDepartmentById = async (request, response) => {
    try {
        const idForUpdate = request.params.id;
        const dataForUpdate = request.body;

        await departmentModel.findByIdAndUpdate(idForUpdate, dataForUpdate);
        
        return response.status(200).json({
            "mensaje": "El departamento se actualizó exitosamente"
        });

    } catch (error) {
         return response.status(500).json({
            "mensaje": "Ocurrió un error al actualizar el departamento",
            "error": error.message || error
        })
    }
}

export const deleteDepartmentById = async (request, response) => {
    try {
        const idForDelete = request.params.id;
        await departmentModel.findByIdAndDelete(idForDelete);
        
        return response.status(200).json({
            "mensaje": "El departamento se ha eliminado exitosamente"
        });
        
    } catch (error) {
         return response.status(500).json({
            "mensaje": "Ocurrió un error al eliminar el departamento",
            "error": error.message || error
        })
    }
}