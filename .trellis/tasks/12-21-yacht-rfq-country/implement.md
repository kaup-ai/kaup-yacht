# Release plan

Branch `codex/rfq-country-default` targets `kaup-ai/kaup-yacht:main` from the contributor fork.

1. Establish a catalog baseline from the remote revision and open tracking.
2. Integrate the country picker and tests.
3. Run pnpm checks, render every detail and directory page, compare media and verify the RFQ in a browser.
4. Publish evidence in the PR and check Vercel deployment status. A maintainer must merge the approved PR.

## Local release evidence

The production build rendered all 57 products on 10 directory pages per language. All 114 detail pages retained their translated title, ordered images and matching RFQ product ID. All 305 WebP files (including 295 distinct product images) and 249 flags matched the files served by Nitro byte for byte. Desktop and mobile browser checks covered direct and in-app navigation, country suggestions, a delayed response, an unknown region, keyboard and touch selection, locale switching and the stored inquiry. Email and live inquiry delivery are outside this change.
