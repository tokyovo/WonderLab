import { defineTopic, svg } from "../../define.ts";

export const howYouTasteFood = defineTopic({
  slug: "how-you-taste-food",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="196" cy="104" r="104" fill="#FFE8B8"/>
     <path d="M104 200 L112 160 Q92 160 88 148 L92 138 L82 132 L90 124 L78 116 Q66 112 72 102 L92 74 Q92 18 158 12 Q240 6 262 66 Q274 112 246 148 L250 200 Z" fill="#F2B78B"/>
     <path d="M92 74 Q92 18 158 12 Q240 6 262 66 Q272 104 254 134 Q246 92 220 70 Q180 34 100 62 Z" fill="#4A2C2A"/>
     <path d="M80 110 Q102 84 150 88 Q188 92 196 122 L200 200 L176 200 Q178 150 164 134 L92 124 Z" fill="#8E2F3C"/>
     <path d="M84 109 Q104 90 150 94 Q172 98 178 116 Q140 104 96 116 Z" fill="#FBD3C0"/>
     <path d="M96 118 Q138 107 174 118 L172 124 Q136 114 98 123 Z" fill="#E58A7B"/>
     <path d="M98 146 Q90 132 108 129 Q142 122 166 140 Q178 152 174 176 Q150 174 132 160 Q112 156 98 146 Z" fill="#F0707E"/>
     <g stroke="#fff" stroke-width="0.8"><circle cx="106" cy="137" r="3.2" fill="#FFD166"/><circle cx="116" cy="133" r="3.2" fill="#4CC38A"/><circle cx="126" cy="132" r="3.2" fill="#fff"/><circle cx="136" cy="134" r="3.2" fill="#7B5EA7"/><circle cx="146" cy="138" r="3.2" fill="#E8792B"/><circle cx="155" cy="144" r="3.2" fill="#FFD166"/><circle cx="162" cy="152" r="3.2" fill="#4CC38A"/><circle cx="113" cy="144" r="3.2" fill="#7B5EA7"/><circle cx="124" cy="142" r="3.2" fill="#E8792B"/><circle cx="135" cy="145" r="3.2" fill="#FFD166"/><circle cx="146" cy="150" r="3.2" fill="#fff"/><circle cx="155" cy="158" r="3.2" fill="#7B5EA7"/><circle cx="165" cy="164" r="3.2" fill="#E8792B"/></g>
     <path d="M176 142 Q194 122 170 101 Q152 91 130 94" fill="none" stroke="#FFD166" stroke-width="4" stroke-dasharray="7 5" stroke-linecap="round"/>
     <path d="M138 87 L127 94 L138 101" fill="none" stroke="#FFD166" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M116 88 L118 96 M124 86 L126 94 M132 85 L133 92 M140 85 L141 92" stroke="#2D6CDF" stroke-width="2.6" stroke-linecap="round"/>
     <path d="M172 36 Q190 24 208 36 Q230 38 230 56 Q236 74 216 80 Q196 90 180 78 Q158 78 160 58 Q158 42 172 36 Z" fill="#F7A8B8" stroke="#D9778C" stroke-width="2"/>
     <path d="M174 48 Q186 42 194 52 Q204 44 214 52 M176 66 Q188 58 198 68 Q208 60 220 66" fill="none" stroke="#D9778C" stroke-width="2.4" stroke-linecap="round"/>
     <path d="M128 85 Q142 66 162 62 M172 148 Q206 116 196 84" fill="none" stroke="#2D6CDF" stroke-width="2" stroke-dasharray="3 3"/>
     <circle cx="106" cy="86" r="4.5" fill="#2B2D42"/><path d="M96 76 Q106 70 114 77" stroke="#4A2C2A" stroke-width="3" fill="none" stroke-linecap="round"/>
     <circle cx="38" cy="138" r="25" fill="#F28C28"/><circle cx="38" cy="138" r="20" fill="#FFD08A"/>
     <path d="M38 138 L38 120 M38 138 L54 129 M38 138 L54 147 M38 138 L38 156 M38 138 L22 147 M38 138 L22 129" stroke="#F28C28" stroke-width="2.6"/>
     <path d="M28 104 Q20 94 28 84 Q36 74 28 64 M46 102 Q38 92 46 82 Q54 72 46 62" fill="none" stroke="#F6A74A" stroke-width="3.4" stroke-linecap="round"/>
     <path d="M22 190 Q44 178 62 190 Q44 198 22 190 Z" fill="#D7263D"/><path d="M60 189 Q70 182 74 186" stroke="#3E8E3A" stroke-width="3.4" fill="none" stroke-linecap="round"/>
     <path d="M284 28 Q300 20 306 34 Q302 50 286 46 Q278 38 284 28 Z M294 56 Q310 52 312 66 Q304 78 292 72 Q286 64 294 56 Z" fill="#4CC38A"/><path d="M288 44 L302 28 M296 72 L309 59" stroke="#2A8C5E" stroke-width="1.6"/>`,
    "#FFF3D9",
  ),
  relatedSlugs: ["pho-broth-chemistry", "how-your-stomach-digests", "how-fish-sauce-is-made"],
  vocabulary: [
    {
      id: "taste-bud",
      term: { en: "taste bud", vi: "nụ vị giác" },
      explanation: { en: "A tiny bundle of cells that notices tastes. You have them on your tongue, the roof of your mouth and your throat.", vi: "Một chùm tế bào nhỏ xíu nhận ra vị. Chúng nằm trên lưỡi, vòm miệng và cổ họng." },
    },
    {
      id: "papilla",
      term: { en: "papilla", vi: "nhú lưỡi" },
      explanation: { en: "One of the bumps you can see on your tongue. Many of them hold taste buds.", vi: "Một trong những nốt nhỏ bạn nhìn thấy trên lưỡi. Nhiều nhú lưỡi chứa nụ vị giác." },
    },
    {
      id: "umami",
      term: { en: "umami", vi: "umami (vị ngọt thịt)" },
      explanation: { en: "The savory taste of broth, meat and some cheeses. It comes from a substance called glutamate.", vi: "Vị ngọt đậm đà của nước dùng, thịt và vài loại phô mai. Vị này đến từ một chất tên là glutamate." },
    },
    {
      id: "flavor",
      term: { en: "flavor", vi: "hương vị" },
      explanation: { en: "What the brain builds from taste, smell, touch and temperature together.", vi: "Thứ mà não dựng nên từ vị, mùi, cảm giác chạm và nóng lạnh gộp lại." },
    },
  ],
  mythReality: {
    en: { myth: "Your tongue has separate zones: sweet at the tip, sour at the sides, bitter at the back.", reality: "All the basic tastes can be noticed all over the tongue, wherever there are taste buds. Some spots are very slightly more sensitive, and people wrongly turned those small differences into a map." },
    vi: { myth: "Lưỡi chia thành từng vùng: đầu lưỡi nếm ngọt, hai bên nếm chua, cuối lưỡi nếm đắng.", reality: "Chỗ nào trên lưỡi có nụ vị giác cũng nhận ra được mọi vị cơ bản. Vài chỗ nhạy hơn một chút xíu, và người ta đã hiểu nhầm khác biệt nhỏ ấy thành một tấm bản đồ." },
  },
  prediction: {
    en: {
      question: "Guess first: which of these is NOT one of the five basic tastes?",
      choices: ["Spicy", "Bitter", "Salty"],
      correctIndex: 0,
      explanation: "Spicy is a burning feeling carried by nerves that warn of heat and pain, not a taste.",
    },
    vi: {
      question: "Đoán trước nhé: vị nào dưới đây KHÔNG thuộc năm vị cơ bản?",
      choices: ["Cay", "Đắng", "Mặn"],
      correctIndex: 0,
      explanation: "Cay là cảm giác nóng rát do dây thần kinh báo nóng và đau truyền đi, không phải là vị.",
    },
  },
  coReadPrompts: {
    en: ["Which food smells better than it tastes? Which one is the other way around?", "If you had to lose taste or smell for one meal, which would you choose?", "What do you notice about food when you have a cold?"],
    vi: ["Món nào con thấy ngửi thơm hơn ăn? Món nào thì ngược lại?", "Nếu phải tạm mất vị giác hoặc khứu giác trong một bữa ăn, con chọn cái nào?", "Khi bị cảm, con thấy đồ ăn khác đi thế nào?"],
  },
  content: {
    en: {
      kids: {
        title: "Who helps your tongue taste?",
        dek: "Your tongue starts the job, and your nose does more than you think.",
        body: "Stick out your tongue in a mirror. See the little bumps? Many of them hold taste buds. Taste buds can find five tastes: sweet, sour, salty, bitter and savory.\n\nBut how do you know an orange from a mango? Your nose helps! When you chew, smells float up from your mouth into your nose.\n\nThat's why food seems dull when you have a cold. Your tongue still works, but your stuffy nose misses the smells.",
        keyTakeaways: ["Taste buds find five basic tastes.", "Smells travel from your mouth up to your nose.", "A stuffy nose makes food seem dull."],
        didYouKnow: "Spicy is not a taste! Chili wakes up nerves that warn you about heat.",
        quiz: {
          question: "Why does food seem dull when your nose is stuffed up?",
          choices: ["Your tongue goes to sleep", "Smells can't reach your nose", "The food loses its salt"],
          correctIndex: 1,
          explanation: "Smells from your mouth can't get up to a blocked nose.",
        },
        previewQuestion: "Guess: can you taste an orange with your nose pinched?",
        tryAtHome: {
          title: "The pinched-nose test",
          materials: ["Two soft fruits your family eats often", "A spoon", "A grown-up to cut the fruit"],
          steps: ["Ask a grown-up to cut small, soft pieces. Sit down.", "Close your eyes and gently pinch your nose. Chew one piece slowly.", "Say what you taste. Can you tell which fruit it is?", "Let go of your nose while you are still chewing. What happens?"],
        },
      },
      explorer: {
        title: "Taste is only part of flavor",
        dek: "Your tongue reports five basic tastes. Your nose and your touch nerves fill in the rest.",
        body: "Food must get wet before you can taste it. Bits of food dissolve in your saliva and reach taste cells inside your taste buds. These cells react to five basic tastes: sweet, sour, salty, bitter and umami, the savory taste of broth. Then nerves carry the news to your brain.\n\nFive tastes can't explain thousands of foods. The missing part is smell. As you chew, smells rise through a passage at the back of your throat to the smell cells high in your nose. Without them, chocolate and orange are hard to tell apart.\n\nTouch joins in too. Chili sets off nerves that warn of heat, and mint sets off nerves that sense cool. Nothing really got hotter or colder! Your brain blends taste, smell, touch and temperature into one thing: flavor.",
        keyTakeaways: ["The five basic tastes are sweet, sour, salty, bitter and umami.", "Most of what tells one food from another is smell.", "Chili's burn and mint's cool are feelings, not tastes."],
        didYouKnow: "The “tongue map” in old schoolbooks is wrong. Every taste can be noticed all over the tongue.",
        quiz: {
          question: "What does your brain mix together to make flavor?",
          choices: ["Only the five basic tastes", "Taste and hearing together", "Taste, smell, and touch"],
          correctIndex: 2,
          explanation: "Flavor is built from several senses. Temperature counts too, and smell is a very big part of it.",
        },
        previewQuestion: "Why is it hard to tell chocolate from orange without your nose?",
        tryAtHome: {
          title: "Bust the tongue map",
          materials: ["A little sugar mixed in water", "Clean cotton swabs, a new one for each dip", "Plain water to rinse"],
          steps: ["Dip a clean swab in the sugar water.", "Touch it to the tip of your tongue, then rinse your mouth with water.", "With a new swab, touch one side of your tongue. Stay near the front, and do not reach toward your throat.", "Where did you notice sweet? The old map says only the tip. What do you say?"],
        },
      },
      adult: {
        title: "Why flavor is mostly not on your tongue",
        dek: "The tongue supplies a handful of signals. Smell, touch and temperature turn them into something you can name.",
        body: "In everyday speech, “taste” covers almost everything we notice about food. Strictly, taste is narrow. Receptor cells in taste buds, found on the tongue, the roof of the mouth and the throat, respond to at least five qualities: sweet, sour, salty, bitter and umami.\n\nEverything more specific depends largely on aroma. Chewing releases scent molecules that travel from the back of the throat up into the nose. Block that passage and food loses much of its character. According to the US National Institute on Deafness and Other Communication Disorders, most people who think they have lost their sense of taste actually have a problem with smell.\n\nA third system adds chili's burn and mint's coolness. These come from nerve endings that also report heat, cold and irritation, which is why chili can sting your eyes as well as your mouth.\n\nThe tongue map deserves to be retired. It grew out of a 1901 German study that found small differences in sensitivity around the edge of the tongue. A 1942 textbook replotted the results in a way that made the differences look large, and later diagrams turned them into exclusive zones. Work published in 1974 confirmed that every taste tested could be detected in all the regions with taste buds. Generations of pupils who failed to find the zones in class were getting the right answer.",
        keyTakeaways: ["Taste covers at least five qualities, and aroma supplies most of the detail.", "Chili and mint act on nerves that sense temperature and irritation.", "The tongue map came from a misread graph."],
        didYouKnow: "Taste cells and smell cells are regularly replaced throughout life. The sound-sensing cells of the inner ear are not.",
        quiz: {
          question: "Where did the tongue map come from?",
          choices: ["Small differences that got exaggerated", "A survey of professional cooks", "The first microscope pictures of taste buds"],
          correctIndex: 0,
          explanation: "A 1901 study found slight differences in sensitivity, and later authors drew them as separate zones.",
        },
        previewQuestion: "How did a small experimental result become a classroom myth?",
      },
      deep_dive: {
        title: "From ions and receptors to flavor",
        dek: "Five taste qualities use two kinds of molecular machinery. The brain then builds flavor from signals that arrive by very different routes.",
        body: "Taste cells translate chemistry into nerve signals in two broad ways. Salty and sour depend on charged particles. Sodium ions from dissolved salt enter the cell and change its voltage. Hydrogen ions, released by acids, do the same for sour. Sweet, bitter and umami use receptor proteins on the cell surface, called G protein-coupled receptors, which set off a chain of reactions inside.\n\nBitter is the most varied, because very different molecules can set it off. Many of them are alkaloids made by plants, and some of those are poisonous. A common interpretation is that bitterness serves as a warning. Umami is triggered by glutamate, an amino acid found in broth, meat and some cheeses. It was accepted as a basic taste only in the 1980s, and whether fat deserves a place on the list is still being studied.\n\nSignals leave the mouth along several cranial nerves. Aroma takes a separate route. Scent molecules reach smell cells either through the nostrils or, during chewing, through the passage behind the palate. The brain tends to assign this second stream to the mouth, which is why flavor seems to sit on the tongue. Touch probably helps to fix the location, since we feel the food there.\n\nChili and mint add a third stream. Capsaicin, the active molecule in chili, binds to an ion channel that also responds to heat. The burning sensation is a genuine heat signal with no heat behind it.\n\nThe tongue map shows how data can be distorted. David Hänig's 1901 measurements concerned thresholds, meaning the weakest solution a person could detect. He found small differences by location. Edwin Boring's 1942 textbook replotted them without making clear how small they were, and readers took the low points to mean no sensation. Virginia Collings re-examined the question in 1974. She confirmed small regional differences, while finding that all the tastes could be detected in each region. Recent reviewers keep both halves of that result: the map is discredited, yet sensitivity is not perfectly even across the mouth. What those small differences mean, if anything, is unknown.",
        keyTakeaways: ["Salty and sour rely on ions; sweet, bitter and umami rely on G protein-coupled receptors.", "Aroma released by chewing is felt as if it came from the mouth.", "Small differences in sensitivity are real, but exclusive taste zones are not."],
        didYouKnow: "The sweet receptor also works in your gut, where it helps the intestine sense and absorb sugar.",
        quiz: {
          question: "What did Hänig's 1901 study actually measure?",
          choices: ["The number of papillae in each zone", "The weakest taste people could notice", "Which foods people around him liked best"],
          correctIndex: 1,
          explanation: "He measured thresholds, using weaker and weaker solutions at each spot. The differences between places were small.",
        },
        previewQuestion: "How can a chili feel hot when nothing in your mouth is hotter?",
        openQuestions: ["Should the taste of fat be counted as a sixth basic taste?", "Do the small differences in sensitivity across the tongue have any use?", "How does the brain decide that an aroma sensed in the nose belongs to food in the mouth?"],
      },
    },
    vi: {
      kids: {
        title: "Ai giúp lưỡi nếm món ăn?",
        dek: "Lưỡi bắt đầu công việc, còn mũi thì giúp nhiều hơn bạn tưởng.",
        body: "Bạn thè lưỡi ra soi gương nhé. Thấy những nốt nhỏ li ti không? Nhiều nốt trong đó có nụ vị giác. Nụ vị giác nhận ra năm vị: ngọt, chua, mặn, đắng và vị ngọt thịt của nước dùng.\n\nNhưng làm sao bạn phân biệt được cam với xoài? Nhờ có mũi đấy! Khi bạn nhai, mùi thơm bay từ miệng lên mũi.\n\nVì thế lúc bị cảm, bạn ăn gì cũng thấy nhạt. Lưỡi vẫn làm việc, nhưng chiếc mũi nghẹt đã bỏ lỡ mùi thơm mất rồi.",
        keyTakeaways: ["Nụ vị giác nhận ra năm vị cơ bản.", "Mùi thơm bay từ miệng lên mũi khi bạn nhai.", "Mũi nghẹt làm món ăn có vẻ nhạt đi."],
        didYouKnow: "Cay không phải là vị đâu! Ớt đánh thức những dây thần kinh chuyên báo nóng.",
        quiz: {
          question: "Vì sao khi nghẹt mũi, bạn thấy món ăn nhạt đi?",
          choices: ["Chiếc lưỡi đã đi ngủ mất rồi", "Mùi thơm không lên tới mũi", "Món ăn bị rơi mất hết muối"],
          correctIndex: 1,
          explanation: "Mùi từ miệng không bay lên được chiếc mũi đang nghẹt.",
        },
        previewQuestion: "Đoán xem: bịt mũi lại thì bạn có nếm ra quả cam không?",
        tryAtHome: {
          title: "Thử tài bịt mũi",
          materials: ["Hai loại quả mềm nhà mình hay ăn", "Một chiếc thìa", "Một người lớn để cắt quả"],
          steps: ["Nhờ người lớn cắt quả thành miếng nhỏ, mềm. Bạn ngồi xuống ghế.", "Nhắm mắt, bịt nhẹ mũi rồi nhai chậm một miếng.", "Bạn nếm thấy gì? Bạn có biết đó là quả gì không?", "Vẫn đang nhai, bạn thả tay khỏi mũi. Điều gì xảy ra?"],
        },
      },
      explorer: {
        title: "Vị chỉ là một phần của hương vị",
        dek: "Lưỡi báo về năm vị cơ bản. Mũi và các dây thần kinh cảm giác lo phần còn lại.",
        body: "Thức ăn phải ướt thì bạn mới nếm được. Các chất trong thức ăn tan vào nước bọt rồi chạm tới tế bào vị giác nằm trong nụ vị giác. Những tế bào này nhận ra năm vị cơ bản: ngọt, chua, mặn, đắng và umami, tức vị ngọt đậm đà của nước dùng. Sau đó dây thần kinh báo tin lên não.\n\nNăm vị thì không đủ để phân biệt hàng nghìn món ăn. Phần còn thiếu chính là mùi. Khi bạn nhai, mùi bay qua lối thông phía sau họng, lên tới các tế bào khứu giác ở tít trên cao trong mũi. Thiếu chúng, sô-cô-la với cam cũng khó phân biệt.\n\nCảm giác chạm cũng góp phần. Ớt đánh thức dây thần kinh báo nóng, bạc hà đánh thức dây thần kinh báo mát. Thật ra chẳng có gì nóng lên hay lạnh đi cả! Não trộn vị, mùi, cảm giác chạm và nóng lạnh thành một thứ duy nhất: hương vị.",
        keyTakeaways: ["Năm vị cơ bản là ngọt, chua, mặn, đắng và umami.", "Ta phân biệt món này với món kia phần lớn nhờ mùi.", "Cái cay của ớt và cái mát của bạc hà là cảm giác, không phải vị."],
        didYouKnow: "“Bản đồ lưỡi” trong sách cũ là sai. Mọi vị đều có thể nhận ra ở khắp lưỡi.",
        quiz: {
          question: "Não trộn những gì để tạo ra hương vị?",
          choices: ["Chỉ năm vị cơ bản mà thôi", "Vị của món ăn và âm thanh", "Vị, mùi và cảm giác chạm"],
          correctIndex: 2,
          explanation: "Hương vị được dựng từ nhiều giác quan. Nóng lạnh cũng góp phần, còn mùi chiếm phần rất lớn.",
        },
        previewQuestion: "Vì sao không có mũi thì khó phân biệt sô-cô-la với cam?",
        tryAtHome: {
          title: "Lật tẩy bản đồ lưỡi",
          materials: ["Một chút đường pha với nước", "Tăm bông sạch, mỗi lần chấm dùng một chiếc mới", "Nước lọc để súc miệng"],
          steps: ["Chấm một chiếc tăm bông sạch vào nước đường.", "Chạm vào đầu lưỡi, rồi súc miệng bằng nước lọc.", "Lấy tăm bông mới, chạm vào một bên lưỡi. Chỉ chạm phần phía trước, đừng đưa sâu về phía họng.", "Bạn thấy ngọt ở đâu? Bản đồ cũ nói chỉ có đầu lưỡi. Còn bạn thấy sao?"],
        },
      },
      adult: {
        title: "Vì sao hương vị phần lớn không nằm trên lưỡi",
        dek: "Lưỡi chỉ gửi đi vài tín hiệu. Mùi, cảm giác chạm và nhiệt độ mới biến chúng thành thứ ta gọi được tên.",
        body: "Trong lời nói hằng ngày, chữ “vị” ôm gần hết những gì ta cảm nhận về món ăn. Hiểu cho đúng thì vị giác hẹp hơn nhiều. Các tế bào thụ cảm trong nụ vị giác, nằm trên lưỡi, vòm miệng và cổ họng, phản ứng với ít nhất năm vị: ngọt, chua, mặn, đắng và umami.\n\nMọi chi tiết còn lại phụ thuộc phần lớn vào mùi. Khi ta nhai, các phân tử mùi bay từ phía sau họng lên mũi. Lối thông này bị chặn thì món ăn mất đi phần lớn nét riêng. Theo Viện Quốc gia về Điếc và các Rối loạn Giao tiếp khác của Hoa Kỳ, hầu hết những người tưởng mình mất vị giác thật ra lại có trục trặc ở khứu giác.\n\nHệ thống thứ ba tạo ra cái cay của ớt và cái mát của bạc hà. Chúng đến từ các đầu dây thần kinh vốn cũng báo nóng, lạnh và kích ứng. Vì thế ớt có thể làm cay mắt chứ không chỉ cay miệng.\n\nCòn tấm bản đồ lưỡi thì nên cho nghỉ hưu. Nó bắt nguồn từ một nghiên cứu ở Đức năm 1901, trong đó độ nhạy quanh rìa lưỡi chỉ chênh nhau chút ít. Một cuốn giáo trình năm 1942 vẽ lại kết quả theo cách khiến sự chênh lệch trông rất lớn, rồi các hình vẽ về sau biến chúng thành những vùng riêng biệt. Nghiên cứu công bố năm 1974 xác nhận rằng mọi vị được thử đều nhận ra được ở tất cả các vùng có nụ vị giác. Bao thế hệ học sinh làm thí nghiệm trên lớp mà không tìm thấy các vùng ấy, hóa ra lại có câu trả lời đúng.",
        keyTakeaways: ["Vị giác nhận ra ít nhất năm vị, còn mùi cho ta phần lớn chi tiết.", "Ớt và bạc hà tác động lên các dây thần kinh báo nóng lạnh và kích ứng.", "Bản đồ lưỡi ra đời từ một biểu đồ bị hiểu sai."],
        didYouKnow: "Tế bào vị giác và tế bào khứu giác được thay mới đều đặn suốt đời. Tế bào cảm nhận âm thanh ở tai trong thì không.",
        quiz: {
          question: "Bản đồ lưỡi từ đâu mà có?",
          choices: ["Từ những chênh lệch nhỏ đo được rồi bị thổi phồng", "Từ một cuộc khảo sát các đầu bếp", "Từ những bức ảnh hiển vi đầu tiên của nụ vị giác"],
          correctIndex: 0,
          explanation: "Một nghiên cứu năm 1901 thấy độ nhạy chênh nhau chút ít, rồi người đời sau vẽ thành các vùng tách biệt.",
        },
        previewQuestion: "Làm sao một kết quả thí nghiệm nhỏ lại thành chuyện sai trong lớp học?",
      },
      deep_dive: {
        title: "Từ ion và thụ thể đến hương vị",
        dek: "Năm vị dùng hai kiểu bộ máy phân tử. Sau đó não dựng nên hương vị từ những tín hiệu đi theo các con đường rất khác nhau.",
        body: "Tế bào vị giác dịch hóa học thành tín hiệu thần kinh theo hai cách chính. Vị mặn và vị chua dựa vào các hạt mang điện. Ion sodium từ muối đã tan đi vào tế bào và làm thay đổi điện thế của nó. Ion hydrogen do acid nhả ra làm điều tương tự với vị chua. Còn vị ngọt, đắng và umami dùng các protein thụ thể trên bề mặt tế bào, gọi là thụ thể bắt cặp với protein G, để khởi động một chuỗi phản ứng bên trong.\n\nVị đắng đa dạng nhất, vì những phân tử rất khác nhau đều có thể gây ra nó. Nhiều chất trong số đó là alkaloid do thực vật tạo ra, và một số có độc. Một cách hiểu phổ biến là vị đắng đóng vai trò cảnh báo. Vị umami đến từ glutamate, một amino acid có trong nước dùng, thịt và vài loại phô mai. Mãi đến thập niên 1980 nó mới được công nhận là vị cơ bản, còn chất béo có đáng được thêm vào danh sách hay không thì vẫn đang được nghiên cứu.\n\nTín hiệu rời khoang miệng theo vài dây thần kinh sọ. Mùi thì đi đường khác. Phân tử mùi đến tế bào khứu giác qua lỗ mũi, hoặc khi ta nhai thì qua lối thông phía sau vòm miệng. Não thường gán luồng thứ hai này cho khoang miệng, nên ta cứ ngỡ hương vị nằm trên lưỡi. Cảm giác chạm có lẽ góp phần xác định vị trí ấy, vì ta thấy thức ăn đang ở đó.\n\nỚt và bạc hà bổ sung luồng thứ ba. Capsaicin, chất gây cay trong ớt, gắn vào một kênh ion vốn cũng phản ứng với nhiệt. Cảm giác bỏng rát là một tín hiệu nóng thật sự, chỉ có điều chẳng có gì nóng ở đó.\n\nBản đồ lưỡi cho thấy dữ liệu có thể bị bóp méo ra sao. Các phép đo của David Hänig năm 1901 nói về ngưỡng, tức dung dịch loãng nhất mà một người còn nhận ra. Ông thấy các vị trí chênh nhau chút ít. Giáo trình năm 1942 của Edwin Boring vẽ lại mà không nói rõ mức chênh nhỏ đến đâu, khiến người đọc hiểu những điểm thấp là không có cảm giác. Năm 1974, Virginia Collings xem xét lại vấn đề. Bà xác nhận có khác biệt nhỏ giữa các vùng, đồng thời thấy rằng vùng nào cũng nhận ra được mọi vị. Các bài tổng quan gần đây giữ lại cả hai nửa của kết quả ấy: tấm bản đồ đã bị bác bỏ, nhưng độ nhạy trong miệng cũng không hoàn toàn đồng đều. Những khác biệt nhỏ đó có ý nghĩa gì hay không thì chưa ai biết.",
        keyTakeaways: ["Vị mặn và chua dựa vào ion; vị ngọt, đắng và umami dựa vào thụ thể bắt cặp với protein G.", "Mùi tỏa ra khi nhai được cảm nhận như thể đến từ miệng.", "Độ nhạy có chênh nhau chút ít, nhưng không có vùng nào chỉ dành riêng cho một vị."],
        didYouKnow: "Thụ thể vị ngọt cũng làm việc trong ruột, giúp ruột nhận biết và hấp thu đường.",
        quiz: {
          question: "Nghiên cứu năm 1901 của Hänig thật ra đo điều gì?",
          choices: ["Số nhú lưỡi ở mỗi vùng của lưỡi", "Vị nhạt nhất mà người ta nhận ra", "Món ăn nào được yêu thích nhất"],
          correctIndex: 1,
          explanation: "Ông đo ngưỡng nhận biết bằng những dung dịch loãng dần ở từng chỗ trên lưỡi. Mức chênh giữa các vị trí khá nhỏ.",
        },
        previewQuestion: "Vì sao ăn ớt thấy nóng dù trong miệng chẳng có gì nóng hơn?",
        openQuestions: ["Có nên xem vị của chất béo là vị cơ bản thứ sáu không?", "Những khác biệt nhỏ về độ nhạy trên lưỡi có ích gì không?", "Làm sao não quyết định rằng một mùi cảm nhận trong mũi lại thuộc về thức ăn trong miệng?"],
      },
    },
  },
});
