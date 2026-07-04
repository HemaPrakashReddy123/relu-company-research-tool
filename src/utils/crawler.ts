// src/utils/crawler.ts
import * as cheerio from "cheerio";

/**
 * Opens a URL, strips away the code/layout, and returns pure text for the AI to read.
 */
export async function scrapeWebsite(url: string): Promise<string> {
  try {
    // 1. Fetch the raw website code
    // We use a fake 'User-Agent' so websites think we are a real Chrome browser, not a bot
    const response = await fetch(url, {
  headers: {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
  }
});

    if (!response.ok) {
      throw new Error(`Failed to load website. Status: ${response.status}`);
    }

    const html = await response.text();

    // 2. Load the HTML into Cheerio
    const $ = cheerio.load(html);

    // 3. Delete all the junk the AI doesn't need to read
    $("script, style, noscript, iframe, img, svg, nav, footer, header").remove();

    // 4. Extract just the text that is left inside the main body
    let cleanText = $("body").text();

    // 5. Clean up the messy spacing (turn multiple spaces/enters into single spaces)
    cleanText = cleanText.replace(/\s+/g, " ").trim();

    // 6. Cut the text off at 8,000 characters so we don't overwhelm the AI's memory limits
    return cleanText.substring(0, 8000);

  } catch (error) {
    console.error(`Error scraping ${url}:`, error);
    return "Could not extract text from this website.";
  }
}