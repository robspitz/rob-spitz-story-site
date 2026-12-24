// Case-study content for the Work section and the /work/<slug> pages.
import shareAmulet from "@/assets/share/share-work-amulet-v2.jpg.asset.json";
import sharePondo from "@/assets/share/share-work-pondo.jpg.asset.json";
import shareRealfiLaunch from "@/assets/share/share-work-realfi-launch.jpg.asset.json";
import shareRealfiWebsite from "@/assets/share/share-work-realfi-website.jpg.asset.json";

import { formatFigure } from "./i18n/figures";
import type { Lang } from "./i18n/lang";
import { IMAGES, type ImageSet } from "./images";
import { REALFI_TVL_SOURCE, SOURCES, type Evidence, type SourceLink } from "./site";

export type CaseImage = {
  set: ImageSet;
  alt: string;
  caption?: string;
  /** CSS object-position used when the image is cropped (card covers). */
  position?: string;
};

export type CaseResult = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Evidence for this figure. Without it the figure shows no tick. */
  proof?: Evidence;
};

/** Who did what on a project, shown as a strip at the top of the case study. */
export type Ownership = {
  /** One or two sentences on Rob's position in the team. */
  context: string;
  /** Work Rob did or decided himself. */
  owned: string[];
  /** Work Rob led and others helped deliver. */
  led: string[];
  /** Product outcomes that are not one of the numbered results; with no results, where it stands. */
  productNotes?: string[];
};

export type CaseStudy = {
  slug: string;
  /** Browser-tab and search-result wording: names the project and the kind of work. No claim the page does not make. */
  seo: { title: string; description: string };
  /** Short project name, shown on the cover placeholder. */
  project: string;
  /** Monospace tag line on the card. */
  tagline: string;
  title: string;
  /** What Rob did, shown on the homepage card. No figures: those live in the results. */
  cardWork: string;
  ownership: Ownership;
  meta: { role: string; company: string; year: string; tags: string[] };
  summary: string;
  challenge: string;
  actions: string[];
  /** May be empty: the results block and its section are then left out. */
  results: CaseResult[];
  /** Public pages where the results can be checked. */
  sources?: SourceLink[];
  cover?: CaseImage;
  /** Link preview image (1200×630) carrying this study's title; remake it when the title changes. */
  shareImage: string;
  link?: { label: string; href: string };
  /** Screen recording in a laptop frame. A null URL shows a placeholder naming the expected file. */
  devices?: {
    desktop: string | null;
    /** Still frame shown before the recording loads and on slow connections. */
    desktopPoster: string | null;
    desktopFile: string;
  };
  buildLog?: { step: string; title: string; copy: string }[];
  gallery?: CaseImage[];
  /** NFT artwork tied to this project, shown as a grid of square stills. */
  nfts?: { label: string; items: (CaseImage & { caption: string })[] };
  /** Label for an empty media block still waiting on a file. */
  mediaPlaceholder?: string;
};

const REALFI_TVL_PROOF: Evidence = REALFI_TVL_SOURCE;
const REALFI_TESTNET_PROOF: Evidence = {
  label: "RealFi testnet dashboard",
  study: "realfi-launch",
};

const REALFI_RESULTS: CaseResult[] = [
  {
    value: 5.6,
    decimals: 1,
    prefix: "$",
    suffix: "M",
    label: "deposited in the first month",
    proof: REALFI_TVL_PROOF,
  },
  { value: 3000, suffix: "+", label: "testnet users", proof: REALFI_TESTNET_PROOF },
];

const REALFI_CONTEXT =
  "I joined RealFi as Head of Marketing and I make the marketing decisions. I set the strategy, advise the business and execute a lot myself, supported by an SPO lead I brought in and manage, marketing execution support, and PR and growth agencies.";

/** A result as text, e.g. "$5.6M deposited in the first month". */
export function formatResult(r: CaseResult, lang: Lang = "en"): string {
  return `${formatFigure(lang, r.value, r.decimals, r.prefix, r.suffix)} ${r.label}`;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "realfi-website",
    seo: {
      title: "RealFi website: making RWA stablecoins make sense",
      description:
        "How Rob Spitz, Head of Marketing at RealFi, created realfi.co – narrative, design and build with AI tools – so everyday people can understand RWA stablecoins.",
    },
    shareImage: shareRealfiWebsite.url,
    project: "RealFi website",
    tagline: "RWA · Website · 2026",
    title: "Making real-world-asset stablecoins make sense to everyone",
    cardWork: "Narrative, design and build, done myself with AI",
    ownership: {
      context:
        "I created realfi.co myself: the narrative, the design and the build. I built it with Lovable, Claude and Gemini, and its content is managed through Sanity.",
      owned: [
        "The narrative and messaging for the whole site",
        "Design and build of realfi.co, from brief to launch",
        "Naming the two tokens, USDrf and sUSDrf",
      ],
      led: [
        "The explainer video series that sits alongside the site",
        "Content updates as the product grows, supported by my team of two",
      ],
      productNotes: [
        "realfi.co is live",
        "RealFi's EVM launch went live on 10 December 2026; the site continues to evolve",
      ],
    },
    meta: {
      role: "Head of Marketing",
      company: "RealFi",
      year: "2026",
      tags: ["RWA", "Website", "Brand"],
    },
    summary:
      "I created realfi.co – the narrative, the design and the build – so everyday people, not just DeFi natives, could understand what RealFi does and why it matters. It's live and continues to evolve following RealFi's EVM launch on 10 December 2026.",
    challenge:
      "Most DeFi sites are written for people who already understand DeFi. RealFi's product – a Cardano-native, real-world-asset-backed stablecoin – needed to make sense to a much wider audience without losing credibility with crypto-native users and partners.",
    actions: [
      "Defined the new narrative and messaging hierarchy for the site",
      "Restructured the site around simple questions: what it is, where returns come from, how it works",
      "Designed the site myself and took it from brief to launch",
      "Built it with Lovable, Claude and Gemini, with content managed through Sanity",
      "Named the protocol's two tokens, USDrf and sUSDrf",
      "Paired the site with an explainer video series to make the product easier to understand",
    ],
    // The launch figures belong to the RealFi launch case study; no website metrics are on record.
    results: [],
    sources: SOURCES.realfi.filter((s) => s.label === "EVM launch · RealFi announcement"),
    link: { label: "Visit realfi.co", href: "https://realfi.co" },
    cover: {
      set: IMAGES.realfiSite,
      alt: "The realfi.co homepage: the headline Stable money you hold. Real-world yield you choose. beside a glowing green orb and an sUSDrf rate card",
      position: "0% 50%",
    },
    gallery: [
      {
        set: IMAGES.realfiSite,
        alt: "The realfi.co homepage: the headline Stable money you hold. Real-world yield you choose. beside a glowing green orb and an sUSDrf rate card",
        caption: "realfi.co today",
      },
    ],
    buildLog: [
      {
        step: "01",
        title: "Narrative",
        copy: "One plain-language story for the whole product: what it is, where returns come from, how it works.",
      },
      {
        step: "02",
        title: "Design & build",
        copy: "Designed and built by me with Lovable, using Claude and Gemini along the way.",
      },
      {
        step: "03",
        title: "Publishing",
        copy: "Content is pushed through Sanity, so pages can be updated without a rebuild.",
      },
      { step: "04", title: "Launch", copy: "Shipped alongside the explainer video series." },
      {
        step: "05",
        title: "Now",
        copy: "Still building: the site keeps growing with the product.",
      },
      { step: "06", title: "EVM", copy: "RealFi launched on EVM on 10 December 2026." },
    ],
  },
  {
    slug: "realfi-launch",
    seo: {
      title: "RealFi launch: testnet to $5.6M deposited in month one",
      description:
        "Go-to-market case study: Rob Spitz led RealFi's marketing from testnet to mainnet and EVM expansion with a two-person team. $5.6M deposited in month one.",
    },
    shareImage: shareRealfiLaunch.url,
    project: "RealFi launch",
    tagline: "GTM · Launch · 2026",
    title: "From testnet to $5.6M deposited in month one",
    cardWork: "Testnet, mainnet campaign, partners and TOKEN2049 events",
    ownership: {
      context: REALFI_CONTEXT,
      owned: [
        "Marketing strategy and the final call, from testnet to mainnet",
        "The campaign that brought in 3,000+ testnet users before launch",
        "RealFi's TOKEN2049 Singapore events, and the Cardano grant application that paid for them",
        "Partner relationships and co-marketing agreements, including Bitcoin and CoinDesk",
      ],
      led: [
        "Mainnet launch and comms, with SPO and marketing execution support and me hands-on throughout",
        "KOL campaigns shared with our growth agency, alongside its work on growing deposits",
        "PR with our PR agency, plus the SPO programme and EVM expansion marketing",
      ],
    },
    meta: {
      role: "Head of Marketing",
      company: "RealFi",
      year: "2026",
      tags: ["GTM", "Launch", "Partnerships"],
    },
    summary:
      "I led go-to-market for RealFi's journey from testnet to mainnet and EVM expansion, running a two-person marketing team.",
    challenge:
      "Launching a new stablecoin protocol into a crowded market, with a small team, and turning attention into real deposits rather than vanity metrics.",
    actions: [
      "Built and grew the testnet community to 3,000+ users ahead of launch",
      "Planned and ran the mainnet launch campaign and comms across X, Discord, YouTube and partner channels",
      "Ran KOL and partner co-marketing for launch and the EVM expansion",
      "Organised RealFi's events at TOKEN2049 Singapore, funded by a Cardano grant I applied for and won",
      "Beat the testnet target: 3,195 activated wallets against a target of 2,000, about 60% over",
      "The EVM launch generated press coverage on 20+ sites",
      "In the week after the EVM launch, RealFi’s X account grew from about 4.5k to 14k followers and the launch brought in an extra $1M of retail TVL",
    ],
    results: REALFI_RESULTS,
    sources: SOURCES.realfi,
    cover: {
      set: IMAGES.realfiEvent,
      alt: "A speaker on stage in front of a RealFi slide reading The Internet's Yield Layer, with Cardano branding on either side",
      position: "50% 40%",
    },
    gallery: [
      {
        set: IMAGES.realfiEvent,
        alt: "A speaker on stage in front of a RealFi slide reading The Internet's Yield Layer, with Cardano branding on either side",
        caption: "The RealFi event I organised at TOKEN2049 Singapore",
      },
      {
        set: IMAGES.realfiDashboard,
        alt: "RealFi testnet growth dashboard showing 3,201 total active wallets with 23,591 farming wallets excluded, 40,654 on-chain actions and 3,195 activated wallets against a main target of 2,000",
        caption:
          "Testnet dashboard: 3,195 activated wallets against a 2,000 target, with 23,591 farming wallets excluded",
      },
    ],
  },
  {
    slug: "amulet",
    seo: {
      title: "Amulet: 150k+ community peak (2024) and $18M launch",
      description:
        "Rob Spitz led Amulet’s marketing: a 150k+ community peak in 2024, grown from zero, and the $AMU token launch.",
    },
    shareImage: shareAmulet.url,
    project: "Amulet",
    tagline: "DeFi · Community · 2021–2024",
    title: "150k+ community peak (2024) and an $18M token launch",
    cardWork: "Community, token launch, global events and the team behind them",
    ownership: {
      context:
        "InsurAce hired me first, then asked me to lead Amulet's marketing from before launch. I was one of the few team members who stayed on through the move to v2.",
      owned: [
        "All marketing strategy and direction, from pre-launch onwards",
        "The MetaBears NFT collection launch",
        "Created and ran the AmuNation app, a major driver of community growth",
        "Personally organised all Amulet events, including the launch party",
        "Hired half of the 12+ person team and set its OKRs and KPIs",
        "Budgets of up to $1M, with a focus on ROI and accountability for every penny",
      ],
      led: [
        "All marketing, including the 150k+ community peak in 2024 and $AMU launch, with the team and open-source community contributors",
      ],
    },
    meta: {
      role: "Marketing Lead",
      company: "Amulet / Metarisk",
      year: "2021–2024",
      tags: ["DeFi", "Community", "Events"],
    },
    summary:
      "Over three years I grew Amulet from zero to a 150k+ community peak in 2024 and led marketing for the $AMU token launch.",
    challenge:
      "Building trust and a lasting community for a DeFi protection protocol through a bear market.",
    actions: [
      "Grew the community across X, Discord and Telegram; X reached 43k followers in January 2023",
      "Created and ran AmuNation, a major driver of the 150k+ community peak in 2024, alongside the work of the team and community contributors",
      "Led the $AMU token launch strategy",
      "Personally organised all Amulet events, including the launch party and events across LATAM, Asia and Europe at TOKEN2049, DevCon, Solana Breakpoint and Avalanche Summit",
      "Launched the MetaBears NFT collection while at Amulet, with strong demand from the first airdrop",
      "Led a marketing team of 12+, hiring half of it myself, with OKRs and KPIs",
      "Converted 86% of testnet users to mainnet",
    ],
    results: [
      { value: 150, suffix: "k+", label: "community peak in 2024" },
      { value: 18, prefix: "$", suffix: "M", label: "market cap at launch" },
      { value: 4, prefix: "$", suffix: "M+", label: "daily volume" },
      { value: 12, suffix: "+", label: "person team" },
    ],
    sources: SOURCES.amulet,
    cover: {
      set: IMAGES.amuletTeam,
      alt: "The Amulet team in Amulet t-shirts on a rooftop terrace at night, with Marina Bay Sands lit up behind them",
      position: "50% 78%",
    },
    gallery: [
      {
        set: IMAGES.amuletPartner,
        alt: "Rob Spitz in an Amulet hoodie talking with a racing driver in a team garage, race cars behind them",
        caption: "Partner meeting, Singapore",
      },
      {
        set: IMAGES.amuletEvent,
        alt: "Rob Spitz in an Amulet t-shirt beside an Amulet banner on a rooftop overlooking the Singapore skyline at dusk",
        caption: "Amulet side event, Singapore",
      },
      {
        set: IMAGES.amuletSingapore,
        alt: "Rob Spitz in an Amulet t-shirt on a terrace with Marina Bay Sands behind him",
        caption: "On the road for Amulet, Singapore",
      },
      {
        set: IMAGES.amuletBreakpoint,
        alt: "Large Amulet banner at Breakpoint reading: Simple, reliable cover for everyone in Web3",
        caption: "Amulet branding at Breakpoint",
      },
      {
        set: IMAGES.amuletBreakpointNight,
        alt: "Lit Amulet sign with a QR code outside the Breakpoint venue at night",
        caption: "Amulet at Breakpoint, after dark",
      },
    ],
    nfts: {
      label: "MetaBears · the NFT collection I launched at Amulet",
      items: [
        {
          set: IMAGES.metabearSamurai,
          alt: "MetaBears NFT: magenta bear in samurai clothes with a crab hat",
          caption: "MetaBears",
        },
        {
          set: IMAGES.metabearUnicorn,
          alt: "MetaBears NFT: smiling yellow bear with a blue unicorn horn",
          caption: "MetaBears",
        },
        {
          set: IMAGES.metabearMage,
          alt: "MetaBears NFT: blue bear with a spell book and shield in a desert",
          caption: "MetaBears",
        },
      ],
    },
  },
  {
    slug: "pondo",
    seo: {
      title: "Pondo: first zkNFT collection on Aleo, 5x Aleo staked",
      description:
        "Case study: as Head of Marketing at Pondo, Rob Spitz led the Privacy Pride zkNFT launch with Leo Wallet, the Ito testnet and ambassador programmes.",
    },
    shareImage: sharePondo.url,
    project: "Pondo",
    tagline: "Aleo · ZK · 2024–2026",
    title: "First zkNFT collection on Aleo: 3x engagement, 5x Aleo staked",
    cardWork: "Privacy Pride zkNFT launch, ambassador programmes and ETHDenver",
    ownership: {
      context:
        "I was Pondo's whole marketing function. The rest of the team was in the USA and focused on other projects, so I ran all of it.",
      owned: [
        "All of marketing: strategy, social, community, campaigns and events",
        "The launch strategy and marketing behind Privacy Pride and Ito's top-5 Product Hunt launch",
        "Go-to-market and community build-up for Privacy Pride",
        "Ambassador programmes and Slack activations",
        "On-chain tracking with Flipside, plus the quizzes, contests and prize campaigns built on it",
        "My ETHDenver panel appearance and the marketing around it",
      ],
      led: [
        "The Privacy Pride launch, delivered with Leo Wallet",
        "KOL activations for the Ito testnet",
      ],
      productNotes: ["First zkNFT collection on Aleo"],
    },
    meta: {
      role: "Head of Marketing",
      company: "Pondo Protocol",
      year: "2024–2026",
      tags: ["Aleo", "ZK", "Community"],
    },
    summary:
      "At Pondo I led marketing end to end: the Privacy Pride zkNFT launch with Leo Wallet, the Ito testnet, ambassador programmes and data-led community campaigns.",
    challenge:
      "Privacy tech is hard to explain and testnets are hard to get people to care about. Pondo needed a launch story, an engaged community and real on-chain activity.",
    actions: [
      "Got Privacy Pride, the first zkNFT collection on Aleo, launched with Leo Wallet – it had not shipped before I joined – building the go-to-market and community hype across X and Discord",
      "Drove Ito's testnet past 500 active testers through KOL activations, Discord funnels and gamified onboarding",
      "Built ambassador programmes and Slack activations that tripled engagement",
      "Privacy Pride set a record for zkNFTs and outsold other collections within hours",
      "Grew the Discord and X following 5x; the amount of Aleo staked into Paleo grew 5x from my start until the sale",
      "Tracked Aleo on-chain stats with Flipside and ran quizzes, contests and prize campaigns on top of them",
      "Launched Ito on Product Hunt, where it earned a top-5 badge",
      'Spoke on the "Building the Future of DeFi" panel at ETHDenver',
    ],
    results: [
      { value: 500, suffix: "+", label: "active testers" },
      { value: 5, suffix: "x", label: "Aleo staked into Paleo" },
      { value: 3, suffix: "x", label: "engagement" },
    ],
    sources: SOURCES.pondo,
    cover: {
      set: IMAGES.pondoBooth,
      alt: "A prize winner holding a PlayStation 5 beside the Pondo koi mascot at the Pondo conference booth",
      position: "50% 28%",
    },
    gallery: [
      {
        set: IMAGES.pondoPrize,
        alt: "Rob Spitz handing an Xbox to a community campaign winner in front of a vintage city map mural",
        caption: "Handing over a prize to a community campaign winner",
      },
      {
        set: IMAGES.pondoBooth,
        alt: "A prize winner holding a PlayStation 5 beside the Pondo koi mascot at the Pondo conference booth",
        caption: "Prize giveaway at the Pondo booth",
      },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

/** The case study after this one, wrapping from the last back to the first. */
export function getNextCaseStudy(slug: string): CaseStudy | undefined {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (i === -1) return undefined;
  return CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
}
