import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "法拉盛聖耀漢維雅內堂|纽约",
  description:
    "我們是一個充滿活力的天主教堂，努力向社區提供不同的服務，以便將來有更多的人認識耶穌基督的福音。聖事和傳統靈修的熱忱是增強我們與天主關係的主要途徑。歡迎所有的人加入我們信仰的團體並分享你們各自的天賦。",
  keywords:
    "ST. JOHN VIANNEY Roman Catholic Church, Flushing NYC, 聖耀漢維雅內堂, 法拉盛纽约",
};

export default function ChineseLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
