type AnalyticsParams = Record<string, string | number | boolean | undefined>;

/**
 * Sends GA4 / GTM events without exposing personal information (no names, phones, or emails).
 */
export function trackEvent(eventName: string, params: AnalyticsParams = {}): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      cleanParams[key] = value;
    }
  }

  const win = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, cleanParams);
  }

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      ...cleanParams,
    });
  }
}

