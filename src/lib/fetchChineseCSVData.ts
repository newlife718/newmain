export interface ScheduleItem {
  type: string;
  day: string;
  time: string;
  language: string | null;
  notes: string | null;
}

export async function fetchChineseCSVData(): Promise<ScheduleItem[]> {
  try {
    const response = await fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSAcsD70YJAoWmLN_Y_MfHPuhfv9oN86ll2ol618eMXOldjphA1meaVUvgrXqKouPVjawgD886Wj536/pub?output=csv",
      {
        next: { revalidate: 3600 }, // 1小时缓存
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch Chinese CSV data");
    }

    const csvText = await response.text();
    const rows = csvText.split("\n").slice(1);

    return rows.map((row) => {
      const [type, day, time, language, notes] = row.split(",");
      return { type, day, time, language, notes };
    });
  } catch (error) {
    console.error("Error fetching Chinese CSV data:", error);
    return []; // 返回空数组作为fallback
  }
}
