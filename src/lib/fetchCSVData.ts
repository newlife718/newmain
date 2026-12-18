export interface ScheduleItem {
  type: string;
  day: string;
  time: string;
  language: string | null;
  notes: string | null;
}

export async function fetchCSVData(): Promise<ScheduleItem[]> {
  try {
    const response = await fetch(
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ1wTAyKFXmB8r3YVQXDQ2gorFhUDJPsI7eu8qDd6Ka3TcY3xe6lcW-Wt_qNjeO0MOOJdf_pYlLcX5q/pub?output=csv",
      {
        next: { revalidate: 3600 }, // 1小时缓存
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch CSV data");
    }

    const csvText = await response.text();
    const rows = csvText.split("\n").slice(1);

    return rows.map((row) => {
      const [type, day, time, language, notes] = row.split(",");
      return { type, day, time, language, notes };
    });
  } catch (error) {
    console.error("Error fetching CSV data:", error);
    return []; // 返回空数组作为fallback
  }
}
