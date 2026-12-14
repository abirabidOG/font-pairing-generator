import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Compass, Layers, Package, Sliders, Type } from "lucide-react";

interface CrossLinkItem {
  id: string;
  href: string;
  title: string;
  cta: string;
  icon: "scale" | "clamp" | "logo";
  isLive: boolean;
}

const CROSS_LINKS: CrossLinkItem[] = [
  {
    id: "type-scale",
    href: "/type-scale",
    title: "Fonts chosen? Size them with Type Scale Generator",
    cta: "Open Type Scale Generator",
    icon: "scale",
    isLive: true,
  },
  {
    id: "clamp-generator",
    href: "/clamp-generator",
    title: "Make the sizes fluid with CSS Clamp Generator",
    cta: "Open CSS Clamp Generator",
    icon: "clamp",
    isLive: true,
  },
  {
    id: "logo-kit",
    href: "/logo-kit",
    title: "Need the right logo files too? Try Logo File Kit",
    cta: "Open Logo File Kit",
    icon: "logo",
    isLive: true,
  },
];

export default function SeoSection() {
  const visibleLinks = CROSS_LINKS.filter((item) => item.isLive);

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
      {/* SECTION 1: H2 Two fonts, one voice for your brand */}
      <div className="rounded-2xl bg-[#F4F2EC] border border-[#E5E1D6] p-6 sm:p-10 space-y-6">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#176E64] border border-[#E5E1D6]">
            <span>Curated Google Font Combinations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0B0D]">
            Two fonts, one voice for your brand
          </h2>
          <p className="text-sm sm:text-base text-[#4F4E55] leading-relaxed">
            Choosing fonts by rolling random combinations pairs clashing weights, awkward x-heights,
            and mismatched personalities. Every combination here is hand-selected by a brand
            designer across Modern, Classic, Playful, and Elegant moods—and previewed directly on
            real interface copy before you export a single CSS line.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-[#E5E1D6] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#176E64]">
              24 Curated Pairs
            </p>
            <p className="text-sm font-bold text-[#0B0B0D]">Zero random mismatches</p>
            <p className="text-xs text-[#4F4E55] leading-relaxed">
              Six proven pairings per mood across Modern, Classic, Playful, and Elegant brand voices.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E5E1D6] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#176E64]">
              Honest Weights
            </p>
            <p className="text-sm font-bold text-[#0B0B0D]">Preview matches CSS</p>
            <p className="text-xs text-[#4F4E55] leading-relaxed">
              Every Google Fonts @import line fetches the exact numeric heading and body weights
              rendered above.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#E5E1D6] p-5 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#176E64]">
              Ready in Seconds
            </p>
            <p className="text-sm font-bold text-[#0B0B0D]">HTML CSS or brand brief</p>
            <p className="text-xs text-[#4F4E55] leading-relaxed">
              Copy @import + font-family rules straight to stylesheets, or copy clean names for Figma
              and Canva.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: H2 How to choose a pairing that fits */}
      <div className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0B0D]">
            How to choose a pairing that fits
          </h2>
          <p className="text-sm sm:text-base text-[#4F4E55] leading-relaxed">
            Three quiet typography principles behind nearly every crisp website and pitch deck.
          </p>
        </div>

        {/* 3 Short Points Required by Prompt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#176E64]">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0B0B0D]">Contrast in shape</h3>
            <p className="text-xs sm:text-sm text-[#4F4E55] leading-relaxed">
              Pair an expressive serif or wide geometric display font with an understated neutral
              sans body. Two nearly identical sans fonts look like a mistake rather than a system.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#176E64]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0B0B0D]">Agreement in mood</h3>
            <p className="text-xs sm:text-sm text-[#4F4E55] leading-relaxed">
              Both typefaces should sit comfortably in the same world—a warm heritage serif shines
              alongside open humanist prose, not rigid sci-fi monoliths.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 space-y-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF7F5] text-[#176E64]">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#0B0B0D]">Body font readability first</h3>
            <p className="text-xs sm:text-sm text-[#4F4E55] leading-relaxed">
              Paragraph copy occupies 90% of a founder site. Test your smallest labels and paragraph
              sentences thoroughly before falling in love with a quirky headline font.
            </p>
          </div>
        </div>
      </div>

      {/* CROSS-LINKS */}
      {visibleLinks.length > 0 && (
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4F4E55] text-center">
            More Free Client-Side Tools
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleLinks.map((link) => (
              <Link
                key={link.id}
                to={link.href}
                className="group rounded-2xl border border-[#E5E1D6] bg-[#F4F2EC] hover:bg-[#EBF7F5] hover:border-[#176E64]/40 p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176E64]"
              >
                <div className="space-y-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#176E64] border border-[#E5E1D6]">
                    {link.icon === "scale" ? (
                      <Type className="h-4 w-4" aria-hidden="true" />
                    ) : link.icon === "clamp" ? (
                      <Sliders className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Package className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#0B0B0D] group-hover:text-[#176E64] transition-colors">
                    {link.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#176E64]">
                  <span>{link.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
