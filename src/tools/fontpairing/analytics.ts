// Google Analytics 4 Event Tracker for Font Pairing Generator

export function trackEvent(action: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  try {
    window.gtag("event", action, params);
  } catch (error) {
    console.error("Failed to send GA4 event", error);
  }
}

export function trackPairingShuffled(params: {
  pairingName: string;
  moodFilter: string;
  source: "shuffle" | "grid" | "history" | "filter";
}) {
  trackEvent("pairing_shuffled", {
    pairing_name: params.pairingName,
    mood_filter: params.moodFilter,
    selection_source: params.source,
  });
}

/**
 * Fired when copying either Google Fonts @import + CSS or plain font names.
 * Structured so `copy_font_pairing` is easy to mark as a Key Event in GA4.
 */
export function trackCopyFontPairing(params: {
  copyType: "import_css" | "font_names";
  pairingName: string;
}) {
  trackEvent("copy_font_pairing", {
    event_category: "Conversion",
    event_label:
      params.copyType === "font_names"
        ? "Copy Font Names"
        : "Copy Google Fonts Import + CSS",
    value: 1,
    copy_type: params.copyType,
    pairing_name: params.pairingName,
  });
}
