import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  History,
  ShieldCheck,
  Shuffle,
  Type,
} from "lucide-react";
import {
  FONT_PAIRINGS,
  INITIAL_PAIRING,
  MOOD_FILTERS,
  type FontPairing,
  type MoodFilter,
} from "./pairings";
import {
  buildAllGridFontsHref,
  buildCopyFontNamesText,
  buildCopyImportAndCss,
  buildFallbackStack,
  buildGoogleFontsHref,
  formatWeightSummary,
} from "./fontUtils";
import { trackCopyFontPairing, trackPairingShuffled } from "./analytics";

type CopyKey = "css" | "names" | null;

export default function FontPairingTool() {
  const [moodFilter, setMoodFilter] = useState<MoodFilter>("All");
  const [currentId, setCurrentId] = useState<string>(INITIAL_PAIRING.id);
  const [historyIds, setHistoryIds] = useState<string[]>([INITIAL_PAIRING.id]);
  const [copiedKey, setCopiedKey] = useState<CopyKey>(null);

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const filteredPairings = useMemo(() => {
    if (moodFilter === "All") return FONT_PAIRINGS;
    return FONT_PAIRINGS.filter((p) => p.mood === moodFilter);
  }, [moodFilter]);

  const currentPairing = useMemo(
    () =>
      FONT_PAIRINGS.find((p) => p.id === currentId) ??
      filteredPairings[0] ??
      INITIAL_PAIRING,
    [currentId, filteredPairings]
  );

  // Inject active pairing stylesheet immediately on mount/change, plus batched catalog fonts
  useEffect(() => {
    const activeHref = buildGoogleFontsHref(currentPairing);
    let activeLink = document.querySelector<HTMLLinkElement>(
      'link[data-font-pairing="active"]'
    );
    if (!activeLink) {
      activeLink = document.createElement("link");
      activeLink.rel = "stylesheet";
      activeLink.setAttribute("data-font-pairing", "active");
      document.head.appendChild(activeLink);
    }
    if (activeLink.href !== activeHref) {
      activeLink.href = activeHref;
    }
  }, [currentPairing]);

  useEffect(() => {
    const catalogHref = buildAllGridFontsHref(FONT_PAIRINGS);
    let catalogLink = document.querySelector<HTMLLinkElement>(
      'link[data-font-pairing="catalog"]'
    );
    if (!catalogLink) {
      catalogLink = document.createElement("link");
      catalogLink.rel = "stylesheet";
      catalogLink.setAttribute("data-font-pairing", "catalog");
      catalogLink.href = catalogHref;
      document.head.appendChild(catalogLink);
    }
  }, []);

  const selectPairing = useCallback(
    (
      next: FontPairing,
      source: "shuffle" | "grid" | "history" | "filter",
      filterUsed: MoodFilter = moodFilter
    ) => {
      setCurrentId(next.id);
      setHistoryIds((prev) => {
        const deduped = prev.filter((id) => id !== next.id);
        return [next.id, ...deduped].slice(0, 6);
      });
      trackPairingShuffled({
        pairingName: next.name,
        moodFilter: filterUsed,
        source,
      });
    },
    [moodFilter]
  );

  const handleShuffle = useCallback(() => {
    const pool = filteredPairings.filter((p) => p.id !== currentPairing.id);
    const sourcePool = pool.length > 0 ? pool : filteredPairings;
    const picked = sourcePool[Math.floor(Math.random() * sourcePool.length)];
    if (picked) {
      selectPairing(picked, "shuffle");
    }
  }, [currentPairing.id, filteredPairings, selectPairing]);

  // Global Spacebar shuffle when user is not focused on interactive form/button controls
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase() ?? "";
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        tag === "BUTTON" ||
        tag === "A" ||
        target?.isContentEditable
      ) {
        return;
      }
      event.preventDefault();
      handleShuffle();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleShuffle]);

  const handleFilterChange = (nextFilter: MoodFilter) => {
    setMoodFilter(nextFilter);
    const nextPool =
      nextFilter === "All"
        ? FONT_PAIRINGS
        : FONT_PAIRINGS.filter((p) => p.mood === nextFilter);
    if (!nextPool.some((p) => p.id === currentPairing.id) && nextPool[0]) {
      selectPairing(nextPool[0], "filter", nextFilter);
    }
  };

  const setTemporaryCopied = (key: CopyKey) => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setCopiedKey(key);
    copyTimerRef.current = setTimeout(() => setCopiedKey(null), 1800);
  };

  const writeClipboard = async (text: string, key: CopyKey) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setTemporaryCopied(key);
  };

  const importAndCssCode = useMemo(
    () => buildCopyImportAndCss(currentPairing),
    [currentPairing]
  );
  const fontNamesPlain = useMemo(
    () => buildCopyFontNamesText(currentPairing),
    [currentPairing]
  );
  const weightSummary = useMemo(
    () => formatWeightSummary(currentPairing),
    [currentPairing]
  );

  const headingStack = buildFallbackStack(
    currentPairing.headingFamily,
    currentPairing.headingFallback
  );
  const bodyStack = buildFallbackStack(
    currentPairing.bodyFamily,
    currentPairing.bodyFallback
  );
  const ctaWeight =
    currentPairing.bodyWeights[currentPairing.bodyWeights.length - 1] ??
    currentPairing.bodyPrimaryWeight;

  const historyPairings = useMemo(
    () =>
      historyIds
        .map((id) => FONT_PAIRINGS.find((p) => p.id === id))
        .filter((p): p is FontPairing => Boolean(p)),
    [historyIds]
  );

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      {/* Controls Bar: Mood Filter + Prominent Shuffle Button */}
      <div className="rounded-2xl border border-[#E5E1D6] bg-[#F4F2EC] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4F4E55]">
            Filter by brand mood ({filteredPairings.length}{" "}
            {filteredPairings.length === 1 ? "pairing" : "pairings"})
          </p>
          <div
            role="group"
            aria-label="Filter font pairings by mood"
            className="flex flex-wrap items-center gap-2"
          >
            {MOOD_FILTERS.map((mood) => {
              const active = moodFilter === mood;
              const count =
                mood === "All"
                  ? FONT_PAIRINGS.length
                  : FONT_PAIRINGS.filter((p) => p.mood === mood).length;
              return (
                <button
                  key={mood}
                  type="button"
                  data-testid={`mood-${mood.toLowerCase()}`}
                  aria-pressed={active}
                  onClick={() => handleFilterChange(mood)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176E64] ${
                    active
                      ? "border-[#176E64] bg-[#176E64] text-white shadow-xs"
                      : "border-[#E5E1D6] bg-white text-[#0B0B0D] hover:border-[#176E64]"
                  }`}
                >
                  <span>{mood}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      active ? "text-white/85" : "text-[#4F4E55]"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          data-testid="shuffle-pairing-btn"
          onClick={handleShuffle}
          className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0B0B0D] hover:bg-[#232329] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176E64] shrink-0"
        >
          <Shuffle className="h-4 w-4 text-[#5CE1CF]" aria-hidden="true" />
          <span>Shuffle Pairing</span>
          <span className="hidden sm:inline-block rounded-md bg-white/12 px-2 py-0.5 font-mono text-[10px] text-white/80">
            Space
          </span>
        </button>
      </div>

      {/* Big Live Brand Specimen Preview */}
      <div className="rounded-2xl border border-[#E5E1D6] bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E1D6] pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#EBF7F5] px-2.5 py-0.5 text-[11px] font-bold text-[#176E64]">
                {currentPairing.mood}
              </span>
              <p
                data-testid="active-pairing-name"
                className="text-base sm:text-lg font-extrabold text-[#0B0B0D]"
              >
                {currentPairing.name}
              </p>
            </div>
            <p className="text-xs sm:text-sm text-[#4F4E55]">
              {currentPairing.note}
            </p>
          </div>

          <p
            data-testid="active-weights-summary"
            className="rounded-xl border border-[#E5E1D6] bg-[#F4F2EC] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0B0B0D]"
          >
            {weightSummary}
          </p>
        </div>

        {/* Real Brand Copy Preview Container (stable vertical rhythm minimizes layout jump) */}
        <div
          data-testid="font-preview-canvas"
          className="rounded-2xl border border-[#E5E1D6] bg-[#F4F2EC]/55 p-6 sm:p-10 md:p-12 space-y-5 min-h-[280px] flex flex-col justify-center"
        >
          <p
            data-testid="preview-headline"
            className="text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#0B0B0D] leading-[1.08] break-words"
            style={{
              fontFamily: headingStack,
              fontWeight: currentPairing.headingWeight,
            }}
          >
            A brand people remember
          </p>

          <p
            data-testid="preview-subheading"
            className="text-lg sm:text-xl text-[#0B0B0D]/85 leading-snug max-w-2xl"
            style={{
              fontFamily: headingStack,
              fontWeight: currentPairing.headingWeight,
            }}
          >
            Craft an identity that earns trust before visitors finish their first scroll.
          </p>

          <p
            data-testid="preview-body"
            className="text-sm sm:text-base text-[#4F4E55] leading-relaxed max-w-2xl"
            style={{
              fontFamily: bodyStack,
              fontWeight: currentPairing.bodyPrimaryWeight,
            }}
          >
            Consistent typography connects pitch decks, websites, packaging, and product
            copy into one clear voice. Test how your headline character and paragraph comfort
            work together under real brand messaging before exporting.
          </p>

          <div className="pt-1">
            <span
              role="button"
              tabIndex={-1}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B0B0D] px-5 py-3 text-sm text-white select-none"
              style={{
                fontFamily: bodyStack,
                fontWeight: ctaWeight,
              }}
            >
              <span>Book a free call</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Recently Viewed History */}
        {historyPairings.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4F4E55]">
              <History className="h-3.5 w-3.5 text-[#176E64]" aria-hidden="true" />
              <span>History:</span>
            </span>
            {historyPairings.map((item) => {
              const isCurrent = item.id === currentPairing.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`history-item-${item.id}`}
                  onClick={() => selectPairing(item, "history")}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176E64] ${
                    isCurrent
                      ? "border-[#176E64] bg-[#EBF7F5] text-[#176E64]"
                      : "border-[#E5E1D6] bg-white text-[#4F4E55] hover:border-[#176E64] hover:text-[#0B0B0D]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Output CSS & Copy Buttons */}
      <div className="rounded-2xl border border-[#E5E1D6] bg-white p-5 sm:p-7 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#176E64]" aria-hidden="true" />
            <h3 className="text-base sm:text-lg font-extrabold text-[#0B0B0D]">
              Google Fonts Import &amp; CSS
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[#4F4E55]">
            Matches exact preview weights
          </span>
        </div>

        <pre
          data-testid="font-css-output"
          className="rounded-2xl bg-[#0B0B0D] p-4 sm:p-5 font-mono text-xs text-[#5CE1CF] overflow-x-auto whitespace-pre-wrap break-all leading-relaxed"
        >
          {importAndCssCode}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-testid="copy-import-css-btn"
            onClick={() => {
              void writeClipboard(importAndCssCode, "css");
              trackCopyFontPairing({
                copyType: "import_css",
                pairingName: currentPairing.name,
              });
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176E64] hover:bg-[#115E59] px-5 py-3 text-xs sm:text-sm font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0D]"
          >
            {copiedKey === "css" ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Import + CSS</span>
              </>
            )}
          </button>

          <button
            type="button"
            data-testid="copy-font-names-btn"
            onClick={() => {
              void writeClipboard(fontNamesPlain, "names");
              trackCopyFontPairing({
                copyType: "font_names",
                pairingName: currentPairing.name,
              });
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5E1D6] bg-[#F4F2EC] hover:border-[#176E64] hover:bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#0B0B0D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176E64]"
          >
            {copiedKey === "names" ? (
              <>
                <Check className="h-4 w-4 text-[#176E64]" aria-hidden="true" />
                <span className="text-[#176E64]">Copied</span>
              </>
            ) : (
              <>
                <Type className="h-4 w-4 text-[#176E64]" aria-hidden="true" />
                <span>Copy Font Names</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Browse Grid of Filtered Curated Pairings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold text-[#0B0B0D]">
            Browse Curated Pairings ({filteredPairings.length})
          </h3>
          <p className="text-xs text-[#4F4E55]">Click any card to load into preview</p>
        </div>

        <div
          role="list"
          aria-label="Browse font pairings"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filteredPairings.map((pairing) => {
            const isSelected = pairing.id === currentPairing.id;
            const cardHeadingStack = buildFallbackStack(
              pairing.headingFamily,
              pairing.headingFallback
            );
            const cardBodyStack = buildFallbackStack(
              pairing.bodyFamily,
              pairing.bodyFallback
            );
            return (
              <button
                key={pairing.id}
                type="button"
                role="listitem"
                data-testid={`grid-card-${pairing.id}`}
                aria-pressed={isSelected}
                onClick={() => selectPairing(pairing, "grid")}
                className={`rounded-2xl border p-5 text-left flex flex-col justify-between gap-4 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176E64] ${
                  isSelected
                    ? "border-[#176E64] bg-[#EBF7F5]/65 ring-1 ring-[#176E64]/30 shadow-xs"
                    : "border-[#E5E1D6] bg-white hover:border-[#176E64]/60"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F4F2EC] border border-[#E5E1D6] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#4F4E55]">
                      {pairing.mood}
                    </span>
                    <span className="font-mono text-[10px] text-[#4F4E55]">
                      {pairing.headingWeight} / {pairing.bodyWeights.join(",")}
                    </span>
                  </div>

                  <div>
                    <p
                      className="text-xl font-bold text-[#0B0B0D] leading-snug"
                      style={{
                        fontFamily: cardHeadingStack,
                        fontWeight: pairing.headingWeight,
                      }}
                    >
                      {pairing.headingFamily}
                    </p>
                    <p
                      className="text-xs text-[#4F4E55] mt-0.5"
                      style={{
                        fontFamily: cardBodyStack,
                        fontWeight: pairing.bodyPrimaryWeight,
                      }}
                    >
                      + {pairing.bodyFamily}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#4F4E55] leading-relaxed border-t border-[#E5E1D6]/70 pt-3">
                  {pairing.note}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prominent Privacy Badge */}
      <div className="rounded-2xl border border-[#176E64]/25 bg-[#EBF7F5] p-4 sm:p-5 flex items-center justify-center gap-3 text-center">
        <ShieldCheck className="h-5 w-5 shrink-0 text-[#176E64]" aria-hidden="true" />
        <p className="text-xs sm:text-sm font-semibold text-[#0B0B0D]">
          100% private. Nothing is uploaded, the pairings are picked in your browser.
        </p>
      </div>
    </div>
  );
}
