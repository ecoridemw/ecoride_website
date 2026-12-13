import Link from "next/link";
import { Fragment } from "react";

import { ChevronDownIcon } from "@/icons";
import type {
  LegalBlock,
  LegalDocument,
  LegalInlineNode,
  LegalDocumentSlug,
} from "@/lib/legal-documents";
import { cn } from "@/utils/cn";

interface LegalDocumentProps {
  document: LegalDocument;
  slug: LegalDocumentSlug;
}

const legalPages = [
  { href: "/about/terms", label: "Terms", slug: "terms" },
  {
    href: "/about/privacy-policy",
    label: "Privacy Policy",
    slug: "privacy-policy",
  },
] as const;

const renderInlineNodes = (nodes: LegalInlineNode[]) =>
  nodes.map((node, index) => {
    if (node.type === "strong") {
      return (
        <strong
          className="font-semibold text-slate-950"
          key={`${node.type}-${index}`}
        >
          {node.value}
        </strong>
      );
    }

    if (node.type === "code") {
      return (
        <code
          className="rounded-full bg-slate-900/6 px-2 py-1 font-mono text-[0.92em] text-slate-900"
          key={`${node.type}-${index}`}
        >
          {node.value}
        </code>
      );
    }

    if (node.type === "link") {
      const className = cn(
        "underline decoration-slate-400 underline-offset-4 transition hover:text-slate-950 hover:decoration-slate-700",
        node.codeStyle &&
          "rounded-full bg-slate-900/6 px-2 py-1 font-mono text-[0.92em] no-underline",
      );

      if (node.href.startsWith("/")) {
        return (
          <Link
            className={className}
            href={node.href}
            key={`${node.type}-${index}`}
          >
            {node.value}
          </Link>
        );
      }

      return (
        <a
          className={className}
          href={node.href}
          key={`${node.type}-${index}`}
          rel="noreferrer"
          target="_blank"
        >
          {node.value}
        </a>
      );
    }

    return <Fragment key={`${node.type}-${index}`}>{node.value}</Fragment>;
  });

const renderBlock = (block: LegalBlock, index: number) => {
  if (block.type === "heading") {
    if (block.level === 2) {
      return (
        <h2
          className="section-anchor border-t border-slate-950/15 pt-10 text-2xl font-extrabold text-slate-950 first:border-0 first:pt-0 sm:text-4xl"
          id={block.id}
          key={block.id}
        >
          {renderInlineNodes(block.content)}
        </h2>
      );
    }

    return (
      <h3
        className="section-anchor pt-4 text-xl font-bold text-slate-950 sm:text-2xl"
        id={block.id}
        key={block.id}
      >
        {renderInlineNodes(block.content)}
      </h3>
    );
  }

  if (block.type === "list") {
    if (block.style === "bullet") {
      return (
        <ul className="space-y-3" key={`list-${index}`}>
          {block.items.map((item, itemIndex) => (
            <li
              className="flex gap-3 min-w-0 leading-7 text-slate-700 md:text-lg md:leading-8"
              key={`bullet-${itemIndex}`}
            >
              <span className="mt-3 size-2 shrink-0 rounded-full bg-[var(--signal)]" />
              <span className="min-w-0">{renderInlineNodes(item.content)}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <ol className="space-y-3" key={`list-${index}`}>
        {block.items.map((item, itemIndex) => (
          <li
            className="flex gap-3 min-w-0 leading-7 text-slate-700 md:text-lg md:leading-8"
            key={`ordered-${itemIndex}`}
          >
            <span className="w-9 shrink-0 font-semibold text-slate-500">
              {item.marker}
            </span>
            <span className="min-w-0">{renderInlineNodes(item.content)}</span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <p
      className={cn(
        "min-w-0 leading-7 text-slate-700 md:text-lg md:leading-8",
        block.isLabel &&
          "text-sm font-semibold uppercase tracking-[0.24em] text-slate-500",
        block.isEmphasis && "font-semibold text-slate-900",
      )}
      key={`paragraph-${index}`}
    >
      {renderInlineNodes(block.content)}
    </p>
  );
};

export const LegalDocumentView = ({ document, slug }: LegalDocumentProps) => {
  const privacy = slug === "privacy-policy";
  const outline = (
    <nav aria-label="Document sections" className="grid">
      {document.headings.map(({ id, level, text }) => (
        <a
          key={id}
          href={`#${id}`}
          className={cn(
            "flex min-h-11 items-center py-2 text-sm leading-6 underline-offset-4 hover:underline",
            level === 3
              ? "border-l border-slate-300 pl-4 text-slate-600"
              : "font-bold",
          )}
        >
          {text}
        </a>
      ))}
    </nav>
  );

  return (
    <div
      className={cn(
        "text-slate-950",
        privacy
          ? "[--signal:var(--bg-color-ride)]"
          : "[--signal:var(--bg-color-blue)]",
      )}
    >
      <div
        id="document"
        className={cn("section-anchor", privacy ? "bg-teal-50" : "bg-blue-50")}
      >
        <div className="story-width py-8 md:py-14">
          <nav aria-label="Legal documents" className="flex gap-7">
            {legalPages.map((page) => (
              <Link
                href={page.href}
                key={page.slug}
                aria-current={slug === page.slug ? "page" : undefined}
                className="inline-flex min-h-11 items-center border-b-4 border-transparent font-bold text-slate-600 hover:text-slate-950 aria-[current=page]:border-[var(--signal)] aria-[current=page]:text-slate-950"
              >
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-6 md:mt-10">
            <h1 className="story-heading text-balance">
              {renderInlineNodes(document.title)}
            </h1>
            <dl className="flex flex-wrap gap-6 md:gap-10">
              {document.meta.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-medium text-slate-600">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-bold tabular-nums">
                    {renderInlineNodes(item.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <div className="story-width grid items-start gap-8 pb-20 pt-5 lg:grid-cols-[1fr_2.4fr] lg:gap-16 lg:pt-14">
        <aside className="min-w-0 lg:sticky lg:top-28">
          <details className="group border-b border-slate-950/20 lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-bold">
              Contents
              <ChevronDownIcon className="size-5 group-open:rotate-180" />
            </summary>
            {outline}
          </details>
          <div className="hidden lg:block">
            <h2 className="mb-4 text-2xl font-extrabold">Contents</h2>
            <div className="max-h-[calc(100dvh-12rem)] overflow-y-auto pr-4">
              {outline}
            </div>
          </div>
        </aside>
        <div className="min-w-0 max-w-3xl">
          <article className="space-y-5 [overflow-wrap:anywhere]">
            {document.blocks.map((block, index) => renderBlock(block, index))}
          </article>
          <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-slate-950/20 pt-6 font-semibold underline underline-offset-4">
            <a href="#document" className="inline-flex min-h-11 items-center">
              Back to top
            </a>
            <Link
              href="/ecoride-user/delete-me"
              className="inline-flex min-h-11 items-center"
            >
              Account deletion help
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
