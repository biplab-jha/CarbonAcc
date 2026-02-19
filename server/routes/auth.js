<<<<<<< HEAD
// prefix /auth

import express from "express";
import {
  createUser,
  loginUser,
  googleAuth,
  logoutUser,
=======
//prefix   /auth

import express from "express";
import {
	authPostTest,
	authTest,
	createUser,
	loginUser,
	logoutUser,
>>>>>>> parent of 2d88a93 (flight added)
} from "../controllers/authController.js";

const router = express.Router();

<<<<<<< HEAD
// -------------------- AUTH ROUTES -------------------- //
router.post("/register", createUser);
router.post("/login", loginUser);
router.post("/google", googleAuth);   // 👈 Google OAuth
router.post("/logout", logoutUser);
=======
router.post("/login", loginUser);
router.post("/register", createUser);
router.post("/logout", logoutUser);
router.get("/test", authTest);
router.post("/postTest", authPostTest);
>>>>>>> parent of 2d88a93 (flight added)

export default router;
