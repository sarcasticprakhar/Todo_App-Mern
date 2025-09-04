import express from "express";
import { signup,signin,logout, getuser } from "../controllers/userLogic.js";


const authRouter = express.Router();

authRouter.post("/signup",signup);
authRouter.post("/signin",signin);
authRouter.post("/logout",logout);
authRouter.get("/getuser",getuser);




export default authRouter;