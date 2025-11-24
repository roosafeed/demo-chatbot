import { Ollama } from "ollama";
import { config } from "../config/env.js";
import { prompts } from "../config/prompts.js";

const ollama = new Ollama({
    host: config.ollamaHost,
    headers: { Authorization: 'Bearer ' + config.ollamaApiKey },
});

export async function chatWithOllama(historyMessages) {
    const response = await ollama.chat({
        model: "gpt-oss:120b-cloud",
        messages: [
            {
                role: "system",
                content: "You are TaskWave, a helpful and professional chatbot assistant. Keep your answers short and helpful."
            },
            ...historyMessages
        ],
        stream: false
    });

    return response.message?.content || "";
}

export async function chatWithOllamaV2(historyMessages) {
    const systemPrompt = prompts.identity + prompts.rules + prompts.tone + prompts.refusal + prompts.faqs;
    const response = await ollama.chat({
        model: "gpt-oss:120b-cloud",
        messages: [
            {
                role: "system",
                content: systemPrompt
            },
            ...historyMessages
        ],
        stream: false
    });

    return response.message?.content || "";
}
