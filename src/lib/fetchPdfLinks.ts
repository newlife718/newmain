export async function fetchPdfLinks() {
  const csvUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vTluNW8isxYojYEx3z66U02bxHM4l4m0Bhkn7qIaGZ2vskpFGz_jR63NERCZhC2gWbGPZksC-Gjy50c/pub?output=csv";

  try {
    const response = await fetch(csvUrl);
    const csvText = await response.text();

    // Create a map for the PDF links
    const pdfLinks = new Map();

    // Clean and process the CSV text
    const cleanedText = csvText.trim();
    if (cleanedText.startsWith("https://")) {
      // If it's a direct PDF link, use it as the only entry
      pdfLinks.set("1", cleanedText);
    } else {
      // Parse CSV as before for multiple entries
      const rows = cleanedText.split("\n").slice(1); // Skip header row
      rows.forEach((row) => {
        const [issueNumber, pdfUrl] = row.split(",");
        if (issueNumber && pdfUrl) {
          pdfLinks.set(issueNumber.trim(), pdfUrl.trim());
        }
      });
    }

    return pdfLinks;
  } catch (error) {
    console.error("Error fetching PDF links:", error);
    return new Map();
  }
}
