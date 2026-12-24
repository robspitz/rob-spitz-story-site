// All editable site content lives here so sections stay presentational.
import logoAmulet from "@/assets/logos/company-amulet.png.asset.json";
import logoGlobatalent from "@/assets/logos/company-globatalent.png.asset.json";
import logoHeroRaise from "@/assets/logos/company-hero-raise.png.asset.json";
import logoKolz from "@/assets/logos/company-kolz.png.asset.json";
import logoPondo from "@/assets/logos/company-pondo.png.asset.json";
import logoRealfi from "@/assets/logos/company-realfi.png.asset.json";
import logoSwyg from "@/assets/logos/company-swyg.png.asset.json";
import cvFile from "@/assets/rob-spitz-cv-v15.pdf.asset.json";
import panelPoster from "@/assets/video/ethdenver-panel-intro-poster.webp.asset.json";
import panelVideo from "@/assets/video/ethdenver-panel-intro.mp4.asset.json";
import reelLandscape from "@/assets/video/hero-reel-landscape.mp4.asset.json";
import reelPortraitPhone from "@/assets/video/hero-reel-portrait-phone.mp4.asset.json";
import reelPortrait from "@/assets/video/hero-reel-portrait.mp4.asset.json";
import kolzPoster from "@/assets/video/kolz-pitch-poster.webp.asset.json";
import kolzVideo from "@/assets/video/kolz-pitch.mp4.asset.json";
import goldenballsVideo from "@/assets/video/goldenballs.mp4.asset.json";

import { IMAGES, type ImageSet } from "./images";

/** CV file for the "Download CV" button. While null, the button leads to Contact. */
export const CV_URL: string | null = cvFile.url;
export const CV_FILENAME = "Rob-Spitz-CV.pdf";

/**
 * Silent event reel behind the homepage hero; the hero photo stays as its first frame
 * and is all that shows on slow connections or with reduced motion. Null turns it off.
 */
export const HERO_REEL: {
  portrait: string;
  /** The upright cut at phone size, about half the download. */
  portraitPhone: string;
  landscape: string;
  caption: string;
} | null = {
  portrait: reelPortrait.url,
  portraitPhone: reelPortraitPhone.url,
  landscape: reelLandscape.url,
  caption: "Event reel · ETHDenver · TOKEN2049",
};

export const SITE_URL = "https://robspitz.com";
export const SITE_TITLE = "Rob Spitz – Head of Marketing | Product launches & go-to-market";
export const SITE_DESCRIPTION =
  "Head of Marketing in Barcelona: launches and go-to-market in fintech, Web3 and AI. $30M+ raised in 12 hours, 150k+ community peak in 2024, $5.6M deposited in month one.";
export const CONTACT_EMAIL = "rspitzy@me.com";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/robspitz",
  github: "https://github.com/robspitz",
  x: "https://x.com/overcryptocal",
  telegram: "https://t.me/overcryptocal",
} as const;

export const NAV_SECTIONS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "speaking", label: "Speaking" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * The homepage's two views. "recruiter" is the short skim, "explore" the full interactive site;
 * `recruiterSections` are the section ids the skim contains.
 */
export const SITE_VIEWS: {
  default: "recruiter" | "explore";
  label: string;
  options: Record<"recruiter" | "explore", { label: string; hint: string }>;
  recruiterSections: string[];
  moved: Record<string, Record<"recruiter" | "explore", { section: string } | { path: "/cv" }>>;
  summary: {
    label: string;
    heading: string;
    freelance: string;
    cta: string;
    allQuotes: string;
    actionsLabel: string;
    askWallet: string;
    askAI: string;
    markdown: string;
  };
} = {
  // What every visitor gets until they pick a view themselves.
  default: "recruiter",
  label: "Site view",
  options: {
    recruiter: { label: "Recruiter", hint: "60-second view" },
    explore: { label: "Explorer", hint: "full chain" },
  },
  recruiterSections: ["proof", "work", "testimonials", "experience", "contact"],
  // Old links to sections that no longer exist: where each one lands now.
  moved: {
    "ask-your-ai": { recruiter: { section: "contact" }, explore: { section: "ask" } },
    capabilities: { recruiter: { path: "/cv" }, explore: { path: "/cv" } },
  },
  summary: {
    label: "CHAIN HISTORY · AT A GLANCE",
    heading: "Where I've done it",
    freelance: "Freelance socials:",
    cta: "Open the interactive timeline",
    allQuotes: "Read all the recommendations",
    actionsLabel: "NEXT STEP",
    askWallet: "Ask my wallet",
    askAI: "Ask my AI",
    markdown: "robspitz.md",
  },
};

/** A public page where a visitor can check a claim for themselves. */
export type SourceLink = { label: string; href: string };

/**
 * Evidence a visitor can open for one figure: a public page, or the evidence shown in the
 * media of a case-study page. Only figures that carry one get the "confirmed" tick.
 */
export type Evidence = { label: string } & ({ href: string } | { study: string });

export const REALFI_TVL_SOURCE: SourceLink = {
  label: "RealFi on Token Terminal",
  href: "https://tokenterminal.com/explorer/projects/realfi",
};
const HERO_RAISE_SOURCE: SourceLink = {
  label: "$HERO raise · Crowdfund Insider",
  href: "https://www.crowdfundinsider.com/2018/02/128518-hero-token-ico-says-30-million-raised-12-hours/",
};

const KOLZ_PRESALE_SOURCE: SourceLink = {
  label: "$KOLZ presale 1 · GemPad",
  href: "https://gempad.app/presale/0xa15806A3117F4799BADc8B1FE305B1374AF6cA1f?network=Ethereum",
};

export const SOURCES = {
  realfi: [
    REALFI_TVL_SOURCE,
    {
      label: "Launch coverage · Binance News",
      href: "https://www.binance.com/en/square/post/372972928233510",
    },
    {
      label: "Launch coverage · PrimeXBT",
      href: "https://primexbt.com/news/cardanos-realfi-launches-credit-backed-stablecoin-as-network-defi-shrinks/",
    },
    {
      label: "EVM launch · RealFi announcement",
      href: "https://realfi.co/blog/realfi-is-live-on-evm",
    },
  ],
  kolz: [
    KOLZ_PRESALE_SOURCE,
    {
      label: "$KOLZ presale 2 · GemPad",
      href: "https://www.gempad.app/presale/0xB2b10CC4301fE730A3F2a39fDe975f41F3CE267e?network=Ethereum",
    },
    { label: "$KOLZ on CoinMarketCap", href: "https://coinmarketcap.com/currencies/kolz/" },
  ],
  pondo: [
    { label: "Pondo on DefiLlama", href: "https://defillama.com/protocol/pondo-protocol" },
    {
      label: "$PNDO token sale · CoinCarp",
      href: "https://www.coincarp.com/currencies/pondo/project-info/",
    },
    {
      label: "Ito on Product Hunt",
      href: "https://www.producthunt.com/products/ito-ai-code-review-that-runs-code",
    },
    {
      label: "$PNDO Gate.io listing · Aleo Network Foundation",
      href: "https://aleo.org/post/pndo-token-announcement/",
    },
    {
      label: "$PNDO spot listing · Biconomy announcement",
      href: "https://biconomy.zendesk.com/hc/en-us/articles/50762395753625-Biconomy-com-New-Listing-PONDO-PNDO-for-Spot-Trading",
    },
  ],
  swyg: [
    {
      label: "NextHop on Product Hunt",
      href: "https://www.producthunt.com/products/nexthop?launch=nexthop",
    },
  ],
  hero: [HERO_RAISE_SOURCE],
  amulet: [
    {
      label: "0 → 43k X followers in 8 months · January 2023 X post",
      href: "https://x.com/overcryptocal/status/1613147976087785473",
    },
    { label: "Amulet on DefiLlama", href: "https://defillama.com/protocol/amulet-v2" },
    {
      label: "AmuNation, launch party and mainnet · Blockonomi (2022)",
      href: "https://blockonomi.com/amulet/",
    },
  ],
} satisfies Record<string, SourceLink[]>;

export type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** The company the figure belongs to. */
  where: string;
  /** Evidence for the figure itself. Without it the figure shows no tick. */
  proof?: Evidence;
  /** Where the work behind a figure without linked evidence is described. */
  context?: ProofLink;
  /** Case study the number itself opens, when `context` does not already name one. */
  study?: string;
  /** One of the few figures the short homepage view shows in Results. */
  skim?: true;
  /**
   * The one figure shown beside the hero headline in the short view, so never also `skim`.
   * The full view's hero shows no figure, so its Results list keeps it. Needs a `proof`.
   */
  hero?: true;
};

/** The case study a figure's number opens, if it has one. */
export function statStudy(stat: Stat): string | undefined {
  return stat.study ?? (stat.context && "study" in stat.context ? stat.context.study : undefined);
}

export const STATS: Stat[] = [
  {
    value: 30,
    prefix: "$",
    suffix: "M+",
    label: "raised in 12 hours",
    where: "Hero / Raise",
    proof: HERO_RAISE_SOURCE,
    hero: true,
  },
  {
    value: 10,
    suffix: "x",
    label: "revenue in 3 months",
    where: "Swyg",
    context: { label: "Swyg role", block: "005" },
    skim: true,
  },
  {
    value: 150,
    suffix: "k+",
    label: "community built from zero · 2024 peak",
    where: "Amulet",
    context: { label: "Amulet case study", study: "amulet" },
    skim: true,
  },
  {
    value: 86,
    suffix: "%",
    label: "testnet-to-mainnet conversion",
    where: "Amulet",
    context: { label: "Amulet case study", study: "amulet" },
    skim: true,
  },
  {
    value: 5.6,
    decimals: 1,
    prefix: "$",
    suffix: "M",
    label: "deposited in month one",
    where: "RealFi",
    proof: REALFI_TVL_SOURCE,
    study: "realfi-launch",
    skim: true,
  },
  {
    value: 3000,
    suffix: "+",
    label: "testnet users",
    where: "RealFi",
    proof: { label: "RealFi testnet dashboard", study: "realfi-launch" },
    study: "realfi-launch",
  },
  {
    value: 100,
    prefix: "$",
    suffix: "M",
    label: "peak market cap",
    where: "Globatalent",
    context: { label: "Globatalent role", block: "007" },
  },
  {
    value: 12,
    suffix: "+",
    label: "person team led",
    where: "Amulet",
    context: { label: "Amulet case study", study: "amulet" },
  },
];

/** Labels of the homepage sections that have no content block of their own. */
export const HOME_SECTIONS = {
  results: "Results · what I achieved",
  resultsHeading: "Launch results you can check",
  heroSub:
    "7 launches in 9 years, each with results you can check. Product launches, go-to-market, community and partnerships, across fintech, Web3 and AI.",
  /** Button and link wording used around the homepage, listed here so Manc mode can reword it. */
  actions: [
    "See the results",
    "Read the case studies",
    "Read the case study",
    "Download CV",
    "Download portfolio",
    "Book a call",
    "What people say",
    "Or write to",
  ],
  work: {
    label: "CASE STUDIES · HOW IT GOT DONE",
    heading: "Selected work",
    /** Label on the link to the point-of-view article under the cards in the short view. */
    article: "MY TAKE · 3 MIN READ",
  },
  history: "CHAIN HISTORY · WHERE I'VE DONE IT",
};

export const COMPANIES = ["RealFi", "KOLZ", "Pondo", "Amulet", "Swyg", "Globatalent"];

export type ExperienceBlock = {
  /** Block number, newest first. "000" is the genesis block. */
  id: string;
  hash: string;
  dates: string;
  /** Shown beside the dates when this role ran alongside another one. */
  concurrent?: string;
  company: string;
  /** Slug of the case study the company name links to, where one exists. */
  study?: string;
  /** The company's own logo mark, from its website or supplied by Rob. Never a made-up one. */
  logo?: string;
  title: string;
  /** What the company is and what the role covered, for the short role list. No figures. */
  scope?: string;
  /** One-line result, shown with a confirmed tick. Omitted on the genesis block. */
  headline?: string;
  /** Evidence for the headline result; the headline gets its tick only with one. */
  headlineProof?: Evidence;
  bullets: string[];
  tags: string[];
  /** Public pages backing this role's results. */
  sources?: SourceLink[];
  images?: {
    set: ImageSet;
    alt: string;
    caption: string;
    /** CSS object-position for the 3:2 crop. */
    position?: string;
  }[];
  genesis?: boolean;
};

export const EXPERIENCE_HEADING = "9 years. 7 blocks. Every one shipped.";

export const EXPERIENCE: ExperienceBlock[] = [
  {
    id: "001",
    hash: "0x7a3f…c21e",
    dates: "Apr 2026 – Present",
    company: "RealFi",
    logo: logoRealfi.url,
    study: "realfi-launch",
    title: "Head of Marketing",
    scope: "Cardano-native RWA stablecoin protocol · testnet, mainnet and EVM expansion",
    headline: "$5.6M deposited in the first month after mainnet",
    headlineProof: REALFI_TVL_SOURCE,
    bullets: [
      "Leading marketing for a Cardano-native RWA stablecoin protocol, from testnet through mainnet and EVM expansion",
      "Grew the testnet to 3,000+ users ahead of launch",
      "Created realfi.co – narrative and design – to make RWA stablecoins understandable for everyday people",
      "Named the protocol's two tokens, USDrf and sUSDrf",
      "Ran partner co-marketing and organised RealFi's events at TOKEN2049 Singapore, funded by a Cardano grant I applied for and won",
    ],
    tags: ["RWA", "Stablecoins", "Cardano", "EVM", "GTM"],
    sources: SOURCES.realfi,
    images: [
      {
        set: IMAGES.realfiEvent,
        alt: "A speaker on stage in front of a RealFi slide reading The Internet's Yield Layer, with Cardano branding on either side",
        caption: "The RealFi event I organised at TOKEN2049 Singapore",
        position: "50% 40%",
      },
    ],
  },
  {
    id: "002",
    hash: "0x3be9…0f47",
    dates: "Oct 2024 – Mar 2026",
    concurrent: "Part-time · alongside Pondo",
    company: "KOLZ",
    logo: logoKolz.url,
    title: "Social Media Director",
    scope: "Powered by Sensay's AI · presale, token launch and KOL campaigns",
    headline: "Took $KOLZ from presale to TGE",
    headlineProof: KOLZ_PRESALE_SOURCE,
    bullets: [
      "Brought in by Sensay's CEO to help turn KOLZ around – from a failing product to a successful TGE in three weeks",
      "Designed and ran the marketing strategy for the $KOLZ presale and token generation event, which brought in thousands of holders",
      "Built a KOL network and influencer campaigns across X and Telegram",
      "Set brand tone, content strategy and community engagement across Discord and Telegram",
      "Also supported Sensay, the AI company whose technology powers KOLZ: marketing advice, social media, and speaking about and representing Sensay at events",
    ],
    tags: ["AI", "KOLs", "Token launch"],
    sources: SOURCES.kolz,
    images: [
      {
        set: IMAGES.kolzTeam,
        alt: "Rob Spitz and four KOLZ teammates in KOLZ hoodies and t-shirts, standing on stone steps outdoors",
        caption: "The KOLZ team",
      },
      {
        set: IMAGES.kolzSensayBooth,
        alt: "Rob Spitz laughing with visitors behind the shared Sensay and KOLZ booth counter",
        caption: "At the Sensay × KOLZ booth",
        position: "80% 30%",
      },
    ],
  },
  {
    id: "003",
    hash: "0xd41c…8a90",
    dates: "Oct 2024 – Jan 2026",
    concurrent: "Alongside KOLZ, which was part-time",
    company: "Pondo Protocol",
    logo: logoPondo.url,
    study: "pondo",
    title: "Head of Marketing",
    scope: "Aleo · zkNFT launch, testnet growth and ambassador programmes",
    headline: "First zkNFT collection on Aleo, 3x engagement, 5x Aleo staked",
    bullets: [
      "Got Privacy Pride, the first zkNFT collection on Aleo, launched with Leo Wallet – it had not shipped before I joined – building the go-to-market and community hype across X and Discord",
      "Privacy Pride set a record for zkNFTs and outsold other collections within hours",
      "Drove Ito's testnet past 500 active testers through KOL activations, Discord funnels and gamified onboarding",
      "Ran the Privacy Pride launch in sync with social, community, campaigns and events, using AI to give me the capacity without stopping or putting off other work",
      "Built ambassador programmes and Slack activations that tripled engagement",
      "Grew the Discord and X following 5x; the amount of Aleo staked into Paleo grew 5x from my start until the sale",
      "Tracked Aleo on-chain stats with Flipside and ran quizzes and contests on top of them",
      "Launched Ito on Product Hunt, where it earned a top-5 badge",
      'Spoke on the "Building the Future of DeFi" panel at ETHDenver',
    ],
    tags: ["Aleo", "ZK", "Testnet growth", "Gamification"],
    sources: SOURCES.pondo,
  },
  {
    id: "004",
    hash: "0x92a7…e3b5",
    dates: "Nov 2021 – Oct 2024",
    concurrent: "One-month overlap with Swyg, Nov–Dec 2021",
    company: "Amulet / Metarisk",
    logo: logoAmulet.url,
    study: "amulet",
    title: "Marketing Lead",
    scope: "DeFi · community, token launch, global events and team leadership",
    headline: "150k+ community peak (2024) and an $18M token launch",
    bullets: [
      "Grew the community from zero to a 150k+ peak in 2024 across X, Discord and Telegram; X reached 43k followers in January 2023",
      "Launched $AMU at an $18M market cap with $4M+ daily trading volume",
      "Ran global events across LATAM, Asia and Europe: TOKEN2049, DevCon, Solana Breakpoint, Avalanche Summit",
      "Led a marketing team of 12+, hiring half of it myself, with OKRs and KPIs",
      "Converted 86% of testnet users to mainnet",
      "Managed budgets of up to $1M, with a focus on ROI and accountability for every penny",
    ],
    tags: ["DeFi", "Community", "Events", "Team leadership"],
    sources: SOURCES.amulet,
    images: [
      {
        set: IMAGES.amuletTeam,
        alt: "The Amulet team in Amulet t-shirts on a rooftop terrace at night, with Marina Bay Sands lit up behind them",
        caption: "The Amulet team, Singapore",
        position: "50% 78%",
      },
    ],
  },
  {
    id: "005",
    hash: "0x5f08…b6d2",
    dates: "Jan 2021 – Dec 2021",
    concurrent: "One-month overlap with Amulet, Nov–Dec 2021",
    company: "Swyg",
    logo: logoSwyg.url,
    title: "Marketing Lead",
    scope: "SaaS · paid, SEO, product pivot and sale",
    headline: "Revenue 10x, community 20x in 3 months",
    bullets: [
      "Grew revenue 10x in 3 months",
      "Grew the community from 1k to 20k in 3 months with LinkedIn and SEO-led strategies",
      "Achieved a $0.45 CPC through ICP-targeted ad campaigns",
      "Came in and changed the product direction, playing a key role in the company's pivot and successful sale",
      "Proposed moving from AI tools recruiters used themselves to selling candidates, because business development wasn't getting sales",
      "After the move to candidate pools, hundreds of candidates signed up and I ran 10+ interviews a day",
      "Launched NextHop, the Swyg team's Chrome extension for LinkedIn, on Product Hunt",
    ],
    tags: ["SaaS", "Paid", "SEO", "Exit"],
    sources: SOURCES.swyg,
    images: [
      {
        set: IMAGES.swygPortrait,
        alt: "Rob in a backwards pink cap and grey hoodie, sitting in a café",
        caption: "During my time at Swyg",
        position: "50% 44%",
      },
    ],
  },
  {
    id: "006",
    hash: "0xe6c3…47f1",
    dates: "2018 – Mar 2020",
    concurrent: "Full-time · Globatalent continued part-time",
    company: "Hero / Raise",
    logo: logoHeroRaise.url,
    title: "Marketing and Operations Lead",
    scope: "Fintech · token launch, PR and merger communications",
    headline: "$30M+ raised in 12 hours",
    headlineProof: HERO_RAISE_SOURCE,
    bullets: [
      "Led go-to-market, PR and community for the $HERO token launch, which raised $30M+ in 12 hours",
      "Led communications through the merger of $HERO into $RAISE",
      "The community was still large and active when I left",
      "Managed a team of 5",
    ],
    tags: ["Fintech", "Token launch", "PR"],
    sources: SOURCES.hero,
    images: [
      {
        set: IMAGES.raiseTeam,
        alt: "The Raise team, a dozen people in matching black t-shirts, gathered around a green sofa in their office",
        caption: "The Raise team",
        position: "50% 40%",
      },
    ],
  },
  {
    id: "007",
    hash: "0x18bd…9ca4",
    dates: "Nov 2017 – Mar 2021",
    concurrent: "Part-time from 2018, when I joined Hero / Raise",
    company: "Globatalent",
    logo: logoGlobatalent.url,
    title: "PR, Content & Community Manager",
    scope: "Sports tokenisation · PR, content and community",
    headline: "$15M raised, $100M peak market cap",
    bullets: [
      "Led campaigns that helped raise $15M and launch $GBT, which hit a $100M peak market cap",
      "Grew social communities to 120k",
      "Ran KOL activations with professional footballers",
    ],
    tags: ["Sports", "Tokenisation", "Content"],
  },
  {
    id: "000",
    hash: "0x0000…0000",
    dates: "2010 – 2017",
    company: "Before Web3",
    title: "Sales, business development and journalism",
    bullets: [
      "Sales, business development and account management in Manchester and London (Totaljobs, Adzuna, Synextra)",
      "Part-time sports journalist at Three and In",
    ],
    tags: [],
    genesis: true,
  },
];

/** Freelance work that ran alongside the main roles, listed under the timeline. */
export const FREELANCE = {
  label: "SIDE CHAINS · FREELANCE",
  heading: "Freelance socials, alongside the roles above",
  clients: [
    { name: "Squirrel Wallet", years: "2025", note: "Social media" },
    { name: "Peanut.io", years: "2024", note: "Social media" },
    { name: "Blocklabs", years: "2023–24", note: "Social media for SMOG token and Best Wallet" },
  ],
};

/** Rows of the block-explorer panel in the hero. */
export const HERO_PANEL = {
  block: "#001",
  title: "RealFi · Head of Marketing",
  rows: [
    { label: "Since", value: "Apr 2026" },
    { label: "Network", value: "Cardano · EVM" },
    { label: "Uptime", value: "9 yrs · fintech, Web3, AI" },
  ],
  /** Where the current figure can be checked; the card itself shows the confirmed month-one number. */
  sources: [{ label: "Live TVL · Token Terminal", href: REALFI_TVL_SOURCE.href }] as SourceLink[],
};

/** A short talking video with its original sound. Cues are [start, end, text] in seconds. */
export type Talk = {
  id: string;
  label: string;
  title: string;
  note: string;
  src: string;
  poster: string;
  posterAlt: string;
  cues: [number, number, string][];
};

export const SPEAKING = {
  label: "ON STAGE · ON THE FLOOR",
  heading: "Speaking & events",
  feature: {
    set: IMAGES.speakingPanel,
    alt: "Rob Spitz on stage with three other panellists at ETHDenver, in front of a slide reading Building the Future of DeFi: Ecosystem Growth Strategies",
    caption:
      "PANEL · Building the Future of DeFi: Ecosystem Growth Strategies · ETHDenver · with Aleo, PayPal and OG Labs",
  },
  floor: {
    set: IMAGES.kolzBooth,
    alt: "Rob Spitz talking with a visitor at the KOLZ booth",
    caption: "Working the floor at the KOLZ booth",
  },
  talksLabel: "On record · sound on",
  talks: [
    {
      id: "ethdenver-panel",
      label: "ETHDENVER · PANEL · 0:48",
      title: "Introducing Pondo on stage",
      note: "My intro on the Building the Future of DeFi panel, as Pondo's head of marketing.",
      src: panelVideo.url,
      poster: panelPoster.url,
      posterAlt:
        "Rob Spitz holding a microphone on the ETHDenver panel, seated between two other panellists",
      cues: [
        [0, 3.4, "I'm the head of marketing for Pondo,"],
        [3.5, 6, "so I'm the idiot that keeps losing the fish."],
        [6.1, 8.4, "I don't know if you've seen it around the last few days –"],
        [8.5, 10.6, "there's fish everywhere. That's my fault."],
        [11.5, 14.1, "My role is to bring brand awareness to Pondo:"],
        [14.2, 17.7, "let people know who we are, what we're doing, what liquid staking is."],
        [17.9, 20.6, "Trying to get Pondo everywhere, which is why"],
        [20.7, 23.3, "there's stickers everywhere, there's posters everywhere,"],
        [23.4, 25.3, "there's loads of stuff we've been doing at ETHDenver."],
        [25.4, 29.7, "And yeah, trying to just grow and get as much as possible."],
        [29.8, 33.2, "I'm fairly new to the role, but this is just the start."],
        [33.3, 35.3, "This is our practice run for basically being"],
        [35.4, 38.9, "the biggest fish people in the world."],
        [39.3, 42.8, "And I don't even like fish to eat,"],
        [42.9, 46, "so that's why I have to keep protecting the one that's alive."],
        [47.3, 48.6, "Thank you very much."],
      ],
    },
    {
      id: "kolz-pitch",
      label: "KOLZ × SENSAY BOOTH · 0:42",
      title: "KOLZ in 40 seconds",
      note: "The pitch I gave to camera at the KOLZ and Sensay booth.",
      src: kolzVideo.url,
      poster: kolzPoster.url,
      posterAlt:
        "Rob Spitz speaking to camera in front of a KOLZ banner reading AI Layer for Influencer Marketing",
      cues: [
        [0, 1.9, "Hi, I'm Rob."],
        [2, 3.9, "I'm leading the socials at KOLZ."],
        [4, 4.7, "What is KOLZ?"],
        [4.8, 8.1, "Well, KOLZ implements Sensay's incredible technology"],
        [8.2, 10.2, "that makes lifelike human replicas,"],
        [10.3, 12.2, "and we apply that to influencers"],
        [12.3, 15.3, "and KOLs – key opinion leaders within the industry."],
        [15.4, 16.1, "Why?"],
        [16.2, 19.9, "Well, we want to give people access to that 24/7 alpha."],
        [20, 22.1, "They're able to subscribe"],
        [22.2, 26.2, "and able to speak to their favourite influencers whenever they want,"],
        [26.3, 30.4, "find all the information and advice that they could possibly need"],
        [30.5, 33.5, "at any time, at any point."],
        [33.6, 36.9, "The KOLs will replicate exactly as that KOL would in real life."],
        [
          37,
          41.2,
          "That's the power of Sensay's technology, and why we're building KOLZ on top of it.",
        ],
      ],
    },
  ] satisfies Talk[],
  events: [
    { name: "ETHDenver", role: "SPEAKER" },
    { name: "TOKEN2049 Singapore", role: "ORGANISER" },
    { name: "DevCon", role: "EVENTS" },
    { name: "Solana Breakpoint", role: "EVENTS" },
    { name: "Avalanche Summit", role: "EVENTS" },
  ],
  note: "Open to speaking on Web3 growth, RWA marketing and community building.",
};

export type Testimonial = {
  /** Full recommendation text; a blank line starts a new paragraph. */
  quote: string;
  name: string;
  title: string;
  relation: string;
  /** Id of the timeline block this recommendation is about; it is also quoted there. */
  block?: string;
  /** One of the few recommendations the short homepage view shows. */
  skim?: true;
  /** A light-hearted quote from family: full view only, placed last, never in the career file or assistant. */
  personal?: true;
};

/** Add a new recommendation by appending an entry; the carousel adapts on its own. */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I first met Rob while working for MTR Labs where he led the marketing on Amulet while I led the marketing on InsurAce. When I started my own AI business Sensay, I fought hard to have Rob join me while doing other roles. I gave him responsibilities with KOLZ where he helped turnaround a failing product to a successful TGE in only 3 weeks and also $DGAF.ai during a brief launch period.",
    name: "Dan Thomson",
    title: "CEO, Sensay",
    relation: "BROUGHT ROB INTO SENSAY · KOLZ",
    block: "002",
    skim: true,
  },
  {
    quote:
      "Rob worked independently on Pondo in Europe while the rest of the team continued to build. He ran the marketing and came up with some really creative campaigns including our shenanigans at ETHDenver with Phil the Fish. We utilised him to finally launch Privacy Pride successfully, out-minting other zkNFTs.",
    name: "Arjun Padmajan",
    title: "Demox Labs / Pondo",
    relation: "WORKED WITH ROB AT PONDO",
    block: "003",
    skim: true,
  },
  {
    quote:
      "Rob is a versatile marketer who can adapt depending on needs. For KOLZ his creativity pushed us through and he was always on top of latest trends",
    name: "Clare Rennie",
    title: "CEO, KOLZ",
    relation: "WORKED WITH ROB AT KOLZ",
    block: "002",
    skim: true,
  },
  {
    quote:
      "The time I spent working with Rob was a true pleasure. He joined the company when the morale of the market and social media network was at an all time low. Somehow he succeeded in winning over a very jaded and disillusioned market and to change it into a group that became positive and supportive of the company as their product development was delayed. He was also remarkable in being able to do this in two foreign cultures in Japan and China! Rob quickly became the key interface between the company and the market via social media and showed an innate ability to give his followers what they need with clear and strategic communication. Well done Rob, you were a star! Anyone will be lucky to have you on their team.",
    name: "Rosalyn Charlton",
    title: "VP Software Engineering",
    relation: "MANAGED ROB DIRECTLY · HEROTOKEN / RAISE",
    block: "006",
    skim: true,
  },
  {
    quote:
      "Having worked with Rob for almost a year, it was easy to see his talents with regards to PR, Communication, Analytics and Content Creation. He has been able to turn pretty dull and technical topics into easy-to-read material. It was a pleasure to work and collaborate with him.",
    name: "Raul Vallespin",
    title: "Senior Software Engineer",
    relation: "WORKED WITH ROB ON THE SAME TEAM",
  },
  {
    quote:
      "I had the pleasure of working with Rob for a year. His commitment, loyalty, and drive set him apart from the typical employee. Not only is he a talented writer, relationship builder, and brand representative, his sense of humor makes him a joy to work with.",
    name: "Nathaniel Dolan",
    title: "BDM and Finance Officer",
    relation: "WORKED WITH ROB ON THE SAME TEAM",
  },
  {
    quote:
      "Rob has great communications skills, and delivery. Efficient and well organized person. Very trustful person to be in your company",
    name: "Sunil Bhardwaj",
    title: "Founder & CEO",
    relation: "MANAGED ROB DIRECTLY",
  },
  {
    quote:
      "Working with Rob was a great experience.\n\nHe has the perfect skills to manage the marketing campaigns of every single project. He has capability to bring brilliant ideas onto the table and develop them from scratch.\n\nI've been delighted to work with him. He's a strong team player, and his kindness makes the work days easier.",
    name: "Alvaro Gomez Ruano",
    title: "Software Engineer & CTO",
    relation: "WORKED WITH ROB ON THE SAME TEAM",
  },
  {
    quote:
      "I don't understand what Rob does, I ask him but I don't really get it. I like the website though.",
    name: "Barbara Spitz",
    title: "Rob's mum",
    relation: "FAMILY",
    personal: true,
  },
];

/** Seconds each testimonial stays before the carousel moves on. */
export const TESTIMONIAL_INTERVAL_MS = 6000;

export const ABOUT = {
  label: "WALLET OWNER",
  heading: "Hi, I'm Rob.",
  avatar: {
    set: IMAGES.avatar,
    alt: "Illustrated portrait of Rob Spitz in a black t-shirt against a purple background",
  },
  /** Read by Ask my wallet and the Markdown profile, not shown on the homepage. */
  paragraphs: [
    "I'm a marketer from Manchester, now based in Barcelona, and I've spent 9 years across fintech, Web3 and AI.",
    "I've launched tokens, built communities from zero to a 150k+ peak in 2024, led teams across three continents and stood on stages from Denver to Singapore. Today I lead marketing at RealFi, a Cardano-native RWA stablecoin protocol.",
    "What I'm best at: turning complicated products into stories people actually get, and building communities that stick around after launch day.",
    "Beyond Web3, I've led social media for MUJSC since October 2025. The club is officially endorsed by Manchester United and has welcomed 400+ members since it was founded. Football isn't just a personal passion — it's another community I help build and engage.",
    "Outside work, I organise grassroots and charity football.",
  ],
  /** Languages only: the degree is on the downloadable CV, not the site (Rob's choice). */
  facts: ["ENGLISH · NATIVE", "SPANISH · FLUENT"],
  /** Stated once, plainly, beside where Rob is based. Never framed as availability. */
  location: "Based in Barcelona",
  citizenship: "Austrian citizen (EU)",
  communityRole: {
    label: "COMMUNITY LEADERSHIP",
    organisation: "MUJSC · Manchester United–endorsed",
    title: "Social Media Lead",
    since: "October 2025",
    members: 400,
    summary:
      "I lead MUJSC's socials, connecting a football community of 400+ members since the club was founded. Officially endorsed by Manchester United.",
  },
};

export const CONTACT = {
  label: "INITIATE TRANSACTION",
  heading: "Let's build something.",
  sub: "Leading marketing at RealFi. Always up for a good conversation about launches, growth and what comes next.",
};

/** "Ask my wallet" chat on the homepage. */
export const ASK = {
  label: "QUERY THE CHAIN",
  heading: "Ask my wallet",
  sub: "An AI assistant that answers from my CV and case studies. It can get things wrong, so check anything important with me.",
  placeholder: "ask about my work…",
  /** Question chips under the terminal, so nobody faces a blank box. A tap asks the question. */
  suggestions: [
    "What did Rob achieve at RealFi?",
    "Has he managed teams?",
    "What evidence backs his numbers?",
    "Is he more than a crypto marketer?",
  ],
  /**
   * Rob's own answers to hard questions, in his words. The assistant may use them even though
   * they are not shown on a page.
   */
  onRecord: [
    {
      topic: "Biggest failure, or something that did not go to plan",
      answer:
        "I usually have a contingency, so things rarely fail outright. A recent one that didn't go to plan: I organised a side event where 500+ people signed up and only 15 turned up, mainly because of the location and how many other events were on at the same time. I don't see failure, I see learning opportunities. When something doesn't go to plan, I iterate fast.",
    },
    {
      topic: "Management style",
      answer:
        "I take a solution-first approach: understand the bottlenecks and hindrances, catch them early and keep the team moving forward. I listen to what each person needs and try to give them the best environment to shine. Being honest and transparent helps create a solid team.",
    },
    {
      topic: "The win Rob is proudest of, and why",
      answer:
        "Most recently, rebuilding the RealFi website. I had no web design or build experience, but AI enabled me to complete it myself in a short period. Previously, a RealFi website change took three months and a full team; this time it was just me and AI.",
    },
    {
      topic: "Why hire Rob over a marketer from outside crypto",
      answer:
        "I know how to think in multiple ways. Working through crypto's volatility has taught me to build more resilient marketing, rather than relying on tactics that only work when the market is good.",
    },
    {
      topic: "What Rob is open to next",
      answer:
        "The right project, where I can make a real difference. I'm happy to have a relaxed conversation when something looks like a strong fit.",
    },
  ],
  /** Shown above the list of source kinds beside the terminal. */
  sourceNote: "Every answer ends by saying what it rests on:",
  /**
   * The kinds of source an answer can rest on. The assistant names the ones it used, so a
   * reader can tell linked evidence from Rob's CV and from a colleague's words.
   */
  sourceKinds: [
    {
      name: "Evidence linked",
      short: "a figure with public evidence you can open",
      rule: "a figure with public evidence beside it that anyone can open",
    },
    {
      name: "Rob's CV",
      short: "on his CV and this site; he can walk you through it",
      rule: "stated on Rob's CV, this site or in his own answers, with no public link on record; Rob can walk through it on a call",
    },
    {
      name: "Recommendation",
      short: "what a named colleague wrote about him",
      rule: "what a named colleague wrote about Rob in a recommendation; their words, not a measured result",
    },
    {
      name: "Not on record",
      short: "not covered here; best asked on a call",
      rule: "not covered by these facts, or only partly; it needs clarifying with Rob on a call",
    },
  ] as const,
  /** Longest question a visitor can send, in characters. */
  maxQuestionLength: 400,
  /** How many earlier messages are sent along for context. */
  maxHistory: 12,
};

/** Recruiter page at /cv. */
export const CV_PAGE = {
  label: "RECRUITER VIEW",
  heading: "Rob Spitz",
  role: "Head of Marketing · Barcelona",
  summary:
    "9 years taking products from zero to launch and growing them across fintech, Web3 and AI: product launches, go-to-market, community and partnerships. Currently leading marketing at RealFi, a Cardano-native RWA stablecoin protocol.",
  /** Heading over the role list. Rob does not want to look like he is actively job hunting. */
  fitLabel: "Best fit",
  openTo: ["Head of Marketing"],
  openToNote: "Making complex financial products simple: stablecoins and RWA, fintech, Web3 and AI",
  workStyle: "REMOTE PREFERRED",
  calendlyUrl: "https://calendly.com/rspitzy-c2rz",
  /** How many of the newest roles the summary lists. */
  recentRoles: 4,
};

/** Where a "PROOF →" link leads: a case study page or a block of the experience timeline. */
export type ProofLink = { label: string } & ({ study: string } | { block: string });

export type ProcessStep = { step: string; title: string; copy: string; proofs: ProofLink[] };

/** "How I run marketing" on the homepage. */
export const PROCESS: {
  label: string;
  heading: string;
  intro: string;
  steps: ProcessStep[];
  /** Slug of the article the button under the steps opens. */
  article: string;
} = {
  label: "THE PROTOCOL · HOW I THINK",
  heading: "How I run marketing",
  intro:
    "Every launch is different. The way I approach them isn't. Five steps I've refined over 9 years and 7 launches.",
  steps: [
    {
      step: "01",
      title: "Story before noise",
      copy: "Before a single post goes out, I nail the narrative: what this is, who it's for, and why it matters in one sentence a non-crypto person would understand. If people can't explain it to a friend, no amount of reach will save the launch.",
      proofs: [{ label: "RealFi website case study", study: "realfi-website" }],
    },
    {
      step: "02",
      title: "Build the crowd before launch day",
      copy: "Launches don't create communities; they reveal them. I build early with testnets, gamified onboarding, quests and ambassador programmes, so there's a real crowd ready on day one.",
      proofs: [
        { label: "Pondo case study", study: "pondo" },
        { label: "RealFi launch case study", study: "realfi-launch" },
      ],
    },
    {
      step: "03",
      title: "Borrow trust, not just reach",
      copy: "New protocols haven't earned trust yet, so I borrow it – from partners, KOLs and ecosystem leaders who actually fit the product. I pick creators for relevance to the audience, not follower count.",
      proofs: [{ label: "KOLZ timeline block", block: "002" }],
    },
    {
      step: "04",
      title: "Measure what actually matters",
      copy: "Impressions are easy to buy. I track what proves the product is working: TVL, active wallets, retention and cost per retained user. Every campaign has to earn its place in those numbers.",
      proofs: [{ label: "RealFi launch case study", study: "realfi-launch" }],
    },
    {
      step: "05",
      title: "Keep them after the hype",
      copy: "The real work starts after launch. Consistent content, live community programmes and events keep people around when the market turns – that's how a community lasts through a bear market.",
      proofs: [{ label: "Amulet case study", study: "amulet" }],
    },
  ],
  article: "why-launches-fade",
};

/** Where a command leads: a page, a homepage section or an outside link. */
/** What Rob covers, each capability tied to the projects that show it. */
export type Capability = {
  name: string;
  /** The heading it sits under; one of `CAPABILITIES.groups`. */
  group: string;
  copy: string;
  proofs: ProofLink[];
};

export const CAPABILITIES: {
  label: string;
  heading: string;
  intro: string;
  /** The five headings, in the order shown. */
  groups: string[];
  items: Capability[];
} = {
  label: "CAPABILITY MAP · WHAT I CAN DO",
  heading: "More than a crypto marketer",
  intro:
    "Web3 is where the proof is, not the limit of what I do. Every capability below links to the project that shows it.",
  groups: [
    "Marketing leadership",
    "Go-to-market and launches",
    "Growth and commercial measurement",
    "Team and agency leadership",
    "Product, brand and AI execution",
  ],
  items: [
    {
      name: "Go-to-market & launches",
      group: "Go-to-market and launches",
      copy: "Launches taken from testnet to mainnet and from presale to token launch.",
      proofs: [
        { label: "RealFi · testnet to mainnet", study: "realfi-launch" },
        { label: "KOLZ · presale to TGE", block: "002" },
        { label: "Hero · token sale launch", block: "006" },
      ],
    },
    {
      name: "Growth & measurement",
      group: "Growth and commercial measurement",
      copy: "I track what proves a product is working: deposits, active users, retention and revenue.",
      proofs: [
        { label: "RealFi · deposits and active wallets", study: "realfi-launch" },
        { label: "Pondo · community growth and staked Aleo", study: "pondo" },
        { label: "Swyg · revenue and paid acquisition", block: "005" },
      ],
    },
    {
      name: "Community",
      group: "Marketing leadership",
      copy: "Communities built before launch day and kept after the hype.",
      proofs: [
        { label: "Amulet · community from zero (2024 peak)", study: "amulet" },
        { label: "Pondo · ambassador programmes", study: "pondo" },
        { label: "Globatalent · social communities", block: "007" },
      ],
    },
    {
      name: "Partnerships & creators",
      group: "Go-to-market and launches",
      copy: "Co-marketing, grants and creators chosen for fit with the audience, not follower count.",
      proofs: [
        { label: "RealFi · co-marketing and a Cardano grant", study: "realfi-launch" },
        { label: "KOLZ · KOL network on X and Telegram", block: "002" },
        { label: "Globatalent · pro footballer activations", block: "007" },
      ],
    },
    {
      name: "PR & media",
      group: "Marketing leadership",
      copy: "Launch communications, press relationships and PR agency management.",
      proofs: [
        { label: "Hero / Raise · launch PR and merger comms", block: "006" },
        { label: "RealFi · PR and media relationships", study: "realfi-launch" },
        { label: "Globatalent · PR and content", block: "007" },
      ],
    },
    {
      name: "Brand, story & web",
      group: "Product, brand and AI execution",
      copy: "Positioning a non-specialist can repeat, carried through to naming and the website itself.",
      proofs: [
        { label: "RealFi · realfi.co and the USDrf naming", study: "realfi-website" },
        { label: "KOLZ · brand tone and content strategy", block: "002" },
      ],
    },
    {
      name: "Events & speaking",
      group: "Marketing leadership",
      copy: "Side events, booths and stages across Asia, Europe, LATAM and the US.",
      proofs: [
        { label: "Amulet · TOKEN2049, DevCon, Breakpoint", study: "amulet" },
        { label: "RealFi · TOKEN2049 Singapore events", block: "001" },
        { label: "Pondo · ETHDenver panel", study: "pondo" },
      ],
    },
    {
      name: "Team & agency leadership",
      group: "Team and agency leadership",
      copy: "Hiring, setting goals and running in-house teams alongside agencies.",
      proofs: [
        { label: "Amulet · hiring, OKRs and KPIs", study: "amulet" },
        { label: "RealFi · team of two plus PR and growth agencies", study: "realfi-launch" },
        { label: "Hero / Raise · team leadership", block: "006" },
      ],
    },
    {
      name: "Product & AI",
      group: "Product, brand and AI execution",
      copy: "I ship product as well as promote it, and use AI to do it faster.",
      proofs: [
        { label: "RealFi · realfi.co built solo with AI", study: "realfi-website" },
        { label: "Swyg · changed the product direction", block: "005" },
        { label: "Pondo · Ito, top 5 on Product Hunt", study: "pondo" },
      ],
    },
  ],
};

/** Earlier results that have no case study, shown as one small row under the case studies in the full view. */
export const ARCHIVE_PROOF: {
  label: string;
  /** `line` repeats what the role's timeline block already says; the link opens that block. */
  items: { block: string; line: string }[];
} = {
  label: "MORE PROOF FROM THE ARCHIVE",
  items: [
    { block: "005", line: "10x revenue in 3 months" },
    { block: "002", line: "3-week turnaround to TGE" },
    { block: "006", line: "$30M+ raised in 12 hours" },
    { block: "007", line: "$15M raised, $100M peak market cap" },
  ],
};

/** Rob's career as a Markdown file, and the buttons that hand it to a visitor's own AI. */
export const ASK_YOUR_AI = {
  label: "ROBSPITZ.MD",
  heading: "Or ask your own AI",
  sub: "My whole career as one Markdown file, written for AI assistants. Open it in yours and ask whatever you like.",
  /** Where the file is served. */
  path: "/robspitz.md",
  prompt: `Read ${SITE_URL}/robspitz.md and tell me who Rob Spitz is and what he has delivered. Use only what the file says, link the evidence it gives, then ask what I'd like to know next.`,
  /** Each assistant opens a new chat with the prompt appended to this address. */
  assistants: [
    { name: "ChatGPT", newChat: "https://chatgpt.com/?q=" },
    { name: "Claude", newChat: "https://claude.ai/new?q=" },
  ],
  copy: "Copy prompt",
  copied: "Copied",
  view: "View the file",
  fallback: "If your AI can't open links, download the file and attach it.",
  /** Link under the buttons in the quick-skim view, to the assistant on the full site. */
  filename: "robspitz.md",
};

export type CommandTarget =
  | { path: "/cv" | "/beyond-the-cv" }
  | { section: string }
  | { href: string }
  | { action: "play" | "launch-day" | "goldenballs" | "80s" };

export type Command = {
  name: string;
  hint: string;
  to: CommandTarget;
  hidden?: true;
  /** Hidden and also left out of the Easter eggs row: found only by typing its name. */
  unlisted?: true;
  /** Earlier names that still run the command but are never listed. */
  aliases?: string[];
};

/** The terminal-style command bar that opens when a visitor presses "/". */
export const COMMAND_BAR = {
  label: "ROB.SH · COMMAND BAR",
  empty: "Command not found. Try /cv, /book-call or /proof.",
  /** Shown under the list so the Easter eggs get found. */
  eggsHint: "Easter eggs",
  commands: [
    { name: "cv", hint: "Open the CV page", to: { path: "/cv" } },
    { name: "book-call", hint: "Book a call with me", to: { href: CV_PAGE.calendlyUrl } },
    { name: "proof", hint: "Jump to the results and their evidence", to: { section: "proof" } },
    { name: "work", hint: "See the case studies", to: { section: "work" } },
    {
      name: "beyond",
      // The page's old name still works when typed in full.
      aliases: ["off-chain"],
      hint: "Beyond the CV: the person behind it",
      to: { path: "/beyond-the-cv" },
    },
    { name: "contact", hint: "Get in touch", to: { section: "contact" } },
    { name: "email", hint: `Write to ${CONTACT_EMAIL}`, to: { href: `mailto:${CONTACT_EMAIL}` } },
    {
      name: "bull-run",
      aliases: ["play"],
      hint: "Bull Run · hidden mini-game",
      to: { action: "play" },
      hidden: true,
    },
    {
      name: "launch-day",
      hint: "Launch Day · 10 days, one budget",
      to: { action: "launch-day" },
      hidden: true,
    },
    {
      name: "goldenballs",
      hint: "Split or steal · play against me",
      to: { action: "goldenballs" },
      hidden: true,
    },
    {
      name: "80s",
      hint: "80s mode · on / off",
      to: { action: "80s" },
      hidden: true,
      unlisted: true,
    },
  ] satisfies Command[] as Command[],
};

/** A flip-over photo in the loose-photos part of Beyond the CV. `image: null` shows an empty frame. */
export type Polaroid = {
  id: string;
  caption: string;
  /** Short line on the back. */
  line: string;
  image: { set: ImageSet; alt: string; position?: string; fit?: "cover" | "contain" } | null;
  /** Degrees the photo is tilted by in the stack. */
  tilt: number;
};

export const OFF_CHAIN: {
  cards: Polaroid[];
  nfts: {
    label: string;
    heading: string;
    line: string;
    items: { id: string; caption: string; credit: string; image: ImageSet; alt: string }[];
  };
  video: { title: string; line: string; url: string; poster: string; captions: string };
} = {
  cards: [
    {
      id: "tech",
      caption: "Early adopter",
      line: "Always curious about what's next. Apple Vision Pro included — I like trying new tech, not just reading about it.",
      image: {
        set: IMAGES.visionPro,
        alt: "Rob trying Apple Vision Pro outdoors",
        position: "50% 70%",
      },
      tilt: -6,
    },
    {
      id: "football",
      caption: "Match days",
      line: "Stockport County with my nephew. Huge County and Man Utd fan — I also lead socials for MUJSC, officially endorsed by Manchester United.",
      image: { set: IMAGES.stockportFamily, alt: "Rob and his nephew at a Stockport County match" },
      tilt: 4,
    },
    {
      id: "drawing",
      caption: "Pen & paper",
      line: "Always doodling and drawing. This one's Eric Cantona — football finds its way into the sketchbook too.",
      image: {
        set: IMAGES.cantonaDoodle,
        alt: "Rob's pencil drawing of Eric Cantona in a Manchester United shirt",
        fit: "contain",
      },
      tilt: -3,
    },
    {
      id: "dogs",
      caption: "Dog sitter",
      line: "Frequently found dog-sitting friends' dogs. Excellent company, terrible colleagues.",
      image: { set: IMAGES.dogSitting, alt: "Rob cuddling a friend's dog" },
      tilt: 7,
    },
    {
      id: "travel",
      caption: "On the road",
      line: "iPad packed. In four years: Morocco, Serbia, the USA, Singapore, Mexico, Dubai, Germany and more. Always up for somewhere new.",
      image: {
        set: IMAGES.ipadTravels,
        alt: "Rob using his iPad beneath a palm tree while travelling",
        position: "50% 70%",
      },
      tilt: -5,
    },
    {
      id: "music",
      caption: "On repeat",
      line: "Huge music fan. Meeting Netta was definitely a photo-worthy moment.",
      image: { set: IMAGES.nettaMusic, alt: "Black-and-white selfie of Rob with Netta" },
      tilt: 5,
    },
    {
      id: "cavern",
      caption: "The Cavern Club",
      line: "A music pilgrimage to Liverpool. Had to be done.",
      image: {
        set: IMAGES.cavernClub,
        alt: "Rob in a pink beanie outside the Cavern Club in Liverpool",
        position: "70% 50%",
      },
      tilt: -4,
    },
    {
      id: "boat",
      caption: "Skipper",
      line: "Got my boat licence. Happy to take the wheel, on water as well as on launches.",
      image: {
        set: IMAGES.boatLicence,
        alt: "Rob steering a small boat along a sunny coastline",
        position: "50% 20%",
      },
      tilt: 6,
    },
    {
      id: "habonim",
      caption: "Volunteer days",
      line: "I used to volunteer for Habonim Dror. Still the best training in running a crowd.",
      image: {
        set: IMAGES.habonimDror,
        alt: "A younger Rob in a blue Habonim Dror shirt, hugged by a friend in a field",
      },
      tilt: -6,
    },
    {
      id: "soho",
      caption: "Soho House",
      line: "Member of Soho House. The photo booth gets plenty of use.",
      image: {
        set: IMAGES.sohoHouse,
        alt: "A pile of black-and-white Soho House photo booth strips of Rob with friends",
      },
      tilt: 3,
    },
    {
      id: "mini",
      caption: "Mini me",
      line: "Yes, that's a 3D-printed me. Smaller, but just as opinionated about launches.",
      image: {
        set: IMAGES.miniFigure,
        alt: "A small 3D-printed figure of Rob standing on a shelf",
        position: "50% 30%",
      },
      tilt: -3,
    },
  ],
  nfts: {
    label: "WALLET ARCHIVE",
    heading: "The NFT collection.",
    line: "MetaBears, the collection I launched at Amulet, alongside other pieces I've owned.",
    items: [
      {
        id: "metabear-samurai",
        caption: "MetaBears",
        credit: "Launched at Amulet",
        image: IMAGES.metabearSamurai,
        alt: "MetaBears NFT: magenta bear in samurai clothes with a crab hat",
      },
      {
        id: "metabear-unicorn",
        caption: "MetaBears",
        credit: "Launched at Amulet",
        image: IMAGES.metabearUnicorn,
        alt: "MetaBears NFT: smiling yellow bear with a blue unicorn horn",
      },
      {
        id: "metabear-mage",
        caption: "MetaBears",
        credit: "Launched at Amulet",
        image: IMAGES.metabearMage,
        alt: "MetaBears NFT: blue bear with a spell book and shield in a desert",
      },
      {
        id: "dog",
        caption: "From my collection",
        credit: "Previously owned",
        image: IMAGES.nftDog,
        alt: "NFT artwork of a white dog in a suit against a magenta background",
      },
      {
        id: "visor",
        caption: "From my collection",
        credit: "Previously owned",
        image: IMAGES.nftVisor,
        alt: "NFT portrait wearing a reflective pink visor",
      },
    ],
  },
  video: {
    title: "Before the launches: Goldenballs.",
    line: "Yes, I was a contestant. Yes, there's a clip. And yes, someone gave it the Curb Your Enthusiasm ending.",
    url: goldenballsVideo.url,
    poster: IMAGES.goldenballsStill.webp.at(-1)!.url,
    // Only the words that can be heard; the rest of the clip is music.
    captions: "/captions/goldenballs.vtt",
  },
};

/** The hidden mini-game, started with /bull-run (or its old name, /play) in the command bar. */
export const LAUNCH_RUNNER = {
  label: "HIDDEN BLOCK · MINI-GAME",
  title: "Bull Run",
  how: "Run my career, one role per stage. Jump the rug-pulls, duck the FUD, grab users, TVL and power-ups, then outlast each boss.",
  controls: "Space or tap to jump · ↓ or swipe down to duck · P to pause",
  /** One stage per role, in career order. `color` is a CSS token read by the canvas. */
  stages: [
    { company: "Globatalent", era: "2017", boss: "ICO sceptics", color: "--stage-globatalent" },
    { company: "Amulet", era: "2021", boss: "FUD whale", color: "--stage-amulet" },
    { company: "Pondo", era: "2024", boss: "Paper hands", color: "--stage-pondo" },
    { company: "RealFi", era: "2026", boss: "Testnet farmers", color: "--stage-realfi" },
  ],
  /** Power-ups from the playbook: the letter drawn on the pickup, its name and what it does. */
  powerUps: {
    kol: { mark: "K", name: "KOL boost", effect: "double score for 6 seconds" },
    airdrop: { mark: "A", name: "Airdrop", effect: "+5 users at once" },
    pr: { mark: "PR", name: "PR spike", effect: "shrugs off the next hit" },
    raid: { mark: "R", name: "Community raid", effect: "clears every rug-pull and FUD on screen" },
  },
  /** Shared leaderboard: the ten best saved runs from every visitor. */
  leaderboard: {
    title: "Leaderboard · top 10",
    nameLabel: "Your tag",
    placeholder: "satoshi",
    hint: "3–12 letters, numbers or underscores. Shown publicly on the leaderboard.",
    save: "Save to leaderboard",
    saving: "Saving…",
    saved: "Saved. Your run is on the chain.",
    failed: "Your score could not be saved. Try again.",
    loading: "Syncing leaderboard…",
    empty: "No runs saved yet. Be the genesis block.",
    unavailable: "The leaderboard is unavailable right now.",
  },
  share: (r: { score: number; users: number; tvl: string; stage: string; bosses: number }) =>
    `I scored ${r.score} on Rob Spitz's Bull Run: reached ${r.stage}, beat ${r.bosses} ${r.bosses === 1 ? "boss" : "bosses"}, ${r.users} ${r.users === 1 ? "user" : "users"} and $${r.tvl}M TVL before I got rugged. Beat it:`,
};

/** The hidden Split or Steal game, started with /goldenballs in the command bar. */
/**
 * Copy for the hidden Launch Day game. Every `quote` under `takes` and `closing` is a sentence
 * already on this site, in "How I run marketing" or the answer about what didn't go to plan
 * (tested), so the game never puts new words in Rob's mouth.
 */
export const LAUNCH_DAY = {
  label: "HIDDEN BLOCK · LAUNCH DAY",
  title: "Launch Day",
  intro:
    "You're Head of Marketing. You have a budget of 100 and 10 days until launch. Pick one move a day. Things will happen that you didn't plan.",
  meters: { crowd: "Crowd", trust: "Trust", reach: "Reach" },
  metersNote: "Crowd counts most, then trust, then reach.",
  moves: {
    story: { name: "Nail the story", line: "Makes every later move worth more." },
    testnet: { name: "Testnet campaign", line: "Builds the crowd before launch." },
    quests: { name: "Quests and ambassadors", line: "Crowd, with a little trust." },
    partners: { name: "Partner co-marketing", line: "Borrowed trust." },
    kols: { name: "KOL campaign", line: "Reach. Works better with a story." },
    pr: { name: "PR push", line: "Reach and trust." },
    sideEvent: { name: "Side event", line: "Crowd and trust, if people turn up." },
    contingency: { name: "Hold a contingency", line: "Halves the next thing that goes wrong." },
    measure: { name: "Check the numbers", line: "Free. Your next move is worth more." },
  },
  events: {
    noShow: "500 signed up. 15 turned up. Wrong location, and too many other events on.",
    marketDip: "The market turned red overnight. Nobody is reading announcements.",
    rivalLaunch: "A bigger launch landed in the same week.",
    kolMismatch: "Big follower counts, wrong audience. The posts went nowhere.",
    questsSpread: "The quests got passed round the group chats.",
    partnerRepost: "A partner shared it with their own community.",
    pressPickup: "A second outlet picked the story up.",
  },
  cushioned: "Your contingency took half the hit.",
  quietDay: "Nothing else happened. Enjoy it.",
  firstDay: "Pick your first move.",
  tiers: {
    strong: "Strong launch",
    solid: "Solid launch",
    soft: "Soft launch",
    quiet: "Quiet launch",
  },
  takeHeading: "What I'd do",
  takes: {
    flop: {
      lead: "Your side event flopped. Mine did too.",
      quote:
        "I organised a side event where 500+ people signed up and only 15 turned up, mainly because of the location and how many other events were on at the same time. I don't see failure, I see learning opportunities. When something doesn't go to plan, I iterate fast.",
    },
    contingency: {
      lead: "You never held a contingency.",
      quote: "I usually have a contingency, so things rarely fail outright.",
    },
    story: {
      lead: "You didn't start with the story.",
      quote:
        "Before a single post goes out, I nail the narrative: what this is, who it's for, and why it matters in one sentence a non-crypto person would understand.",
    },
    crowd: {
      lead: "There was no crowd waiting on day one.",
      quote: "Launches don't create communities; they reveal them.",
    },
    kols: {
      lead: "The KOLs didn't fit.",
      quote: "I pick creators for relevance to the audience, not follower count.",
    },
    measure: {
      lead: "You never checked the numbers.",
      quote:
        "Impressions are easy to buy. I track what proves the product is working: TVL, active wallets, retention and cost per retained user.",
    },
  },
  clean: "Not much I'd change.",
  closing: { lead: "And then:", quote: "The real work starts after launch." },
  again: "Run it again",
  methodLink: "How I run marketing",
};

export const GOLDENBALLS = {
  label: "HIDDEN BLOCK · SPLIT OR STEAL",
  title: "Split or steal?",
  intro:
    "I was a contestant on Goldenballs and never made it to the final, so this is my rematch. We both split: half each. One steals: they take the lot. Both steal: nobody gets a penny.",
  pots: [6200, 12400, 25000, 47250, 100150],
  /** What Rob says before the balls open. He may or may not mean it. */
  bluffs: [
    "I'm from Stockport. We don't steal. Split with me.",
    "I do marketing for a living, so obviously you can trust every word. I'm splitting.",
    "Look at this face. Would this face rug you?",
    "Seven launches and I've never rugged anyone. I'm not starting with you.",
    "If I steal, add me to your blocked list. I'm splitting.",
    "Half of something beats all of nothing. Split, shake hands, go for a pint.",
  ],
  reactions: {
    bothSplit: [
      "Proper. That's how partnerships work. Pint's on me.",
      "Trust confirmed on both sides. We'd work well together.",
    ],
    youStole: [
      "Wow. Rugged on my own website. Respect, but you're buying dinner.",
      "And I believed you. Welcome to the blocked list.",
    ],
    robStole: [
      "Sorry. It's a game show, not a DAO.",
      "First rule of marketing: check the proof, not the pitch.",
    ],
    bothStole: [
      "Two stealers, zero pot. A launch with no trust: everyone loses.",
      "We deserve each other. Nobody gets paid.",
    ],
  },
  verdicts: {
    bothSplit: "You both split",
    youStole: "You stole the lot",
    robStole: "Rob stole the lot",
    bothStole: "You both stole",
  },
  still: {
    set: IMAGES.goldenballsStill,
    alt: "A younger Rob grinning on the Goldenballs set, with golden balls in front of him",
  },
  clipLabel: "Watch the real thing",
  clipLine: "Me on Goldenballs, before I got voted off.",
};
