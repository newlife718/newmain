"use client";
import { useState, useEffect } from "react";
import Papa from "papaparse";

interface GroupData {
  "Group Name": string;
  "Contact Person": string;
  "Phone Number": string;
  "Meeting Times": string;
  Type: string; // Added Type field
}

export default function ChineseParishGroups() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [groups, setGroups] = useState<GroupData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://docs.google.com/spreadsheets/d/e/2PACX-1vQiGGaXrVs0tL1DzkXKO0SBalgiyGbySpSsBUi_zbFTlP4giVKHGPGSoUgzRtyxdXwl0x7rpgyWUQ0h/pub?output=csv",
          {
            next: { revalidate: 3600 }, // 1小时缓存
          }
        );

        const csvData = await response.text();

        Papa.parse(csvData, {
          header: true,
          complete: (results) => {
            setGroups(results.data as GroupData[]);
            setLoading(false);
          },
          error: (error: Error) => {
            setError("Failed to parse CSV data");
            setLoading(false);
          },
        });
      } catch (err) {
        setError("Failed to fetch data");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <section className="mb-12">
      <h2 className="chinese-h1  mb-6 text-teal text-center">善會團體</h2>
      <div className="space-y-2 md:max-w-2xl md:mx-auto">
        {loading && <div className="text-center py-4">Loading groups...</div>}
        {error && <div className="text-center text-red-500 py-4">{error}</div>}
        {groups.map((group, index) => (
          <div
            key={index}
            className="border border-mint/20 rounded overflow-hidden"
          >
            <button
              onClick={() => toggleSection(`group-${index}`)}
              className="w-full px-4 py-3 bg-mint/10 text-teal hover:bg-mint/20 transition-colors flex justify-between items-center"
            >
              <span className="chinese-body">{group["Group Name"]}</span>
              <span className="transform transition-transform duration-200">
                {openSection === `group-${index}` ? "−" : "+"}
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ease-in-out ${
                openSection === `group-${index}` ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="px-4 py-3 chinese-body text-teal bg-mint/5">
                <p>聯繫人：{group["Contact Person"]}</p>
                <p>電話：{group["Phone Number"]}</p>
                {group["Meeting Times"] &&
                  group["Meeting Times"].split(",").map((time, i) => (
                    <p key={i} className={i === 0 ? "mt-2" : ""}>
                      {time.trim()}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
