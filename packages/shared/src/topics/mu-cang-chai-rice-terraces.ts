import { defineTopic, svg } from "../define.ts";

export const muCangChaiRiceTerraces = defineTopic({
  slug: "mu-cang-chai-rice-terraces",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="266" cy="38" r="16" fill="#F6C453"/>
     <path d="M0 104 L40 70 L80 90 L130 50 L180 84 L228 56 L280 80 L320 62 L320 200 L0 200 Z" fill="#6D597A" opacity="0.3"/>
     <path d="M140 200 C170 150 220 100 270 92 C292 89 310 94 320 98 L320 200 Z" fill="#81B29A"/>
     <path d="M196 128 C230 110 270 104 320 108 M178 148 C220 126 268 120 320 124 M164 168 C210 144 262 136 320 140 M152 188 C200 162 258 152 320 156" stroke="#8FCBEF" stroke-width="9" fill="none"/>
     <path d="M232 112 L252 108 M276 106 L300 105 M222 132 L244 128 M282 122 L306 122 M214 152 L236 147 M270 139 L294 138 M266 155 L290 154" stroke="#F4F1EA" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
     <rect x="282" y="82" width="22" height="12" fill="#8C7A66"/>
     <polygon points="277,84 293,72 309,84" fill="#6B4F3A"/>
     <path d="M0 200 L0 120 C30 92 60 70 100 66 C140 62 180 84 210 116 C228 136 240 164 250 200 Z" fill="#C9844A"/>
     <path d="M42 96 Q100 70 171 90 M-6 124 Q100 98 202 118 M-6 156 Q104 130 223 150 M-6 188 Q112 162 236 186" stroke="#F6C453" stroke-width="12" stroke-linecap="round" fill="none"/>
     <path d="M24 110 Q100 84 188 104 M-6 140 Q100 114 213 134 M-6 172 Q108 146 230 168" stroke="#E9C46A" stroke-width="12" stroke-linecap="round" fill="none"/>
     <circle cx="58" cy="80" r="12" fill="#2A9D8F"/>
     <circle cx="78" cy="70" r="13" fill="#2A9D8F"/>
     <circle cx="100" cy="66" r="13" fill="#2A9D8F"/>
     <circle cx="122" cy="68" r="12" fill="#2A9D8F"/>
     <circle cx="142" cy="74" r="11" fill="#2A9D8F"/>
     <circle cx="160" cy="82" r="9" fill="#2A9D8F"/>
     <path d="M128 74 C132 82 122 86 126 94" stroke="#277DA1" stroke-width="3.5" stroke-linecap="round" fill="none"/>
     <line x1="124" y1="94" x2="148" y2="100" stroke="#6B4F3A" stroke-width="3.5" stroke-linecap="round"/>
     <circle cx="151" cy="104" r="2.6" fill="#277DA1"/>
     <path d="M196 40 Q200 36 204 40 Q208 36 212 40 M216 30 Q219 27 222 30 Q225 27 228 30" stroke="#2B2D42" stroke-width="1.5" stroke-linecap="round" fill="none"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["mekong-delta-floods", "vietnamese-water-puppetry", "dong-son-bronze-drums"],
  vocabulary: [
    {
      id: "rice-terrace",
      term: { en: "rice terrace", vi: "ruộng bậc thang" },
      explanation: {
        en: "A level field cut into a hillside like a step, so rice can grow in standing water on a slope.",
        vi: "Thửa ruộng bằng phẳng được đắp trên sườn đồi như một bậc thang, để cây lúa có nước ngập chân ngay trên đất dốc.",
      },
    },
    {
      id: "bund",
      term: { en: "bund", vi: "bờ ruộng" },
      explanation: {
        en: "The low wall of packed earth around a paddy field that keeps the water in.",
        vi: "Bờ đất nện chặt chạy quanh thửa ruộng để giữ nước lại bên trong.",
      },
    },
    {
      id: "puddling",
      term: { en: "puddling", vi: "làm bùn" },
      explanation: {
        en: "Ploughing and churning soil while the field is flooded, until it turns to soft mud. As it settles, fine clay forms a tight layer that slows leaks.",
        vi: "Cày bừa đất ngay khi ruộng đang ngập nước cho đất nhão thành bùn mịn. Khi bùn lắng, hạt sét mịn phủ thành một lớp kín, khiến nước khó thấm đi.",
      },
    },
    {
      id: "gravity-fed-irrigation",
      term: { en: "gravity-fed irrigation", vi: "tưới tự chảy" },
      explanation: {
        en: "Watering fields with water that flows downhill on its own, with no pumps.",
        vi: "Cách đưa nước vào ruộng nhờ nước tự chảy từ chỗ cao xuống chỗ thấp, không cần máy bơm.",
      },
    },
    {
      id: "headwater-forest",
      term: { en: "headwater forest", vi: "rừng đầu nguồn" },
      explanation: {
        en: "Forest on the high ground where streams begin. Its soil soaks up rain and lets it out slowly to springs and streams.",
        vi: "Rừng ở vùng cao, nơi các dòng suối bắt nguồn. Đất rừng thấm nước mưa rồi nhả dần ra các mạch nước và con suối.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Once built, rice terraces last for centuries on their own.",
      reality:
        "Terraces need care every year. Farmers repair and re-plaster bunds, clear channels, and rebuild walls that slump after heavy rain. Abandoned fields soon crack and sag, and storms can wash them away.",
    },
    vi: {
      myth: "Ruộng bậc thang một khi đã đắp xong thì tự đứng vững hàng trăm năm.",
      reality:
        "Ruộng bậc thang cần được chăm sóc mỗi năm. Bà con phải đắp và trát lại bờ, khơi mương, đắp lại những đoạn bờ sạt sau mưa lớn. Ruộng bỏ hoang sẽ sớm nứt nẻ, sụt lún, và mưa to có thể cuốn trôi cả thửa ruộng.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where does most of the water in the Mù Cang Chải terraces come from?",
      choices: [
        "Pumps that push water up from the river in the valley",
        "Streams and springs in the forest above, flowing down by gravity",
        "Only the rain that falls straight onto each field",
      ],
      correctIndex: 1,
      explanation:
        "Channels and bamboo pipes bring water from forest streams on the upper slopes, and it flows down from terrace to terrace. Rain helps, but rain alone would not keep the fields flooded.",
    },
    vi: {
      question: "Đoán trước: nước trong ruộng bậc thang Mù Cang Chải chủ yếu đến từ đâu?",
      choices: [
        "Máy bơm đẩy nước từ sông dưới thung lũng lên",
        "Suối và mạch nước trong rừng phía trên, tự chảy xuống",
        "Chỉ từ nước mưa rơi thẳng xuống từng thửa ruộng",
      ],
      correctIndex: 1,
      explanation:
        "Mương và máng tre dẫn nước từ suối trong rừng trên cao, rồi nước chảy từ thửa này xuống thửa kia. Mưa cũng góp phần, nhưng chỉ trông vào mưa thì ruộng không giữ ngập nước đều được.",
    },
  },
  coReadPrompts: {
    en: [
      "If you built steps for water on a hill, how would you stop it rushing straight down?",
      "Why would farmers want to keep the forest at the top of the mountain?",
      "The terraces shine silver in June and turn gold in October. Which season would you like to see, and why?",
    ],
    vi: [
      "Nếu con đắp bậc thang cho nước trên một quả đồi, con sẽ làm gì để nước không ào thẳng xuống chân đồi?",
      "Vì sao bà con lại muốn giữ rừng trên đỉnh núi?",
      "Tháng Sáu ruộng bậc thang lấp lánh như gương, tháng Mười lại vàng óng. Con muốn đến ngắm vào mùa nào, vì sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do Mù Cang Chải rice terraces hold water on steep mountains?",
        dek: "Farmers build a little mud wall around every field and let stream water flow down from the forest, one step at a time.",
        body: "High in the mountains of northwest Vietnam, whole hillsides look like giant staircases. Each step is a flat rice field. This place is Mù Cang Chải, and the steps are called rice terraces. Hmong farmers have built and cared for them for a very long time, and grandparents teach the work to their grandchildren.\n\nRice likes to grow with its feet in water. But water always runs downhill, so how can it stay on a mountain? The farmers make each field flat and build a low wall of mud around its edge. The wall works like the side of a bathtub. Water comes from streams in the forest at the top of the mountain. It flows through ditches and bamboo pipes into the highest field, then spills through a small gap into the field below, step by step.\n\nAround May and June, the fields fill with water and shine like mirrors. By September and October, the rice turns gold. One round hill is covered in rings of fields and is nicknamed Mâm Xôi, the tray of sticky rice.",
        keyTakeaways: [
          "Rice terraces are flat steps cut into a hillside.",
          "A mud wall around each field holds the water in, like the sides of a bathtub.",
          "Water flows down from forest streams, from the top field to the bottom one.",
        ],
        didYouKnow:
          "When the terraces are full of water, they reflect the sky, so a whole mountain can look like a staircase of mirrors.",
        quiz: {
          question: "How does water get from one terrace to the next?",
          choices: [
            "Farmers carry it up in buckets",
            "A big pump pushes it up the hill",
            "It flows downhill through small gaps in the mud walls",
          ],
          correctIndex: 2,
          explanation:
            "Water fills the top field first, then spills through a little gap in the wall into the field below.",
        },
        previewQuestion: "Guess: how can water stay on a steep mountain without running away?",
        tryAtHome: {
          title: "Build a staircase that holds water",
          materials: ["A tray with sides", "Damp sand or soil", "A small cup of water"],
          steps: [
            "Work outside or over a sink. Pile damp sand at one end of the tray to make a hill.",
            "Slowly pour a little water on top of the hill. Watch it rush straight down and carry sand with it.",
            "Smooth the hill again. Press flat steps into its side with your fingers, and pinch up a little wall along the edge of each step.",
            "Pour water on the top again. Does it stay on the steps longer this time?",
          ],
        },
      },
      explorer: {
        title: "A staircase of water on the mountainside",
        dek: "Gravity, earth walls, and fine clay let Hmong farmers keep rice fields flooded on slopes too steep to walk straight up.",
        body: "Mù Cang Chải lies in the high mountains of northwest Vietnam, along the winding Khau Phạ pass. For generations, mostly Hmong farmers have carved its hillsides into terraces: narrow, level fields that curve around the slope like the contour lines on a map. The terraces are often said to be several hundred years old, but no one knows exactly when the first ones were built.\n\nEvery terrace is a shallow pond. Its edge is a bund, a low wall of earth that farmers pack down and smear with wet mud. The water starts high up, in streams and springs in the forest on the ridges. Farmers guide it along hand-dug channels and split bamboo pipes to the top terrace. When that field is full, water trickles through a small notch in the bund into the field below, and so on down the hill. No pumps are needed. Gravity does the work.\n\nTo stop water soaking into the ground, farmers plough and churn the soil while it is flooded, often with buffalo. Fine clay stirs up into the water, then settles into a smooth, tight layer that water passes through only slowly. The steps protect the mountain too. On a bare slope, rain races downhill and carries soil away. On terraces, it slows down, spreads out, and drops its mud. Water is let into the fields around May and June, a time called mùa nước đổ, the season of pouring water, and the rice ripens to gold by September and October.",
        keyTakeaways: [
          "Terraces follow the contours of the hill, and each one is a shallow pond edged by an earth bund.",
          "Water flows from forest streams on the ridges down through the terraces by gravity alone.",
          "Churning flooded soil makes a clay layer that slows leaks, and the steps slow rain and reduce erosion.",
        ],
        didYouKnow:
          "Most terraces in Mù Cang Chải grow just one rice crop a year, because mountain winters are too cold for a second.",
        quiz: {
          question: "What does churning the soil while the field is flooded do?",
          choices: [
            "It lets fine clay settle into a layer that slows leaks",
            "It warms the water for the rice",
            "It scares birds away from the seedlings",
          ],
          correctIndex: 0,
          explanation:
            "Churning lifts fine clay into the water. When it settles, it forms a tight layer that keeps water in the field.",
        },
        previewQuestion: "How can water travel down a mountain without washing the fields away?",
        tryAtHome: {
          title: "Watch soil sort itself in a jar",
          materials: ["A clear jar with a tight lid", "Two handfuls of garden soil", "Water"],
          steps: [
            "Fill the jar about one third full of soil, then add water until it is nearly full.",
            "Screw the lid on tightly and shake the jar hard for a minute.",
            "Leave it still for a few hours, or overnight, and look from the side. Heavy sand sinks first, and the finest clay settles last, on top.",
            "When farmers churn a flooded field, the finest clay settles the same way and forms a smooth layer that slows water from leaking away.",
          ],
        },
      },
      adult: {
        title: "How Hmong farmers engineered the Mù Cang Chải terraces",
        dek: "The terraces are a gravity-fed water system built from earth, clay, and forest, and they last only as long as people keep tending them.",
        body: "Mù Cang Chải is a highland area of northwest Vietnam, long a district of Yên Bái province and, since Vietnam merged its provinces in 2025, part of Lào Cai. Most people there are Hmong, and their rice terraces climb the slopes below the Khau Phạ pass. The terraces are often described as several hundred years old. That is plausible but hard to pin down, because families built and rebuilt them over generations rather than in a single project. In 2007, terraces in the communes of La Pán Tẩn, Chế Cu Nha, and Zế Xu Phình were listed as a national scenic site. Published figures for the listed area range from about 330 to 500 hectares. At the end of 2019 the terraces were raised to special national monument status.\n\nEach terrace follows a contour, so its floor is close to level while the hill drops away below. Farmers cut into the slope and use the soil to build up the outer edge, then shape a bund, the low earthen wall that holds the water. Bunds are compacted by treading and beating, then plastered with wet mud. The field floor is puddled: ploughed and harrowed under water, often behind buffalo, until the topsoil becomes slurry. As it settles, the finest clay forms a dense skin, and the compacted layer beneath slows seepage further. Without that seal, water would drain into the hillside almost as fast as it arrived.\n\nThe water comes from above. Streams and springs on the forested upper slopes feed small channels dug along the hillside, with split bamboo pipes to carry water across gaps. The top terrace fills first, and notches cut in each bund pass water to the next one down. A farmer opens or blocks a notch with a hoe and a lump of mud, so a whole hillside is managed by hand, with gravity as the only pump. Fields are flooded around May and June, the mùa nước đổ, when they mirror the sky. Rice is transplanted soon after and harvested around September and October.\n\nTerraces are also erosion control. On a steep, bare slope, runoff speeds up and strips soil. A flight of level steps breaks the slope into short drops, slows the flow, and gives sediment somewhere to settle. The system depends on the forest above, whose soils soak up heavy rain and feed springs slowly, keeping channels running between storms. And terraces need constant care. A breached bund or a blocked channel can start a collapse, and abandoned fields erode quickly. They are a living system, not a monument.",
        keyTakeaways: [
          "Terraces follow contours, and puddled clay plus compacted bunds keep water from seeping away.",
          "Water is led from forest streams on the ridges and passed down terrace by terrace by gravity.",
          "The steps reduce erosion, but they depend on the forest above and on yearly upkeep.",
        ],
        didYouKnow:
          "Around harvest time, paragliders launch from the Khau Phạ pass and glide over the golden terraces.",
        quiz: {
          question: "Why does the forest above the terraces matter?",
          choices: [
            "Its shade keeps the rice cool in summer",
            "It soaks up rain and releases it slowly to the springs that feed the channels",
            "Its fallen leaves are the only fertiliser the terraces receive",
          ],
          correctIndex: 1,
          explanation:
            "Forest soils store heavy rain and release it over time, which keeps water flowing to the terraces between storms.",
        },
        previewQuestion: "What keeps a mountain of rice fields from draining dry or washing away?",
      },
      deep_dive: {
        title: "Terrace hydrology: contours, puddled clay, and the forest above",
        dek: "The Mù Cang Chải terraces work as a chain of small reservoirs, and how well they hold water and soil depends on soil physics, upkeep, and the catchment above.",
        body: "Hydrologically, a flight of paddy terraces is a cascade of small, shallow reservoirs. Each one gains water from the terrace above, from rain, and from any channel inflow. It loses water to evaporation, to transpiration by the rice, to seepage sideways through the bund, to percolation down through the floor, and to overflow into the terrace below. The farmer's job is to keep those flows balanced, so standing water stays a few centimetres deep through the growing season. Because one terrace's overflow is the next one's supply, a leak high on the slope matters to every field below it.\n\nThe floor is sealed by puddling. Tilling saturated soil breaks up its crumbs and disperses the clay. As the slurry settles, coarse grains sink first and fine clay forms a dense skin on top. Years of tillage at the same depth also compact a plough pan beneath the puddled layer. Together they can cut downward percolation many times over compared with unpuddled soil, by how much depending on how much clay the soil holds. Sideways seepage through bunds is the other main loss, which is why bunds are compacted and plastered with mud every season, and why burrowing animals are a nuisance.\n\nTerraces trade one hazard for another. Breaking a long slope into level steps shortens the distance over which runoff can gather speed, and each step traps sediment, so soil loss is usually far lower than on cultivated slopes without terraces. But ponding water on a slope also adds weight and keeps the soil behind each riser wet. If a bund breaches, the released water and the saturated riser can fail together, and one collapse can overload the terrace below. Studies of terraced landscapes elsewhere, from the Philippine Cordilleras to the Hani terraces of Yunnan, report that well-kept terraces stay stable for long periods while abandoned ones degrade. How closely those findings fit Mù Cang Chải's own soils and rainfall is less well documented.\n\nThe forested catchment works as storage. Forest soils rich in organic matter and root channels let heavy rain soak in instead of running off, and that water reaches springs and streams over days to months. The delay keeps channels flowing when rain is patchy. Researchers describing the Hani terraces often use a model of forest, village, terraces, and river stacked down the mountain, and the logic is similar here. How much forests add to dry-season flow is debated, since trees also use water, but their effects on infiltration, erosion, and flood peaks are clearer.\n\nThe calendar follows the monsoon. At this altitude most terraces grow one rice crop a year, flooded and transplanted when the rains arrive around May and June and harvested around September and October. The landscape is also changing. Visitors have multiplied since the terraces were listed as a national scenic site, commonly dated to 2007, and some families now run homestays or grow other crops. Whether tourism helps pay for upkeep or draws labour away from the fields is still an open question.",
        keyTakeaways: [
          "A terrace flight is a cascade of small reservoirs balanced between inflow, seepage, percolation, and overflow.",
          "Puddled clay and a compacted plough pan seal the floor, while well-kept bunds limit sideways leaks.",
          "Forested catchments steady the water supply and cut erosion, though their exact effect on dry-season flow is debated.",
        ],
        didYouKnow:
          "Terrace farmers in the Philippine Cordilleras, in Yunnan, and on Bali solve the same problems of slope, water, and soil with similar tools: level steps, earth walls, and gravity-fed channels.",
        quiz: {
          question: "Why do abandoned terraces often erode badly?",
          choices: [
            "Rice roots poison the soil once the fields are left",
            "Empty terraces dry out and become too hard to erode",
            "Bunds and channels stop being repaired, so breaches and gullies grow",
          ],
          correctIndex: 2,
          explanation:
            "Terraces stay stable through constant upkeep. Without it, small breaches widen, water concentrates, and the steps slump and wash away.",
        },
        previewQuestion: "Where does a terrace lose its water, and what keeps those losses small?",
        openQuestions: [
          "How old are the oldest terraces in Mù Cang Chải, and what evidence could date them?",
          "How much do the forests above the terraces add to stream flow in the dry months, once the water the trees themselves use is counted?",
          "Will tourism and changing farm work help keep the terraces maintained, or lead to more abandoned fields?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Ruộng bậc thang Mù Cang Chải giữ nước trên núi dốc bằng cách nào?",
        dek: "Bà con đắp một bờ đất nhỏ quanh mỗi thửa ruộng, rồi để nước suối từ rừng trên cao chảy xuống từng bậc một.",
        body: "Trên vùng núi cao Tây Bắc, có những sườn đồi trông như chiếc cầu thang khổng lồ. Mỗi bậc thang là một thửa ruộng bằng phẳng. Nơi ấy là Mù Cang Chải, và những bậc thang ấy gọi là ruộng bậc thang. Bà con người Mông đã làm ra và chăm chút chúng từ rất lâu, ông bà dạy lại cho con cháu.\n\nCây lúa thích đứng chân trong nước. Nhưng nước lúc nào cũng chảy xuống chỗ thấp, vậy làm sao giữ được nước trên núi? Bà con san phẳng từng thửa ruộng rồi đắp một bờ đất thấp quanh mép. Bờ ruộng giống như thành của chiếc chậu tắm. Nước lấy từ những con suối trong rừng trên đỉnh núi, theo mương và máng tre chảy vào thửa ruộng cao nhất. Ruộng đầy, nước tràn qua một khe nhỏ trên bờ xuống thửa bên dưới, cứ thế từng bậc một.\n\nKhoảng tháng Năm, tháng Sáu, ruộng đầy nước sáng lấp lánh như những tấm gương. Tới tháng Chín, tháng Mười, lúa chín vàng óng khắp núi. Có một quả đồi tròn phủ kín những vòng ruộng, được gọi là đồi Mâm Xôi, vì trông y như mâm xôi bày ngày lễ.",
        keyTakeaways: [
          "Ruộng bậc thang là những bậc phẳng được đắp trên sườn đồi.",
          "Bờ đất quanh mỗi thửa ruộng giữ nước lại, như thành chậu giữ nước.",
          "Nước suối từ rừng chảy từ thửa cao nhất xuống tới thửa thấp nhất.",
        ],
        didYouKnow:
          "Khi ruộng đầy nước, mặt ruộng soi bóng bầu trời, nên cả quả núi trông như một chiếc cầu thang lát toàn gương.",
        quiz: {
          question: "Nước đi từ thửa ruộng này sang thửa ruộng kia bằng cách nào?",
          choices: [
            "Bà con gánh nước lên bằng thùng",
            "Một chiếc máy bơm lớn đẩy nước lên dốc",
            "Nước chảy xuống qua những khe nhỏ trên bờ ruộng",
          ],
          correctIndex: 2,
          explanation:
            "Nước làm đầy thửa ruộng cao nhất trước, rồi tràn qua một khe nhỏ trên bờ xuống thửa bên dưới.",
        },
        previewQuestion: "Đoán xem: làm sao nước nằm yên trên núi dốc mà không chảy tuột đi?",
        tryAtHome: {
          title: "Đắp cầu thang giữ nước",
          materials: ["Một cái khay có thành", "Cát hoặc đất ẩm", "Một cốc nước nhỏ"],
          steps: [
            "Làm ngoài sân hoặc trong bồn rửa nhé. Vun cát ẩm ở một đầu khay thành một quả đồi.",
            "Rót từ từ một ít nước lên đỉnh đồi. Quan sát nước ào thẳng xuống và cuốn theo cát.",
            "Vun lại quả đồi. Dùng ngón tay ấn thành những bậc phẳng trên sườn đồi, rồi vun một bờ nhỏ dọc mép mỗi bậc.",
            "Rót nước lên đỉnh một lần nữa. Lần này nước có đọng lại trên các bậc lâu hơn không?",
          ],
        },
      },
      explorer: {
        title: "Cầu thang nước trên sườn núi",
        dek: "Trọng lực, bờ đất và lớp sét mịn giúp bà con người Mông giữ ruộng ngập nước trên những sườn núi dốc đến mức khó mà đi thẳng lên.",
        body: "Mù Cang Chải nằm giữa vùng núi cao Tây Bắc, dọc theo con đèo Khau Phạ quanh co. Qua nhiều thế hệ, bà con nơi đây, phần lớn là người Mông, đã biến những sườn đồi thành ruộng bậc thang: những thửa ruộng hẹp, bằng phẳng, uốn lượn ôm theo sườn núi giống hệt các đường đồng mức trên bản đồ. Người ta thường nói ruộng bậc thang ở đây đã có từ vài trăm năm, nhưng không ai biết chính xác những thửa đầu tiên được đắp từ bao giờ.\n\nMỗi thửa ruộng là một cái ao nông. Mép ruộng là bờ, một bức tường đất thấp được nện chặt và trát bùn ướt. Nước bắt đầu từ trên cao, từ những con suối và mạch nước trong rừng trên đỉnh núi. Bà con đào mương men theo sườn đồi, bắc máng tre để dẫn nước tới thửa ruộng cao nhất. Ruộng ấy đầy, nước rỉ qua một khe nhỏ trên bờ xuống thửa bên dưới, cứ thế lần lượt xuống chân đồi. Chẳng cần máy bơm nào, trọng lực làm hết mọi việc.\n\nĐể nước không thấm mất xuống đất, bà con cày bừa khi ruộng đang ngập, thường nhờ sức trâu. Hạt sét mịn bị khuấy lên lơ lửng trong nước, rồi lắng xuống thành một lớp mịn và chặt, nước rất khó thấm qua. Những bậc ruộng còn che chở cho cả quả núi. Trên sườn đồi trơ trụi, nước mưa lao xuống và cuốn đất đi. Trên ruộng bậc thang, nước chảy chậm lại, dàn đều ra và để lắng phù sa. Bà con dẫn nước vào ruộng khoảng tháng Năm, tháng Sáu, gọi là mùa nước đổ, và tới tháng Chín, tháng Mười thì lúa chín vàng.",
        keyTakeaways: [
          "Ruộng bậc thang chạy theo đường đồng mức, mỗi thửa là một cái ao nông có bờ đất bao quanh.",
          "Nước từ suối trong rừng trên đỉnh núi tự chảy xuống qua từng bậc ruộng nhờ trọng lực.",
          "Cày bừa khi ruộng ngập tạo lớp sét giữ nước, còn các bậc ruộng làm chậm dòng mưa và giảm xói mòn.",
        ],
        didYouKnow:
          "Phần lớn ruộng bậc thang ở Mù Cang Chải chỉ cấy một vụ lúa mỗi năm, vì mùa đông trên núi quá lạnh để cấy thêm vụ thứ hai.",
        quiz: {
          question: "Cày bừa đất khi ruộng đang ngập nước có tác dụng gì?",
          choices: [
            "Giúp sét mịn lắng thành một lớp làm nước khó thấm đi",
            "Làm nước trong ruộng ấm lên cho lúa",
            "Đuổi chim khỏi những cây mạ non",
          ],
          correctIndex: 0,
          explanation:
            "Cày bừa khuấy sét mịn lên trong nước. Khi lắng xuống, sét tạo thành một lớp chặt giữ nước lại trong ruộng.",
        },
        previewQuestion: "Làm sao nước chảy từ đỉnh núi xuống mà không cuốn trôi ruộng?",
        tryAtHome: {
          title: "Xem đất tự chia lớp trong lọ",
          materials: ["Một lọ thủy tinh trong có nắp vặn chặt", "Hai nắm đất vườn", "Nước"],
          steps: [
            "Cho đất vào khoảng một phần ba lọ, rồi đổ nước gần đầy.",
            "Vặn chặt nắp và lắc mạnh lọ trong một phút.",
            "Để yên vài tiếng hoặc qua đêm, rồi nhìn từ bên cạnh. Cát nặng chìm xuống trước, còn sét mịn nhất lắng sau cùng, nằm trên cùng.",
            "Khi bà con cày bừa ruộng ngập nước, sét mịn nhất cũng lắng xuống như vậy, tạo thành một lớp mịn giúp nước khó rò đi.",
          ],
        },
      },
      adult: {
        title: "Người Mông đã tạo nên ruộng bậc thang Mù Cang Chải như thế nào?",
        dek: "Ruộng bậc thang là một hệ thống tưới tự chảy làm từ đất, sét và rừng, và nó chỉ bền chừng nào con người còn chăm chút.",
        body: "Mù Cang Chải là vùng cao ở Tây Bắc Việt Nam, từng là một huyện của tỉnh Yên Bái, và từ khi các tỉnh được sáp nhập năm 2025 thì thuộc tỉnh Lào Cai. Phần lớn cư dân ở đây là người Mông, và ruộng bậc thang của họ trải dài trên các sườn núi dưới đèo Khau Phạ. Ruộng bậc thang thường được nói là đã có từ vài trăm năm. Điều đó có thể đúng nhưng khó xác định, vì các gia đình đắp rồi đắp lại ruộng qua nhiều thế hệ chứ không làm một lần là xong. Năm 2007, ruộng bậc thang ở ba xã La Pán Tẩn, Chế Cu Nha và Zế Xu Phình được xếp hạng danh lam thắng cảnh quốc gia, với diện tích được ghi từ khoảng 330 đến 500 héc-ta tùy nguồn. Cuối năm 2019, ruộng bậc thang Mù Cang Chải được nâng hạng thành di tích quốc gia đặc biệt.\n\nMỗi thửa ruộng chạy theo một đường đồng mức, nên mặt ruộng gần như bằng phẳng trong khi sườn núi đổ dốc phía dưới. Bà con xẻ vào sườn đồi, lấy đất đắp cao mép ngoài, rồi đắp thành bờ để giữ nước. Bờ được dẫm và đập cho chặt, rồi trát bùn ướt lên. Mặt ruộng được làm bùn: cày bừa ngay trong nước, thường nhờ sức trâu, cho tới khi lớp đất mặt nhão thành bùn. Khi bùn lắng, hạt sét mịn nhất tạo thành một lớp kín, còn lớp đất nén chặt bên dưới càng làm nước khó thấm. Thiếu lớp bịt kín ấy, nước chảy vào bao nhiêu sẽ ngấm vào lòng núi gần hết bấy nhiêu.\n\nNước đến từ trên cao. Suối và mạch nước trong rừng ở phần trên sườn núi đổ vào những con mương nhỏ đào men sườn đồi, có chỗ phải bắc máng tre để dẫn nước qua khe. Thửa ruộng cao nhất đầy trước, rồi nước qua những khe xẻ trên bờ xuống thửa kế tiếp. Người nông dân chỉ cần một chiếc cuốc và một nắm bùn là mở hay chặn được một khe nước, nên cả sườn đồi được điều tiết bằng tay, với trọng lực là chiếc máy bơm duy nhất. Ruộng được đổ nước khoảng tháng Năm, tháng Sáu, mùa nước đổ, khi mặt ruộng soi bóng bầu trời. Lúa được cấy ngay sau đó và gặt vào khoảng tháng Chín, tháng Mười.\n\nRuộng bậc thang còn là cách chống xói mòn. Trên sườn dốc trơ trụi, dòng chảy mặt càng xuống càng nhanh và bóc đi lớp đất. Một dãy bậc phẳng chia sườn dốc thành những đoạn rơi ngắn, làm dòng chảy chậm lại và cho phù sa có chỗ lắng xuống. Cả hệ thống phụ thuộc vào rừng phía trên, nơi đất rừng thấm nước mưa lớn rồi nhả dần ra các mạch nước, giữ cho mương có nước giữa những trận mưa. Và ruộng bậc thang cần được chăm sóc liên tục. Một đoạn bờ vỡ hay một con mương tắc có thể gây sạt lở, còn ruộng bỏ hoang thì xói mòn rất nhanh. Đây là một hệ thống sống, không phải một tượng đài.",
        keyTakeaways: [
          "Ruộng chạy theo đường đồng mức, lớp sét làm bùn cùng bờ đất nện chặt giữ cho nước không thấm mất.",
          "Nước được dẫn từ suối trong rừng trên đỉnh núi và tự chảy xuống qua từng bậc ruộng.",
          "Các bậc ruộng giảm xói mòn, nhưng phụ thuộc vào rừng phía trên và công chăm sóc hằng năm.",
        ],
        didYouKnow:
          "Vào mùa gặt, những người chơi dù lượn cất cánh từ đèo Khau Phạ và lượn trên những thửa ruộng vàng óng.",
        quiz: {
          question: "Vì sao khu rừng phía trên ruộng bậc thang lại quan trọng?",
          choices: [
            "Bóng rừng giữ cho lúa mát vào mùa hè",
            "Rừng thấm nước mưa rồi nhả dần ra các mạch nước nuôi mương",
            "Lá rừng rụng xuống là nguồn phân bón duy nhất của ruộng",
          ],
          correctIndex: 1,
          explanation:
            "Đất rừng giữ lại nước mưa lớn rồi nhả ra từ từ, nhờ vậy ruộng vẫn có nước giữa những trận mưa.",
        },
        previewQuestion: "Điều gì giữ cho cả một quả núi ruộng lúa không cạn nước và không bị cuốn trôi?",
      },
      deep_dive: {
        title: "Thủy văn ruộng bậc thang: đường đồng mức, bùn sét và rừng đầu nguồn",
        dek: "Ruộng bậc thang Mù Cang Chải vận hành như một chuỗi hồ chứa nhỏ, và khả năng giữ nước, giữ đất của nó phụ thuộc vào vật lý đất, công chăm sóc và lưu vực phía trên.",
        body: "Xét về thủy văn, một dãy ruộng bậc thang là một chuỗi hồ chứa nhỏ và nông nối tiếp nhau. Mỗi thửa nhận nước từ thửa phía trên, từ mưa và từ mương dẫn. Nước mất đi do bốc hơi, do cây lúa thoát hơi nước, do rò ngang qua bờ, do thấm xuống qua đáy ruộng, và do tràn xuống thửa bên dưới. Việc của người nông dân là giữ các dòng vào ra ấy cân bằng, để mực nước trong ruộng luôn sâu vài phân suốt mùa sinh trưởng. Vì nước tràn của thửa này là nguồn cấp cho thửa kia, một chỗ rò trên cao ảnh hưởng tới mọi thửa ruộng bên dưới.\n\nĐáy ruộng được bịt kín nhờ làm bùn. Cày bừa đất bão hòa nước phá vỡ các hạt kết và làm sét phân tán. Khi bùn lắng, hạt thô chìm trước, sét mịn phủ thành một lớp đặc ở trên. Nhiều năm cày ở cùng một độ sâu còn nén chặt thành một lớp đế cày bên dưới tầng bùn. Hai lớp này có thể làm lượng nước thấm xuống giảm đi nhiều lần so với đất không làm bùn, mức giảm cụ thể tùy vào lượng sét trong đất. Rò ngang qua bờ là nguồn thất thoát chính còn lại, vì thế mùa nào bờ cũng được nện chặt và trát bùn, và những con vật đào hang là mối phiền toái.\n\nRuộng bậc thang đổi một rủi ro lấy một rủi ro khác. Chia một sườn dốc dài thành những bậc phẳng sẽ rút ngắn quãng đường để dòng chảy mặt tăng tốc, và mỗi bậc giữ lại phù sa, nên lượng đất mất đi thường thấp hơn nhiều so với đất dốc canh tác không làm bậc. Nhưng giữ nước trên sườn dốc cũng làm tăng tải trọng và khiến lớp đất sau mỗi vách bậc luôn ẩm ướt. Nếu bờ vỡ, nước thoát ra cùng vách đất đẫm nước có thể sụp cùng lúc, và một chỗ sạt có thể đè nặng lên thửa bên dưới. Các nghiên cứu ở những vùng ruộng bậc thang khác, từ dãy Cordillera ở Philippines đến ruộng bậc thang của người Hà Nhì ở Vân Nam, cho thấy ruộng được chăm sóc tốt có thể ổn định rất lâu, còn ruộng bỏ hoang thì xuống cấp. Những kết quả ấy đúng đến đâu với đất và chế độ mưa riêng của Mù Cang Chải thì còn ít tư liệu.\n\nLưu vực có rừng đóng vai trò kho chứa. Đất rừng giàu chất hữu cơ và chằng chịt rãnh rễ cây, nên mưa lớn thấm xuống thay vì chảy tràn, rồi mất từ vài ngày đến vài tháng mới tới được mạch nước và suối. Độ trễ ấy giữ cho mương có nước khi mưa thất thường. Các nhà nghiên cứu ruộng bậc thang Hà Nhì thường mô tả một mô hình gồm rừng, làng, ruộng bậc thang và sông xếp tầng từ đỉnh núi xuống, và ở Mù Cang Chải logic cũng tương tự. Rừng bổ sung bao nhiêu nước cho dòng chảy mùa khô vẫn còn tranh luận, vì chính cây rừng cũng dùng nước, nhưng tác dụng của rừng với khả năng thấm, xói mòn và đỉnh lũ thì rõ ràng hơn.\n\nLịch mùa vụ đi theo gió mùa. Ở độ cao này, phần lớn ruộng chỉ cấy một vụ lúa mỗi năm, đổ nước và cấy khi mưa về khoảng tháng Năm, tháng Sáu, rồi gặt vào khoảng tháng Chín, tháng Mười. Cảnh quan cũng đang đổi thay. Du khách tăng mạnh từ khi ruộng bậc thang được xếp hạng danh lam thắng cảnh quốc gia, thường được ghi là năm 2007, và một số gia đình nay làm homestay hoặc chuyển sang trồng cây khác. Du lịch giúp có thêm tiền để giữ ruộng, hay kéo người lao động rời khỏi đồng ruộng, vẫn là câu hỏi bỏ ngỏ.",
        keyTakeaways: [
          "Một dãy ruộng bậc thang là chuỗi hồ chứa nhỏ, cân bằng giữa nước vào, rò ngang, thấm xuống và tràn bờ.",
          "Lớp sét làm bùn và lớp đế cày nén chặt bịt kín đáy ruộng, còn bờ được chăm sóc tốt hạn chế rò ngang.",
          "Rừng đầu nguồn giữ nguồn nước ổn định và giảm xói mòn, dù tác động chính xác của rừng lên dòng chảy mùa khô vẫn còn tranh luận.",
        ],
        didYouKnow:
          "Người làm ruộng bậc thang ở dãy Cordillera (Philippines), ở Vân Nam hay trên đảo Bali đều giải quyết cùng một bài toán về độ dốc, nước và đất bằng những công cụ rất giống nhau: bậc ruộng phẳng, bờ đất và mương tự chảy.",
        quiz: {
          question: "Vì sao ruộng bậc thang bỏ hoang thường bị xói mòn nặng?",
          choices: [
            "Rễ lúa làm đất nhiễm độc khi ruộng bị bỏ",
            "Ruộng bỏ hoang khô cứng lại nên khó bị xói",
            "Bờ và mương không còn được sửa, nên chỗ vỡ và rãnh xói ngày càng lớn",
          ],
          correctIndex: 2,
          explanation:
            "Ruộng bậc thang ổn định nhờ được chăm sóc liên tục. Thiếu bàn tay con người, chỗ vỡ nhỏ loang rộng, nước dồn lại, và các bậc ruộng sụt rồi trôi đi.",
        },
        previewQuestion: "Một thửa ruộng bậc thang mất nước ở đâu, và điều gì giữ cho lượng nước mất ấy thật nhỏ?",
        openQuestions: [
          "Những thửa ruộng bậc thang cổ nhất ở Mù Cang Chải bao nhiêu tuổi, và bằng chứng nào có thể giúp xác định niên đại?",
          "Rừng phía trên bổ sung được bao nhiêu nước cho suối vào những tháng khô, sau khi đã tính phần nước chính cây rừng sử dụng?",
          "Du lịch và những đổi thay trong nghề nông sẽ giúp giữ gìn ruộng bậc thang, hay khiến nhiều thửa ruộng bị bỏ hoang hơn?",
        ],
      },
    },
  },
});
