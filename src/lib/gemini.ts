import axios from "axios";

export async function getGeminiResponse(apiKey: string, prompt: string) {
  const res = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
    {
      contents: [{ parts: [{ text: prompt }] }],
    }
  );

  return res.data.candidates?.[0]?.content?.parts?.[0]?.text;
}