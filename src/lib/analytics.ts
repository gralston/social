import { track } from "@vercel/analytics";

/**
 * Track custom analytics events. Uses Vercel Analytics track() —
 * events are recorded on Pro/Enterprise plans and silently ignored on free.
 */

export function trackWizardStep(step: string) {
  track("wizard_step", { step });
}

export function trackWizardComplete(requestType: string, citizenship: string) {
  track("wizard_complete", { requestType, citizenship });
}

export function trackOfficeLookup(state: string) {
  track("office_lookup", { state });
}

export function trackExternalLink(label: string, url: string) {
  track("external_link", { label, url });
}

export function trackCrossSiteClick(destination: string) {
  track("cross_site_click", { destination });
}

export function trackLanguageSwitch(from: string, to: string) {
  track("language_switch", { from, to });
}
