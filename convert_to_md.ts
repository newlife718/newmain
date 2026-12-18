const fs = require("fs/promises");
const path = require("path");

async function convertHtmlToMarkdown(sourceDir: string, targetDir: string) {
  try {
    await fs.mkdir(targetDir, { recursive: true });
  } catch (error) {
    console.error(`Error creating target directory ${targetDir}:`, error);
    return;
  }

  const files = await fs.readdir(sourceDir);

  for (const file of files) {
    if (file.endsWith(".html")) {
      const sourceFilePath = path.join(sourceDir, file);
      const chapterNumberMatch = file.match(/^(\d{2})/);
      const chapterNumber = chapterNumberMatch ? chapterNumberMatch[1] : null;

      const targetFileName = chapterNumber
        ? `chapter${parseInt(chapterNumber, 10)}.md`
        : file.replace(".html", ".md");

      const targetFilePath = path.join(targetDir, targetFileName);

      try {
        const htmlContent = await fs.readFile(sourceFilePath, "utf-8");

        let markdownContent = htmlContent
          .replace(/<h2>/g, "# ")
          .replace(/<\/h2>/g, "")
          .replace(/<h5>/g, "## ")
          .replace(/<\/h5>/g, "")
          .replace(
            /<img([^>]*)src="images\/([^"]*)"([^>]*)>/g,
            '<img$1src="/newlife/319/images/md/$2"$3>'
          );

        await fs.writeFile(targetFilePath, markdownContent, "utf-8");
        console.log(`Converted ${sourceFilePath} to ${targetFilePath}`);
      } catch (error) {
        console.error(`Error processing ${sourceFilePath}:`, error);
        const placeholderContent = `# Placeholder\n\nThis chapter could not be processed.`;
        await fs.writeFile(targetFilePath, placeholderContent, "utf-8");
        console.log(
          `Created placeholder for ${sourceFilePath} at ${targetFilePath}`
        );
      }
    }
  }
}

const sourceDir = "newlife/newlife/319";
const targetDir = "public/newlife/319/markdown";

convertHtmlToMarkdown(sourceDir, targetDir);
