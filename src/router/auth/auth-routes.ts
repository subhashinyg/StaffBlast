import { Router } from "express";
import { JwtHandler } from "../../utilities/handler/jwt-handler";
import { AuthController } from "../../controller/auth-controller";

const router = Router();
const auth = new AuthController()
const jwt = new JwtHandler()

// router.get('/profile',jwt.accessPermission(false),(req,res)=>auth.Profile(req,res))

export default router;