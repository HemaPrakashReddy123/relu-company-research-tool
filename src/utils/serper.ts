// src/utils/serper.ts

// This blueprint tells TypeScript what to expect from Google
interface SerperResponse {
  organic?: Array<{
    link: string;
  }>;
}

export async function findCompanyWebsite(companyName: string): Promise<string | null> {
  try {
    const response = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": process.env.SERPER_API_KEY || "",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        q: `${companyName} official website`,
        num: 3 
      }),
    });

    // We tell TypeScript: "Trust me, the data looks like the SerperResponse blueprint"
    const data = (await response.json()) as SerperResponse;

    if (data.organic && data.organic.length > 0) {
      return data.organic[0].link;
    }

    return null;
  } catch (error) {
    console.error("Error searching with Serper:", error);
    return null;
  }
}