import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";

interface Article {
  id: string;
  title: string;
  author?: string;
  path: string;
}

export async function getIssueArticles(
  issueNumber: string
): Promise<Article[]> {
  try {
    // Get the markdown directory for the issue
    const markdownDir = path.join(
      process.cwd(),
      "public",
      "newlife",
      issueNumber,
      "markdown"
    );
    console.log("Looking for files in:", markdownDir);

    // Read files_list.md to get ordered list of articles
    const filesListPath = path.join(markdownDir, "files_list.md");
    console.log("Reading files list from:", filesListPath);

    const filesList = await fs.readFile(filesListPath, "utf8");
    console.log("Files list content:", filesList);

    const articleFiles = filesList
      .trim()
      .split("\n")
      .filter((line) => line.length > 0)
      .map((line) => line.trim());
    console.log("Article files to process:", articleFiles);

    // Read each article file and extract metadata
    const articles = await Promise.all(
      articleFiles.map(async (file, index) => {
        const filePath = path.join(markdownDir, file);
        console.log("Reading article file:", filePath);

        const content = await fs.readFile(filePath, "utf8");
        console.log("Article content length:", content.length);

        // Extract title and author from content
        const lines = content.split("\n");
        const title =
          lines.find((line) => line.startsWith("# "))?.replace("# ", "") || "";
        const author = lines
          .find((line) => line.startsWith("## "))
          ?.replace("## ", "");

        console.log("Extracted metadata:", { title, author });

        // Generate path from filename without extension
        const articlePath = file.replace(".md", "");

        return {
          id: String(index + 1).padStart(2, "0"),
          title,
          author,
          path: articlePath,
        };
      })
    );

    console.log("Processed articles:", articles);
    return articles;
  } catch (error) {
    console.error(`Error loading articles for issue ${issueNumber}:`, error);
    return [];
  }
}
