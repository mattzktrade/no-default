import { describe, expect, it } from "vitest";
import { foodTerms } from "@/lib/content";
import {
  getGuide,
  guideTextToString,
  type Guide,
  type GuideMark,
  type GuideSection,
  type GuideText,
} from "@/lib/guides";
import { faqLd } from "@/lib/seo";

const diy = getGuide("pub-website-vs-diy-builders");

function marksFrom(text: GuideText): GuideMark[] {
  return typeof text === "string" ? [text] : [...text];
}

function sectionTexts(section: GuideSection): GuideText[] {
  return [
    ...section.paragraphs,
    ...(section.bullets ?? []),
    ...(section.after ?? []),
    ...(section.table?.rows.flatMap((row) => [row.label, ...row.cells]) ?? []),
    ...(section.competitorNote ? [section.competitorNote] : []),
  ];
}

function walkGuideText(guide: Guide): GuideText[] {
  return [
    guide.answer,
    ...(guide.ctaDetail ? [guide.ctaDetail] : []),
    ...(guide.ctaAfter ?? []),
    ...guide.sections.flatMap(sectionTexts),
  ];
}

function withoutCompetitorNotes(guide: Guide): Guide {
  return {
    ...guide,
    sections: guide.sections.map((section) => {
      const { competitorNote: _removed, ...rest } = section;
      return rest;
    }),
  };
}

describe("pub-website-vs-diy-builders", () => {
  it("keeps the existing slug, £79 offer and chat CTA", () => {
    expect(diy).toBeDefined();
    expect(diy!.slug).toBe("pub-website-vs-diy-builders");
    expect(diy!.cta).toEqual({ to: "/chat", label: "Book a free chat" });
    expect(diy!.answer).toContain(`${foodTerms.price} a month`);
    expect(diy!.description).toContain(`${foodTerms.price} a month`);
  });

  it("uses the brand title convention within snippet limits", () => {
    expect(diy!.title).toBe("Pub website vs Wix or Squarespace | no default");
    expect(diy!.title.length).toBe(46);
    expect(diy!.title.length).toBeLessThanOrEqual(60);
    expect(diy!.description.length).toBeLessThanOrEqual(155);
    expect(diy!.description.length).toBe(153);
  });

  it("keeps FAQPage JSON-LD identical to the on-page FAQs", () => {
    expect(diy!.faqs?.length).toBeGreaterThan(0);
    const ld = faqLd(diy!.faqs ?? []);
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity.map((item) => item.name)).toEqual(diy!.faqs?.map((faq) => faq.q));
    expect(ld.mainEntity.map((item) => item.acceptedAnswer.text)).toEqual(
      diy!.faqs?.map((faq) => faq.a),
    );
  });

  it("does not repeat the unsourced agency quote range", () => {
    const blob = JSON.stringify(diy);
    expect(blob).not.toMatch(/£2,000 to £5,000/);
    expect(blob).not.toMatch(/agencies often quote/);
  });

  it("isolates unconfirmed competitor names in competitorNote", () => {
    const names = ["Town Member", "My Place", "Brambla"];
    const rest = JSON.stringify(withoutCompetitorNotes(diy!));
    for (const name of names) {
      expect(rest).not.toContain(name);
    }
  });

  it("only links pub readers to pages that exist, never B2B /contact", () => {
    const slugs = new Set([
      "pub-website-cost-uk",
      "what-a-pub-website-needs",
      "pub-website-vs-diy-builders",
    ]);
    const internals = new Set(["/chat", "/terms", "/pubs-restaurants"]);
    for (const text of walkGuideText(diy!)) {
      for (const mark of marksFrom(text)) {
        if (typeof mark === "string") {
          expect(mark).not.toContain("/contact");
          continue;
        }
        if ("slug" in mark) expect(slugs.has(mark.slug)).toBe(true);
        if ("to" in mark) expect(internals.has(mark.to)).toBe(true);
        if ("href" in mark)
          expect(mark.href.startsWith("http") || mark.href.startsWith("mailto:")).toBe(true);
      }
    }
    expect(guideTextToString(diy!.ctaDetail ?? "")).toContain("book a free chat");
  });
});
