import { defineTopic, svg } from "../define.ts";

export const namibiaFairyCircles = defineTopic({
  slug: "namibia-fairy-circles",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="258" cy="40" r="24" fill="#F6C453" opacity="0.35"/>
     <circle cx="258" cy="40" r="15" fill="#F6C453"/>
     <path d="M0 84 C40 60 80 54 120 70 C150 80 170 78 200 64 C240 48 280 56 320 74 L320 90 L0 90 Z" fill="#E07A5F"/>
     <path d="M0 88 C50 74 90 76 130 84 C190 70 250 72 320 84 L320 92 L0 92 Z" fill="#C45C4A"/>
     <rect x="0" y="88" width="320" height="112" fill="#E9C46A"/>
     <ellipse cx="30" cy="100" rx="17" ry="5" fill="#81B29A"/>
     <ellipse cx="30" cy="100" rx="13" ry="3.6" fill="#F4A261"/>
     <ellipse cx="94" cy="100" rx="17" ry="5" fill="#81B29A"/>
     <ellipse cx="94" cy="100" rx="13" ry="3.6" fill="#F4A261"/>
     <ellipse cx="158" cy="100" rx="17" ry="5" fill="#81B29A"/>
     <ellipse cx="158" cy="100" rx="13" ry="3.6" fill="#F4A261"/>
     <ellipse cx="222" cy="100" rx="17" ry="5" fill="#81B29A"/>
     <ellipse cx="222" cy="100" rx="13" ry="3.6" fill="#F4A261"/>
     <ellipse cx="286" cy="100" rx="17" ry="5" fill="#81B29A"/>
     <ellipse cx="286" cy="100" rx="13" ry="3.6" fill="#F4A261"/>
     <ellipse cx="56" cy="126" rx="28" ry="8.5" fill="#81B29A"/>
     <ellipse cx="56" cy="126" rx="22" ry="6.2" fill="#F4A261"/>
     <ellipse cx="160" cy="126" rx="28" ry="8.5" fill="#81B29A"/>
     <ellipse cx="160" cy="126" rx="22" ry="6.2" fill="#F4A261"/>
     <ellipse cx="264" cy="126" rx="28" ry="8.5" fill="#81B29A"/>
     <ellipse cx="264" cy="126" rx="22" ry="6.2" fill="#F4A261"/>
     <ellipse cx="2" cy="170" rx="44" ry="15" fill="#81B29A"/>
     <ellipse cx="2" cy="170" rx="35" ry="11" fill="#F4A261"/>
     <ellipse cx="108" cy="170" rx="44" ry="15" fill="#81B29A"/>
     <ellipse cx="108" cy="170" rx="35" ry="11" fill="#F4A261"/>
     <ellipse cx="214" cy="170" rx="44" ry="15" fill="#81B29A"/>
     <ellipse cx="214" cy="170" rx="35" ry="11" fill="#F4A261"/>
     <ellipse cx="320" cy="170" rx="44" ry="15" fill="#81B29A"/>
     <ellipse cx="320" cy="170" rx="35" ry="11" fill="#F4A261"/>
     <path d="M104 132 L102 121 M108 132 L109 119 M112 132 L116 122 M157 160 L155 148 M161 160 L162 146 M165 160 L169 149 M208 132 L206 121 M212 132 L213 119 M216 132 L220 122" stroke="#C9844A" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["death-valley-sailing-stones", "singing-sand-dunes", "blood-falls-antarctica"],
  vocabulary: [
    {
      id: "fairy-circle",
      term: { en: "fairy circle", vi: "vòng tròn tiên" },
      explanation: {
        en: "A bare, roughly round patch of ground surrounded by a ring of taller grass, found by the million in the Namib Desert.",
        vi: "Một khoảng đất trống gần tròn, viền quanh bởi một vòng cỏ cao hơn, có tới hàng triệu cái ở sa mạc Namib.",
      },
    },
    {
      id: "sand-termite",
      term: { en: "sand termite", vi: "mối cát" },
      explanation: {
        en: "Psammotermes allocerus, a small termite that lives underground in the sandy Namib and feeds on plant material, including grass roots.",
        vi: "Loài mối nhỏ Psammotermes allocerus sống dưới lớp cát ở Namib, ăn các phần của cây, kể cả rễ cỏ.",
      },
    },
    {
      id: "self-organisation",
      term: { en: "self-organisation", vi: "sự tự tổ chức" },
      explanation: {
        en: "When an orderly pattern appears from many simple local interactions, with no plan or leader arranging it.",
        vi: "Khi một trật tự đều đặn tự hình thành từ vô số tương tác nhỏ tại chỗ, không cần ai sắp đặt hay chỉ huy.",
      },
    },
    {
      id: "turing-pattern",
      term: { en: "Turing pattern", vi: "hoa văn Turing" },
      explanation: {
        en: "A pattern of spots, stripes, or gaps that forms on its own when a short-range boost and a longer-range brake interact, as Alan Turing proposed in 1952.",
        vi: "Hoa văn chấm, sọc hay khoảng trống tự hình thành khi một tác động thúc đẩy ở gần và một tác động kìm hãm ở xa hơn tương tác với nhau, như Alan Turing đề xuất năm 1952.",
      },
    },
    {
      id: "ecosystem-engineer",
      term: { en: "ecosystem engineer", vi: "kỹ sư hệ sinh thái" },
      explanation: {
        en: "A living thing that reshapes its surroundings for many other species, like a beaver building a dam.",
        vi: "Sinh vật làm thay đổi môi trường sống của nhiều loài khác, giống như hải ly đắp đập chắn suối.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Scientists have proved that termites make the fairy circles.",
      reality:
        "Termites are one leading explanation, not a proven one. Another team argues that grass competing for scarce water makes the pattern by itself, and some models suggest both could work together. The question is still openly debated.",
    },
    vi: {
      myth: "Các nhà khoa học đã chứng minh mối là thủ phạm tạo ra vòng tròn tiên.",
      reality:
        "Mối là một lời giải thích hàng đầu, nhưng chưa được chứng minh. Một nhóm khác cho rằng chính cỏ tranh nhau chút nước ít ỏi đã tự tạo nên hoa văn, và một số mô hình gợi ý cả hai có thể cùng góp phần. Câu hỏi này vẫn đang được tranh luận sôi nổi.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how are the fairy circles spread across the grassland?",
      choices: [
        "Scattered completely at random",
        "Spaced fairly evenly, each with about six neighbours",
        "Lined up in straight rows like a farm",
      ],
      correctIndex: 1,
      explanation:
        "Seen from above, many fairy circles sit in a near-honeycomb pattern, each surrounded by about six others. That regular spacing is a big clue scientists are still arguing over.",
    },
    vi: {
      question: "Đoán trước: các vòng tròn tiên phân bố trên đồng cỏ ra sao?",
      choices: [
        "Rải rác hoàn toàn ngẫu nhiên",
        "Cách đều nhau khá đẹp, mỗi vòng có chừng sáu vòng bên cạnh",
        "Xếp thẳng hàng như ruộng trồng",
      ],
      correctIndex: 1,
      explanation:
        "Nhìn từ trên cao, nhiều vòng tròn tiên xếp gần giống tổ ong, mỗi vòng được chừng sáu vòng khác bao quanh. Khoảng cách đều đặn ấy là manh mối lớn mà các nhà khoa học vẫn đang tranh luận.",
    },
  },
  coReadPrompts: {
    en: [
      "If you could visit the Namib, what would you look for first to test the termite idea?",
      "Why might plants that are short of water end up spaced out evenly?",
      "Can you think of other patterns in nature that look almost too neat, like a honeycomb or a zebra's stripes?",
    ],
    vi: [
      "Nếu được tới Namib, con sẽ tìm gì đầu tiên để kiểm tra giả thuyết về mối?",
      "Vì sao cây cối thiếu nước lại có thể mọc cách đều nhau?",
      "Con có nghĩ ra hoa văn nào khác trong tự nhiên trông ngăn nắp đến lạ, như tổ ong hay sọc ngựa vằn không?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What makes the fairy circles of the Namib Desert?",
        dek: "In a desert in Africa, grassy plains are dotted with millions of bare, round spots, and nobody is fully sure why.",
        body: "In the Namib Desert, in the country of Namibia, there are wide plains of grass. All over them are bare, round patches of sand, like giant polka dots. Many are bigger than a classroom, and a ring of taller grass grows around each edge. People call them fairy circles, and there are millions of them.\n\nThe strangest part is how neatly they are spread out. Seen from above, each circle has about six neighbours, almost like the holes in a honeycomb. Nobody planted them in that pattern.\n\nScientists have two main ideas. One team says tiny sand termites nibble the grass roots under the ground, so the grass in the middle dies. Another team says the grass makes the pattern itself. Water is so scarce that big grass clumps soak up the water around them, and young grass in the middle dries out. Maybe both are partly right. Grown-up scientists are still arguing, and you can follow the clues too!",
        keyTakeaways: [
          "Fairy circles are bare, round patches ringed by taller grass in the Namib Desert.",
          "They are spaced out surprisingly evenly, a bit like a honeycomb.",
          "Scientists still debate whether termites, thirsty grass, or both make them.",
        ],
        didYouKnow:
          "Fairy circles were also found in Western Australia, on the other side of the world. Scientists reported them in 2016.",
        quiz: {
          question: "What grows around the edge of a fairy circle?",
          choices: ["Mushrooms", "Cactus plants", "A ring of taller grass"],
          correctIndex: 2,
          explanation:
            "The middle of a fairy circle is bare sand, but a ring of taller, thicker grass usually grows around its edge.",
        },
        previewQuestion: "Guess: who or what makes bare circles in the desert grass?",
        tryAtHome: {
          title: "The fair-spacing game",
          materials: ["About 15 coins or buttons", "A tray or a big plate"],
          steps: [
            "Pretend each coin is a thirsty grass clump. It needs its own space to find water.",
            "Place the coins on the tray one at a time. Give each one as much room from all the others as you can.",
            "Now sweep them up and drop all 15 from a little height. Which way looks neater? The careful way is a bit like how fairy circles are spread out.",
          ],
        },
      },
      explorer: {
        title: "Termites or thirsty grass? The fairy circle debate",
        dek: "Two teams of scientists have argued for more than a decade about what clears the bare circles in the Namib grasslands.",
        body: "Fairy circles are bare, roughly round patches of sand, usually a few metres to about 12 metres across, each ringed by taller grass. They are found in a long strip along the inland edge of the Namib Desert, mostly in Namibia, where only a little rain falls each year. The grass there mostly sprouts after rain. A single circle can last for decades, and from above the circles form a surprisingly regular pattern, with each one surrounded by about six others.\n\nThe termite idea comes mainly from Norbert Jürgens, a German ecologist. He found a sand termite, Psammotermes allocerus, at most of the circles he dug into. He argues that the termites eat the roots of young grass and keep the patch bare. Bare soil loses less water to plants, so rain stays stored underground, and that helps the termites survive the dry months.\n\nThe grass idea is led by Stephan Getzin and his colleagues. They argue that when water is scarce, grass clumps compete for it. Bigger clumps at the edge pull water out of the soil with their roots, so grass in the middle wilts and dies. Computer models show that competition like this can create evenly spaced gaps all by itself.\n\nSome scientists think both processes work together. And in 2016 similar circles were reported in Western Australia, giving both camps fresh evidence to argue over.",
        keyTakeaways: [
          "Fairy circles are usually a few metres to about 12 metres across and can last for decades.",
          "The termite idea says sand termites eat grass roots and keep the patch bare.",
          "The grass idea says plants competing for scarce water create evenly spaced gaps by themselves.",
        ],
        didYouKnow:
          "Soil under a fairy circle often holds more water than soil under the grass around it. Both camps agree on that, but they explain it in different ways.",
        quiz: {
          question: "According to the grass-competition idea, what kills the grass in the middle of a circle?",
          choices: [
            "Bigger grass at the edge taking the scarce water",
            "Strong desert winds blowing it away",
            "Hot sunlight reflecting off the sand",
          ],
          correctIndex: 0,
          explanation:
            "In this idea, large grass clumps at the edge pull water from the soil around them, so young grass in the middle dries out.",
        },
        previewQuestion: "Can plants arrange themselves into a pattern without any animal helping?",
        tryAtHome: {
          title: "Cress trays: well watered versus thirsty",
          materials: [
            "Cress or mustard seeds",
            "Two shallow trays or plates",
            "Paper towels or cotton wool",
            "A spoon",
          ],
          steps: [
            "Line both trays with damp paper towels and sprinkle seeds evenly over each one.",
            "Give tray A plenty of water every day. Give tray B only one or two spoonfuls, spread evenly.",
            "After about a week, compare them. Does the thirsty tray grow patchier, with bare spots between clumps?",
            "Real fairy circles take years to form, so your trays are only a rough model of plants competing for water.",
          ],
        },
      },
      adult: {
        title: "The unsolved mystery of Namibia's fairy circles",
        dek: "Millions of evenly spaced bare patches dot the Namib grasslands, and scientists still disagree about what makes them.",
        body: "Head inland from the Namib's coastal dunes and the sand gives way to sparse grassland speckled with bare discs. These fairy circles are mostly about 2 to 12 metres across, some larger, each edged by a ring of taller grass. They number in the millions along a narrow belt on the desert's eastern margin, running roughly from southern Angola through Namibia into north-western South Africa, where yearly rainfall is low, often quoted as somewhere around 50 to 150 millimetres. Seen from the air, the spacing is the most striking part: many circles sit in a near-hexagonal arrangement. Estimates suggest that individual circles persist for several decades.\n\nEarly explanations included gas seeping from below, toxic residues from dead Euphorbia shrubs, and, more playfully, fairies or UFOs. Two serious hypotheses now dominate. In 2013 Norbert Jürgens reported in Science that the sand termite Psammotermes allocerus was present at the great majority of circles he sampled. In his view the termites eat grass roots and clear the patch. The bare soil then works as a water trap: with no plants drawing it up, rain soaks in and stays, sustaining the colony and the lush ring at the edge.\n\nStephan Getzin, working with physicists including Ehud Meron and Hezi Yizhaq, argues instead for self-organisation. In dry places a grass clump helps water soak in close by but drains the soil farther out through its roots. That combination of nearby help and wider competition can produce regularly spaced gaps without any animal. Getzin's team reports grass dying inside circles without signs of termite damage. In 2016 it also described similar circles near Newman in Western Australia, where it saw no link with termites. Other researchers have since tied the Australian patches to termite nests, partly guided by Aboriginal knowledge.\n\nA 2017 model led by Corina Tarnita at Princeton suggested both ideas could hold at once: termite colonies competing for territory might set the large-scale spacing, while grass competition shapes finer patterns. Papers and rebuttals keep appearing. The fair summary is that fairy circles are a real, well-measured pattern with more than one plausible cause.\n\nLocal stories add another layer. The Himba are sometimes said to describe the circles as footprints of gods or ancestral spirits, though such accounts vary and are often retold second hand.",
        keyTakeaways: [
          "Fairy circles form a near-hexagonal pattern of bare patches along the Namib's eastern edge.",
          "Jürgens links them to sand termites, while Getzin and colleagues link them to grass competing for water.",
          "A 2017 model suggests both processes could act together, and the debate remains open.",
        ],
        didYouKnow:
          "The name comes from the fairy rings of European folklore, circles of mushrooms that appear in lawns and meadows.",
        quiz: {
          question: "What does the termite hypothesis say the bare patch does for the termites?",
          choices: [
            "It keeps predators away by reflecting sunlight",
            "It traps rainwater in the soil, helping the colony through dry times",
            "It gives them a flat place to build tall mounds",
          ],
          correctIndex: 1,
          explanation:
            "With no grass drawing water up, rain soaks into the bare patch and stays, which Jürgens argues sustains the termites.",
        },
        previewQuestion: "Why would bare patches in a desert grassland be spaced so evenly?",
      },
      deep_dive: {
        title: "Fairy circles and Turing patterns: termites, self-organisation, or both?",
        dek: "Regular spacing can arise from plants competing for water or from animals competing for territory, so the pattern alone cannot name the cause.",
        body: "In 1952 Alan Turing published The Chemical Basis of Morphogenesis. He showed that two interacting substances that spread at different rates, one boosting itself over short distances and the other suppressing it over longer ones, can turn an even mixture into spots or stripes with no blueprint. Ecologists later found a close analogue in drylands, often called scale-dependent feedback. A patch of vegetation shades the ground and helps rain soak in nearby, which is short-range help, while its roots draw water from a wider zone, which is long-range competition. Models of this kind predict that as rainfall drops, vegetation shifts from even cover to regularly spaced gaps, then to mazes, then to spots, then to bare ground. Fairy circles would be the gap phase, and their near-hexagonal arrangement fits that picture. Studies have also reported circles tending to be larger and sparser where rain is scarcer, as such models expect.\n\nThe termite hypothesis offers its own route to order. Norbert Jürgens reported in 2013 that the sand termite Psammotermes allocerus was found at most circles he examined, and he described the termites as ecosystem engineers. By eating grass roots they create bare patches that store rainwater below ground, a reservoir for the colony. Regular spacing does not rule this out, because neighbouring colonies that fight over territory also tend to settle at even distances, as many ant and termite nests do. Critics reply that termites may be drawn to circles that already exist, and that the presence of termites does not show they made the gap. In a 2022 study, Getzin's group reported that grass sprouting inside circles after rain died within weeks without visible root damage, while soil moisture in the circle fell as the surrounding grass drew it away. Termite proponents counter that root feeding is easy to miss and that sampling methods differ between teams.\n\nA middle path came in 2017 from Corina Tarnita and colleagues, who modelled termite territories and plant self-organisation together. In their model the termites set the large-scale spacing, and vegetation feedback adds finer structure, which could explain why the pattern looks so tidy at more than one scale. Australia complicates things further. Circles reported near Newman in 2016 were first presented as termite-free evidence for self-organisation, but later work, drawing on Aboriginal knowledge, linked them to termite nests. A 2024 study used machine learning on satellite images to flag fairy-circle-like patterns in hundreds of dryland sites worldwide, though other researchers question whether all of them are the same phenomenon.\n\nWhat would settle it? Long-term experiments that keep termites out of some plots, close tracking of circles as they appear and vanish, and root and moisture measurements taken at the moment grass dies would all help. For now the honest answer is that both mechanisms are physically plausible, both have field evidence, and the debate is still active.",
        keyTakeaways: [
          "Turing-style feedback, with short-range help and long-range competition for water, can produce regular gaps in dry grassland.",
          "Termite colonies competing for territory can also produce regular spacing, so the pattern alone cannot identify the cause.",
          "Combined models, Australian finds, and global satellite surveys have widened the debate rather than closing it.",
        ],
        didYouKnow:
          "Turing's idea waited decades for a clean chemical test. Researchers reported convincing Turing patterns in a laboratory reaction around 1990.",
        quiz: {
          question: "Why can't the near-hexagonal spacing of fairy circles settle the debate by itself?",
          choices: [
            "The circles are too small to measure from above",
            "Hexagonal spacing only happens in chemistry, never in nature",
            "Both grass competition and competing termite colonies can produce regular spacing",
          ],
          correctIndex: 2,
          explanation:
            "Plant self-organisation and territorial termite colonies both predict even spacing, so other evidence is needed to tell them apart.",
        },
        previewQuestion: "Can a pattern tell you what made it?",
        openQuestions: [
          "Do sand termites create fairy circles, move into circles that grass competition has already made, or both?",
          "What experiment could cleanly separate termite activity from water competition over the decades a circle lives?",
          "Are the fairy-circle-like patterns found in Australia and elsewhere caused by the same process as those in the Namib?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Điều gì tạo nên những vòng tròn tiên ở sa mạc Namib?",
        dek: "Ở một sa mạc tại châu Phi, đồng cỏ lấm tấm hàng triệu đốm đất trống tròn trịa, và chưa ai biết chắc vì sao.",
        body: "Ở sa mạc Namib, thuộc đất nước Namibia, có những đồng cỏ trải dài tít tắp. Khắp đồng cỏ ấy là những khoảng cát trống tròn tròn, trông như những chấm bi khổng lồ. Nhiều vòng còn rộng hơn cả lớp học của con, và quanh mép mỗi vòng có một viền cỏ mọc cao hơn. Người ta gọi chúng là vòng tròn tiên, và có tới hàng triệu cái.\n\nĐiều lạ nhất là chúng nằm cách nhau đều tăm tắp. Nhìn từ trên cao, mỗi vòng có chừng sáu vòng hàng xóm, gần giống các ô trong tổ ong. Vậy mà chẳng có ai sắp xếp chúng cả.\n\nCác nhà khoa học có hai ý tưởng chính. Một nhóm cho rằng những chú mối cát tí hon gặm rễ cỏ dưới lòng đất, nên cỏ ở giữa chết khô. Nhóm kia lại nói chính cỏ tự tạo ra hoa văn. Nước ở đây hiếm đến mức những bụi cỏ to hút hết nước xung quanh, và cỏ non ở giữa bị khô héo. Biết đâu cả hai đều đúng một phần. Các nhà khoa học vẫn đang tranh luận, và con cũng có thể cùng lần theo manh mối đấy!",
        keyTakeaways: [
          "Vòng tròn tiên là những khoảng đất trống tròn có viền cỏ cao ở sa mạc Namib.",
          "Chúng nằm cách nhau đều đến bất ngờ, hơi giống tổ ong.",
          "Các nhà khoa học vẫn tranh luận thủ phạm là mối, là cỏ khát nước, hay cả hai.",
        ],
        didYouKnow:
          "Người ta còn tìm thấy vòng tròn tiên ở miền Tây nước Úc, tận bên kia Trái Đất. Các nhà khoa học công bố phát hiện này vào năm 2016.",
        quiz: {
          question: "Quanh mép một vòng tròn tiên có gì mọc lên?",
          choices: ["Nấm", "Xương rồng", "Một viền cỏ cao hơn"],
          correctIndex: 2,
          explanation:
            "Giữa vòng tròn tiên là cát trống, nhưng quanh mép thường có một viền cỏ mọc cao và dày hơn.",
        },
        previewQuestion: "Đoán xem: ai hay cái gì đã tạo ra những vòng tròn trống giữa đồng cỏ sa mạc?",
        tryAtHome: {
          title: "Trò chơi chia chỗ cho công bằng",
          materials: ["Khoảng 15 đồng xu hoặc cúc áo", "Một cái khay hoặc đĩa lớn"],
          steps: [
            "Hãy tưởng tượng mỗi đồng xu là một bụi cỏ đang khát. Bụi cỏ nào cũng cần một khoảng riêng để tìm nước.",
            "Lần lượt đặt từng đồng xu lên khay, sao cho đồng nào cũng cách xa các đồng khác nhiều nhất có thể.",
            "Giờ gom lại rồi thả cả 15 đồng xu từ trên cao xuống một chút. Cách nào trông ngăn nắp hơn? Cách đặt cẩn thận hơi giống kiểu các vòng tròn tiên trải ra trên đồng cỏ.",
          ],
        },
      },
      explorer: {
        title: "Mối hay cỏ khát nước? Cuộc tranh luận về vòng tròn tiên",
        dek: "Hai nhóm nhà khoa học đã tranh luận hơn mười năm xem điều gì dọn sạch những vòng tròn trống trên đồng cỏ Namib.",
        body: "Vòng tròn tiên là những khoảng cát trống gần tròn, thường rộng từ vài mét tới khoảng 12 mét, mỗi vòng có một viền cỏ cao bao quanh. Chúng nằm trên một dải dài dọc rìa phía trong của sa mạc Namib, chủ yếu ở Namibia, nơi mỗi năm chỉ có chút ít mưa. Cỏ ở đó phần lớn chỉ nảy mầm sau mưa. Một vòng tròn có thể tồn tại hàng chục năm, và nhìn từ trên cao, chúng tạo thành một hoa văn đều đặn đến bất ngờ, mỗi vòng có chừng sáu vòng khác bao quanh.\n\nGiả thuyết về mối chủ yếu đến từ Norbert Jürgens, một nhà sinh thái học người Đức. Ông tìm thấy loài mối cát Psammotermes allocerus ở phần lớn các vòng tròn mà ông đào lên. Theo ông, mối ăn rễ cỏ non và giữ cho khoảng đất luôn trống. Đất trống không bị cây hút mất nước, nên nước mưa được giữ lại dưới lòng đất, giúp đàn mối sống qua những tháng khô hạn.\n\nGiả thuyết về cỏ do Stephan Getzin và các đồng nghiệp dẫn dắt. Họ cho rằng khi nước khan hiếm, các bụi cỏ phải tranh nhau từng giọt. Những bụi to ở mép dùng rễ hút nước khỏi đất, nên cỏ ở giữa héo rồi chết. Các mô hình máy tính cho thấy kiểu cạnh tranh này tự nó có thể tạo ra những khoảng trống cách đều nhau.\n\nMột số nhà khoa học nghĩ rằng cả hai quá trình cùng diễn ra. Năm 2016, những vòng tròn tương tự được phát hiện ở miền Tây nước Úc, mang đến thêm bằng chứng mới để cả hai phe tiếp tục tranh luận.",
        keyTakeaways: [
          "Vòng tròn tiên thường rộng từ vài mét tới khoảng 12 mét và có thể tồn tại hàng chục năm.",
          "Giả thuyết về mối cho rằng mối cát ăn rễ cỏ và giữ cho khoảng đất trống trơn.",
          "Giả thuyết về cỏ cho rằng cây tranh nhau chút nước hiếm hoi sẽ tự tạo ra những khoảng trống cách đều.",
        ],
        didYouKnow:
          "Đất bên dưới một vòng tròn tiên thường giữ nhiều nước hơn đất dưới đám cỏ xung quanh. Cả hai phe đều đồng ý điều này, nhưng mỗi phe giải thích một kiểu.",
        quiz: {
          question: "Theo giả thuyết cỏ cạnh tranh, điều gì làm cỏ ở giữa vòng tròn chết?",
          choices: [
            "Những bụi cỏ to ở mép giành mất chút nước hiếm hoi",
            "Gió sa mạc thổi bay cỏ đi",
            "Nắng nóng phản chiếu từ mặt cát",
          ],
          correctIndex: 0,
          explanation:
            "Theo giả thuyết này, các bụi cỏ lớn ở mép hút nước từ phần đất xung quanh, nên cỏ non ở giữa bị khô héo.",
        },
        previewQuestion: "Cây cỏ có thể tự xếp thành hoa văn mà không cần con vật nào giúp không?",
        tryAtHome: {
          title: "Khay rau mầm: đủ nước và thiếu nước",
          materials: [
            "Hạt rau mầm cải hoặc hạt mù tạt",
            "Hai cái khay hoặc đĩa nông",
            "Giấy ăn hoặc bông gòn",
            "Một cái thìa",
          ],
          steps: [
            "Lót giấy ăn ẩm vào cả hai khay rồi rắc hạt thật đều lên mỗi khay.",
            "Mỗi ngày tưới thật nhiều nước cho khay A. Khay B chỉ được một hai thìa nước, rải đều.",
            "Sau khoảng một tuần, so sánh hai khay. Khay thiếu nước có mọc lổ đổ hơn, với những chỗ trống giữa các khóm không?",
            "Vòng tròn tiên thật cần nhiều năm mới hình thành, nên khay của con chỉ là mô hình phỏng chừng về chuyện cây tranh nhau nước.",
          ],
        },
      },
      adult: {
        title: "Bí ẩn chưa có lời giải của vòng tròn tiên ở Namibia",
        dek: "Hàng triệu khoảng đất trống cách đều nhau lốm đốm trên đồng cỏ Namib, và giới khoa học vẫn chưa thống nhất điều gì tạo ra chúng.",
        body: "Đi sâu vào đất liền từ những đụn cát ven biển Namib, cát dần nhường chỗ cho đồng cỏ thưa lấm tấm những đĩa đất trống. Những vòng tròn tiên này phần lớn rộng khoảng 2 đến 12 mét, có vòng còn lớn hơn, và mép mỗi vòng có một viền cỏ cao. Chúng có tới hàng triệu cái, trải dọc một dải hẹp ở rìa phía đông sa mạc, đại khái từ miền nam Angola qua Namibia tới tây bắc Nam Phi, nơi lượng mưa hằng năm rất thấp, thường được nêu vào khoảng 50 đến 150 milimét. Nhìn từ trên không, điều gây ấn tượng nhất là cách chúng giãn cách: nhiều vòng xếp gần thành mạng lục giác. Theo các ước tính, mỗi vòng có thể tồn tại vài chục năm.\n\nNhững lời giải thích ban đầu gồm khí bốc lên từ lòng đất, chất độc còn sót lại từ những bụi cây Euphorbia đã chết, và, theo kiểu đùa vui, là tiên hay UFO. Ngày nay có hai giả thuyết nghiêm túc chiếm ưu thế. Năm 2013, Norbert Jürgens công bố trên tạp chí Science rằng loài mối cát Psammotermes allocerus có mặt ở tuyệt đại đa số các vòng tròn ông lấy mẫu. Theo ông, mối ăn rễ cỏ và dọn trống khoảng đất. Phần đất trống khi ấy thành một cái bẫy nước: không còn cây hút lên, nước mưa thấm xuống và đọng lại, nuôi sống đàn mối và cả viền cỏ tốt tươi ở mép.\n\nStephan Getzin, cùng các nhà vật lý như Ehud Meron và Hezi Yizhaq, thì cho rằng đây là hiện tượng tự tổ chức. Ở nơi khô hạn, một bụi cỏ giúp nước thấm xuống đất ngay sát bên nó, nhưng bộ rễ lại rút cạn nước ở vùng xa hơn. Sự kết hợp giữa nâng đỡ ở gần và cạnh tranh ở xa ấy có thể tạo ra những khoảng trống cách đều mà không cần con vật nào. Nhóm của Getzin ghi nhận cỏ chết bên trong vòng tròn mà không thấy dấu vết mối gặm. Năm 2016, nhóm còn mô tả những vòng tròn tương tự gần thị trấn Newman ở miền Tây nước Úc, nơi họ không thấy mối liên hệ nào với mối. Về sau, những nhà nghiên cứu khác lại gắn các khoảng trống ở Úc với tổ mối, một phần nhờ tri thức của người Thổ dân bản địa.\n\nMột mô hình năm 2017 do Corina Tarnita ở Đại học Princeton dẫn dắt gợi ý rằng cả hai ý tưởng có thể cùng đúng: các đàn mối tranh giành lãnh thổ quyết định khoảng cách ở quy mô lớn, còn sự cạnh tranh của cỏ tạo nên các chi tiết nhỏ hơn. Các bài báo và bài phản bác vẫn liên tục xuất hiện. Nói cho công bằng, vòng tròn tiên là một hoa văn có thật, được đo đạc kỹ, và có hơn một nguyên nhân khả dĩ.\n\nNhững câu chuyện bản địa thêm vào một lớp nghĩa khác. Người ta đôi khi kể rằng người Himba xem các vòng tròn là dấu chân của thần linh hay linh hồn tổ tiên, dù các lời kể khác nhau và thường được thuật lại qua người khác.",
        keyTakeaways: [
          "Vòng tròn tiên tạo thành mạng gần lục giác gồm những khoảng đất trống dọc rìa phía đông sa mạc Namib.",
          "Jürgens gắn chúng với mối cát, còn Getzin và cộng sự gắn chúng với cỏ cạnh tranh nguồn nước.",
          "Một mô hình năm 2017 gợi ý cả hai quá trình có thể cùng tác động, và cuộc tranh luận vẫn còn bỏ ngỏ.",
        ],
        didYouKnow:
          "Cái tên này bắt nguồn từ những vòng tiên trong truyện dân gian châu Âu, tức các vòng nấm mọc thành hình tròn trên bãi cỏ và đồng cỏ.",
        quiz: {
          question: "Theo giả thuyết về mối, khoảng đất trống mang lại lợi ích gì cho đàn mối?",
          choices: [
            "Phản chiếu ánh nắng để xua đuổi kẻ săn mồi",
            "Giữ nước mưa trong đất, giúp đàn mối vượt qua mùa khô",
            "Tạo mặt bằng phẳng để mối xây gò cao",
          ],
          correctIndex: 1,
          explanation:
            "Không còn cỏ hút nước lên, mưa thấm vào khoảng đất trống và đọng lại, và Jürgens cho rằng chính nguồn nước ấy nuôi sống đàn mối.",
        },
        previewQuestion: "Vì sao những khoảng đất trống trên đồng cỏ sa mạc lại cách nhau đều đến vậy?",
      },
      deep_dive: {
        title: "Vòng tròn tiên và hoa văn Turing: mối, tự tổ chức hay cả hai?",
        dek: "Khoảng cách đều đặn có thể sinh ra từ cây tranh nước hoặc từ động vật tranh lãnh thổ, nên riêng hoa văn chưa đủ để chỉ ra thủ phạm.",
        body: "Năm 1952, Alan Turing công bố bài báo Cơ sở hóa học của sự phát sinh hình thái. Ông chỉ ra rằng hai chất tương tác và lan tỏa với tốc độ khác nhau, một chất tự khuếch đại ở khoảng cách ngắn còn chất kia kìm hãm nó ở khoảng cách xa hơn, có thể biến một hỗn hợp đồng đều thành những chấm hay sọc mà không cần bản thiết kế nào. Về sau, các nhà sinh thái học tìm thấy một hiện tượng tương tự ở vùng khô hạn, thường gọi là phản hồi phụ thuộc quy mô. Một đám thực vật che bóng mặt đất và giúp nước mưa thấm xuống ngay cạnh nó, đó là sự nâng đỡ tầm gần, trong khi rễ của nó hút nước từ một vùng rộng hơn, đó là sự cạnh tranh tầm xa. Các mô hình kiểu này dự đoán rằng khi lượng mưa giảm dần, thảm thực vật chuyển từ phủ kín đều sang những khoảng trống cách đều, rồi thành mê cung, rồi thành các đốm, cuối cùng là đất trống. Vòng tròn tiên sẽ ứng với pha khoảng trống, và cách xếp gần lục giác của chúng khớp với bức tranh đó. Một số nghiên cứu cũng ghi nhận vòng tròn có xu hướng lớn hơn và thưa hơn ở nơi ít mưa hơn, đúng như các mô hình ấy dự kiến.\n\nGiả thuyết về mối cũng có con đường riêng dẫn tới trật tự. Năm 2013, Norbert Jürgens báo cáo rằng loài mối cát Psammotermes allocerus có mặt ở phần lớn các vòng tròn ông khảo sát, và ông mô tả chúng là những kỹ sư hệ sinh thái. Bằng cách ăn rễ cỏ, mối tạo ra những khoảng đất trống trữ nước mưa dưới lòng đất, thành kho nước cho cả đàn. Khoảng cách đều đặn không loại trừ khả năng này, vì các đàn mối láng giềng tranh giành lãnh thổ cũng có xu hướng định cư cách đều nhau, như tổ của nhiều loài kiến và mối. Những người phản biện đáp rằng mối có thể chỉ kéo đến những vòng tròn đã có sẵn, và việc mối có mặt chưa chứng tỏ chúng tạo ra khoảng trống. Trong một nghiên cứu năm 2022, nhóm của Getzin cho biết cỏ nảy mầm bên trong vòng tròn sau mưa đã chết trong vòng vài tuần mà không thấy rễ bị tổn hại, trong khi độ ẩm đất trong vòng giảm dần vì cỏ xung quanh hút mất. Phe ủng hộ giả thuyết mối phản bác rằng dấu vết mối ăn rễ rất dễ bị bỏ sót, và cách lấy mẫu của các nhóm cũng khác nhau.\n\nMột hướng dung hòa xuất hiện năm 2017, khi Corina Tarnita và cộng sự mô phỏng lãnh thổ của mối cùng với sự tự tổ chức của thực vật. Trong mô hình của họ, mối quyết định khoảng cách ở quy mô lớn, còn phản hồi của thảm cỏ thêm vào cấu trúc chi tiết hơn, điều có thể giải thích vì sao hoa văn trông ngăn nắp ở nhiều quy mô khác nhau. Nước Úc khiến mọi chuyện thêm rối. Những vòng tròn gần Newman, công bố năm 2016, lúc đầu được đưa ra như bằng chứng cho sự tự tổ chức mà không có mối, nhưng nghiên cứu sau đó, dựa trên tri thức của người Thổ dân, lại gắn chúng với tổ mối. Một nghiên cứu năm 2024 dùng học máy quét ảnh vệ tinh và đánh dấu các hoa văn giống vòng tròn tiên ở hàng trăm điểm khô hạn khắp thế giới, dù nhiều nhà nghiên cứu khác còn nghi ngờ liệu tất cả có phải cùng một hiện tượng hay không.\n\nVậy điều gì có thể phân xử? Những thí nghiệm dài hạn ngăn mối khỏi một số ô đất, theo dõi sát các vòng tròn khi chúng xuất hiện và biến mất, và đo rễ cùng độ ẩm đúng lúc cỏ chết đều sẽ có ích. Hiện tại, câu trả lời trung thực là cả hai cơ chế đều hợp lý về mặt vật lý, đều có bằng chứng thực địa, và cuộc tranh luận vẫn đang tiếp diễn.",
        keyTakeaways: [
          "Phản hồi kiểu Turing, gồm nâng đỡ tầm gần và cạnh tranh nước tầm xa, có thể tạo ra những khoảng trống đều đặn trên đồng cỏ khô.",
          "Các đàn mối tranh giành lãnh thổ cũng có thể tạo ra khoảng cách đều, nên riêng hoa văn không xác định được nguyên nhân.",
          "Mô hình kết hợp, phát hiện ở Úc và các khảo sát vệ tinh toàn cầu đã mở rộng cuộc tranh luận thay vì khép lại nó.",
        ],
        didYouKnow:
          "Ý tưởng của Turing phải chờ hàng chục năm mới có phép thử hóa học rõ ràng. Phải tới khoảng năm 1990, các nhà nghiên cứu mới công bố những hoa văn Turing thuyết phục trong một phản ứng ở phòng thí nghiệm.",
        quiz: {
          question: "Vì sao riêng cách xếp gần lục giác của vòng tròn tiên chưa thể kết thúc cuộc tranh luận?",
          choices: [
            "Các vòng tròn quá nhỏ để đo từ trên cao",
            "Mạng lục giác chỉ có trong hóa học, không bao giờ có trong tự nhiên",
            "Cả cỏ cạnh tranh lẫn các đàn mối tranh lãnh thổ đều có thể tạo ra khoảng cách đều",
          ],
          correctIndex: 2,
          explanation:
            "Sự tự tổ chức của thực vật và lãnh thổ của các đàn mối đều dự đoán khoảng cách đều nhau, nên cần thêm bằng chứng khác để phân biệt.",
        },
        previewQuestion: "Một hoa văn có thể cho ta biết ai đã tạo ra nó không?",
        openQuestions: [
          "Mối cát tạo ra vòng tròn tiên, dọn đến những vòng tròn mà cỏ cạnh tranh đã tạo sẵn, hay cả hai?",
          "Thí nghiệm nào có thể tách bạch hoạt động của mối với sự tranh nước trong suốt hàng chục năm tồn tại của một vòng tròn?",
          "Những hoa văn giống vòng tròn tiên ở Úc và nơi khác có hình thành theo cùng một cơ chế như ở Namib không?",
        ],
      },
    },
  },
});
