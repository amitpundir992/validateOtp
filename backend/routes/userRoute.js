import { Router } from "express"
import { test, userRegister, verifyOtp } from "../controllers/userController.js";
import verifyJWT from "../middlewares/auth.js";
const router = Router();

router.post("/register",Register)
router.post("/verify-otp",verifyJWT,verifyOtp)
router.get("/test",test)

   

export default router;