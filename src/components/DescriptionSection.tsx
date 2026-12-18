import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import path from "path";
import fs from "fs/promises";
import matter from "gray-matter";

async function getDescription() {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "newlife",
      "description.md"
    );

    const fileContents = await fs.readFile(filePath, "utf8");
    const { content } = matter(fileContents);

    return content;
  } catch (error: unknown) {
    console.error("Error reading description:", error);
    if (error instanceof Error) {
      return `Error loading description: ${error.message}`;
    }
    return `Error loading description`;
  }
}

export default async function DescriptionSection() {
  const description = await getDescription();

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="text-teal  leading-relaxed max-w-2xl mx-auto">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ node, ...props }) => (
              <h1 className="chinese-h1 mb-2" {...props} />
            ),
            h2: ({ node, ...props }) => (
              <h2 className="chinese-h1 mt-2 mb-2" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p
                className={
                  /[\u4e00-\u9fa5]/.test(props.children?.toString() || "")
                    ? "chinese-body leading-relaxed "
                    : "latin-body leading-relaxed"
                }
                {...props}
              />
            ),
            li: ({ node, ...props }) => {
              const content = props.children?.toString() || "";
              return (
                <li
                  className={
                    /[\u4e00-\u9fa5]/.test(content)
                      ? "chinese-body list-disc ml-4"
                      : "latin-body list-disc ml-4"
                  }
                  {...props}
                >
                  {content}
                </li>
              );
            },
          }}
        >
          {description}
        </ReactMarkdown>
      </div>
    </section>
  );
}
