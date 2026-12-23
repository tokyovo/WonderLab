import { defineTopic, svg } from "../define.ts";

export const mySonChamTowers = defineTopic({
  slug: "my-son-cham-towers",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="262" cy="44" r="20" fill="#F6C453"/>
     <path d="M0 132 L44 92 L70 66 L80 52 L92 68 L120 98 L160 132 Z" fill="#2A9D8F" opacity="0.55"/>
     <path d="M150 132 Q210 84 268 106 Q296 96 320 104 L320 132 Z" fill="#2A9D8F" opacity="0.4"/>
     <path d="M0 140 Q80 112 160 128 Q240 112 320 130 L320 200 L0 200 Z" fill="#81B29A"/>
     <circle cx="36" cy="140" r="18" fill="#2A9D8F"/>
     <circle cx="62" cy="134" r="14" fill="#2A9D8F"/>
     <circle cx="296" cy="144" r="16" fill="#2A9D8F"/>
     <rect x="114" y="166" width="92" height="12" fill="#8C7A66"/>
     <rect x="124" y="100" width="72" height="66" fill="#C45C4A"/>
     <line x1="134" y1="104" x2="134" y2="166" stroke="#E07A5F" stroke-width="4"/>
     <line x1="186" y1="104" x2="186" y2="166" stroke="#E07A5F" stroke-width="4"/>
     <path d="M124 116 H196 M124 136 H196 M124 156 H196" stroke="#6B4F3A" stroke-width="1" opacity="0.35"/>
     <rect x="146" y="134" width="28" height="32" fill="#6B4F3A"/>
     <path d="M142 136 L160 118 L178 136 Z" fill="#E07A5F"/>
     <rect x="118" y="94" width="84" height="8" fill="#E07A5F"/>
     <rect x="132" y="76" width="56" height="18" fill="#C45C4A"/>
     <rect x="128" y="72" width="64" height="6" fill="#E07A5F"/>
     <rect x="140" y="58" width="40" height="14" fill="#C45C4A"/>
     <rect x="150" y="46" width="20" height="12" fill="#E07A5F"/>
     <path d="M152 46 L160 30 L168 46 Z" fill="#C45C4A"/>
     <rect x="222" y="132" width="40" height="38" fill="#C9844A"/>
     <rect x="236" y="148" width="12" height="22" fill="#6B4F3A"/>
     <rect x="228" y="120" width="28" height="12" fill="#C45C4A"/>
     <path d="M234 120 L242 106 L250 120 Z" fill="#C9844A"/>
     <path d="M70 170 L70 146 L78 140 L84 150 L92 144 L98 152 L98 170 Z" fill="#C9844A"/>
     <path d="M74 160 H96" stroke="#6B4F3A" stroke-width="1" opacity="0.35"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["dong-son-bronze-drums", "roman-concrete", "vietnamese-water-puppetry"],
  vocabulary: [
    {
      id: "champa",
      term: { en: "Champa", vi: "Chăm Pa" },
      explanation: {
        en: "A series of kingdoms ruled by the Cham people along what is now central and southern Vietnam, from roughly the 2nd to the 15th century and later in smaller form.",
        vi: "Những vương quốc của người Chăm trải dọc vùng nay là miền Trung và Nam Trung Bộ Việt Nam, tồn tại đại khái từ thế kỷ 2 đến thế kỷ 15, rồi thu hẹp dần về sau.",
      },
    },
    {
      id: "kalan",
      term: { en: "kalan", vi: "kalan (tháp thờ chính)" },
      explanation: {
        en: "The main sanctuary tower of a Cham temple, with a small square room inside and a roof that rises in tiers.",
        vi: "Ngọn tháp thờ chính của một đền Chăm, bên trong có gian thờ vuông nhỏ, mái vươn lên thành nhiều tầng thu nhỏ dần.",
      },
    },
    {
      id: "linga",
      term: { en: "linga", vi: "linga" },
      explanation: {
        en: "A rounded stone pillar that represents the Hindu god Shiva. At Mỹ Sơn it stood on a pedestal inside the tower.",
        vi: "Trụ đá đầu tròn tượng trưng cho thần Shiva của Ấn Độ giáo. Ở Mỹ Sơn, linga được đặt trên bệ thờ trong lòng tháp.",
      },
    },
    {
      id: "mortar",
      term: { en: "mortar", vi: "vữa" },
      explanation: {
        en: "A paste spread between bricks or stones that hardens and holds them together. Modern walls use a thick layer of it.",
        vi: "Hỗn hợp sệt trát giữa các viên gạch hay đá, khi khô sẽ cứng lại và giữ chúng dính vào nhau. Tường ngày nay dùng một lớp vữa khá dày.",
      },
    },
    {
      id: "dau-rai",
      term: { en: "dầu rái resin", vi: "dầu rái" },
      explanation: {
        en: "A sticky oil-resin tapped from dipterocarp trees, long used in Vietnam to seal boats. Some people think it helped bind Cham bricks.",
        vi: "Loại nhựa dầu sánh lấy từ cây dầu rái, từ lâu được dùng để trét thuyền ở Việt Nam. Có ý kiến cho rằng nó từng giúp kết dính gạch Chăm.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Each Cham tower was built from raw clay bricks and then fired as one giant brick.",
      reality:
        "This is a popular story, but most researchers doubt it. Firing a tower many metres tall evenly would need huge amounts of fuel, and the towers do not show convincing signs of it. How the bricks were joined is still being debated.",
    },
    vi: {
      myth: "Mỗi ngọn tháp Chăm được xây bằng gạch mộc rồi nung cả khối như một viên gạch khổng lồ.",
      reality:
        "Đây là câu chuyện được truyền tai rộng rãi, nhưng phần lớn giới nghiên cứu không tin như vậy. Muốn nung đều cả một ngọn tháp cao nhiều mét thì cần lượng chất đốt khổng lồ, và các ngọn tháp không cho thấy dấu vết thuyết phục nào. Cách người Chăm gắn gạch đến nay vẫn còn tranh luận.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how were the carvings on Mỹ Sơn's towers made?",
      choices: [
        "Painted on with coloured clay",
        "Cast in metal and fixed to the walls",
        "Carved into the brick after the walls were built",
      ],
      correctIndex: 2,
      explanation:
        "Craftspeople are thought to have carved many patterns straight into the finished brick walls, as if the wall were one solid block.",
    },
    vi: {
      question: "Đoán trước: các hình chạm trên tháp Mỹ Sơn được làm bằng cách nào?",
      choices: [
        "Vẽ lên bằng đất màu",
        "Đúc bằng kim loại rồi gắn lên tường",
        "Chạm khắc thẳng vào gạch sau khi xây xong tường",
      ],
      correctIndex: 2,
      explanation:
        "Người thợ được cho là đã chạm nhiều hoa văn thẳng vào bức tường gạch đã xây xong, như thể cả bức tường là một khối liền.",
    },
  },
  coReadPrompts: {
    en: [
      "If you built a tower that had to last a thousand years, what would you make it from?",
      "Why do you think people from many countries help look after Mỹ Sơn?",
      "What would you like to ask a Cham elder about these towers?",
    ],
    vi: [
      "Nếu phải xây một ngọn tháp đứng vững cả nghìn năm, con sẽ xây bằng gì?",
      "Theo con, vì sao người từ nhiều nước cùng chung tay gìn giữ Mỹ Sơn?",
      "Nếu được gặp một cụ già người Chăm, con muốn hỏi gì về những ngọn tháp này?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How did the Cham build brick towers that still stand after a thousand years?",
        dek: "In a green valley in central Vietnam, red brick towers have stood for more than a thousand years. How their bricks hold so tightly is still a puzzle.",
        body: "Deep in a green valley in central Vietnam, ringed by hills and forest, there is a special place called Mỹ Sơn. Long ago, the Cham people, who had kingdoms along Vietnam's coast, built temples there for their gods. Many of the temples are tall towers of red-brown brick, and some have stood for more than a thousand years.\n\nThe bricks are a puzzle. Look closely and you can hardly see any lines of cement between them. In many places they fit so snugly that the joins almost disappear. Scientists are still not sure how the builders did it. Maybe they used a sticky tree oil, or a thin, runny clay, or rubbed the bricks together until they matched. Nobody knows for certain yet.\n\nThe builders also carved dancers, animals, and flowers straight into the brick walls. Sadly, some towers were badly damaged in a war. Today, people from Vietnam and other countries work together to care for them, and Cham people treasure them as part of their history.",
        keyTakeaways: [
          "The Cham built brick temple towers at Mỹ Sơn more than a thousand years ago.",
          "Their bricks fit so tightly that you can hardly see the joins.",
          "Scientists are still not sure exactly how the bricks were stuck together.",
        ],
        didYouKnow:
          "Mỹ Sơn is a UNESCO World Heritage Site, one of the places the whole world has agreed to protect.",
        quiz: {
          question: "What makes the brick towers at Mỹ Sơn so puzzling?",
          choices: [
            "They are made of ice that never melts",
            "Their bricks fit so tightly that the joins are hard to see",
            "They float a little above the ground",
          ],
          correctIndex: 1,
          explanation:
            "There is almost no visible cement between the bricks, and scientists still debate how they were joined.",
        },
        previewQuestion: "Guess: what could hold bricks together for a thousand years?",
        tryAtHome: {
          title: "Glue or no glue: the tower test",
          materials: [
            "Sugar cubes or toy building blocks",
            "Two spoons of flour",
            "A little water",
            "A small bowl and a spoon",
            "A grown-up helper",
          ],
          steps: [
            "With your grown-up, stir the flour with a few drops of water at a time until you have a thick paste.",
            "Build two small towers the same height. Stack one tower dry. For the other, dab a little paste between each layer.",
            "Let the pasted tower dry for a few hours. Then gently tap the table near each tower. Which one stands better?",
          ],
        },
      },
      explorer: {
        title: "The tower builders of Champa",
        dek: "For centuries, Cham kings built temples at Mỹ Sơn, and their brickwork still puzzles engineers.",
        body: "From about the 2nd century to the 15th, kingdoms known together as Champa stretched along the coast of what is now central and southern Vietnam. The Cham people traded by sea, and their kings worshipped Hindu gods that had reached them from India along trade routes. In a hidden valley near the Thu Bồn River, they built a holy site we now call Mỹ Sơn. Most of its temples honour the god Shiva.\n\nThe first temple, from the late 4th century, was made of wood and later burned. Over the following centuries, builders replaced it and added more temples in fired brick. The main shrine is a tower called a kalan. Inside is a small square room where a stone linga, a symbol of Shiva, once stood. The roof rises in tiers, each a smaller copy of the storey below, so the tower looks like a stepped mountain, the home of the gods.\n\nThe puzzle is the bricks. They meet so closely that in many places the joints are hard to see, with no thick layer of mortar like in a modern wall. Ideas include a binder made from tree resin, a thin slurry of fine clay, and grinding neighbouring bricks against each other until they matched. Scientists who have tested old samples do not all agree.\n\nMany decorations were carved into the brick after the walls went up. That only works if the bricks hold together like one solid block.",
        keyTakeaways: [
          "Champa kings built Mỹ Sơn as a holy site, mostly for the Hindu god Shiva.",
          "The main tower, a kalan, has a tiered roof shaped like a sacred mountain.",
          "How the bricks were joined so tightly is still debated.",
        ],
        didYouKnow:
          "The doorways of many Cham towers face east, toward the rising sun, though some at Mỹ Sơn face west.",
        quiz: {
          question: "How were many carvings on Mỹ Sơn's towers made?",
          choices: [
            "They were stamped into soft clay before the bricks were fired",
            "They were painted on in modern times",
            "They were cut into the brick after the walls were built",
          ],
          correctIndex: 2,
          explanation:
            "Researchers think carvers worked on the finished walls, which tells us the joints were strong enough to carve across.",
        },
        previewQuestion: "Why would anyone carve a wall after building it?",
        tryAtHome: {
          title: "Rub your way to a tight fit",
          materials: ["Two bars of soap or two blocks of modelling clay", "Old newspaper", "A sheet of paper"],
          steps: [
            "Hold the two bars face to face up against a window. Can you see light through gaps where they touch?",
            "Over the newspaper, rub the two faces against each other in small circles for a few minutes. Add a drop of water if you are using soap.",
            "Press them together again and look. The gaps should shrink. Try to slide the sheet of paper between them. Rubbing like this is one idea for how Cham builders made their bricks match.",
          ],
        },
      },
      adult: {
        title: "Mỹ Sơn and the riddle of Champa's seamless brick",
        dek: "A sanctuary in central Vietnam keeps its secret: how Cham builders fitted fired bricks so tightly with so little visible mortar.",
        body: "Mỹ Sơn sits in a valley ringed by hills in what was Quảng Nam province, merged into Đà Nẵng in Vietnam's 2025 reorganisation. It was the leading religious centre of the Champa kingdoms, Indian-influenced states that ruled much of the central coast for more than a thousand years. Inscriptions credit King Bhadravarman with founding a sanctuary there around the late 4th century, dedicated to Shiva as Bhadreśvara. That first temple was wooden and burned. Later kings rebuilt in brick, and construction continued in phases until roughly the 13th century. UNESCO listed the site as World Heritage in 1999.\n\nThe signature building is the kalan, a square brick sanctuary tower that housed a linga on a pedestal. Its roof climbs in shrinking tiers that echo Mount Meru, the mountain home of the gods. Around it stood gate towers, vestibules, and saddle-roofed buildings thought to have stored offerings. French surveyors in the early 20th century recorded around 70 structures and sorted them into lettered groups.\n\nThe engineering puzzle is the joints. Courses of brick meet with seams so fine that they are often hard to see. Proposed explanations include an organic binder such as resin from dipterocarp trees, called dầu rái in Vietnamese; a fine clay slurry similar to the brick itself; and rubbing bricks until their faces matched. A popular claim says whole towers were fired after building, but most researchers doubt it. Laboratory analyses of old samples have reached different conclusions, and the method may have varied between periods. Many carvings were cut into the finished walls, which required joints strong enough to carve across.\n\nWar did what centuries of rain had not. Bombing during the Vietnam War, especially in 1969, destroyed or badly damaged several major groups, including the tall A1 tower, often called the site's masterpiece. From the 1980s the Polish architect Kazimierz Kwiatkowski worked with Vietnamese colleagues to record and stabilise the ruins. Later projects involved Italian and Indian teams. Restorers have found it hard to make new bricks that weather like the old ones.\n\nMỹ Sơn is no longer an active temple, but it is not only a ruin. Cham communities, especially in south-central Vietnam, keep their own religious traditions and festivals, and many regard the sanctuary as part of a living heritage.",
        keyTakeaways: [
          "Mỹ Sơn was Champa's main sanctuary, built in phases from about the 4th to the 13th century.",
          "Resin, clay slurry, and rubbing are leading ideas for the tight joints, and whole-tower firing is widely doubted.",
          "Wartime bombing damaged major groups, and international teams now help Vietnamese specialists conserve them.",
        ],
        didYouKnow:
          "Kazimierz Kwiatkowski, known in Vietnam as Kazik, also championed the conservation of Hội An, where a statue of him now stands.",
        quiz: {
          question: "Which idea about Mỹ Sơn's brickwork do most researchers doubt?",
          choices: [
            "That whole towers were fired after they were built",
            "That builders used some kind of thin binder between bricks",
            "That bricks were shaped to fit very closely",
          ],
          correctIndex: 0,
          explanation:
            "Firing a tower many metres tall evenly would have needed enormous fuel, and convincing evidence for it is lacking.",
        },
        previewQuestion: "What would it take for a brick wall to last a thousand years in a tropical forest?",
      },
      deep_dive: {
        title: "Binder, slurry, or friction? The debate over Cham brick technology",
        dek: "Analyses of Mỹ Sơn's joints point in different directions, and the answer may change from tower to tower and century to century.",
        body: "Dating at Mỹ Sơn rests on Sanskrit and Old Cham inscriptions and on stylistic sequences first built by French scholars in the early 20th century and refined since. The oldest surviving brick structures are usually placed around the 7th or 8th century, and building continued to about the 13th. The site therefore holds several centuries of technique, and any general claim about a single Cham method deserves caution.\n\nThe towers are load-bearing fired brick laid in courses with very thin joints. Sandstone appears in door frames, pedestals, and some ornaments. Walls are thick and the inner chambers small, roofed by corbelling, in which each course steps slightly inward until the gap closes, rather than by true arches. Corbelling keeps loads mostly vertical, so stability depends on bricks bearing evenly on one another, which favours flat, closely fitted faces.\n\nFour explanations for the joints recur. The first is an organic binder. Tradition and some researchers point to dầu rái, the oleoresin of Dipterocarpus alatus and related trees, long used to caulk boats in Vietnam, and some studies report organic residues in joint material. Sceptics reply that such traces could come from later contamination or repairs, and that resin alone ages poorly in a humid climate. The second is a clay slurry. Other analyses describe thin joint layers of fine clay close in composition to the bricks, which would allow tight bedding without exotic ingredients. The third is rubbing. Bricks may have been ground against their neighbours until faces matched, so the fit mattered more than any glue. The fourth, that towers were built of unfired brick and then fired whole, is popular but weak. Firing a mass this large evenly would need enormous fuel and should leave a clear gradient from outer to inner brick, which has not been convincingly shown.\n\nThese ideas are not mutually exclusive. Rubbed bricks bedded in a thin clay or organic paste is plausible, but not proven. Studies disagree partly because samples come from different towers, periods, and repair histories, and because laboratories use different methods. Building experimental test walls with each technique and comparing their joints and weathering with originals would sharpen the debate. The contrast with Roman concrete is instructive. Roman builders poured a lime and volcanic-ash binder whose chemistry is now well studied, while the Cham relied on precision masonry whose recipe remains uncertain.\n\nCarving into laid brick rather than moulding ornament before firing implies a wall that behaved almost like a single block, and bricks soft enough to cut. Durability in a wet valley owes much to well-fired brick, thick walls, and the corbelled form, though roots, moisture, and salts are constant threats.\n\nConservation has become its own experiment. After the wartime bombing, Kwiatkowski and Vietnamese colleagues documented and stabilised ruins from the 1980s. Italian-supported work focused on Group G in the 2000s and 2010s, and the Archaeological Survey of India later restored several groups. Conservators argue over how much new brick to insert, since modern bricks and mortars age differently and can trap moisture against the originals.",
        keyTakeaways: [
          "Mỹ Sơn spans centuries of building, so a single Cham brick method may never have existed.",
          "Organic resin, clay slurry, and rubbing are the main joint hypotheses, and whole-tower firing lacks convincing evidence.",
          "Conflicting lab results reflect varied samples and methods, and experimental walls could help settle the question.",
        ],
        didYouKnow:
          "Cham builders roofed the inner rooms of their towers by corbelling, stepping each course of bricks slightly inward until the walls met overhead, without using true arches.",
        quiz: {
          question: "Why is the whole-tower firing hypothesis considered weak?",
          choices: [
            "Cham builders had no way to make fire",
            "It would need enormous fuel and should leave a firing gradient that has not been convincingly found",
            "The towers contain no clay at all",
          ],
          correctIndex: 1,
          explanation:
            "Even firing of such a large mass is impractical, and the expected difference between outer and inner bricks has not been clearly shown.",
        },
        previewQuestion: "Can a brick joint be strong without much mortar in it?",
        openQuestions: [
          "What exactly is in the thin joints between Mỹ Sơn's bricks, and did the recipe change over the centuries?",
          "Could experimental walls built with resin, clay slurry, and rubbing reproduce the original joints and their durability?",
          "How can conservators repair the towers without new materials that damage the original brick or blur what is old and what is new?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Người Chăm đã xây những ngọn tháp gạch đứng vững hơn nghìn năm như thế nào?",
        dek: "Giữa một thung lũng xanh ở miền Trung, những ngọn tháp gạch đỏ đã đứng đó hơn nghìn năm. Gạch dính chặt vào nhau bằng cách nào thì đến nay vẫn là câu đố.",
        body: "Sâu trong một thung lũng xanh mướt ở miền Trung nước mình, có đồi núi và rừng cây bao quanh, là một nơi rất đặc biệt tên là Mỹ Sơn. Ngày xưa, người Chăm, những người từng lập nên các vương quốc dọc bờ biển miền Trung, đã xây đền ở đây để thờ các vị thần. Nhiều ngôi đền là những ngọn tháp cao bằng gạch nâu đỏ, có ngọn đã đứng vững hơn một nghìn năm.\n\nNhững viên gạch ấy là cả một câu đố. Nhìn thật gần, con gần như chẳng thấy đường vữa nào giữa các viên gạch. Ở nhiều chỗ, gạch khít vào nhau đến mức đường nối như biến mất. Các nhà khoa học vẫn chưa chắc người thợ xưa đã làm thế nào. Có thể họ dùng một loại dầu cây dính dính, hoặc một lớp đất sét loãng thật mịn, hoặc mài các viên gạch vào nhau cho đến khi thật khớp. Chưa ai biết chắc cả.\n\nNgười thợ còn chạm hình vũ nữ, con vật và bông hoa ngay trên tường gạch. Buồn là có những ngọn tháp đã bị hư hại nặng trong chiến tranh. Ngày nay, người Việt Nam và bạn bè nhiều nước đang cùng nhau gìn giữ các ngọn tháp, còn người Chăm vẫn trân quý chúng như một phần lịch sử của mình.",
        keyTakeaways: [
          "Người Chăm đã xây những ngọn tháp đền bằng gạch ở Mỹ Sơn từ hơn nghìn năm trước.",
          "Gạch xếp khít đến mức gần như không thấy đường nối.",
          "Các nhà khoa học vẫn chưa chắc người xưa đã gắn gạch bằng cách nào.",
        ],
        didYouKnow:
          "Mỹ Sơn là Di sản Thế giới được UNESCO công nhận, tức là một nơi cả thế giới cùng đồng lòng bảo vệ.",
        quiz: {
          question: "Điều gì khiến các ngọn tháp gạch ở Mỹ Sơn thật khó hiểu?",
          choices: [
            "Tháp làm bằng băng không bao giờ tan",
            "Gạch khít đến mức khó nhìn thấy đường nối",
            "Tháp lơ lửng cách mặt đất một chút",
          ],
          correctIndex: 1,
          explanation:
            "Giữa các viên gạch gần như không thấy lớp vữa nào, và các nhà khoa học vẫn đang tranh luận người xưa đã gắn chúng ra sao.",
        },
        previewQuestion: "Đoán xem: thứ gì có thể giữ những viên gạch dính với nhau suốt một nghìn năm?",
        tryAtHome: {
          title: "Có keo hay không keo: thử sức ngọn tháp",
          materials: [
            "Đường viên hoặc bộ đồ chơi xếp hình",
            "Hai thìa bột mì",
            "Một ít nước",
            "Một cái bát nhỏ và một cái thìa",
            "Một người lớn giúp sức",
          ],
          steps: [
            "Cùng người lớn khuấy bột mì, mỗi lần thêm vài giọt nước, cho đến khi thành một thứ hồ sệt.",
            "Xếp hai ngọn tháp nhỏ cao bằng nhau. Một tháp xếp khô. Tháp còn lại, con quệt một chút hồ giữa mỗi tầng.",
            "Để tháp có hồ khô vài tiếng. Sau đó gõ nhẹ lên mặt bàn cạnh từng tháp. Tháp nào đứng vững hơn?",
          ],
        },
      },
      explorer: {
        title: "Những người dựng tháp của Chăm Pa",
        dek: "Suốt nhiều thế kỷ, các vị vua Chăm xây đền ở Mỹ Sơn, và lối xây gạch của họ đến nay vẫn làm các kỹ sư bối rối.",
        body: "Từ khoảng thế kỷ 2 đến thế kỷ 15, các vương quốc gọi chung là Chăm Pa trải dài dọc bờ biển vùng nay là miền Trung và Nam Trung Bộ Việt Nam. Người Chăm giỏi buôn bán đường biển, còn các vị vua của họ thờ các thần Ấn Độ giáo, vốn theo những con đường thương mại từ Ấn Độ truyền sang. Trong một thung lũng kín đáo gần sông Thu Bồn, họ dựng nên khu thánh địa mà ngày nay ta gọi là Mỹ Sơn. Phần lớn đền tháp ở đây thờ thần Shiva.\n\nNgôi đền đầu tiên, có từ cuối thế kỷ 4, làm bằng gỗ và về sau bị cháy. Qua các thế kỷ tiếp theo, người ta xây lại và dựng thêm nhiều đền bằng gạch nung. Công trình chính là một ngọn tháp gọi là kalan. Bên trong là một gian thờ vuông nhỏ, nơi từng đặt một linga bằng đá, biểu tượng của thần Shiva. Mái tháp vươn lên thành nhiều tầng, tầng trên là bản thu nhỏ của tầng dưới, khiến cả ngọn tháp giống một ngọn núi bậc thang, nơi các vị thần ngự.\n\nĐiều bí ẩn nằm ở những viên gạch. Chúng ghép sát đến mức ở nhiều chỗ khó nhìn ra mạch nối, chẳng có lớp vữa dày như tường nhà bây giờ. Có nhiều giả thuyết: một chất kết dính làm từ nhựa cây, một lớp đất sét mịn pha loãng, hay mài các viên gạch cạnh nhau cho đến khi khớp hẳn. Những nhà khoa học từng phân tích mẫu gạch cổ vẫn chưa đồng ý với nhau.\n\nNhiều hoa văn được chạm thẳng vào gạch sau khi tường đã xây xong. Muốn làm vậy, các viên gạch phải liền vào nhau như một khối đặc.",
        keyTakeaways: [
          "Các vua Chăm Pa dựng Mỹ Sơn làm thánh địa, chủ yếu để thờ thần Shiva của Ấn Độ giáo.",
          "Tháp chính, gọi là kalan, có mái nhiều tầng mô phỏng ngọn núi thiêng.",
          "Cách người Chăm ghép gạch khít đến vậy vẫn còn đang tranh luận.",
        ],
        didYouKnow:
          "Cửa chính của nhiều ngọn tháp Chăm quay về hướng đông, phía mặt trời mọc, dù ở Mỹ Sơn cũng có tháp quay về hướng tây.",
        quiz: {
          question: "Nhiều hình chạm trên tháp Mỹ Sơn được làm bằng cách nào?",
          choices: [
            "Ấn khuôn lên đất sét mềm trước khi đem nung gạch",
            "Vẽ thêm vào trong thời hiện đại",
            "Chạm khắc thẳng vào gạch sau khi tường đã xây xong",
          ],
          correctIndex: 2,
          explanation:
            "Giới nghiên cứu cho rằng người thợ chạm trên bức tường đã hoàn thiện, cho thấy mạch nối đủ chắc để chạm khắc xuyên qua.",
        },
        previewQuestion: "Vì sao người ta lại chạm khắc lên bức tường sau khi đã xây xong?",
        tryAtHome: {
          title: "Mài cho thật khít",
          materials: ["Hai bánh xà phòng hoặc hai khối đất nặn", "Giấy báo cũ", "Một tờ giấy"],
          steps: [
            "Áp hai mặt bánh xà phòng vào nhau rồi giơ lên trước cửa sổ. Con có thấy ánh sáng lọt qua khe hở chỗ chúng chạm nhau không?",
            "Đặt giấy báo bên dưới, rồi chà hai mặt vào nhau theo vòng tròn nhỏ trong vài phút. Nếu dùng xà phòng thì nhỏ thêm một giọt nước.",
            "Ép hai khối vào nhau lần nữa và nhìn kỹ. Khe hở sẽ nhỏ đi. Thử luồn tờ giấy vào giữa xem sao. Mài như thế là một giả thuyết về cách thợ Chăm làm cho gạch khớp nhau.",
          ],
        },
      },
      adult: {
        title: "Mỹ Sơn và bí ẩn những bức tường gạch liền khít",
        dek: "Khu đền tháp giữa thung lũng miền Trung vẫn giữ kín một bí mật: người Chăm đã ghép gạch nung khít đến vậy mà gần như không thấy vữa bằng cách nào.",
        body: "Mỹ Sơn nằm trong một thung lũng có núi đồi bao bọc, thuộc tỉnh Quảng Nam cũ, nay là một phần của thành phố Đà Nẵng sau đợt sắp xếp lại tỉnh thành năm 2025. Đây từng là trung tâm tôn giáo hàng đầu của các vương quốc Chăm Pa, những nhà nước chịu ảnh hưởng văn hóa Ấn Độ và làm chủ phần lớn dải đất ven biển miền Trung suốt hơn một nghìn năm. Bia ký ghi nhận vua Bhadravarman đã lập một đền thờ ở đây vào khoảng cuối thế kỷ 4, thờ thần Shiva dưới danh hiệu Bhadreśvara. Ngôi đền đầu tiên làm bằng gỗ và đã bị cháy. Các đời vua sau xây lại bằng gạch, và việc xây dựng tiếp diễn qua nhiều giai đoạn cho đến khoảng thế kỷ 13. Năm 1999, UNESCO công nhận nơi đây là Di sản Thế giới.\n\nCông trình tiêu biểu là kalan, ngọn tháp thờ vuông bằng gạch, bên trong đặt linga trên bệ thờ. Mái tháp vươn cao thành nhiều tầng nhỏ dần, gợi hình núi Meru, nơi ngự của các vị thần. Quanh tháp chính là tháp cổng, tiền sảnh và những ngôi nhà mái hình yên ngựa, được cho là nơi cất giữ đồ lễ. Đầu thế kỷ 20, các nhà khảo sát người Pháp ghi nhận khoảng 70 công trình và chia chúng thành các nhóm đặt tên theo chữ cái.\n\nBài toán kỹ thuật nằm ở mạch nối. Các hàng gạch ăn khớp với nhau bằng những đường nối mảnh đến mức nhiều khi khó nhận ra. Các giả thuyết gồm một chất kết dính hữu cơ như nhựa cây dầu rái, một lớp đất sét mịn pha loãng gần giống chất liệu gạch, hay việc mài gạch cho đến khi các mặt khớp nhau. Có một giả thuyết phổ biến cho rằng cả ngọn tháp được nung sau khi xây, nhưng phần lớn giới nghiên cứu nghi ngờ điều này. Các phân tích mẫu gạch cổ trong phòng thí nghiệm cho ra những kết luận khác nhau, và có thể mỗi thời kỳ lại dùng một cách riêng. Nhiều hình chạm được khắc thẳng vào tường đã xây xong, đòi hỏi mạch nối phải đủ chắc để chạm xuyên qua.\n\nChiến tranh đã làm điều mà mưa nắng hàng thế kỷ chưa làm được. Bom Mỹ trong thời kỳ kháng chiến, nhất là vào năm 1969, đã phá hủy hoặc làm hư hại nặng nhiều nhóm tháp lớn, trong đó có tháp A1 cao vút, thường được coi là kiệt tác của cả khu di tích. Từ thập niên 1980, kiến trúc sư người Ba Lan Kazimierz Kwiatkowski cùng các đồng nghiệp Việt Nam đã đo vẽ và gia cố phế tích. Về sau có thêm các dự án hợp tác với chuyên gia Ý và Ấn Độ. Những người trùng tu đến nay vẫn thấy khó làm ra loại gạch mới có thể phong hóa giống gạch xưa.\n\nMỹ Sơn không còn là nơi thờ tự, nhưng cũng không chỉ là một phế tích. Cộng đồng người Chăm, nhất là ở vùng Nam Trung Bộ, vẫn giữ gìn tín ngưỡng và lễ hội của riêng mình, và nhiều người xem khu đền tháp là một phần di sản vẫn đang sống.",
        keyTakeaways: [
          "Mỹ Sơn là thánh địa chính của Chăm Pa, được xây qua nhiều giai đoạn từ khoảng thế kỷ 4 đến thế kỷ 13.",
          "Nhựa cây, đất sét pha loãng và mài gạch là những giả thuyết chính về mạch nối, còn chuyện nung cả tháp bị nhiều người nghi ngờ.",
          "Bom đạn chiến tranh đã tàn phá nhiều nhóm tháp lớn, và các đội quốc tế đang cùng chuyên gia Việt Nam bảo tồn chúng.",
        ],
        didYouKnow:
          "Kiến trúc sư Kazimierz Kwiatkowski, người Việt Nam quen gọi thân mật là Kazik, cũng góp công lớn trong việc bảo tồn Hội An, nơi nay có tượng ông.",
        quiz: {
          question: "Giới nghiên cứu phần lớn nghi ngờ giả thuyết nào về cách xây tháp Mỹ Sơn?",
          choices: [
            "Cả ngọn tháp được nung sau khi xây xong",
            "Người thợ dùng một lớp chất kết dính mỏng giữa các viên gạch",
            "Gạch được gia công để ghép thật khít",
          ],
          correctIndex: 0,
          explanation:
            "Muốn nung đều một ngọn tháp cao nhiều mét thì cần lượng chất đốt khổng lồ, và chưa có bằng chứng thuyết phục nào cho việc này.",
        },
        previewQuestion: "Một bức tường gạch cần những gì để đứng vững cả nghìn năm giữa rừng nhiệt đới?",
      },
      deep_dive: {
        title: "Chất kết dính, vữa đất sét hay mài khít? Cuộc tranh luận về kỹ thuật gạch Chăm",
        dek: "Các phân tích mạch nối ở Mỹ Sơn chỉ về những hướng khác nhau, và câu trả lời có thể đổi khác theo từng ngọn tháp, từng thế kỷ.",
        body: "Việc định niên đại ở Mỹ Sơn dựa vào bia ký bằng chữ Phạn và tiếng Chăm cổ, cùng các chuỗi phong cách nghệ thuật do giới học giả Pháp dựng nên từ đầu thế kỷ 20 và được điều chỉnh dần về sau. Những công trình gạch cổ nhất còn lại thường được xếp vào khoảng thế kỷ 7 hoặc 8, và việc xây dựng kéo dài đến khoảng thế kỷ 13. Như vậy khu di tích chứa đựng nhiều thế kỷ kỹ thuật, và mọi khẳng định về một phương pháp Chăm duy nhất đều cần dè dặt.\n\nCác ngọn tháp là kết cấu gạch nung chịu lực, xếp thành hàng với mạch nối rất mảnh. Đá sa thạch xuất hiện ở khung cửa, bệ thờ và một số chi tiết trang trí. Tường dày, gian thờ bên trong nhỏ, được khép mái bằng kỹ thuật xây chồng đua, tức mỗi hàng gạch nhô vào trong một chút cho đến khi hai bên gặp nhau, chứ không dùng vòm cuốn thực sự. Lối xây chồng đua giữ cho tải trọng chủ yếu dồn thẳng xuống, nên độ vững phụ thuộc vào việc các viên gạch tì đều lên nhau, và điều đó đòi hỏi các mặt gạch phẳng, ghép thật khít.\n\nCó bốn cách giải thích thường được nhắc đến. Thứ nhất là chất kết dính hữu cơ. Truyền thống dân gian và một số nhà nghiên cứu chỉ về dầu rái, nhựa dầu của cây Dipterocarpus alatus và các loài họ hàng, vốn được dùng để trét thuyền ở Việt Nam từ lâu, và vài nghiên cứu báo cáo có dấu vết hữu cơ trong vật liệu mạch nối. Những người hoài nghi đáp lại rằng dấu vết ấy có thể đến từ ô nhiễm hay những lần sửa chữa về sau, và nhựa cây đơn thuần khó bền trong khí hậu ẩm. Thứ hai là vữa đất sét. Một số phân tích khác mô tả các lớp mạch nối mỏng làm từ đất sét mịn có thành phần gần với gạch, cho phép gạch nằm sát nhau mà không cần nguyên liệu lạ. Thứ ba là mài gạch. Có thể người thợ đã mài các viên gạch vào viên bên cạnh cho đến khi các mặt khớp nhau, khi đó độ khít quan trọng hơn bất kỳ thứ keo nào. Thứ tư, rằng tháp được xây bằng gạch mộc rồi nung cả khối, tuy phổ biến nhưng yếu. Nung đều một khối lớn như vậy cần lượng chất đốt khổng lồ và lẽ ra phải để lại sự chênh lệch rõ rệt giữa gạch ngoài và gạch trong, điều chưa được chứng minh một cách thuyết phục.\n\nCác giả thuyết này không loại trừ nhau. Gạch được mài khít rồi đặt trên một lớp hồ đất sét hay chất hữu cơ mỏng là khả năng hợp lý, nhưng chưa được chứng minh. Các nghiên cứu vênh nhau một phần vì mẫu lấy từ những ngọn tháp, thời kỳ và lịch sử tu sửa khác nhau, một phần vì mỗi phòng thí nghiệm dùng phương pháp riêng. Xây những bức tường thử nghiệm theo từng kỹ thuật rồi so mạch nối và mức phong hóa của chúng với gạch gốc sẽ giúp cuộc tranh luận rõ ràng hơn. Đặt cạnh bê tông La Mã sẽ thấy sự khác biệt thú vị. Người La Mã đổ một chất kết dính từ vôi và tro núi lửa mà nay hóa học của nó đã được nghiên cứu kỹ, còn người Chăm dựa vào lối xây gạch chính xác mà công thức đến nay vẫn chưa rõ.\n\nViệc chạm khắc trên gạch đã xây, thay vì đắp khuôn hoa văn trước khi nung, cho thấy bức tường gần như hoạt động như một khối liền, và gạch đủ mềm để chạm được. Độ bền giữa thung lũng ẩm ướt có được phần lớn nhờ gạch nung tốt, tường dày và lối xây chồng đua, dù rễ cây, hơi ẩm và muối khoáng vẫn luôn là mối đe dọa.\n\nBản thân công cuộc bảo tồn cũng đã thành một thí nghiệm. Sau những trận bom thời chiến, từ thập niên 1980 Kwiatkowski cùng các đồng nghiệp Việt Nam đã đo vẽ và gia cố phế tích. Dự án có sự hỗ trợ của Ý tập trung vào nhóm G trong những năm 2000 và 2010, và về sau Cơ quan Khảo cổ học Ấn Độ (ASI) đã trùng tu một số nhóm tháp. Giới bảo tồn vẫn tranh cãi nên chèn thêm bao nhiêu gạch mới, vì gạch và vữa hiện đại lão hóa khác gạch cổ và có thể giữ ẩm áp sát vào phần gạch gốc.",
        keyTakeaways: [
          "Mỹ Sơn trải qua nhiều thế kỷ xây dựng, nên có lẽ chưa từng có một phương pháp gạch Chăm duy nhất.",
          "Nhựa cây, vữa đất sét và mài gạch là những giả thuyết chính về mạch nối, còn chuyện nung cả tháp thiếu bằng chứng thuyết phục.",
          "Kết quả phòng thí nghiệm vênh nhau vì mẫu và phương pháp khác nhau, và những bức tường thử nghiệm có thể giúp ngã ngũ.",
        ],
        didYouKnow:
          "Thợ Chăm khép mái gian thờ bằng lối xây chồng đua, cho mỗi hàng gạch nhô vào trong một chút cho đến khi hai bên tường gặp nhau, mà không cần vòm cuốn thực sự.",
        quiz: {
          question: "Vì sao giả thuyết nung cả ngọn tháp bị coi là yếu?",
          choices: [
            "Người Chăm xưa không biết cách nhóm lửa",
            "Cần lượng chất đốt khổng lồ và lẽ ra phải để lại chênh lệch độ nung, điều chưa được tìm thấy một cách thuyết phục",
            "Tháp hoàn toàn không chứa đất sét",
          ],
          correctIndex: 1,
          explanation:
            "Nung đều một khối lớn như vậy là điều khó thực hiện, và sự khác biệt dự kiến giữa gạch ngoài và gạch trong chưa được chứng minh rõ ràng.",
        },
        previewQuestion: "Mạch nối gạch có thể chắc chắn mà gần như không có vữa không?",
        openQuestions: [
          "Trong những mạch nối mảnh giữa các viên gạch Mỹ Sơn thực sự có gì, và công thức ấy có thay đổi qua các thế kỷ không?",
          "Những bức tường thử nghiệm xây bằng nhựa cây, vữa đất sét và mài gạch có tái tạo được mạch nối gốc cùng độ bền của chúng không?",
          "Làm sao trùng tu các ngọn tháp mà không dùng vật liệu mới gây hại cho gạch gốc hay làm nhòe ranh giới giữa cũ và mới?",
        ],
      },
    },
  },
});
