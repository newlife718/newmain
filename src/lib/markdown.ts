import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export async function getArticleContent(
  issueNumber: string,
  articleId: string
) {
  try {
    // Get the markdown file path
    const markdownPath = path.join(
      process.cwd(),
      "public",
      "newlife",
      issueNumber,
      "markdown",
      `${articleId}.md`
    );

    // Read the markdown file
    const fileContents = await fs.readFile(markdownPath, "utf8");

    // Use gray-matter to parse the metadata section
    const { content, data } = matter(fileContents);

    // Use remark to convert markdown into HTML string
    const processedContent = await remark().use(html).process(content);

    const contentHtml = processedContent.toString();

    return contentHtml;
  } catch (error) {
    console.error("Error reading article:", error);
    return "<p>Article not found</p>";
  }
}

export async function getIssueInfo(issueNumber: string) {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "newlife",
      issueNumber,
      "markdown",
      "issueinfo.md"
    );

    const fileContents = await fs.readFile(filePath, "utf8");
    const { content } = matter(fileContents);
    const processedContent = await remark().use(html).process(content);
    return processedContent.toString();
  } catch (error) {
    console.error("Error reading issue info:", error);
    return "";
  }
}

export async function getBibleVerses(issueNumber: string) {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "newlife",
      issueNumber,
      "markdown",
      "bibleVerses.md"
    );

    const fileContents = await fs.readFile(filePath, "utf8");
    const { content } = matter(fileContents);
    const processedContent = await remark().use(html).process(content);
    return processedContent.toString();
  } catch (error) {
    console.error("Error reading bible verses:", error);
    return "";
  }
}

export async function getContactContent() {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "newlife",
      "contact.md"
    );

    const fileContents = await fs.readFile(filePath, "utf8");
    const { content } = matter(fileContents);

    // Convert markdown line breaks and add Chinese font classes
    const contentWithBreaks = content
      .split("\n")
      .map((line) => {
        line = line.trim();
        if (line.length === 0) return "";

        // Add Chinese font class if line contains Chinese characters
        const hasChineseChars = /[\u4e00-\u9fa5]/.test(line);
        const className = hasChineseChars ? "chinese-body" : "latin-body";

        return `<p class="${className}">${line}</p>`;
      })
      .filter((line) => line.length > 0)
      .join("\n");

    // Process with HTML
    const processedContent = await remark()
      .use(html, { sanitize: false })
      .process(contentWithBreaks);

    return processedContent.toString();
  } catch (error: unknown) {
    console.error("Error reading contact content:", error);
    if (error instanceof Error) {
      return `<p class="text-red-500">Error loading contact information: ${error.message}</p>`;
    }
    return `<p class="text-red-500">Error loading contact information</p>`;
  }
}
