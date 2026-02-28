import express from "express";
import { issueCredential } from "../Controller/CredentialController.js";
import authMiddleware from "../Middlewares/authMiddleware.js";

const router = express.Router();

router.post("/issue", authMiddleware, issueCredential);

export default router;