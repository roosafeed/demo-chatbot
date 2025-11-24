import { Router } from "express";
import { handleChat, handleChatV2 } from "../controllers/chat.controller.js";

const router = Router();

router.post("/v1/", handleChat);
router.post("/v2/", handleChatV2);

export default router;
