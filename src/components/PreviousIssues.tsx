import Link from "next/link";

interface PreviousIssuesProps {
  issueNumbers: string[];
}

export default function PreviousIssues({ issueNumbers }: PreviousIssuesProps) {
  // Sort the issue numbers in descending order and get the latest 3 issues
  const latestIssues =
    issueNumbers.length > 1
      ? [...issueNumbers]
          .slice(1) // Skip the latest issue as it's shown in LatestIssue component
          .sort((a, b) => parseInt(b) - parseInt(a))
          .slice(0, 3)
      : [];

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="chinese-h1 text-center font-bold text-teal mb-6">
        新生命季刊
      </h2>
      <div className="flex flex-col gap-4 max-w-xl mx-auto">
        {latestIssues.map((number) => (
          <Link
            key={number}
            href={`/newlife/${number}`}
            className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-golden/20 hover:bg-golden/30 transition-colors"
          >
            <span className="">📖</span>
            <span className="chinese-body">新生命季刊 第 {number} 期</span>
          </Link>
        ))}
        <Link
          href="/newlife/archive"
          className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-teal/20 hover:bg-teal/30 transition-colors"
        >
          <span className="">📚</span>
          <span className="chinese-body">查看季刊目錄</span>
        </Link>
      </div>
    </section>
  );
}
