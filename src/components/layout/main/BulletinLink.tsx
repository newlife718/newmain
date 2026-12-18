import { fetchPdfLinks } from "@/lib/fetchPdfLinks";

export default async function BulletinLink({
  className,
}: {
  className?: string;
}) {
  const pdfLinks = await fetchPdfLinks();
  const latestPdfUrl = pdfLinks.get("1");

  return (
    <a
      href={latestPdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <span className="chinese-body">堂訊</span>|Bulletin|Boletín
    </a>
  );
}
