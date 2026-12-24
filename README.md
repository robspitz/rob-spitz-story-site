# Rob Spitz Story

Build a personal portfolio website for Rob Spitz (robspitz.com), Head of Marketing in Web3, based in Barcelona. Audience: founders, hiring managers and recruiters at crypto, DeFi and RWA companies. They skim fast, often on mobile, so the first screen must make it instantly clear who Rob is and why he's worth hiring.

CONCEPT: "On-chain portfolio" – the site feels like a premium blockchain explorer crossed with an editorial magazine. It must NOT look like a generic template.
- Near-black background with a very faint animated grid and subtle noise texture
- Large, confident editorial headlines in a tight geometric sans-serif; clean, readable body font
- Small monospace labels styled like on-chain data, e.g. "BLOCK #001", "TX 0x4f…a91 · CONFIRMED"
- One accent colour only: electric green, used sparingly for highlights, ticks, hover states and active nav
- Results marked with green "confirmed" ticks
- Smooth, purposeful motion: scroll reveals, number counters, subtle hover lifts. Nothing gimmicky or slow.
- Mobile-first, fast-loading, accessible (strong contrast, alt text on all images)

NAVIGATION: sticky top nav with "ROB SPITZ" wordmark on the left; links Work · Experience · Speaking · About · Contact; and a green-outlined "Download CV" button. Collapses into a clean menu on mobile.

HERO (full screen):
- Background: the uploaded photo IMG_4071.jpeg with a dark gradient overlay so text is readable. Build it so I can later swap in a muted, autoplaying, looping background video (hero-reel.mp4) with the photo as the fallback/poster.
- Monospace label above the headline: "HEAD OF MARKETING · WEB3 · BARCELONA"
- Headline: "I take Web3 protocols from zero to launch – and grow them."
- Subheadline: "9 years in Web3. Token launches, go-to-market, community and partnerships – from testnet to mainnet."
- Buttons: "See my work" (solid green, scrolls to Work) and "Get in touch" (outlined, scrolls to Contact)
- Small caption bottom-left: "Speaking at ETHDenver"
- Subtle animated scroll indicator at the bottom

PROOF BAR directly under the hero: a horizontal strip of stats that count up when scrolled into view. Each stat has a big number and a small monospace label underneath:
- $5.6M – TVL in month one
- 3,000+ – testnet users
- $20M – raised in 12 hours
- 150k+ – community built
- $100M – peak market cap
- 12 – person team led
On mobile, show these as a 2-column grid.

Below the stats, a muted row of company names in small caps: RealFi · KOLZ · Pondo · Amulet · Swyg · Globatalent

After this, add clearly labelled empty placeholder sections with headings for: Work, Experience, Speaking, About, Contact. I'll fill them in with follow-up prompts.

Footer: "© Rob Spitz · robspitz.com" with placeholder icons for LinkedIn, X and Telegram.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://rob-spitz-story.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ca34bacf-44a8-4aeb-bb68-27382fbe2744).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
