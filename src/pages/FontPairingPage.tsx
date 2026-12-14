import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import FontPairingTool from "../tools/fontpairing/FontPairingTool";
import SeoSection from "../tools/fontpairing/SeoSection";
import FaqSection from "../tools/fontpairing/FaqSection";
import { BrandIdentityCtaCard } from "../components/BrandIdentityCtaCard";
import { FAQS } from "../tools/fontpairing/faqs";
import { usePageMeta } from "../hooks/usePageMeta";
import { useIsToolsSubdomain } from "../hooks/useIsToolsSubdomain";

export const FontPairingPage: React.FC = () => {
  const { toolsUrl } = useIsToolsSubdomain();

  usePageMeta({
    title: "Font Pairing Generator - Google Font Pairs Free",
    description:
      "Find Google Font pairings free online. Preview headline and body fonts together, copy the import CSS. No sign-up.",
    canonical: "https://tools.abidmahmud.cv/font-pairing-generator",
  });

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const jsonLdApp = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Font Pairing Generator - Google Font Pairs Free",
    url: "https://tools.abidmahmud.cv/font-pairing-generator",
    applicationCategory: "DesignApplication",
    operatingSystem: "All (Browser-based)",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Heading and body fonts that sound like one brand. Free, no sign-up.",
    browserRequirements: "Requires modern web browser with CSS webfont support.",
    author: {
      "@type": "Person",
      name: "Abid Mahmud",
      url: "https://www.abidmahmud.cv",
      jobTitle: "Brand Identity Designer",
    },
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-screen bg-white text-ink pt-24 pb-20 selection:bg-[#EBF7F5] selection:text-[#176E64] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdApp) }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          {toolsUrl("/").startsWith("http") ? (
            <a
              href={toolsUrl("/")}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-[#176E64] hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Free Tools</span>
            </a>
          ) : (
            <Link
              to={toolsUrl("/")}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-2 font-mono text-xs font-semibold text-ink transition-colors hover:border-[#176E64] hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Free Tools</span>
            </Link>
          )}

          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-smoke">
            <span className="h-2 w-2 rounded-full bg-[#176E64]" />
            100% Client-Side Ready
          </span>
        </div>

        <div className="pt-4 pb-8 sm:pb-12 text-center max-w-4xl mx-auto space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink leading-[1.05]">
            Free Font Pairing Generator
          </h1>

          <p className="text-base sm:text-lg text-smoke max-w-2xl mx-auto font-normal leading-relaxed">
            Heading and body fonts that sound like one brand. Free, no sign-up.
          </p>
        </div>

        <FontPairingTool />

        <div className="mt-16">
          <SeoSection />
        </div>

        <div className="mt-12">
          <FaqSection />
        </div>

        <div className="mt-16 space-y-4">
          <BrandIdentityCtaCard />
          <p className="text-center text-xs text-[#4F4E55]">
            Font Pairing Generator - Free tools by Abid Mahmud, Brand Identity Designer -{" "}
            <a
              href="https://www.abidmahmud.cv"
              className="text-[#176E64] font-semibold underline underline-offset-4 hover:text-[#115E59]"
            >
              abidmahmud.cv
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
