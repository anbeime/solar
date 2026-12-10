import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Tag, Eye, ExternalLink } from "lucide-react";
import articlesData from "../../../../public/data/articles.json";

const SITE_URL = "https://solar.miyucaicai.cn";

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

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "文章未找到" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `${SITE_URL}/news/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${SITE_URL}/news/${article.slug}`,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    articleBody: article.contentSummary,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "zh-CN",
    isAccessibleForFree: true,
    author: {
      "@type": "Organization",
      name: "光伏储能AI引擎",
      url: article.sourceUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "TOPGO SOLAR 光伏储能数据平台",
      url: SITE_URL,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/news/${article.slug}` },
    keywords: article.tags.join(", "),
    url: `${SITE_URL}/news/${article.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `${article.title} 讲的是什么？`,
        acceptedAnswer: {
          "@type": "Answer",
          text: article.contentSummary,
        },
      },
      {
        "@type": "Question",
        name: "这篇文章的原始出处和作者是谁？",
        acceptedAnswer: {
          "@type": "Answer",
          text: `本文原载于公众号「光伏储能AI引擎」，发表于 ${article.date}，后台真实阅读量 ${article.readNum} 次。本页为原文自包含摘要，完整原文请访问公众号链接。`,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/news" className="flex items-center gap-2 text-gray-600 hover:text-cyan-600">
            <ArrowLeft className="w-4 h-4" />
            返回资讯列表
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{article.title}</h1>

            <div className="flex items-center gap-4 text-gray-500 text-sm mb-6 pb-6 border-b flex-wrap">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="px-2 py-0.5 bg-cyan-100 text-cyan-700 rounded text-xs">
                {article.category}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                真实阅读 {article.readNum.toLocaleString()}
              </span>
            </div>

            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-5 mb-6 border-l-4 border-cyan-500">
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {article.contentSummary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t">
              <Tag className="w-4 h-4 text-gray-400 mt-1" />
              {article.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-sm rounded">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-6 p-5 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-3">
                本页为原文自包含摘要，完整版发表于公众号「光伏储能AI引擎」，发表于 {article.date}。
                摘要取自原文实读，非二次创作；引用请标注出处。
              </p>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700"
              >
                <ExternalLink className="w-4 h-4" />
                阅读公众号原文
              </a>
            </div>
          </div>
        </article>

        <div className="mt-6 text-center">
          <Link href="/news" className="text-cyan-600 hover:underline">
            ← 查看更多深度资讯
          </Link>
        </div>
      </main>
    </div>
  );
}
