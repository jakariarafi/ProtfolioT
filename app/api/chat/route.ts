import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;
    // লেটেস্ট gemini-3.6-flash মডেল ব্যবহার করা হলো
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: "You are Trisha's portfolio AI assistant. Trisha is a CSE student at UAP. Keep answers very short, concise, and natural (1 sentence). Answer accurately and specifically based on whatever the user asks." }]
        },
        contents: messages
      })
    });

    const data = await response.json();
    
    const botReply = 
      data?.candidates?.[0]?.content?.parts?.[0]?.text || 
      data?.error?.message || 
      "I am Trisha's portfolio assistant. How can I help you?";

    return NextResponse.json({ reply: botReply });
  } catch (error) {
    return NextResponse.json({ reply: "Sorry, I couldn't process that right now!" }, { status: 500 });
  }
}