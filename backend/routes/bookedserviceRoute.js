import express from 'express';
import authMiddleware from '../middleware/auth.js';
import  { placeService, listbookedservice, userbookedservice, updateStatus, verifybookedservice, placeServiceCod } from '../controllers/bookedserviceController.js';

const bookedserviceRouter = express.Router();

bookedserviceRouter.get("/list",listbookedservice);
bookedserviceRouter.post("/userorders",authMiddleware,userbookedservice);
bookedserviceRouter.post("/placecod",authMiddleware,placeServiceCod);
bookedserviceRouter.post("/status",updateStatus);
bookedserviceRouter.post("/verify",verifybookedservice);
;

export default bookedserviceRouter;