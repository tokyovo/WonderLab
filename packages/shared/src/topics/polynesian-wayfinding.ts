import { defineTopic, svg } from "../define.ts";

export const polynesianWayfinding = defineTopic({
  slug: "polynesian-wayfinding",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="96" cy="122" r="80" fill="#6D597A" opacity="0.55"/>
     <circle cx="96" cy="122" r="52" fill="#E07A5F" opacity="0.6"/>
     <circle cx="96" cy="122" r="30" fill="#F4A261" opacity="0.85"/>
     <circle cx="96" cy="122" r="17" fill="#F6C453"/>
     <path d="M40 24 a1.4 1.4 0 1 0 2.8 0 a1.4 1.4 0 1 0 -2.8 0 M72 40 a1.2 1.2 0 1 0 2.4 0 a1.2 1.2 0 1 0 -2.4 0 M100 16 a1.4 1.4 0 1 0 2.8 0 a1.4 1.4 0 1 0 -2.8 0 M146 28 a1.2 1.2 0 1 0 2.4 0 a1.2 1.2 0 1 0 -2.4 0 M180 14 a1.4 1.4 0 1 0 2.8 0 a1.4 1.4 0 1 0 -2.8 0 M244 50 a1.2 1.2 0 1 0 2.4 0 a1.2 1.2 0 1 0 -2.4 0 M250 16 a1.2 1.2 0 1 0 2.4 0 a1.2 1.2 0 1 0 -2.4 0 M306 70 a1.2 1.2 0 1 0 2.4 0 a1.2 1.2 0 1 0 -2.4 0 M18 60 a1.2 1.2 0 1 0 2.4 0 a1.2 1.2 0 1 0 -2.4 0" fill="#F4F1EA" opacity="0.85"/>
     <path d="M282 26 a2.2 2.2 0 1 0 4.4 0 a2.2 2.2 0 1 0 -4.4 0 M282 52 a2.4 2.4 0 1 0 4.8 0 a2.4 2.4 0 1 0 -4.8 0 M271 40 a1.9 1.9 0 1 0 3.8 0 a1.9 1.9 0 1 0 -3.8 0 M294 37 a1.7 1.7 0 1 0 3.4 0 a1.7 1.7 0 1 0 -3.4 0 M288 44 a1.1 1.1 0 1 0 2.2 0 a1.1 1.1 0 1 0 -2.2 0" fill="#F4F1EA"/>
     <polygon points="214,22 216.5,30.5 225,33 216.5,35.5 214,44 211.5,35.5 203,33 211.5,30.5" fill="#F6C453"/>
     <path d="M236 98 Q234 86 247 87 Q250 75 264 79 Q274 70 285 80 Q298 79 297 92 Q300 98 290 99 Z" fill="#E07A5F" opacity="0.45"/>
     <path d="M222 122 Q236 108 250 107 Q262 99 274 106 Q292 110 306 122 Z" fill="#2B2D42"/>
     <path d="M232 76 Q236 72 240 76 Q244 72 248 76 M248 64 Q251 61 254 64 Q257 61 260 64" stroke="#F4F1EA" stroke-width="1.8" stroke-linecap="round" fill="none"/>
     <rect x="0" y="122" width="320" height="78" fill="#1D3557"/>
     <path d="M82 128 L110 128 M86 134 L106 134 M90 140 L102 140" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
     <path d="M0 166 Q20 160 40 166 T80 166 T120 166 T160 166 T200 166 T240 166 T280 166 T320 166 M-20 184 Q0 178 20 184 T60 184 T100 184 T140 184 T180 184 T220 184 T260 184 T300 184 T340 184" stroke="#8FCBEF" stroke-width="2" fill="none" opacity="0.3"/>
     <path d="M122 126 Q126 140 140 147 L216 147 Q230 140 236 126 Q228 135 216 139 L140 139 Q129 135 122 126 Z" fill="#8C7A66"/>
     <rect x="124" y="133" width="98" height="5" rx="1.5" fill="#C9844A"/>
     <path d="M150 134 L150 88 M188 134 L188 94" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M149 131 Q131 102 116 62 Q143 86 166 55 Q160 98 149 131 Z" fill="#C45C4A"/>
     <path d="M187 131 Q172 104 162 72 Q186 92 206 64 Q199 102 187 131 Z" fill="#C45C4A"/>
     <path d="M149 131 Q131 102 116 62 M149 131 Q160 98 166 55 M187 131 Q172 104 162 72 M187 131 Q199 102 206 64" stroke="#6B4F3A" stroke-width="2" stroke-linecap="round" fill="none"/>
     <path d="M131 133 L133 123 L137.5 123 L139.5 133 Z" fill="#2B2D42"/>
     <circle cx="135.2" cy="119.8" r="2.8" fill="#2B2D42"/>
     <path d="M220 134 L232 158" stroke="#6B4F3A" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M110 132 Q114 146 128 153 L204 153 Q218 146 224 132 Q216 141 204 145 L128 145 Q117 141 110 132 Z" fill="#6B4F3A"/>`,
    "#355070",
  ),
  relatedSlugs: ["dong-son-bronze-drums", "tet-lunar-calendar", "why-is-the-ocean-blue"],
  vocabulary: [
    {
      id: "wayfinding",
      term: { en: "wayfinding", vi: "thuật tìm đường" },
      explanation: {
        en: "Finding your way across the ocean without instruments, by reading the stars, sun, waves, wind, clouds, and birds.",
        vi: "Cách tìm đường vượt biển không cần dụng cụ, bằng cách đọc các vì sao, Mặt Trời, sóng, gió, mây và chim biển.",
      },
    },
    {
      id: "star-compass",
      term: { en: "star compass", vi: "la bàn sao" },
      explanation: {
        en: "A map of the horizon kept in memory, divided into houses where particular stars rise and set. Navigators use it to hold a course at night.",
        vi: "Tấm bản đồ chân trời được ghi nhớ trong đầu, chia thành các “nhà” là nơi những ngôi sao nhất định mọc lên và lặn xuống. Người dẫn đường dựa vào nó để giữ hướng đi trong đêm.",
      },
    },
    {
      id: "swell",
      term: { en: "swell", vi: "sóng lừng" },
      explanation: {
        en: "Long, steady waves that travel far from the storms or winds that made them. Their direction can stay the same for days.",
        vi: "Những con sóng dài và đều, đi rất xa khỏi nơi cơn bão hay luồng gió đã sinh ra chúng. Hướng của chúng có thể giữ nguyên nhiều ngày liền.",
      },
    },
    {
      id: "double-hulled-canoe",
      term: { en: "double-hulled canoe", vi: "thuyền đôi" },
      explanation: {
        en: "A voyaging canoe made of two hulls joined by a deck, with sails. It stays steady on rough seas and can carry people, plants, and animals.",
        vi: "Thuyền đi biển gồm hai thân thuyền nối với nhau bằng một cái sàn, có buồm. Thuyền vững vàng trên biển động và chở được người, cây giống cùng vật nuôi.",
      },
    },
    {
      id: "polynesian-triangle",
      term: { en: "Polynesian Triangle", vi: "Tam giác Polynesia" },
      explanation: {
        en: "The vast stretch of the Pacific with Hawaiʻi, Aotearoa (New Zealand), and Rapa Nui (Easter Island) at its corners.",
        vi: "Vùng biển mênh mông ở Thái Bình Dương có ba đỉnh là Hawaiʻi, Aotearoa (New Zealand) và Rapa Nui (đảo Phục Sinh).",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Polynesians found their islands by luck, drifting on the currents after getting lost at sea.",
      reality:
        "Computer simulations found that drifting canoes almost never reach Hawaiʻi, Aotearoa, or Rapa Nui. These islands were settled through deliberate voyages led by skilled navigators, and modern canoes such as Hōkūleʻa have sailed the same routes using traditional wayfinding.",
    },
    vi: {
      myth: "Người Polynesia tìm ra các hòn đảo nhờ may mắn, cứ thế trôi dạt theo dòng hải lưu sau khi lạc trên biển.",
      reality:
        "Các mô phỏng trên máy tính cho thấy thuyền trôi dạt hầu như không bao giờ tới được Hawaiʻi, Aotearoa hay Rapa Nui. Những hòn đảo ấy được định cư qua các chuyến đi có chủ đích, do những người dẫn đường lành nghề chỉ lối, và ngày nay các con thuyền như Hōkūleʻa đã đi lại chính những tuyến đường đó bằng thuật tìm đường truyền thống.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what could tell a navigator that land was near, before anyone could see it?",
      choices: [
        "The water suddenly getting warmer",
        "The sound of waves crashing on a beach",
        "Seabirds flying home at dusk",
      ],
      correctIndex: 2,
      explanation:
        "Terns and noddies sleep on land and fly back to it at dusk, so their flight path points toward an island. Clouds and changes in the swells help too.",
    },
    vi: {
      question: "Đoán trước: dấu hiệu nào cho người dẫn đường biết đất liền đã ở gần, trước khi ai đó kịp nhìn thấy?",
      choices: [
        "Nước biển bỗng ấm lên",
        "Tiếng sóng vỗ vào bãi cát",
        "Chim biển bay về tổ lúc hoàng hôn",
      ],
      correctIndex: 2,
      explanation:
        "Chim nhàn ngủ trên đảo và bay về đó lúc chiều tối, nên đường bay của chúng chỉ về phía hòn đảo. Mây và những thay đổi của sóng lừng cũng giúp ích.",
    },
  },
  coReadPrompts: {
    en: [
      "If you were on a canoe at night with no map, which signs in the sky or sea would you look for?",
      "Navigators carried their knowledge in memory, songs, and chants. What do you know by heart?",
      "How is finding a tiny island in a huge ocean like finding a friend in a big crowd?",
    ],
    vi: [
      "Nếu con ở trên một chiếc thuyền giữa đêm mà không có bản đồ, con sẽ tìm những dấu hiệu nào trên trời hay dưới biển?",
      "Những người dẫn đường giữ hiểu biết của mình trong trí nhớ, trong những bài hát và lời ngâm xướng. Con thuộc lòng những gì?",
      "Tìm một hòn đảo nhỏ giữa đại dương mênh mông giống tìm một người bạn giữa đám đông ở chỗ nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How did ancient Polynesians cross the Pacific without a compass?",
        dek: "Polynesian navigators read the stars, the waves, the clouds, and the birds to find tiny islands in the biggest ocean on Earth.",
        body: "Long ago, Polynesian families sailed across the Pacific, the biggest ocean on Earth. They traveled in voyaging canoes with two hulls side by side, joined by a deck, and carried plants, animals, food, and water. Over hundreds of years, they found and settled islands across a giant triangle of ocean, from Hawaiʻi to Aotearoa, also called New Zealand, and Rapa Nui, also called Easter Island.\n\nThey had no compass and no paper maps. Instead, the navigator read nature like a book. At night, the navigator watched where stars came up and went down at the edge of the sky. By day, the sun helped. The navigator felt the long ocean waves rocking the canoe. Clouds piling up far away could mean an island below, and seabirds flying home at sunset showed the way to land.\n\nAll of this was learned by heart and passed from teachers to students. In 1976, a canoe called Hōkūleʻa sailed from Hawaiʻi to Tahiti with no instruments at all, guided by the master navigator Mau Piailug. It showed that the old ways really work.",
        keyTakeaways: [
          "Polynesian voyagers sailed double-hulled canoes and settled islands far apart across the Pacific.",
          "Navigators used stars, the sun, waves, clouds, and birds instead of a compass.",
          "In 1976 the canoe Hōkūleʻa sailed from Hawaiʻi to Tahiti using these old ways.",
        ],
        didYouKnow:
          "Hōkūleʻa is the Hawaiian name for the bright star Arcturus. It passes almost straight overhead in Hawaiʻi, so it can help guide voyagers home.",
        quiz: {
          question: "What did Polynesian navigators watch at night to keep their direction?",
          choices: [
            "Where stars rose and set on the horizon",
            "The lights of other boats",
            "The moon's shadow on the sail",
          ],
          correctIndex: 0,
          explanation:
            "Each star rises and sets at the same spot on the horizon, so navigators used stars like signposts.",
        },
        previewQuestion: "Guess: how could you find your way at sea with no map?",
        tryAtHome: {
          title: "Make a horizon compass",
          materials: ["A paper plate", "A pencil or crayons"],
          steps: [
            "Draw a big circle on the paper plate and put a dot in the middle. The dot is your canoe.",
            "At sunset, stand outside or by a window with a grown-up. Hold the plate flat and mark the spot on its edge where the sun goes down. Never look straight at the sun.",
            "Draw something you can see in that direction, like a tree or a building. Navigators remembered the sky the same way: this star rises here, that star sets there.",
            "Turn around. Can you point to where the sun came up this morning? Mark it on the other side of your plate.",
          ],
        },
      },
      explorer: {
        title: "Reading the sky and the sea",
        dek: "A Polynesian navigator keeps a star compass in their head, feels the swells through the hull, and watches for clouds and birds that signal land.",
        body: "The Polynesian Triangle stretches across a huge area of the Pacific, with Hawaiʻi, Aotearoa (New Zealand), and Rapa Nui (Easter Island) at its corners. Many recent studies suggest its most remote islands were settled roughly 1000 to 1300 CE, by people sailing double-hulled canoes big enough to carry families, plants, and animals.\n\nNavigators used a star compass, a map of the horizon kept in memory. Each star rises and sets at the same point on the horizon every night, so a star rising at the right point showed which way to steer. When it climbed too high, the navigator switched to the next star rising in the same place. At dawn and dusk, the sun took over.\n\nThe ocean gave clues too. Swells, long waves sent out by distant storms, keep their direction for days. A navigator could feel two or three swells crossing under the hull and steer by them even under cloud. Near land, islands bend and bounce swells, changing the pattern. Clouds tend to pile up over high islands. White terns and noddies fish at sea by day and fly home at dusk, so a navigator who spotted them could follow them in.\n\nBecause birds, clouds, and swells reveal an island from tens of kilometers away, each island is a bigger target than it looks, and a chain of islands becomes a wide screen to aim for. In 1976 the canoe Hōkūleʻa sailed from Hawaiʻi to Tahiti with no instruments, guided by Mau Piailug, a master navigator from Satawal in Micronesia.",
        keyTakeaways: [
          "A star compass uses the fixed rising and setting points of stars to hold a course.",
          "Swells, clouds, and homing seabirds give direction and signal land beyond sight.",
          "Aiming for a chain of islands, not a single speck, makes land far easier to find.",
        ],
        didYouKnow:
          "When Hōkūleʻa reached Tahiti in 1976, thousands of people crowded the shore at Papeete to welcome the crew.",
        quiz: {
          question: "Why did navigators aim for a chain of islands rather than a single island?",
          choices: [
            "Chains of islands always have stronger winds",
            "A wider target is easier to hit, and once you find one island you can find the rest",
            "Single islands could only be reached in summer",
          ],
          correctIndex: 1,
          explanation:
            "Land signs spread out around every island, so a chain of islands makes a wide screen that a canoe is much less likely to miss.",
        },
        previewQuestion: "How can waves tell you which way you are heading?",
        tryAtHome: {
          title: "Ripples that bounce off an island",
          materials: [
            "A baking tray or shallow plastic box",
            "Water",
            "A cup or small stone to be the island",
            "A pencil",
          ],
          steps: [
            "Pour a few centimeters of water into the tray and stand the cup upside down in the middle as your island.",
            "Tap the water gently at one end with the pencil to send a row of ripples across. These are your swells.",
            "Watch what happens when the ripples reach the island. Some bend around it, and some bounce back.",
            "Look at the water just in front of and behind the island. The pattern gets messier there. Navigators felt changes like this in the ocean and knew an island was near.",
          ],
        },
      },
      adult: {
        title: "The navigators who settled the Pacific without instruments",
        dek: "Polynesian wayfinders combined a memorised star compass, swell reading, and signs of land into a system that could find specks of land across thousands of kilometers.",
        body: "The Polynesian Triangle, with Hawaiʻi, Aotearoa (New Zealand), and Rapa Nui (Easter Island) at its corners, spans a vast share of the Pacific. It was settled in stages. The ancestors of Polynesians, part of a wider Austronesian expansion, reached Tonga and Samoa nearly 3,000 years ago. After a long pause, voyagers spread into remote East Polynesia. Refined radiocarbon dating has pulled those dates later, and many studies now place settlement of the farthest islands at roughly 1000 to 1300 CE, though the timing for particular islands is still debated.\n\nVoyagers sailed double-hulled canoes that carried people, crops such as taro, breadfruit, and banana, and animals such as pigs, dogs, and chickens. Navigation rested on many cues used together. The star compass divides the horizon into points named for where particular stars rise and set. A star rises at the same bearing every night, so a navigator can steer toward one, then hand off to the next star rising in the same spot. Long swells, generated by distant weather, hold their direction for days, and a navigator tracks the angle at which they meet the hull, often by feel. Latitude can be judged from how high stars stand as they cross the sky, or from which stars pass directly overhead.\n\nLand reveals itself before it is visible. Clouds stack and linger over high islands. Swells bend around and reflect off islands, creating cross-patterns. Terns and noddies fish at sea and fly home at dusk. Because these signs reach tens of kilometers from shore, each island is effectively a larger target, and a chain of islands forms a wide screen. Navigators also kept a running mental estimate of distance and direction, often staying awake for long stretches to maintain it.\n\nThis knowledge lived in memory and apprenticeship. In the 1950s the writer Andrew Sharp argued that remote islands were settled mostly by accidental drift. A 1973 computer simulation found that drifting canoes almost never reached Hawaiʻi, Aotearoa, or Rapa Nui. In 1976 the Polynesian Voyaging Society's canoe Hōkūleʻa sailed from Hawaiʻi to Tahiti in about a month without instruments, navigated by Mau Piailug, a master navigator from Satawal in Micronesia. His student Nainoa Thompson navigated the route himself in 1980 and went on to lead a revival of wayfinding across the Pacific, including Hōkūleʻa's Mālama Honua voyage around the world, which ended in 2017.\n\nPolynesians may also have reached South America. The sweet potato, an American plant, was grown in East Polynesia before Europeans arrived. In 2020 a genetic study in Nature by Alexander Ioannidis and colleagues found Native American ancestry in several East Polynesian populations, from contact dated to around 1200 CE. Who sailed to whom is still discussed.",
        keyTakeaways: [
          "Remote East Polynesia was settled by deliberate voyages, roughly 1000 to 1300 CE in many recent studies.",
          "Navigators combined a memorised star compass, swells, the sun, clouds, and birds into one system.",
          "Hōkūleʻa's 1976 voyage showed that instrument-free wayfinding works over thousands of kilometers.",
        ],
        didYouKnow:
          "In 1769 Tupaia, a navigator and priest from Raʻiātea, joined James Cook's ship in Tahiti. He helped draw a chart of dozens of Pacific islands, many far beyond sight of his home.",
        quiz: {
          question: "What did a 1973 computer simulation of Pacific drift voyages show?",
          choices: [
            "Drifting canoes reached Hawaiʻi most of the time",
            "Polynesians must have come from South America",
            "Drift alone almost never reached Hawaiʻi, Aotearoa, or Rapa Nui",
          ],
          correctIndex: 2,
          explanation:
            "The simulation made accidental drift an unlikely explanation and supported the case for deliberate, navigated voyages.",
        },
        previewQuestion: "Could people really have found Hawaiʻi by accident?",
      },
      deep_dive: {
        title: "Wayfinding as a system: star paths, swells, and the settlement debate",
        dek: "Star paths, latitude checks, and swell reading form a coherent way to navigate. Settlement dates, contact with the Americas, and how much of the old knowledge was lost and rebuilt are still debated.",
        body: "Polynesian settlement grew out of the Austronesian expansion. People associated with Lapita pottery reached Tonga and Samoa by about 2,800 years ago, and then came a pause of well over a millennium before voyagers moved into central and eastern Polynesia. Older chronologies placed that move in the first millennium CE. A 2011 analysis that kept only the most reliable radiocarbon dates, often from short-lived plant material, argued for settlement of the Society Islands around 1025 to 1120 CE and a rapid spread to Hawaiʻi, Aotearoa, and Rapa Nui between about 1190 and 1290 CE. Other researchers favor somewhat earlier dates for some islands, and new sites keep refining the picture.\n\nThe star compass is a frame for the horizon. In the Hawaiian version that Nainoa Thompson developed, drawing on Mau Piailug's Carolinian teaching and his own study of the sky, the horizon is divided into 32 houses. A star's rising bearing depends only on its declination and the observer's latitude, so over a voyage it stays effectively fixed, and a star path of stars rising one after another in the same house gives a steady heading through the night. Latitude comes from star heights and zenith stars. Arcturus, Hōkūleʻa in Hawaiian, passes almost overhead in Hawaiʻi, and Sirius passes nearly overhead at the latitude of Tahiti. A well-known check uses the Southern Cross. At Hawaiʻi's latitude, when the Cross stands upright, the distance from its top star to its bottom star roughly equals the height of the bottom star above the horizon. Modern wayfinders often reach their destination's latitude upwind of it and then run along that latitude. How widely ancient navigators used the same tactic is uncertain.\n\nSwell reading is the hardest skill to document, because it is mostly felt. Navigators distinguish swells by direction, period, and height and track several at once. Near islands, refraction and reflection create interference patterns, which Marshall Islanders in Micronesia recorded in stick charts. Clouds, drifting vegetation, and homing birds widen an island's detectable radius. Carolinian navigators also use etak, imagining a reference island moving backward under the stars as the canoe advances, to track progress. Polynesian equivalents are less well documented.\n\nThe revival is itself evidence, with limits. Voyaging between distant archipelagos seems to have dwindled centuries before Europeans arrived, and colonial rule further eroded traditional knowledge in Hawaiʻi and much of East Polynesia, while Carolinian navigators such as Mau Piailug still practiced long-distance wayfinding. Andrew Sharp's drift argument of the 1950s prompted a 1973 simulation by Michael Levison, Gerard Ward, and John Webb, which found that drift from central Polynesia almost never reached the triangle's corners. Experimental voyages since 1976 show that deliberate two-way voyaging without instruments is feasible. They cannot show exactly how ancient navigators worked, because modern practice is partly a reconstruction. The risks were real too. In 1978 Hōkūleʻa capsized off Molokaʻi, and the lifeguard Eddie Aikau was lost paddling a surfboard to seek help.\n\nContact with the Americas is the newest question. Charred sweet potato from the Cook Islands has been dated to around 1000 CE, and Polynesian words such as kumara resemble Quechua names for the plant, though both lines of evidence have critics, and a 2018 study argued the plant could have spread across the ocean naturally. In 2020 Alexander Ioannidis and colleagues reported in Nature a Native American ancestry component, most similar to Indigenous peoples of present-day Colombia such as the Zenú, in several East Polynesian populations, with the earliest contact dated to around 1200 CE in the southern Marquesas. Whether Polynesians sailed to South America and back, or South Americans reached Polynesia, remains open.",
        keyTakeaways: [
          "Refined radiocarbon dating points to rapid settlement of remote East Polynesia, roughly 1000 to 1300 CE, though details are debated.",
          "Star paths, zenith stars, and swell patterns give heading and latitude without instruments.",
          "Genetic and botanical evidence suggests contact with South America, but who sailed where is still open.",
        ],
        didYouKnow:
          "Earth's axis slowly wobbles, so the rising points of stars drift over centuries. A navigator's star list from 800 years ago would not match today's sky exactly.",
        quiz: {
          question: "At Hawaiʻi's latitude, what does the upright Southern Cross let a navigator check?",
          choices: [
            "Latitude, because the Cross's length matches the height of its bottom star above the horizon",
            "The number of hours until sunrise",
            "The direction of the strongest swell",
          ],
          correctIndex: 0,
          explanation:
            "The bottom star's height above the horizon depends on latitude. Near 21° north, it roughly equals the Cross's own length of about 6 degrees.",
        },
        previewQuestion: "How can stars tell you how far north or south you are?",
        openQuestions: [
          "Exactly when were Hawaiʻi, Aotearoa, and Rapa Nui first settled, and how fast did the expansion move?",
          "Who carried Native American ancestry and the sweet potato into Polynesia: Polynesian voyagers returning from South America, South American travelers, or both?",
          "How closely does the revived star compass and swell practice match what ancient Polynesian navigators actually used?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Người Polynesia xưa vượt Thái Bình Dương mà không cần la bàn bằng cách nào?",
        dek: "Những người dẫn đường Polynesia đọc các vì sao, sóng biển, mây trời và chim biển để tìm ra những hòn đảo nhỏ xíu giữa đại dương lớn nhất Trái Đất.",
        body: "Ngày xưa, những gia đình người Polynesia đã giong buồm băng qua Thái Bình Dương, đại dương lớn nhất Trái Đất. Họ đi trên những chiếc thuyền đôi, gồm hai thân thuyền đặt song song và nối với nhau bằng một cái sàn. Trên thuyền chở theo cây giống, vật nuôi, đồ ăn và nước uống. Qua hàng trăm năm, họ tìm ra và định cư trên các hòn đảo trải khắp một tam giác khổng lồ giữa biển, từ Hawaiʻi đến Aotearoa, tức New Zealand, và Rapa Nui, tức đảo Phục Sinh.\n\nHọ không có la bàn, cũng chẳng có bản đồ giấy. Thay vào đó, người dẫn đường đọc thiên nhiên như đọc một cuốn sách. Ban đêm, họ dõi theo chỗ các ngôi sao mọc lên và lặn xuống ở mép trời. Ban ngày đã có Mặt Trời giúp sức. Người dẫn đường còn cảm nhận những con sóng dài đang đung đưa con thuyền. Mây chất cao đằng xa có thể báo hiệu một hòn đảo bên dưới, còn chim biển bay về tổ lúc hoàng hôn sẽ chỉ lối vào bờ.\n\nMọi hiểu biết ấy đều được học thuộc lòng và truyền từ thầy sang trò. Năm 1976, con thuyền Hōkūleʻa đã đi từ Hawaiʻi tới Tahiti mà không dùng một dụng cụ nào, do bậc thầy dẫn đường Mau Piailug chỉ lối. Chuyến đi ấy cho thấy cách tìm đường xưa thật sự hiệu nghiệm.",
        keyTakeaways: [
          "Người Polynesia đi thuyền đôi vượt Thái Bình Dương và định cư trên những hòn đảo cách xa nhau.",
          "Người dẫn đường dùng các vì sao, Mặt Trời, sóng biển, mây và chim thay cho la bàn.",
          "Năm 1976, thuyền Hōkūleʻa đi từ Hawaiʻi tới Tahiti bằng chính những cách tìm đường xưa ấy.",
        ],
        didYouKnow:
          "Hōkūleʻa là tên tiếng Hawaiʻi của ngôi sao sáng Arcturus, hay sao Đại Giác. Ở Hawaiʻi, ngôi sao này đi qua gần như ngay trên đỉnh đầu, nên nó có thể giúp dẫn lối những người đi biển trở về nhà.",
        quiz: {
          question: "Ban đêm, người dẫn đường Polynesia dõi theo điều gì để giữ hướng đi?",
          choices: [
            "Chỗ các ngôi sao mọc và lặn ở đường chân trời",
            "Ánh đèn của những chiếc thuyền khác",
            "Bóng Mặt Trăng in trên cánh buồm",
          ],
          correctIndex: 0,
          explanation:
            "Mỗi ngôi sao luôn mọc và lặn ở cùng một chỗ trên đường chân trời, nên người dẫn đường dùng các vì sao như những tấm biển chỉ đường.",
        },
        previewQuestion: "Đoán xem: làm sao tìm được đường trên biển nếu không có bản đồ?",
        tryAtHome: {
          title: "Làm la bàn chân trời",
          materials: ["Một chiếc đĩa giấy", "Bút chì hoặc bút sáp màu"],
          steps: [
            "Vẽ một vòng tròn lớn lên đĩa giấy và chấm một dấu ở chính giữa. Dấu chấm ấy là con thuyền của bạn.",
            "Lúc hoàng hôn, bạn cùng người lớn ra ngoài trời hoặc đứng bên cửa sổ. Cầm đĩa nằm ngang và đánh dấu lên mép đĩa chỗ Mặt Trời lặn. Đừng bao giờ nhìn thẳng vào Mặt Trời nhé.",
            "Vẽ thêm một thứ bạn nhìn thấy ở hướng đó, như cái cây hay ngôi nhà. Người dẫn đường xưa cũng ghi nhớ bầu trời theo cách này: ngôi sao này mọc ở đây, ngôi sao kia lặn ở đó.",
            "Giờ quay người lại. Bạn có chỉ được chỗ Mặt Trời mọc sáng nay không? Đánh dấu nó ở phía bên kia chiếc đĩa.",
          ],
        },
      },
      explorer: {
        title: "Đọc bầu trời và đọc biển cả",
        dek: "Người dẫn đường Polynesia mang cả một chiếc la bàn sao trong đầu, cảm nhận sóng lừng qua thân thuyền, và tìm những đám mây, cánh chim báo hiệu đất liền.",
        body: "Tam giác Polynesia trải trên một vùng rộng lớn của Thái Bình Dương, với ba đỉnh là Hawaiʻi, Aotearoa (New Zealand) và Rapa Nui (đảo Phục Sinh). Nhiều nghiên cứu gần đây cho rằng những hòn đảo xa xôi nhất trong vùng được định cư vào khoảng năm 1000 đến 1300, bởi những người đi trên các thuyền đôi đủ lớn để chở cả gia đình, cây trồng và vật nuôi.\n\nNgười dẫn đường dùng la bàn sao, một tấm bản đồ chân trời được ghi nhớ trong đầu. Mỗi ngôi sao đêm nào cũng mọc và lặn ở cùng một điểm trên đường chân trời, nên ngôi sao mọc đúng chỗ sẽ cho biết phải lái thuyền về hướng nào. Khi ngôi sao ấy lên quá cao, người dẫn đường chuyển sang ngôi sao kế tiếp mọc ở cùng chỗ đó. Lúc bình minh và hoàng hôn, Mặt Trời thay sao làm mốc.\n\nĐại dương cũng có những manh mối riêng. Sóng lừng, tức những con sóng dài do các cơn bão ở xa sinh ra, giữ nguyên hướng nhiều ngày liền. Người dẫn đường có thể cảm nhận hai ba luồng sóng lừng đan chéo nhau dưới thân thuyền và lái theo chúng, kể cả khi trời đầy mây. Gần đất liền, các hòn đảo làm sóng uốn cong và dội ngược lại, khiến mặt sóng khác hẳn đi. Mây thường chất cao trên những hòn đảo có núi. Chim nhàn trắng và nhàn đen ra biển kiếm cá ban ngày rồi bay về đảo lúc chiều tối, nên ai bắt gặp chúng có thể bám theo để vào bờ.\n\nVì chim, mây và sóng có thể để lộ một hòn đảo từ cách xa hàng chục kilômét, mỗi hòn đảo thực ra là một mục tiêu lớn hơn vẻ ngoài của nó, và cả một chuỗi đảo trở thành một bức màn rộng để nhắm tới. Năm 1976, thuyền Hōkūleʻa đi từ Hawaiʻi tới Tahiti mà không có dụng cụ nào, do Mau Piailug, bậc thầy dẫn đường đến từ đảo Satawal ở Micronesia, chỉ lối.",
        keyTakeaways: [
          "La bàn sao dựa vào những điểm mọc và lặn cố định của các vì sao để giữ hướng đi.",
          "Sóng lừng, mây và chim biển bay về tổ cho biết phương hướng và báo hiệu đất liền ở ngoài tầm mắt.",
          "Nhắm tới cả một chuỗi đảo thay vì một chấm nhỏ giúp tìm thấy đất liền dễ hơn nhiều.",
        ],
        didYouKnow:
          "Khi Hōkūleʻa cập bến Tahiti năm 1976, hàng nghìn người đã đổ ra bờ biển Papeete để chào đón đoàn thủy thủ.",
        quiz: {
          question: "Vì sao người dẫn đường nhắm tới cả một chuỗi đảo thay vì chỉ một hòn đảo?",
          choices: [
            "Vì chuỗi đảo lúc nào cũng có gió mạnh hơn",
            "Vì mục tiêu càng rộng càng dễ trúng, và tìm được một đảo thì sẽ tìm ra các đảo còn lại",
            "Vì những hòn đảo đơn lẻ chỉ tới được vào mùa hè",
          ],
          correctIndex: 1,
          explanation:
            "Dấu hiệu đất liền lan ra quanh mỗi hòn đảo, nên một chuỗi đảo tạo thành bức màn rộng mà con thuyền khó lòng đi trượt.",
        },
        previewQuestion: "Làm sao những con sóng có thể cho mình biết đang đi về hướng nào?",
        tryAtHome: {
          title: "Gợn sóng dội vào hòn đảo",
          materials: [
            "Một khay nướng bánh hoặc hộp nhựa nông",
            "Nước",
            "Một chiếc cốc hoặc hòn đá nhỏ làm hòn đảo",
            "Một chiếc bút chì",
          ],
          steps: [
            "Đổ vài centimét nước vào khay, rồi úp ngược chiếc cốc ở giữa làm hòn đảo.",
            "Dùng bút chì gõ nhẹ lên mặt nước ở một đầu khay để tạo một hàng gợn sóng chạy ngang. Đó là sóng lừng của bạn.",
            "Quan sát chuyện gì xảy ra khi gợn sóng chạm tới hòn đảo. Có gợn uốn vòng qua đảo, có gợn dội ngược trở lại.",
            "Nhìn mặt nước ngay trước và sau hòn đảo. Ở đó các gợn sóng rối hơn hẳn. Người dẫn đường cảm nhận được những thay đổi như thế trên đại dương và biết đất liền đã ở gần.",
          ],
        },
      },
      adult: {
        title: "Những người dẫn đường định cư Thái Bình Dương không cần dụng cụ",
        dek: "Người tìm đường Polynesia kết hợp la bàn sao ghi nhớ trong đầu, kỹ năng đọc sóng lừng và các dấu hiệu đất liền thành một hệ thống đủ sức tìm ra những chấm đảo nhỏ cách xa hàng nghìn kilômét.",
        body: "Tam giác Polynesia, với ba đỉnh là Hawaiʻi, Aotearoa (New Zealand) và Rapa Nui (đảo Phục Sinh), trải trên một phần rất lớn của Thái Bình Dương. Vùng này được định cư theo từng chặng. Tổ tiên người Polynesia, một nhánh trong làn sóng di cư lớn hơn của các cư dân nói tiếng Nam Đảo, đã tới Tonga và Samoa từ gần 3.000 năm trước. Sau một khoảng dừng dài, những người đi biển mới tỏa ra vùng Đông Polynesia xa xôi. Kỹ thuật định tuổi bằng carbon phóng xạ ngày càng chính xác đã kéo các mốc thời gian ấy muộn hơn, và nhiều nghiên cứu hiện xếp việc định cư những hòn đảo xa nhất vào khoảng năm 1000 đến 1300, dù niên đại của từng đảo vẫn còn tranh luận.\n\nNgười đi biển dùng thuyền đôi chở người, cây trồng như khoai môn, sa kê và chuối, cùng vật nuôi như lợn, chó và gà. Việc dẫn đường dựa vào nhiều manh mối dùng cùng lúc. La bàn sao chia đường chân trời thành các điểm, đặt tên theo nơi những ngôi sao nhất định mọc lên và lặn xuống. Một ngôi sao đêm nào cũng mọc ở cùng một phương vị, nên người dẫn đường có thể lái theo nó, rồi chuyển sang ngôi sao kế tiếp mọc ở cùng chỗ. Sóng lừng dài, sinh ra từ những vùng thời tiết ở xa, giữ hướng nhiều ngày liền, và người dẫn đường theo dõi góc sóng đập vào thân thuyền, thường là bằng cảm giác. Vĩ độ có thể ước lượng qua độ cao của các ngôi sao khi chúng đi ngang bầu trời, hoặc qua những ngôi sao đi ngay trên đỉnh đầu.\n\nĐất liền tự để lộ mình trước khi lọt vào tầm mắt. Mây chất cao và lơ lửng trên những hòn đảo có núi. Sóng lừng uốn quanh và dội ngược khỏi các hòn đảo, tạo nên những luồng sóng đan chéo. Chim nhàn ra biển kiếm cá rồi bay về đảo lúc chiều tối. Vì những dấu hiệu này lan xa hàng chục kilômét ngoài bờ, mỗi hòn đảo thực chất là một mục tiêu lớn hơn, và một chuỗi đảo trở thành một bức màn rộng. Người dẫn đường còn liên tục ước tính trong đầu quãng đường và hướng đi, thường phải thức suốt nhiều giờ liền để giữ cho phép tính ấy không đứt quãng.\n\nKho hiểu biết này sống trong trí nhớ và qua việc truyền nghề từ thầy sang trò. Vào thập niên 1950, nhà nghiên cứu Andrew Sharp cho rằng các hòn đảo xa xôi chủ yếu được định cư nhờ những chuyến trôi dạt tình cờ. Một mô phỏng trên máy tính năm 1973 cho thấy thuyền trôi dạt hầu như không bao giờ tới được Hawaiʻi, Aotearoa hay Rapa Nui. Năm 1976, thuyền Hōkūleʻa của Hiệp hội Đi biển Polynesia đi từ Hawaiʻi tới Tahiti trong khoảng một tháng mà không dùng dụng cụ nào, do Mau Piailug, bậc thầy dẫn đường đến từ đảo Satawal ở Micronesia, chỉ lối. Học trò của ông là Nainoa Thompson đã tự mình dẫn đường trên tuyến ấy năm 1980, rồi đi đầu trong cuộc hồi sinh thuật tìm đường khắp Thái Bình Dương, trong đó có hành trình vòng quanh thế giới Mālama Honua của Hōkūleʻa, kết thúc năm 2017.\n\nNgười Polynesia có lẽ còn từng tới Nam Mỹ. Khoai lang, một loài cây gốc châu Mỹ, đã được trồng ở Đông Polynesia trước khi người châu Âu đặt chân tới. Năm 2020, một nghiên cứu di truyền của Alexander Ioannidis và cộng sự đăng trên tạp chí Nature tìm thấy dấu vết tổ tiên người bản địa châu Mỹ ở nhiều cộng đồng Đông Polynesia, từ một cuộc tiếp xúc được xác định vào khoảng năm 1200. Ai đã vượt biển đến với ai thì vẫn đang được bàn luận.",
        keyTakeaways: [
          "Vùng Đông Polynesia xa xôi được định cư qua những chuyến đi có chủ đích, khoảng năm 1000 đến 1300 theo nhiều nghiên cứu gần đây.",
          "Người dẫn đường kết hợp la bàn sao, sóng lừng, Mặt Trời, mây và chim biển thành một hệ thống thống nhất.",
          "Chuyến đi năm 1976 của Hōkūleʻa chứng tỏ thuật tìm đường không dụng cụ hiệu quả trên quãng đường hàng nghìn kilômét.",
        ],
        didYouKnow:
          "Năm 1769, Tupaia, một người dẫn đường kiêm tư tế đến từ đảo Raʻiātea, lên tàu của James Cook ở Tahiti. Ông đã giúp vẽ một hải đồ ghi hàng chục hòn đảo Thái Bình Dương, nhiều đảo nằm xa ngoài tầm mắt từ quê nhà ông.",
        quiz: {
          question: "Mô phỏng trên máy tính năm 1973 về những chuyến trôi dạt ở Thái Bình Dương cho thấy điều gì?",
          choices: [
            "Thuyền trôi dạt phần lớn đều tới được Hawaiʻi",
            "Người Polynesia hẳn đã đến từ Nam Mỹ",
            "Chỉ trôi dạt thì hầu như không bao giờ tới được Hawaiʻi, Aotearoa hay Rapa Nui",
          ],
          correctIndex: 2,
          explanation:
            "Mô phỏng này cho thấy trôi dạt tình cờ khó có thể là lời giải thích, và củng cố giả thuyết về những chuyến đi có người dẫn đường, có chủ đích.",
        },
        previewQuestion: "Liệu con người có thể tình cờ tìm ra Hawaiʻi không?",
      },
      deep_dive: {
        title: "Thuật tìm đường như một hệ thống: đường sao, sóng lừng và cuộc tranh luận về định cư",
        dek: "Đường sao, cách kiểm tra vĩ độ và kỹ năng đọc sóng lừng tạo thành một phương pháp dẫn đường chặt chẽ. Niên đại định cư, cuộc tiếp xúc với châu Mỹ, và việc bao nhiêu hiểu biết xưa đã mất đi rồi được dựng lại vẫn còn là chuyện tranh luận.",
        body: "Cuộc định cư Polynesia bắt nguồn từ cuộc mở rộng của các cư dân nói tiếng Nam Đảo. Những người gắn với đồ gốm Lapita đã tới Tonga và Samoa từ khoảng 2.800 năm trước, rồi phải hơn một thiên niên kỷ sau, người đi biển mới tiến vào vùng trung và đông Polynesia. Các niên biểu cũ đặt bước tiến ấy vào thiên niên kỷ thứ nhất. Một phân tích năm 2011 chỉ giữ lại những niên đại carbon phóng xạ đáng tin nhất, thường lấy từ vật liệu thực vật sống ngắn ngày, đã lập luận rằng quần đảo Société được định cư vào khoảng năm 1025 đến 1120, và từ đó người ta nhanh chóng tỏa đến Hawaiʻi, Aotearoa và Rapa Nui trong khoảng năm 1190 đến 1290. Một số nhà nghiên cứu khác nghiêng về những niên đại sớm hơn đôi chút cho vài hòn đảo, và các di chỉ mới vẫn liên tục làm rõ thêm bức tranh.\n\nLa bàn sao là một khung tham chiếu cho đường chân trời. Trong phiên bản Hawaiʻi do Nainoa Thompson xây dựng, dựa trên những gì Mau Piailug truyền dạy từ truyền thống quần đảo Caroline cùng quá trình tự nghiên cứu bầu trời, đường chân trời được chia thành 32 “nhà”. Phương vị mọc của một ngôi sao chỉ phụ thuộc vào xích vĩ của nó và vĩ độ của người quan sát, nên trong suốt một chuyến đi, nó gần như cố định. Một đường sao, tức chuỗi những ngôi sao lần lượt mọc ở cùng một nhà, cho người dẫn đường một hướng đi ổn định suốt đêm. Vĩ độ được xác định qua độ cao của sao và các ngôi sao thiên đỉnh. Arcturus, tiếng Hawaiʻi gọi là Hōkūleʻa, đi qua gần như ngay trên đỉnh đầu ở Hawaiʻi, còn sao Thiên Lang (Sirius) đi qua gần đỉnh đầu ở vĩ độ của Tahiti. Một phép kiểm tra quen thuộc dùng chòm Nam Thập Tự. Ở vĩ độ của Hawaiʻi, khi chòm sao này dựng thẳng đứng, khoảng cách từ ngôi sao trên cùng đến ngôi sao dưới cùng xấp xỉ bằng độ cao của ngôi sao dưới cùng so với đường chân trời. Những người tìm đường ngày nay thường đi tới vĩ độ của điểm đến ở phía đầu gió rồi men theo vĩ độ ấy. Người xưa có dùng chiến thuật này rộng rãi hay không thì chưa chắc chắn.\n\nĐọc sóng lừng là kỹ năng khó ghi chép nhất, vì nó chủ yếu dựa vào cảm giác. Người dẫn đường phân biệt các luồng sóng lừng theo hướng, chu kỳ và độ cao, và theo dõi nhiều luồng cùng lúc. Gần các hòn đảo, hiện tượng khúc xạ và phản xạ tạo ra những hình giao thoa mà cư dân quần đảo Marshall ở Micronesia đã ghi lại trên các hải đồ bằng que. Mây, cây cỏ trôi dạt và chim bay về tổ làm bán kính nhận biết của một hòn đảo rộng ra. Người dẫn đường quần đảo Caroline còn dùng etak, hình dung một hòn đảo tham chiếu đang lùi dần dưới các vì sao khi con thuyền tiến lên, để theo dõi quãng đường đã đi. Những phương pháp tương đương của người Polynesia ít được ghi chép hơn.\n\nBản thân cuộc hồi sinh cũng là một bằng chứng, dù có giới hạn. Những chuyến đi biển giữa các quần đảo xa nhau dường như đã thưa dần từ nhiều thế kỷ trước khi người châu Âu tới, rồi ách cai trị thực dân càng làm mai một tri thức truyền thống ở Hawaiʻi và phần lớn Đông Polynesia, trong khi những người dẫn đường quần đảo Caroline như Mau Piailug vẫn còn thực hành thuật tìm đường đường dài. Lập luận về trôi dạt của Andrew Sharp từ thập niên 1950 đã thúc đẩy một mô phỏng năm 1973 của Michael Levison, Gerard Ward và John Webb, cho thấy thuyền trôi dạt từ trung Polynesia hầu như không bao giờ tới được ba đỉnh tam giác. Các chuyến đi thử nghiệm từ năm 1976 chứng tỏ việc đi biển hai chiều có chủ đích, không cần dụng cụ, là hoàn toàn khả thi. Nhưng chúng không thể cho biết chính xác người xưa đã làm thế nào, vì thực hành ngày nay một phần là sự tái dựng. Rủi ro cũng là có thật. Năm 1978, Hōkūleʻa bị lật ngoài khơi Molokaʻi, và nhân viên cứu hộ Eddie Aikau đã mất tích khi chèo ván lướt sóng đi tìm người cứu giúp.\n\nCuộc tiếp xúc với châu Mỹ là câu hỏi mới nhất. Khoai lang cháy than tìm thấy ở quần đảo Cook đã được xác định niên đại khoảng năm 1000, và những từ Polynesia như kumara nghe giống tên gọi loài cây này trong tiếng Quechua, dù cả hai hướng bằng chứng đều có người phản biện, và một nghiên cứu năm 2018 lập luận rằng khoai lang có thể đã tự vượt đại dương theo đường tự nhiên. Năm 2020, Alexander Ioannidis và cộng sự công bố trên tạp chí Nature một thành phần tổ tiên người bản địa châu Mỹ, giống nhất với các dân tộc bản địa ở Colombia ngày nay như người Zenú, trong nhiều cộng đồng Đông Polynesia, với cuộc tiếp xúc sớm nhất được xác định vào khoảng năm 1200 ở phía nam quần đảo Marquises. Người Polynesia đã đi tới Nam Mỹ rồi quay về, hay người Nam Mỹ đã tới Polynesia, đến nay vẫn còn bỏ ngỏ.",
        keyTakeaways: [
          "Định tuổi bằng carbon phóng xạ chính xác hơn cho thấy vùng Đông Polynesia xa xôi được định cư nhanh chóng, khoảng năm 1000 đến 1300, dù chi tiết vẫn còn tranh luận.",
          "Đường sao, sao thiên đỉnh và sự thay đổi của sóng lừng cho biết hướng đi và vĩ độ mà không cần dụng cụ.",
          "Bằng chứng di truyền và thực vật gợi ý có tiếp xúc với Nam Mỹ, nhưng ai đã đi tới đâu thì vẫn còn bỏ ngỏ.",
        ],
        didYouKnow:
          "Trục Trái Đất lắc lư rất chậm, nên điểm mọc của các vì sao xê dịch dần qua nhiều thế kỷ. Danh sách sao của một người dẫn đường 800 năm trước sẽ không khớp hoàn toàn với bầu trời hôm nay.",
        quiz: {
          question: "Ở vĩ độ của Hawaiʻi, chòm Nam Thập Tự dựng đứng giúp người dẫn đường kiểm tra điều gì?",
          choices: [
            "Vĩ độ, vì chiều dài của chòm sao bằng độ cao của ngôi sao dưới cùng so với đường chân trời",
            "Số giờ còn lại trước lúc bình minh",
            "Hướng của luồng sóng lừng mạnh nhất",
          ],
          correctIndex: 0,
          explanation:
            "Độ cao của ngôi sao dưới cùng so với đường chân trời phụ thuộc vào vĩ độ. Ở gần 21° Bắc, nó xấp xỉ bằng chính chiều dài của chòm sao, khoảng 6 độ.",
        },
        previewQuestion: "Làm sao các vì sao cho mình biết đang ở xa về phía bắc hay phía nam đến đâu?",
        openQuestions: [
          "Chính xác thì Hawaiʻi, Aotearoa và Rapa Nui được định cư lần đầu khi nào, và cuộc mở rộng ấy diễn ra nhanh đến mức nào?",
          "Ai đã mang dòng máu người bản địa châu Mỹ và cây khoai lang vào Polynesia: người Polynesia đi Nam Mỹ trở về, người Nam Mỹ vượt biển, hay cả hai?",
          "La bàn sao và cách đọc sóng lừng được hồi sinh ngày nay giống với những gì người dẫn đường Polynesia xưa thực sự sử dụng đến mức nào?",
        ],
      },
    },
  },
});
