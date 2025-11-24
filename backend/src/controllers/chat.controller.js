import { chatWithOllama, chatWithOllamaV2 } from "../services/ollama.service.js";

export async function handleChat(req, res, next) {
    try {
        const { messages } = req.body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: "'messages' must be a non-empty array" });
        }

        const reply = await chatWithOllama(messages);
        return res.json({ reply });
    } catch (err) {
        next(err);
    }
}

export async function handleChatV2(req, res, next) {
    try {
        const { messages } = req.body;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({ error: "'messages' must be a non-empty array" });
        }

        const reply = await chatWithOllamaV2(messages);
        return res.json({ reply });
    } catch (err) {
        next(err);
    }
}
