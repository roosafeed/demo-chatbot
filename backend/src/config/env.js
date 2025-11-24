import dotenv from "dotenv";
dotenv.config();

export const config = {
    port: process.env.PORT || 3500,
    ollamaHost: process.env.OLLAMA_HOST || "http://localhost:11434",
    ollamaApiKey: process.env.OLLAMA_API_KEY || ""
};
