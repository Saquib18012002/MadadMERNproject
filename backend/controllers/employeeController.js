import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import employeeModel from './../models/employeeModel.js';
import fs from 'fs';
//create token
const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET);
}

//register Employee
const registerEmployee = async (req,res) => {
    const {name, email, password, ph, skill} = req.body;
    try{
        //check if employee already exists
        const exists = await employeeModel.findOne({email});
        if(exists){
            return res.json({success:false,message: "Employee already exists"});
        }

        // validating email format & strong password
        if(!validator.isEmail(email)){
            return res.json({success:false,message: "Please enter a valid email"});
        }
        if(password.length<8){
            return res.json({success:false,message: "Please enter a strong password"});
        }
        if(!ph || ph.length < 8){
            return res.json({success:false,message: "Please enter a valid phone number"});
        }
        if(!skill || skill.length < 2){
            return res.json({success:false,message: "Please enter a skill"});
        }

        // hashing Employee password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newEmployee = new employeeModel({
            name,
            email,
            password: hashedPassword,
            ph,
            skill
        });
        const employee = await newEmployee.save();
        const token = createToken(employee._id);
        res.json({success:true,token});
    } catch(error){
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}


export {registerEmployee}
