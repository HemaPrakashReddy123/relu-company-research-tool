// src/app/api/research/route.ts
import { NextResponse } from "next/server";
import { scrapeWebsite } from "../../../utils/crawler";
import { analyzeCompany } from "../../../utils/openrouter";
import { findCompanyWebsite } from "../../../utils/serper";

export async function POST(request: Request) {
  try {
    // 1. Grab the company name or URL that the user typed in the chat bar
    const body = await request.json();
    const { companyName } = body;

    if (!companyName) {
      return NextResponse.json({ error: "Company name or URL is required" }, { status: 400 });
    }

    let targetUrl = companyName;

    // 2. If it's a company name (not a web link), use Google to find the official website
    if (!companyName.startsWith("http://") && !companyName.startsWith("https://")) {
      console.log(`Searching Google for: ${companyName}...`);
      const discoveredUrl = await findCompanyWebsite(companyName);
      
      if (!discoveredUrl) {
        return NextResponse.json({ error: "Could not find an official website for this company." }, { status: 404 });
      }
      targetUrl = discoveredUrl;
    }

    console.log(`Scraping website text from: ${targetUrl}...`);
    
    // 3. Fire up the crawler to pull down the text data from the website
    const scrapedText = await scrapeWebsite(targetUrl);

    console.log(`Sending data to AI for analysis...`);

    // 4. Hand the raw text over to the AI model to build our JSON insights
    const analysisResults = await analyzeCompany(companyName, scrapedText);

    // 5. Send the finished product back to our user interface!
    return NextResponse.json(analysisResults);

} catch (error) {
  // This will print the actual error from OpenRouter in your VS Code terminal
  console.error("DETAILED API ERROR:", error);
  return NextResponse.json({ error: "Failed to research" }, { status: 500 });
}}