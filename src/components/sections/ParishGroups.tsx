"use client";
import { useState, useEffect } from "react";
import Papa from "papaparse";

interface GroupData {
  "Group Name": string;
  "Contact Person": string;
  "Phone Number": string;
  "Meeting Times": string;
  id: string;
}

const ParishGroups = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [groups, setGroups] = useState<GroupData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadGroups() {
      try {
        const response = await fetch(
          "https://docs.google.com/spreadsheets/d/e/2PACX-1vQv4xHoAjUgSJCcU8s6ArxVx1v-xptNOy8nfB651-Nlp2GibDkmz2t9uj9A3UNlRfQZzbeLiXs_CSPL/pub?output=csv",
          {
            next: { revalidate: 3600 }, // 1小时缓存
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch CSV file");
        }

        const csv = await response.text(); // Get the CSV content as text

        Papa.parse<GroupData>(csv, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.errors.length > 0) {
              setError(results.errors[0].message);
            } else {
              setGroups(
                results.data
                  .filter((group) => group["Group Name"]) // 过滤掉没有Group Name的行
                  .map((group) => ({
                    ...group,
                    id: group["Group Name"].toLowerCase().replace(/\s+/g, "-"),
                  }))
              );
            }
            setLoading(false);
          },
          error: (error: Error) => {
            setError(error.message);
            setLoading(false);
          },
        });
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred");
        }
        setLoading(false);
      }
    }

    loadGroups();
  }, []);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  if (loading) return <div>Loading parish groups...</div>;
  if (error) return <div>Error loading parish groups: {error}</div>;

  return (
    <section className="mb-12">
      <h2 className="font-times text-2xl font-bold mb-6 text-teal text-center">
        Parish Groups
      </h2>
      <div className="space-y-2 md:max-w-2xl md:mx-auto">
        {groups.map((group) => (
          <div
            key={group.id}
            className="border border-mint/20 rounded overflow-hidden"
          >
            <button
              onClick={() => toggleSection(group.id)}
              className="w-full px-4 py-3 bg-mint/10 text-teal hover:bg-mint/20 transition-colors flex justify-between items-center"
            >
              <span className="font-arial font-bold text-lg text-left">
                {group["Group Name"]}
              </span>
              <span className="transform transition-transform duration-200">
                {openSection === group.id ? "−" : "+"}
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ease-in-out ${
                openSection === group.id ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="px-4 py-3 font-arial text-teal bg-mint/5 text-lg">
                <p>Contact: {group["Contact Person"]}</p>
                <p>Phone: {group["Phone Number"]}</p>
                <p>{group["Meeting Times"]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export { ParishGroups };
