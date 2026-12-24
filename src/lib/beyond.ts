// Everything on the Beyond the CV page. Components in src/components/site stay presentational:
// a new story, photo or test question is an entry here. Manc-mode wording lives in src/lib/manc.ts.
import pressCurly from "@/assets/press/press-curly-tales.png.asset.json";
import pressDelfi from "@/assets/press/press-delfi.svg.asset.json";
import pressLbc from "@/assets/press/press-lbc.svg.asset.json";
import pressNme from "@/assets/press/press-nme.svg.asset.json";
import pressTribuna from "@/assets/press/press-tribuna.svg.asset.json";
import shareAssociation from "@/assets/share/share-manchester-test-association.jpg.asset.json";
import shareHonorary from "@/assets/share/share-manchester-test-honorary.jpg.asset.json";
import shareProper from "@/assets/share/share-manchester-test-proper.jpg.asset.json";
import shareTourist from "@/assets/share/share-manchester-test-tourist.jpg.asset.json";
import { IMAGES, type ImageSet } from "@/lib/images";
import type { TestQuestion, TestVerdict } from "@/lib/manchester-test";

export const BEYOND_PATH = "/beyond-the-cv" as const;

export type Photo = {
  id: string;
  image: ImageSet;
  alt: string;
  caption: string;
  /** Set on a picture that is not Rob's own: who took it, its licence and where it is from. */
  credit?: { text: string; href: string };
};
export type ManualEntry = { id: string; title: string; body: string };
export type Story = {
  id: string;
  kicker: string;
  title: string;
  /** Shown before the story is opened. */
  teaser: string;
  body: string[];
  photo?: Photo;
  link?: { label: string; href: string };
};

const COMMONS = "Wikimedia Commons";

export const BEYOND = {
  navLabel: "Beyond the CV",
  /** Invitation shown in About on the homepage. */
  teaser: "The person behind the profile: Manchester, family, football and a biased quiz",
  homeTeaser: {
    label: "BEYOND THE CV",
    heading: "That's the CV. Here's the rest of me.",
    text: "Manchester, family, football shirts, a Goldenballs appearance and a quiz you will probably fail. The person you'd actually be working with.",
    cta: "Go beyond the CV",
    photos: [IMAGES.youngRob, IMAGES.benchLaugh, IMAGES.barcelonaPort],
  },
  meta: {
    title: "Beyond the CV – Rob Spitz",
    description:
      "A Mancunian in Barcelona, with opinions. Manchester roots, a family story, football, music, how Rob works, and a completely unofficial Manchester Test.",
  },

  hero: {
    label: "BEYOND THE CV",
    issue: "MANCHESTER 53.48°N → BARCELONA 41.39°N",
    lines: ["A Mancunian.", "In Barcelona.", "With opinions."],
    aside: "And absolutely no intention of wearing a Liverpool shirt.",
    copy: "There's a bit more to me than marketing, metrics and making things grow. Quite a bit, actually.",
    portrait: {
      id: "portrait-cap",
      image: IMAGES.portraitCap,
      alt: "Rob Spitz in a grey hoodie and a pink cap worn backwards, in a café",
      caption: "Exhibit A. The cap is not negotiable.",
    } satisfies Photo,
    scroll: "Keep scrolling. It gets more specific.",
  },

  /** One line under each chapter heading while the chapter is closed. */
  chapters: {
    openAll: "Open every chapter",
    closeAll: "Close every chapter",
    open: "Open",
    close: "Close this chapter",
    // Supplied photos only: Rob's own Cantona drawing for the test, his grandparents for the family story.
    thumbs: {
      manchester: IMAGES.youngRob,
      test: IMAGES.cantonaDoodle,
      family: IMAGES.lotteDezso,
      obsessions: IMAGES.redStarShirt,
    },
    teasers: {
      manchester: "Born there, raised there. Four rules, the bee, and One Love.",
      test: "Five questions. Two options. One correct answer. This is not a democracy.",
      manual: "Useful if you're thinking of working with me. Four entries and a settings panel.",
      family: "This part isn't funny, and it isn't meant to be.",
      obsessions: "United and County, hundreds of shirts, the loose photos and the NFTs.",
      unexpected: "Blocked by Piers Morgan, one viral post, press I never asked for, and Goldenballs.",
    },
  },

  manchester: {
    label: "MANCHESTER MADE ME",
    heading: "You can take the lad out of Manchester. That's roughly where it ends.",
    paragraphs: [
      "Born there, raised there, and so were my grandparents. I went to Manchester Grammar School, which makes me an Old Mancunian, a title that sounds grander than it feels.",
      "I've since lived in Tel Aviv and moved to Barcelona, mainly for the sun, which Manchester has heard about. But you don't really leave. Most of my tattoos are Manchester: the worker bee, the football, the music. I support Manchester United and Stockport County, which between them cover most of the emotional range available to a person.",
      "The bee is the one I'd keep if I had to choose. It's the city's symbol for getting on with it. Wherever I'm living, that's still the setting I run on.",
    ],
    oneLove: {
      label: "ONE LOVE MANCHESTER · JUNE 2017",
      paragraphs: [
        "I was at One Love Manchester, the concert held after the Arena attack. I felt very connected to that day, and I still do.",
        "It's the reason I got the bee tattoo. One Love was incredible.",
      ],
      photo: {
        id: "one-love",
        image: IMAGES.oneLove,
        alt: "Rob in the crowd at One Love Manchester, wearing a We Stand Together sticker",
        caption: "One Love Manchester, 2017. #WeStandTogether.",
      } satisfies Photo,
    },
    rules: {
      label: "MANCHESTER RULES",
      items: [
        "A bread roll is a barm.",
        "Your evening meal is tea.",
        "Always carry a brolly. Never use it.",
        "Being rude is a sign of affection.",
      ],
    },
    photos: [
      {
        id: "young-rob",
        image: IMAGES.youngRob,
        alt: "A small boy in a flat cap, a red football T-shirt and patterned shorts, grinning with both hands on his cap",
        caption: "Early years. The cap habit started young.",
      },
      {
        id: "tattoos",
        image: IMAGES.tattoos,
        alt: "Rob's forearm with three tattoos, a vinyl record, a football and a worker bee, held out over a Barcelona balcony",
        caption: "A record, a football and a worker bee. Barcelona balcony for scale.",
      },
      {
        id: "tel-aviv",
        image: IMAGES.telAviv,
        alt: "Rob in the sun at an outdoor festival in Tel Aviv, eyes closed, a bee tattoo on his side",
        caption: "Tel Aviv. The bee came too.",
      },
      {
        id: "barcelona-port",
        image: IMAGES.barcelonaPort,
        alt: "Rob sitting on a stone wall above Barcelona's port under a clear blue sky",
        caption: "Barcelona, above the port.",
      },
    ] satisfies Photo[],
  },

  test: {
    label: "A COMPLETELY UNOFFICIAL ASSESSMENT",
    heading: "THE MANCHESTER TEST",
    sub: "Think you're Mancunian? Let's see about that.",
    intro: "Five questions. Two options. One correct answer. This is not a democracy.",
    start: "Begin the test",
    next: "Next question",
    finish: "See my result",
    retake: "Take the test again",
    share: "Copy my result",
    shared: "Copied. Go on, show someone.",
    resultLabel: "OFFICIAL RESULT (IT ISN'T)",
    creditsLabel: "Image credits",
    /** One aside per question, shown before an answer is picked. */
    commentary: [
      "Choose carefully. Rob is watching.",
      "There are no wrong answers. Except that one.",
      "This is an important assessment of your character.",
      "Your results may affect your eligibility to visit Manchester.",
      "An independent assessment this is not.",
    ],
    questions: [
      {
        id: "music",
        topic: "Musical heritage",
        prompt: "Who gets your vote?",
        a: {
          name: "The Beatles",
          note: "Liverpool",
          image: IMAGES.testBeatles,
          alt: "The Beatles waving as they arrive at JFK Airport in 1964",
          position: "30% 40%",
          credit: `The Beatles arrive at JFK Airport, 1964. United Press International, public domain, via ${COMMONS}.`,
        },
        b: {
          name: "Take That",
          note: "Manchester",
          image: IMAGES.testTakeThat,
          alt: "The five members of Take That arm in arm on stage in Manchester in 2011",
          credit: `Take That, Manchester, 12 June 2011. Andrew Hurley, CC BY-SA 2.0, via ${COMMONS} (cropped).`,
        },
        correct: "b",
        right: "Correct. Obviously.",
        wrong: "Really? You've just failed the first question. We're not off to a promising start.",
      },
      {
        id: "football",
        topic: "Footballing loyalties",
        prompt: "Who would you rather support?",
        a: {
          name: "Liverpool FC",
          note: "Anfield",
          image: IMAGES.testAnfield,
          alt: "The Kop sign and Liverpool crest on a red brick wall at Anfield",
          credit: `The Kop sign, Anfield. Rodhullandemu, CC BY-SA 4.0, via ${COMMONS}.`,
        },
        b: {
          name: "Altrincham FC",
          note: "Moss Lane",
          image: IMAGES.testAltrincham,
          alt: "A floodlit match at Altrincham's ground, the players in red and white stripes",
          credit: `Football match at the J Davidson Stadium. Bill Boaden, CC BY-SA 2.0, via ${COMMONS}.`,
        },
        correct: "b",
        right: "Correct. A wet Tuesday at Moss Lane builds character.",
        wrong: "We're going to have to stop this here. There are limits.",
      },
      {
        id: "midfield",
        topic: "Midfield royalty",
        prompt: "Who was the better footballer?",
        a: {
          name: "Steven Gerrard",
          note: "Liverpool",
          image: IMAGES.testGerrard,
          alt: "Steven Gerrard in a red Liverpool kit with the captain's armband",
          position: "50% 20%",
          credit: `Steven Gerrard, 2014. Eddie Janssens, CC BY-SA 2.0, via ${COMMONS}.`,
        },
        b: {
          name: "Oliver Norwood",
          note: "Stockport County",
          image: IMAGES.testNorwood,
          alt: "Oliver Norwood in a blue Stockport County shirt",
          position: "50% 15%",
          credit: `Oliver Norwood. MGPetch, CC0, via ${COMMONS}.`,
        },
        correct: "b",
        right: "Correct. No further questions.",
        wrong: "Interesting. Unfortunately, this test is administered in Manchester.",
      },
      {
        id: "art",
        topic: "Artistic greatness",
        prompt: "Whose work belongs on your wall?",
        a: {
          name: "Pablo Picasso",
          note: "Málaga, then Paris",
          image: IMAGES.testPicasso,
          alt: "A 1908 studio photograph of Pablo Picasso in a heavy coat",
          position: "50% 25%",
          credit: `Portrait de Picasso, 1908. Unknown photographer, public domain, via ${COMMONS}.`,
        },
        b: {
          name: "L.S. Lowry",
          note: "Stretford and Salford",
          image: IMAGES.testLowry,
          alt: "A detail of an L.S. Lowry painting: a crowd of thin matchstick figures walking to work",
          credit: `Going to Work (detail), L.S. Lowry, 1943. Public domain, via ${COMMONS}.`,
        },
        correct: "b",
        right: "Correct. Matchstick men beat cubes.",
        wrong: "Technically impressive. Geographically disappointing.",
      },
      {
        id: "morals",
        topic: "The ultimate moral test",
        prompt: "Whose side are you on?",
        a: {
          name: "Emmeline Pankhurst",
          note: "Moss Side, Manchester",
          image: IMAGES.testPankhurst,
          alt: "A 1913 seated portrait photograph of Emmeline Pankhurst",
          position: "50% 20%",
          credit: `Emmeline Pankhurst, seated, 1913. Matzene, Chicago, restored by Adam Cuerden, public domain, via ${COMMONS}.`,
        },
        b: {
          name: "Sexists",
          note: "Everywhere, sadly",
          image: IMAGES.testPostcard,
          alt: "An Edwardian anti-suffrage cartoon postcard captioned: while in the act of voting, Mrs Jones remembers that she has left a cake in the oven",
          credit: `Anti-suffrage postcard, "While in the act of voting". LSE Library, no known copyright restrictions, via ${COMMONS}.`,
        },
        correct: "a",
        right: "Correct. Born in Moss Side, incidentally.",
        wrong: "We're not even going to discuss this.",
      },
    ] satisfies TestQuestion[] as TestQuestion[],
    verdicts: [
      {
        min: 5,
        slug: "proper",
        shareImage: shareProper.url,
        title: "PROPER MANCUNIAN",
        line: "You're one of us. Don't let it go to your head.",
      },
      {
        min: 4,
        slug: "honorary",
        shareImage: shareHonorary.url,
        title: "HONORARY MANCUNIAN",
        line: "Not bad. You've clearly spent some time north of Watford.",
      },
      {
        min: 2,
        slug: "association",
        shareImage: shareAssociation.url,
        title: "MANCUNIAN BY ASSOCIATION",
        line: "We'll let you visit. Supervised, obviously.",
      },
      {
        min: 0,
        slug: "tourist",
        shareImage: shareTourist.url,
        title: "TOURIST",
        line: "Probably thinks Manchester is near Liverpool.",
      },
    ] satisfies TestVerdict[] as TestVerdict[],
  },

  manual: {
    label: "HOW I OPERATE",
    heading: "The Rob operating manual.",
    intro:
      "Useful if you're thinking of working with me. Shorter than most onboarding documents, and nobody makes you sign it.",
    portrait: {
      id: "portrait-home",
      image: IMAGES.portraitHome,
      alt: "Rob at home in a cream hoodie, looking off to one side",
      caption: "Listening. Or deciding what's for tea.",
    } satisfies Photo,
    entries: [
      {
        id: "expect",
        title: "What you can expect",
        body: "Someone who'd rather build it from zero, scale it or fix it than talk about it, and who likes watching it work: a launch, a team, a number that moves because of something we did. Straight answers, no panic, and little interest in activity for its own sake. Also firm views on football, whether or not you asked.",
      },
      {
        id: "problems",
        title: "How I approach problems",
        body: "When something goes wrong, my instinct is to find the fix rather than hold the inquest. We can work out whose fault it was later, ideally never. My brain runs several tabs at once (ADHD will do that), which is handy when a problem has more than one moving part.",
      },
      {
        id: "lead",
        title: "How I lead",
        body: "First few weeks: I talk to everyone, build relationships and work out how things actually run. Then I suggest improvements and get stuck in. I'm transparent, direct and careful with a budget. What I value in a team is autonomy with backup: I do my best work with room to think, I like people who say what they mean, and I'd rather adapt how I work than insist everyone adapts to me.",
      },
      {
        id: "improving",
        title: "What I'm working on",
        body: "Two things. I used to take over when someone was moving too slowly, which gets the job done and teaches nobody anything. I've worked hard on that: developing people matters as much as delivering the result. And my honesty has occasionally landed as rudeness. I still believe in saying it straight, but how you say something matters as much as what you say.",
      },
    ] satisfies ManualEntry[],
    settings: {
      open: "Open system settings",
      title: "ROB SPITZ — SYSTEM SETTINGS",
      rows: {
        problemSolving: { label: "Problem-solving mode", value: "On", note: "Cannot be disabled" },
        meetings: { label: "Tolerance for unnecessary meetings", value: "Low" },
        tabs: { label: "Browser tabs open mentally", value: "47" },
        dietCoke: { label: "Diet Coke dependency", value: "Classified" },
      },
      footnote: "Settings are read-only. Believe me, people have tried.",
    },
  },

  family: {
    label: "A FAMILY STORY",
    heading: "The people who got me here.",
    intro: "This part isn't funny, and it isn't meant to be.",
    chapters: [
      {
        id: "vienna",
        place: "VIENNA",
        paragraphs: [
          "My grandma Lotte came from Vienna. She married my grandfather Dezso there in March 1938, days before Austria was annexed. He played the banjo in a coffee-house swing band. They got out, and they made their life in Britain.",
          "Lotte's mother, my great-grandmother Kamilla Breuer, did not get out. In July 1942 she wrote a last letter to her children, not knowing whether it would ever reach them. She was sent to Theresienstadt and then to Auschwitz, where she was murdered.",
          "The letter did arrive. Eighty years later my cousin Michael Etherton and his ensemble, Mosaic Voices, set it to music and answered it with an album, Letter to Kamilla. Her children survived and lived their lives here. I'm one of the things that happened next.",
        ],
        photos: [
          {
            id: "lotte-dezso",
            image: IMAGES.lotteDezso,
            alt: "A colour photograph from the 1960s of a woman with dark set hair and a long bead necklace beside a smiling man in a suit and tie",
            caption: "My grandma Lotte and my grandfather Dezso.",
          },
          {
            id: "dezso-band",
            image: IMAGES.dezsoBand,
            alt: "A sepia photograph of a six-piece dance band with saxophone, violin, drums, piano and banjo",
            caption: "The band. Dezso is on the far right, with the banjo.",
          },
        ] satisfies Photo[],
      },
      {
        id: "manchester",
        place: "MANCHESTER",
        paragraphs: [
          "On the other side of the family, Joyce and Raphael Dean were married on 30 January 1946 at the Central Synagogue on Heywood Street, Manchester. I still have the invitation.",
          "Raphael served in the RAF. His medals are with me now, along with my great-uncle's diary. They're the kind of things you don't put on a shelf so much as look after.",
        ],
        photos: [
          {
            id: "raf-group",
            image: IMAGES.rafGroup,
            alt: "Six young airmen in RAF uniform standing shoulder to shoulder outside a brick building",
            caption: "My grandfather, Raphael Dean, second from left.",
          },
          {
            id: "raf-desert",
            image: IMAGES.rafDesert,
            alt: "Two airmen in shorts and desert kit standing in bright sun",
            caption: "Raphael, on the left, in desert kit.",
          },
          {
            id: "wedding-invitation",
            image: IMAGES.weddingInvitation,
            alt: "A printed wedding invitation with a Hebrew heading: Joyce to Raphael, Wednesday 30 January 1946, Central Synagogue, Heywood Street, Manchester",
            caption: "Joyce to Raphael. 30 January 1946.",
          },
          {
            id: "joyce-pub",
            image: IMAGES.joycePub,
            alt: "Three women behind a pub bar in a black and white photograph, the one in the middle drinking from a glass",
            caption: "My grandma Joyce, in the middle, not wasting it.",
          },
        ] satisfies Photo[],
      },
    ],
    archive: {
      label: "FROM THE FAMILY ALBUMS",
      photos: [
        {
          id: "great-grandfather",
          image: IMAGES.greatGrandfather,
          alt: "A studio portrait of a young soldier seated in First World War uniform, with a small inset photograph of a couple",
          caption: "My great-grandfather, in uniform during the First World War.",
        },
        {
          id: "barbara-alan",
          image: IMAGES.archiveChild,
          alt: "A little girl in a cardigan looking up at an older boy in a cap and jacket in a garden",
          caption: "My mum, Barbara, and my uncle Alan.",
        },
        {
          id: "family-baby",
          image: IMAGES.familyBaby,
          alt: "A sepia studio portrait of a man and a woman with a baby on a fur rug between them",
          caption: "From the family archive.",
        },
        {
          id: "victorian-couple",
          image: IMAGES.victorianCouple,
          alt: "A Victorian studio portrait of a seated man with a moustache and a woman standing beside him in a dark gown",
          caption: "From the family archive.",
        },
        {
          id: "archive-couple",
          image: IMAGES.archiveCouple,
          alt: "A black and white photograph of a man in a bowler hat and bow tie with a woman in a fur stole outside a building",
          caption: "Dressed for an occasion.",
        },
        {
          id: "archive-toast",
          image: IMAGES.archiveToast,
          alt: "An older couple laughing together, each holding a glass of champagne",
          caption: "A toast.",
        },
      ] satisfies Photo[],
    },
    kept: {
      label: "KEPT, NOT PICTURED",
      items: [
        "The portrait of my grandma Lotte, painted by Harold Riley.",
        "My grandfather Raphael's RAF medals.",
        "My great-uncle's diary.",
      ],
    },
    source: {
      label: "Letter to Kamilla, Mosaic Voices",
      href: "https://www.mosaicvoices.co.uk/letter-to-kamilla.html",
    },
  },

  obsessions: {
    label: "FOOTBALL, MUSIC AND OTHER OBSESSIONS",
    heading: "Things I care about more than is strictly reasonable.",
    notes: [
      {
        title: "United and County",
        text: "Manchester United and Stockport County. One has given me European nights. The other has given me character.",
      },
      {
        title: "Shirts",
        text: "I have hundreds, picked up wherever I travel: Colorado Rapids, Red Star Belgrade, LA Galaxy, Chivas, Olympia. The most valuable is an original Stockport County shirt from 2001, worth about £500. It is not for sale. The worst is a Morocco shirt I will never wear. I went to Marrakesh, so I own it.",
      },
      {
        title: "PlayStation",
        text: "Want me to batter you at FIFA/EAFC?",
        buttonLabel: "Add me on PlayStation: rmspitzy",
        username: "rmspitzy",
        href: "https://profile.playstation.com/rmspitzy",
      },
      {
        title: "Guilty pleasures",
        text: "Take That and 10cc. Always. One of them is a correct answer in the test further up this page, which I consider vindication.",
      },
      {
        title: "Appointment viewing",
        text: "I haven't missed Coronation Street or The Chase since moving abroad. Some standards you keep.",
      },
    ],
    photos: [
      {
        id: "red-star",
        image: IMAGES.redStarShirt,
        alt: "Rob sitting on a balcony in a red and white Red Star Belgrade shirt, looking out over wooded hills",
        caption: "Red Star Belgrade. One of several hundred.",
      },
      {
        id: "gig-poster",
        image: IMAGES.gigPoster,
        alt: "A bright 1960s concert poster listing Billy J. Kramer with the Dakotas, Gene Pitney, Cilla Black and the Swinging Blue Jeans",
        caption: "A gig poster, kept since the sixties. Tickets from five shillings.",
      },
      {
        id: "ozzy-doodle",
        image: IMAGES.ozzyDoodle,
        alt: "A sketchbook drawing of Ozzy Osbourne in round purple glasses with a small bat above him",
        caption: "Ozzy. Drawn the day he died.",
      },
      {
        id: "stockport-like",
        image: IMAGES.stockportLike,
        alt: "A notification reading: Stockport County liked your reply, Such a classy club",
        caption: "Stockport County liked my reply. I have told everyone.",
      },
      {
        id: "bamboo",
        image: IMAGES.bambooGarden,
        alt: "Rob standing on a wooden walkway through a bamboo garden lit by lanterns at night",
        caption: "Travel. Occasionally somewhere without a football ground.",
      },
      {
        id: "rob-dog",
        image: IMAGES.robDog,
        alt: "Rob in sunglasses and a striped jacket with a fluffy dog sitting on his knee at a party",
        caption: "Not my dog. We got on anyway.",
      },
      {
        id: "bench",
        image: IMAGES.benchLaugh,
        alt: "Rob laughing on a stone bench in the sun in a grey hoodie",
        caption: "Caught laughing. It happens.",
      },
    ] satisfies Photo[],
    music: {
      label: "My Apple Music profile",
      href: "https://music.apple.com/profile/rspitzy",
    },
    instagram: {
      label: "@rspitzy on Instagram",
      href: "https://www.instagram.com/rspitzy/",
    },
    looseLabel: "THE LOOSE PHOTOS",
    looseHeading: "Tap one. There's a line on the back.",
  },

  unexpected: {
    label: "THE BITS YOU WOULDN'T EXPECT",
    heading: "Not on the CV, for obvious reasons.",
    achievement: {
      badge: "ACHIEVEMENT UNLOCKED",
      title: "Blocked by Piers Morgan",
      line: "Some people collect followers. Others collect enemies.",
      reveal: "How it happened",
      hide: "Put it away",
      body: [
        "At some point Piers Morgan decided he'd heard enough from me. There was no warning and no goodbye. I'd love to say it was one perfectly judged reply, but he's never told me which one did it.",
        "I keep the screenshot the way other people keep certificates.",
      ],
      photo: {
        id: "piers-blocked",
        image: IMAGES.piersBlocked,
        alt: "A screen from X reading: @piersmorgan has blocked you",
        caption: "Framed, in spirit.",
      } satisfies Photo,
    },
    seenIn: {
      label: "AS SEEN IN",
      heading: "As seen in… for all the wrong reasons.",
      note: "Also featured by Raith Rovers and Central Coast Mariners. Both stories have since been removed. Draw your own conclusions.",
      items: [
        {
          outlet: "NME",
          logo: { url: pressNme.url, width: 739, height: 264 },
          date: "25 Sep 2024",
          caption: "Filed my Return of the Sausages poster under film news.",
          href: "https://www.nme.com/news/film/keir-starmers-return-of-the-sausages-gaffe-turned-into-viral-star-wars-memes-3796956",
        },
        {
          outlet: "LBC",
          logo: { url: pressLbc.url, width: 245, height: 139, gray: true },
          date: "4 Nov 2024",
          caption: "Led its Barcelona flood report with a picture credited to me. I was on the sofa.",
          href: "https://www.lbc.co.uk/article/barcelona-red-weather-alert-flash-floods-sweep-spain-airport-flights-cancelled-5HjctMP_2/",
        },
        {
          outlet: "Curly Tales",
          logo: { url: pressCurly.url, width: 316, height: 132 },
          date: "5 Nov 2024",
          caption: "Quoted me confirming I was safe at home. Nobody had asked.",
          href: "https://curlytales.com/red-alert-issued-in-rainstorm-hit-spain-70-flights-cancelled-at-barcelona-airport-due-to-flooding/",
        },
        {
          outlet: "Delfi",
          logo: { url: pressDelfi.url, width: 85, height: 30 },
          date: "4 Nov 2024 · Latvia",
          caption: "The same post, now in Latvian. Accidental Barcelona weather correspondent.",
          href: "https://www.delfi.lv/46713439/arzemes/120048948/foto-pludi-skar-barselonu-daleji-applust-otra-lielaka-lidosta",
        },
        {
          outlet: "Tribuna",
          logo: { url: pressTribuna.url, width: 157, height: 26 },
          date: "10 Jul 2026",
          caption: "Quoted my reply to Salford City: “Thought you signed Mata then.” Analysis.",
          href: "https://tribuna.com/en/blogs/i-could-swear-that-is-juan-mata-fans-convinced-salford-city/",
        },
      ],
    },
    stories: [
      {
        id: "starmer",
        kicker: "WENT VIRAL",
        title: "The Keir Starmer post",
        teaser: "Nine seconds of typing. 197K views.",
        body: [
          "In September 2024 Keir Starmer stood up at his party conference and called for the return of the sausages. He meant hostages. I posted a poster for the next Star Wars: Return of the Sausages.",
          "197K views, 2.9K likes and 399 reposts later, I can confirm that years of careful marketing strategy lose to one line typed in about nine seconds. There's a lesson in that. I charge for it.",
        ],
        photo: {
          id: "starmer-post",
          image: IMAGES.starmerPost,
          alt: "Rob's post on X from 24 September 2024: The next Star Wars has been announced by Keir Starmer, above a Star Wars style poster reading Return of the Sausages. 197K views, 2.9K likes, 399 reposts.",
          caption: "24 September 2024. 197K views.",
        },
        link: {
          label: "The original post on X",
          href: "https://x.com/robspitzy/status/1838579390071943439",
        },
      },
      {
        id: "corrie",
        kicker: "ARRIVED BY POST",
        title: "Coronation Street, from Oliver Holt",
        teaser: "A sports journalist, his mum's scripts, and a man who never misses an episode.",
        body: [
          "Oliver Holt, the sports journalist, is the son of the actress who played Emily Bishop on Coronation Street for 56 years. When he cleared the family home, he found she'd kept the scripts.",
          "He sent some of that memorabilia to me: a man who hasn't missed an episode since leaving the country. It made the news. The script page is real, and no, you can't borrow it.",
        ],
        photo: {
          id: "corrie-script",
          image: IMAGES.corrieScript,
          alt: "A typed page from a Coronation Street script, scene 13, interior of the Platts' living room",
          caption: "Scene 13. Int. Platts' living room.",
        },
        link: {
          label: "Oliver Holt's piece",
          href: "https://www.dailymail.com/news/article-16143441/amp/OLIVER-HOLT-mum-played-Emily-Bishop-Coronation-Street-56-years-cleared-family-home-scripts-shed-hoarded-discovered-just-adored-is.html",
        },
      },
      {
        id: "abroad",
        kicker: "A MANCUNIAN ABROAD",
        title: "The lighter",
        teaser: "On being told, in Tel Aviv, to learn to speak English properly.",
        body: [
          "In Tel Aviv I asked for a lighter in a shop. The girl behind the counter looked at me blankly. I knew she understood English, so I said it again. Lighter. And again. Nothing.",
          "Then I remembered that esh is Hebrew for fire, so I tried that. \"Ohhhh, a lighter,\" she said. \"A lighter. You need to learn to speak English properly.\"",
          "The worrying part is that this was before I could speak Spanish. English was the only language I had.",
        ],
        photo: {
          id: "tel-aviv-seafront",
          image: IMAGES.telAvivSeafront,
          alt: "Tel Aviv's beach and seafront towers under a clear blue sky, with people paddling at the water's edge",
          caption: "Tel Aviv. Scene of the lighter incident.",
          credit: {
            text: `Tel Aviv skyline, 2017. FLASHPACKER TRAVELGUIDE, CC BY-SA 2.0, via ${COMMONS} (cropped).`,
            href: "https://commons.wikimedia.org/wiki/File:Israel_Tel_Aviv_Skyline_(34714425090).jpg",
          },
        },
      },
    ] satisfies Story[] as Story[],
    clipLabel: "ALSO: I WAS ON GOLDENBALLS",
  },

  closing: {
    label: "LAST WORD",
    heading: "So that's most of it.",
    paragraphs: [
      "Manchester gave me the humour and the stubbornness. My family gave me the perspective. Tel Aviv and Barcelona gave me the sun, and a better tan than I've earned.",
      "The work gets all of it: the directness, the curiosity, the refusal to panic. I like building things with people I'd also happily sit next to at the match.",
      "If you've read this far, we'd probably get on.",
    ],
    photo: {
      id: "family-beach",
      image: IMAGES.familyBeach,
      alt: "Rob with three members of his family, arm in arm on a beach promenade",
      caption: "With the family. The reason for most of the above.",
    } satisfies Photo,
    primary: "Get in touch",
    secondary: "Back to the work",
  },

  weather: {
    label: "WEATHER",
    barcelona: "Barcelona",
    manchester: "Manchester",
    note: "Manchester selected. Bring a coat.",
    /** Flashed for a moment when the visitor switches the weather. */
    modeNote: { barcelona: "Barcelona mode", manchester: "Manchester mode" },
    /** Offered for a few seconds after a switch to Manchester, on every page but Beyond the CV. */
    nudge: "More Manchester this way",
  },
} as const;
