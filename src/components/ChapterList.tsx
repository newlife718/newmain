import Link from "next/link";

interface ChapterListProps {
  issueNumber: string;
  chapters: Array<{
    title: string;
    author?: string;
    path: string;
  }>;
}

export function ChapterList({ issueNumber, chapters }: ChapterListProps) {
  return (
    <div className="flex flex-col gap-4 max-w-xl mx-auto">
      {chapters.map((chapter) => (
        <Link
          key={chapter.path}
          href={`/newlife/${issueNumber}/${chapter.path}`}
          className="block bg-lightBlue/20 rounded-xl p-6 hover:bg-lightBlue/30 transition-colors"
        >
          <div className="flex flex-col">
            <h2 className="chinese-body text-teal text-2xl mb-2">
              {chapter.title}
            </h2>
            {chapter.author && (
              <p className="chinese-body text-gray-600 text-lg">
                {chapter.author}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
