import mongoose from "mongoose"

const departmentSchema = new mongoose.Schema({

    image: {
        type:String,
        required: true
    },
    title: {
        type:String,
        required: true
    },
    description: {
        type:String
    },
    price: {
        type:Number,
        required: true
    },
     isAvailable: {
        type:Boolean,
    },
    date: {
        type:Date,
        default: Date.now
    }

})

export const departmentModel = mongoose.model("deparments", departmentSchema);