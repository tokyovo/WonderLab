import { defineTopic, svg } from "../../define.ts";

export const howMountainsGrow = defineTopic({
  slug: "how-mountains-grow",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="42" cy="34" r="15" fill="#F6C453"/>
     <path d="M0 104 L40 80 L70 96 L100 76 L128 100 L320 100 L320 120 L0 120 Z" fill="#B7CBD8"/>
     <path d="M200 100 L236 78 L262 94 L290 74 L320 96 L320 120 L200 120 Z" fill="#B7CBD8"/>
     <polygon points="66,122 104,82 122,96 160,30 188,78 204,64 252,122 252,132 66,132" fill="#7D8597"/>
     <polygon points="160,30 188,78 204,64 252,122 252,132 176,132 168,84" fill="#5C677D"/>
     <polygon points="160,30 177,59 168,66 161,58 151,65 145,56" fill="#F4F1EA"/>
     <polygon points="204,64 216,79 209,82 203,77 196,81 194,73" fill="#F4F1EA"/>
     <polygon points="104,82 111,88 106,93 101,89 94,93" fill="#F4F1EA"/>
     <path d="M0 116 L62 116 Q92 110 112 122 Q132 98 150 122 Q168 96 186 122 Q204 100 222 124 Q240 112 262 116 L320 116 L320 200 L0 200 Z" fill="#C98B5B"/>
     <path d="M0 126 L64 126 Q92 120 112 134 Q132 110 150 134 Q168 108 186 134 Q204 112 222 136 Q240 124 262 126 L320 126" stroke="#E9C46A" stroke-width="7" fill="none"/>
     <path d="M0 139 L64 139 Q92 134 112 148 Q132 124 150 148 Q168 122 186 148 Q204 126 222 150 Q240 138 262 139 L320 139" stroke="#A65F3E" stroke-width="7" fill="none"/>
     <path d="M0 152 L64 152 Q92 148 112 162 Q132 140 150 164 Q168 140 186 164 Q204 142 222 164 Q240 152 262 152 L320 152" stroke="#E0A875" stroke-width="6" fill="none"/>
     <path d="M0 164 L70 164 Q112 172 128 184 Q160 196 194 184 Q212 172 250 164 L320 164 L320 200 L0 200 Z" fill="#E76F51"/>
     <path d="M0 180 L80 180 Q120 188 160 197 Q200 188 240 180 L320 180 L320 200 L0 200 Z" fill="#C8452E"/>
     <g fill="none" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 146 H52 M41 136 L53 146 L41 156"/><path d="M308 146 H268 M279 136 L267 146 L279 156"/></g>
     <path d="M160 112 V84 M152 93 L160 83 L168 93" stroke="#F6C453" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <g fill="none" stroke="#FFF3D6" stroke-width="1.600" stroke-linecap="round"><path d="M145 72 q4 -5 8 0 q-1 5 -4 5 q-3 0 -4 -5 M149 68 v8"/><path d="M178 92 q5 -5 9 0 q0 5 -4.500 5 q-4 0 -4.500 -5 M182.500 88 v8"/><path d="M128 90 a4 4 0 1 1 4 4 a2.400 2.400 0 1 1 -1 -4"/></g>
     <path d="M226 26 Q230 14 244 18 Q256 6 270 16 Q290 14 290 28 Q288 34 278 34 L236 34 Q226 34 226 26 Z" fill="#F4F1EA"/>
     <g stroke="#277DA1" stroke-width="1.800" stroke-linecap="round"><path d="M236 40 l-3 8 M248 40 l-3 8 M260 40 l-3 8 M272 40 l-3 8 M242 52 l-3 8 M254 52 l-3 8 M266 52 l-3 8"/></g>
     <path d="M214 82 Q222 92 224 100 Q232 108 236 118 L244 118 Q240 104 230 97 Q226 88 216 80 Z" fill="#5FB3CE"/>
     <g fill="#2A9D8F"><polygon points="12,117 17,104 22,117"/><polygon points="26,117 31,107 36,117"/><polygon points="288,117 293,104 298,117"/><polygon points="302,117 307,108 312,117"/></g>`,
    "#D6E8F0",
  ),
  relatedSlugs: ["why-do-earthquakes-happen", "how-fossils-form", "how-volcanoes-erupt"],
  vocabulary: [
    {
      id: "tectonic-plate",
      term: { en: "tectonic plate", vi: "mảng kiến tạo" },
      explanation: {
        en: "A huge slab of Earth's rocky outer shell. Plates move a few centimeters a year.",
        vi: "Một mảnh khổng lồ của lớp vỏ đá ngoài cùng Trái Đất. Mỗi năm các mảng di chuyển vài centimét.",
      },
    },
    {
      id: "erosion",
      term: { en: "erosion", vi: "xói mòn" },
      explanation: {
        en: "The wearing away and carrying off of rock and soil by water, ice, wind and gravity.",
        vi: "Quá trình đất đá bị nước, băng, gió và trọng lực bào mòn rồi mang đi nơi khác.",
      },
    },
    {
      id: "fold",
      term: { en: "fold", vi: "nếp uốn" },
      explanation: {
        en: "A bend in layers of rock that were squeezed very slowly.",
        vi: "Chỗ các lớp đá bị uốn cong do bị ép rất chậm trong thời gian dài.",
      },
    },
    {
      id: "isostasy",
      term: { en: "isostasy", vi: "đẳng tĩnh" },
      explanation: {
        en: "The balance in which lighter crust floats on denser mantle. Thicker crust stands higher and also reaches deeper.",
        vi: "Trạng thái cân bằng khi lớp vỏ nhẹ nổi trên lớp manti đặc hơn. Vỏ càng dày thì càng nhô cao và cũng ăn sâu hơn.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Mountains are finished and never change.",
      reality:
        "Mountains rise, sink and wear away all the time, too slowly to see. Satellite measurements show parts of the Himalayas still rising by millimeters each year.",
    },
    vi: {
      myth: "Núi đã xong xuôi và không bao giờ thay đổi.",
      reality:
        "Núi luôn được nâng lên, lún xuống và bị bào mòn, chỉ là quá chậm để ta nhìn thấy. Số đo từ vệ tinh cho thấy nhiều nơi ở Himalaya vẫn cao lên vài milimét mỗi năm.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how fast do Earth's plates usually move?",
      choices: ["As fast as a car on a highway", "As fast as a snail in the garden", "As fast as your nails grow"],
      correctIndex: 2,
      explanation: "Plates move a few centimeters a year. Over millions of years that is far enough to build mountains.",
    },
    vi: {
      question: "Đoán trước: các mảng của Trái Đất thường di chuyển nhanh cỡ nào?",
      choices: ["Nhanh như ô tô trên đường", "Nhanh như ốc sên bò trong vườn", "Chậm như móng tay mọc"],
      correctIndex: 2,
      explanation: "Mỗi năm các mảng đi được vài centimét. Qua hàng triệu năm, chừng đó đủ để tạo nên núi.",
    },
  },
  coReadPrompts: {
    en: [
      "What is the highest place you have ever stood? What could you see?",
      "If you push a rug from both ends, what happens? How is that like a mountain?",
      "What else grows too slowly for us to see?",
    ],
    vi: [
      "Con đã từng đứng ở nơi cao nhất là đâu? Từ đó con nhìn thấy gì?",
      "Nếu đẩy tấm thảm từ hai đầu thì chuyện gì xảy ra? Nó giống ngọn núi ở điểm nào?",
      "Còn thứ gì lớn lên chậm đến mức mình không nhìn thấy?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do mountains grow?",
        dek: "Two lands push together, and the ground crumples up.",
        body: "Push a towel from both ends. It wrinkles and rises in the middle. Many mountains are made like that!\n\nEarth's rocky shell is in big pieces called plates. They creep along about as slowly as your nails grow. When two lands meet, the rock squeezes, folds and piles up. After millions of years, there is a tall mountain.\n\nRain, ice and rivers push back. They carry the mountain away, one grain at a time.\n\nSo a mountain is always changing, even when it looks still.",
        keyTakeaways: [
          "Earth's shell is made of big moving pieces.",
          "When lands push together, rock folds and rises.",
          "Rain, ice and rivers wear mountains down.",
        ],
        didYouKnow: "Rock near the top of Mount Everest holds bits of animals that lived in the sea.",
        quiz: {
          question: "What wears mountains down?",
          choices: ["Clouds pushing on them", "Rain, ice and rivers", "Birds sitting on top"],
          correctIndex: 1,
          explanation: "Water and ice break off tiny bits and carry them away.",
        },
        previewQuestion: "Can a mountain really grow?",
        tryAtHome: {
          title: "Fold some mountains",
          materials: ["Modeling clay in 3 colors", "A ruler or two small boxes"],
          steps: [
            "Press the clay into three flat layers and stack them.",
            "Put a box at each end and push slowly together.",
            "Look from the side. Can you see the layers bend? Real mountain rock bends like this.",
          ],
        },
      },
      explorer: {
        title: "Millimeters into mountains",
        dek: "Slow collisions raise land. Weather tears it down. The winner decides the height.",
        body: "Earth's outer shell is split into plates that move a few centimeters a year. Where two continents meet, neither sinks easily, because continental rock is too light. The crust shortens, folds and breaks along faults, and slabs stack up.\n\nIndia has been pushing into Asia for about 50 million years. The result is the Himalayas and the high Tibetan Plateau. The crust there is about 75 kilometers thick, twice the average. The rock at Everest's summit is limestone that formed under a sea.\n\nNot every mountain needs a collision. Volcanoes pile up their own lava and ash.\n\nWhile plates lift, erosion lowers. Rain, glaciers and rivers grind rock and carry it to the sea. If a mountain rises 1 millimeter a year more than it loses, it gains a kilometer in a million years. If the two match, it stays level. When the pushing stops, erosion wins.",
        keyTakeaways: [
          "Colliding continents fold, break and thicken the crust.",
          "Height depends on uplift minus erosion.",
          "One extra millimeter a year adds up to a kilometer in a million years.",
        ],
        didYouKnow: "The Appalachians in North America may once have been as high as the Himalayas. About 300 million years of erosion wore them down.",
        quiz: {
          question: "Why did India and Asia crumple instead of one sinking below the other?",
          choices: [
            "Both are made of light rock",
            "The deep sea held both of them up",
            "They were moving much too fast",
          ],
          correctIndex: 0,
          explanation: "Light continental crust does not sink easily, so the squeeze pushed rock upward and made it thicker.",
        },
        previewQuestion: "How can something as slow as a growing nail build Mount Everest?",
        tryAtHome: {
          title: "Uplift against rain",
          materials: ["A tray", "Damp sand", "A cup of water", "A spoon", "A ruler"],
          steps: [
            "Build a sand mountain and measure its height.",
            "Dribble water on the top with the spoon, 20 spoonfuls. Measure again.",
            "Now after every 5 spoonfuls, add one handful of sand.",
            "Can you keep the height the same? You are balancing uplift and erosion.",
          ],
        },
      },
      adult: {
        title: "Why the highest mountains are still a contest",
        dek: "Collision thickens the crust, buoyancy holds it up, and erosion keeps the score.",
        body: "The tallest ranges mark places where plates converge. When an ocean closes, two continents meet. Continental crust is thick and buoyant, so neither side sinks easily. It is squeezed, folded and stacked along faults.\n\nThe extra thickness is the secret of the height. Crust floats on denser mantle, much as wood floats on water. A thicker block stands higher and also reaches deeper. Beneath the Himalayas and Tibet the crust is about 75 kilometers thick, roughly double the average.\n\nHow fast do they rise? The answer depends on where and how one measures. The Geological Society gives more than 1 centimeter a year for the Himalayas, with erosion lowering them at about the same rate. GPS work near Everest found a rise of about 3 millimeters a year, with a large uncertainty. Either way, today's peaks are the difference between two large numbers.\n\nRemove the push and erosion takes over. The Appalachians, built between 500 and 300 million years ago, are now worn to modest heights.\n\nVietnam's highest peak, Fansipan, at 3,147 meters, contains rock more than 200 million years old. The distant effects of the Himalayan collision later raised the Hoàng Liên Sơn range further. A young landscape can be carved from very old stone.",
        keyTakeaways: [
          "Thickened crust floats higher, which supports tall ranges.",
          "Peak height reflects uplift minus erosion.",
          "The age of a mountain's rock and the age of its height are different things.",
        ],
        didYouKnow: "India once traveled north at about 9 meters per century. After it met Asia, it slowed to around half that.",
        quiz: {
          question: "What mainly supports the great height of the Himalayas?",
          choices: [
            "Hot air trapped under them",
            "Hard ice inside the peaks",
            "Very thick, buoyant crust",
          ],
          correctIndex: 2,
          explanation: "The doubled crust floats on denser mantle, with a deep root below and high ground above.",
        },
        previewQuestion: "If the Himalayas rise every year, why aren't they far higher?",
      },
      deep_dive: {
        title: "Uplift, isostasy and the argument over erosion",
        dek: "Mountains are shaped by plates below and climate above, and each may influence the other.",
        body: "Mountain belts grow mainly by crustal shortening. In the Himalayas, Indian crust slides beneath southern Tibet at roughly 2 centimeters a year, and material is transferred along great thrust faults. Uplift is uneven. It is greatest above the deep zone where slip passes from creeping to locked. Large earthquakes release the stored strain, and a peak may rise or drop suddenly. Short GPS records therefore capture only part of a longer cycle.\n\nIsostasy supplies the vertical response. In the Airy model, crust of constant density floats on denser mantle, so high ground is balanced by a deep root. The Pratt model explains differences through density instead. Real plates also have strength, and spread loads sideways by bending. All three ideas are approximations of the same balance.\n\nErosion complicates the picture. Strip rock from a range and the lighter crust rebounds, so average height falls by less than the thickness removed. If rivers cut deep valleys while ridges survive, the rebound can even lift the peaks as the average falls. In 2024, researchers proposed that a river capture near Everest had added a small amount to the mountain's recent rise.\n\nThis raises a chicken-and-egg question. Did faster uplift alter climate and speed up erosion? Or did a cooler, stormier climate deepen valleys and cause uplift that looks tectonic? Some models go further and suggest that heavy, focused erosion can draw deep, weak crust toward the surface. Others find that plate forces set the pace and climate only trims the shape. The evidence differs from range to range.\n\nThere are limits to height as well. USGS notes that the crust in this region may now be stretching sideways, letting high ground settle under gravity. A great plateau is strong enough to stand, yet weak enough to spread. The rocks at Everest's summit, limestone with fragments of trilobites and sea lilies, record how far that long struggle has carried them.",
        keyTakeaways: [
          "Uplift is uneven in space and jumps during large earthquakes.",
          "Isostatic rebound returns part of the height that erosion removes.",
          "How strongly climate controls mountain building is still debated.",
        ],
        didYouKnow: "Airy and Pratt both published their ideas about why mountains stand high in 1855. Both models are still taught.",
        quiz: {
          question: "How can erosion help lift mountain peaks?",
          choices: [
            "Carved valleys make the crust lighter",
            "Rain soaks into the rock and makes it swell",
            "Rivers carry new rock up to the top",
          ],
          correctIndex: 0,
          explanation: "Removing rock from valleys reduces the load. The whole block floats up a little, carrying the ridges with it.",
        },
        previewQuestion: "Could rain and rivers ever make a mountain taller?",
        openQuestions: [
          "How much does climate, rather than plate motion, control the height of mountain ranges?",
          "How do earthquakes and slow creep add up to long-term uplift?",
          "When did Tibet first reach its present height?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Núi cao lên như thế nào?",
        dek: "Hai mảng đất ép vào nhau, mặt đất nhăn lại và nhô lên.",
        body: "Bạn thử đẩy hai đầu chiếc khăn vào giữa xem. Khăn nhăn lại và nhô lên. Nhiều ngọn núi được tạo ra giống như thế đấy!\n\nLớp vỏ đá của Trái Đất gồm nhiều mảnh lớn gọi là mảng. Chúng nhích đi rất chậm, chậm như móng tay bạn mọc. Khi hai vùng đất gặp nhau, đá bị ép, gấp lại rồi chồng lên nhau. Sau hàng triệu năm, một ngọn núi cao hiện ra.\n\nNhưng mưa, băng và sông lại làm ngược lại. Chúng mang ngọn núi đi, từng hạt cát một.\n\nVì thế, núi luôn thay đổi, dù nhìn cứ như đứng yên.",
        keyTakeaways: [
          "Vỏ Trái Đất gồm những mảnh lớn biết di chuyển.",
          "Khi hai vùng đất ép vào nhau, đá gấp lại và nhô lên.",
          "Mưa, băng và sông bào mòn núi.",
        ],
        didYouKnow: "Trong đá gần đỉnh Everest có mảnh vụn của những con vật từng sống dưới biển.",
        quiz: {
          question: "Điều gì làm núi mòn đi?",
          choices: ["Mây đẩy vào núi", "Mưa, băng và sông", "Chim đậu trên đỉnh"],
          correctIndex: 1,
          explanation: "Nước và băng làm vỡ những mảnh nhỏ rồi mang chúng đi.",
        },
        previewQuestion: "Núi mà cũng lớn lên được sao?",
        tryAtHome: {
          title: "Gấp nên những ngọn núi",
          materials: ["Đất nặn 3 màu", "Thước kẻ hoặc hai chiếc hộp nhỏ"],
          steps: [
            "Ép đất nặn thành ba lớp phẳng rồi xếp chồng lên nhau.",
            "Đặt mỗi đầu một chiếc hộp và từ từ đẩy vào giữa.",
            "Nhìn từ bên cạnh. Bạn có thấy các lớp cong lên không? Đá trong núi thật cũng cong như vậy.",
          ],
        },
      },
      explorer: {
        title: "Từ từng milimét đến ngọn núi",
        dek: "Va chạm chậm nâng đất lên. Mưa gió kéo xuống. Bên nào thắng sẽ quyết định độ cao.",
        body: "Lớp vỏ ngoài của Trái Đất chia thành các mảng, mỗi năm di chuyển vài centimét. Ở nơi hai lục địa gặp nhau, không bên nào dễ dàng chìm xuống, vì đá lục địa khá nhẹ. Lớp vỏ bị rút ngắn, uốn nếp, nứt gãy, rồi các khối đá chồng lên nhau.\n\nẤn Độ đã ép vào châu Á suốt khoảng 50 triệu năm. Kết quả là dãy Himalaya và cao nguyên Tây Tạng. Lớp vỏ ở đó dày khoảng 75 kilômét, gấp đôi mức trung bình. Đá ở đỉnh Everest là đá vôi, vốn hình thành dưới biển.\n\nKhông phải ngọn núi nào cũng cần va chạm. Núi lửa tự đắp cao lên bằng dung nham và tro của mình.\n\nTrong khi các mảng nâng núi lên, sự xói mòn lại hạ núi xuống. Mưa, sông băng và sông ngòi nghiền đá rồi mang ra biển. Nếu mỗi năm núi được nâng nhiều hơn phần bị mòn 1 milimét, sau một triệu năm núi cao thêm một kilômét. Nếu hai bên bằng nhau, độ cao giữ nguyên. Khi lực ép không còn, xói mòn sẽ thắng.",
        keyTakeaways: [
          "Hai lục địa va chạm làm lớp vỏ uốn nếp, nứt gãy và dày lên.",
          "Độ cao phụ thuộc vào phần nâng lên trừ đi phần bị xói mòn.",
          "Mỗi năm dư một milimét thì một triệu năm sẽ thành một kilômét.",
        ],
        didYouKnow: "Dãy Appalachia ở Bắc Mỹ có lẽ từng cao như Himalaya. Khoảng 300 triệu năm xói mòn đã làm nó thấp đi.",
        quiz: {
          question: "Vì sao Ấn Độ và châu Á nhăn lại thay vì một bên chìm xuống dưới?",
          choices: [
            "Đá lục địa nhẹ nên khó chìm",
            "Nước biển nâng cả hai lên",
            "Hai bên di chuyển quá nhanh",
          ],
          correctIndex: 0,
          explanation: "Cả hai đều là vỏ lục địa nhẹ, nên lực ép đẩy đá lên cao và làm lớp vỏ dày thêm.",
        },
        previewQuestion: "Làm sao một thứ chậm như móng tay mọc lại dựng nên đỉnh Everest?",
        tryAtHome: {
          title: "Nâng núi và mưa rơi",
          materials: ["Một cái khay", "Cát ẩm", "Một cốc nước", "Một cái thìa", "Thước kẻ"],
          steps: [
            "Đắp một ngọn núi cát rồi đo chiều cao.",
            "Dùng thìa rưới 20 thìa nước lên đỉnh. Đo lại lần nữa.",
            "Lần này, cứ sau 5 thìa nước thì đắp thêm một nắm cát.",
            "Bạn có giữ được độ cao như cũ không? Bạn đang cân bằng giữa nâng lên và xói mòn đấy.",
          ],
        },
      },
      adult: {
        title: "Vì sao những ngọn núi cao nhất vẫn là một cuộc giằng co",
        dek: "Va chạm làm vỏ Trái Đất dày lên, lực nổi giữ nó cao, còn xói mòn bào nó xuống.",
        body: "Những dãy núi cao nhất đánh dấu nơi các mảng tiến lại gần nhau. Khi một đại dương khép lại, hai lục địa gặp nhau. Vỏ lục địa dày và nhẹ nên không bên nào dễ chìm. Nó bị ép, uốn nếp và chồng lên nhau dọc theo các đứt gãy.\n\nChính độ dày tăng thêm là bí quyết của chiều cao. Vỏ Trái Đất nổi trên lớp manti đặc hơn, gần giống khúc gỗ nổi trên nước. Khối càng dày thì càng nhô cao, đồng thời ăn sâu hơn xuống dưới. Dưới Himalaya và Tây Tạng, lớp vỏ dày khoảng 75 kilômét, gần gấp đôi mức trung bình.\n\nNúi cao lên nhanh cỡ nào? Câu trả lời tùy vào nơi đo và cách đo. Hội Địa chất Luân Đôn cho biết Himalaya được nâng hơn 1 centimét mỗi năm, trong khi xói mòn hạ thấp núi với tốc độ gần như vậy. Các phép đo GPS gần Everest cho kết quả khoảng 3 milimét mỗi năm, với sai số lớn. Dù theo cách nào, đỉnh núi hôm nay vẫn là hiệu số giữa hai con số lớn.\n\nKhi lực ép không còn, xói mòn chiếm ưu thế. Dãy Appalachia, hình thành từ 500 đến 300 triệu năm trước, nay chỉ còn độ cao khiêm tốn.\n\nĐỉnh cao nhất Việt Nam, Fansipan, cao 3.147 mét, có đá hơn 200 triệu năm tuổi. Về sau, ảnh hưởng từ xa của vụ va chạm Himalaya đã nâng dãy Hoàng Liên Sơn cao thêm. Một cảnh quan trẻ có thể được tạc từ những khối đá rất già.",
        keyTakeaways: [
          "Lớp vỏ dày lên nổi cao hơn, nhờ đó giữ được những dãy núi cao.",
          "Độ cao của đỉnh núi là phần nâng lên trừ đi phần xói mòn.",
          "Tuổi của đá và tuổi của độ cao ngọn núi là hai chuyện khác nhau.",
        ],
        didYouKnow: "Ấn Độ từng trôi về phía bắc khoảng 9 mét mỗi thế kỷ. Sau khi gặp châu Á, tốc độ ấy giảm khoảng một nửa.",
        quiz: {
          question: "Điều gì chủ yếu giữ cho Himalaya cao như vậy?",
          choices: [
            "Không khí nóng bị nhốt bên dưới",
            "Băng cứng bên trong các đỉnh núi",
            "Lớp vỏ rất dày và nhẹ hơn manti",
          ],
          correctIndex: 2,
          explanation: "Lớp vỏ dày gấp đôi nổi trên manti đặc hơn, bên dưới có phần rễ sâu, bên trên là vùng đất cao.",
        },
        previewQuestion: "Nếu Himalaya năm nào cũng được nâng lên, sao nó không cao hơn nữa?",
      },
      deep_dive: {
        title: "Nâng lên, đẳng tĩnh và cuộc tranh luận về xói mòn",
        dek: "Núi được tạo hình bởi các mảng bên dưới và khí hậu bên trên, và hai bên có thể tác động lẫn nhau.",
        body: "Các đai núi lớn lên chủ yếu nhờ lớp vỏ bị rút ngắn. Ở Himalaya, vỏ Ấn Độ trượt xuống dưới phía nam Tây Tạng khoảng 2 centimét mỗi năm, và đá được chuyển dịch dọc theo những đứt gãy nghịch khổng lồ. Sự nâng lên không đều. Nó mạnh nhất ở phía trên vùng sâu, nơi đứt gãy chuyển từ trượt chậm sang bị khóa chặt. Các trận động đất lớn giải phóng biến dạng đã tích tụ, khiến một đỉnh núi có thể nhô lên hoặc hạ xuống đột ngột. Vì vậy, chuỗi số liệu GPS ngắn chỉ ghi được một phần của chu kỳ dài.\n\nĐẳng tĩnh quyết định phản ứng theo chiều thẳng đứng. Trong mô hình Airy, lớp vỏ có khối lượng riêng không đổi nổi trên manti đặc hơn, nên vùng cao được cân bằng bởi phần rễ sâu. Mô hình Pratt thì giải thích sự khác biệt bằng khối lượng riêng. Các mảng thật còn có độ cứng và uốn cong để san tải trọng sang hai bên. Cả ba đều là những cách mô tả gần đúng của cùng một sự cân bằng.\n\nXói mòn khiến bức tranh phức tạp hơn. Khi đá bị bóc đi, lớp vỏ nhẹ hơn sẽ nảy lên, nên độ cao trung bình giảm ít hơn bề dày đã mất. Nếu sông khoét sâu thung lũng còn các sống núi vẫn đứng vững, sự nảy lên này thậm chí có thể nâng các đỉnh cao thêm trong khi độ cao trung bình giảm. Năm 2024, một nhóm nghiên cứu cho rằng việc một con sông cướp dòng sông khác gần Everest đã góp thêm một chút vào tốc độ nâng gần đây của ngọn núi.\n\nTừ đó nảy sinh câu hỏi kiểu con gà và quả trứng. Phải chăng núi nâng nhanh đã thay đổi khí hậu và làm xói mòn mạnh hơn? Hay khí hậu lạnh và nhiều bão tố hơn đã khoét sâu thung lũng, gây ra sự nâng lên trông giống như do kiến tạo? Một số mô hình còn cho rằng xói mòn mạnh và tập trung có thể kéo phần vỏ sâu, mềm yếu lên gần mặt đất. Những mô hình khác lại thấy lực của các mảng quyết định nhịp độ, khí hậu chỉ gọt giũa hình dáng. Bằng chứng ở mỗi dãy núi một khác.\n\nĐộ cao cũng có giới hạn. Cục Khảo sát Địa chất Hoa Kỳ lưu ý rằng lớp vỏ ở khu vực này có thể đang giãn sang hai bên, khiến vùng cao lún bớt do trọng lực. Một cao nguyên lớn đủ cứng để đứng vững, nhưng cũng đủ yếu để dần trải rộng ra. Đá ở đỉnh Everest, loại đá vôi chứa mảnh vụn bọ ba thùy và huệ biển, ghi lại quãng đường rất xa mà cuộc giằng co ấy đã đưa chúng đi.",
        keyTakeaways: [
          "Sự nâng lên không đều theo vị trí và thay đổi đột ngột khi có động đất lớn.",
          "Phản hồi đẳng tĩnh trả lại một phần độ cao mà xói mòn lấy đi.",
          "Khí hậu chi phối việc tạo núi mạnh đến đâu vẫn còn được tranh luận.",
        ],
        didYouKnow: "Airy và Pratt cùng công bố ý tưởng giải thích vì sao núi đứng cao vào năm 1855. Cả hai mô hình đến nay vẫn được giảng dạy.",
        quiz: {
          question: "Xói mòn có thể giúp nâng đỉnh núi bằng cách nào?",
          choices: [
            "Khoét thung lũng làm lớp vỏ nhẹ đi",
            "Nước mưa ngấm vào làm đá phồng to lên",
            "Sông mang đá mới lên tận đỉnh núi",
          ],
          correctIndex: 0,
          explanation: "Đá ở thung lũng bị lấy đi nên tải trọng giảm. Cả khối vỏ nổi lên một chút và nâng các sống núi theo.",
        },
        previewQuestion: "Có khi nào mưa và sông lại làm núi cao thêm không?",
        openQuestions: [
          "Khí hậu, so với chuyển động của các mảng, chi phối độ cao của các dãy núi đến mức nào?",
          "Động đất và sự trượt chậm cộng lại thành sự nâng lên lâu dài ra sao?",
          "Tây Tạng đạt độ cao như hiện nay từ khi nào?",
        ],
      },
    },
  },
});
