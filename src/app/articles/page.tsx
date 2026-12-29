import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import ArticleCard from "@/components/articles/ArticleCard";
import { getArticles } from "@/lib/articles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Field Notes & Articles | CloudTach",
  description:
    "Practical notes on product strategy, AI engineering, and shipping reliable software from the CloudTach studio.",
  alternates: {
    canonical: "https://www.cloudtach.com/articles",
  },
  openGraph: {
    title: "Field Notes & Articles | CloudTach",
    description:
      "Practical notes on product strategy, AI engineering, and shipping reliable software from the CloudTach studio.",
    url: "https://www.cloudtach.com/articles",
    siteName: "CloudTach",
    type: "website",
    images: ["/opengraph-image"],
  },
};

export default async function ArticlesArchivePage() {
  const articles = await getArticles(50);
  const countLabel = String(articles.length).padStart(2, "0");

  return (
    <div className="bg-white text-[#111b33]">
      <section className="relative overflow-hidden bg-[#080e20] px-6 pb-14 pt-[104px] text-[#f3f7fc] sm:px-10 lg:px-[clamp(24px,6.4vw,104px)] lg:pt-[132px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 -top-44 h-[520px] w-[520px] rounded-full border border-[#00c8e7]/15 shadow-[0_0_0_54px_rgba(22,140,244,0.03)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1240px]">
          <div className="flex items-center justify-between gap-4 border-b border-[#d0dff5]/15 pb-4 text-[9px] font-semibold tracking-[0.15em] text-[#8fa2bc]">
            <span>CLOUDTACH ARCHIVE</span>
            <span className="text-[#00c8e7]">
              {articles.length > 0 ? `01—${countLabel}` : "UPCOMING"}
            </span>
          </div>

          <div className="grid items-end gap-6 pt-10 lg:grid-cols-[1fr_0.68fr] lg:gap-[8%]">
            <div>
              <div className="mb-5 flex items-center gap-2.5 text-[9px] font-semibold tracking-[0.16em] text-[#59bddb]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#00c8e7] shadow-[0_0_12px_rgba(0,200,231,0.5)]"
                />
                <span>FIELD NOTES</span>
              </div>
              <h1 className="m-0 text-[clamp(42px,5.8vw,72px)] font-semibold leading-[0.97] tracking-[-0.075em] text-[#f5f8fd]">
                Ideas worth
                <br />
                <span className="text-[#168cf4]">building on.</span>
              </h1>
            </div>

            <div className="lg:justify-self-end lg:pb-1">
              <p className="m-0 max-w-[430px] leading-[1.8] text-[#aab8cc]">
                Practical notes on product strategy, AI engineering, and shipping software that holds up in the real world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="px-6 py-14 sm:px-10 lg:px-[clamp(24px,6.4vw,104px)] lg:py-20">
        <div className="mx-auto w-full max-w-[1240px]">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[#d5dee8] bg-[#f9fbfd] p-7 sm:flex-row sm:items-center">
              <div className="text-[15px] leading-[1.7] text-[#5d6d82]">
                New field notes are on the way. Have a product question in the meantime?
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium text-[#111b33] transition-colors hover:text-[#168cf4]"
              >
                <span>Talk through your idea</span>
                <IconArrowUpRight size={16} stroke={1.7} className="text-[#168cf4]" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
