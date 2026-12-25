import { defineTopic, svg } from "../../define.ts";

export const howPlantsEatSunlight = defineTopic({
  slug: "how-plants-eat-sunlight",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="42" cy="38" r="34" fill="#FFE9A8" opacity="0.6"/>
     <circle cx="42" cy="38" r="22" fill="#F6C453"/>
     <path d="M66 48 L104 66 M58 58 L92 88 M70 36 L112 44" stroke="#F6C453" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 7"/>
     <path d="M0 158 Q80 146 160 154 Q240 162 320 150 L320 200 L0 200 Z" fill="#7A5538"/>
     <path d="M0 158 Q80 146 160 154 Q240 162 320 150 L320 157 Q240 169 160 161 Q80 153 0 165 Z" fill="#6BA547"/>
     <path d="M128 156 Q124 172 106 180 M128 158 Q128 178 126 194 M130 158 Q140 174 154 180 M117 172 Q112 182 114 190 M142 172 Q148 184 146 192" stroke="#E8D3B0" stroke-width="3" fill="none" stroke-linecap="round"/>
     <circle cx="98" cy="186" r="3.5" fill="#4CC9F0"/><circle cx="135" cy="190" r="3.5" fill="#4CC9F0"/><circle cx="162" cy="187" r="3.5" fill="#4CC9F0"/><circle cx="84" cy="176" r="2.5" fill="#4CC9F0"/>
     <path d="M128 158 Q124 118 132 66" stroke="#3E8E41" stroke-width="7" fill="none" stroke-linecap="round"/>
     <path d="M128 152 Q125 118 131 76" stroke="#4CC9F0" stroke-width="2.2" fill="none" stroke-dasharray="4 5"/>
     <path d="M127 128 Q92 134 66 108 Q100 92 127 128 Z" fill="#58B04C"/>
     <path d="M127 128 Q98 118 72 109" stroke="#2F7D32" stroke-width="1.6" fill="none"/>
     <path d="M130 84 Q100 82 88 54 Q124 50 130 84 Z" fill="#6CC25B"/>
     <path d="M130 84 Q114 68 93 57" stroke="#2F7D32" stroke-width="1.6" fill="none"/>
     <path d="M132 68 Q128 40 148 24 Q164 48 132 68 Z" fill="#7FCF6A"/>
     <path d="M132 66 Q140 46 147 29" stroke="#2F7D32" stroke-width="1.6" fill="none"/>
     <path d="M127 116 Q150 84 192 98 Q168 130 127 116 Z" fill="#58B04C"/>
     <path d="M127 116 Q158 108 187 99" stroke="#2F7D32" stroke-width="1.6" fill="none"/>
     <path d="M176 92 L206 58 M176 110 L214 126" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="3 4"/>
     <circle cx="172" cy="101" r="9" fill="none" stroke="#FFFFFF" stroke-width="2"/>
     <circle cx="248" cy="86" r="54" fill="#DDF2C4" stroke="#FFFFFF" stroke-width="5"/>
     <path d="M206 66 Q248 44 290 66 L290 76 Q248 54 206 76 Z" fill="#A9D977"/>
     <g fill="#3E9B45"><ellipse cx="222" cy="86" rx="13" ry="7.5"/><ellipse cx="254" cy="78" rx="13" ry="7.5"/><ellipse cx="278" cy="94" rx="11" ry="7"/><ellipse cx="236" cy="108" rx="13" ry="7.5"/></g>
     <path d="M214 86 h16 M217 82.5 h10 M246 78 h16 M249 74.5 h10 M271 94 h14 M228 108 h16 M231 104.5 h10" stroke="#BFE59A" stroke-width="1.6"/>
     <g fill="#FFFFFF" stroke="#E08E45" stroke-width="2.2"><path d="M259 98 l7 4 v8 l-7 4 l-7 -4 v-8 Z"/><path d="M242 88 l5 3 v6 l-5 3 l-5 -3 v-6 Z"/></g>
     <path d="M224 129 Q232 121 240 128 M256 128 Q264 121 272 128" stroke="#2F7D32" stroke-width="5" fill="none" stroke-linecap="round"/>
     <path d="M250 160 L249 124 M244 131 L249 122 L255 131" stroke="#5B6B7A" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <g><circle cx="262" cy="150" r="4.5" fill="#5B6B7A"/><circle cx="255.5" cy="150" r="3.3" fill="#E76F51"/><circle cx="268.5" cy="150" r="3.3" fill="#E76F51"/><circle cx="236" cy="152" r="4.5" fill="#5B6B7A"/><circle cx="229.5" cy="152" r="3.3" fill="#E76F51"/><circle cx="242.5" cy="152" r="3.3" fill="#E76F51"/></g>
     <path d="M288 60 Q300 42 298 22 M291 28 L298 19 L304 29" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <g fill="#E76F51"><circle cx="282" cy="24" r="3.6"/><circle cx="288" cy="24" r="3.6"/><circle cx="307" cy="44" r="3.6"/><circle cx="313" cy="44" r="3.6"/><circle cx="270" cy="14" r="3.6"/><circle cx="276" cy="14" r="3.6"/></g>`,
    "#9AD4EE",
  ),
  relatedSlugs: ["why-leaves-change-color", "how-mushrooms-connect-forests", "why-the-sun-shines"],
  vocabulary: [
    {
      id: "photosynthesis",
      term: { en: "photosynthesis", vi: "quang hợp" },
      explanation: {
        en: "The way plants, algae and some bacteria use light to turn water and carbon dioxide into sugar.",
        vi: "Cách cây, tảo và một số vi khuẩn dùng ánh sáng để biến nước và carbon dioxide thành đường.",
      },
    },
    {
      id: "chlorophyll",
      term: { en: "chlorophyll", vi: "diệp lục" },
      explanation: {
        en: "The green pigment in leaves that catches light, mainly blue and red.",
        vi: "Chất màu xanh lục trong lá, chuyên bắt ánh sáng, chủ yếu là ánh sáng xanh lam và đỏ.",
      },
    },
    {
      id: "chloroplast",
      term: { en: "chloroplast", vi: "lục lạp" },
      explanation: {
        en: "A tiny green part inside a plant cell where photosynthesis happens.",
        vi: "Bộ phận nhỏ màu xanh trong tế bào thực vật, nơi diễn ra quang hợp.",
      },
    },
    {
      id: "stomata",
      term: { en: "stomata", vi: "khí khổng" },
      explanation: {
        en: "Tiny openings, mostly on the underside of a leaf, that let gases in and out.",
        vi: "Những lỗ tí hon, phần lớn ở mặt dưới lá, cho khí đi vào và đi ra.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Plants get their food from the soil.",
      reality: "Soil gives water and small amounts of minerals. Plants make their food, sugar, in their green parts from water, carbon dioxide and light.",
    },
    vi: {
      myth: "Cây lấy thức ăn từ đất.",
      reality: "Đất chỉ cho nước và một ít muối khoáng. Thức ăn của cây là đường, do các phần xanh tự làm ra từ nước, carbon dioxide và ánh sáng.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: a willow grows in a pot for five years and gains 74 kg. How much dry soil is missing from the pot?",
      choices: ["About 74 kg", "About 30 kg", "Less than 1 kg"],
      correctIndex: 2,
      explanation: "In Jan Baptist van Helmont's famous test, only about 57 grams of soil went missing. The tree was built from water and air.",
    },
    vi: {
      question: "Đoán trước: một cây liễu trồng trong chậu suốt năm năm, nặng thêm 74 kg. Đất khô trong chậu vơi đi bao nhiêu?",
      choices: ["Khoảng 74 kg", "Khoảng 30 kg", "Chưa đến 1 kg"],
      correctIndex: 2,
      explanation: "Trong thí nghiệm nổi tiếng của Jan Baptist van Helmont, đất chỉ vơi khoảng 57 gam. Cây được tạo nên từ nước và không khí.",
    },
  },
  coReadPrompts: {
    en: [
      "Look at your dinner. Which foods came straight from a plant, and which came from an animal that ate plants?",
      "Why do you think most leaves are flat and thin?",
      "What would happen to animals if every plant stopped making sugar?",
    ],
    vi: [
      "Nhìn mâm cơm tối nay. Món nào đến thẳng từ cây, món nào đến từ con vật ăn cây?",
      "Theo con, vì sao phần lớn lá cây lại mỏng và dẹt?",
      "Nếu mọi cây cối đều ngừng làm ra đường, các con vật sẽ ra sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do plants eat sunlight?",
        dek: "A leaf is a tiny kitchen. It makes sugar from water and air, and sunlight is the stove.",
        body: "A plant has no mouth and no lunch box. It makes its own food!\n\nEach green leaf is like a kitchen. Water comes up from the roots. A gas called carbon dioxide comes in through tiny holes in the leaf. Then sunlight gives the power to turn them into sugar.\n\nThe plant uses the sugar to grow leaves, stems and fruit. When the cooking is done, some oxygen is left over. The leaf lets it out, and you can breathe it in. Thank you, leaf!",
        keyTakeaways: ["Green leaves make sugar for the plant.", "They need sunlight, water and carbon dioxide.", "Leaves let out oxygen, which we breathe."],
        didYouKnow: "A banana's sweetness began as sunshine, water and air.",
        quiz: {
          question: "What gives a leaf the power to make sugar?",
          choices: ["Sunlight", "Wind", "Worms"],
          correctIndex: 0,
          explanation: "Sunlight is the power for the leaf's kitchen.",
        },
        previewQuestion: "Guess: what does a plant have for lunch?",
        tryAtHome: {
          title: "See a leaf bubble",
          materials: ["A fresh green leaf", "A clear cup of water", "A small stone", "A sunny place"],
          steps: ["Put the leaf in the water. Use the stone to hold it down.", "Leave the cup in bright sun for an hour.", "Look closely. Tiny bubbles sit on the leaf. Some of that gas is oxygen the leaf has made."],
        },
      },
      explorer: {
        title: "The factory inside a leaf",
        dek: "Leaves catch light with chlorophyll and use it to turn water and carbon dioxide into sugar.",
        body: "Animals must find food. Plants build it, using a process called photosynthesis.\n\nThe work happens in tiny green parts of the cell called chloroplasts. They hold chlorophyll, a pigment that soaks up mostly blue and red light. It uses less of the green light, and some of that bounces to your eyes. That is why leaves look green.\n\nTwo raw materials go in. Roots pull water from the soil. Carbon dioxide enters through small openings called stomata, mostly on the underside of the leaf. The energy of light splits the water and helps join its hydrogen to carbon dioxide. The result is sugar. The oxygen from the water is released into the air.\n\nSo what is a tree made of? Its dry wood is mostly carbon and oxygen that came from carbon dioxide. Soil supplies minerals such as nitrogen and potassium. They are vital, but they add little weight.",
        keyTakeaways: ["Photosynthesis happens in chloroplasts.", "Chlorophyll absorbs mostly blue and red light, so leaves look green.", "Most of a tree's dry weight comes from air, not soil."],
        didYouKnow: "Roughly half of the oxygen made on Earth comes from the ocean, mainly from drifting plankton.",
        quiz: {
          question: "Where does the oxygen released by a leaf come from?",
          choices: ["From minerals in soil", "From water", "From chlorophyll"],
          correctIndex: 1,
          explanation: "Light energy splits water, and the oxygen in it is set free.",
        },
        previewQuestion: "If a tree isn't made of soil, what is it made of?",
        tryAtHome: {
          title: "Cover part of a leaf",
          materials: ["A potted plant with big leaves", "A strip of dark paper", "Two paper clips", "A sunny window"],
          steps: ["Clip the dark paper over part of one leaf, on both sides.", "Leave the plant in the window and water it as usual for one to two weeks.", "Take off the paper and compare the colors. The covered part often looks paler, because a leaf needs light to keep its chlorophyll."],
        },
      },
      adult: {
        title: "Photosynthesis: how light becomes lunch",
        dek: "Nearly every meal begins with a leaf or an alga storing sunlight in the bonds of sugar.",
        body: "Photosynthesis is how plants, algae and some bacteria turn light energy into chemical energy. The usual summary is short: carbon dioxide and water go in, and sugar and oxygen come out. Behind it lie dozens of steps in two linked stages.\n\nIn the first stage, chlorophyll in the membranes of the chloroplast absorbs light. That energy splits water, releases oxygen and charges two carrier molecules, ATP and NADPH. In the second, the Calvin cycle, the leaf spends those carriers to build sugar from carbon dioxide. This stage doesn't use light directly, but it depends on the supplies that light has just made.\n\nThis answers an old puzzle. In the 1600s Jan Baptist van Helmont grew a willow in a tub for five years. The tree gained about 74 kg, while the soil lost only about 57 grams. He concluded that the tree was made of water. He was half right. He couldn't know that air supplied the carbon, which makes up about 45 percent of a plant's dry weight.\n\nThe process isn't very efficient. Plants usually store around 3 to 6 percent of the light energy they receive, and often less. Even so, it feeds almost every ecosystem. Coal and oil are ancient sunlight too, stored by photosynthesis long ago.",
        keyTakeaways: ["Light reactions make ATP and NADPH, and the Calvin cycle uses them to build sugar.", "Carbon from the air makes up about 45 percent of a plant's dry weight.", "Plants store only a few percent of the light energy they receive."],
        didYouKnow: "The sea slug Elysia chlorotica keeps chloroplasts from the algae it eats and is reported to live for months with their help.",
        quiz: {
          question: "What did van Helmont's willow test miss?",
          choices: ["That trees need water", "That soil has minerals", "That air supplies carbon"],
          correctIndex: 2,
          explanation: "He credited water alone, because carbon dioxide's part was still unknown.",
        },
        previewQuestion: "How can a tree gain 74 kg while its soil loses only a few spoonfuls?",
      },
      deep_dive: {
        title: "From photons to G3P: the working parts of photosynthesis",
        dek: "Light reactions make short-lived energy carriers. The Calvin cycle turns them into lasting carbon bonds, with an enzyme that sometimes picks the wrong gas.",
        body: "In plants, photosynthesis takes place in chloroplasts, organelles descended from free-living cyanobacteria. Each has stacks of membranes called thylakoids, surrounded by a fluid, the stroma. The two stages of photosynthesis are divided between them.\n\nIn the thylakoid membrane, chlorophyll absorbs light and passes excited electrons along a chain of proteins. The missing electrons are replaced by splitting water, which releases oxygen gas. The electron flow yields NADPH and drives the production of ATP. Both are short-lived, so their energy must soon be moved into something more stable.\n\nThat happens in the stroma, in the Calvin cycle. The enzyme RuBisCO attaches carbon dioxide to a five-carbon sugar, RuBP. ATP and NADPH then reduce the products, and most of the material is recycled to regenerate RuBP. Three turns give one three-carbon sugar, G3P. Six turns supply enough carbon for one glucose. The old name \"dark reactions\" misleads, because the cycle depends on fresh products of the light reactions.\n\nRuBisCO has a flaw. It can also react with oxygen, which starts a wasteful process called photorespiration. C4 plants, including maize and sugarcane, reduce it by first fixing carbon dioxide with another enzyme and then releasing it beside RuBisCO in separate cells. Only about 3 percent of plant species work this way, yet the trait evolved in more than sixty lineages.\n\nOverall efficiency is modest. Typical estimates run from 3 to 6 percent, and measured values range from 0.1 to 8 percent depending on light, temperature and carbon dioxide. Most absorbed energy that isn't used leaves as heat, and 1 to 2 percent leaves as faint red fluorescence. Researchers use that glow to measure how well a leaf is working.\n\nThe history is less certain. Photosynthesis may have begun around 3.4 billion years ago, but the earliest evidence is debated. The oxygen-making kind became important later, and it changed the atmosphere for good.",
        keyTakeaways: ["Water supplies the electrons, and its oxygen is released as gas.", "RuBisCO fixes carbon dioxide, and three turns of the cycle yield one G3P.", "C4 plants concentrate carbon dioxide around RuBisCO to limit photorespiration."],
        didYouKnow: "Melvin Calvin received the 1961 Nobel Prize in Chemistry for tracing the carbon path, using radioactive carbon-14 in algae.",
        quiz: {
          question: "Why do C4 plants lose less to photorespiration?",
          choices: ["They concentrate carbon dioxide near RuBisCO", "They have no RuBisCO", "They split carbon dioxide in place of water"],
          correctIndex: 0,
          explanation: "A first enzyme captures carbon dioxide, which is then released in cells where RuBisCO works.",
        },
        previewQuestion: "Why would a plant need an extra carbon dioxide pump?",
        openQuestions: [
          "Can crops such as rice be given C4 traits, and would their harvests really rise?",
          "When exactly did oxygen-producing photosynthesis first appear?",
          "How much could plant efficiency improve without costs elsewhere in the plant?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Cây ăn ánh nắng như thế nào?",
        dek: "Mỗi chiếc lá là một căn bếp tí hon. Lá làm ra đường từ nước và không khí, còn ánh nắng là bếp lửa.",
        body: "Cây không có miệng, cũng chẳng có hộp cơm trưa. Vậy mà cây tự làm được thức ăn đấy!\n\nMỗi chiếc lá xanh giống như một căn bếp. Nước đi từ rễ lên. Một chất khí tên là carbon dioxide (khí cacbonic) chui vào qua những lỗ bé xíu trên lá. Rồi ánh nắng cho năng lượng để biến chúng thành đường.\n\nCây dùng đường để mọc thêm lá, thân và quả. Nấu xong, lá còn dư khí oxygen (khí oxy) nên thả ra ngoài, và bạn hít vào để thở. Cảm ơn lá nhé!",
        keyTakeaways: ["Lá xanh làm ra đường để nuôi cây.", "Lá cần ánh nắng, nước và khí carbon dioxide.", "Lá thả ra khí oxygen cho chúng mình thở."],
        didYouKnow: "Vị ngọt của quả chuối bắt đầu từ nắng, nước và không khí.",
        quiz: {
          question: "Thứ gì cho lá năng lượng để làm ra đường?",
          choices: ["Ánh nắng", "Gió", "Con giun"],
          correctIndex: 0,
          explanation: "Ánh nắng là nguồn năng lượng cho căn bếp của lá.",
        },
        previewQuestion: "Đoán xem: bữa trưa của cây có món gì?",
        tryAtHome: {
          title: "Xem lá nhả bong bóng",
          materials: ["Một chiếc lá xanh vừa hái", "Một cốc nước trong", "Một viên sỏi nhỏ", "Một chỗ có nắng"],
          steps: ["Thả lá vào cốc nước, dùng viên sỏi chặn cho lá chìm.", "Để cốc ngoài nắng khoảng một giờ.", "Nhìn thật gần nhé. Có những bong bóng tí hon bám trên lá. Một phần khí trong đó là oxygen do lá làm ra."],
        },
      },
      explorer: {
        title: "Nhà máy bên trong chiếc lá",
        dek: "Lá bắt ánh sáng bằng diệp lục, rồi dùng nó để biến nước và carbon dioxide thành đường.",
        body: "Động vật phải đi tìm thức ăn. Cây thì tự làm ra thức ăn, nhờ một quá trình gọi là quang hợp.\n\nCông việc diễn ra trong những bộ phận nhỏ màu xanh của tế bào, gọi là lục lạp. Lục lạp chứa diệp lục, chất màu hấp thụ chủ yếu ánh sáng xanh lam và đỏ. Ánh sáng xanh lục ít được dùng hơn, một phần bật lại vào mắt bạn. Vì thế lá có màu xanh lục.\n\nCó hai nguyên liệu đi vào. Rễ hút nước từ đất. Khí carbon dioxide vào qua những lỗ nhỏ gọi là khí khổng, phần lớn nằm ở mặt dưới lá. Năng lượng ánh sáng tách nước ra và giúp gắn hydrogen của nước với carbon dioxide. Kết quả là đường. Còn oxygen của nước thì được thả vào không khí.\n\nVậy cái cây làm bằng gì? Chất gỗ khô chủ yếu là carbon và oxygen lấy từ khí carbon dioxide. Đất góp các chất khoáng như nitrogen và potassium. Chúng rất cần thiết nhưng chẳng nặng bao nhiêu.",
        keyTakeaways: ["Quang hợp diễn ra trong lục lạp.", "Diệp lục hấp thụ chủ yếu ánh sáng xanh lam và đỏ nên lá trông xanh lục.", "Phần lớn khối lượng khô của cây đến từ không khí, không phải từ đất."],
        didYouKnow: "Khoảng một nửa lượng oxygen tạo ra trên Trái Đất đến từ đại dương, chủ yếu nhờ các sinh vật phù du trôi nổi.",
        quiz: {
          question: "Khí oxygen mà lá thả ra đến từ đâu?",
          choices: ["Từ chất khoáng trong đất", "Từ nước", "Từ diệp lục"],
          correctIndex: 1,
          explanation: "Năng lượng ánh sáng tách nước ra, và oxygen trong nước được giải phóng.",
        },
        previewQuestion: "Nếu cây không làm bằng đất thì nó làm bằng gì?",
        tryAtHome: {
          title: "Che một phần chiếc lá",
          materials: ["Một chậu cây lá to", "Một dải giấy sẫm màu", "Hai chiếc kẹp giấy", "Cửa sổ có nắng"],
          steps: ["Kẹp giấy sẫm màu che cả hai mặt của một phần chiếc lá.", "Để chậu cây bên cửa sổ, tưới như thường lệ trong một đến hai tuần.", "Gỡ giấy ra và so màu. Phần bị che thường nhạt hơn, vì lá cần ánh sáng để giữ diệp lục."],
        },
      },
      adult: {
        title: "Quang hợp: ánh sáng trở thành bữa ăn ra sao",
        dek: "Gần như bữa ăn nào cũng bắt đầu từ một chiếc lá hay một tế bào tảo cất ánh nắng vào liên kết của phân tử đường.",
        body: "Quang hợp là cách cây, tảo và một số vi khuẩn biến năng lượng ánh sáng thành năng lượng hóa học. Tóm tắt thì rất ngắn: carbon dioxide và nước đi vào, đường và oxygen đi ra. Phía sau đó là hàng chục bước, chia thành hai giai đoạn nối tiếp nhau.\n\nỞ giai đoạn đầu, diệp lục trên màng của lục lạp hấp thụ ánh sáng. Năng lượng này tách nước, giải phóng oxygen và nạp vào hai phân tử vận chuyển là ATP và NADPH. Ở giai đoạn sau, gọi là chu trình Calvin, lá dùng hai chất ấy để dựng đường từ carbon dioxide. Giai đoạn này không trực tiếp dùng ánh sáng, nhưng phụ thuộc vào những gì ánh sáng vừa tạo ra.\n\nĐiều đó giải được một câu đố cũ. Vào thế kỷ 17, Jan Baptist van Helmont trồng một cây liễu trong chậu suốt năm năm. Cây nặng thêm khoảng 74 kg, còn đất chỉ vơi chừng 57 gam. Ông kết luận rằng cây làm từ nước. Ông đúng một nửa. Ông không thể biết rằng không khí đã cung cấp carbon, thứ chiếm khoảng 45% khối lượng khô của cây.\n\nQuá trình này không mấy hiệu quả. Cây thường chỉ tích trữ khoảng 3 đến 6% năng lượng ánh sáng nhận được, nhiều khi còn ít hơn. Dù vậy, nó nuôi gần như mọi hệ sinh thái. Than đá và dầu mỏ cũng là ánh nắng cổ xưa, được quang hợp cất giữ từ rất lâu.",
        keyTakeaways: ["Pha sáng tạo ra ATP và NADPH, chu trình Calvin dùng chúng để dựng đường.", "Carbon từ không khí chiếm khoảng 45% khối lượng khô của cây.", "Cây chỉ tích trữ vài phần trăm năng lượng ánh sáng nhận được."],
        didYouKnow: "Sên biển Elysia chlorotica giữ lại lục lạp từ tảo nó ăn, và được ghi nhận là sống nhiều tháng nhờ chúng.",
        quiz: {
          question: "Thí nghiệm cây liễu của van Helmont đã bỏ sót điều gì?",
          choices: ["Cây cần nước để lớn lên", "Trong đất có chất khoáng", "Không khí cung cấp carbon"],
          correctIndex: 2,
          explanation: "Ông cho rằng tất cả là nhờ nước, vì thời đó chưa ai biết vai trò của carbon dioxide.",
        },
        previewQuestion: "Làm sao cây nặng thêm 74 kg mà đất chỉ vơi vài thìa?",
      },
      deep_dive: {
        title: "Từ photon đến G3P: các bộ phận vận hành quang hợp",
        dek: "Pha sáng tạo ra những chất mang năng lượng ngắn ngủi. Chu trình Calvin biến chúng thành liên kết carbon bền lâu, nhờ một enzyme đôi khi bắt nhầm khí.",
        body: "Ở thực vật, quang hợp diễn ra trong lục lạp, bào quan có nguồn gốc từ vi khuẩn lam từng sống tự do. Mỗi lục lạp có những chồng màng gọi là thylakoid, bao quanh là chất nền lỏng gọi là stroma. Hai giai đoạn của quang hợp được chia cho hai nơi này.\n\nTrên màng thylakoid, diệp lục hấp thụ ánh sáng và chuyển các electron được kích thích qua một chuỗi protein. Electron bị mất được bù bằng cách tách nước, và khí oxygen thoát ra từ đó. Dòng electron tạo ra NADPH và thúc đẩy việc tổng hợp ATP. Cả hai đều tồn tại rất ngắn, nên năng lượng của chúng phải sớm được chuyển vào thứ bền hơn.\n\nViệc đó diễn ra ở chất nền, trong chu trình Calvin. Enzyme RuBisCO gắn carbon dioxide vào RuBP, một loại đường năm carbon. ATP và NADPH sau đó khử các sản phẩm, và phần lớn vật chất được quay vòng để tái tạo RuBP. Ba vòng cho một phân tử đường ba carbon là G3P. Sáu vòng cung cấp đủ carbon cho một phân tử glucose. Tên cũ “phản ứng tối” dễ gây hiểu lầm, vì chu trình cần những sản phẩm mới ra lò của pha sáng.\n\nRuBisCO có một nhược điểm. Nó còn phản ứng với oxygen, mở đầu một quá trình lãng phí gọi là hô hấp sáng. Thực vật C4, trong đó có ngô và mía, hạn chế điều này bằng cách cố định carbon dioxide trước nhờ một enzyme khác, rồi giải phóng nó bên cạnh RuBisCO trong những tế bào riêng. Chỉ khoảng 3% số loài thực vật làm như vậy, nhưng đặc điểm này đã tiến hóa độc lập ở hơn sáu mươi nhánh.\n\nHiệu suất chung khá khiêm tốn. Ước tính thường gặp là 3 đến 6%, còn giá trị đo được dao động từ 0,1 đến 8%, tùy ánh sáng, nhiệt độ và lượng carbon dioxide. Phần lớn năng lượng hấp thụ mà không dùng đến thoát ra dưới dạng nhiệt, còn 1 đến 2% phát ra thành huỳnh quang đỏ rất yếu. Các nhà nghiên cứu dùng ánh sáng yếu ấy để đo xem lá hoạt động tốt đến đâu.\n\nLịch sử của quang hợp thì kém chắc chắn hơn. Nó có thể đã bắt đầu khoảng 3,4 tỉ năm trước, nhưng những bằng chứng sớm nhất còn gây tranh luận. Kiểu quang hợp tạo ra oxygen trở nên quan trọng muộn hơn, và nó đã làm thay đổi bầu khí quyển mãi mãi.",
        keyTakeaways: ["Nước cung cấp electron, còn oxygen của nước thoát ra thành khí.", "RuBisCO cố định carbon dioxide, ba vòng của chu trình cho một phân tử G3P.", "Thực vật C4 dồn carbon dioxide quanh RuBisCO để hạn chế hô hấp sáng."],
        didYouKnow: "Melvin Calvin nhận giải Nobel Hóa học năm 1961 nhờ lần theo đường đi của carbon trong tảo bằng carbon-14 phóng xạ.",
        quiz: {
          question: "Vì sao thực vật C4 ít hao phí vì hô hấp sáng hơn?",
          choices: ["Chúng dồn carbon dioxide lại gần RuBisCO", "Chúng không có RuBisCO", "Chúng tách carbon dioxide thay cho nước"],
          correctIndex: 0,
          explanation: "Một enzyme đầu tiên bắt lấy carbon dioxide, rồi khí này được giải phóng trong những tế bào nơi RuBisCO làm việc.",
        },
        previewQuestion: "Vì sao có loài cây lại cần thêm một chiếc “máy bơm” carbon dioxide?",
        openQuestions: [
          "Có thể đưa đặc điểm C4 vào cây trồng như lúa không, và năng suất có thật sự tăng không?",
          "Chính xác thì kiểu quang hợp tạo ra oxygen xuất hiện lần đầu khi nào?",
          "Hiệu suất của cây có thể tăng đến đâu mà không gây thiệt hại ở chỗ khác trong cây?",
        ],
      },
    },
  },
});
