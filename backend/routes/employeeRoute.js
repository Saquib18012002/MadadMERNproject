import express from 'express';
import { registerEmployee } from '../controllers/employeeController.js';
const employeeRouter = express.Router();

employeeRouter.post("/register",registerEmployee);

export default employeeRouter;
