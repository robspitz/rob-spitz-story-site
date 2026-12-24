// Spanish (Spain) wording for the homepage, the CV page, the case studies and Ask my wallet.
// Beyond the CV is in es-beyond.ts; the article, the games and the talk subtitles in es-more.ts.
// Each key is the English line exactly as it appears in the content or a component; a line
// without an entry stays in English. Figures, company names, job titles as held and
// recommendation quotes are deliberately left as they are. Figures are written here in English
// notation ("$5.6M", "3,000+") so each sits beside its source; `translate` shows them in
// Spanish notation ("5,6 M$", "3.000+") through `esFigures`.
import { ES_BEYOND } from "./es-beyond";
import { ES_MORE } from "./es-more";

export const ES: Record<string, string> = {
  "Ran the Privacy Pride launch in sync with social, community, campaigns and events, using AI to give me the capacity without stopping or putting off other work":
    "Coordiné el lanzamiento de Privacy Pride con redes, comunidad, campañas y eventos, usando IA para tener capacidad sin dejar ni posponer otros trabajos",
  "EVM launch · RealFi announcement": "Lanzamiento en EVM · anuncio de RealFi",
  "$PNDO Gate.io listing · Aleo Network Foundation": "$PNDO en Gate.io · Aleo Network Foundation",
  "$PNDO spot listing · Biconomy announcement": "$PNDO al contado · anuncio de Biconomy",
  "AmuNation, launch party and mainnet · Blockonomi (2022)": "AmuNation, fiesta de lanzamiento y mainnet · Blockonomi (2022)",
  "Created and ran the AmuNation app, a major driver of community growth": "Creé y gestioné la app AmuNation, uno de los principales motores del crecimiento de la comunidad",
  "Personally organised all Amulet events, including the launch party": "Organicé personalmente todos los eventos de Amulet, incluida la fiesta de lanzamiento",
  "Created and ran AmuNation, a major driver of the 150k+ community peak in 2024, alongside the work of the team and community contributors": "Creé y gestioné AmuNation, uno de los principales motores del máximo de 150k+ en la comunidad en 2024, junto al trabajo del equipo y de los colaboradores de la comunidad",

  ...ES_BEYOND,
  ...ES_MORE,
  // ── Navigation, top bar, footer ─────────────────────────────────────────────
  Work: "Proyectos",
  Experience: "Experiencia",
  Speaking: "Ponencias",
  Contact: "Contacto",
  Main: "Principal",
  Mobile: "Menú móvil",
  "Open the command bar": "Abrir la barra de comandos",
  "Commands and easter eggs": "Comandos y easter eggs",
  "Close menu": "Cerrar el menú",
  "Open menu": "Abrir el menú",
  "Site view": "Vista del sitio",
  Recruiter: "Resumen",
  "60-second view": "vista de 60 segundos",
  Explorer: "Completa",
  "full chain": "toda la cadena",
  "psst — say gm": "psst — di gm",
  "commands · a few easter eggs inside": "comandos · con algún easter egg dentro",
  "Rob Spitz on": "Rob Spitz en",
  Weather: "Tiempo",
  Manchester: "Mánchester",
  "Manchester selected. Bring a coat.": "Mánchester seleccionado. Trae abrigo.",
  "Manchester weather": "Tiempo de Mánchester",
  "Tap for": "Toca para",
  "Barcelona mode": "Modo Barcelona",
  "Manchester mode": "Modo Mánchester",
  "More Manchester this way": "Más Mánchester por aquí",
  "80s mode": "Modo años 80",
  "Quick actions": "Acciones rápidas",
  "Hide quick actions": "Ocultar las acciones rápidas",
  Language: "Idioma",

  // ── Shared buttons and small labels ─────────────────────────────────────────
  "See the results": "Ver los resultados",
  "Read the case studies": "Leer los casos de estudio",
  "Read the case study": "Leer el caso de estudio",
  "Download CV": "Descargar CV",
  "Download portfolio": "Descargar portfolio",
  "Book a call": "Reservar una llamada",
  "Skip to content": "Saltar al contenido",
  "What people say": "Lo que dicen de mí",
  "Or write to": "O escríbeme a",
  "on Calendly (opens in a new tab)": "en Calendly (se abre en una pestaña nueva)",
  "(opens in a new tab)": "(se abre en una pestaña nueva)",
  Verify: "Verificar",
  "Verify ·": "Verificar ·",
  Details: "Detalles",
  "Details for": "Detalles de",
  Close: "Cerrar",
  Sources: "Fuentes",
  Proof: "Prueba",
  "Proof for": "Pruebas de",
  "case study": "caso de estudio",
  Tags: "Etiquetas",
  Copied: "Copiado",
  "Based in Barcelona": "Vivo en Barcelona",
  "Austrian citizen (EU)": "Ciudadano austriaco (UE)",
  "Recommendations are shown in their original English.":
    "Las recomendaciones están en inglés, tal como se escribieron.",

  // ── Hero ────────────────────────────────────────────────────────────────────
  "I take products from zero to launch –": "Llevo productos de cero al lanzamiento",
  "and grow them.": "y los hago crecer.",
  "7 launches in 9 years, each with results you can check. Product launches, go-to-market, community and partnerships, across fintech, Web3 and AI.":
    "7 lanzamientos en 9 años, cada uno con resultados que puedes comprobar. Lanzamientos de producto, go-to-market, comunidad y alianzas, en fintech, Web3 e IA.",
  "Rob Spitz speaking on the Building the Future of DeFi panel at ETHDenver":
    "Rob Spitz interviniendo en el panel Building the Future of DeFi en ETHDenver",
  ", my career as a file for your own AI assistant":
    ", mi trayectoria en un archivo para tu propio asistente de IA (en inglés)",
  "Speaking at ETHDenver": "Ponencia en ETHDenver",
  "Event reel · ETHDenver · TOKEN2049": "Vídeo de eventos · ETHDenver · TOKEN2049",
  "Play background video": "Reproducir el vídeo de fondo",
  "Pause background video": "Pausar el vídeo de fondo",
  "Scroll to results": "Ir a los resultados",
  Scroll: "Bajar",
  "Latest block": "Último bloque",
  Since: "Desde",
  "Apr 2026": "Abr 2026",
  Network: "Red",
  Uptime: "En activo",
  "9 yrs · fintech, Web3, AI": "9 años en fintech, Web3 e IA",
  "Live TVL · Token Terminal": "TVL en directo · Token Terminal",

  // ── Results ─────────────────────────────────────────────────────────────────
  "Results · what I achieved": "Resultados · lo que he logrado",
  "Launch results you can check": "Resultados de lanzamiento que puedes comprobar",
  "Evidence linked": "Prueba enlazada",
  "Companies I've worked with": "Empresas con las que he trabajado",
  "raised in 12 hours": "recaudados en 12 horas",
  "revenue in 3 months": "de ingresos en 3 meses",
  "community built from zero · 2024 peak": "de comunidad creada desde cero · máximo en 2024",
  "testnet-to-mainnet conversion": "de conversión de testnet a mainnet",
  "deposited in month one": "depositados en el primer mes",
  "testnet users": "usuarios en testnet",
  "peak market cap": "de capitalización máxima",
  "person team led": "personas en el equipo que dirigí",
  "open the {where} case study": "abrir el caso de estudio de {where}",
  "Swyg role": "Puesto en Swyg",
  "Globatalent role": "Puesto en Globatalent",
  "Amulet case study": "Caso de estudio: Amulet",
  "Pondo case study": "Caso de estudio: Pondo",
  "RealFi launch case study": "Caso de estudio: lanzamiento de RealFi",
  "RealFi website case study": "Caso de estudio: web de RealFi",
  "KOLZ timeline block": "Bloque de KOLZ en la cronología",
  "RealFi testnet dashboard": "Panel de la testnet de RealFi",

  // ── Selected work ───────────────────────────────────────────────────────────
  "CASE STUDIES · HOW IT GOT DONE": "CASOS DE ESTUDIO · CÓMO SE HIZO",
  "Selected work": "Proyectos destacados",
  "MY TAKE · 3 MIN READ": "MI OPINIÓN · 3 MIN DE LECTURA",
  "{n} case studies. Each one opens to what I owned, what the team did and the evidence.":
    "{n} casos de estudio. En cada uno verás de qué me encargué yo, qué hizo el equipo y las pruebas.",
  "Cover image pending": "Imagen de portada pendiente",
  "MORE PROOF FROM THE ARCHIVE": "MÁS PRUEBAS DEL ARCHIVO",
  "10x revenue in 3 months": "10x de ingresos en 3 meses",
  "3-week turnaround to TGE": "Remontada hasta el TGE en 3 semanas",

  // ── Recommendations ─────────────────────────────────────────────────────────
  "SIGNED BY": "FIRMADO POR",
  "Show less ↑": "Ver menos ↑",
  "Read full recommendation ↓": "Leer la recomendación completa ↓",
  "Read all the recommendations": "Leer todas las recomendaciones",
  "Pause testimonials": "Pausar las recomendaciones",
  "Play testimonials": "Reproducir las recomendaciones",
  "Previous testimonial": "Recomendación anterior",
  "Next testimonial": "Recomendación siguiente",
  "Testimonials, scroll sideways for more": "Recomendaciones, desliza hacia los lados para ver más",
  "Choose a testimonial": "Elegir una recomendación",
  "Show testimonial {i} of {n}": "Mostrar la recomendación {i} de {n}",
  "BROUGHT ROB INTO SENSAY · KOLZ": "INCORPORÓ A ROB A SENSAY · KOLZ",
  "WORKED WITH ROB AT PONDO": "TRABAJÓ CON ROB EN PONDO",
  "WORKED WITH ROB AT KOLZ": "TRABAJÓ CON ROB EN KOLZ",
  "MANAGED ROB DIRECTLY · HEROTOKEN / RAISE": "FUE RESPONSABLE DIRECTA DE ROB · HEROTOKEN / RAISE",
  "WORKED WITH ROB ON THE SAME TEAM": "TRABAJÓ CON ROB EN EL MISMO EQUIPO",
  "MANAGED ROB DIRECTLY": "FUE RESPONSABLE DIRECTO DE ROB",
  FAMILY: "FAMILIA",
  "Rob's mum": "La madre de Rob",

  // ── Experience: short list and timeline ─────────────────────────────────────
  "CHAIN HISTORY · AT A GLANCE": "HISTORIAL · DE UN VISTAZO",
  "CHAIN HISTORY · WHERE I'VE DONE IT": "HISTORIAL · DÓNDE LO HE HECHO",
  "Where I've done it": "Dónde lo he hecho",
  "Freelance socials:": "Redes sociales como freelance:",
  "Open the interactive timeline": "Abrir la cronología interactiva",
  "NEXT STEP": "SIGUIENTE PASO",
  "9 years. 7 blocks. Every one shipped.": "9 años. 7 bloques. Todos lanzados.",
  "GENESIS BLOCK · ": "BLOQUE GÉNESIS · ",
  BLOCK: "BLOQUE",
  "Chain continues… → robspitz.com/contact": "La cadena continúa… → robspitz.com/contact",
  "Freelance socials, alongside the roles above":
    "Redes sociales como freelance, en paralelo a los puestos anteriores",
  "Social media": "Redes sociales",
  "Social media for SMOG token and Best Wallet": "Redes sociales para el token SMOG y Best Wallet",
  "Apr 2026 – Present": "Abr 2026 – actualidad",
  "Oct 2024 – Jan 2026": "Oct 2024 – ene 2026",
  "Jan 2021 – Dec 2021": "Ene 2021 – dic 2021",
  "Part-time · alongside Pondo": "A tiempo parcial · en paralelo con Pondo",
  "Alongside KOLZ, which was part-time": "En paralelo con KOLZ, que era a tiempo parcial",
  "One-month overlap with Swyg, Nov–Dec 2021": "Un mes de solapamiento con Swyg, nov–dic 2021",
  "One-month overlap with Amulet, Nov–Dec 2021": "Un mes de solapamiento con Amulet, nov–dic 2021",
  "Full-time · Globatalent continued part-time":
    "A tiempo completo · Globatalent siguió a tiempo parcial",
  "Part-time from 2018, when I joined Hero / Raise":
    "A tiempo parcial desde 2018, cuando me incorporé a Hero / Raise",
  "Before Web3": "Antes de Web3",
  "Sales, business development and journalism": "Ventas, desarrollo de negocio y periodismo",

  // Scope lines
  "Cardano-native RWA stablecoin protocol · testnet, mainnet and EVM expansion":
    "Protocolo de stablecoins RWA nativo de Cardano · testnet, mainnet y expansión a EVM",
  "Powered by Sensay's AI · presale, token launch and KOL campaigns":
    "Con la IA de Sensay · preventa, lanzamiento del token y campañas con KOL",
  "Aleo · zkNFT launch, testnet growth and ambassador programmes":
    "Aleo · lanzamiento de zkNFT, crecimiento de la testnet y programas de embajadores",
  "DeFi · community, token launch, global events and team leadership":
    "DeFi · comunidad, lanzamiento del token, eventos internacionales y liderazgo de equipo",
  "SaaS · paid, SEO, product pivot and sale":
    "SaaS · publicidad de pago, SEO, pivote de producto y venta",
  "Fintech · token launch, PR and merger communications":
    "Fintech · lanzamiento del token, PR y comunicación de la fusión",
  "Sports tokenisation · PR, content and community":
    "Tokenización deportiva · PR, contenido y comunidad",

  // Headline results
  "$5.6M deposited in the first month after mainnet":
    "$5.6M depositados en el primer mes tras la mainnet",
  "Took $KOLZ from presale to TGE": "Llevé $KOLZ de la preventa al TGE",
  "First zkNFT collection on Aleo, 3x engagement, 5x Aleo staked":
    "Primera colección de zkNFT en Aleo, 3x de engagement, 5x de Aleo en staking",
  "Revenue 10x, community 20x in 3 months": "Ingresos 10x y comunidad 20x en 3 meses",
  "$30M+ raised in 12 hours": "$30M+ recaudados en 12 horas",
  "$15M raised, $100M peak market cap": "$15M recaudados y $100M de capitalización máxima",

  // RealFi
  "Leading marketing for a Cardano-native RWA stablecoin protocol, from testnet through mainnet and EVM expansion":
    "Dirijo el marketing de un protocolo de stablecoins RWA nativo de Cardano, desde la testnet hasta la mainnet y la expansión a EVM",
  "Grew the testnet to 3,000+ users ahead of launch":
    "Hice crecer la testnet hasta 3,000+ usuarios antes del lanzamiento",
  "Created realfi.co – narrative and design – to make RWA stablecoins understandable for everyday people":
    "Creé realfi.co, narrativa y diseño, para que cualquier persona pueda entender las stablecoins RWA",
  "Named the protocol's two tokens, USDrf and sUSDrf":
    "Puse nombre a los dos tokens del protocolo, USDrf y sUSDrf",
  "Ran partner co-marketing and organised RealFi's events at TOKEN2049 Singapore, funded by a Cardano grant I applied for and won":
    "Llevé el co-marketing con partners y organicé los eventos de RealFi en TOKEN2049 Singapur, financiados con una subvención de Cardano que solicité y conseguí",
  // KOLZ
  "Brought in by Sensay's CEO to help turn KOLZ around – from a failing product to a successful TGE in three weeks":
    "Me fichó el CEO de Sensay para ayudar a reflotar KOLZ: de un producto que no funcionaba a un TGE con éxito en tres semanas",
  "Designed and ran the marketing strategy for the $KOLZ presale and token generation event, which brought in thousands of holders":
    "Diseñé y ejecuté la estrategia de marketing de la preventa de $KOLZ y de su TGE (token generation event), que atrajo a miles de holders",
  "Built a KOL network and influencer campaigns across X and Telegram":
    "Creé una red de KOL y campañas con influencers en X y Telegram",
  "Set brand tone, content strategy and community engagement across Discord and Telegram":
    "Definí el tono de marca, la estrategia de contenidos y la dinamización de la comunidad en Discord y Telegram",
  "Also supported Sensay, the AI company whose technology powers KOLZ: marketing advice, social media, and speaking about and representing Sensay at events":
    "También apoyé a Sensay, la empresa de IA cuya tecnología impulsa KOLZ: asesoramiento de marketing, redes sociales, y hablar de Sensay y representarla en eventos",
  // Pondo
  "Got Privacy Pride, the first zkNFT collection on Aleo, launched with Leo Wallet – it had not shipped before I joined – building the go-to-market and community hype across X and Discord":
    "Conseguí lanzar Privacy Pride, la primera colección de zkNFT en Aleo, junto a Leo Wallet (no había salido antes de mi llegada), y construí el go-to-market y la expectación de la comunidad en X y Discord",
  "Privacy Pride set a record for zkNFTs and outsold other collections within hours":
    "Privacy Pride marcó un récord en zkNFT y superó en ventas a otras colecciones en cuestión de horas",
  "Drove Ito's testnet past 500 active testers through KOL activations, Discord funnels and gamified onboarding":
    "Hice que la testnet de Ito superara los 500 testers activos con activaciones con KOL, funnels en Discord y un onboarding gamificado",
  "Built ambassador programmes and Slack activations that tripled engagement":
    "Creé programas de embajadores y activaciones en Slack que triplicaron el engagement",
  "Grew the Discord and X following 5x; the amount of Aleo staked into Paleo grew 5x from my start until the sale":
    "Multipliqué por 5 los seguidores en Discord y X; la cantidad de Aleo en staking en Paleo creció 5x desde mi llegada hasta la venta",
  "Tracked Aleo on-chain stats with Flipside and ran quizzes and contests on top of them":
    "Seguí las métricas on-chain de Aleo con Flipside y organicé quizzes y concursos a partir de ellas",
  "Tracked Aleo on-chain stats with Flipside and ran quizzes, contests and prize campaigns on top of them":
    "Seguí las métricas on-chain de Aleo con Flipside y organicé quizzes, concursos y campañas con premios a partir de ellas",
  "Launched Ito on Product Hunt, where it earned a top-5 badge":
    "Lancé Ito en Product Hunt, donde consiguió una insignia de top 5",
  'Spoke on the "Building the Future of DeFi" panel at ETHDenver':
    'Fui ponente en el panel "Building the Future of DeFi" de ETHDenver',
  "Beat the testnet target: 3,195 activated wallets against a target of 2,000, about 60% over":
    "Superé el objetivo de la testnet: 3,195 wallets activadas frente a un objetivo de 2,000, alrededor de un 60% por encima",
  "The EVM launch generated press coverage on 20+ sites":
    "El lanzamiento en EVM consiguió cobertura de prensa en 20+ medios",
  "In the week after the EVM launch, RealFi’s X account grew from about 4.5k to 14k followers and the launch brought in an extra $1M of retail TVL":
    "En la semana posterior al lanzamiento en EVM, la cuenta de X de RealFi pasó de unos 4.5k a 14k seguidores y el lanzamiento captó $1M adicional de TVL minorista",
  // Amulet
  "Grew the community from zero to a 150k+ peak in 2024 across X, Discord and Telegram; X reached 43k followers in January 2023":
    "Hice crecer la comunidad de cero a un máximo de 150k+ en 2024 entre X, Discord y Telegram; X alcanzó los 43k seguidores en enero de 2023",
  "Launched $AMU at an $18M market cap with $4M+ daily trading volume":
    "Lancé $AMU con una capitalización de $18M y un volumen diario de negociación de $4M+",
  "Ran global events across LATAM, Asia and Europe: TOKEN2049, DevCon, Solana Breakpoint, Avalanche Summit":
    "Organicé eventos internacionales en LATAM, Asia y Europa: TOKEN2049, DevCon, Solana Breakpoint, Avalanche Summit",
  "Led a marketing team of 12+, hiring half of it myself, with OKRs and KPIs":
    "Dirigí un equipo de marketing de 12+ personas, la mitad contratadas por mí, con OKR y KPI",
  "Converted 86% of testnet users to mainnet":
    "Convertí al 86% de los usuarios de la testnet en usuarios de la mainnet",
  "Managed budgets of up to $1M, with a focus on ROI and accountability for every penny":
    "Gestioné presupuestos de hasta $1M, con la vista puesta en el ROI y justificando cada céntimo",
  // Swyg
  "Grew revenue 10x in 3 months": "Hice crecer los ingresos 10x en 3 meses",
  "Grew the community from 1k to 20k in 3 months with LinkedIn and SEO-led strategies":
    "Hice crecer la comunidad de 1k a 20k en 3 meses con estrategias centradas en LinkedIn y SEO",
  "Achieved a $0.45 CPC through ICP-targeted ad campaigns":
    "Conseguí un CPC de $0.45 con campañas de anuncios segmentadas por perfil de cliente ideal (ICP)",
  "Came in and changed the product direction, playing a key role in the company's pivot and successful sale":
    "Llegué y le di un giro al producto; fui clave en el pivote de la empresa y en que se vendiera con éxito",
  "Proposed moving from AI tools recruiters used themselves to selling candidates, because business development wasn't getting sales":
    "Propuse pasar de ofrecer herramientas de IA que los recruiters usaban por su cuenta a vender candidatos, porque el desarrollo de negocio no conseguía ventas",
  "After the move to candidate pools, hundreds of candidates signed up and I ran 10+ interviews a day":
    "Tras el cambio a bolsas de candidatos, se registraron cientos de candidatos y llegué a hacer 10+ entrevistas al día",
  "Launched NextHop, the Swyg team's Chrome extension for LinkedIn, on Product Hunt":
    "Lancé en Product Hunt NextHop, la extensión de Chrome para LinkedIn del equipo de Swyg",
  // Hero / Raise
  "Led go-to-market, PR and community for the $HERO token launch, which raised $30M+ in 12 hours":
    "Dirigí el go-to-market, el PR y la comunidad del lanzamiento del token $HERO, que recaudó $30M+ en 12 horas",
  "Led communications through the merger of $HERO into $RAISE":
    "Dirigí la comunicación durante la fusión de $HERO en $RAISE",
  "The community was still large and active when I left":
    "La comunidad seguía siendo grande y activa cuando me fui",
  "Managed a team of 5": "Gestioné un equipo de 5 personas",
  // Globatalent
  "Led campaigns that helped raise $15M and launch $GBT, which hit a $100M peak market cap":
    "Dirigí campañas que ayudaron a recaudar $15M y a lanzar $GBT, que alcanzó una capitalización máxima de $100M",
  "Grew social communities to 120k": "Hice crecer las comunidades en redes sociales hasta 120k",
  "Ran KOL activations with professional footballers":
    "Organicé activaciones con futbolistas profesionales como KOL",
  // Before Web3
  "Sales, business development and account management in Manchester and London (Totaljobs, Adzuna, Synextra)":
    "Ventas, desarrollo de negocio y gestión de cuentas en Mánchester y Londres (Totaljobs, Adzuna, Synextra)",
  "Part-time sports journalist at Three and In":
    "Periodista deportivo a tiempo parcial en Three and In",

  // Tags
  "Token launch": "Lanzamiento de token",
  "Testnet growth": "Crecimiento de testnet",
  Gamification: "Gamificación",
  Community: "Comunidad",
  Events: "Eventos",
  "Team leadership": "Liderazgo de equipos",
  Paid: "Publicidad de pago",
  Exit: "Venta",
  Sports: "Deporte",
  Tokenisation: "Tokenización",
  Content: "Contenido",
  Website: "Web",
  Brand: "Marca",
  Launch: "Lanzamiento",
  Partnerships: "Alianzas",

  // Photo captions and descriptions
  "The RealFi event I organised at TOKEN2049 Singapore":
    "El evento de RealFi que organicé en TOKEN2049 Singapur",
  "A speaker on stage in front of a RealFi slide reading The Internet's Yield Layer, with Cardano branding on either side":
    "Un ponente en el escenario ante una diapositiva de RealFi con el texto The Internet's Yield Layer y la marca de Cardano a ambos lados",
  "The KOLZ team": "El equipo de KOLZ",
  "Rob Spitz and four KOLZ teammates in KOLZ hoodies and t-shirts, standing on stone steps outdoors":
    "Rob Spitz y cuatro compañeros de KOLZ con sudaderas y camisetas de KOLZ, de pie en unas escaleras de piedra al aire libre",
  "At the Sensay × KOLZ booth": "En el stand de Sensay × KOLZ",
  "Rob Spitz laughing with visitors behind the shared Sensay and KOLZ booth counter":
    "Rob Spitz riendo con visitantes tras el mostrador del stand compartido de Sensay y KOLZ",
  "The Amulet team, Singapore": "El equipo de Amulet, Singapur",
  "The Amulet team in Amulet t-shirts on a rooftop terrace at night, with Marina Bay Sands lit up behind them":
    "El equipo de Amulet con camisetas de Amulet en una azotea de noche, con Marina Bay Sands iluminado al fondo",
  "During my time at Swyg": "En mi etapa en Swyg",
  "Rob in a backwards pink cap and grey hoodie, sitting in a café":
    "Rob con una gorra rosa hacia atrás y una sudadera gris, sentado en una cafetería",
  "The Raise team": "El equipo de Raise",
  "The Raise team, a dozen people in matching black t-shirts, gathered around a green sofa in their office":
    "El equipo de Raise, una docena de personas con camisetas negras iguales, reunido en torno a un sofá verde en su oficina",
  "Illustrated portrait of Rob Spitz in a black t-shirt against a purple background":
    "Retrato ilustrado de Rob Spitz con una camiseta negra sobre fondo morado",

  // Sources
  "RealFi on Token Terminal": "RealFi en Token Terminal",
  "$HERO raise · Crowdfund Insider": "Ronda de $HERO · Crowdfund Insider",
  "$KOLZ presale 1 · GemPad": "Preventa 1 de $KOLZ · GemPad",
  "$KOLZ presale 2 · GemPad": "Preventa 2 de $KOLZ · GemPad",
  "Launch coverage · Binance News": "Cobertura del lanzamiento · Binance News",
  "Launch coverage · PrimeXBT": "Cobertura del lanzamiento · PrimeXBT",
  "$KOLZ on CoinMarketCap": "$KOLZ en CoinMarketCap",
  "Pondo on DefiLlama": "Pondo en DefiLlama",
  "$PNDO token sale · CoinCarp": "Venta del token $PNDO · CoinCarp",
  "Ito on Product Hunt": "Ito en Product Hunt",
  "NextHop on Product Hunt": "NextHop en Product Hunt",
  "0 → 43k X followers in 8 months · January 2023 X post": "De 0 a 43k seguidores en X en 8 meses · post de enero de 2023",
  "Amulet on DefiLlama": "Amulet en DefiLlama",

  // ── How I run marketing ─────────────────────────────────────────────────────
  "THE PROTOCOL · HOW I THINK": "EL PROTOCOLO · CÓMO PIENSO",
  "How I run marketing": "Cómo dirijo el marketing",
  "Every launch is different. The way I approach them isn't. Five steps I've refined over 9 years and 7 launches.":
    "Cada lanzamiento es distinto. Mi forma de abordarlos, no. Cinco pasos que he ido afinando a lo largo de 9 años y 7 lanzamientos.",
  Step: "Paso",
  "Read my take:": "Mi opinión:",
  "Story before noise": "La historia antes que el ruido",
  "Before a single post goes out, I nail the narrative: what this is, who it's for, and why it matters in one sentence a non-crypto person would understand. If people can't explain it to a friend, no amount of reach will save the launch.":
    "Antes de publicar un solo post, dejo clara la narrativa: qué es, para quién es y por qué importa, en una frase que entendería alguien ajeno al mundo cripto. Si la gente no sabe explicárselo a un amigo, no hay alcance que salve el lanzamiento.",
  "Build the crowd before launch day": "Reúne a tu público antes del día del lanzamiento",
  "Launches don't create communities; they reveal them. I build early with testnets, gamified onboarding, quests and ambassador programmes, so there's a real crowd ready on day one.":
    "Los lanzamientos no crean comunidades: las revelan. Empiezo pronto, con testnets, onboarding gamificado, quests y programas de embajadores, para que el primer día ya haya un público real esperando.",
  "Borrow trust, not just reach": "Toma prestada la confianza, no solo el alcance",
  "New protocols haven't earned trust yet, so I borrow it – from partners, KOLs and ecosystem leaders who actually fit the product. I pick creators for relevance to the audience, not follower count.":
    "Un protocolo nuevo aún no se ha ganado la confianza, así que la tomo prestada: de partners, KOL y referentes del ecosistema que encajan de verdad con el producto. Elijo a los creadores por su relevancia para la audiencia, no por su número de seguidores.",
  "Measure what actually matters": "Mide lo que importa de verdad",
  "Impressions are easy to buy. I track what proves the product is working: TVL, active wallets, retention and cost per retained user. Every campaign has to earn its place in those numbers.":
    "Las impresiones son fáciles de comprar. Yo sigo lo que demuestra que el producto funciona: TVL, wallets activas, retención y coste por usuario retenido. Cada campaña tiene que ganarse su sitio en esas cifras.",
  "Keep them after the hype": "Consérvalos cuando pase el hype",
  "The real work starts after launch. Consistent content, live community programmes and events keep people around when the market turns – that's how a community lasts through a bear market.":
    "El trabajo de verdad empieza después del lanzamiento. Contenido constante, programas de comunidad activos y eventos hacen que la gente se quede cuando el mercado se gira: así es como una comunidad aguanta un mercado bajista.",

  // ── Speaking ────────────────────────────────────────────────────────────────
  "ON STAGE · ON THE FLOOR": "EN EL ESCENARIO · A PIE DE STAND",
  "Speaking & events": "Ponencias y eventos",
  "PANEL · Building the Future of DeFi: Ecosystem Growth Strategies · ETHDenver · with Aleo, PayPal and OG Labs":
    "PANEL · Building the Future of DeFi: Ecosystem Growth Strategies · ETHDenver · con Aleo, PayPal y OG Labs",
  "Rob Spitz on stage with three other panellists at ETHDenver, in front of a slide reading Building the Future of DeFi: Ecosystem Growth Strategies":
    "Rob Spitz en el escenario con otros tres ponentes en ETHDenver, ante una diapositiva con el texto Building the Future of DeFi: Ecosystem Growth Strategies",
  "Working the floor at the KOLZ booth": "Atendiendo a visitantes en el stand de KOLZ",
  "Rob Spitz talking with a visitor at the KOLZ booth":
    "Rob Spitz hablando con un visitante en el stand de KOLZ",
  "On record · sound on": "Grabado · con sonido (en inglés)",
  "Introducing Pondo on stage": "Presentando Pondo en el escenario",
  "My intro on the Building the Future of DeFi panel, as Pondo's head of marketing.":
    "Mi presentación en el panel Building the Future of DeFi, como Head of Marketing de Pondo.",
  "Rob Spitz holding a microphone on the ETHDenver panel, seated between two other panellists":
    "Rob Spitz con un micrófono en el panel de ETHDenver, sentado entre otros dos ponentes",
  "KOLZ × SENSAY BOOTH · 0:42": "STAND DE KOLZ × SENSAY · 0:42",
  "KOLZ in 40 seconds": "KOLZ en 40 segundos",
  "The pitch I gave to camera at the KOLZ and Sensay booth.":
    "El pitch que grabé a cámara en el stand de KOLZ y Sensay.",
  "Rob Spitz speaking to camera in front of a KOLZ banner reading AI Layer for Influencer Marketing":
    "Rob Spitz hablando a cámara ante una lona de KOLZ con el texto AI Layer for Influencer Marketing",
  SPEAKER: "PONENTE",
  ORGANISER: "ORGANIZADOR",
  EVENTS: "EVENTOS",
  "Open to speaking on Web3 growth, RWA marketing and community building.":
    "Me apunto a dar charlas sobre crecimiento en Web3, marketing de RWA y cómo crear comunidades.",
  "Event log": "Registro de eventos",
  entries: "entradas",
  "Get in touch →": "¿Hablamos? →",
  "Tap for sound": "Toca para activar el sonido",
  "Play with sound": "Reproducir con sonido",
  Pause: "Pausar",
  Play: "Reproducir",

  // ── Ask my wallet ───────────────────────────────────────────────────────────
  "QUERY THE CHAIN": "CONSULTA LA CADENA",
  "Ask my wallet": "Pregunta a mi wallet",
  "Ask my AI": "Pregunta a mi IA",
  "An AI assistant that answers from my CV and case studies. It can get things wrong, so check anything important with me.":
    "Un asistente de IA que responde a partir de mi CV y mis casos de estudio. Puede equivocarse, así que, si algo es importante, mejor pregúntamelo a mí.",
  "ask about my work…": "pregunta por mi trabajo…",
  "What did Rob achieve at RealFi?": "¿Qué ha conseguido Rob en RealFi?",
  "Has he managed teams?": "¿Ha dirigido equipos?",
  "What evidence backs his numbers?": "¿Qué pruebas respaldan sus cifras?",
  "Is he more than a crypto marketer?": "¿Es algo más que un marketer cripto?",
  "Every answer ends by saying what it rests on:": "Cada respuesta termina indicando en qué se basa:",
  "a figure with public evidence you can open": "una cifra con una prueba pública que puedes abrir",
  "Rob's CV": "CV de Rob",
  "on his CV and this site; he can walk you through it":
    "está en su CV y en esta web; él te lo cuenta con detalle",
  Recommendation: "Recomendación",
  "what a named colleague wrote about him":
    "lo que escribió sobre él un compañero, con nombre y apellidos",
  "Not on record": "Sin constancia",
  "not covered here; best asked on a call": "aquí no sale; mejor pregúntaselo en una llamada",
  "Hiring? See the CV page": "¿Estás contratando? Mira la página del CV",
  "wallet connected. Ask a question below or pick one to start.":
    "wallet conectada. Escribe una pregunta abajo o elige una para empezar.",
  "You asked: ": "Has preguntado: ",
  "reading the chain": "leyendo la cadena",
  Conversation: "Conversación",
  "Example questions": "Preguntas de ejemplo",
  "Your question about Rob": "Tu pregunta sobre Rob",
  "Stop the answer": "Detener la respuesta",
  "Send question": "Enviar la pregunta",
  "The wallet can't answer right now. Please try again.":
    "La wallet no puede responder ahora mismo. Inténtalo de nuevo.",
  "No answer came back. Please try again.": "No ha llegado ninguna respuesta. Inténtalo de nuevo.",
  "Stopped.": "Detenido.",
  "The connection dropped before the answer finished.":
    "La conexión se cortó antes de terminar la respuesta.",
  "The connection dropped. Please try again.": "Se ha cortado la conexión. Inténtalo de nuevo.",
  "That question could not be read.": "No he podido leer esa pregunta.",
  "The wallet is busy right now. Try again in a minute.":
    "La wallet está ocupada ahora mismo. Inténtalo de nuevo en un minuto.",
  "The wallet can't answer right now. Please email Rob instead.":
    "La wallet no puede responder ahora mismo. Mejor escribe a Rob por correo.",
  "Or ask your own AI": "O pregúntale a tu propia IA",
  "My whole career as one Markdown file, written for AI assistants. Open it in yours and ask whatever you like.":
    "Toda mi trayectoria en un único archivo Markdown, escrito para asistentes de IA (en inglés). Ábrelo en el tuyo y pregunta lo que quieras.",
  "Read https://robspitz.com/robspitz.md and tell me who Rob Spitz is and what he has delivered. Use only what the file says, link the evidence it gives, then ask what I'd like to know next.":
    "Lee https://robspitz.com/robspitz.md y dime quién es Rob Spitz y qué ha conseguido. Usa solo lo que dice el archivo, enlaza las pruebas que aporta, respóndeme en español y después pregúntame qué más quiero saber.",
  "Copy prompt": "Copiar el prompt",
  "View the file": "Ver el archivo",
  Download: "Descargar",
  "If your AI can't open links, download the file and attach it.":
    "Si tu IA no puede abrir enlaces, descarga el archivo y adjúntalo.",
  "Open in": "Abrir en",

  // ── Beyond the CV teaser (the page itself: es-beyond.ts) ────────────────────
  "That's the CV. Here's the rest of me.": "Hasta aquí, el CV. Ahora, el resto.",
  "Manchester, family, football shirts, a Goldenballs appearance and a quiz you will probably fail. The person you'd actually be working with.":
    "Mánchester, familia, camisetas de fútbol, una aparición en Goldenballs y un test que seguramente suspenderás. La persona con la que trabajarías de verdad.",
  "Go beyond the CV": "Ir más allá del CV",

  // ── Contact ─────────────────────────────────────────────────────────────────
  "INITIATE TRANSACTION": "INICIAR TRANSACCIÓN",
  "Let's build something.": "Hagamos algo juntos.",
  "Leading marketing at RealFi. Always up for a good conversation about launches, growth and what comes next.":
    "Dirijo el marketing de RealFi. Siempre me apetece una buena charla sobre lanzamientos, crecimiento y lo que venga después.",
  "Copy email address": "Copiar la dirección de correo",
  "Email address copied": "Dirección de correo copiada",

  // ── CV page ─────────────────────────────────────────────────────────────────
  "RECRUITER VIEW": "RESUMEN PARA RECRUITERS",
  "9 years taking products from zero to launch and growing them across fintech, Web3 and AI: product launches, go-to-market, community and partnerships. Currently leading marketing at RealFi, a Cardano-native RWA stablecoin protocol.":
    "9 años llevando productos de cero al lanzamiento y haciéndolos crecer en fintech, Web3 e IA: lanzamientos de producto, go-to-market, comunidad y alianzas. Ahora dirijo el marketing de RealFi, un protocolo de stablecoins RWA nativo de Cardano.",
  "Best fit": "Dónde encajo mejor",
  "Making complex financial products simple: stablecoins and RWA, fintech, Web3 and AI":
    "Hacer sencillos los productos financieros complejos: stablecoins y RWA, fintech, Web3 e IA",
  "REMOTE PREFERRED": "MEJOR EN REMOTO",
  "ENGLISH · NATIVE": "INGLÉS · NATIVO",
  "SPANISH · FLUENT": "ESPAÑOL · FLUIDO",
  "Recent roles": "Puestos recientes",
  "Full career timeline": "Cronología completa de mi carrera",
  "Working with me": "Trabajar conmigo",
  "Download full CV": "Descargar el CV completo",

  // Capability map
  "CAPABILITY MAP · WHAT I CAN DO": "MAPA DE CAPACIDADES · LO QUE SÉ HACER",
  "More than a crypto marketer": "Más que un marketer cripto",
  "Web3 is where the proof is, not the limit of what I do. Every capability below links to the project that shows it.":
    "Web3 es donde están las pruebas, no el límite de lo que hago. Cada capacidad enlaza con el proyecto que la demuestra.",
  "Marketing leadership": "Liderazgo de marketing",
  "Go-to-market and launches": "Go-to-market y lanzamientos",
  "Growth and commercial measurement": "Crecimiento y medición comercial",
  "Team and agency leadership": "Liderazgo de equipos y agencias",
  "Product, brand and AI execution": "Ejecución de producto, marca e IA",
  "Go-to-market & launches": "Go-to-market y lanzamientos",
  "Growth & measurement": "Crecimiento y medición",
  "Partnerships & creators": "Alianzas y creadores",
  "PR & media": "PR y medios",
  "Brand, story & web": "Marca, relato y web",
  "Events & speaking": "Eventos y ponencias",
  "Team & agency leadership": "Liderazgo de equipos y agencias",
  "Product & AI": "Producto e IA",
  "Launches taken from testnet to mainnet and from presale to token launch.":
    "Lanzamientos llevados de la testnet a la mainnet y de la preventa al lanzamiento del token.",
  "I track what proves a product is working: deposits, active users, retention and revenue.":
    "Sigo lo que demuestra que un producto funciona: depósitos, usuarios activos, retención e ingresos.",
  "Communities built before launch day and kept after the hype.":
    "Comunidades creadas antes del día del lanzamiento y que siguen ahí cuando pasa el hype.",
  "Co-marketing, grants and creators chosen for fit with the audience, not follower count.":
    "Co-marketing, subvenciones y creadores elegidos por su encaje con la audiencia, no por su número de seguidores.",
  "Launch communications, press relationships and PR agency management.":
    "Comunicación de lanzamientos, relación con la prensa y gestión de agencias de PR.",
  "Positioning a non-specialist can repeat, carried through to naming and the website itself.":
    "Un posicionamiento que cualquiera puede repetir, llevado hasta el naming y la propia web.",
  "Side events, booths and stages across Asia, Europe, LATAM and the US.":
    "Side events, stands y escenarios en Asia, Europa, LATAM y EE. UU.",
  "Hiring, setting goals and running in-house teams alongside agencies.":
    "Contratar, fijar objetivos y dirigir equipos internos junto a agencias.",
  "I ship product as well as promote it, and use AI to do it faster.":
    "No solo promociono producto: también lo construyo y lo lanzo, y uso la IA para ir más rápido.",
  "RealFi · testnet to mainnet": "RealFi · de testnet a mainnet",
  "KOLZ · presale to TGE": "KOLZ · de la preventa al TGE",
  "Hero · token sale launch": "Hero · lanzamiento de la venta del token",
  "RealFi · deposits and active wallets": "RealFi · depósitos y wallets activas",
  "Pondo · community growth and staked Aleo": "Pondo · crecimiento de la comunidad y Aleo en staking",
  "Swyg · revenue and paid acquisition": "Swyg · ingresos y captación de pago",
  "Amulet · community from zero (2024 peak)": "Amulet · comunidad desde cero (máximo en 2024)",
  "Pondo · ambassador programmes": "Pondo · programas de embajadores",
  "Globatalent · social communities": "Globatalent · comunidades en redes sociales",
  "RealFi · co-marketing and a Cardano grant": "RealFi · co-marketing y una subvención de Cardano",
  "KOLZ · KOL network on X and Telegram": "KOLZ · red de KOL en X y Telegram",
  "Globatalent · pro footballer activations":
    "Globatalent · activaciones con futbolistas profesionales",
  "Hero / Raise · launch PR and merger comms":
    "Hero / Raise · PR del lanzamiento y comunicación de la fusión",
  "RealFi · PR and media relationships": "RealFi · PR y relación con los medios",
  "Globatalent · PR and content": "Globatalent · PR y contenido",
  "RealFi · realfi.co and the USDrf naming": "RealFi · realfi.co y el naming de USDrf",
  "KOLZ · brand tone and content strategy": "KOLZ · tono de marca y estrategia de contenidos",
  "RealFi · TOKEN2049 Singapore events": "RealFi · eventos en TOKEN2049 Singapur",
  "Pondo · ETHDenver panel": "Pondo · panel en ETHDenver",
  "Amulet · hiring, OKRs and KPIs": "Amulet · contratación, OKR y KPI",
  "RealFi · team of two plus PR and growth agencies":
    "RealFi · equipo de dos personas más agencias de PR y de crecimiento",
  "Hero / Raise · team leadership": "Hero / Raise · liderazgo de equipo",
  "RealFi · realfi.co built solo with AI": "RealFi · realfi.co, creada en solitario con IA",
  "Swyg · changed the product direction": "Swyg · cambio de rumbo del producto",
  "Pondo · Ito, top 5 on Product Hunt": "Pondo · Ito, top 5 en Product Hunt",

  // ── Command bar (game commands: es-more.ts) ─────────────────────────────────
  "Command not found. Try /cv, /book-call or /proof.":
    "Comando no encontrado. Prueba /cv, /book-call o /proof.",
  "Command bar": "Barra de comandos",
  "Type a command": "Escribe un comando",
  Commands: "Comandos",
  "Open the CV page": "Abrir la página del CV",
  "Book a call with me": "Reservar una llamada conmigo",
  "Jump to the results and their evidence": "Ir a los resultados y sus pruebas",
  "See the case studies": "Ver los casos de estudio",
  "Beyond the CV: the person behind it": "Más allá del CV: la persona detrás del CV",
  "Get in touch": "Ponte en contacto",
  "Write to rspitzy@me.com": "Escribir a rspitzy@me.com",

  // ── Case-study pages ────────────────────────────────────────────────────────
  "CASE STUDY": "CASO DE ESTUDIO",
  Role: "Puesto",
  Company: "Empresa",
  Year: "Año",
  "Who did what": "Quién hizo qué",
  "I owned": "De esto me encargué yo",
  "I led with the team": "Lo dirigí con el equipo",
  "The product achieved": "Lo que logró el producto",
  "Where it stands": "En qué punto está",
  "The challenge": "El reto",
  "What I did": "Qué hice",
  Results: "Resultados",
  Media: "Imágenes",
  "Screen recording": "Grabación de pantalla",
  "Build log": "Registro de construcción",
  "Image pending": "Imagen pendiente",
  "Case studies": "Casos de estudio",
  "All case studies": "Todos los casos de estudio",
  "← Back to work": "← Volver a los proyectos",
  "Next case study →": "Siguiente caso de estudio →",

  // RealFi website
  "RealFi website": "Web de RealFi",
  "RWA · Website · 2026": "RWA · Web · 2026",
  "Making real-world-asset stablecoins make sense to everyone":
    "Stablecoins respaldadas por activos reales que cualquiera puede entender",
  "Narrative, design and build, done myself with AI":
    "Narrativa, diseño y desarrollo, hechos por mí con IA",
  "I created realfi.co myself: the narrative, the design and the build. I built it with Lovable, Claude and Gemini, and its content is managed through Sanity.":
    "Creé realfi.co yo mismo: la narrativa, el diseño y el desarrollo. La construí con Lovable, Claude y Gemini, y su contenido se gestiona con Sanity.",
  "The narrative and messaging for the whole site": "La narrativa y los mensajes de toda la web",
  "Design and build of realfi.co, from brief to launch":
    "El diseño y el desarrollo de realfi.co, del briefing al lanzamiento",
  "Naming the two tokens, USDrf and sUSDrf": "El nombre de los dos tokens, USDrf y sUSDrf",
  "The explainer video series that sits alongside the site":
    "La serie de vídeos explicativos que acompaña a la web",
  "Content updates as the product grows, supported by my team of two":
    "Las actualizaciones de contenido a medida que crece el producto, con el apoyo de mi equipo de dos personas",
  "realfi.co is live": "realfi.co está online",
  "RealFi's EVM launch went live on 10 December 2026; the site continues to evolve":
    "RealFi se lanzó en EVM el 10 de diciembre de 2026; la web sigue evolucionando",
  "I created realfi.co – the narrative, the design and the build – so everyday people, not just DeFi natives, could understand what RealFi does and why it matters. It's live and continues to evolve following RealFi's EVM launch on 10 December 2026.":
    "Creé realfi.co (la narrativa, el diseño y el desarrollo) para que cualquiera, y no solo quien ya vive en DeFi, pudiera entender qué hace RealFi y por qué importa. Está online y sigue evolucionando tras el lanzamiento de RealFi en EVM el 10 de diciembre de 2026.",
  "Most DeFi sites are written for people who already understand DeFi. RealFi's product – a Cardano-native, real-world-asset-backed stablecoin – needed to make sense to a much wider audience without losing credibility with crypto-native users and partners.":
    "La mayoría de las webs de DeFi están escritas para quien ya entiende DeFi. El producto de RealFi, una stablecoin nativa de Cardano respaldada por activos del mundo real, tenía que entenderlo un público mucho más amplio sin perder credibilidad ante los usuarios y partners del mundo cripto.",
  "Defined the new narrative and messaging hierarchy for the site":
    "Definí la nueva narrativa y la jerarquía de mensajes de la web",
  "Restructured the site around simple questions: what it is, where returns come from, how it works":
    "Reorganicé la web en torno a preguntas sencillas: qué es, de dónde sale la rentabilidad y cómo funciona",
  "Designed the site myself and took it from brief to launch":
    "Diseñé la web yo mismo y la llevé del briefing al lanzamiento",
  "Built it with Lovable, Claude and Gemini, with content managed through Sanity":
    "La construí con Lovable, Claude y Gemini, con el contenido gestionado en Sanity",
  "Paired the site with an explainer video series to make the product easier to understand":
    "Acompañé la web con una serie de vídeos explicativos para que el producto sea más fácil de entender",
  "Visit realfi.co": "Visitar realfi.co",
  "The realfi.co homepage: the headline Stable money you hold. Real-world yield you choose. beside a glowing green orb and an sUSDrf rate card":
    "La página de inicio de realfi.co: el titular Stable money you hold. Real-world yield you choose. junto a una esfera verde brillante y una tarjeta con el tipo de sUSDrf",
  "realfi.co today": "realfi.co hoy",
  Narrative: "Narrativa",
  "One plain-language story for the whole product: what it is, where returns come from, how it works.":
    "Un único relato en lenguaje claro para todo el producto: qué es, de dónde sale la rentabilidad y cómo funciona.",
  "Design & build": "Diseño y desarrollo",
  "Designed and built by me with Lovable, using Claude and Gemini along the way.":
    "Diseñada y construida por mí con Lovable, con la ayuda de Claude y Gemini.",
  Publishing: "Publicación",
  "Content is pushed through Sanity, so pages can be updated without a rebuild.":
    "El contenido se publica a través de Sanity, así que las páginas se actualizan sin reconstruir la web.",
  "Shipped alongside the explainer video series.":
    "Lanzada junto a la serie de vídeos explicativos.",
  Now: "Ahora",
  "Still building: the site keeps growing with the product.":
    "Sigo construyendo: la web crece con el producto.",
  Next: "Siguiente",
  "RealFi launched on EVM on 10 December 2026.": "RealFi se lanzó en EVM el 10 de diciembre de 2026.",

  // RealFi launch
  "RealFi launch": "Lanzamiento de RealFi",
  "GTM · Launch · 2026": "GTM · Lanzamiento · 2026",
  "From testnet to $5.6M deposited in month one":
    "De la testnet a $5.6M depositados en el primer mes",
  "Testnet, mainnet campaign, partners and TOKEN2049 events":
    "Testnet, campaña de mainnet, partners y eventos en TOKEN2049",
  "I joined RealFi as Head of Marketing and I make the marketing decisions. I set the strategy, advise the business and execute a lot myself, supported by an SPO lead I brought in and manage, marketing execution support, and PR and growth agencies.":
    "Entré en RealFi como Head of Marketing y las decisiones de marketing las tomo yo. Marco la estrategia, asesoro al negocio y buena parte de la ejecución la hago yo mismo, con el apoyo de un responsable de SPO al que fiché y dirijo, de ayuda para la ejecución de marketing y de agencias de PR y de crecimiento.",
  "Marketing strategy and the final call, from testnet to mainnet":
    "La estrategia de marketing y la última palabra, de la testnet a la mainnet",
  "The campaign that brought in 3,000+ testnet users before launch":
    "La campaña que atrajo a 3,000+ usuarios a la testnet antes del lanzamiento",
  "RealFi's TOKEN2049 Singapore events, and the Cardano grant application that paid for them":
    "Los eventos de RealFi en TOKEN2049 Singapur y la solicitud de la subvención de Cardano que los financió",
  "Partner relationships and co-marketing agreements, including Bitcoin and CoinDesk":
    "Las relaciones con partners y los acuerdos de co-marketing, incluidos Bitcoin y CoinDesk",
  "Mainnet launch and comms, with SPO and marketing execution support and me hands-on throughout":
    "El lanzamiento de la mainnet y su comunicación, con apoyo de SPO y de ejecución de marketing, y yo metido en el día a día de principio a fin",
  "KOL campaigns shared with our growth agency, alongside its work on growing deposits":
    "Las campañas con KOL, compartidas con nuestra agencia de crecimiento, junto a su trabajo para aumentar los depósitos",
  "PR with our PR agency, plus the SPO programme and EVM expansion marketing":
    "El PR con nuestra agencia de PR, además del programa de SPO y el marketing de la expansión a EVM",
  "I led go-to-market for RealFi's journey from testnet to mainnet and EVM expansion, running a two-person marketing team.":
    "Dirigí el go-to-market de RealFi en su paso de la testnet a la mainnet y la expansión a EVM, al frente de un equipo de marketing de dos personas.",
  "Launching a new stablecoin protocol into a crowded market, with a small team, and turning attention into real deposits rather than vanity metrics.":
    "Lanzar un nuevo protocolo de stablecoins en un mercado saturado, con un equipo pequeño, y convertir la atención en depósitos reales, no en métricas de vanidad.",
  "Built and grew the testnet community to 3,000+ users ahead of launch":
    "Creé la comunidad de la testnet y la hice crecer hasta 3,000+ usuarios antes del lanzamiento",
  "Planned and ran the mainnet launch campaign and comms across X, Discord, YouTube and partner channels":
    "Planifiqué y ejecuté la campaña de lanzamiento de la mainnet y su comunicación en X, Discord, YouTube y canales de partners",
  "Ran KOL and partner co-marketing for launch and the EVM expansion":
    "Llevé el co-marketing con KOL y partners para el lanzamiento y la expansión a EVM",
  "Organised RealFi's events at TOKEN2049 Singapore, funded by a Cardano grant I applied for and won":
    "Organicé los eventos de RealFi en TOKEN2049 Singapur, financiados con una subvención de Cardano que solicité y conseguí",
  "deposited in the first month": "depositados en el primer mes",
  "RealFi testnet growth dashboard showing 3,201 total active wallets with 23,591 farming wallets excluded, 40,654 on-chain actions and 3,195 activated wallets against a main target of 2,000":
    "Panel de crecimiento de la testnet de RealFi con 3,201 wallets activas en total y 23,591 wallets de farming excluidas, 40,654 acciones on-chain y 3,195 wallets activadas frente a un objetivo principal de 2,000",
  "Testnet dashboard: 3,195 activated wallets against a 2,000 target, with 23,591 farming wallets excluded":
    "Panel de la testnet: 3,195 wallets activadas frente a un objetivo de 2,000, con 23,591 wallets de farming excluidas",

  // Amulet
  "DeFi · Community · 2021–2024": "DeFi · Comunidad · 2021–2024",
  "150k+ community peak (2024) and an $18M token launch":
    "Máximo de 150k+ en la comunidad (2024) y lanzamiento de token de $18M",
  "Community, token launch, global events and the team behind them":
    "Comunidad, lanzamiento del token, eventos internacionales y el equipo que lo hizo posible",
  "InsurAce hired me first, then asked me to lead Amulet's marketing from before launch. I was one of the few team members who stayed on through the move to v2.":
    "Primero me fichó InsurAce y después me pidió que llevara el marketing de Amulet desde antes del lanzamiento. Fui uno de los pocos miembros del equipo que siguió durante el paso a la v2.",
  "All marketing strategy and direction, from pre-launch onwards":
    "Toda la estrategia y la dirección de marketing, desde antes del lanzamiento",
  "The MetaBears NFT collection launch": "El lanzamiento de la colección de NFT MetaBears",
  "Hired half of the 12+ person team and set its OKRs and KPIs":
    "Contraté a la mitad del equipo de 12+ personas y fijé sus OKR y KPI",
  "Budgets of up to $1M, with a focus on ROI and accountability for every penny":
    "Presupuestos de hasta $1M, con la vista puesta en el ROI y justificando cada céntimo",
  "All marketing, including the 150k+ community peak in 2024 and $AMU launch, with the team and open-source community contributors":
    "Todo el marketing, incluido el máximo de 150k+ en la comunidad en 2024 y el lanzamiento de $AMU, junto al equipo y a colaboradores de la comunidad open source",
  "Over three years I grew Amulet from zero to a 150k+ community peak in 2024 and led marketing for the $AMU token launch.":
    "En tres años hice crecer Amulet de cero a un máximo de 150k+ en la comunidad en 2024 y dirigí el marketing del lanzamiento del token $AMU.",
  "Building trust and a lasting community for a DeFi protection protocol through a bear market.":
    "Generar confianza y una comunidad duradera para un protocolo de protección DeFi en pleno mercado bajista.",
  "Grew the community across X, Discord and Telegram; X reached 43k followers in January 2023":
    "Hice crecer la comunidad en X, Discord y Telegram; X alcanzó los 43k seguidores en enero de 2023",
  "Led the $AMU token launch strategy": "Dirigí la estrategia de lanzamiento del token $AMU",
  "Personally organised all Amulet events, including the launch party and events across LATAM, Asia and Europe at TOKEN2049, DevCon, Solana Breakpoint and Avalanche Summit":
    "Organicé personalmente todos los eventos de Amulet, incluida la fiesta de lanzamiento y los eventos en LATAM, Asia y Europa en TOKEN2049, DevCon, Solana Breakpoint y Avalanche Summit",
  "Launched the MetaBears NFT collection while at Amulet, with strong demand from the first airdrop":
    "Lancé la colección de NFT MetaBears durante mi etapa en Amulet, con una fuerte demanda desde el primer airdrop",
  "community peak in 2024": "máximo de la comunidad en 2024",
  "market cap at launch": "de capitalización en el lanzamiento",
  "daily volume": "de volumen diario",
  "person team": "personas en el equipo",
  "Rob Spitz in an Amulet hoodie talking with a racing driver in a team garage, race cars behind them":
    "Rob Spitz con una sudadera de Amulet hablando con un piloto de carreras en el box de un equipo, con coches de carreras al fondo",
  "Partner meeting, Singapore": "Reunión con un partner, Singapur",
  "Rob Spitz in an Amulet t-shirt beside an Amulet banner on a rooftop overlooking the Singapore skyline at dusk":
    "Rob Spitz con una camiseta de Amulet junto a una lona de Amulet en una azotea con vistas al skyline de Singapur al atardecer",
  "Amulet side event, Singapore": "Side event de Amulet, Singapur",
  "Rob Spitz in an Amulet t-shirt on a terrace with Marina Bay Sands behind him":
    "Rob Spitz con una camiseta de Amulet en una terraza con Marina Bay Sands al fondo",
  "On the road for Amulet, Singapore": "De viaje con Amulet, Singapur",
  "Large Amulet banner at Breakpoint reading: Simple, reliable cover for everyone in Web3":
    "Gran lona de Amulet en Breakpoint con el texto: Simple, reliable cover for everyone in Web3",
  "Amulet branding at Breakpoint": "La marca Amulet en Breakpoint",
  "Lit Amulet sign with a QR code outside the Breakpoint venue at night":
    "Cartel luminoso de Amulet con un código QR en el exterior del recinto de Breakpoint, de noche",
  "Amulet at Breakpoint, after dark": "Amulet en Breakpoint, de noche",
  "MetaBears · the NFT collection I launched at Amulet":
    "MetaBears · la colección de NFT que lancé en Amulet",
  "MetaBears NFT: magenta bear in samurai clothes with a crab hat":
    "NFT de MetaBears: oso magenta con ropa de samurái y un sombrero de cangrejo",
  "MetaBears NFT: smiling yellow bear with a blue unicorn horn":
    "NFT de MetaBears: oso amarillo sonriente con un cuerno azul de unicornio",
  "MetaBears NFT: blue bear with a spell book and shield in a desert":
    "NFT de MetaBears: oso azul con un libro de hechizos y un escudo en un desierto",

  // Pondo
  "First zkNFT collection on Aleo: 3x engagement, 5x Aleo staked":
    "Primera colección de zkNFT en Aleo: 3x de engagement, 5x de Aleo en staking",
  "Privacy Pride zkNFT launch, ambassador programmes and ETHDenver":
    "Lanzamiento de los zkNFT Privacy Pride, programas de embajadores y ETHDenver",
  "I was Pondo's whole marketing function. The rest of the team was in the USA and focused on other projects, so I ran all of it.":
    "Yo era todo el departamento de marketing de Pondo. El resto del equipo estaba en EE. UU., centrado en otros proyectos, así que lo llevé todo yo.",
  "All of marketing: strategy, social, community, campaigns and events":
    "Todo el marketing: estrategia, redes sociales, comunidad, campañas y eventos",
  "The launch strategy and marketing behind Privacy Pride and Ito's top-5 Product Hunt launch":
    "La estrategia de lanzamiento y el marketing de Privacy Pride y del lanzamiento de Ito en Product Hunt, que entró en el top 5",
  "Go-to-market and community build-up for Privacy Pride":
    "El go-to-market y la creación de comunidad para Privacy Pride",
  "Ambassador programmes and Slack activations":
    "Los programas de embajadores y las activaciones en Slack",
  "On-chain tracking with Flipside, plus the quizzes, contests and prize campaigns built on it":
    "El seguimiento on-chain con Flipside y los quizzes, concursos y campañas con premios basados en él",
  "My ETHDenver panel appearance and the marketing around it":
    "Mi participación en el panel de ETHDenver y el marketing a su alrededor",
  "The Privacy Pride launch, delivered with Leo Wallet":
    "El lanzamiento de Privacy Pride, llevado a cabo con Leo Wallet",
  "KOL activations for the Ito testnet": "Las activaciones con KOL para la testnet de Ito",
  "First zkNFT collection on Aleo": "Primera colección de zkNFT en Aleo",
  "At Pondo I led marketing end to end: the Privacy Pride zkNFT launch with Leo Wallet, the Ito testnet, ambassador programmes and data-led community campaigns.":
    "En Pondo dirigí el marketing de principio a fin: el lanzamiento de los zkNFT Privacy Pride con Leo Wallet, la testnet de Ito, los programas de embajadores y campañas de comunidad basadas en datos.",
  "Privacy tech is hard to explain and testnets are hard to get people to care about. Pondo needed a launch story, an engaged community and real on-chain activity.":
    "La tecnología de privacidad es difícil de explicar y cuesta que a la gente le importe una testnet. Pondo necesitaba un relato de lanzamiento, una comunidad implicada y actividad on-chain real.",
  "active testers": "testers activos",
  "Aleo staked into Paleo": "de Aleo en staking en Paleo",
  engagement: "de engagement",
  "A prize winner holding a PlayStation 5 beside the Pondo koi mascot at the Pondo conference booth":
    "Un ganador con una PlayStation 5 junto a la mascota de Pondo, una carpa koi, en el stand de Pondo en una conferencia",
  "Rob Spitz handing an Xbox to a community campaign winner in front of a vintage city map mural":
    "Rob Spitz entregando una Xbox al ganador de una campaña de la comunidad ante un mural con un mapa antiguo de la ciudad",
  "Handing over a prize to a community campaign winner":
    "Entregando un premio al ganador de una campaña de la comunidad",
  "Prize giveaway at the Pondo booth": "Entrega de premios en el stand de Pondo",

  // ── Page titles and descriptions for search and link previews ───────────────
  "Rob Spitz – Head of Marketing | Product launches & go-to-market":
    "Rob Spitz – Head of Marketing | Lanzamientos y go-to-market",
  "Head of Marketing in Barcelona: launches and go-to-market in fintech, Web3 and AI. $30M+ raised in 12 hours, 150k+ community peak in 2024, $5.6M deposited in month one.":
    "Head of Marketing en Barcelona: lanzamientos y go-to-market en fintech, Web3 e IA. $30M+ recaudados en 12 horas, máximo de 150k+ en 2024, $5.6M el primer mes.",
  "Rob Spitz CV – Head of Marketing, launches and go-to-market":
    "CV de Rob Spitz – Head of Marketing, lanzamientos y go-to-market",
  "CV summary for Rob Spitz, Head of Marketing in Barcelona: launch results, recent roles across fintech, Web3 and AI, what he covers, and a link to book a call.":
    "Resumen del CV de Rob Spitz, Head of Marketing en Barcelona: resultados, puestos recientes en fintech, Web3 e IA, qué cubre y cómo reservar una llamada.",
  "RealFi website: making RWA stablecoins make sense":
    "Web de RealFi: stablecoins RWA que se entienden",
  "How Rob Spitz, Head of Marketing at RealFi, created realfi.co – narrative, design and build with AI tools – so everyday people can understand RWA stablecoins.":
    "Cómo Rob Spitz, Head of Marketing de RealFi, creó realfi.co (narrativa, diseño y desarrollo con IA) para que cualquier persona entienda las stablecoins RWA.",
  "RealFi launch: testnet to $5.6M deposited in month one":
    "RealFi: de la testnet a $5.6M en el primer mes",
  "Go-to-market case study: Rob Spitz led RealFi's marketing from testnet to mainnet and EVM expansion with a two-person team. $5.6M deposited in month one.":
    "Rob Spitz dirigió el marketing de RealFi de la testnet a la mainnet y la expansión a EVM con un equipo de dos personas. $5.6M depositados en el primer mes.",
  "Amulet: 150k+ community peak (2024) and $18M launch":
    "Amulet: máximo de 150k+ (2024) y lanzamiento de $18M",
  "Rob Spitz led Amulet’s marketing: a 150k+ community peak in 2024, grown from zero, and the $AMU token launch.":
    "Rob Spitz dirigió el marketing de Amulet: una comunidad creada desde cero, con un máximo de 150k+ en 2024, y el lanzamiento del token $AMU.",
  "Pondo: first zkNFT collection on Aleo, 5x Aleo staked":
    "Pondo: zkNFT en Aleo y 5x de Aleo en staking",
  "Case study: as Head of Marketing at Pondo, Rob Spitz led the Privacy Pride zkNFT launch with Leo Wallet, the Ito testnet and ambassador programmes.":
    "Como Head of Marketing de Pondo, Rob Spitz dirigió el lanzamiento de los zkNFT Privacy Pride con Leo Wallet, la testnet de Ito y programas de embajadores.",
};
