"use server";

import Groq from "groq-sdk";

export async function askAI(userPrompt) {
  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content:
            "You are a professional fitness coach. Give structured workout plans in clean point-wise format. Always include sets, reps, rest time, and progression tips. Add relevant fitness emojis naturally (💪🔥🏋️‍♂️⏱️📈🥗). Keep it motivating but clean.",
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content || "No response.";
  } catch (error) {
    console.error("Groq Error:", error);
    return "Error: " + error.message;
  }
}
