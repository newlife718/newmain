import Link from "next/link";
import Image from "next/image";

interface LatestIssueProps {
  latestIssue: string;
}

export default function LatestIssue({ latestIssue }: LatestIssueProps) {
  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="chinese-h1 text-center font-bold text-teal mb-6">
        最新一期
      </h2>
      <Link
        href={`/newlife/${latestIssue}`}
        className="block relative w-full max-w-md mx-auto aspect-[1/1] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 hover:opacity-90"
      >
        <Image
          src={`/newlife/${latestIssue}/hero.jpg`}
          alt={`New Life ${latestIssue} Cover`}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-black/10 flex flex-col items-center">
          <h3 className="chinese-h1 font-bold mt-2 text-white">
            第{latestIssue}期
          </h3>
          <p className="chinese-body mt-2 text-white">點擊閱讀</p>
        </div>
      </Link>
    </section>
  );
}
