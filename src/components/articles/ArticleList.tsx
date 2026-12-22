import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { getArticles } from "@/lib/articles";
import ArticleSlider from "./ArticleSlider";

export default async function ArticleList({ limit = 9 }: { limit?: number }) {
  const articles = await getArticles(limit);
  const countLabel = String(articles.length).padStart(2, "0");

  return (
    <section
      id="articles"
      aria-labelledby="articles-title"
      className="bg-white px-6 py-[72px] text-[#111b33] sm:px-10 lg:px-[clamp(24px,6.4vw,104px)] lg:py-[clamp(76px,8vw,116px)]"
    >
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1fr_0.68fr] lg:gap-[8%]">
          <div>
            <div className="mb-5 flex items-center gap-2.5 text-[9px] font-semibold tracking-[0.16em] text-[#52718f]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#00aeca] shadow-[0_0_12px_rgba(0,174,202,0.35)]"
              />
              <span>FIELD NOTES</span>
            </div>
            <h2
              id="articles-title"
              className="m-0 text-[clamp(40px,5.4vw,66px)] font-semibold leading-[0.98] tracking-[-0.075em] text-[#111b33]"
            >
              Ideas worth
              <br />
              <span className="text-[#167dda]">building on.</span>
            </h2>
          </div>

          <div className="lg:justify-self-end lg:pb-1">
            <p className="m-0 max-w-[430px] leading-[1.8] text-[#5d6d82]">
              Practical notes on product strategy, AI engineering, and shipping software that holds up in the real world.
            </p>
          </div>
        </div>

        <div className="mb-8 flex items-center justify-between border-y border-[#d5dee8] py-3 text-[9px] font-semibold tracking-[0.15em] text-[#7c8c9f]">
          <span>Studio In Action</span>
          <div className="flex items-center gap-4">
            <span className="text-[#168cf4]">
              {articles.length > 0 ? `01—${countLabel}` : "UPCOMING"}
            </span>
            {articles.length > 0 && (
              <Link
                href="/articles"
                className="inline-flex items-center gap-1 text-[#111b33] transition-colors hover:text-[#168cf4]"
              >
                <span>ALL NOTES</span>
                <IconArrowUpRight size={12} stroke={1.8} className="text-[#168cf4]" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {articles.length > 0 ? (
          <ArticleSlider articles={articles} />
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
    </section>
  );
}
