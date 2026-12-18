import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ST. JOHN VIANNEY Roman Catholic Church | Flushing NYC",
  description:
    "St. John Vianney is a vibrant Roman Catholic Church reaching out to our diverse community so that all will come to know the message of Jesus Christ. Our commitment to our Sacramental and spiritual traditions enables us to grow stronger in our relationship with God. We welcome all to our family of Faith to share their individual talents.",
  keywords:
    "ST. JOHN VIANNEY Roman Catholic Church, Flushing NYC, 聖耀漢維雅內堂, 法拉盛纽约",
};

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
