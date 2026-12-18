import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import path from "path";
import fs from "fs/promises";
import matter from "gray-matter";

async function getBibleVerse() {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "newlife",
      "bible-verse.md"
    );

    const fileContents = await fs.readFile(filePath, "utf8");
    const { content } = matter(fileContents);

    return content;
  } catch (error: unknown) {
    console.error("Error reading bible verse:", error);
    if (error instanceof Error) {
      return `Error loading bible verse: ${error.message}`;
    }
    return `Error loading bible verse`;
  }
}

export default async function BibleVerseSection() {
  return (
    <div className="w-full py-4">
      <div className="react-markdown text-center text-teal px-4">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            p: ({ node, className, ...props }) => (
              <p className={`${className} chinese-body MT-2`} {...props} />
            ),
            h1: ({ node, className, ...props }) => (
              <h1
                className={`${className} chinese-h1 leading-relaxed`}
                {...props}
              />
            ),
            h2: ({ node, className, ...props }) => (
              <h2 className={`${className} chinese-h1`} {...props} />
            ),
            li: ({ node, className, ...props }) => (
              <li className={`${className} chinese-body`} {...props} />
            ),
          }}
        >
          {await getBibleVerse()}
        </ReactMarkdown>
      </div>
    </div>
  );
}
