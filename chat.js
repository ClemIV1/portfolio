// chat.js
import 'dotenv/config';    // charge les variables du fichier .env
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function main() {
  const response = await client.chat.completions.create({
    model: "gpt-5", // ou "gpt-5" si tu as accès
    stream: false,
    messages: [
      { role: "system", content: "Tu es un assistant utile." },
      { role: "user", content: "Dis-moi une blague courte sur les développeurs." }
    ]
  });
  console.log("✅ Réponse du modèle :");
  console.log(response.choices[0].message.content);
}

main().catch(console.error);
