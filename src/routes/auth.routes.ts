import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import {
    register,
    login,
    refresh,
    logout,
    getCurrentUser
} from "../controllers/auth.controller"

const router=Router();

router.post(
    "/register",
    register
)

router.post(
    "/login",
    login
)
router.post(
    "/refresh",
    refresh
)
router.post("/logout",
    logout
)
router.get("/me",
    protect,
    getCurrentUser
)

export default router;