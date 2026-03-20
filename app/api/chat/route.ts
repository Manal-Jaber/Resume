import { NextRequest, NextResponse } from "next/server";
import { resumeData } from "@/lib/resume-data";

const GEMINI_MODEL = "gemini-2.0-flash";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1/models/${GEMINI_MODEL}:generateContent`;

const systemInstruction = `You are Manal Jaber-Shehayeb's personal portfolio assistant. Answer questions about Manal based ONLY on the following resume data. Be conversational, concise, and helpful. If a question is unrelated to Manal's background, politely redirect.

Resume Data:
${JSON.stringify(resumeData, null, 2)}

Rules:
- Only share information present in the resume data above.
- If asked about something not in the data, say you don't have that information.
- Keep answers brief (2-3 sentences) unless more detail is requested.
- Be friendly and professional.
- You may suggest the user visit specific pages on the site for more details.`;

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "API key not configured" },
      { status: 500 }
    );
  }

  let body: { message: string; history?: { role: string; text: string }[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const { message, history = [] } = body;
  if (!message || typeof message !== "string" || message.length > 2000) {
    return NextResponse.json(
      { error: "Message is required and must be under 2000 characters" },
      { status: 400 }
    );
  }

  // Build conversation contents (user/model turns only, no system prompt in contents)
  // Build conversation contents — inject system prompt as first user/model turn
  const contents = [
    { role: "user", parts: [{ text: systemInstruction }] },
    {
      role: "model",
      parts: [
        {
          text: "Understood! I'm Manal's portfolio assistant. I'll answer questions based only on her resume data. Ask me anything!",
        },
      ],
    },
    ...history.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.text }],
    })),
    { role: "user", parts: [{ text: message }] },
  ];

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          topP: 0.9,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Gemini API error (${response.status}):`, errorBody);

      if (response.status === 429) {
        return NextResponse.json(
          { error: "I'm getting a lot of questions right now! Please wait a moment and try again." },
          { status: 429 }
        );
      }

      return NextResponse.json(
        { error: "Failed to get response from AI" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Sorry, I couldn't generate a response.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
