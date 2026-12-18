import { ScheduleItem } from "./fetchCSVData";

export async function fetchSpanishCSVData(): Promise<ScheduleItem[]> {
  const response = await fetch(
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSHU--QBczW132kkLzlwR_eWmxbhBjBEbtFGS1nJ4YPKOjelJ3DisCzKpeRu2Z4Ql8OXerigM977S7j/pub?output=csv",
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
}
