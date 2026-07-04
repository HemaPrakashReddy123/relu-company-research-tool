import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface Competitor { name: string; url: string; }
interface CompanyData {
  name: string;
  website?: string;
  phone?: string;
  address?: string;
  products?: string[];
  painPoints?: string[];
  competitors?: Competitor[];
}

// --- NEW STYLING SECTION ---
const applyBranding = (doc: jsPDF, companyName: string) => {
  // 1. Subtle Background Logo/Watermark
  doc.setTextColor(240, 240, 240);
  doc.setFontSize(80);
  doc.text("REPORT", 35, 150, { angle: 45 });

  // 2. Stylish Header Bar
  doc.setFillColor(30, 41, 59); // Slate-900 color
  doc.rect(0, 0, 210, 35, 'F');
  
  // 3. Header Text
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text(companyName.toUpperCase(), 14, 22);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("PROFESSIONAL BUSINESS ANALYSIS", 14, 30);
};

const renderList = (doc: jsPDF, title: string, items: string[] | undefined, yPos: number) => {
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(16);
  doc.text(title, 14, yPos);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(70);
  let currentY = yPos + 8;

  const safeItems = Array.isArray(items) ? items.filter(i => i && i.trim().length > 0) : [];
  
  if (safeItems.length > 0) {
    safeItems.forEach((item) => {
      const splitText = doc.splitTextToSize(`• ${item}`, 180);
      doc.text(splitText, 14, currentY);
      currentY += (splitText.length * 7);
    });
  } else {
    doc.text("No data found.", 14, currentY);
    currentY += 7;
  }
  return currentY;
};

export function downloadPDFReport(companyData: CompanyData) {
  if (!companyData?.name) return alert("Research data missing.");

  const doc = new jsPDF();
  
  applyBranding(doc, companyData.name);

  // Contact Info Box
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`WEB: ${companyData.website || "N/A"}`, 14, 45);
  doc.text(`PHONE: ${companyData.phone || "N/A"}`, 80, 45);
  doc.text(`ADDR: ${companyData.address || "N/A"}`, 14, 51);

  let y = renderList(doc, "Products & Services", companyData.products, 65);
  y = renderList(doc, "Identified Pain Points", companyData.painPoints, y + 10);

  if (companyData.competitors && companyData.competitors.length > 0) {
    doc.setFontSize(16);
    doc.text("Competitors", 14, y + 5);
    autoTable(doc, {
      startY: y + 8,
      head: [['Competitor Name', 'Website']],
      body: companyData.competitors.map((c) => [c.name || "N/A", c.url || "N/A"]),
      theme: 'striped',
      headStyles: { fillColor: [30, 41, 59] },
    });
  }

  doc.save(`${companyData.name.replace(/\s+/g, '-')}-report.pdf`);
}