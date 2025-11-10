import mongoose from "mongoose"

const employeesSchema = new mongoose.Schema({
    
    code : {
        type: Number,
        required: true
    },
    name : {
        type: String,
        required: true
    },
    lastName1 : {
        type: String,
        required: true
    },
    lastName2 : {
        type: String
    },
    departmentCode : {
        type: Number
    }

})

export const employeeModel = mongoose.model("employees", employeesSchema);