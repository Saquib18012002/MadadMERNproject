import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://Saquib:saquib12@cluster0.8lx6d.mongodb.net/madad').then(()=>console.log("DB Connected"));
   
}


