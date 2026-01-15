import mongoose from "mongoose";

const db = mongoose.connect("mongodb+srv://micarla:Micarla78143!@cluster0.z4dawj5.mongodb.net/").then(()=>{
    console.log("Database is connected succesfully");
}).catch((error)=>{
    console.log("Not connected",error);
})

export default db;
