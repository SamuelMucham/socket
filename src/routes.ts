import { Router } from "express";
import messageController from "./controllers/message";

const router = Router();

router.get("/", (requeset, response) => response.json("Hello World"));

//rotas de mensagem
router.post("/messages", messageController.create);

export default router;