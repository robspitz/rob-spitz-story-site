// Point-of-view articles, one entry per /thinking/<slug> page.
import shareWholeDepartment from "@/assets/share/share-thinking-whole-marketing-department.jpg.asset.json";
import shareWrongProposition from "@/assets/share/share-thinking-wrong-proposition.jpg.asset.json";
import shareWhyLaunchesFade from "@/assets/share/share-thinking-why-launches-fade.jpg.asset.json";

import { REALFI_TVL_SOURCE, SOURCES, type ProofLink, type SourceLink } from "./site";

const META = "POINT OF VIEW · 3 MIN READ · ROB SPITZ";

export type Article = {
  slug: string;
  title: string;
  /** Monospace line under the title. */
  meta: string;
  /** Search and share description. */
  description: string;
  /** Link preview image (1200×630) carrying the title; remake it when the title changes. */
  shareImage: string;
  /** One string per paragraph; `{ heading }` starts a new part of the argument. */
  body: (string | { heading: string })[];
  /** The one line to take away, set apart at the end. */
  takeaway: string;
  /** Case studies and public pages behind the examples in the body. */
  proofs?: ProofLink[];
  sources?: SourceLink[];
};

export const ARTICLES: Article[] = [
  {
    slug: "why-launches-fade",
    shareImage: shareWhyLaunchesFade.url,
    title: "Why most Web3 launches fade in 30 days",
    meta: META,
    description:
      "Most Web3 launches don't fail on launch day. They fail a month later. Rob Spitz on launch marketing that builds a base, not a spike, with RealFi and Amulet.",
    body: [
      "Most Web3 launches don't fail on launch day. They fail about a month later, when the campaign ends, the KOL posts stop, the quests run out, and everyone who came for the incentives moves on to the next thing.",
      "I've seen it from the inside on seven launches, and the pattern is almost always the same: the team optimised for the wrong moment. They built a spike when they needed a base.",
      { heading: "A big number can mean very little" },
      "A spike looks great in a deck. Follower counts jump, impressions hit seven figures, the Discord fills up overnight. None of that tells you whether anyone will still care in week five.",
      "I learned that from one of my own side events. More than 500 people signed up. 15 turned up. The location was wrong and too many other events were on at the same time. I don't see that as a failure, I see a learning opportunity, and I iterated fast. But it stuck with me: the sign-ups were real, and they still weren't the room.",
      { heading: "Count the people who are really there" },
      "At RealFi we ran the testnet campaign before there was anything to buy. The target was 2,000 activated wallets. We finished on 3,195, with 23,591 farming wallets excluded from the count. Leaving the farmers in would have made a far bigger headline, and it would have told us nothing about who'd still be around at mainnet. RealFi then reached $5.6M deposited in its first month.",
      { heading: "A base takes longer than a campaign" },
      "Amulet is the other half of the argument. Its X account went from zero to 43k followers in eight months by January 2023, and the community peaked at 150k+ in 2024 across X, Discord and Telegram. No single launch-day push does that. Consistent content, community programmes and events do.",
      { heading: "What I do instead" },
      "So I build the other way round. I start with a story simple enough for a non-crypto person to repeat. I build the community on testnet, long before there is anything to buy. I choose partners and creators because their audience fits, not because their numbers are big. And I measure the things that compound: deposits, active wallets, people who come back.",
      "That's less exciting on launch day. It's a lot more exciting on day 30.",
      "Before you set a launch date, ask what will still be running on day 31: the content, the community programmes, the reasons to come back. Build those first, then work backwards to launch day.",
    ],
    takeaway:
      "Don't plan your launch around the moment you go live. Plan it around the month after. Launch day is only the first block. What matters is whether the chain keeps going.",
    proofs: [
      { label: "RealFi launch case study", study: "realfi-launch" },
      { label: "Amulet case study", study: "amulet" },
    ],
    // Amulet's first source is the X post showing the follower growth.
    sources: [REALFI_TVL_SOURCE, ...SOURCES.amulet.slice(0, 1)],
  },
  {
    slug: "whole-marketing-department",
    shareImage: shareWholeDepartment.url,
    title: "When you're the whole marketing department",
    meta: META,
    description:
      "Being the whole marketing department means knowing your capacity. Rob Spitz on running Pondo's work in sync with AI, partners and clear ownership.",
    body: [
      "At Pondo my title was Head of Marketing. In practice I was the head, the middle and the bottom of it. The rest of the team was in the USA and focused on other projects, so strategy, social, community, campaigns and events all landed on one desk. Mine.",
      "Plenty of marketers end up here, in start-ups of every kind. It's a good job. It's also a very easy job to do badly, because everything looks like your responsibility and nobody is there to tell you which part matters.",
      { heading: "Know what you can actually carry" },
      "Before Pondo I led a marketing team of 12+ at Amulet, and hired half of it myself. At Pondo the work still needed doing. There were just fewer people to do it.",
      "I didn't stop or put off other work to get Privacy Pride launched. I ran it in sync with everything else, because using AI gave me the capacity. That's an important distinction. Being on your own doesn't automatically mean you have to cut the plan in half. You do have to know whether you can actually deliver it.",
      { heading: "Find the one thing that's stuck" },
      "When I joined, Pondo had an NFT collection called Privacy Pride that hadn't shipped. That told me where to start. I built the go-to-market and the community around it, we launched it with Leo Wallet, and it became the first zkNFT collection on Aleo.",
      "The launch wasn't a separate job I could clear a space for. Social, community, campaigns and events were my responsibility too. The useful question wasn't what to abandon. It was how to keep that work moving together and get the collection out.",
      { heading: "Borrow hands" },
      "Being the whole department doesn't mean working alone. Leo Wallet was a partner with its own audience. The ambassador programmes I built gave the community a job to do, and engagement tripled.",
      "These days AI is part of that too. At RealFi I rebuilt the website myself, with AI and no web design or build experience. Before that, a website change there took three months and a full team.",
      { heading: "Keep the numbers few and honest" },
      "When you report on your own work, it's tempting to count whatever went up. I pick a small number of figures that show the product is being used, and I stick with them. At Pondo that was active testers on the Ito testnet, which passed 500, and the amount of Aleo staked, which grew 5x between my start and the sale.",
      { heading: "It's the same job with a team" },
      "The habit carries over when the team grows. Setting OKRs for a dozen people still means being clear about the work and accountable for the result. At RealFi I run a team of two with PR and growth agencies. More hands help, but somebody still has to own the whole picture.",
      "If you're hiring your first marketer, ask how they'll get the work done, not just which channels they'll use. What can they do themselves? Where do they need help? And what changes when the workload grows? A long plan is easy to write. Knowing you can deliver it is the harder part.",
    ],
    takeaway:
      "Being the whole department is about owning the work and knowing how you'll deliver it. AI can give you more capacity. It doesn't take the responsibility off your desk.",
    proofs: [
      { label: "Pondo case study", study: "pondo" },
      { label: "Amulet case study", study: "amulet" },
      { label: "RealFi website case study", study: "realfi-website" },
    ],
    sources: SOURCES.pondo.slice(0, 3),
  },
  {
    slug: "wrong-proposition",
    shareImage: shareWrongProposition.url,
    title: "More traffic won't fix the wrong proposition",
    meta: META,
    description:
      "Rob Spitz on SaaS positioning: why the offer matters more than traffic, and his decision at Swyg to sell candidates rather than AI tools to recruiters.",
    body: [
      "When growth stalls, marketing usually gets the same request: more traffic. More ads, more posts, more leads in at the top.",
      "Sometimes that's the right call. Often it isn't, because the problem isn't how many people are arriving. It's what they find when they get there.",
      { heading: "Cheap clicks are the easy part" },
      "At Swyg, a SaaS company, I ran ad campaigns aimed tightly at our ideal customer and got the cost per click down to $0.45. I was pleased with that. I still am.",
      "But a click is somebody being curious for two seconds. It isn't a customer. If what they land on doesn't solve a problem they'd pay to solve, a cheap click is just a cheaper way of finding that out.",
      { heading: "Start with the customer, not the channel" },
      "I started out in sales, and sales teaches you something a dashboard doesn't: people will tell you exactly why they're not buying, if you ask them.",
      "So before I touch the budget I want three answers. Who is this for? What problem do they already know they have? And could they explain what we do to a colleague in one sentence? If the team can't agree on those, the proposition is the job. Not the traffic.",
      { heading: "Let marketing argue with the product" },
      "At Swyg we were offering AI for recruiters to use themselves. Business development wasn't getting sales. I reckoned we should take charge of that work and sell candidates instead. I came in and changed the product direction, and the company moved to candidate pools.",
      "That changed what we were asking someone to buy. Instead of asking a recruiter to take on another tool, we were offering candidates. Hundreds of candidates signed up, and I was running 10+ interviews a day. The work hadn't disappeared. We'd taken responsibility for doing it.",
      "Revenue grew 10x in three months and the community went from 1k to 20k. I don't think the channels were the clever bit. LinkedIn and SEO are there for everyone. What mattered was what we were asking people to say yes to.",
      { heading: "Then turn the volume up" },
      "None of this is an argument against advertising. Once the proposition is right, paid, SEO and social do what they're meant to do, and the money goes further. I've managed budgets of up to $1M, and I want to be able to account for every penny.",
      "It isn't only a SaaS lesson either. It's why the RealFi website I built tells one plain story: what it is, where the returns come from, how it works.",
      "So when someone asks me for more traffic, I ask what happened to the last lot. If they came, looked and left, I'd fix the offer first.",
    ],
    takeaway:
      "Traffic multiplies whatever you already have. Get the proposition right first, then turn the volume up.",
    proofs: [
      { label: "Swyg · timeline block", block: "005" },
      { label: "RealFi website case study", study: "realfi-website" },
    ],
    sources: SOURCES.swyg.slice(0, 1),
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
