/** Sends an event to Google Tag Manager through the shared dataLayer. */
export function pushAnalyticsEvent(event: string, params: Record<string, string>): void {
  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  dataLayer.push({ event, ...params });
}
