import { getIssueArticles } from "@/lib/issues";

export async function loadIssues() {
  // 定义所有期数
  const issueNumbers = [
    "302",
    "317",
    "318",
    "319",
    "320",
    "321",
    "322",
    "323",
    "324",
    "325",
    "326",
    "328",
    "329",
    "330",
    "331",
  ];

  const issues: Record<string, any[]> = {};

  // 加载每期的文章
  for (const issueNumber of issueNumbers) {
    const articles = await getIssueArticles(issueNumber);
    issues[issueNumber] = articles;
  }

  return issues;
}
