import { Router } from "express";
import { requireJson } from "../../middleware/require-json.js"
import { register } from "./auth.controller.js";

export const authRoute = Router();

authRoute.post("/register", requireJson, register);