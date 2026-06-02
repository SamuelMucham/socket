import { Router } from "express";

const router = Router();

router.get("/", (requeset, response) => response.json("Hello World"));

export default router;