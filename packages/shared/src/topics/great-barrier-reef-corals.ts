import { defineTopic, svg } from "../define.ts";

export const greatBarrierReefCorals = defineTopic({
  slug: "great-barrier-reef-corals",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect x="0" y="92" width="320" height="108" fill="#277DA1" opacity="0.35"/>
     <rect x="0" y="0" width="320" height="14" fill="#DCEEF7" opacity="0.7"/>
     <path d="M36 14 L64 14 L118 150 L62 150 Z" fill="#F4F1EA" opacity="0.18"/>
     <path d="M176 14 L198 14 L246 150 L204 150 Z" fill="#F4F1EA" opacity="0.15"/>
     <path d="M0 168 Q80 156 160 166 Q240 176 320 160 L320 200 L0 200 Z" fill="#E9C46A"/>
     <rect x="50" y="120" width="9" height="50" rx="3" fill="#264653"/>
     <ellipse cx="54" cy="119" rx="40" ry="9" fill="#2A9D8F"/>
     <path d="M24 116 L24 116.1 M36 113 L36 113.1 M48 112 L48 112.1 M60 112 L60 112.1 M72 113 L72 113.1 M84 116 L84 116.1" stroke="#F6C453" stroke-width="3.5" stroke-linecap="round"/>
     <path d="M132 170 L132 142 L117 120 M132 142 L147 118 M117 120 L109 102 M117 120 L125 99 M147 118 L141 98 M147 118 L159 102 M132 154 L114 144" stroke="#E76F51" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M109 102 L109 102.1 M125 99 L125 99.1 M141 98 L141 98.1 M159 102 L159 102.1 M114 144 L114 144.1" stroke="#F4A261" stroke-width="9" stroke-linecap="round"/>
     <ellipse cx="200" cy="166" rx="31" ry="19" fill="#F4A261"/>
     <path d="M175 162 Q188 153 200 161 Q212 169 225 160 M179 172 Q191 164 203 171 Q214 177 223 171" stroke="#C9844A" stroke-width="2.5" fill="none" stroke-linecap="round"/>
     <path d="M274 172 L274 142 L260 122 M274 142 L290 120 M260 122 L254 106 M260 122 L268 104 M290 120 L284 102 M290 120 L300 106" stroke="#F4F1EA" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <polygon points="238.0,174.8 240.1,178.6 245.7,176.5 243.2,180.2 249.8,180.7 243.9,182.6 248.4,185.6 241.9,184.8 242.1,188.8 238.0,185.6 233.9,188.8 234.1,184.8 227.6,185.6 232.1,182.6 226.2,180.7 232.8,180.2 230.3,176.5 235.9,178.6" fill="#E56B6F"/>
     <circle cx="238" cy="182" r="2.5" fill="#E07A5F"/>
     <ellipse cx="96" cy="64" rx="15" ry="8" fill="#F6C453"/>
     <polygon points="109,64 122,55 122,73" fill="#F6C453"/>
     <circle cx="88" cy="62" r="1.8" fill="#2B2D42"/>
     <ellipse cx="232" cy="50" rx="10" ry="5.5" fill="#E07A5F"/>
     <polygon points="223,50 214,44 214,56" fill="#E07A5F"/>
     <circle cx="237" cy="49" r="1.4" fill="#2B2D42"/>
     <circle cx="152" cy="44" r="3" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>
     <circle cx="158" cy="32" r="2.2" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>
     <circle cx="150" cy="22" r="2.6" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>`,
    "#8FCBEF",
  ),
  relatedSlugs: ["con-dao-sea-turtles", "why-is-the-ocean-blue", "octopus-rna-and-color"],
  vocabulary: [
    {
      id: "polyp",
      term: { en: "polyp", vi: "polyp san hô" },
      explanation: {
        en: "A tiny, soft-bodied coral animal with a mouth ringed by tentacles. Thousands of polyps make up one coral colony.",
        vi: "Con vật san hô bé xíu, thân mềm, có cái miệng bao quanh bởi một vòng xúc tu. Hàng nghìn polyp hợp thành một tập đoàn san hô.",
      },
    },
    {
      id: "zooxanthellae",
      term: { en: "zooxanthellae", vi: "tảo cộng sinh zooxanthellae" },
      explanation: {
        en: "Single-celled algae that live inside coral cells. They make sugar from sunlight and share it with the coral.",
        vi: "Những tảo đơn bào sống bên trong tế bào san hô. Chúng dùng ánh nắng tạo ra đường rồi chia cho san hô.",
      },
    },
    {
      id: "coral-bleaching",
      term: { en: "coral bleaching", vi: "tẩy trắng san hô" },
      explanation: {
        en: "When heat stress breaks the partnership between a coral and its algae, the algae are lost and the coral turns pale or white.",
        vi: "Khi sốc nhiệt phá vỡ mối cộng sinh giữa san hô và tảo, tảo bị mất đi và san hô nhạt màu hoặc trắng bệch.",
      },
    },
    {
      id: "calcium-carbonate",
      term: { en: "calcium carbonate", vi: "canxi cacbonat" },
      explanation: {
        en: "The hard mineral corals use to build their skeletons. Limestone and eggshells are made mostly of it.",
        vi: "Khoáng chất cứng mà san hô dùng để xây bộ xương. Đá vôi và vỏ trứng chủ yếu được làm từ chất này.",
      },
    },
    {
      id: "mass-spawning",
      term: { en: "mass spawning", vi: "sinh sản đồng loạt" },
      explanation: {
        en: "When many corals release their eggs and sperm on the same few nights, so that eggs from different colonies can meet.",
        vi: "Khi rất nhiều san hô cùng thả trứng và tinh trùng trong vài đêm giống nhau, để trứng của tập đoàn này gặp được tinh trùng của tập đoàn khác.",
      },
    },
    {
      id: "ocean-acidification",
      term: { en: "ocean acidification", vi: "axit hóa đại dương" },
      explanation: {
        en: "The slow drop in seawater pH as the ocean absorbs carbon dioxide from the air. It makes building shells and skeletons harder.",
        vi: "Sự giảm dần độ pH của nước biển khi đại dương hấp thụ khí cacbonic từ không khí. Nó khiến việc xây vỏ và xương khó khăn hơn.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A white, bleached coral is already dead.",
      reality:
        "Bleaching means the coral has lost most of its algae and is starving, not that it has died. If the water cools within weeks, many corals take up algae again and survive. Long or extreme marine heatwaves, though, can kill large areas of coral.",
    },
    vi: {
      myth: "San hô đã trắng bệch tức là đã chết rồi.",
      reality:
        "Bị tẩy trắng nghĩa là san hô đã mất phần lớn tảo cộng sinh và đang bị đói, chứ chưa phải đã chết. Nếu nước biển mát lại trong vài tuần, nhiều san hô sẽ có lại tảo và sống sót. Tuy vậy, những đợt nắng nóng trên biển kéo dài hoặc quá gay gắt có thể giết chết san hô trên những vùng rất rộng.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where does most of a shallow reef coral's food come from?",
      choices: [
        "Tiny algae living inside its own cells",
        "Fish that swim into its tentacles",
        "Minerals soaked up from the rock beneath it",
      ],
      correctIndex: 0,
      explanation:
        "In sunlit water, the algae inside the coral make sugar from sunlight and pass much of it to their host. Polyps also catch plankton, mostly at night.",
    },
    vi: {
      question: "Đoán trước: san hô ở vùng nước nông lấy phần lớn thức ăn từ đâu?",
      choices: [
        "Từ những tảo li ti sống ngay trong tế bào của nó",
        "Từ những con cá lỡ bơi vào xúc tu",
        "Từ khoáng chất hút lên từ tảng đá bên dưới",
      ],
      correctIndex: 0,
      explanation:
        "Ở vùng nước nhiều nắng, tảo trong san hô dùng ánh sáng tạo ra đường rồi chuyển phần lớn cho vật chủ. Polyp cũng bắt thêm sinh vật phù du, chủ yếu vào ban đêm.",
    },
  },
  coReadPrompts: {
    en: [
      "If you were a tiny coral polyp, what would you want from your algae partner, and what would you give back?",
      "Why do you think so many corals spawn on the same night?",
      "What could people do, whether they live near the sea or far from it, to help corals?",
    ],
    vi: [
      "Nếu là một polyp san hô tí hon, con muốn bạn tảo giúp mình điều gì, và con sẽ giúp lại bạn ấy thế nào?",
      "Theo con, vì sao rất nhiều san hô lại cùng đẻ trứng vào một đêm?",
      "Dù sống gần biển hay ở rất xa biển, mình có thể làm gì để giúp san hô?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do tiny animals build the Great Barrier Reef?",
        dek: "The world's biggest coral reef was built by tiny animals, with help from even tinier partners living inside them.",
        body: "Off the coast of Queensland, in Australia, lies the Great Barrier Reef. It is the biggest coral reef system in the world, about 2,300 kilometres long and made of around 2,900 separate reefs. It is protected as a World Heritage site.\n\nCoral may look like rock or a plant, but it is an animal! A coral is made of many tiny animals called polyps, which are cousins of jellyfish. Each polyp has a soft body and a ring of little tentacles. Inside the coral live tiny algae. They use sunlight to make food, share it with the coral, and give many corals their golden-brown look. Polyps build hard limestone cups around themselves, and over thousands of years the cups pile up into a reef. Once a year, a few nights after a full moon in late spring, around November in Australia, many corals let out tiny bundles that can grow into baby corals, all at once, like an upside-down snowstorm.\n\nBut corals are in trouble. When the sea stays too hot for too long, the algae leave and the coral turns white. This is called bleaching. A bleached coral is not dead yet, and it can get better if the water cools down soon. If the heat lasts, it can starve. Spiky crown-of-thorns starfish, which eat coral, are another problem.",
        keyTakeaways: [
          "Corals are animals made of tiny polyps, and they are related to jellyfish.",
          "Tiny algae living inside corals make food from sunlight and share it with them.",
          "When the sea gets too hot, the algae leave and the coral turns white. This is bleaching.",
        ],
        didYouKnow:
          "Some coral colonies on the reef are hundreds of years old. A big, round boulder coral may have started growing before your great-great-grandparents were born.",
        quiz: {
          question: "What is a coral?",
          choices: [
            "A kind of bright rock",
            "An animal made of tiny polyps",
            "A seaweed that grows on rocks",
          ],
          correctIndex: 1,
          explanation:
            "Coral looks a bit like rock or a plant, but it is made of many tiny animals called polyps, cousins of jellyfish.",
        },
        previewQuestion: "Guess: is coral a rock, a plant or an animal?",
        tryAtHome: {
          title: "Fizzing eggshells",
          materials: [
            "A few pieces of clean eggshell from a cooked egg",
            "White vinegar",
            "A clear glass or jar",
            "A grown-up helper",
          ],
          steps: [
            "Ask a grown-up to rinse a few pieces of eggshell and put them in the glass.",
            "Pour in enough vinegar to cover them. Look closely: tiny bubbles start to form on the shell. The vinegar is eating into it.",
            "Leave the glass somewhere safe until tomorrow, then ask your grown-up to fish out a piece and let you feel it. Is it softer and thinner? Eggshells and coral skeletons are made of the same stuff, so acid is bad news for both. Do not drink the vinegar, and wash your hands afterwards.",
          ],
        },
      },
      explorer: {
        title: "Tiny builders and their sunlit partners",
        dek: "Reef-building corals are animals that keep algae inside their bodies, and that partnership is what marine heatwaves break.",
        body: "The Great Barrier Reef stretches for about 2,300 kilometres off Queensland, in north-eastern Australia. It is not one reef but around 2,900 individual reefs and hundreds of islands, and it was listed as a World Heritage site in 1981. Its builders are corals, animals in the same group as jellyfish and sea anemones. A coral colony is made of thousands of polyps, many only a few millimetres across, each with a mouth ringed by stinging tentacles that catch plankton, mostly at night.\n\nInside the polyps' cells live single-celled algae called zooxanthellae. During the day they use sunlight to make sugar, and they pass much of it to the coral. In return they get shelter, a sunny spot and the coral's waste, which is rich in the nitrogen and carbon dioxide they need. Well fed, the polyps build skeletons of calcium carbonate, the main ingredient of limestone. Generation after generation, skeletons pile up, and over thousands of years they become a reef.\n\nEvery year, a few nights after a full moon in late spring, many corals on the reef spawn together, releasing bundles of eggs and sperm into the water. Spawning at the same time makes it more likely that eggs from one colony meet sperm from another.\n\nHeat is the biggest threat. When the sea stays about 1 °C above its usual summer high for weeks, the algae are damaged and the partnership breaks down. The coral loses its algae, and its see-through tissue shows the white skeleton underneath. That is bleaching. Bleached corals can recover if the water cools in time, but many die if it does not. The reef suffered mass bleaching in 1998 and 2002, and again in 2016, 2017, 2020, 2022 and 2024. Outbreaks of crown-of-thorns starfish, which eat coral polyps, add to the damage.",
        keyTakeaways: [
          "Corals are animals related to jellyfish, built from many small polyps.",
          "Zooxanthellae algae inside the polyps make sugar from sunlight and share it with the coral.",
          "Long marine heatwaves break this partnership and cause bleaching, which can kill corals.",
        ],
        didYouKnow:
          "Many corals glow under blue or ultraviolet light because they make their own fluorescent proteins, a bit like the ones scientists use to light up cells in the lab.",
        quiz: {
          question: "What turns a bleached coral white?",
          choices: [
            "It gets covered in sea salt",
            "Its skin grows a white shell",
            "It loses its algae, so its white skeleton shows through",
          ],
          correctIndex: 2,
          explanation:
            "Coral tissue is mostly see-through. Without its algae, the white limestone skeleton underneath shows.",
        },
        previewQuestion: "How can an animal get its food from sunlight?",
        tryAtHome: {
          title: "Acid versus shell",
          materials: [
            "Pieces of clean eggshell from a cooked egg, plus a piece of chalk if you have one",
            "White vinegar",
            "Tap water",
            "Sparkling (fizzy) water",
            "Three clear cups and some labels",
            "An adult helper",
          ],
          steps: [
            "Label three cups: vinegar, tap water and fizzy water. Put a few pieces of eggshell in each, then pour in enough liquid to cover them.",
            "Watch for the first few minutes. Which cup shows bubbles? Those bubbles are carbon dioxide gas, released as acid breaks down the calcium carbonate in the shell.",
            "Leave the cups overnight somewhere safe and compare the shells the next day. Fizzy water is a very weak acid, made when carbon dioxide dissolves in water, so you may see little change.",
            "Think about it: seawater is still slightly alkaline, nothing like vinegar. But as it takes up carbon dioxide from the air it becomes a little less so, and even that small change makes it harder for corals to build skeletons.",
            "If you have chalk, drop a small piece into vinegar too. Some chalk is made of the same mineral as shells and fizzes, while some is made of gypsum and barely bubbles. Do not drink any of the liquids, and wash your hands at the end.",
          ],
        },
      },
      adult: {
        title: "The Great Barrier Reef: a living partnership under heat stress",
        dek: "The world's largest reef system is built by animals that farm algae. Repeated marine heatwaves are now testing how fast it can bounce back.",
        body: "The Great Barrier Reef runs for about 2,300 kilometres along the coast of Queensland, in north-eastern Australia. It is the largest coral reef system on Earth, a patchwork of around 2,900 individual reefs and roughly 900 islands. The marine park that protects it, set up in 1975, covers about 344,000 square kilometres, a little more than the land area of Vietnam. It was inscribed on the World Heritage List in 1981. The living reef you see today grew on older reef foundations after sea levels rose at the end of the last ice age, less than 10,000 years ago.\n\nReef-building corals are colonies of polyps, small animals related to jellyfish and sea anemones. Each polyp lays down a cup of calcium carbonate beneath itself, and colonies grow as polyps bud off new ones. The secret of their success is a partnership. Inside the coral's cells live single-celled algae, long called zooxanthellae and now grouped in a family called Symbiodiniaceae. In clear, sunlit water the algae can supply most of the coral's energy as sugars made by photosynthesis, while the coral provides shelter, carbon dioxide and nutrients. The algae's pigments give many corals their brown and golden tones, and the corals' own fluorescent proteins add greens, pinks and blues.\n\nMany reef corals reproduce in a spectacular mass spawning, first documented on the Great Barrier Reef by researchers at James Cook University in the early 1980s. A few nights after a full moon in late spring, usually between October and December, colonies across wide areas release bundles of eggs and sperm within a short window after dark. Water temperature, the lunar cycle and the timing of sunset all seem to help set the date.\n\nThe partnership is sensitive to heat. When water stays roughly 1 °C above the usual summer maximum for several weeks, the algae's photosynthetic machinery is damaged and starts producing harmful reactive molecules. The coral expels or loses its algae and turns pale or white, because its clear tissue now shows the skeleton. That is bleaching. A bleached coral is starving, not dead, and can regain its algae if temperatures fall soon enough. The Great Barrier Reef has had mass bleaching in 1998, 2002, 2016, 2017, 2020, 2022 and 2024. A study led by Terry Hughes estimated that the reef lost about 30 percent of its coral cover within months of the 2016 heatwave, with the northern third hit hardest. In 2022 the reef bleached during a La Niña year, normally a cooler phase, for the first time on record.\n\nHeat is not the only pressure. Crown-of-thorns starfish, spiny predators that eat coral polyps, periodically boom in number. Nutrient runoff from the land, which feeds the plankton their larvae eat, may help trigger outbreaks, though the causes are still debated. Divers control them by injecting each starfish with vinegar or bile salts. Cyclones also smash reefs apart. Corals are not only an Australian story. Vietnam has reefs too, in places such as Nha Trang Bay, where Hòn Mun became one of the country's first marine protected areas, and around Côn Đảo, and they face similar pressures.",
        keyTakeaways: [
          "The Great Barrier Reef is about 2,300 km long, has around 2,900 reefs, and has been World Heritage listed since 1981.",
          "Corals rely on algae in their cells for food, and long marine heatwaves break that partnership.",
          "Mass bleaching hit the reef seven times between 1998 and 2024, five of them from 2016 onward.",
        ],
        didYouKnow:
          "Divers fighting crown-of-thorns outbreaks can kill a starfish with a single injection of ordinary household vinegar.",
        quiz: {
          question: "What is coral bleaching?",
          choices: [
            "A coral losing the algae that feed it, usually because of heat stress",
            "Sunlight fading a coral like old paint",
            "A coral dying from water that is too salty",
          ],
          correctIndex: 0,
          explanation:
            "Heat stress breaks the partnership between coral and algae. The algae are lost, the coral pales, and it starves unless the water cools in time.",
        },
        previewQuestion: "Is a white, bleached coral already dead?",
      },
      deep_dive: {
        title: "Inside the coral symbiosis: sugars, carbonate and heat tolerance",
        dek: "Coral reefs run on a nutrient-swapping partnership and on carbonate chemistry. Both are under strain, and scientists are testing ways to help corals adapt.",
        body: "The coral–algal symbiosis is a tight nutrient loop in water that is usually poor in nutrients. Symbiodiniaceae cells live inside the coral's gut-lining cells, each wrapped in a host-made membrane called the symbiosome. The algae fix carbon by photosynthesis and hand a large share of it to the host. In shallow corals in bright light this can cover most of the coral's daily energy needs. Glycerol was long thought to be the main currency, but experiments with the sea anemone Aiptasia, a laboratory stand-in for corals, suggest glucose is a key transferred sugar, alongside lipids and other compounds. In return the host supplies carbon dioxide, ammonium and phosphate from its own metabolism and from the plankton it catches. The host also seems to keep its algae short of nitrogen, which may hold their numbers in check and steer more of their sugar toward the coral. Some research suggests that heat stress makes the host release more ammonium, so the algae grow and keep more sugar for themselves, unbalancing the partnership even before bleaching is visible.\n\nVisible bleaching follows when heat, often combined with strong sunlight, damages the algae's photosynthetic machinery. In the leading model, damage around photosystem II and the carbon-fixing steps lets surplus light energy generate reactive oxygen species, which can leak into host tissue. The host then expels or digests its symbionts, or they die in place. Reef managers track accumulated heat stress in degree heating weeks. About 4 °C-weeks above the usual summer maximum predicts significant bleaching, and about 8 predicts widespread bleaching and deaths. Bleaching is a spectrum, not a switch, and corals that pale but keep feeding on plankton tend to survive better.\n\nSkeleton building depends on carbonate chemistry. Corals lay down aragonite, a crystal form of calcium carbonate, in a thin layer of fluid beneath their tissue. They pump hydrogen ions out of that fluid, raising its pH so that calcium and carbonate ions combine more readily. Ocean acidification works against them. The ocean has absorbed roughly a quarter of the carbon dioxide released by people, and the average pH of surface seawater has fallen from about 8.2 to about 8.1 since before the Industrial Revolution, about a 30 percent rise in hydrogen ions. Dissolved carbon dioxide forms carbonic acid, and the extra hydrogen ions lock up carbonate as bicarbonate, lowering the aragonite saturation state. Experiments generally show slower calcification as saturation drops, though species differ and corals can partly compensate. Acidification also speeds the dissolving of reef sediments and the work of boring organisms, so the balance between reef growth and erosion may shift.\n\nNot all symbionts are equal. What were once called Symbiodinium clades A to I were reclassified in 2018 into several genera, including Symbiodinium, Breviolum, Cladocopium and Durusdinium. Cladocopium dominates many Indo-Pacific corals. Durusdinium, the former clade D, is often more heat tolerant. In a 2006 study on the Great Barrier Reef, Ray Berkelmans and Madeleine van Oppen found that corals which switched to clade D after bleaching gained roughly 1 to 1.5 °C of extra heat tolerance. There is a cost: corals hosting Durusdinium often grow more slowly and receive less carbon from their partners. Corals can shuffle the mix of symbionts they already carry, but how often adult corals take up genuinely new types from the water is still debated.\n\nBecause the ocean will keep warming for decades even if emissions fall, researchers are testing ways to buy time. In 2015 Madeleine van Oppen and the late Ruth Gates proposed assisted evolution: breeding heat-tolerant corals, moving heat-adapted larvae from warmer reefs to cooler ones, evolving symbionts in the lab, and adjusting coral microbiomes. In one study, a Cladocopium strain grown for years at high temperature made young corals more resistant to bleaching. Other teams rear larvae from collected spawn and settle them onto damaged reefs, an approach sometimes called coral IVF, or plant out fragments grown in nurseries. These methods can help individual sites, but the reef covers hundreds of thousands of square kilometres while most restoration still works at the scale of hectares. Few scientists see it as a substitute for cutting emissions.\n\nRecovery depends on what grows back. Fast-growing branching and plate-shaped Acropora corals can restore coral cover within about a decade if left undisturbed, which is why the Australian Institute of Marine Science recorded its highest coral cover since long-term monitoring began in the mid-1980s across the northern and central reef in 2022. Those same species are the most vulnerable to heat, storms and crown-of-thorns starfish, so such gains can vanish quickly, and surveys after the 2024 heatwave recorded fresh declines in parts of the reef. Slow-growing massive corals, some centuries old, take far longer to replace. Meanwhile the gap between severe bleaching events has shrunk. A 2018 analysis led by Terry Hughes found that the typical interval worldwide had fallen to about six years, shorter than most reefs need to recover fully. After the 2016 and 2017 events, the number of young corals settling on the Great Barrier Reef dropped sharply, which slowed the rebound further.",
        keyTakeaways: [
          "Symbiodiniaceae pass sugars such as glucose to their coral host and receive carbon dioxide and nutrients in return.",
          "Ocean acidification lowers carbonate saturation and makes it harder for corals to build aragonite skeletons.",
          "Heat-tolerant symbionts and assisted evolution may buy time, but recovery needs longer gaps between heatwaves.",
        ],
        didYouKnow:
          "Each year's growth leaves a band in the skeletons of massive corals, like tree rings, and scientists drill cores from centuries-old colonies to reconstruct past sea temperatures.",
        quiz: {
          question: "Why is hosting Durusdinium symbionts not a simple fix for warming?",
          choices: [
            "Durusdinium cannot use sunlight at all",
            "Corals often gain heat tolerance but grow more slowly and receive less carbon",
            "Durusdinium can only live in cold water",
          ],
          correctIndex: 1,
          explanation:
            "Durusdinium can add roughly 1 to 1.5 °C of tolerance, but it tends to share less of its sugar, so corals hosting it often grow more slowly.",
        },
        previewQuestion: "Could corals be helped to evolve faster than the ocean warms?",
        openQuestions: [
          "Can heat tolerance gained through selective breeding or lab-evolved symbionts persist and spread on wild reefs?",
          "How will warming and acidification together change the long-term balance between reef growth and erosion?",
          "Can adult corals take up new, more heat-tolerant symbiont types after bleaching, or only reshuffle the ones they already host?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Ai đã xây nên rạn san hô lớn nhất thế giới?",
        dek: "Rạn san hô lớn nhất thế giới được xây bởi những con vật tí hon, cùng với những người bạn còn tí hon hơn sống ngay trong mình chúng.",
        body: "Ngoài khơi bang Queensland của nước Úc có rạn san hô Great Barrier, hệ thống rạn san hô lớn nhất thế giới. Nó dài khoảng 2.300 kilômét, gồm chừng 2.900 rạn san hô nhỏ nối tiếp nhau, và quý giá đến mức được công nhận là Di sản Thế giới.\n\nSan hô trông như đá hay như cây, nhưng thật ra là động vật đấy! Mỗi khối san hô gồm rất nhiều con vật tí hon gọi là polyp, họ hàng của con sứa. Polyp có thân mềm và một vòng xúc tu nhỏ xíu. Sống bên trong san hô là những cây tảo li ti. Tảo dùng ánh nắng để làm ra thức ăn rồi chia cho san hô, và còn khoác cho nhiều loài san hô sắc nâu vàng ấm áp. Polyp tự xây quanh mình những chiếc cốc cứng bằng đá vôi, và qua hàng nghìn năm, những chiếc cốc ấy chồng lên nhau thành cả một rạn san hô. Mỗi năm một lần, vài đêm sau ngày trăng tròn cuối mùa xuân ở Úc, tức khoảng tháng 11, rất nhiều san hô cùng lúc thả ra những gói nhỏ xíu có thể lớn lên thành san hô con, trông như một trận tuyết rơi ngược dưới biển.\n\nNhưng san hô đang gặp nguy. Khi nước biển nóng quá lâu, tảo bỏ đi, và san hô trắng bệch ra. Người ta gọi đó là hiện tượng tẩy trắng. San hô bị tẩy trắng chưa chết ngay đâu, nếu nước sớm mát lại thì nó có thể khỏe lại. Nhưng nếu nóng kéo dài, san hô sẽ bị đói. Loài sao biển gai chuyên ăn san hô cũng là một mối lo nữa.",
        keyTakeaways: [
          "San hô là động vật, gồm rất nhiều polyp tí hon, họ hàng với con sứa.",
          "Những cây tảo li ti sống trong san hô dùng ánh nắng làm ra thức ăn và chia cho san hô.",
          "Khi biển quá nóng, tảo bỏ đi và san hô hóa trắng. Đó là hiện tượng tẩy trắng.",
        ],
        didYouKnow:
          "Có những khối san hô trên rạn đã sống mấy trăm năm. Một khối san hô tròn to như tảng đá có thể đã bắt đầu lớn từ trước cả thời ông bà của ông bà con.",
        quiz: {
          question: "San hô là gì?",
          choices: [
            "Một loại đá nhiều màu",
            "Một loài động vật gồm nhiều polyp tí hon",
            "Một loại rong mọc trên đá",
          ],
          correctIndex: 1,
          explanation:
            "San hô trông hơi giống đá hay cây cối, nhưng thật ra được tạo nên từ rất nhiều con vật tí hon gọi là polyp, họ hàng của con sứa.",
        },
        previewQuestion: "Đoán xem: san hô là đá, là cây hay là con vật?",
        tryAtHome: {
          title: "Vỏ trứng sủi bọt",
          materials: [
            "Vài mảnh vỏ trứng sạch, lấy từ trứng đã luộc",
            "Giấm trắng",
            "Một chiếc cốc hoặc lọ thủy tinh trong",
            "Một người lớn giúp sức",
          ],
          steps: [
            "Nhờ người lớn rửa sạch vài mảnh vỏ trứng rồi bỏ vào cốc.",
            "Rót giấm vào cho ngập vỏ trứng. Nhìn thật kỹ nhé: những bọt khí li ti bắt đầu bám lên vỏ. Giấm đang ăn mòn vỏ trứng đấy.",
            "Để cốc ở chỗ an toàn đến hôm sau, rồi nhờ người lớn vớt một mảnh vỏ ra cho con sờ thử. Nó có mềm và mỏng đi không? Vỏ trứng và bộ xương san hô được làm từ cùng một chất, nên axit chẳng tốt cho cả hai. Con đừng uống giấm, và nhớ rửa tay sau khi làm xong nhé.",
          ],
        },
      },
      explorer: {
        title: "Những người thợ xây tí hon và bạn đồng hành mê nắng",
        dek: "San hô tạo rạn là động vật nuôi tảo ngay trong cơ thể mình, và chính mối quan hệ ấy bị những đợt nắng nóng trên biển phá vỡ.",
        body: "Rạn san hô Great Barrier trải dài khoảng 2.300 kilômét ngoài khơi bang Queensland, ở đông bắc nước Úc. Đó không phải một rạn duy nhất mà là chừng 2.900 rạn riêng lẻ cùng hàng trăm hòn đảo, và đã được công nhận là Di sản Thế giới từ năm 1981. Những người thợ xây ở đây là san hô, động vật cùng nhóm với sứa và hải quỳ. Một tập đoàn san hô gồm hàng nghìn polyp, nhiều con chỉ nhỏ vài milimét, con nào cũng có một cái miệng bao quanh bởi những xúc tu có tế bào châm để bắt sinh vật phù du, chủ yếu vào ban đêm.\n\nBên trong tế bào của polyp có những tảo đơn bào gọi là zooxanthellae, hay tảo cộng sinh. Ban ngày, tảo quang hợp, dùng ánh nắng tạo ra đường, rồi chuyển phần lớn số đường ấy cho san hô. Đổi lại, tảo có chỗ trú, có chỗ đón nắng và được nhận chất thải của san hô, vốn giàu nitơ và khí cacbonic mà tảo cần. Được nuôi no đủ, polyp xây bộ xương bằng canxi cacbonat, thành phần chính của đá vôi. Thế hệ này nối thế hệ khác, xương chồng lên xương, và qua hàng nghìn năm chúng thành một rạn san hô.\n\nMỗi năm, vài đêm sau ngày trăng tròn vào cuối mùa xuân ở Úc, rất nhiều san hô trên rạn cùng sinh sản đồng loạt, thả những gói trứng và tinh trùng vào nước. Đẻ cùng lúc như vậy giúp trứng của tập đoàn này dễ gặp tinh trùng của tập đoàn khác hơn.\n\nNắng nóng là mối đe dọa lớn nhất. Khi nước biển cao hơn mức nóng nhất thường lệ của mùa hè khoảng 1 °C trong nhiều tuần, tảo bị tổn thương và mối cộng sinh tan vỡ. San hô mất tảo, lớp mô trong suốt để lộ bộ xương trắng bên dưới. Đó là hiện tượng tẩy trắng. San hô bị tẩy trắng có thể hồi phục nếu nước kịp mát lại, nhưng nhiều tập đoàn sẽ chết nếu không. Rạn san hô này đã bị tẩy trắng hàng loạt vào các năm 1998 và 2002, rồi lại vào 2016, 2017, 2020, 2022 và 2024. Những đợt bùng phát của sao biển gai, loài chuyên ăn polyp san hô, càng làm thiệt hại thêm nặng nề.",
        keyTakeaways: [
          "San hô là động vật họ hàng với sứa, được tạo nên từ rất nhiều polyp nhỏ.",
          "Tảo cộng sinh zooxanthellae trong polyp quang hợp tạo ra đường và chia cho san hô.",
          "Những đợt nắng nóng kéo dài trên biển phá vỡ mối cộng sinh, gây tẩy trắng và có thể giết chết san hô.",
        ],
        didYouKnow:
          "Nhiều loài san hô phát sáng dưới ánh đèn xanh hoặc tia cực tím, vì chúng tự tạo ra những protein huỳnh quang, hơi giống loại protein mà các nhà khoa học dùng để làm sáng tế bào trong phòng thí nghiệm.",
        quiz: {
          question: "Điều gì khiến san hô bị tẩy trắng có màu trắng?",
          choices: [
            "Nó bị muối biển phủ kín",
            "Da nó mọc ra một lớp vỏ trắng",
            "Nó mất tảo cộng sinh, nên bộ xương trắng lộ ra",
          ],
          correctIndex: 2,
          explanation:
            "Mô san hô gần như trong suốt. Không còn tảo, bộ xương đá vôi trắng bên dưới hiện ra rõ mồn một.",
        },
        previewQuestion: "Làm sao một con vật có thể lấy thức ăn từ ánh nắng?",
        tryAtHome: {
          title: "Axit đấu với vỏ trứng",
          materials: [
            "Vài mảnh vỏ trứng sạch từ trứng đã luộc, có thêm một mẩu phấn thì càng tốt",
            "Giấm trắng",
            "Nước máy",
            "Nước khoáng có ga",
            "Ba chiếc cốc trong và giấy dán nhãn",
            "Một người lớn giúp sức",
          ],
          steps: [
            "Dán nhãn ba cốc: giấm, nước máy và nước có ga. Bỏ vài mảnh vỏ trứng vào mỗi cốc rồi rót chất lỏng vào cho ngập.",
            "Quan sát vài phút đầu. Cốc nào sủi bọt? Đó là khí cacbonic thoát ra khi axit phân hủy canxi cacbonat trong vỏ trứng.",
            "Để các cốc qua đêm ở chỗ an toàn rồi so sánh vỏ trứng vào hôm sau. Nước có ga là một axit rất yếu, sinh ra khi khí cacbonic hòa vào nước, nên có thể con chỉ thấy thay đổi rất ít.",
            "Ngẫm thử nhé: nước biển vẫn hơi kiềm, chẳng chua chút nào như giấm. Nhưng khi hấp thụ thêm khí cacbonic từ không khí, nó bớt kiềm đi từng chút, và chừng đó cũng đủ khiến san hô khó xây xương hơn.",
            "Nếu có phấn, con thả thử một mẩu vào giấm. Có loại phấn làm từ cùng khoáng chất với vỏ trứng nên sủi bọt, có loại làm từ thạch cao nên gần như không sủi. Không uống bất kỳ chất lỏng nào, và rửa tay sau khi làm xong.",
          ],
        },
      },
      adult: {
        title: "Rạn san hô Great Barrier: mối cộng sinh trước sức ép nắng nóng",
        dek: "Hệ thống rạn san hô lớn nhất thế giới được xây bởi những con vật nuôi tảo trong mình. Các đợt nắng nóng trên biển lặp đi lặp lại đang thử thách khả năng hồi phục của nó.",
        body: "Rạn san hô Great Barrier chạy dài khoảng 2.300 kilômét dọc bờ biển bang Queensland, ở đông bắc nước Úc. Đây là hệ thống rạn san hô lớn nhất Trái Đất, một tấm khảm gồm chừng 2.900 rạn riêng lẻ và khoảng 900 hòn đảo. Công viên biển bảo vệ nó, thành lập năm 1975, rộng khoảng 344.000 kilômét vuông, nhỉnh hơn cả diện tích đất liền của Việt Nam. Rạn được đưa vào danh sách Di sản Thế giới năm 1981. Phần rạn sống mà ta thấy hôm nay mọc lên trên nền những rạn cổ hơn, sau khi nước biển dâng vào cuối thời kỳ băng hà gần nhất, tức là chưa đến 10.000 năm trước.\n\nSan hô tạo rạn là những tập đoàn polyp, các con vật nhỏ họ hàng với sứa và hải quỳ. Mỗi polyp tiết ra bên dưới mình một chiếc cốc canxi cacbonat, và tập đoàn lớn dần nhờ polyp mới nảy chồi từ polyp cũ. Bí quyết thành công của chúng nằm ở một mối cộng sinh. Trong tế bào san hô có những tảo đơn bào, lâu nay gọi là zooxanthellae và nay được xếp vào họ Symbiodiniaceae. Ở vùng nước trong, nhiều nắng, tảo có thể cung cấp phần lớn năng lượng cho san hô dưới dạng đường tạo ra từ quang hợp, còn san hô cho tảo chỗ trú, khí cacbonic và chất dinh dưỡng. Sắc tố của tảo tạo nên các tông nâu và vàng của nhiều loài san hô, còn những protein huỳnh quang do chính san hô tạo ra thì góp thêm sắc xanh lá, hồng và lam.\n\nNhiều loài san hô sinh sản trong một mùa đẻ đồng loạt ngoạn mục, được các nhà nghiên cứu ở Đại học James Cook mô tả lần đầu trên rạn Great Barrier vào đầu thập niên 1980. Vài đêm sau ngày trăng tròn cuối mùa xuân ở Úc, thường trong khoảng tháng 10 đến tháng 12, các tập đoàn trên những vùng rộng lớn cùng thả gói trứng và tinh trùng trong một quãng thời gian ngắn sau khi trời tối. Nhiệt độ nước, chu kỳ trăng và giờ mặt trời lặn dường như cùng góp phần ấn định ngày đẻ.\n\nMối cộng sinh này rất nhạy cảm với nhiệt. Khi nước biển cao hơn mức nóng nhất thường lệ của mùa hè chừng 1 °C trong vài tuần, bộ máy quang hợp của tảo bị tổn thương và bắt đầu sinh ra những phân tử phản ứng gây hại. San hô tống tảo ra hoặc mất dần tảo, rồi nhạt màu hay trắng bệch vì lớp mô trong suốt để lộ bộ xương. Đó là hiện tượng tẩy trắng. San hô bị tẩy trắng đang đói chứ chưa chết, và có thể lấy lại tảo nếu nhiệt độ giảm kịp. Rạn Great Barrier đã bị tẩy trắng hàng loạt vào các năm 1998, 2002, 2016, 2017, 2020, 2022 và 2024. Một nghiên cứu do Terry Hughes dẫn đầu ước tính rạn mất khoảng 30% độ phủ san hô chỉ trong vài tháng sau đợt nóng năm 2016, nặng nhất là ở một phần ba phía bắc. Năm 2022, lần đầu tiên rạn bị tẩy trắng hàng loạt trong một năm La Niña, giai đoạn vốn thường mát hơn.\n\nNắng nóng không phải sức ép duy nhất. Sao biển gai, loài săn mồi đầy gai chuyên ăn polyp san hô, cứ định kỳ lại bùng phát. Nước chảy tràn từ đất liền mang theo chất dinh dưỡng, nuôi sinh vật phù du mà ấu trùng sao biển ăn, có thể góp phần gây bùng phát, dù nguyên nhân vẫn còn tranh cãi. Thợ lặn kiểm soát chúng bằng cách tiêm giấm hoặc muối mật vào từng con. Bão nhiệt đới cũng đập nát các rạn. Và san hô không chỉ là chuyện của nước Úc. Việt Nam cũng có rạn san hô, chẳng hạn ở vịnh Nha Trang, nơi Hòn Mun trở thành một trong những khu bảo tồn biển đầu tiên của cả nước, hay quanh Côn Đảo, và chúng cũng đang chịu những sức ép tương tự.",
        keyTakeaways: [
          "Rạn Great Barrier dài khoảng 2.300 km, gồm chừng 2.900 rạn và là Di sản Thế giới từ năm 1981.",
          "San hô sống nhờ tảo trong tế bào, và những đợt nắng nóng kéo dài trên biển phá vỡ mối cộng sinh ấy.",
          "Từ 1998 đến 2024, rạn đã bảy lần bị tẩy trắng hàng loạt, năm lần trong số đó từ năm 2016 trở đi.",
        ],
        didYouKnow:
          "Khi dập các đợt bùng phát sao biển gai, thợ lặn có thể giết một con chỉ bằng một mũi tiêm giấm ăn thông thường.",
        quiz: {
          question: "Tẩy trắng san hô là gì?",
          choices: [
            "San hô mất đi lớp tảo nuôi dưỡng nó, thường do sốc nhiệt",
            "Ánh nắng làm san hô phai màu như lớp sơn cũ",
            "San hô chết vì nước quá mặn",
          ],
          correctIndex: 0,
          explanation:
            "Sốc nhiệt phá vỡ mối cộng sinh giữa san hô và tảo. Tảo mất đi, san hô nhạt màu và sẽ chết đói nếu nước không kịp mát lại.",
        },
        previewQuestion: "San hô đã trắng bệch có phải là đã chết?",
      },
      deep_dive: {
        title: "Bên trong mối cộng sinh san hô: đường, cacbonat và khả năng chịu nhiệt",
        dek: "Rạn san hô vận hành nhờ một cuộc trao đổi dinh dưỡng và nhờ hóa học cacbonat. Cả hai đều đang chịu sức ép, và các nhà khoa học đang thử những cách giúp san hô thích nghi.",
        body: "Mối cộng sinh giữa san hô và tảo là một vòng tuần hoàn dinh dưỡng khép kín giữa vùng nước vốn nghèo dinh dưỡng. Tế bào Symbiodiniaceae sống bên trong các tế bào lót ruột của san hô, mỗi tế bào tảo được bọc trong một lớp màng do vật chủ tạo ra, gọi là symbiosome. Tảo cố định cacbon nhờ quang hợp rồi chuyển một phần lớn cho vật chủ. Ở san hô vùng nước nông, nhiều nắng, lượng này có thể đáp ứng phần lớn nhu cầu năng lượng hằng ngày. Lâu nay người ta cho rằng glycerol là \"đồng tiền\" chính, nhưng thí nghiệm trên hải quỳ Aiptasia, sinh vật mô hình thay cho san hô trong phòng thí nghiệm, gợi ý rằng glucose mới là một loại đường quan trọng được chuyển giao, bên cạnh lipid và các hợp chất khác. Đổi lại, vật chủ cung cấp khí cacbonic, amoni và phốt phát từ quá trình trao đổi chất của chính nó và từ sinh vật phù du nó bắt được. Vật chủ dường như còn giữ cho tảo luôn thiếu nitơ, có lẽ để kìm số lượng tảo và hướng nhiều đường hơn về phía san hô. Một số nghiên cứu cho thấy khi bị sốc nhiệt, vật chủ thải ra nhiều amoni hơn, khiến tảo sinh sôi và giữ lại nhiều đường cho riêng mình, làm mối quan hệ mất cân bằng ngay cả trước khi thấy rõ tẩy trắng.\n\nTẩy trắng hiện rõ khi nhiệt, thường kết hợp với nắng gắt, làm hỏng bộ máy quang hợp của tảo. Theo mô hình được ủng hộ nhiều nhất, tổn thương quanh hệ quang hóa II và các bước cố định cacbon khiến năng lượng ánh sáng dư thừa sinh ra các gốc oxy phản ứng, có thể rò sang mô vật chủ. Vật chủ khi đó tống tảo ra ngoài hoặc tiêu hóa chúng, hoặc tảo chết ngay tại chỗ. Các nhà quản lý rạn theo dõi sức ép nhiệt tích lũy bằng đơn vị tuần nhiệt tích lũy (degree heating weeks). Khoảng 4 °C-tuần trên mức nóng nhất thường lệ của mùa hè báo trước tẩy trắng đáng kể, còn khoảng 8 báo trước tẩy trắng trên diện rộng và san hô chết. Tẩy trắng là một dải mức độ chứ không phải công tắc bật tắt, và san hô nào nhạt màu mà vẫn tiếp tục bắt sinh vật phù du thì thường sống sót tốt hơn.\n\nViệc xây xương phụ thuộc vào hóa học cacbonat. San hô tạo aragonit, một dạng tinh thể của canxi cacbonat, trong một lớp dịch mỏng nằm dưới mô. Chúng bơm ion hydro ra khỏi lớp dịch đó, nâng pH lên để ion canxi và ion cacbonat dễ kết hợp hơn. Axit hóa đại dương đi ngược lại nỗ lực ấy. Đại dương đã hấp thụ khoảng một phần tư lượng khí cacbonic do con người thải ra, và pH trung bình của nước biển bề mặt đã giảm từ khoảng 8,2 xuống khoảng 8,1 kể từ trước Cách mạng Công nghiệp, tương ứng lượng ion hydro tăng chừng 30%. Khí cacbonic hòa tan tạo thành axit cacbonic, và ion hydro dư thừa kết hợp với cacbonat thành bicacbonat, làm giảm độ bão hòa aragonit. Thí nghiệm nhìn chung cho thấy san hô vôi hóa chậm lại khi độ bão hòa giảm, dù mỗi loài một khác và san hô có thể bù đắp phần nào. Axit hóa còn đẩy nhanh việc hòa tan trầm tích trên rạn và tiếp sức cho các sinh vật đục khoét, nên cán cân giữa bồi đắp và xói mòn rạn có thể bị lệch đi.\n\nKhông phải tảo cộng sinh nào cũng như nhau. Những gì trước đây gọi là các nhánh A đến I của chi Symbiodinium đã được phân loại lại vào năm 2018 thành nhiều chi, trong đó có Symbiodinium, Breviolum, Cladocopium và Durusdinium. Cladocopium chiếm ưu thế ở nhiều loài san hô vùng Ấn Độ Dương - Thái Bình Dương. Durusdinium, tức nhánh D cũ, thường chịu nhiệt tốt hơn. Trong một nghiên cứu năm 2006 trên rạn Great Barrier, Ray Berkelmans và Madeleine van Oppen phát hiện những san hô chuyển sang nhánh D sau khi bị tẩy trắng có thêm khoảng 1 đến 1,5 °C sức chịu nhiệt. Cái giá phải trả là có thật: san hô mang Durusdinium thường lớn chậm hơn và nhận ít cacbon hơn từ bạn cộng sinh. San hô có thể xáo trộn tỉ lệ các loại tảo sẵn có trong mình, nhưng san hô trưởng thành có thường nhận thêm loại tảo hoàn toàn mới từ nước biển hay không thì vẫn còn tranh cãi.\n\nVì đại dương sẽ còn ấm lên trong nhiều thập kỷ dù lượng phát thải có giảm, các nhà nghiên cứu đang thử những cách để câu thêm thời gian. Năm 2015, Madeleine van Oppen và nhà khoa học quá cố Ruth Gates đề xuất ý tưởng tiến hóa có hỗ trợ: lai tạo san hô chịu nhiệt, đưa ấu trùng đã quen nóng từ những rạn ấm hơn sang rạn mát hơn, cho tảo cộng sinh tiến hóa trong phòng thí nghiệm, và điều chỉnh hệ vi sinh vật của san hô. Trong một nghiên cứu, một dòng Cladocopium được nuôi nhiều năm ở nhiệt độ cao đã giúp san hô non chống tẩy trắng tốt hơn. Các nhóm khác nuôi ấu trùng từ trứng thu được trong mùa đẻ rồi thả xuống những rạn bị hư hại, cách làm đôi khi được gọi vui là thụ tinh nhân tạo cho san hô, hoặc trồng lại các mảnh san hô ươm trong vườn ươm. Những cách này có thể giúp từng điểm cụ thể, nhưng rạn trải rộng hàng trăm nghìn kilômét vuông, trong khi phần lớn các dự án phục hồi mới chỉ làm được ở quy mô vài héc ta. Hiếm nhà khoa học nào coi phục hồi là thứ thay thế được việc cắt giảm phát thải.\n\nThời gian hồi phục tùy vào loại san hô mọc lại. Các loài Acropora dạng cành và dạng bàn lớn nhanh có thể khôi phục độ phủ san hô trong khoảng một thập kỷ nếu không bị quấy nhiễu. Nhờ vậy, năm 2022 Viện Khoa học Biển Úc ghi nhận độ phủ san hô ở vùng phía bắc và miền trung của rạn cao nhất kể từ khi bắt đầu theo dõi dài hạn vào giữa thập niên 1980. Nhưng chính những loài này lại dễ tổn thương nhất trước nắng nóng, bão và sao biển gai, nên thành quả ấy có thể mất rất nhanh, và các đợt khảo sát sau đợt nóng năm 2024 đã ghi nhận những sụt giảm mới ở một số vùng của rạn. Các loài san hô khối lớn chậm, có tập đoàn đã sống hàng trăm năm, cần lâu hơn rất nhiều để được thay thế. Trong khi đó, khoảng cách giữa các đợt tẩy trắng nghiêm trọng ngày càng ngắn lại. Một phân tích năm 2018 do Terry Hughes dẫn đầu cho thấy khoảng cách điển hình trên toàn cầu đã rút xuống còn chừng sáu năm, ngắn hơn thời gian mà phần lớn các rạn cần để hồi phục hoàn toàn. Sau các đợt năm 2016 và 2017, số san hô non mới bám xuống rạn Great Barrier giảm mạnh, khiến quá trình phục hồi càng chậm thêm.",
        keyTakeaways: [
          "Tảo Symbiodiniaceae chuyển các loại đường như glucose cho san hô và nhận lại khí cacbonic cùng chất dinh dưỡng.",
          "Axit hóa đại dương làm giảm độ bão hòa cacbonat, khiến san hô khó xây bộ xương aragonit hơn.",
          "Tảo chịu nhiệt và tiến hóa có hỗ trợ có thể giúp câu thêm thời gian, nhưng sự hồi phục cần những khoảng nghỉ dài hơn giữa các đợt nắng nóng.",
        ],
        didYouKnow:
          "Mỗi năm phát triển để lại một dải trong bộ xương của san hô khối, giống vòng gỗ của cây, và các nhà khoa học khoan lõi từ những tập đoàn hàng trăm năm tuổi để dựng lại nhiệt độ nước biển trong quá khứ.",
        quiz: {
          question: "Vì sao mang tảo Durusdinium không phải là lời giải đơn giản cho tình trạng ấm lên?",
          choices: [
            "Durusdinium hoàn toàn không dùng được ánh nắng",
            "San hô thường chịu nhiệt tốt hơn nhưng lớn chậm hơn và nhận ít cacbon hơn",
            "Durusdinium chỉ sống được ở vùng nước lạnh",
          ],
          correctIndex: 1,
          explanation:
            "Durusdinium có thể giúp san hô chịu thêm khoảng 1 đến 1,5 °C, nhưng loại tảo này thường chia ít đường hơn, nên san hô mang nó hay lớn chậm hơn.",
        },
        previewQuestion: "Liệu có thể giúp san hô tiến hóa nhanh hơn tốc độ đại dương nóng lên?",
        openQuestions: [
          "Khả năng chịu nhiệt có được nhờ lai tạo chọn lọc hay nhờ tảo tiến hóa trong phòng thí nghiệm có duy trì và lan rộng được trên các rạn ngoài tự nhiên không?",
          "Nóng lên và axit hóa cùng nhau sẽ thay đổi cán cân lâu dài giữa bồi đắp và xói mòn rạn san hô ra sao?",
          "San hô trưởng thành có thể nhận thêm loại tảo cộng sinh mới, chịu nhiệt tốt hơn, sau khi bị tẩy trắng, hay chỉ xáo trộn được những loại vốn đã có?",
        ],
      },
    },
  },
});
