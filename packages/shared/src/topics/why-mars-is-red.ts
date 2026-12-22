import { defineTopic, svg } from "../define.ts";

export const whyMarsIsRed = defineTopic({
  slug: "why-mars-is-red",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 96 C70 86 150 100 230 90 C270 85 300 92 320 90 L320 140 L0 140 Z" fill="#F4A261" opacity="0.5"/>
     <circle cx="226" cy="124" r="36" fill="#8FCBEF" opacity="0.4"/>
     <circle cx="226" cy="124" r="20" fill="#8FCBEF" opacity="0.9"/>
     <circle cx="226" cy="124" r="9" fill="#F4F1EA"/>
     <ellipse cx="68" cy="38" rx="7" ry="5" fill="#8C7A66"/>
     <circle cx="112" cy="26" r="2.5" fill="#8C7A66"/>
     <path d="M0 132 L40 118 L78 126 L120 110 L160 122 L198 116 L238 130 L280 112 L320 124 L320 200 L0 200 Z" fill="#C45C4A"/>
     <path d="M0 150 C60 136 120 140 170 148 C220 156 270 140 320 146 L320 200 L0 200 Z" fill="#E07A5F"/>
     <path d="M30 100 C34 96 66 96 70 100 C64 120 56 136 52 146 L48 146 C44 136 36 120 30 100 Z" fill="#F4A261" opacity="0.55"/>
     <path d="M34 106 Q50 112 66 104" stroke="#F4E1C1" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M41 124 Q51 129 60 122" stroke="#F4E1C1" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M0 172 C80 160 160 168 220 174 C260 178 296 170 320 168 L320 200 L0 200 Z" fill="#9B2226"/>
     <path d="M136 153 C160 155 182 159 212 168" stroke="#6B4F3A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M132 158 C156 161 178 166 204 176" stroke="#6B4F3A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <rect x="96" y="132" width="40" height="13" rx="3" fill="#F4F1EA"/>
     <rect x="90" y="127" width="52" height="6" rx="2" fill="#355070"/>
     <line x1="132" y1="127" x2="132" y2="108" stroke="#2B2D42" stroke-width="3"/>
     <rect x="126" y="102" width="13" height="8" rx="2" fill="#F4F1EA"/>
     <circle cx="100" cy="149" r="6" fill="#2B2D42"/>
     <circle cx="116" cy="149" r="6" fill="#2B2D42"/>
     <circle cx="132" cy="149" r="6" fill="#2B2D42"/>
     <path d="M226 184 L238 160 L262 154 L280 166 L284 184 Z" fill="#2B2D42"/>
     <path d="M238 160 L262 154 L280 166 L270 164 L252 160 Z" fill="#C45C4A"/>
     <path d="M30 188 L40 172 L58 170 L66 188 Z" fill="#2B2D42"/>
     <path d="M40 172 L58 170 L62 178 L50 175 Z" fill="#C45C4A"/>
     <circle cx="170" cy="96" r="1.8" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="290" cy="88" r="1.5" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="20" cy="96" r="1.5" fill="#F4E1C1" opacity="0.8"/>`,
    "#E9C46A",
  ),
  relatedSlugs: ["why-the-sky-is-blue", "blood-falls-antarctica", "how-do-rockets-launch"],
  vocabulary: [
    {
      id: "iron-oxide",
      term: { en: "iron oxide", vi: "oxit sắt" },
      explanation: {
        en: "A compound of iron and oxygen. Rust is a familiar example, and many iron oxides are red, orange, or brown.",
        vi: "Hợp chất của sắt và oxy. Gỉ sắt là ví dụ quen thuộc, và nhiều loại oxit sắt có màu đỏ, cam hoặc nâu.",
      },
    },
    {
      id: "basalt",
      term: { en: "basalt", vi: "đá bazan" },
      explanation: {
        en: "A dark volcanic rock that forms when lava cools. Much of the Martian crust is made of it.",
        vi: "Loại đá núi lửa sẫm màu, hình thành khi dung nham nguội đi. Phần lớn vỏ sao Hỏa được tạo nên từ loại đá này.",
      },
    },
    {
      id: "dust-storm",
      term: { en: "dust storm", vi: "bão bụi" },
      explanation: {
        en: "Strong winds that lift dust high into the air. On Mars, a few grow large enough to cover the whole planet.",
        vi: "Gió mạnh cuốn bụi bay lên cao. Trên sao Hỏa, có những trận lớn đến mức phủ kín cả hành tinh.",
      },
    },
    {
      id: "hematite",
      term: { en: "hematite", vi: "hematit" },
      explanation: {
        en: "A common iron oxide with no water in it. As a fine powder it is red. As large crystals it looks dark gray.",
        vi: "Một loại oxit sắt phổ biến, không chứa nước. Ở dạng bột mịn nó có màu đỏ, còn khi thành tinh thể lớn thì lại xám sẫm.",
      },
    },
    {
      id: "ferrihydrite",
      term: { en: "ferrihydrite", vi: "ferrihydrit" },
      explanation: {
        en: "A rust-like iron mineral that holds water in its structure. On Earth it forms quickly where iron meets cool water.",
        vi: "Một khoáng chất sắt giống gỉ, có chứa nước trong cấu trúc. Trên Trái Đất, nó hình thành nhanh ở nơi sắt gặp nước mát.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Mars is red because it is a hot, fiery planet.",
      reality:
        "Mars is a cold desert, with an average temperature far below freezing. Its colour comes from rust-like iron minerals in a coat of fine dust. Rovers that drill a few centimetres down usually find gray rock.",
    },
    vi: {
      myth: "Sao Hỏa màu đỏ vì nó nóng rực như lửa.",
      reality:
        "Sao Hỏa là một sa mạc lạnh giá, nhiệt độ trung bình thấp hơn điểm đóng băng rất nhiều. Màu đỏ đến từ các khoáng chất sắt giống gỉ trong lớp bụi mịn phủ bên ngoài. Xe tự hành khoan xuống vài xăng-ti-mét thường gặp đá màu xám.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what gives Mars its red colour?",
      choices: [
        "Hot lava glowing on the surface",
        "Red plants covering the ground",
        "Rust-like iron minerals in fine dust",
      ],
      correctIndex: 2,
      explanation:
        "Mars is coated in fine dust that contains oxidised iron, a close cousin of the rust on an old nail.",
    },
    vi: {
      question: "Đoán trước: điều gì làm sao Hỏa có màu đỏ?",
      choices: [
        "Dung nham nóng rực phủ khắp bề mặt",
        "Cây cối màu đỏ mọc khắp nơi",
        "Khoáng chất sắt giống gỉ trong lớp bụi mịn",
      ],
      correctIndex: 2,
      explanation:
        "Sao Hỏa được phủ một lớp bụi mịn chứa sắt đã bị oxy hóa, họ hàng gần của lớp gỉ trên chiếc đinh cũ.",
    },
  },
  coReadPrompts: {
    en: [
      "Have you seen something rusty, like an old nail or gate? How is it like Mars?",
      "If you stood on Mars at sunset, what colours would you see in the sky?",
      "Why might scientists want to bring a scoop of Martian dust back to Earth?",
    ],
    vi: [
      "Con đã thấy thứ gì bị gỉ chưa, như chiếc đinh cũ hay cánh cổng sắt? Nó giống sao Hỏa ở điểm nào?",
      "Nếu đứng trên sao Hỏa lúc hoàng hôn, mình sẽ thấy bầu trời có những màu gì?",
      "Vì sao các nhà khoa học lại muốn mang một nắm bụi sao Hỏa về Trái Đất?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is Mars red?",
        dek: "Mars is covered in fine, rusty dust, the same colour you see on an old iron nail.",
        body: "On a clear night you might spot Mars as a small orange-red dot. In Vietnamese its name, sao Hỏa, means the fire star. But Mars is really a cold, dry desert. Its rocks have lots of iron in them, and some of that iron has rusted. Rust is what turns an old nail or gate red-brown.\n\nThe rusty part is mostly dust. Mars dust is finer than flour, and it covers almost everything like a blanket. Strong winds lift it high into the air. Sometimes a dust storm grows so big that it wraps around the whole planet!\n\nUnder the dust, many rocks are dark gray. When a rover drilled into a Martian rock, the powder that came out was gray, not red. So Mars is red on the outside, like a cake with a thin layer of red icing. The floating dust even changes the sky. On Mars, the daytime sky is a soft yellowy brown.",
        keyTakeaways: [
          "Mars dust has rusty iron in it, which makes it look red.",
          "Winds lift the dust, and some dust storms cover the whole planet.",
          "Under the red dust, many Martian rocks are dark gray.",
        ],
        didYouKnow:
          "Sometimes a lucky gust of wind blows the dust off a rover's solar panels and gives it a burst of extra power. Scientists call these cleaning events.",
        quiz: {
          question: "What makes the dust on Mars look red?",
          choices: [
            "Red paint left by robots",
            "Iron in the dust that has rusted",
            "Fire burning under the ground",
          ],
          correctIndex: 1,
          explanation:
            "The iron in Mars dust has joined with oxygen, a lot like the rust on an old nail.",
        },
        previewQuestion:
          "Guess: if you brushed away the red dust on Mars, what colour would the rock underneath be?",
        tryAtHome: {
          title: "Make a Mars tray",
          materials: [
            "A dark tray or plate",
            "A spoonful of ground cinnamon",
            "A small sieve or tea strainer",
            "A toy car",
          ],
          steps: [
            "Put the tray on some old newspaper. With a grown-up, shake a very thin layer of cinnamon through the sieve until the whole tray looks red-brown.",
            "Roll the toy car across the tray. Look at the tracks. What colour peeks through?",
            "The wheels push the thin dust aside and show the dark tray underneath. Rover tracks on Mars do the same thing.",
            "Do not blow on the cinnamon or sniff it, because it stings eyes and noses.",
          ],
        },
      },
      explorer: {
        title: "Rusty dust and a butterscotch sky",
        dek: "A thin coat of iron-rich dust, carried by Martian winds, colours both the ground and the sky.",
        body: "Mars is built mostly from basalt, a dark gray volcanic rock rich in iron. Over billions of years, some of that iron reacted and became iron oxides, the same family of chemicals as rust. Meteorite impacts, wind, and big swings between day and night temperatures broke the rusty material into dust finer than flour. That dust now covers much of the planet, but in many places it is only a thin layer. Rovers that scrape or drill a few centimetres down often find darker rock.\n\nWind carries the dust everywhere. Small whirlwinds called dust devils spin across the plains, and every few Mars years a storm can grow until dust hides almost the whole planet. In 2018, one of these storms blocked so much sunlight that the solar-powered rover Opportunity ran out of energy and never woke up again.\n\nBecause the thin Martian air always holds some dust, the daytime sky looks butterscotch, a pale yellow-brown. The dust soaks up blue light and scatters reddish light around. At sunset something surprising happens: the glow around the Sun turns blue. The dust grains are just the right size to send blue light forward, close to the direction the sunlight is already travelling. So when you look toward the setting Sun, you see a blue halo. Earth's sky works differently, because there tiny gas molecules do most of the scattering.",
        keyTakeaways: [
          "Mars's red colour comes from iron oxides in a thin layer of very fine dust.",
          "Under the dust, much of Mars is dark gray basalt.",
          "Dust in the air makes Martian days butterscotch and Martian sunsets blue.",
        ],
        didYouKnow:
          "The red basalt soil of Vietnam's Central Highlands gets its colour from iron too. Volcanic basalt weathered for ages in a warm, wet climate, and its iron turned into red iron oxides.",
        quiz: {
          question: "What colour is the glow around the setting Sun on Mars?",
          choices: ["Blue", "Bright green", "Deep red"],
          correctIndex: 0,
          explanation:
            "Fine dust sends blue light forward, near the Sun's direction, so Martian sunsets have a blue glow.",
        },
        previewQuestion: "If Mars is red, why would its sunsets look blue?",
        tryAtHome: {
          title: "Does rust need water?",
          materials: [
            "Two small pieces of plain steel wool (not stainless, no soap)",
            "Two clear plastic cups",
            "A few spoonfuls of salty water",
            "Rubber gloves",
            "An adult helper",
          ],
          steps: [
            "With an adult, put on gloves and place one piece of steel wool in each cup.",
            "Leave one piece dry. Pour a few spoonfuls of salty water over the other.",
            "Check both cups once a day for three days. Which piece turns orange-brown first?",
            "Water makes iron rust much faster. Some scientists think Mars's dust rusted while liquid water was around, but that idea is still being tested. Wash your hands when you finish.",
          ],
        },
      },
      adult: {
        title: "What turned Mars red, and when?",
        dek: "A thin coat of iron-oxide dust paints the planet. A 2025 study reopened the question of how that iron rusted.",
        body: "Mars looks red because much of its surface is coated in fine dust rich in oxidised iron. The planet's volcanic crust is iron-rich basalt, and over time some of that iron combined with oxygen to form iron oxides, the same broad family as rust. Impacts, wind, and large daily temperature swings broke the material down into grains a few thousandths of a millimetre across, and wind has mixed it so thoroughly that the dust looks much the same at every landing site. The coat is often thin. Rover wheel tracks, dust-devil trails, and drill holes expose darker, grayer ground, and the dark markings seen through telescopes are mostly places where less bright dust has settled.\n\nThe dust never fully settles. Mars's air is thin, under 1 percent of Earth's surface pressure, but winds and dust devils keep lifting fine particles. Regional storms are common, and every few Mars years one can spread until it veils the whole planet. Mariner 9 arrived in 1971 to find the surface almost completely hidden, and a 2018 storm ended the solar-powered Opportunity rover's mission. Airborne dust also sets the colour of the sky. It absorbs blue light and scatters warmer colours, so the daytime sky looks butterscotch. Near sunset the effect flips. Grains this size scatter blue light mostly forward, in a narrow cone around the Sun, so the setting Sun sits in a blue glow.\n\nFor decades the standard explanation held that the red pigment was largely hematite, an iron oxide with no water in its structure, present as extremely fine grains. Spacecraft measurements showed little sign of water in the dust's iron minerals, which supported a dry story. In that view, the iron rusted slowly through reactions with the thin atmosphere over billions of years, mostly after Mars had lost its rivers and lakes.\n\nIn 2025, Adomas Valantinas and colleagues argued in Nature Communications that the colour fits ferrihydrite better. Ferrihydrite is a poorly crystalline iron oxide that holds water in its structure, and on Earth it forms quickly where iron meets cool water. The team ground mixtures of iron minerals and basalt to dust-like fineness and compared them with measurements from orbiters and rovers. A ferrihydrite-basalt mix matched best. If they are right, much of Mars's rust formed while liquid water was still around, and it has survived because the planet then stayed cold and dry. Other researchers point out that more than one mixture can match the same light signature, and the dust probably holds several iron minerals. Soil samples measured in laboratories on Earth would test the idea, if they are ever brought back.",
        keyTakeaways: [
          "A thin, planet-wide coat of iron-oxide dust gives Mars its colour, with darker basalt often underneath.",
          "Airborne dust makes the daytime sky butterscotch and gives sunsets a blue glow.",
          "Whether the rust is mostly dry-formed hematite or water-formed ferrihydrite is still debated.",
        ],
        didYouKnow:
          "Seasonal darkening on Mars once led some observers to imagine spreading vegetation. Spacecraft later showed that wind was moving bright dust on and off darker ground.",
        quiz: {
          question: "What did the 2025 ferrihydrite study suggest about Mars's red dust?",
          choices: [
            "It is stained red by sunlight",
            "It formed only in the last few thousand years",
            "Its iron may have rusted while liquid water was around",
          ],
          correctIndex: 2,
          explanation:
            "Ferrihydrite forms readily in cool water, so a match to it hints that Mars rusted while water was present. The finding is still debated.",
        },
        previewQuestion: "Did Mars rust slowly in dry air, or quickly in water?",
      },
      deep_dive: {
        title: "Hematite or ferrihydrite: reading the rust on Mars",
        dek: "The colour of Martian dust is a record of how and when the planet's iron oxidised, and scientists disagree on how to read it.",
        body: "Mars's bright regions are blanketed by dust a few micrometres across, a fine, globally mixed product of the planet's basaltic crust. Its colour comes from ferric iron (Fe³⁺). Ferric iron oxides absorb strongly at ultraviolet and blue wavelengths and reflect far more red light, which produces the steep rise from blue to red that characterises spectra of Martian dust. Grain size matters as much as chemistry. Fine-grained hematite is red, while coarse crystalline hematite is dark gray, which is why the hematite spherules Opportunity found at Meridiani Planum, nicknamed blueberries, are not red at all. Beneath the dust lie basalts rich in ferrous (Fe²⁺) minerals such as pyroxene and olivine, and rover drill powder from those rocks is usually gray.\n\nDust is also a permanent part of the atmosphere, and it controls the sky's optics. The grains are comparable in size to the wavelength of visible light, so they scatter strongly in the forward direction rather than in the gentler pattern of the gas molecules that colour Earth's sky. Because the dust absorbs blue light, the daytime sky is butterscotch. The forward-scattering peak is narrower at blue wavelengths than at red ones, so scattered blue light stays concentrated near the Sun. When the Sun is low and its light crosses a long path of dusty air, that concentration shows as a blue glow, photographed by landers and rovers since Mars Pathfinder in 1997. Planet-encircling storms, which have struck every few Mars years at irregular intervals, can lift dust tens of kilometres high and dim the surface for weeks to months.\n\nThe long-standing interpretation identified the pigment mainly as nanophase or poorly crystalline ferric oxide, with hematite the leading candidate. Orbital spectra appeared to show little water bound in the dust's iron phases, which fit a model of slow, dry oxidation. Iron would have reacted with the thin atmosphere, perhaps helped by ultraviolet light and oxidants such as peroxides, over billions of years after the planet's lakes and rivers had vanished. In that reading, the colour of Mars records a long, late, mostly dry rusting.\n\nIn 2025, Adomas Valantinas and colleagues offered another reading in Nature Communications. They synthesised ferrihydrite, a poorly ordered, water-bearing ferric oxyhydroxide, mixed it with basalt, ground the mixtures to Martian dust sizes, and compared their spectra with data from several orbiters and rovers. A ferrihydrite-basalt mixture reproduced the dust's visible and near-infrared spectrum better than the other iron oxides they tested. Ferrihydrite forms quickly in cool water and, given warmth or lasting moisture, tends to convert into goethite or hematite. The authors argued that its survival records an episode of cold, wet conditions, followed by an environment cold and dry enough to preserve it. The claim is debated. Spectral fits are not unique, ferrihydrite's properties vary with how it forms, and the pigment may be a mixture of phases. The timing is also open, since ferrihydrite could form in brief, local wet episodes rather than only in an early, wetter era. Laboratory analysis of returned regolith, such as the samples Perseverance has sealed in tubes, would be the most direct test.",
        keyTakeaways: [
          "Ferric iron in micrometre-scale dust absorbs blue light, and grain size decides whether an iron oxide looks red or gray.",
          "Dust grains of this size scatter blue light forward, giving Mars butterscotch days and blue-glowing sunsets.",
          "A 2025 study argued the pigment fits water-bearing ferrihydrite rather than dry-formed hematite, and the claim remains debated.",
        ],
        didYouKnow:
          "Magnets carried by landers and rovers since the Viking missions of the 1970s have collected Martian dust, showing that it contains some strongly magnetic iron minerals.",
        quiz: {
          question: "Why would ferrihydrite in Martian dust matter for the planet's history?",
          choices: [
            "It proves Mars has flowing rivers today",
            "It forms readily in cool water, so it hints the iron rusted while water was present",
            "It only forms inside active volcanoes",
          ],
          correctIndex: 1,
          explanation:
            "Ferrihydrite forms quickly in cool water and tends to change into other minerals over long warm or wet spells, so its survival would point to wet conditions followed by lasting cold and dryness.",
        },
        previewQuestion: "Can the colour of dust tell us when Mars had water?",
        openQuestions: [
          "Is the red pigment in Martian dust mainly ferrihydrite, hematite, or a mixture, and how much does each contribute?",
          "When and where did the iron in Martian dust oxidise: in an early wet era, in brief later wet episodes, or slowly in dry air?",
          "What will laboratory measurements of returned Martian regolith reveal about the dust's minerals and water content?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao sao Hỏa có màu đỏ?",
        dek: "Sao Hỏa được phủ một lớp bụi mịn đã gỉ, có màu nâu đỏ giống chiếc đinh sắt cũ.",
        body: "Vào một đêm trời quang, con có thể thấy sao Hỏa như một chấm nhỏ màu đỏ cam. Người ta gọi nó là sao Hỏa, nghĩa là ngôi sao lửa. Nhưng thật ra sao Hỏa là một sa mạc khô và lạnh cóng. Đất đá ở đó chứa rất nhiều sắt, và một phần sắt ấy đã bị gỉ. Gỉ chính là thứ làm chiếc đinh cũ hay cánh cổng sắt ngả sang màu nâu đỏ.\n\nPhần bị gỉ chủ yếu là bụi. Bụi sao Hỏa còn mịn hơn cả bột mì, phủ lên gần như mọi thứ như một tấm chăn. Gió mạnh cuốn bụi bay lên thật cao. Có những trận bão bụi lớn đến mức bao trùm cả hành tinh!\n\nBên dưới lớp bụi, nhiều tảng đá lại có màu xám sẫm. Khi một chiếc xe tự hành khoan vào đá sao Hỏa, bột đá bên trong có màu xám chứ không đỏ. Vậy là sao Hỏa chỉ đỏ ở bên ngoài, giống chiếc bánh phủ một lớp kem đỏ mỏng. Bụi bay lơ lửng còn làm đổi màu cả bầu trời. Ban ngày, trời trên sao Hỏa có màu vàng nâu dịu.",
        keyTakeaways: [
          "Bụi sao Hỏa có sắt đã bị gỉ nên trông màu đỏ.",
          "Gió cuốn bụi lên cao, có trận bão bụi phủ kín cả hành tinh.",
          "Dưới lớp bụi đỏ, nhiều tảng đá sao Hỏa có màu xám sẫm.",
        ],
        didYouKnow:
          "Thỉnh thoảng một cơn gió may mắn thổi sạch bụi trên tấm pin mặt trời của xe tự hành, giúp xe bỗng có thêm điện để chạy tiếp.",
        quiz: {
          question: "Điều gì làm bụi trên sao Hỏa có màu đỏ?",
          choices: [
            "Sơn đỏ do rô-bốt để lại",
            "Sắt trong bụi đã bị gỉ",
            "Lửa cháy dưới lòng đất",
          ],
          correctIndex: 1,
          explanation:
            "Sắt trong bụi sao Hỏa đã kết hợp với oxy, giống như lớp gỉ trên chiếc đinh cũ.",
        },
        previewQuestion:
          "Đoán xem: nếu phủi lớp bụi đỏ trên sao Hỏa đi, đá bên dưới sẽ có màu gì?",
        tryAtHome: {
          title: "Làm khay mặt đất sao Hỏa",
          materials: [
            "Một cái khay hoặc đĩa màu sẫm",
            "Một thìa bột quế",
            "Một cái rây nhỏ hoặc cái lọc trà",
            "Một chiếc ô tô đồ chơi",
          ],
          steps: [
            "Đặt khay lên mấy tờ báo cũ. Cùng bố mẹ rây một lớp bột quế thật mỏng lên khay, đến khi cả khay ngả màu nâu đỏ.",
            "Cho ô tô đồ chơi chạy ngang qua khay. Nhìn vệt bánh xe xem, màu gì lộ ra?",
            "Bánh xe gạt lớp bụi mỏng sang hai bên, để lộ mặt khay sẫm màu bên dưới. Vệt bánh xe tự hành trên sao Hỏa cũng y như vậy.",
            "Đừng thổi hay hít bột quế nhé, vì nó làm cay mắt và mũi.",
          ],
        },
      },
      explorer: {
        title: "Bụi gỉ sắt và bầu trời màu kẹo bơ",
        dek: "Một lớp bụi mịn giàu sắt, được gió sao Hỏa cuốn đi khắp nơi, tô màu cho cả mặt đất lẫn bầu trời.",
        body: "Sao Hỏa được tạo nên phần lớn từ đá bazan, một loại đá núi lửa xám sẫm chứa nhiều sắt. Qua hàng tỉ năm, một phần sắt ấy đã phản ứng và biến thành oxit sắt, cùng họ với gỉ sắt. Thiên thạch va chạm, gió thổi và chênh lệch nhiệt độ lớn giữa ngày và đêm đã nghiền vụn lớp vật liệu gỉ ấy thành thứ bụi mịn hơn bột mì. Lớp bụi này phủ lên phần lớn hành tinh, nhưng ở nhiều nơi nó rất mỏng. Xe tự hành chỉ cần cào hay khoan sâu vài xăng-ti-mét là thường gặp đá sẫm màu hơn.\n\nGió mang bụi đi khắp nơi. Những cơn lốc bụi nhỏ xoay tròn băng qua các đồng bằng, và cứ vài năm sao Hỏa lại có thể có một trận bão lớn dần cho tới khi bụi che gần kín cả hành tinh. Năm 2018, một trận bão như thế đã chắn gần hết ánh nắng, khiến xe tự hành Opportunity, vốn chạy bằng pin mặt trời, cạn điện và không bao giờ tỉnh lại nữa.\n\nVì không khí loãng của sao Hỏa lúc nào cũng có bụi, bầu trời ban ngày ở đó có màu vàng nâu như kẹo bơ. Bụi hấp thụ ánh sáng xanh lam và tán xạ ánh sáng ngả đỏ ra xung quanh. Đến hoàng hôn thì có chuyện lạ: quầng sáng quanh Mặt Trời lại chuyển sang màu xanh lam. Hạt bụi có kích thước vừa khéo để hắt ánh sáng xanh về phía trước, gần đúng hướng ánh nắng đang đi tới. Vì thế, khi nhìn về phía Mặt Trời lặn, mình sẽ thấy một vầng sáng xanh. Bầu trời Trái Đất thì khác, vì ở đây chính các phân tử khí nhỏ xíu mới là thứ tán xạ ánh sáng nhiều nhất.",
        keyTakeaways: [
          "Sắc đỏ của sao Hỏa đến từ oxit sắt trong một lớp bụi rất mịn và mỏng.",
          "Dưới lớp bụi, phần lớn sao Hỏa là đá bazan xám sẫm.",
          "Bụi trong không khí làm ban ngày trên sao Hỏa có màu kẹo bơ, còn hoàng hôn thì xanh.",
        ],
        didYouKnow:
          "Đất đỏ bazan ở Tây Nguyên cũng có màu đỏ nhờ sắt. Đá bazan núi lửa bị phong hóa rất lâu trong khí hậu nóng ẩm, và sắt trong đá biến thành oxit sắt màu đỏ.",
        quiz: {
          question: "Quầng sáng quanh Mặt Trời lúc hoàng hôn trên sao Hỏa có màu gì?",
          choices: ["Xanh lam", "Xanh lá tươi", "Đỏ thẫm"],
          correctIndex: 0,
          explanation:
            "Bụi mịn hắt ánh sáng xanh về phía trước, gần hướng Mặt Trời, nên hoàng hôn trên sao Hỏa có quầng xanh.",
        },
        previewQuestion: "Sao Hỏa màu đỏ, vậy tại sao hoàng hôn ở đó lại xanh?",
        tryAtHome: {
          title: "Sắt có cần nước mới gỉ không?",
          materials: [
            "Hai miếng bùi nhùi thép nhỏ loại thường (không phải inox, không có xà phòng)",
            "Hai cốc nhựa trong",
            "Vài thìa nước muối",
            "Găng tay cao su",
            "Một người lớn giúp đỡ",
          ],
          steps: [
            "Cùng người lớn đeo găng tay, rồi đặt mỗi miếng bùi nhùi thép vào một cốc.",
            "Để một miếng khô. Rưới vài thìa nước muối lên miếng còn lại.",
            "Mỗi ngày xem hai cốc một lần, trong ba ngày. Miếng nào ngả màu nâu cam trước?",
            "Nước làm sắt gỉ nhanh hơn rất nhiều. Một số nhà khoa học cho rằng bụi sao Hỏa đã gỉ khi nơi đó còn nước lỏng, nhưng ý tưởng này vẫn đang được kiểm chứng. Nhớ rửa tay sau khi làm xong.",
          ],
        },
      },
      adult: {
        title: "Điều gì đã nhuộm đỏ sao Hỏa, và từ bao giờ?",
        dek: "Một lớp bụi oxit sắt mỏng tô màu cho cả hành tinh. Một nghiên cứu năm 2025 đã mở lại câu hỏi sắt ấy bị gỉ như thế nào.",
        body: "Sao Hỏa trông đỏ vì phần lớn bề mặt được phủ một lớp bụi mịn giàu sắt đã bị oxy hóa. Lớp vỏ núi lửa của hành tinh này là đá bazan nhiều sắt, và theo thời gian một phần sắt ấy đã kết hợp với oxy thành oxit sắt, cùng họ với gỉ sắt. Va chạm thiên thạch, gió và chênh lệch nhiệt độ ngày đêm rất lớn đã bào mòn vật liệu ấy thành những hạt chỉ cỡ vài phần nghìn milimét. Gió lại trộn chúng đều đến mức bụi ở mọi điểm hạ cánh đều na ná nhau. Lớp phủ này thường khá mỏng. Vệt bánh xe tự hành, vệt lốc bụi và lỗ khoan đều để lộ mặt đất sẫm và xám hơn, còn những mảng tối nhìn thấy qua kính thiên văn phần lớn là nơi ít bụi sáng màu bám lại.\n\nBụi chẳng bao giờ lắng hẳn. Khí quyển sao Hỏa rất loãng, áp suất chưa bằng 1% áp suất ở mặt đất Trái Đất, nhưng gió và lốc bụi vẫn liên tục cuốn những hạt mịn lên. Bão bụi khu vực xảy ra thường xuyên, và cứ vài năm sao Hỏa lại có thể có một trận lan rộng đến mức phủ mờ cả hành tinh. Năm 1971, tàu Mariner 9 tới nơi thì thấy bề mặt gần như bị bụi che kín, còn trận bão năm 2018 đã khép lại sứ mệnh của xe tự hành Opportunity chạy bằng năng lượng mặt trời. Bụi lơ lửng cũng quyết định màu trời. Nó hấp thụ ánh sáng xanh lam và tán xạ các màu ấm, nên trời ban ngày có màu vàng nâu như kẹo bơ. Gần hoàng hôn thì ngược lại. Những hạt cỡ này hắt ánh sáng xanh chủ yếu về phía trước, trong một hình nón hẹp quanh Mặt Trời, nên Mặt Trời lặn được bao bọc trong một quầng xanh.\n\nSuốt nhiều thập kỷ, cách giải thích quen thuộc cho rằng sắc đỏ chủ yếu đến từ hematit, một loại oxit sắt không chứa nước trong cấu trúc, tồn tại ở dạng hạt cực mịn. Các phép đo từ tàu vũ trụ ít thấy dấu vết của nước trong các khoáng sắt của bụi, nên giả thuyết gỉ khô được ủng hộ. Theo đó, sắt bị gỉ dần dần qua phản ứng với bầu khí quyển loãng suốt hàng tỉ năm, phần lớn là sau khi sao Hỏa đã mất hết sông hồ.\n\nNăm 2025, Adomas Valantinas và cộng sự lập luận trên tạp chí Nature Communications rằng màu bụi khớp với ferrihydrit hơn. Ferrihydrit là một oxit sắt kết tinh kém, có chứa nước trong cấu trúc, và trên Trái Đất nó hình thành nhanh ở nơi sắt gặp nước mát. Nhóm nghiên cứu nghiền hỗn hợp khoáng sắt với bazan cho mịn như bụi, rồi so sánh với số liệu đo từ các tàu quỹ đạo và xe tự hành. Hỗn hợp ferrihydrit và bazan khớp nhất. Nếu họ đúng, phần lớn lớp gỉ trên sao Hỏa đã hình thành khi nước lỏng vẫn còn, và tồn tại đến nay vì sau đó hành tinh luôn lạnh và khô. Các nhà nghiên cứu khác lưu ý rằng nhiều hỗn hợp khác nhau có thể cho cùng một dấu hiệu ánh sáng, và bụi có lẽ chứa vài loại khoáng sắt cùng lúc. Đo mẫu đất sao Hỏa trong phòng thí nghiệm trên Trái Đất sẽ kiểm chứng được ý tưởng này, nếu một ngày nào đó mẫu được mang về.",
        keyTakeaways: [
          "Một lớp bụi oxit sắt mỏng phủ khắp hành tinh tạo nên màu của sao Hỏa, bên dưới thường là đá bazan sẫm màu.",
          "Bụi lơ lửng làm bầu trời ban ngày có màu kẹo bơ và tạo quầng xanh lúc hoàng hôn.",
          "Lớp gỉ chủ yếu là hematit hình thành trong điều kiện khô hay ferrihydrit hình thành nhờ nước, đến nay vẫn còn tranh cãi.",
        ],
        didYouKnow:
          "Những mảng tối đổi theo mùa trên sao Hỏa từng khiến một số người quan sát tưởng đó là thảm thực vật lan rộng. Về sau, tàu vũ trụ cho thấy chính gió đã thổi lớp bụi sáng màu lúc phủ lên, lúc cuốn khỏi nền đất sẫm.",
        quiz: {
          question: "Nghiên cứu năm 2025 về ferrihydrit gợi ý điều gì về bụi đỏ trên sao Hỏa?",
          choices: [
            "Bụi bị ánh nắng nhuộm đỏ",
            "Bụi chỉ mới hình thành trong vài nghìn năm gần đây",
            "Sắt trong bụi có thể đã gỉ khi còn nước lỏng",
          ],
          correctIndex: 2,
          explanation:
            "Ferrihydrit dễ hình thành trong nước mát, nên nếu bụi khớp với nó thì sao Hỏa có thể đã gỉ khi còn nước. Phát hiện này vẫn đang được tranh luận.",
        },
        previewQuestion: "Sao Hỏa gỉ từ từ trong không khí khô, hay gỉ nhanh trong nước?",
      },
      deep_dive: {
        title: "Hematit hay ferrihydrit: đọc vết gỉ trên sao Hỏa",
        dek: "Màu bụi sao Hỏa ghi lại cách thức và thời điểm sắt trên hành tinh bị oxy hóa, và giới khoa học chưa thống nhất cách đọc bản ghi ấy.",
        body: "Những vùng sáng màu trên sao Hỏa được phủ kín bởi bụi có kích thước vài micromét, một vật liệu mịn được trộn đều trên toàn cầu, có nguồn gốc từ lớp vỏ bazan của hành tinh. Màu của bụi đến từ sắt(III) (Fe³⁺). Các oxit sắt(III) hấp thụ mạnh tia tử ngoại và ánh sáng xanh lam nhưng phản xạ ánh sáng đỏ nhiều hơn hẳn, tạo nên đường phổ phản xạ dốc lên từ xanh sang đỏ, đặc trưng của bụi sao Hỏa. Kích thước hạt quan trọng chẳng kém thành phần hóa học. Hematit hạt mịn có màu đỏ, còn hematit kết tinh thô lại xám sẫm. Vì thế những viên cầu hematit mà Opportunity tìm thấy ở Meridiani Planum, được đặt biệt danh là quả việt quất, hoàn toàn không đỏ. Bên dưới lớp bụi là đá bazan giàu khoáng sắt(II) (Fe²⁺) như pyroxen và olivin, và bột khoan từ những tảng đá này thường có màu xám.\n\nBụi cũng là thành phần thường trực của khí quyển và chi phối quang học của bầu trời. Hạt bụi có kích thước tương đương bước sóng ánh sáng khả kiến, nên chúng tán xạ rất mạnh về phía trước, khác hẳn kiểu tán xạ đều hơn của các phân tử khí đã tô màu bầu trời Trái Đất. Vì bụi hấp thụ ánh sáng xanh lam, trời ban ngày có màu kẹo bơ. Đỉnh tán xạ về phía trước hẹp hơn ở bước sóng xanh so với bước sóng đỏ, nên ánh sáng xanh tán xạ vẫn tập trung quanh Mặt Trời. Khi Mặt Trời xuống thấp và ánh sáng phải đi qua một quãng dài không khí đầy bụi, sự tập trung ấy hiện ra thành một quầng xanh, được các tàu đổ bộ và xe tự hành chụp lại từ thời Mars Pathfinder năm 1997. Những trận bão phủ kín hành tinh, xuất hiện vài năm sao Hỏa một lần nhưng không đều đặn, có thể đẩy bụi lên cao hàng chục kilômét và làm bề mặt tối sầm trong nhiều tuần, thậm chí nhiều tháng.\n\nCách giải thích lâu nay xác định sắc tố chủ yếu là oxit sắt(III) ở dạng hạt nano hoặc kết tinh kém, trong đó hematit là ứng viên hàng đầu. Phổ đo từ quỹ đạo dường như cho thấy rất ít nước liên kết trong các pha sắt của bụi, phù hợp với mô hình oxy hóa khô và chậm. Sắt đã phản ứng với khí quyển loãng, có thể nhờ tia tử ngoại và các chất oxy hóa như peroxit hỗ trợ, trong hàng tỉ năm sau khi sông hồ trên hành tinh đã biến mất. Theo cách đọc ấy, màu của sao Hỏa ghi lại một quá trình gỉ kéo dài, diễn ra muộn và phần lớn trong điều kiện khô.\n\nNăm 2025, Adomas Valantinas và cộng sự đưa ra một cách đọc khác trên tạp chí Nature Communications. Họ tổng hợp ferrihydrit, một oxyhydroxit sắt(III) có cấu trúc kém trật tự và chứa nước, trộn với bazan, nghiền hỗn hợp tới cỡ hạt bụi sao Hỏa, rồi so phổ của chúng với dữ liệu từ nhiều tàu quỹ đạo và xe tự hành. Hỗn hợp ferrihydrit và bazan tái hiện phổ khả kiến và cận hồng ngoại của bụi tốt hơn các oxit sắt khác mà họ thử. Ferrihydrit hình thành nhanh trong nước mát, và nếu gặp nhiệt hay ẩm kéo dài thì có xu hướng chuyển thành goethit hoặc hematit. Nhóm tác giả lập luận rằng việc nó còn tồn tại ghi lại một giai đoạn lạnh và ẩm ướt, tiếp theo là một môi trường đủ lạnh và khô để giữ nó nguyên vẹn. Kết luận này vẫn gây tranh cãi. Một phổ có thể khớp với nhiều tổ hợp khoáng khác nhau, tính chất của ferrihydrit thay đổi tùy cách nó hình thành, và sắc tố có thể là hỗn hợp nhiều pha. Thời điểm cũng còn bỏ ngỏ, vì ferrihydrit có thể hình thành trong những đợt ẩm ngắn ngủi, cục bộ, chứ không chỉ trong một kỷ nguyên ẩm ướt thuở sơ khai. Phân tích trong phòng thí nghiệm các mẫu đất đá được mang về, chẳng hạn những mẫu mà Perseverance đã niêm phong trong ống, sẽ là phép thử trực tiếp nhất.",
        keyTakeaways: [
          "Sắt(III) trong bụi cỡ micromét hấp thụ ánh sáng xanh, và kích thước hạt quyết định oxit sắt trông đỏ hay xám.",
          "Hạt bụi cỡ này tán xạ ánh sáng xanh về phía trước, cho sao Hỏa ban ngày màu kẹo bơ và hoàng hôn có quầng xanh.",
          "Nghiên cứu năm 2025 cho rằng sắc tố khớp với ferrihydrit chứa nước hơn là hematit hình thành khô, và điều này vẫn còn tranh cãi.",
        ],
        didYouKnow:
          "Nam châm gắn trên các tàu đổ bộ và xe tự hành, từ thời các sứ mệnh Viking những năm 1970, đều hút được bụi sao Hỏa, cho thấy bụi chứa một ít khoáng sắt có từ tính mạnh.",
        quiz: {
          question: "Vì sao ferrihydrit trong bụi lại quan trọng với lịch sử sao Hỏa?",
          choices: [
            "Nó chứng minh sao Hỏa ngày nay có sông đang chảy",
            "Nó dễ hình thành trong nước mát, nên gợi ý sắt đã gỉ khi còn nước",
            "Nó chỉ hình thành bên trong núi lửa đang hoạt động",
          ],
          correctIndex: 1,
          explanation:
            "Ferrihydrit hình thành nhanh trong nước mát và dễ biến thành khoáng khác qua những thời kỳ ấm hay ẩm kéo dài, nên việc nó còn tồn tại gợi ý một thời ẩm ướt, sau đó là lạnh và khô lâu dài.",
        },
        previewQuestion: "Màu của bụi có thể cho ta biết sao Hỏa từng có nước vào lúc nào không?",
        openQuestions: [
          "Sắc tố đỏ trong bụi sao Hỏa chủ yếu là ferrihydrit, hematit hay một hỗn hợp, và mỗi loại góp bao nhiêu phần?",
          "Sắt trong bụi sao Hỏa bị oxy hóa khi nào và ở đâu: trong một kỷ nguyên ẩm ướt thuở sơ khai, trong những đợt ẩm ngắn về sau, hay từ từ trong không khí khô?",
          "Các phép đo trong phòng thí nghiệm trên mẫu đất đá sao Hỏa được mang về sẽ hé lộ điều gì về khoáng chất và hàm lượng nước của bụi?",
        ],
      },
    },
  },
});
