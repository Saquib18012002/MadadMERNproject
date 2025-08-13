import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    ph: { type: String, required: true },
    skill: { type: String, required: true }
}, { minimize: false });

const employeeModel = mongoose.models.employee || mongoose.model("employee", employeeSchema);
export default employeeModel;
