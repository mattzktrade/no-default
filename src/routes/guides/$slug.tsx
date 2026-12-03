import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CtaLink, Kicker } from "@/components/site";
import { SITE } from "@/lib/content";
import {
  getGuide,
  guidesFor,
  type GuideLink,
  type GuideMark,
  type GuideTable,
  type GuideText,
} from "@/lib/guides";
import { absoluteUrl, breadcrumbLd, faqLd, orgId, pageHead, personId } from "@/lib/seo";

export const Route = createFileRoute("/guides/$slug")({
  beforeLoad: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) throw notFound();
    return { guide };
  },
  head: ({ params }) => {
    const guide = getGuide(params.slug);
    if (!guide) return {};
    const path = `/guides/${guide.slug}`;
    const jsonLd: unknown[] = [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
        { name: `${guide.h1Lead} ${guide.h1Ital}`, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: `${guide.h1Lead} ${guide.h1Ital}`,
        description: guide.answer,
        datePublished: guide.datePublished,
        dateModified: guide.dateModified ?? guide.datePublished,
        author: { "@id": personId() },
        publisher: { "@id": orgId() },
        url: absoluteUrl(path),
        image: absoluteUrl(SITE.ogImage),
        mainEntityOfPage: absoluteUrl(path),
      },
    ];
    if (guide.faqs && guide.faqs.length > 0) jsonLd.push(faqLd(guide.faqs));
    return pageHead({
      title: guide.title,
      description: guide.description,
      path,
      type: "article",
      ogTitle: `${guide.h1Lead} ${guide.h1Ital}`,
      jsonLd,
    });
  },
  component: GuidePage,
});

const linkClass = "font-semibold underline underline-offset-4";

function GuideLinkMark({ link }: { link: GuideLink }) {
  if ("href" in link) {
    return (
      <a href={link.href} className={linkClass}>
        {link.label}
      </a>
    );
  }
  if ("slug" in link) {
    return (
      <Link to="/guides/$slug" params={{ slug: link.slug }} className={linkClass}>
        {link.label}
      </Link>
    );
  }
  if ("hash" in link && link.hash) {
    return (
      <Link to={link.to} hash={link.hash} className={linkClass}>
        {link.label}
      </Link>
    );
  }
  return (
    <Link to={link.to} className={linkClass}>
      {link.label}
    </Link>
  );
}

function isGuideLink(part: GuideMark): part is GuideLink {
  return typeof part !== "string";
}

function GuideRich({ text }: { text: GuideText }) {
  if (typeof text === "string") return text;
  return text.map((part, index) =>
    isGuideLink(part) ? <GuideLinkMark key={index} link={part} /> : <span key={index}>{part}</span>,
  );
}

function GuideParagraphs({ texts, className }: { texts: GuideText[]; className?: string }) {
  return texts.map((text, index) => (
    <p key={index} className={className ?? "mt-4 text-lg leading-relaxed text-muted-foreground"}>
      <GuideRich text={text} />
    </p>
  ));
}

function GuideTableBlock({ table }: { table: GuideTable }) {
  return (
    <>
      <div className="mt-6 space-y-6 md:hidden">
        {table.rows.map((row) => (
          <div key={row.label} className="border-b border-ink/20 pb-6">
            <p className="font-semibold">{row.label}</p>
            {table.columns.map((column, index) => {
              const cell = row.cells[index];
              if (cell === undefined) return null;
              return (
                <div key={column} className="mt-3">
                  <p className="text-sm font-semibold">{column}</p>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    <GuideRich text={cell} />
                  </p>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-6 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-base leading-relaxed">
          <thead>
            <tr className="border-b-2 border-ink">
              <th className="p-3" />
              {table.columns.map((column) => (
                <th key={column} scope="col" className="p-3 font-semibold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label} className="border-b border-ink/20 align-top">
                <th scope="row" className="p-3 text-left font-semibold">
                  {row.label}
                </th>
                {row.cells.map((cell, index) => (
                  <td key={index} className="p-3 text-muted-foreground">
                    <GuideRich text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function GuidePage() {
  const { guide } = Route.useRouteContext();
  const related = guidesFor(guide.funnel).filter((item) => item.slug !== guide.slug);
  const visibleDate = guide.dateModified ?? guide.datePublished;

  return (
    <main className="grain">
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-10 md:pb-28 md:pt-16">
        <Kicker>Guide</Kicker>
        <h1 className="mt-6 text-5xl leading-[0.95] md:text-7xl">
          {guide.h1Lead} <span className="ital text-signal">{guide.h1Ital}</span>
        </h1>
        <p className="mt-6 text-xl leading-relaxed">{guide.answer}</p>
        <p className="label mt-4 text-muted-foreground">
          {SITE.founder} · {visibleDate}
        </p>

        <div className="mt-12 space-y-12">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-3xl md:text-4xl">{section.heading}</h2>
              <GuideParagraphs texts={section.paragraphs} />
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-muted-foreground">
                  {section.bullets.map((bullet, index) => (
                    <li key={index}>
                      <GuideRich text={bullet} />
                    </li>
                  ))}
                </ul>
              )}
              {section.after && <GuideParagraphs texts={section.after} />}
              {section.table && <GuideTableBlock table={section.table} />}
              {section.competitorNote && (
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  <GuideRich text={section.competitorNote} />
                </p>
              )}
            </section>
          ))}
        </div>

        {guide.faqs && guide.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-3xl md:text-4xl">Frequently asked questions</h2>
            {guide.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="mt-8 text-2xl">{faq.q}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </section>
        )}

        <div className="mt-16 rounded-lg border border-ink bg-card p-6 md:p-8">
          <h2 className="text-3xl">Want this done for you?</h2>
          <p className="mt-3 text-muted-foreground">
            {guide.ctaDetail ? (
              <GuideRich text={guide.ctaDetail} />
            ) : (
              "A short chat. No pitch. Honest answer if it is not a fit."
            )}
          </p>
          {guide.ctaAfter?.map((text, index) => (
            <p key={index} className="mt-3 text-muted-foreground">
              <GuideRich text={text} />
            </p>
          ))}
          <div className="mt-6">
            <CtaLink to={guide.cta.to}>{guide.cta.label}</CtaLink>
          </div>
        </div>

        {related.length > 0 && (
          <nav aria-label="Related guides" className="mt-16">
            <p className="label text-muted-foreground">Related</p>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/guides/$slug"
                    params={{ slug: item.slug }}
                    className="font-semibold underline underline-offset-4"
                  >
                    {item.h1Lead} {item.h1Ital}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </article>
    </main>
  );
}
