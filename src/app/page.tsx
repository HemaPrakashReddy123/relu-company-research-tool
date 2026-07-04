"use client";
import { useState } from "react";
import { downloadPDFReport } from "@/utils/pdfGenerator";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleResearch = async () => {
    setLoading(true);
    const res = await fetch("/api/research", {
      method: "POST",
      body: JSON.stringify({ companyName: company }),
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-6">Company Researcher</h1>
      
      <div className="flex gap-4">
        <input 
          className="bg-neutral-900 border border-neutral-700 p-3 rounded w-full"
          placeholder="Enter company name or URL..."
          onChange={(e) => setCompany(e.target.value)}
        />
        <button 
          onClick={handleResearch}
          className="bg-orange-500 px-6 py-3 rounded font-bold"
        >
          {loading ? "Researching..." : "Research"}
        </button>
      </div>

      {result && (
        <div className="mt-10 p-6 bg-neutral-900 rounded border border-neutral-800">
          <h2 className="text-2xl font-bold">{result.name}</h2>
          <button 
            onClick={() => downloadPDFReport(result)}
            className="mt-4 bg-blue-600 px-4 py-2 rounded text-sm"
          >
            Download PDF Report
          </button>
        </div>
      )}
    </main>
  );
}