import Papa, { ParseError, ParseResult, ParseConfig } from "papaparse";

interface IssueRow {
  issueNumber: string;
  title: string;
  publishDate: string;
}

interface CacheItem {
  data: string[];
  etag: string | null;
  timestamp: number;
}

let cache: CacheItem | null = null;
const STALE_TIME = 1000 * 60 * 5; // 5 minutes

export async function fetchIssueNumbers() {
  const now = Date.now();

  // Return cache immediately if it exists and isn't too old
  if (cache && now - cache.timestamp < STALE_TIME) {
    console.log("Using fresh cache");
    return cache.data;
  }

  try {
    const csvUrl =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vSfj7-RpIQl2zaUJ-l7seyGVuwRiUUTKfp05MqQdRJbCC-I7YNvUVtOD7LxhSmNtMJN9pJwQpZnp-C3/pub?output=csv";

    // If we have cached data but it's stale, return it but fetch new data in background
    if (cache) {
      console.log("Cache is stale, fetching in background");
      checkForUpdates(csvUrl, cache.etag);
      return cache.data;
    }

    // If no cache exists, we need to wait for the fetch
    console.log("No cache, fetching data");
    const response = await fetch(csvUrl, {
      cache: "no-store",
    });

    const newEtag = response.headers.get("etag");
    const csvText = await response.text();

    return new Promise<string[]>((resolve, reject) => {
      Papa.parse<IssueRow>(csvText, {
        header: true,
        complete: (results: ParseResult<IssueRow>) => {
          const issues = results.data
            .map((row) => row.issueNumber?.trim())
            .filter((num): num is string => {
              return num !== undefined && num !== null && num !== "";
            })
            .sort((a, b) => Number(b) - Number(a));

          cache = {
            data: issues,
            etag: newEtag,
            timestamp: now,
          };

          resolve(issues);
        },
        error: (error: Error) => {
          console.error("Error parsing CSV:", error);
          reject(error);
        },
      } as ParseConfig<IssueRow>);
    });
  } catch (error) {
    console.error("Error fetching issues:", error);
    return cache?.data || [];
  }
}

// Background update function
async function checkForUpdates(csvUrl: string, currentEtag: string | null) {
  try {
    const response = await fetch(csvUrl, {
      method: "HEAD",
      cache: "no-store",
    });

    const newEtag = response.headers.get("etag");
    if (newEtag && newEtag !== currentEtag) {
      console.log("Update found, fetching new data");
      fetchIssueNumbers(); // This will update the cache
    } else {
      console.log("No updates found");
      // Update timestamp to avoid frequent checks
      if (cache) {
        cache.timestamp = Date.now();
      }
    }
  } catch (error) {
    console.error("Error checking for updates:", error);
  }
}
