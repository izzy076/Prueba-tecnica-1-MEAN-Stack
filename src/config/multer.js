import multer from "multer";
import path from "path"; 
import fs from "fs"; 
import { fileURLToPath } from "url"; 


const _filename = fileURLToPath(import.meta.url); 
const _dirname = path.dirname(_filename); 


const UPLOADS = path.join(_dirname, "../uploads");

if (!fs.existsSync(UPLOADS)) {
    fs.mkdirSync(UPLOADS)
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOADS);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname); 
        const base = path.basename(file.originalname, ext).replace(/\s+/g, "_"); 
        cb(null, `${base}-${Date.now()}${ext}`);
    }
});


const fileFilter = (req, file, cb)=>{
    const allowed = ["image/gif", "image/gif", "image/png", "image/png", "image/webp"];

    if (allowed.includes(file.minetype)){
        cb(null, true) 
    }else {
        cb(new Error("Archivo no permitido"), false); 
    }
}

const limits = {
    fileSize: 5*1024*1024 // 5MB
}


export const upload = multer({storage, fileFilter, limits});
