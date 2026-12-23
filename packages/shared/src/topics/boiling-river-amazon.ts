import { defineTopic, svg } from "../define.ts";

export const boilingRiverAmazon = defineTopic({
  slug: "boiling-river-amazon",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<ellipse cx="56" cy="24" rx="26" ry="11" fill="#F4F1EA"/>
     <ellipse cx="76" cy="18" rx="16" ry="10" fill="#F4F1EA"/>
     <path d="M44 40 L40 50 M58 40 L54 50 M72 40 L68 50" stroke="#8FCBEF" stroke-width="3" stroke-linecap="round"/>
     <path d="M0 100 L0 62 Q20 48 40 58 Q60 44 84 56 Q108 42 132 54 Q156 40 180 52 Q204 40 228 54 Q252 42 276 56 Q298 46 320 58 L320 100 Z" fill="#264653"/>
     <rect x="0" y="104" width="320" height="40" fill="#8C7A66"/>
     <rect x="0" y="144" width="320" height="30" fill="#6B4F3A"/>
     <rect x="0" y="174" width="320" height="26" fill="#C45C4A"/>
     <path d="M24 190 Q30 182 36 190 Q42 198 48 190 M262 190 Q268 182 274 190 Q280 198 286 190" stroke="#F6C453" stroke-width="3" stroke-linecap="round" fill="none"/>
     <rect x="0" y="98" width="320" height="10" fill="#81B29A"/>
     <rect x="20" y="70" width="6" height="32" fill="#6B4F3A"/>
     <circle cx="23" cy="64" r="18" fill="#2A9D8F"/>
     <circle cx="52" cy="78" r="14" fill="#81B29A"/>
     <rect x="287" y="74" width="6" height="28" fill="#6B4F3A"/>
     <circle cx="290" cy="62" r="20" fill="#2A9D8F"/>
     <circle cx="264" cy="80" r="13" fill="#81B29A"/>
     <path d="M100 100 Q160 126 220 100 Z" fill="#8FCBEF"/>
     <path d="M126 106 L146 106 M166 110 L188 108 M148 114 L168 114" stroke="#F4A261" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M130 94 Q122 82 130 70 Q138 58 130 46 M160 92 Q152 78 160 64 Q168 50 160 36 M190 94 Q182 82 190 70 Q198 58 190 46" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round" fill="none"/>
     <path d="M186 116 L206 146 L222 174 L232 200" stroke="#2B2D42" stroke-width="3" stroke-linejoin="round" fill="none"/>
     <path d="M44 110 Q50 140 82 160 Q120 182 194 182" stroke="#8FCBEF" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round" fill="none"/>
     <polygon points="194,176 206,182 194,188" fill="#8FCBEF"/>
     <path d="M214 180 Q206 158 196 142 Q188 130 184 124" stroke="#F6C453" stroke-width="5" stroke-linecap="round" fill="none"/>
     <polygon points="176,128 182,114 192,124" fill="#F6C453"/>
     <rect x="232" y="16" width="12" height="50" rx="6" fill="#F4F1EA" stroke="#2B2D42" stroke-width="2"/>
     <rect x="235" y="26" width="6" height="40" fill="#E07A5F"/>
     <circle cx="238" cy="70" r="9" fill="#E07A5F" stroke="#2B2D42" stroke-width="2"/>`,
    "#E8F1E4",
  ),
  relatedSlugs: ["why-did-lake-nyos-explode", "lake-hillier-pink-lake", "death-valley-sailing-stones"],
  vocabulary: [
    {
      id: "geothermal-gradient",
      term: { en: "geothermal gradient", vi: "gradient địa nhiệt" },
      explanation: {
        en: "How quickly the ground gets hotter as you go deeper. In most places it is about 25 to 30 °C for every kilometre.",
        vi: "Mức nhiệt độ tăng thêm khi đi sâu xuống lòng đất. Ở phần lớn các nơi, cứ xuống sâu một kilômét thì nóng thêm khoảng 25 đến 30 °C.",
      },
    },
    {
      id: "hydrothermal-system",
      term: { en: "hydrothermal system", vi: "hệ thủy nhiệt" },
      explanation: {
        en: "Underground plumbing in which water sinks, is heated by hot rock, and rises back to the surface as hot springs.",
        vi: "Một hệ thống ống dẫn ngầm, trong đó nước thấm xuống, được đá nóng đun ấm, rồi trồi ngược lên mặt đất thành suối nước nóng.",
      },
    },
    {
      id: "fault",
      term: { en: "fault", vi: "đứt gãy" },
      explanation: {
        en: "A break in Earth's crust where blocks of rock have moved. The broken rock along a fault can act as a pipe for underground water.",
        vi: "Chỗ vỏ Trái Đất bị nứt gãy và các khối đá đã xê dịch. Phần đá vỡ vụn dọc đứt gãy có thể trở thành đường ống dẫn nước ngầm.",
      },
    },
    {
      id: "meteoric-water",
      term: { en: "meteoric water", vi: "nước khí tượng" },
      explanation: {
        en: "Water that fell from the sky as rain or snow, as opposed to water released from deep molten rock.",
        vi: "Nước có nguồn gốc từ mưa hoặc tuyết rơi xuống, khác với nước thoát ra từ đá nóng chảy sâu trong lòng đất.",
      },
    },
    {
      id: "thermophile",
      term: { en: "thermophile", vi: "sinh vật ưa nhiệt" },
      explanation: {
        en: "A microbe that grows best in heat, often well above 45 °C, where most living things would be harmed.",
        vi: "Vi sinh vật phát triển tốt nhất ở nơi nóng, thường trên 45 °C khá nhiều, mức nhiệt mà phần lớn sinh vật khác không chịu nổi.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A river this hot must be heated by a volcano.",
      reality:
        "The nearest active volcano is about 700 kilometres away. The Boiling River is heated by the ordinary warmth of Earth's interior: rainwater seeps kilometres down through cracks, heats up, and rises back to the surface along faults.",
    },
    vi: {
      myth: "Dòng sông nóng đến thế thì chắc chắn phải có núi lửa đun sôi.",
      reality:
        "Ngọn núi lửa đang hoạt động gần nhất cách đó khoảng 700 kilômét. Sông Sôi được đun nóng bằng chính hơi ấm bình thường của lòng Trái Đất: nước mưa thấm sâu hàng kilômét qua các khe nứt, nóng lên, rồi trồi ngược lên mặt đất theo các đứt gãy.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where does the Boiling River's hot water come from?",
      choices: [
        "Melted rock from a volcano right under the river",
        "Hot water leaking from a factory",
        "Rainwater that sinks deep underground, heats up and rises again",
      ],
      correctIndex: 2,
      explanation:
        "Chemical clues show that the water began as rain. It sinks through cracks to depths of a few kilometres, where the rock is hot, then rises back up along faults.",
    },
    vi: {
      question: "Đoán trước: nước nóng của Sông Sôi từ đâu mà có?",
      choices: [
        "Đá nóng chảy từ một ngọn núi lửa ngay dưới lòng sông",
        "Nước nóng rò rỉ từ một nhà máy",
        "Nước mưa thấm sâu xuống lòng đất, nóng lên rồi trồi ngược lên",
      ],
      correctIndex: 2,
      explanation:
        "Các dấu vết hóa học cho thấy nước vốn là nước mưa. Nó thấm qua khe nứt xuống sâu vài kilômét, nơi đá rất nóng, rồi theo các đứt gãy trồi trở lại.",
    },
  },
  coReadPrompts: {
    en: [
      "Andrés Ruzo first heard about the Boiling River as a legend. Do you know a legend that might have some truth in it?",
      "Why do you think water that sinks deep underground comes back up hot?",
      "The river is sacred to the Asháninka people. How should scientists and visitors behave in a place like that?",
    ],
    vi: [
      "Andrés Ruzo nghe về Sông Sôi lần đầu qua một truyền thuyết. Con có biết truyền thuyết nào có thể ẩn chứa một phần sự thật không?",
      "Theo con, vì sao nước thấm sâu xuống lòng đất lại trồi lên nóng hổi?",
      "Dòng sông là nơi linh thiêng của người Asháninka. Các nhà khoa học và du khách nên cư xử thế nào ở một nơi như vậy?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Is there really a river that boils?",
        dek: "Deep in the Amazon rainforest of Peru flows a river so hot that steam rises from it all day.",
        body: "Deep in the Amazon rainforest in Peru, there is a river that steams like a giant pot of soup. Its local name, Shanay-timpishka, is usually translated as \"boiled with the heat of the sun\". In many places the water is much hotter than a bath, hot enough to make tea, and in a few spots it is close to boiling. If a frog falls into the hottest part, it cannot get out alive.\n\nWhen a scientist named Andrés Ruzo was a boy in Peru, his grandfather told him an old legend about a river that boiled. Later, most grown-ups he asked said it could not be real. Ruzo grew up to study the heat inside the Earth, and in 2011 he went to look for it. The river was real! It stays hot for about 6 kilometres.\n\nYou might guess that a volcano heats it, but the nearest active volcano is about 700 kilometres away. Instead, rainwater sinks deep into the ground through cracks in the rock. Deep down, the rock is hot, so the water heats up. Then the hot water rises back up through other cracks and pours into the river. The river is a sacred place for the local Asháninka people, so visitors must treat it with respect.",
        keyTakeaways: [
          "The Boiling River in Peru's Amazon rainforest is hot enough to steam all day.",
          "It is not heated by a volcano. Rainwater sinks deep underground, heats up, and rises again.",
          "The river is a sacred place for the local Asháninka people.",
        ],
        didYouKnow:
          "Vietnam has hot springs too. At Bình Châu, near the southern coast, the hottest water is so hot that visitors use it to cook eggs.",
        quiz: {
          question: "What heats the Boiling River?",
          choices: [
            "A volcano right next to it",
            "Heat from deep inside the Earth",
            "A campfire under the riverbed",
          ],
          correctIndex: 1,
          explanation:
            "Rainwater sinks deep underground, where the rock is hot. It heats up there and then rises back into the river.",
        },
        previewQuestion: "Guess: can a river be hot even with no volcano nearby?",
        tryAtHome: {
          title: "Watch warm water rise",
          materials: [
            "A big clear jar or bowl",
            "Cold tap water",
            "A small bottle",
            "A piece of string",
            "Red food colouring",
            "A grown-up to pour warm tap water",
          ],
          steps: [
            "Fill the big jar with cold tap water. Tie the string tightly around the neck of the small bottle.",
            "Ask a grown-up to fill the small bottle with warm water from the tap, never hot or boiling water, and add two drops of red food colouring.",
            "Hold the string and slowly lower the small bottle to the bottom of the big jar. Watch the red water float up like smoke! Warm water is lighter than cold water, so it rises. Under the Boiling River, heated water rises through cracks in the rock in the same way.",
          ],
        },
      },
      explorer: {
        title: "No volcano needed: how rain becomes a boiling river",
        dek: "The Boiling River is heated by the slow warmth of Earth's interior, carried up by water that once fell as rain.",
        body: "Shanay-timpishka, known in English as the Boiling River, winds through rainforest in the Peruvian Amazon. For a little over 6 kilometres its water runs hot. Long stretches are around 86 °C, and the hottest spots have been measured at close to 99 °C, nearly boiling. Small animals that tumble into those stretches, such as frogs, are cooked within moments. Steam drifts through the trees, especially in the cool early morning.\n\nGeoscientist Andrés Ruzo grew up hearing his grandfather's legend about Spanish conquistadors who went into the Amazon searching for gold and came back with tales of a river that boiled. Most experts he asked later doubted that such a river existed. In 2011, while studying the heat beneath Peru for his doctorate, Ruzo reached the river and found that it was real. He studied it for years and wrote about it in his 2016 book, The Boiling River.\n\nIs a volcano to blame? No. The nearest active volcano is about 700 kilometres away. The heat comes from Earth itself. Underground, rock gets warmer the deeper you go, usually by about 25 to 30 °C for every kilometre. Rainwater soaks into the ground and seeps down through cracks and faults, perhaps a few kilometres deep. Down there, the hot rock heats it. Hot water is lighter than cold water, so it rises back up through fractures and gushes out of springs along the river. Scientists call this kind of underground plumbing a hydrothermal system.\n\nThe river is also a sacred place for the Asháninka people of the region. A healing centre called Mayantuyacu stands on its banks, where traditional healers work with medicinal plants from the forest. In local tradition, the river is linked to Yacumama, the \"mother of the waters\", a giant serpent spirit.",
        keyTakeaways: [
          "The Boiling River runs hot for a little over 6 km, with long stretches around 86 °C.",
          "Rock warms by about 25 to 30 °C per kilometre of depth, heating water that seeps down through cracks.",
          "The hot water rises along faults in a hydrothermal system, with no volcano involved.",
        ],
        didYouKnow:
          "Many hot springs have no volcano nearby. The famous springs of Hot Springs, Arkansas, in the United States are fed by rain that fell thousands of years ago and was heated deep underground.",
        quiz: {
          question: "Roughly how much warmer does rock usually get for each kilometre you go down?",
          choices: ["About 1 °C", "About 500 °C", "About 25 to 30 °C"],
          correctIndex: 2,
          explanation:
            "In most places the geothermal gradient is about 25 to 30 °C per kilometre, so water that circulates a few kilometres down can get very hot.",
        },
        previewQuestion: "How can a river be close to boiling when the nearest active volcano is about 700 kilometres away?",
        tryAtHome: {
          title: "Build a model hot spring",
          materials: [
            "A large clear container",
            "Cold tap water",
            "A small bottle with a narrow neck",
            "String",
            "Red and blue food colouring",
            "An ice cube tray and a freezer",
            "An adult to handle the warm water",
          ],
          steps: [
            "The day before, freeze water coloured with blue food colouring in an ice cube tray.",
            "Fill the large container with cold tap water and let it settle. Tie string around the neck of the small bottle.",
            "Ask an adult to fill the small bottle with warm tap water, not hot or boiling, and add a few drops of red food colouring.",
            "Lower the bottle gently to the bottom on its string, then float a blue ice cube on the surface. Watch red water rise while blue meltwater sinks.",
            "Sketch what you see. Cold water sinking and warm water rising is the same loop that drives a hydrothermal system, where rain sinks deep, heats up and comes back up along faults.",
          ],
        },
      },
      adult: {
        title: "Shanay-timpishka: the Amazon river hot enough to cook",
        dek: "A river in the Peruvian Amazon runs near boiling for kilometres, with no volcano in sight. Its heat comes from rain that travels deep into the Earth.",
        body: "In the rainforest of central Peru, a river runs hot enough to scald. Its local name, Shanay-timpishka, is usually translated as \"boiled with the heat of the sun\". For a little over 6 kilometres the water is hot, with long stretches around 86 °C and readings close to 99 °C reported at the hottest points. Frogs and other small animals that fall in can be killed and cooked in moments. The river is sacred to the local Asháninka people, and a healing centre, Mayantuyacu, sits on its banks, where healers work with the medicinal plants of the forest. In local tradition the river is tied to Yacumama, the \"mother of the waters\", a giant serpent spirit.\n\nIts fame beyond the region owes much to Andrés Ruzo, a Peruvian geoscientist. As a boy he heard his grandfather tell of Spanish conquistadors who pushed into the Amazon in search of gold and returned with stories of its dangers, among them a river that boiled. Years later, while studying Peru's underground heat for his doctorate, he asked around and was mostly told that such a river could not exist. When he reached it in 2011, it was very real. He went on to measure its temperatures and sample its water, described the work in a widely watched TED talk and in his 2016 book, The Boiling River, and founded a project to help protect it.\n\nThe obvious suspect, a volcano, is ruled out: the nearest active one is about 700 kilometres away. Instead, the river is the visible end of a hydrothermal system. Earth's interior is hot, and in most places rock warms by about 25 to 30 °C for every kilometre of depth. Rain falling on the region soaks into the ground and seeps down through cracks and fault zones. A few kilometres down, the rock is hot enough to bring the water close to boiling or beyond, while the pressure at depth keeps it liquid. Hot water is less dense than cold, so it rises back toward the surface along faults and fractures, which act like pipes, and emerges from springs in the river's bed and banks. Chemical and isotope measurements of the water point to rain as its source, not magma.\n\nMany of the world's hot springs work this way. Yellowstone and Iceland owe their heat to magma near the surface, but plenty of springs have no volcano nearby. The springs of Hot Springs, Arkansas, in the United States emerge at about 62 °C from rainwater that fell thousands of years ago. Vietnam has hot springs too. At Bình Châu, near the southern coast, formerly in Bà Rịa–Vũng Tàu province and part of Hồ Chí Minh City since the 2025 mergers, the hottest water reaches roughly 80 °C and visitors boil eggs in it. Kim Bôi, formerly in Hòa Bình and now in Phú Thọ, has gentler, warm mineral springs. What sets Shanay-timpishka apart is scale: enough hot water to heat a sizable river along kilometres of its course.\n\nThe river's surroundings are under pressure. Forest in the region has been cleared for timber, farms and cattle pasture. Ruzo, local healers and communities have campaigned to protect the forest around the river. Whether clearing could affect the hot water itself is uncertain, since the system is fed from far below, but the forest, its wildlife and the river's cultural meaning are clearly at risk.",
        keyTakeaways: [
          "Shanay-timpishka runs hot for a little over 6 km, around 86 °C for long stretches and close to boiling in spots.",
          "Its heat comes from rainwater circulating kilometres deep and rising along faults, not from a volcano.",
          "The river is sacred to the Asháninka people, and the forest around it is threatened by clearing.",
        ],
        didYouKnow:
          "Hot springs are full of life. In 1966 Thomas Brock found the bacterium Thermus aquaticus in a Yellowstone spring, and an enzyme from it later made the DNA-copying technique PCR practical.",
        quiz: {
          question: "Why is Shanay-timpishka so hot?",
          choices: [
            "Rainwater sinks kilometres deep, is heated by hot rock, and rises along faults",
            "Magma lies just beneath the riverbed",
            "Strong sunlight heats its shallow water",
          ],
          correctIndex: 0,
          explanation:
            "The nearest active volcano is about 700 km away. The river is fed by a hydrothermal system powered by Earth's ordinary internal heat.",
        },
        previewQuestion: "What can heat a river close to boiling when there is no volcano for hundreds of kilometres?",
      },
      deep_dive: {
        title: "Shanay-timpishka as a non-volcanic hydrothermal system: depth, faults, isotopes, and heat-loving life",
        dek: "Simple heat-flow arithmetic, structural geology and water chemistry explain how ordinary crustal heat can bring a whole river close to boiling.",
        body: "Earth loses heat continuously from its interior, both from the decay of radioactive elements such as uranium, thorium and potassium and from heat left over from the planet's formation. In stable continental crust, temperature typically rises by about 25 to 30 °C per kilometre of depth, though the local gradient depends on heat flow and on how well the rocks conduct heat. Any water that circulates deep enough will warm toward the temperature of the surrounding rock. That is the engine of a non-volcanic, or amagmatic, hydrothermal system, and it is the leading explanation for Shanay-timpishka in the Peruvian Amazon, whose nearest active volcano lies about 700 kilometres away.\n\nA rough calculation shows what is required. Surface temperatures in the lowland Amazon are around 25 °C. Bringing water close to 100 °C means adding roughly 75 °C, which at 25 to 30 °C per kilometre implies circulation to about 2.5 to 3 kilometres. Rising water loses heat to cooler rock and mixes with shallow groundwater, so the real circulation is probably deeper, or local heat flow is higher than average, or both. The system also needs a fast way back up. Water creeping slowly upward through ordinary rock would cool almost to the temperature of its surroundings. Hot springs therefore tend to sit where faults and fracture zones provide permeable conduits that let heated, buoyant water rise quickly. Andrés Ruzo, who studied Peru's geothermal heat for his doctorate and has worked on the river since 2011, interprets it as fault-controlled: water percolates down through fractured rock, is heated at depth, and rises along faults to discharge as springs in the riverbed and banks. Which structures carry the hottest water, and how they connect, is still being worked out.\n\nWhere does the water come from? Stable isotopes help. Rain and snow carry ratios of oxygen-18 to oxygen-16, and of deuterium to ordinary hydrogen, that fall along a predictable trend called the global meteoric water line, described by Harmon Craig in 1961. Water that has exchanged oxygen with hot rock for a long time, or that comes from magma, tends to be shifted away from that line. Analyses of the river's water reported by Ruzo and colleagues are described as consistent with meteoric water, meaning it began as precipitation, and they do not point to a magmatic source. Isotopes can also hint at where the rain fell, since precipitation at higher, cooler elevations tends to be isotopically lighter. How far the water travels, whether from nearby hills or from higher ground toward the Andes, and how long it stays underground, are not firmly settled.\n\nSimilar plumbing feeds hot springs worldwide, with different heat sources. Iceland, Yellowstone and New Zealand's Taupō Volcanic Zone are heated by magma at shallow depth. By contrast, the springs of Hot Springs, Arkansas, emerge at about 62 °C from rain that fell thousands of years ago and circulated deep through fractured, folded rock, with no volcano involved. Vietnam has hundreds of hot and mineral springs, including Bình Châu near the southern coast, where the hottest water reaches roughly 80 °C, and the warm springs of Kim Bôi in the northern hills. Many are thought to be linked to deep circulation along fault zones rather than to active volcanism. What sets Shanay-timpishka apart is the volume of hot discharge, enough to heat a sizable river along kilometres of its course.\n\nHot water is not sterile. Thermophiles grow best above about 45 °C, and hyperthermophiles, mostly archaea, thrive above 80 °C. In 1966 Thomas Brock and Hudson Freeze isolated the bacterium Thermus aquaticus from a Yellowstone spring. A heat-stable DNA polymerase from it, Taq, later made the polymerase chain reaction practical. Along spring outflows, communities change in fairly predictable bands with temperature. Photosynthetic microbial mats are generally limited to water below roughly 70 to 75 °C, and hotter water is the realm of bacteria and archaea that live on chemical energy. The highest growth temperature on record is about 122 °C, for the archaeon Methanopyrus kandleri strain 116, cultured under high pressure. The Boiling River's microbes have been studied far less than those of famous volcanic springs, which makes its long, steep temperature gradient an attractive natural laboratory.\n\nThe system faces pressure at the surface. The forest around the river has been fragmented by logging, farming and cattle ranching. Deep geothermal flow is probably not altered quickly by land use, but clearing can change runoff, erosion and the temperature of the streams that join the river, and it wears away the cultural landscape that gives the river meaning for Asháninka communities. Ruzo's Boiling River Project argues for protecting the river as a combined natural and cultural site, and for documenting how it works before it changes.",
        keyTakeaways: [
          "At a typical gradient of 25 to 30 °C per km, water must circulate roughly 2.5 to 3 km deep or more to approach boiling, and it needs fast, fault-controlled paths back up.",
          "Stable isotope data are reported to be consistent with meteoric water, pointing to rain rather than magma as the source.",
          "Hot water hosts thermophiles, and the river's microbial life and surrounding forest remain under-studied and under pressure.",
        ],
        didYouKnow:
          "The highest temperature at which any organism is known to have grown is about 122 °C, reached by an archaeon in a high-pressure laboratory culture.",
        quiz: {
          question: "Why are hot springs often found along faults?",
          choices: [
            "Grinding rock along faults makes enough heat to boil water",
            "Fractured fault zones give heated, buoyant water a fast path to the surface",
            "Faults are the only places where magma rises",
          ],
          correctIndex: 1,
          explanation:
            "Water rising slowly through solid rock would lose its heat. Permeable fault zones let it rise quickly enough to reach the surface still hot.",
        },
        previewQuestion: "How deep must rain sink to come back up nearly boiling, and what can live in it when it does?",
        openQuestions: [
          "Where exactly does the Boiling River's water fall as rain, how deep does it circulate, and how long does it stay underground?",
          "Which faults and fractures carry the hottest water, and is local heat flow higher than the regional average?",
          "What microbial communities live along the river's steep temperature gradient, and how do they compare with those in volcanic hot springs?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Có thật trên đời có một dòng sông sôi?",
        dek: "Sâu trong rừng mưa Amazon ở Peru có một dòng sông nóng tới mức hơi nước bốc lên nghi ngút cả ngày.",
        body: "Sâu trong rừng mưa Amazon ở Peru có một dòng sông bốc hơi nghi ngút như một nồi canh khổng lồ. Người dân nơi đây gọi nó là Shanay-timpishka, thường được dịch là \"được đun sôi bằng sức nóng mặt trời\". Ở nhiều đoạn, nước nóng hơn nước tắm rất nhiều, đủ để pha trà, có chỗ còn gần sôi. Chú ếch nào lỡ rơi xuống đoạn nóng nhất thì không thể sống sót mà bò lên.\n\nHồi còn bé ở Peru, nhà khoa học Andrés Ruzo được ông kể cho nghe một truyền thuyết xưa về một dòng sông sôi. Về sau, khi anh đi hỏi, hầu hết người lớn đều bảo chuyện đó không thể có thật. Lớn lên, Ruzo trở thành nhà khoa học nghiên cứu sức nóng trong lòng Trái Đất, và năm 2011 anh lên đường đi tìm. Dòng sông có thật! Nó nóng suốt một quãng dài khoảng 6 kilômét.\n\nCon có thể đoán là núi lửa đun nóng dòng sông, nhưng ngọn núi lửa đang hoạt động gần nhất cách đó tới khoảng 700 kilômét. Thật ra, nước mưa đã thấm sâu xuống lòng đất qua những khe nứt trong đá. Ở dưới sâu, đá rất nóng, nên nước nóng lên. Rồi nước nóng trồi ngược lên qua những khe nứt khác và đổ vào sông. Với người Asháninka sống quanh đó, dòng sông là một nơi linh thiêng, nên ai đến thăm cũng phải cư xử thật tôn trọng.",
        keyTakeaways: [
          "Sông Sôi trong rừng mưa Amazon ở Peru nóng tới mức bốc hơi suốt cả ngày.",
          "Dòng sông không được núi lửa đun nóng. Nước mưa thấm sâu xuống lòng đất, nóng lên rồi trồi trở lại.",
          "Dòng sông là nơi linh thiêng của người Asháninka sống trong vùng.",
        ],
        didYouKnow:
          "Việt Nam cũng có suối nước nóng. Ở Bình Châu, gần bờ biển phía nam, chỗ nước nóng nhất nóng tới mức du khách dùng để luộc trứng.",
        quiz: {
          question: "Điều gì làm Sông Sôi nóng lên?",
          choices: [
            "Một ngọn núi lửa ngay cạnh sông",
            "Sức nóng từ sâu trong lòng Trái Đất",
            "Một đống lửa dưới đáy sông",
          ],
          correctIndex: 1,
          explanation:
            "Nước mưa thấm sâu xuống lòng đất, nơi đá rất nóng. Nước nóng lên ở dưới đó rồi trồi ngược lên dòng sông.",
        },
        previewQuestion: "Đoán xem: một dòng sông có thể nóng dù quanh đó chẳng có núi lửa nào không?",
        tryAtHome: {
          title: "Xem nước ấm bay lên",
          materials: [
            "Một bình hoặc âu thủy tinh trong, loại to",
            "Nước lạnh từ vòi",
            "Một cái chai nhỏ",
            "Một sợi dây",
            "Phẩm màu đỏ",
            "Bố mẹ giúp rót nước ấm từ vòi",
          ],
          steps: [
            "Rót nước lạnh từ vòi vào đầy bình to. Buộc chặt sợi dây quanh cổ chai nhỏ.",
            "Nhờ bố mẹ rót nước ấm từ vòi vào chai nhỏ, tuyệt đối không dùng nước nóng hay nước sôi, rồi nhỏ thêm hai giọt phẩm màu đỏ.",
            "Cầm dây, từ từ thả chai nhỏ xuống đáy bình to. Con xem này, nước đỏ bay lên như làn khói! Nước ấm nhẹ hơn nước lạnh nên nó nổi lên. Dưới Sông Sôi, nước được đun nóng cũng trồi lên qua các khe đá y như vậy.",
          ],
        },
      },
      explorer: {
        title: "Không cần núi lửa: nước mưa hóa thành dòng sông sôi ra sao",
        dek: "Sông Sôi được đun nóng bằng hơi ấm âm ỉ của lòng Trái Đất, do chính dòng nước từng rơi xuống thành mưa mang lên.",
        body: "Shanay-timpishka, thường được gọi là Sông Sôi, uốn lượn qua rừng mưa ở vùng Amazon của Peru. Suốt một quãng dài hơn 6 kilômét, nước sông nóng bỏng. Nhiều đoạn dài có nhiệt độ quanh 86 °C, còn những chỗ nóng nhất từng được đo gần 99 °C, tức là sát điểm sôi. Những con vật nhỏ như ếch lỡ rơi xuống các đoạn ấy sẽ bị luộc chín chỉ trong chốc lát. Hơi nước lãng đãng giữa những tán cây, nhất là vào buổi sáng sớm mát mẻ.\n\nNhà khoa học địa chất Andrés Ruzo lớn lên cùng một truyền thuyết do ông kể: những người chinh phục Tây Ban Nha tiến vào Amazon tìm vàng, rồi trở về với chuyện về một dòng sông sôi. Về sau, phần lớn chuyên gia anh hỏi đều không tin có dòng sông như thế. Năm 2011, khi đang nghiên cứu nguồn nhiệt dưới lòng đất Peru cho luận án tiến sĩ, Ruzo tìm tới nơi và thấy dòng sông có thật. Anh nghiên cứu nó trong nhiều năm và kể lại trong cuốn sách The Boiling River (Dòng sông sôi) xuất bản năm 2016.\n\nCó phải núi lửa là thủ phạm? Không. Ngọn núi lửa đang hoạt động gần nhất cách đó khoảng 700 kilômét. Sức nóng đến từ chính Trái Đất. Dưới lòng đất, càng xuống sâu đá càng nóng, thường thêm khoảng 25 đến 30 °C cho mỗi kilômét. Nước mưa ngấm vào đất, len xuống qua các khe nứt và đứt gãy, có lẽ sâu tới vài kilômét. Ở dưới đó, đá nóng làm nước nóng lên. Nước nóng nhẹ hơn nước lạnh, nên nó trồi ngược lên qua các khe nứt rồi tuôn ra từ những mạch suối dọc dòng sông. Các nhà khoa học gọi kiểu hệ thống ống dẫn ngầm này là hệ thủy nhiệt.\n\nDòng sông còn là nơi linh thiêng của người Asháninka trong vùng. Bên bờ sông có Mayantuyacu, một trung tâm chữa bệnh, nơi các thầy lang truyền thống chữa trị bằng cây thuốc của rừng. Theo tín ngưỡng địa phương, dòng sông gắn với Yacumama, \"mẹ của các dòng nước\", một linh xà khổng lồ.",
        keyTakeaways: [
          "Sông Sôi nóng suốt một quãng dài hơn 6 km, nhiều đoạn dài quanh 86 °C.",
          "Càng xuống sâu, đá nóng thêm khoảng 25 đến 30 °C mỗi kilômét, đun nóng nước thấm xuống qua khe nứt.",
          "Nước nóng trồi lên theo các đứt gãy trong một hệ thủy nhiệt, không cần tới núi lửa.",
        ],
        didYouKnow:
          "Nhiều suối nước nóng chẳng có núi lửa nào ở gần. Những dòng suối nổi tiếng ở thành phố Hot Springs, bang Arkansas, Mỹ, được nuôi bằng nước mưa rơi từ hàng nghìn năm trước và được đun nóng sâu dưới lòng đất.",
        quiz: {
          question: "Cứ xuống sâu thêm một kilômét, đá thường nóng thêm khoảng bao nhiêu?",
          choices: ["Khoảng 1 °C", "Khoảng 500 °C", "Khoảng 25 đến 30 °C"],
          correctIndex: 2,
          explanation:
            "Ở phần lớn các nơi, gradient địa nhiệt vào khoảng 25 đến 30 °C mỗi kilômét, nên nước đi xuống sâu vài kilômét có thể trở nên rất nóng.",
        },
        previewQuestion: "Làm sao một dòng sông lại gần sôi khi ngọn núi lửa đang hoạt động gần nhất cách tới khoảng 700 kilômét?",
        tryAtHome: {
          title: "Làm mô hình suối nước nóng",
          materials: [
            "Một hộp hoặc bình trong, loại to",
            "Nước lạnh từ vòi",
            "Một chai nhỏ cổ hẹp",
            "Dây buộc",
            "Phẩm màu đỏ và xanh lam",
            "Khay làm đá và ngăn đá tủ lạnh",
            "Một người lớn lo phần nước ấm",
          ],
          steps: [
            "Hôm trước, pha phẩm màu xanh lam vào nước rồi đổ vào khay làm đá để đông lại.",
            "Đổ nước lạnh từ vòi vào bình to và để yên cho nước lặng. Buộc dây quanh cổ chai nhỏ.",
            "Nhờ người lớn rót nước ấm từ vòi vào chai nhỏ, không dùng nước nóng hay nước sôi, rồi nhỏ vài giọt phẩm màu đỏ.",
            "Thả chai nhẹ nhàng xuống đáy bình bằng sợi dây, rồi thả một viên đá xanh lên mặt nước. Quan sát nước đỏ bay lên, còn nước đá tan màu xanh chìm xuống.",
            "Vẽ lại những gì con thấy. Nước lạnh chìm xuống, nước ấm trồi lên chính là vòng tuần hoàn vận hành một hệ thủy nhiệt: nước mưa thấm xuống sâu, nóng lên rồi theo đứt gãy quay trở lại mặt đất.",
          ],
        },
      },
      adult: {
        title: "Shanay-timpishka: dòng sông giữa rừng Amazon nóng đủ để luộc chín",
        dek: "Một dòng sông ở vùng Amazon của Peru nóng gần sôi suốt nhiều kilômét, dù quanh đó chẳng có núi lửa nào. Sức nóng của nó đến từ nước mưa đã đi sâu vào lòng Trái Đất.",
        body: "Giữa rừng mưa miền trung Peru có một dòng sông nóng đến bỏng da. Tên bản địa của nó, Shanay-timpishka, thường được dịch là \"được đun sôi bằng sức nóng mặt trời\". Suốt một quãng dài hơn 6 kilômét, nước sông nóng hổi: nhiều đoạn dài quanh 86 °C, và có những chỗ nóng nhất được ghi nhận gần 99 °C. Ếch nhái hay thú nhỏ lỡ rơi xuống có thể chết và chín chỉ trong chốc lát. Với người Asháninka trong vùng, đây là dòng sông linh thiêng. Bên bờ sông có Mayantuyacu, một trung tâm chữa bệnh nơi các thầy lang dùng cây thuốc của rừng. Theo tín ngưỡng địa phương, dòng sông gắn với Yacumama, \"mẹ của các dòng nước\", một linh xà khổng lồ.\n\nDòng sông được thế giới biết đến phần lớn nhờ Andrés Ruzo, một nhà khoa học địa chất người Peru. Thuở nhỏ, anh được ông kể chuyện những người chinh phục Tây Ban Nha tiến sâu vào Amazon tìm vàng, rồi trở về với bao câu chuyện rùng rợn, trong đó có một dòng sông sôi. Nhiều năm sau, khi nghiên cứu nguồn nhiệt dưới lòng đất Peru cho luận án tiến sĩ, anh hỏi han khắp nơi và hầu như ai cũng bảo một dòng sông như thế không thể tồn tại. Năm 2011, khi đặt chân tới nơi, anh thấy nó hoàn toàn có thật. Sau đó anh đo nhiệt độ, lấy mẫu nước, kể lại hành trình trong một bài nói TED được xem rộng rãi và trong cuốn sách The Boiling River (Dòng sông sôi) năm 2016, rồi lập một dự án để góp sức bảo vệ dòng sông.\n\nNghi phạm hiển nhiên nhất, núi lửa, đã bị loại: ngọn núi lửa đang hoạt động gần nhất cách đó khoảng 700 kilômét. Thay vào đó, dòng sông là phần lộ ra của một hệ thủy nhiệt. Lòng Trái Đất vốn nóng, và ở phần lớn các nơi, đá nóng thêm khoảng 25 đến 30 °C cho mỗi kilômét chiều sâu. Mưa rơi xuống vùng này ngấm vào đất rồi len xuống qua các khe nứt và đới đứt gãy. Ở độ sâu vài kilômét, đá đủ nóng để đưa nước tới gần điểm sôi hoặc hơn nữa, trong khi áp suất dưới sâu giữ cho nước vẫn ở thể lỏng. Nước nóng nhẹ hơn nước lạnh, nên nó trồi ngược lên theo các đứt gãy và khe nứt, vốn hoạt động như những đường ống, rồi tuôn ra thành các mạch suối dưới lòng sông và ven bờ. Các phép đo hóa học và đồng vị của nước cho thấy nguồn gốc của nó là nước mưa chứ không phải magma.\n\nNhiều suối nước nóng trên thế giới cũng vận hành như vậy. Yellowstone hay Iceland có sức nóng nhờ magma nằm gần mặt đất, nhưng không ít suối nước nóng chẳng có núi lửa nào ở gần. Những dòng suối ở thành phố Hot Springs, bang Arkansas, Mỹ, chảy ra ở khoảng 62 °C, từ nước mưa đã rơi xuống hàng nghìn năm trước. Việt Nam cũng có nhiều suối nước nóng. Ở Bình Châu gần bờ biển phía nam, trước thuộc tỉnh Bà Rịa – Vũng Tàu và từ đợt sáp nhập năm 2025 thuộc TP. Hồ Chí Minh, chỗ nóng nhất lên tới khoảng 80 °C và du khách vẫn luộc trứng ngay trong nước suối. Kim Bôi, trước thuộc Hòa Bình và nay thuộc tỉnh Phú Thọ, có những mạch nước khoáng ấm dịu hơn. Điều làm Shanay-timpishka khác biệt là quy mô: lượng nước nóng đủ để đun nóng cả một dòng sông khá lớn suốt nhiều kilômét.\n\nVùng đất quanh dòng sông đang chịu sức ép. Rừng trong khu vực bị chặt để lấy gỗ, làm nương rẫy và đồng cỏ chăn bò. Ruzo, các thầy lang và cộng đồng địa phương đã vận động để bảo vệ cánh rừng quanh dòng sông. Việc phá rừng có ảnh hưởng tới chính dòng nước nóng hay không thì chưa rõ, vì hệ thống này được nuôi từ rất sâu bên dưới, nhưng cánh rừng, muông thú và ý nghĩa văn hóa của dòng sông rõ ràng đang bị đe dọa.",
        keyTakeaways: [
          "Shanay-timpishka nóng suốt một quãng dài hơn 6 km, nhiều đoạn dài quanh 86 °C và có chỗ gần sôi.",
          "Sức nóng đến từ nước mưa đi sâu hàng kilômét rồi trồi lên theo các đứt gãy, không phải từ núi lửa.",
          "Dòng sông linh thiêng với người Asháninka, còn cánh rừng quanh nó đang bị phá dần.",
        ],
        didYouKnow:
          "Suối nước nóng đầy ắp sự sống. Năm 1966, Thomas Brock tìm thấy vi khuẩn Thermus aquaticus trong một dòng suối nóng ở Yellowstone, và một enzyme lấy từ loài này về sau đã giúp kỹ thuật nhân bản ADN PCR trở nên khả thi.",
        quiz: {
          question: "Vì sao Shanay-timpishka nóng đến vậy?",
          choices: [
            "Nước mưa thấm sâu hàng kilômét, được đá nóng đun lên rồi trồi lên theo các đứt gãy",
            "Magma nằm ngay dưới lòng sông",
            "Nắng gắt hun nóng làn nước nông",
          ],
          correctIndex: 0,
          explanation:
            "Ngọn núi lửa đang hoạt động gần nhất cách khoảng 700 km. Dòng sông được nuôi bởi một hệ thủy nhiệt chạy bằng hơi nóng bình thường của lòng Trái Đất.",
        },
        previewQuestion: "Thứ gì có thể đun một dòng sông tới gần điểm sôi khi trong vòng hàng trăm kilômét chẳng có núi lửa nào?",
      },
      deep_dive: {
        title: "Shanay-timpishka, một hệ thủy nhiệt không núi lửa: độ sâu, đứt gãy, đồng vị và sự sống ưa nhiệt",
        dek: "Vài phép tính về dòng nhiệt, địa chất cấu trúc và hóa học của nước giải thích vì sao hơi nóng bình thường của vỏ Trái Đất có thể đưa cả một dòng sông tới gần điểm sôi.",
        body: "Trái Đất không ngừng tỏa nhiệt từ bên trong, vừa do sự phân rã của các nguyên tố phóng xạ như urani, thori và kali, vừa do phần nhiệt còn sót lại từ thuở hành tinh hình thành. Trong vỏ lục địa ổn định, nhiệt độ thường tăng khoảng 25 đến 30 °C cho mỗi kilômét chiều sâu, dù gradient tại từng nơi còn tùy vào dòng nhiệt và khả năng dẫn nhiệt của đá. Nước nào lưu thông đủ sâu cũng sẽ ấm dần lên theo nhiệt độ của đá xung quanh. Đó là động cơ của một hệ thủy nhiệt không núi lửa, và cũng là cách giải thích được ủng hộ nhiều nhất cho Shanay-timpishka ở vùng Amazon của Peru, nơi ngọn núi lửa đang hoạt động gần nhất cách khoảng 700 kilômét.\n\nMột phép tính sơ bộ cho thấy điều kiện cần có. Nhiệt độ bề mặt ở vùng đất thấp Amazon vào khoảng 25 °C. Muốn đưa nước tới gần 100 °C thì phải thêm chừng 75 °C, mà với gradient 25 đến 30 °C mỗi kilômét, nước phải lưu thông xuống sâu khoảng 2,5 đến 3 kilômét. Trên đường đi lên, nước mất nhiệt vào lớp đá nguội hơn và hòa với nước ngầm nông, nên thực tế nước có lẽ còn đi sâu hơn, hoặc dòng nhiệt tại chỗ cao hơn mức trung bình, hoặc cả hai. Hệ thống còn cần một lối thoát lên thật nhanh. Nước nhích dần lên qua lớp đá đặc bình thường sẽ nguội gần bằng đá xung quanh. Vì thế suối nóng thường nằm ở nơi các đứt gãy và đới nứt nẻ tạo thành những đường dẫn thấm nước tốt, cho phép nước nóng và nhẹ trồi lên nhanh chóng. Andrés Ruzo, người nghiên cứu địa nhiệt Peru cho luận án tiến sĩ và gắn bó với dòng sông từ năm 2011, xem đây là một hệ do đứt gãy chi phối: nước thấm xuống qua đá nứt nẻ, được đun nóng dưới sâu, rồi trồi lên theo các đứt gãy để tuôn ra thành những mạch suối dưới lòng sông và ven bờ. Những cấu trúc nào dẫn dòng nước nóng nhất, và chúng nối với nhau ra sao, vẫn đang được làm rõ.\n\nNước đến từ đâu? Đồng vị bền giúp trả lời. Mưa và tuyết mang tỷ lệ oxy-18 so với oxy-16, và đơteri so với hydro thường, nằm dọc một đường xu hướng có thể dự đoán, gọi là đường nước khí tượng toàn cầu, được Harmon Craig mô tả năm 1961. Nước đã trao đổi oxy với đá nóng trong thời gian dài, hoặc nước có nguồn gốc magma, thường lệch khỏi đường này. Các phân tích nước sông do Ruzo và cộng sự công bố được mô tả là phù hợp với nước khí tượng, nghĩa là nước vốn từ mưa, và không chỉ về một nguồn magma. Đồng vị còn gợi ý nơi mưa đã rơi, vì mưa ở những nơi cao và lạnh hơn thường nhẹ hơn về mặt đồng vị. Nước đã đi bao xa, từ những ngọn đồi gần đó hay từ vùng cao hơn về phía dãy Andes, và nằm dưới lòng đất bao lâu, vẫn chưa được xác định chắc chắn.\n\nHệ ống dẫn tương tự nuôi các suối nước nóng khắp thế giới, chỉ khác nguồn nhiệt. Iceland, Yellowstone và vùng núi lửa Taupō ở New Zealand được magma nằm nông đun nóng. Ngược lại, những dòng suối ở Hot Springs, bang Arkansas, Mỹ, chảy ra ở khoảng 62 °C từ nước mưa rơi xuống hàng nghìn năm trước, đã lưu thông sâu qua lớp đá uốn nếp, nứt nẻ mà không cần núi lửa. Việt Nam có hàng trăm nguồn nước nóng và nước khoáng, như Bình Châu gần bờ biển phía nam, nơi chỗ nóng nhất lên tới khoảng 80 °C, hay suối khoáng ấm Kim Bôi ở vùng đồi núi phía bắc. Nhiều nguồn trong số đó được cho là gắn với nước lưu thông sâu dọc các đới đứt gãy hơn là với núi lửa đang hoạt động. Điều khiến Shanay-timpishka khác biệt là lưu lượng nước nóng, đủ để đun nóng cả một dòng sông khá lớn suốt nhiều kilômét.\n\nNước nóng không hề vô trùng. Sinh vật ưa nhiệt phát triển tốt nhất trên khoảng 45 °C, còn sinh vật siêu ưa nhiệt, phần lớn là vi khuẩn cổ, sống khỏe trên 80 °C. Năm 1966, Thomas Brock và Hudson Freeze phân lập được vi khuẩn Thermus aquaticus từ một dòng suối nóng ở Yellowstone. Một enzyme ADN polymerase chịu nhiệt lấy từ loài này, Taq, về sau giúp phản ứng chuỗi polymerase (PCR) trở nên khả thi. Dọc theo dòng chảy của suối nóng, quần xã vi sinh vật thay đổi thành từng dải khá dễ đoán theo nhiệt độ. Thảm vi sinh vật quang hợp nhìn chung chỉ sống được ở nước dưới khoảng 70 đến 75 °C, còn nước nóng hơn là địa bàn của vi khuẩn và vi khuẩn cổ sống bằng năng lượng hóa học. Nhiệt độ sinh trưởng cao nhất từng ghi nhận là khoảng 122 °C, thuộc về vi khuẩn cổ Methanopyrus kandleri chủng 116, được nuôi dưới áp suất cao. Vi sinh vật của Sông Sôi được nghiên cứu ít hơn nhiều so với những suối nóng núi lửa nổi tiếng, nên dải nhiệt độ dài và dốc của nó là một phòng thí nghiệm tự nhiên đầy hứa hẹn.\n\nTrên mặt đất, hệ thống này đang chịu sức ép. Cánh rừng quanh dòng sông đã bị chia cắt bởi khai thác gỗ, nương rẫy và trang trại chăn bò. Dòng nước địa nhiệt dưới sâu có lẽ không thay đổi nhanh theo cách con người dùng đất, nhưng phá rừng có thể làm thay đổi dòng chảy mặt, xói mòn và nhiệt độ của các con suối đổ vào sông, đồng thời bào mòn cảnh quan văn hóa vốn làm nên ý nghĩa của dòng sông với cộng đồng Asháninka. Dự án Boiling River của Ruzo kêu gọi bảo vệ dòng sông như một di sản vừa tự nhiên vừa văn hóa, và ghi chép lại cách nó vận hành trước khi mọi thứ đổi thay.",
        keyTakeaways: [
          "Với gradient thông thường 25 đến 30 °C mỗi km, nước phải lưu thông sâu khoảng 2,5 đến 3 km hoặc hơn mới tới gần điểm sôi, và cần những lối thoát nhanh theo đứt gãy để trồi lên.",
          "Dữ liệu đồng vị bền được cho là phù hợp với nước khí tượng, chỉ về nguồn gốc nước mưa chứ không phải magma.",
          "Nước nóng là nơi sống của sinh vật ưa nhiệt, còn sự sống vi sinh của dòng sông và cánh rừng quanh nó vẫn ít được nghiên cứu và đang chịu sức ép.",
        ],
        didYouKnow:
          "Nhiệt độ cao nhất mà một sinh vật từng được biết là vẫn sinh trưởng được vào khoảng 122 °C, do một loài vi khuẩn cổ đạt được trong môi trường nuôi cấy áp suất cao ở phòng thí nghiệm.",
        quiz: {
          question: "Vì sao suối nước nóng thường nằm dọc các đứt gãy?",
          choices: [
            "Đá cọ xát dọc đứt gãy sinh đủ nhiệt để đun sôi nước",
            "Đới đứt gãy nứt nẻ cho nước nóng, nhẹ một lối đi nhanh lên mặt đất",
            "Đứt gãy là nơi duy nhất magma trồi lên",
          ],
          correctIndex: 1,
          explanation:
            "Nước nhích chậm qua lớp đá đặc sẽ mất hết nhiệt. Đới đứt gãy thấm nước tốt cho phép nước trồi lên đủ nhanh để vẫn còn nóng khi tới mặt đất.",
        },
        previewQuestion: "Nước mưa phải thấm sâu đến đâu để trồi lên gần sôi, và thứ gì có thể sống trong làn nước ấy?",
        openQuestions: [
          "Nước của Sông Sôi rơi xuống thành mưa ở đâu, lưu thông sâu tới mức nào, và nằm dưới lòng đất bao lâu?",
          "Những đứt gãy và khe nứt nào dẫn dòng nước nóng nhất, và dòng nhiệt tại chỗ có cao hơn mức trung bình của khu vực không?",
          "Những quần xã vi sinh vật nào sống dọc dải nhiệt độ dốc của dòng sông, và chúng khác gì so với vi sinh vật ở các suối nóng núi lửa?",
        ],
      },
    },
  },
});
