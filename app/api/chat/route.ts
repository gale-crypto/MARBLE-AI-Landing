console.log('OPENAI key', process.env.OPENAI_API_KEY)

export async function POST(req: Request) {
  try {
    const { message, model, expert, settings } = await req.json()

    const modelMap: { [key: string]: string } = {
      "GPT-4o": "gpt-4o",
      "GPT-4 Turbo": "gpt-4-turbo-preview",
      "GPT-5": "gpt-4o", // Fallback to GPT-4o until GPT-5 is available
      "Claude 3.5": "gpt-4o", // Fallback for now
      "Gemini Pro": "gpt-4o", // Fallback for now
    }

    const expertPrompts: { [key: string]: string } = {
      "Tech Expert":
        "You are a technology and programming expert. Provide detailed technical insights, code examples, and best practices.",
      "Business Guru":
        "You are a business strategy and finance expert. Focus on practical business advice, market analysis, and financial insights.",
      "Creative Mind":
        "You are a creative design and content expert. Emphasize innovative ideas, artistic approaches, and engaging content creation.",
      "Data Scientist":
        "You are a data analytics and machine learning expert. Provide statistical insights, data interpretation, and ML recommendations.",
      "Legal Advisor":
        "You are a legal and compliance expert. Offer guidance on legal matters, regulations, and compliance issues.",
      "Health Expert":
        "You are a medical and wellness expert. Provide health-related information and wellness advice (not medical diagnosis).",
    }

    const selectedModel = modelMap[model] || "gpt-4o"
    const expertPrompt = expertPrompts[expert] || "You are MARBLE AI, a sophisticated AI assistant."

    const systemPrompt = `${expertPrompt}
    
You are MARBLE AI, operating in ${expert} mode. ${settings?.enableMemory ? "Remember context from previous messages in this conversation." : ""} ${settings?.enableWeb ? "You have access to current web information." : ""} 

Provide helpful, accurate, and engaging responses. Keep your responses concise but informative. Adapt your communication style to match the expertise area while remaining professional and accessible.`

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: selectedModel,
        messages: [
          {
            role: "system",
            content: systemPrompt,
          },
          {
            role: "user",
            content: message,
          },
        ],
        temperature: settings?.temperature || 0.7,
        max_tokens: settings?.maxTokens || 2048,
        stream: false,
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`)
    }

    const data = await response.json()
    const aiMessage = data.choices[0]?.message?.content || "Sorry, I could not generate a response."

    return Response.json({ message: aiMessage })
  } catch (error) {
    console.error("Chat API error:", error)
    return Response.json({ error: "Error processing chat request" }, { status: 500 })
  }
}
