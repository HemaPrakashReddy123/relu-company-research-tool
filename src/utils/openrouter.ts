// src/utils/openrouter.ts

/**
 * Sends the scraped website text to the AI and asks for a structured JSON response.
 */
// src/utils/openrouter.ts
// src/utils/openrouter.ts

// src/utils/openrouter.ts

export async function analyzeCompany(companyName: string, websiteText: string) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3-8b-instruct",
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content: `You are an expert business research agent. 
            Extract data from the provided text.
            - MANDATORY: Extract the official phone number. Search the entire text for contact sections or footer details. Do not skip it.
            - IF information is missing from the text, USE YOUR INTERNAL KNOWLEDGE to provide the most likely, accurate data for the company.
            - Competitors: If not explicitly listed, identify 3 major, real-world market competitors for this company by name and URL.
            - Output Format: JSON with exactly these keys: "name", "website", "phone", "address", "products", "painPoints", "competitors".
            - Ensure "competitors" is an array of objects: [{ "name": "...", "url": "..." }].`
          },
          {
            role: "user",
            content: `Analyze this company: ${companyName}. \n\nWebsite Content: ${websiteText}`
          }
        ]
      }),
    });

    if (!response.ok) throw new Error(`API Request failed with status ${response.status}`);

    const data = await response.json();
    const cleanedText = data.choices[0].message.content.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Error in analyzeCompany:", error);
    throw new Error("Failed to analyze the company.");
  }
}