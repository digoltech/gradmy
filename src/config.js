/**
 * Gradmy Hero Configuration
 *
 * Configure the primary CTA destination or notification handler here.
 * - Set `ctaUrl` to an external waitlist/notification URL (e.g. "https://...") to navigate on click.
 * - Or set `onNotifyClick` to integrate your own waitlist modal, API call, or analytics hook.
 */
export const GRADMY_CONFIG = {
  ctaUrl: null,
  onNotifyClick: null,
  fallbackMessage: "Early access notifications can be connected via GRADMY_CONFIG.ctaUrl or GRADMY_CONFIG.onNotifyClick.",
};
