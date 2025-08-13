import mongoose from "mongoose";

const bookedserviceSchema = new mongoose.Schema({
    userId: {type:String,required:true},
    items: { type: Array, required:true},
    amount: { type: Number, required: true},
    address:{type:Object,required:true},
    status: {type:String,default:"Service is pending"},
    date: {type:Date,default:Date.now()},
    payment:{type:Boolean,default:false}
})

const bookedserviceModel = mongoose.models.bookedservice || mongoose.model("bookedservice", bookedserviceSchema);
export default bookedserviceModel;