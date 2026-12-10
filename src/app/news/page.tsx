import Link from "next/link";
import { Calendar, Tag, Eye, ExternalLink } from "lucide-react";
import articlesData from "../../../public/data/articles.json";

interface Article {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: string;
  excerpt: string;
  contentSummary: string;
  cover: string;
  tags: string[];
  source: string;
  sourceUrl: string;
  readNum: number;
  verified: boolean;
}

const articles = (articlesData.articles || []) as Article[];

export const metadata = {
  title: "光伏储能行业深度资讯",
  description:
    "公众号「光伏储能AI引擎」已发表高阅读量深度文章，按真实阅读量排序。覆盖储能安全、电网韧性、产业链价格、充电基建等主题，附原文出处。",
};

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">
            光伏储能行业深度资讯
          </h1>
          <p className="text-gray-500 mt-1">
            来自公众号「光伏储能AI引擎」已发表文章，按真实阅读量排序 · 共 {articles.length} 篇
          </p>
          <p className="text-gray-400 text-xs mt-1">
            数据核验：{articlesData.verification} · 摘要为原文实读，点击标题跳转公众号原文
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid gap-6">
          {articles.map((article, index) => (
            <article
              key={article.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <span className="px-3 py-1 bg-cyan-100 text-cyan-700 text-xs font-medium rounded-full">
                    #{index + 1} {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-sm">
                    <Eye className="w-4 h-4" />
                    阅读 {article.readNum.toLocaleString()}
                  </span>
                </div>

                <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-cyan-600">
                  <Link href={`/news/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="text-gray-600 mb-4">{article.excerpt}</p>

                <div className="flex items-center gap-2 flex-wrap">
                  <Tag className="w-4 h-4 text-gray-400" />
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                  <Link
                    href={`/news/${article.slug}`}
                    className="text-cyan-600 hover:underline text-sm"
                  >
                    阅读摘要 →
                  </Link>
                  <a
                    href={article.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gray-500 hover:text-cyan-600 text-sm"
                  >
                    <ExternalLink className="w-3 h-3" />
                    公众号原文
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            本页仅收录已发表且阅读量靠前的文章，来源公众号「光伏储能AI引擎」
          </p>
        </div>
      </main>
    </div>
  );
}
