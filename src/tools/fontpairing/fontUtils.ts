import type { FontPairing } from "./pairings";

function encodeGoogleFamily(family: string, weights: number[]): string {
  const encodedName = family.trim().replace(/\s+/g, "+");
  const sortedUnique = Array.from(new Set(weights)).sort((a, b) => a - b);
  return `family=${encodedName}:wght@${sortedUnique.join(";")}`;
}

export function buildGoogleFontsHref(pairing: FontPairing): string {
  if (pairing.headingFamily === pairing.bodyFamily) {
    const merged = encodeGoogleFamily(pairing.headingFamily, [
      pairing.headingWeight,
      ...pairing.bodyWeights,
    ]);
    return `https://fonts.googleapis.com/css2?${merged}&display=swap`;
  }
  const hPart = encodeGoogleFamily(pairing.headingFamily, [pairing.headingWeight]);
  const bPart = encodeGoogleFamily(pairing.bodyFamily, pairing.bodyWeights);
  return `https://fonts.googleapis.com/css2?${hPart}&${bPart}&display=swap`;
}

export function buildAllGridFontsHref(pairings: FontPairing[]): string {
  const familyWeights = new Map<string, Set<number>>();
  for (const p of pairings) {
    if (!familyWeights.has(p.headingFamily)) {
      familyWeights.set(p.headingFamily, new Set());
    }
    familyWeights.get(p.headingFamily)!.add(p.headingWeight);

    if (!familyWeights.has(p.bodyFamily)) {
      familyWeights.set(p.bodyFamily, new Set());
    }
    for (const w of p.bodyWeights) {
      familyWeights.get(p.bodyFamily)!.add(w);
    }
  }

  const queryParts: string[] = [];
  for (const [family, wSet] of familyWeights.entries()) {
    queryParts.push(encodeGoogleFamily(family, Array.from(wSet)));
  }

  return `https://fonts.googleapis.com/css2?${queryParts.join("&")}&display=swap`;
}

export function buildFallbackStack(
  family: string,
  fallback: "serif" | "sans-serif"
): string {
  if (fallback === "serif") {
    return `'${family}', Georgia, serif`;
  }
  return `'${family}', system-ui, -apple-system, sans-serif`;
}

export function formatWeightSummary(pairing: FontPairing): string {
  const bodyLabel =
    pairing.bodyWeights.length > 1
      ? `${pairing.bodyWeights.slice(0, -1).join(", ")} and ${
          pairing.bodyWeights[pairing.bodyWeights.length - 1]
        }`
      : String(pairing.bodyWeights[0] ?? 400);

  return `${pairing.headingFamily} ${pairing.headingWeight} for headings, ${pairing.bodyFamily} ${bodyLabel} for body`;
}

export function buildCopyImportAndCss(pairing: FontPairing): string {
  const importUrl = buildGoogleFontsHref(pairing);
  const headingStack = buildFallbackStack(
    pairing.headingFamily,
    pairing.headingFallback
  );
  const bodyStack = buildFallbackStack(pairing.bodyFamily, pairing.bodyFallback);

  return `@import url('${importUrl}');

h1, h2, h3, .font-heading {
  font-family: ${headingStack};
  font-weight: ${pairing.headingWeight};
}

body, p, .font-body {
  font-family: ${bodyStack};
  font-weight: ${pairing.bodyPrimaryWeight};
}`;
}

export function buildCopyFontNamesText(pairing: FontPairing): string {
  return `Heading: ${pairing.headingFamily} (${pairing.headingWeight})
Body: ${pairing.bodyFamily} (${pairing.bodyWeights.join(", ")})
Mood: ${pairing.mood} — ${pairing.note}`;
}
