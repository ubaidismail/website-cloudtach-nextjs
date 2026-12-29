import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconArrowUpRight } from "@tabler/icons-react";
import ShareButton from "@/components/articles/ShareButton";
import {
  canOptimizeImage,
  estimateReadMinutes,
  formatArticleDate,
  getArticle,
  sanitizeArticleHtml,
} from "@/lib/articles";

const SITE_URL = "https://www.cloudtach.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return {
      title: "Article Not Found | CloudTach",
      robots: { index: false, follow: false },
    };
  }

  const canonicalSlug = article.slug || String(article.id);
  const canonicalUrl = `${SITE_URL}/articles/${canonicalSlug}`;
  const description =
    article.excerpt?.trim() ||
    `Read ${article.title} on CloudTach Field Notes.`;

  return {
    title: `${article.title} | CloudTach`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: article.title,
      description,
      url: canonicalUrl,
      siteName: "CloudTach",
      type: "article",
      publishedTime: article.published_at || undefined,
      authors: article.author ? [article.author] : undefined,
      images: article.image
        ? [{ url: article.image, alt: article.title }]
        : ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: article.image ? [article.image] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) notFound();

  const dateLabel = formatArticleDate(article.published_at);
  const readMinutes = estimateReadMinutes(article.content);
  const shareSlug = article.slug || String(article.id);
  const canonicalUrl = `${SITE_URL}/articles/${shareSlug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt || article.title,
        image: article.image ? [article.image] : undefined,
        datePublished: article.published_at || undefined,
        author: {
          "@type": "Person",
          name: article.author || "CloudTach",
        },
        publisher: {
          "@type": "Organization",
          name: "CloudTach",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/images/cloudtach.png`,
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Field Notes",
            item: `${SITE_URL}/articles`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-white text-[#111b33]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative overflow-hidden bg-[#080e20] px-6 pb-12 pt-[104px] text-[#f3f7fc] sm:px-10 lg:px-[clamp(24px,6.4vw,104px)] lg:pt-[132px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 -top-44 h-[520px] w-[520px] rounded-full border border-[#00c8e7]/15 shadow-[0_0_0_54px_rgba(22,140,244,0.03)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[920px]">
          <div className="flex items-center justify-between gap-4 border-b border-[#d0dff5]/15 pb-4 text-[11px] font-medium tracking-[0.06em] text-[#8fa2bc]">
            <Link
              href="/articles"
              className="inline-flex items-center gap-1.5 text-[#dbe7f6] transition-colors hover:text-[#00c8e7]"
            >
              <IconArrowLeft size={15} stroke={1.7} aria-hidden="true" />
              <span>Back to field notes</span>
            </Link>
            <span className="text-[9px] font-semibold tracking-[0.15em]">
              NOTE <span className="px-1 text-[#00c8e7]">/</span> #{String(article.id).padStart(2, "0")}
            </span>
          </div>

          <div className="py-10 sm:py-12">
            <div className="mb-5 flex items-center gap-2.5 text-[9px] font-semibold tracking-[0.16em] text-[#59bddb]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#00c8e7] shadow-[0_0_12px_rgba(0,200,231,0.5)]"
              />
              <span>CLOUDTACH FIELD NOTE</span>
            </div>

            <h1 className="m-0 text-[clamp(34px,5.2vw,58px)] font-semibold leading-[1.03] tracking-[-0.055em] text-[#f5f8fd]">
              {article.title}
            </h1>

            {article.excerpt && (
              <p className="mt-5 max-w-[660px] leading-[1.75] text-[#aab8cc]">
                {article.excerpt}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#d0dff5]/15 pt-4 text-[12px] text-[#9fb0c7]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-medium text-[#eef4fc]">{article.author}</span>
              {dateLabel && (
                <>
                  <span className="text-[#00c8e7]" aria-hidden="true">·</span>
                  <span>{dateLabel}</span>
                </>
              )}
              <span className="text-[#00c8e7]" aria-hidden="true">·</span>
              <span>{readMinutes} min read</span>
            </div>
            <ShareButton slug={shareSlug} title={article.title} variant="dark" />
          </div>
        </div>
      </section>

      <main className="px-6 py-12 sm:px-10 lg:px-[clamp(24px,6.4vw,104px)] lg:py-16">
        <div className="mx-auto w-full max-w-[920px]">
          {article.image && (
            <figure className="mb-10 overflow-hidden rounded-[8px] border border-[#d5dee8] bg-[#f3f6fa]">
              <Image
                src={article.image}
                alt={article.title}
                width={1840}
                height={960}
                sizes="(min-width: 1000px) 920px, 100vw"
                priority
                unoptimized={!canOptimizeImage(article.image)}
                className="max-h-[480px] w-full object-cover"
              />
            </figure>
          )}

          <div
            className="mx-auto max-w-[720px] space-y-5 text-[16px] leading-[1.85] text-[#324156] [&_a]:font-medium [&_a]:text-[#168cf4] [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-[#168cf4] [&_blockquote]:pl-5 [&_blockquote]:italic [&_blockquote]:text-[#111b33] [&_code]:rounded [&_code]:bg-[#f3f6fa] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[14px] [&_h2]:pt-6 [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:leading-[1.2] [&_h2]:tracking-[-0.04em] [&_h2]:text-[#111b33] [&_h3]:pt-4 [&_h3]:text-[21px] [&_h3]:font-semibold [&_h3]:tracking-[-0.03em] [&_h3]:text-[#111b33] [&_img]:my-6 [&_img]:rounded-[6px] [&_img]:border [&_img]:border-[#d5dee8] [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
            dangerouslySetInnerHTML={{
              __html: sanitizeArticleHtml(article.content ?? ""),
            }}
          />

          <div className="mx-auto mt-14 flex max-w-[720px] flex-col items-start justify-between gap-4 border-t border-[#d5dee8] pt-8 sm:flex-row sm:items-center">
            <div>
              <div className="mb-1 text-[9px] font-semibold tracking-[0.15em] text-[#168cf4]">
                FROM IDEA TO MARKET
              </div>
              <div className="text-[16px] font-medium tracking-[-0.02em] text-[#111b33]">
                Have a product or AI system to build?
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[#168cf4] px-4 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#0878e1]"
            >
              <span>Talk through your idea</span>
              <IconArrowUpRight size={16} stroke={1.7} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
