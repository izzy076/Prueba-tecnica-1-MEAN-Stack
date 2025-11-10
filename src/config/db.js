import mongoose from "mongoose";


export const mongoConnect = async () => {
    try{
        await mongoose.connect(process.env.BD_URL, {dbName:"proyectofinal"});
        console.log("Conexión exitosa con la base de datos");
    }catch (error){
        console.error("Error de conexión: ", error);
    }
}
