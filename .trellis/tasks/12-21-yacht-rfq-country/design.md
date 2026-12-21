# Boundaries

Keep the form contract in app/pages/rfq.vue. Isolate the picker in a Vue component, use local flags and pure region helpers, and test those helpers. Return only an optional country code from an uncached server endpoint for client navigations. Do not send raw IPs or device settings to another service. Prefer the current selection over a late response. Use a unique device time zone match as a fallback. No changes to product records, URLs, buyer authentication or mail delivery.

Flags are from flag-icons 7.3.2 (MIT), with the upstream license in public/flags/LICENSE.txt.
