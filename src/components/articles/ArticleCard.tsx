import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight } from "@tabler/icons-react";
import { canOptimizeImage, formatArticleDate, type Article } from "@/lib/articles";
import ShareButton from "./ShareButton";

export default function ArticleCard({
  article,
  index,
}: {
  article: Article;
  index: number;
}) {
  const num = String(index + 1).padStart(2, "0");
  const dateLabel = formatArticleDate(article.published_at);
  const articleSlug = article.slug || String(article.id);
  const articleHref = `/articles/${articleSlug}`;

  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-[8px] border border-[#d5dee8] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#168cf4]/60 hover:shadow-[0_18px_42px_rgba(17,27,51,0.08)]">
      <Link
        href={articleHref}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0b1428]"
      >
        {article.image ? (
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
            unoptimized={!canOptimizeImage(article.image)}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl font-semibold tracking-tighter text-white/20">
            C<span className="text-[#00c8e7]">.</span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080e20]/55 via-transparent to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-[3px] border border-white/20 bg-[#080e20]/75 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#55d8eb] backdrop-blur-sm">
          {num}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2.5 flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-[#607187]">
          <span>{article.author}</span>
          {dateLabel && (
            <>
              <span className="text-[#168cf4]" aria-hidden="true">·</span>
              <span>{dateLabel}</span>
            </>
          )}
        </div>

        <Link href={articleHref} className="block">
          <h3 className="text-[19px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#111b33] transition-colors group-hover:text-[#167dda]">
            {article.title}
          </h3>
        </Link>

        <div className="mb-5 mt-2.5 line-clamp-2 text-[14px] leading-[1.65] text-[#5d6d82]">
          {article.excerpt}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e5ecf4] pt-4">
          <Link
            href={articleHref}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111b33] transition-colors group-hover:text-[#168cf4]"
          >
            <span>Read note</span>
            <IconArrowUpRight
              size={16}
              stroke={1.7}
              className="text-[#168cf4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          <ShareButton slug={articleSlug} title={article.title} variant="light" />
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-[#168cf4] transition-all duration-300 group-hover:w-16"
      />
    </article>
  );
}
