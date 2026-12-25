import { defineTopic, svg } from "../../define.ts";

export const howFossilsForm = defineTopic({
  slug: "how-fossils-form",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="280" cy="28" r="14" fill="#F6C453"/>
     <path d="M0 62 L46 38 L88 60 L130 34 L186 62 Z" fill="#B7CBB0"/>
     <path d="M0 58 L188 58 Q204 62 214 78 L226 96 Q240 104 262 104 L320 104 L320 200 L0 200 Z" fill="#C9A66B"/>
     <path d="M0 58 L188 58 Q200 60 207 68 L0 68 Z" fill="#6B8F5E"/>
     <path d="M0 84 L217 84 L226 96 Q234 101 242 103 L0 104 Z" fill="#B5854B"/>
     <rect y="104" width="320" height="96" fill="#7F5539"/>
     <path d="M0 104 L320 104 L320 134 L0 134 Z" fill="#9C6B3F"/>
     <path d="M0 130 Q80 124 160 131 T320 130 L320 172 L0 172 Z" fill="#7F5539"/>
     <path d="M0 162 Q80 156 160 163 T320 162 L320 200 L0 200 Z" fill="#5E4030"/>
     <g fill="#8A6238" opacity="0.6"><circle cx="30" cy="94" r="2"/><circle cx="76" cy="90" r="1.600"/><circle cx="130" cy="96" r="2"/><circle cx="180" cy="92" r="1.600"/><circle cx="22" cy="76" r="1.600"/><circle cx="110" cy="76" r="1.800"/><circle cx="164" cy="78" r="1.500"/></g>
     <g stroke="#F4EBD9" fill="none" stroke-linecap="round"><path d="M40 150 Q62 134 92 128 Q124 118 152 122 Q172 124 186 112" stroke-width="4.500"/><path d="M96 128 q-4 12 3 18 M106 125 q-4 14 3 21 M116 122 q-4 15 3 23 M126 121 q-4 14 3 21 M136 121 q-3 12 3 18" stroke-width="2.600"/><path d="M90 130 L84 146 L90 158 L98 159 M146 123 L152 138 L146 152 L154 154" stroke-width="3.600"/></g>
     <path d="M182 116 Q184 104 198 104 L214 108 Q220 111 216 115 L198 119 Q188 122 182 116 Z" fill="#F4EBD9"/><circle cx="196" cy="110" r="2.400" fill="#7F5539"/><path d="M202 115 l2 3 l2 -3.500 l2 3 l2 -3.500 l2 2.600" stroke="#7F5539" stroke-width="1" fill="none"/>
     <g fill="none" stroke="#E6D3B3" stroke-width="2" stroke-linecap="round"><path d="M34 180 a9 9 0 1 1 9 9 a6 6 0 1 1 -2 -11 a3 3 0 1 1 1 5"/><path d="M262 178 a8 8 0 1 1 8 8 a5 5 0 1 1 -2 -9"/></g>
     <g fill="#E6D3B3"><path d="M110 182 Q118 172 126 182 Q124 190 118 190 Q112 190 110 182 Z"/><path d="M196 178 Q203 169 210 178 Q208 185 203 185 Q198 185 196 178 Z"/></g>
     <g stroke="#7F5539" stroke-width="1"><path d="M118 177 V189 M114 179 L117 189 M122 179 L119 189 M203 173 V184 M199.500 175 L202 184 M206.500 175 L204 184"/></g>
     <g fill="none" stroke="#6FC3DF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M58 106 v14 M54 116 l4 5 l4 -5 M170 134 v12 M166 142 l4 5 l4 -5 M118 100 v12 M114 108 l4 5 l4 -5"/></g>
     <g stroke-linecap="round"><path d="M256 104 L262 88 M272 104 L268 88" stroke="#1D3557" stroke-width="5"/><path d="M264 90 L262 72" stroke="#E76F51" stroke-width="11"/><path d="M260 76 L244 86 L232 96" stroke="#E0A875" stroke-width="4" fill="none"/></g>
     <circle cx="261" cy="60" r="7" fill="#E0A875"/><path d="M250 57 Q261 45 272 57 Z" fill="#F6C453"/><path d="M247 57.500 H275" stroke="#F6C453" stroke-width="3" stroke-linecap="round"/>
     <path d="M234 94 L224 102" stroke="#6B4F3A" stroke-width="3" stroke-linecap="round"/><path d="M226 98 L220 106 L217 102 Z" fill="#F4F1EA"/>
     <rect x="290" y="92" width="18" height="12" rx="2" fill="#2A9D8F"/><path d="M294 92 q5 -7 10 0" stroke="#2A9D8F" stroke-width="2" fill="none"/>
     <rect x="24" y="40" width="4" height="19" fill="#6B4F3A"/><circle cx="26" cy="34" r="11" fill="#4C7A5D"/><rect x="150" y="44" width="4" height="15" fill="#6B4F3A"/><circle cx="152" cy="38" r="9" fill="#588B6A"/>`,
    "#CFE6EE",
  ),
  relatedSlugs: ["why-dinosaurs-disappeared", "how-mountains-grow", "how-evolution-works"],
  vocabulary: [
    {
      id: "fossil",
      term: { en: "fossil", vi: "hóa thạch" },
      explanation: {
        en: "Remains or traces of ancient life preserved in rock or other natural materials.",
        vi: "Di tích hoặc dấu vết của sinh vật thời xưa được giữ lại trong đá hay vật liệu tự nhiên khác.",
      },
    },
    {
      id: "sediment",
      term: { en: "sediment", vi: "trầm tích" },
      explanation: {
        en: "Mud, sand, silt and other bits that settle in layers. Over time the layers can harden into rock.",
        vi: "Bùn, cát và các hạt nhỏ lắng xuống thành từng lớp. Lâu dần các lớp ấy có thể cứng lại thành đá.",
      },
    },
    {
      id: "permineralization",
      term: { en: "permineralization", vi: "sự thấm khoáng" },
      explanation: {
        en: "The process in which minerals from water fill the tiny spaces in bone, wood or shell.",
        vi: "Quá trình khoáng chất trong nước lấp vào những khoảng trống nhỏ của xương, gỗ hoặc vỏ.",
      },
    },
    {
      id: "trace-fossil",
      term: { en: "trace fossil", vi: "hóa thạch dấu vết" },
      explanation: {
        en: "A sign of what an animal did, such as a footprint, burrow or dropping.",
        vi: "Dấu hiệu cho biết con vật đã làm gì, như dấu chân, hang hay phân.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Most animals that ever lived left fossils.",
      reality:
        "Fossils are rare. Most bodies are eaten or rot away. Only a few are buried quickly enough, and only some of those are ever found.",
    },
    vi: {
      myth: "Hầu hết động vật từng sống đều để lại hóa thạch.",
      reality:
        "Hóa thạch rất hiếm. Phần lớn xác sinh vật bị ăn hoặc phân hủy hết. Chỉ một số ít được vùi đủ nhanh, và trong đó chỉ một phần được tìm thấy.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where do most of the fossils we find come from?",
      choices: ["Jungle animals", "Sea animals", "Mountain animals"],
      correctIndex: 1,
      explanation: "About 99 percent are from sea animals, because sand and mud can cover them quickly.",
    },
    vi: {
      question: "Đoán trước: phần lớn hóa thạch tìm thấy là của những loài nào?",
      choices: ["Động vật trong rừng", "Sinh vật biển", "Động vật trên núi"],
      correctIndex: 1,
      explanation: "Khoảng 99 phần trăm là của sinh vật biển, vì cát và bùn có thể vùi chúng rất nhanh.",
    },
  },
  coReadPrompts: {
    en: [
      "If something of ours became a fossil, what would people guess about our family?",
      "What can a footprint tell you that a bone cannot?",
      "If you found a fossil on a walk, who should we show it to?",
    ],
    vi: [
      "Nếu một món đồ của nhà mình thành hóa thạch, người đời sau sẽ đoán gì về gia đình mình?",
      "Dấu chân có thể kể cho mình điều gì mà xương không kể được?",
      "Nếu đi chơi mà tìm thấy hóa thạch, mình nên báo cho ai?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does a bone turn to stone?",
        dek: "Mud hides it, water fills it, and wind and rain bring it back.",
        body: "Long ago, a dinosaur died beside a river. Its soft parts rotted away, but the bones stayed. Then mud covered them like a blanket.\n\nMore mud came, layer after layer. The layers got heavy and turned to rock.\n\nWater trickled through the bones. It left behind tiny bits of mineral, and slowly the bones became stony.\n\nMillions of years went by. The land was pushed up. Rain and wind wore the rock away. One day somebody looked down and said, \"Wow, a fossil!\"",
        keyTakeaways: [
          "Fossils need quick burying, often in mud.",
          "Water leaves minerals that make bones stony.",
          "Rain and wind can uncover fossils again.",
        ],
        didYouKnow: "Even dinosaur poop can become a fossil. It has a special name: coprolite.",
        quiz: {
          question: "What covered the dinosaur's bones?",
          choices: ["Paint", "Feathers", "Mud"],
          correctIndex: 2,
          explanation: "Mud hid the bones and kept them safe for a very long time.",
        },
        previewQuestion: "How can a bone last for millions of years?",
        tryAtHome: {
          title: "Bury a toy fossil",
          materials: ["A small plastic toy or shell", "A bowl", "Sand and soil in two colors", "A soft brush"],
          steps: [
            "Lay the toy in the bowl. Cover it with a layer of sand, then a layer of soil, then sand again.",
            "Press down gently. You have made layers, like real rock.",
            "Ask a friend to brush the layers off slowly. Which layer went in first?",
          ],
        },
      },
      explorer: {
        title: "The long, lucky road to becoming a fossil",
        dek: "Burial, minerals, uplift and weather must all do their part.",
        body: "Very few living things become fossils. Most are eaten or rot. The chance is best when a body is covered quickly by mud, sand or volcanic ash. Buried remains get less oxygen, so they decay more slowly.\n\nLayers of sediment pile up. Their weight squeezes the lower layers until they harden into sedimentary rock. Groundwater seeps through spaces in the bone and leaves mineral crystals behind. This is called permineralization.\n\nSometimes a shell dissolves completely and leaves a hollow mold. If minerals or sediment fill it, a cast forms. Footprints, burrows and droppings are trace fossils. They show how animals behaved.\n\nTo be found, a fossil must come back up. Moving plates lift the rock, and weather strips the layers above. That is why shells from an ancient sea lie high in the Himalayas. If you find a fossil, take a photo, leave it in place and tell a museum or park.",
        keyTakeaways: [
          "Quick burial slows decay and gives fossils a chance.",
          "Minerals from groundwater fill spaces in bone.",
          "Molds, casts and footprints are fossils too.",
        ],
        didYouKnow: "Tree trunks can turn to stone so neatly that you can still count their growth rings.",
        quiz: {
          question: "What is a cast fossil?",
          choices: [
            "Minerals that filled an empty mold",
            "A bone broken by a heavy falling rock",
            "A drawing of an animal made by early people",
          ],
          correctIndex: 0,
          explanation: "First the shell dissolves and leaves a mold. Then the space fills up and makes a copy.",
        },
        previewQuestion: "What had to go right for a dinosaur bone to reach a museum?",
        tryAtHome: {
          title: "Turn a sponge into a stony bone",
          materials: ["A thin strip of kitchen sponge", "Warm water", "Salt", "A plate"],
          steps: [
            "Cut the sponge into a bone shape. Its holes are like the spaces in real bone.",
            "Stir salt into warm water until no more dissolves. Soak the sponge in it.",
            "Leave it on the plate in the sun for several days, adding salty water once a day.",
            "Feel it when it is dry. Minerals have filled the holes and made it stiff.",
          ],
        },
      },
      adult: {
        title: "Why fossils exist at all, and why so few",
        dek: "A fossil is what survives a long chain of unlikely events.",
        body: "Death normally leads to recycling. Scavengers, microbes and weather take a body apart. Fossilization starts when something interrupts that, usually rapid burial beneath sediment settling in a sea, lake or river. Hard parts such as shells, teeth and bones have the best chance.\n\nBurial is the beginning. As sediment thickens and hardens, groundwater carries dissolved minerals, often silica, calcite or iron compounds, into the pores of the remains. In some fossils much of the original material survives with its spaces filled. In others it is replaced. A shell may also dissolve and leave a mold. Fine sediment, amber, ice or peat can, in rare cases, preserve skin, feathers or whole insects.\n\nThe result is a lopsided record. The Natural History Museum in London estimates that about 99 percent of fossils found are from marine animals. Creatures of jungles and mountains are scarce, because their remains seldom get buried. An absent fossil does not prove an absent animal.\n\nFinally, rock must return to the surface and someone must look at the right time, before weather destroys what it has uncovered.\n\nVietnam has its own archive. The Đồng Văn Karst Plateau in the far north, now a UNESCO Global Geopark, holds sea fossils about 500 million years old. Visitors should leave them in place, because their position in the rock is part of the evidence.",
        keyTakeaways: [
          "Rapid burial interrupts normal decay.",
          "Remains may be filled, replaced, molded or, rarely, preserved whole.",
          "The fossil record favors hard-bodied animals that lived in water.",
        ],
        didYouKnow: "The word fossil comes from the Latin fossilis, meaning \"dug up\".",
        quiz: {
          question: "Why are fossils of jungle animals scarce?",
          choices: [
            "Jungles only appeared a short time ago",
            "Their remains rarely get buried fast",
            "Jungle animals have no bones or teeth",
          ],
          correctIndex: 1,
          explanation: "Without rapid burial, bodies are eaten or decay before they can be preserved.",
        },
        previewQuestion: "What does it mean when a fossil has never been found?",
      },
      deep_dive: {
        title: "Taphonomy: reading what the fossil record leaves out",
        dek: "Between a living community and a museum drawer lie many filters. Scientists study the filters too.",
        body: "Taphonomy is the study of what happens to organisms between death and discovery. It treats each fossil as the survivor of a series of filters: decay, scavenging, transport, burial, chemical change, uplift, erosion and, last of all, human collecting.\n\nChemistry decides much of the outcome. In permineralization, water saturated with minerals enters pores and deposits crystals, often silica, calcite or pyrite. Silica can preserve wood cell by cell. Replacement goes further and swaps the original mineral for another. Molds and casts retain the outer form but lose the internal structure. In compression, pressure squeezes a leaf into a dark film. A single bed may contain several of these, depending on local acidity, oxygen and water flow.\n\nExceptional deposits, known by the German name Lagerstätten, relax the usual rule that only hard parts endure. Rapid burial and very low oxygen can preserve soft tissue, as in the Burgess Shale of Canada and the Maotianshan Shales of China. Such sites reveal what ordinary rock hides. Soft-bodied organisms may make up from 30 to 100 percent of a living community, yet most fossil assemblages keep none of them.\n\nThis has consequences for reasoning. A species' oldest known fossil gives a minimum age, not its birthday. Its last known fossil may come well before its true extinction, an effect named after Signor and Lipps. A bed crowded with one species may record abundance, tougher shells or a current that swept shells together.\n\nResearchers respond by comparing many sites, running decay experiments and building the filters into statistical models. They also publish the exact layer and position of each find. A bone without that context can still be beautiful, but it can no longer say when it lived, what lived beside it or how it came to rest. For that reason careful excavation often matters as much as the fossil itself.",
        keyTakeaways: [
          "Every fossil has passed through physical, chemical and human filters.",
          "Rare low-oxygen deposits show how much soft-bodied life is usually missing.",
          "First and last known fossils only bracket when a species lived.",
        ],
        didYouKnow: "Animals that molt, such as trilobites, can be overrepresented, because one animal could leave several shells behind.",
        quiz: {
          question: "What does a species' oldest known fossil tell us?",
          choices: [
            "The exact year when the species first began",
            "That nothing like it had ever lived earlier",
            "It was already alive by that time",
          ],
          correctIndex: 2,
          explanation: "Fossilization is rare, so earlier members may simply not have been preserved or found. The species may be much older.",
        },
        previewQuestion: "How can scientists study animals that left almost nothing behind?",
        openQuestions: [
          "How many ancient groups left no fossils that we could ever find?",
          "How long can original molecules, such as proteins, survive inside fossil bone?",
          "Which chemical conditions best preserve soft tissue, and how quickly must they act?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Xương hóa đá bằng cách nào?",
        dek: "Bùn giấu xương đi, nước lấp đầy xương, rồi mưa gió đưa xương trở lại.",
        body: "Ngày xửa ngày xưa, có một chú khủng long chết bên bờ sông. Phần mềm phân hủy hết, chỉ còn lại xương. Rồi bùn phủ lên xương như một tấm chăn.\n\nBùn lại kéo đến, hết lớp này đến lớp khác. Các lớp bùn nặng dần rồi hóa thành đá.\n\nNước len lỏi vào trong xương. Nước để lại những hạt khoáng chất tí xíu, và xương từ từ cứng như đá.\n\nHàng triệu năm trôi qua. Mặt đất được nâng lên. Mưa gió bào mòn đá. Một ngày nọ, có người nhìn xuống và reo lên: “Ôi, hóa thạch!”",
        keyTakeaways: [
          "Muốn thành hóa thạch thì phải được vùi nhanh, thường là trong bùn.",
          "Nước để lại khoáng chất làm xương cứng như đá.",
          "Mưa gió có thể làm hóa thạch lộ ra.",
        ],
        didYouKnow: "Ngay cả phân khủng long cũng có thể thành hóa thạch đấy! Hóa thạch ấy có tên riêng là coprolite.",
        quiz: {
          question: "Thứ gì đã phủ lên xương khủng long?",
          choices: ["Sơn", "Lông vũ", "Bùn"],
          correctIndex: 2,
          explanation: "Bùn che kín và giữ cho xương an toàn suốt một thời gian rất dài.",
        },
        previewQuestion: "Làm sao một khúc xương tồn tại được hàng triệu năm?",
        tryAtHome: {
          title: "Chôn một hóa thạch đồ chơi",
          materials: ["Một món đồ chơi nhựa nhỏ hoặc vỏ sò", "Một cái bát to", "Cát và đất khác màu", "Một chiếc cọ mềm"],
          steps: [
            "Đặt đồ chơi vào bát. Phủ một lớp cát, một lớp đất, rồi lại một lớp cát.",
            "Ấn nhẹ xuống. Bạn vừa tạo ra các lớp giống như trong đá thật.",
            "Rủ bạn dùng cọ quét từ từ từng lớp. Lớp nào được cho vào đầu tiên nhỉ?",
          ],
        },
      },
      explorer: {
        title: "Con đường dài và may mắn để trở thành hóa thạch",
        dek: "Vùi lấp, khoáng chất, đất nâng lên và mưa gió đều phải góp phần.",
        body: "Rất ít sinh vật trở thành hóa thạch. Phần lớn bị ăn hoặc phân hủy. Cơ hội cao nhất là khi xác được bùn, cát hoặc tro núi lửa phủ kín thật nhanh. Bị vùi thì ít oxygen hơn, nên sự phân hủy chậm lại.\n\nCác lớp trầm tích chồng lên nhau. Sức nặng ép những lớp bên dưới đến khi chúng cứng lại thành đá trầm tích. Nước ngầm thấm qua các khoảng trống trong xương và để lại tinh thể khoáng. Quá trình này gọi là sự thấm khoáng.\n\nCó khi vỏ sò tan hết, để lại một khuôn rỗng. Nếu khoáng chất hay trầm tích lấp vào, ta có một bản đúc. Dấu chân, hang và phân là hóa thạch dấu vết. Chúng cho biết con vật đã sinh hoạt thế nào.\n\nMuốn được tìm thấy, hóa thạch phải trở lên mặt đất. Các mảng kiến tạo nâng đá lên, rồi mưa gió bóc đi các lớp bên trên. Vì vậy, vỏ sinh vật của một vùng biển cổ lại nằm trên dãy Himalaya cao vút. Nếu bạn tìm thấy hóa thạch, hãy chụp ảnh, để nguyên tại chỗ và báo cho bảo tàng hoặc ban quản lý khu vực.",
        keyTakeaways: [
          "Vùi nhanh làm chậm sự phân hủy, nhờ đó mới có cơ hội thành hóa thạch.",
          "Khoáng chất trong nước ngầm lấp vào các khoảng trống của xương.",
          "Khuôn, bản đúc và dấu chân cũng là hóa thạch.",
        ],
        didYouKnow: "Có thân cây hóa đá giữ được cấu trúc rõ đến mức ta vẫn đếm được vòng gỗ.",
        quiz: {
          question: "Hóa thạch dạng bản đúc là gì?",
          choices: [
            "Khoáng chất lấp đầy một khuôn rỗng",
            "Khúc xương bị tảng đá rơi làm gãy đôi",
            "Hình vẽ con vật của người thời xưa",
          ],
          correctIndex: 0,
          explanation: "Đầu tiên vỏ sò tan đi, để lại khuôn. Sau đó khoảng trống được lấp đầy và tạo thành bản sao.",
        },
        previewQuestion: "Cần những may mắn nào để một khúc xương khủng long đến được bảo tàng?",
        tryAtHome: {
          title: "Biến miếng bọt biển thành “xương đá”",
          materials: ["Một miếng bọt biển rửa bát mỏng", "Nước ấm", "Muối", "Một cái đĩa"],
          steps: [
            "Cắt miếng bọt biển thành hình khúc xương. Các lỗ của nó giống khoảng trống trong xương thật.",
            "Khuấy muối vào nước ấm đến khi muối không tan thêm nữa. Ngâm miếng bọt biển vào.",
            "Đặt lên đĩa, phơi nắng vài ngày, mỗi ngày thêm nước muối một lần.",
            "Khi khô, hãy sờ thử. Khoáng chất đã lấp vào các lỗ và làm nó cứng lại.",
          ],
        },
      },
      adult: {
        title: "Vì sao có hóa thạch, và vì sao lại hiếm đến thế",
        dek: "Hóa thạch là thứ còn lại sau cả một chuỗi sự kiện ít khi xảy ra.",
        body: "Thông thường, cái chết dẫn tới sự tái tạo. Động vật ăn xác, vi sinh vật và thời tiết sẽ phân rã cơ thể. Quá trình hóa thạch bắt đầu khi có điều gì đó làm gián đoạn chuỗi ấy, thường là việc bị vùi nhanh dưới trầm tích lắng ở biển, hồ hoặc sông. Phần cứng như vỏ, răng và xương có nhiều cơ hội nhất.\n\nVùi lấp mới chỉ là bước đầu. Khi trầm tích dày lên và cứng lại, nước ngầm mang khoáng chất hòa tan, thường là silica, calcite hoặc hợp chất sắt, vào các lỗ nhỏ của di tích. Ở một số hóa thạch, phần lớn vật liệu ban đầu vẫn còn, chỉ có khoảng trống được lấp đầy. Ở số khác, vật liệu ấy bị thay thế. Vỏ sinh vật cũng có thể tan đi và để lại khuôn. Trong những trường hợp hiếm hoi, trầm tích mịn, hổ phách, băng hoặc than bùn giữ được cả da, lông vũ hay nguyên con côn trùng.\n\nKết quả là một kho tư liệu rất lệch. Bảo tàng Lịch sử Tự nhiên ở Luân Đôn ước tính khoảng 99 phần trăm hóa thạch tìm được là của động vật biển. Các loài sống trong rừng rậm và trên núi rất hiếm gặp, vì xác của chúng ít khi được vùi lấp. Không tìm thấy hóa thạch không có nghĩa là loài ấy chưa từng tồn tại.\n\nCuối cùng, đá phải trở lại mặt đất và phải có người đến xem đúng lúc, trước khi mưa gió phá hủy chính thứ mà nó vừa làm lộ ra.\n\nViệt Nam cũng có kho tư liệu của riêng mình. Cao nguyên đá Đồng Văn ở cực Bắc, nay là Công viên địa chất toàn cầu UNESCO, có những hóa thạch sinh vật biển khoảng 500 triệu năm tuổi. Du khách nên để chúng nguyên tại chỗ, vì vị trí trong đá cũng là một phần của bằng chứng.",
        keyTakeaways: [
          "Vùi lấp nhanh làm gián đoạn quá trình phân hủy thông thường.",
          "Di tích có thể được lấp đầy, thay thế, để lại khuôn hoặc hiếm khi còn nguyên vẹn.",
          "Hồ sơ hóa thạch thiên về động vật có phần cứng và sống dưới nước.",
        ],
        didYouKnow: "Từ “fossil” trong tiếng Anh bắt nguồn từ tiếng Latinh fossilis, nghĩa là “đào lên được”.",
        quiz: {
          question: "Vì sao hóa thạch của động vật rừng rậm rất hiếm?",
          choices: [
            "Vì rừng rậm mới xuất hiện gần đây",
            "Vì xác của chúng ít khi được vùi nhanh",
            "Vì động vật rừng rậm không có xương",
          ],
          correctIndex: 1,
          explanation: "Nếu không được vùi nhanh, xác sẽ bị ăn hoặc phân hủy trước khi kịp được bảo tồn.",
        },
        previewQuestion: "Chưa từng tìm thấy hóa thạch của một loài thì điều đó có nghĩa gì?",
      },
      deep_dive: {
        title: "Taphonomy: đọc những gì hồ sơ hóa thạch bỏ sót",
        dek: "Giữa một quần xã đang sống và ngăn kéo bảo tàng có rất nhiều bộ lọc. Các nhà khoa học nghiên cứu cả những bộ lọc ấy.",
        body: "Taphonomy là ngành nghiên cứu những gì xảy ra với sinh vật từ lúc chết đến lúc được phát hiện. Ngành này coi mỗi hóa thạch là kẻ sống sót qua một loạt bộ lọc: phân hủy, bị ăn xác, bị cuốn trôi, vùi lấp, biến đổi hóa học, nâng lên, xói mòn và cuối cùng là việc thu thập của con người.\n\nHóa học quyết định phần lớn kết quả. Trong sự thấm khoáng, nước bão hòa khoáng chất đi vào các lỗ rỗng và để lại tinh thể, thường là silica, calcite hoặc pyrit. Silica có thể bảo tồn gỗ đến từng tế bào. Sự thay thế đi xa hơn, đổi khoáng vật ban đầu lấy khoáng vật khác. Khuôn và bản đúc giữ được hình dáng bên ngoài nhưng mất cấu trúc bên trong. Khi bị nén ép, chiếc lá chỉ còn là một lớp màng sẫm màu. Một lớp đá có thể chứa vài kiểu như vậy, tùy theo độ acid, lượng oxygen và dòng nước ở từng chỗ.\n\nNhững nơi bảo tồn đặc biệt, có tên tiếng Đức là Lagerstätten, phá vỡ quy tắc rằng chỉ phần cứng mới còn lại. Vùi lấp nhanh và rất ít oxygen có thể giữ được mô mềm, như ở đá phiến Burgess tại Canada và Mạo Thiên Sơn tại Trung Quốc. Những nơi này hé lộ điều mà đá thông thường che giấu. Những sinh vật không có phần cứng có thể chiếm từ 30 đến 100 phần trăm một quần xã sống, nhưng hầu hết các tập hợp hóa thạch không giữ lại loài nào trong số đó.\n\nĐiều này ảnh hưởng đến cách suy luận. Hóa thạch cổ nhất đã biết của một loài chỉ cho biết tuổi tối thiểu, không phải ngày ra đời của loài. Hóa thạch cuối cùng đã biết có thể xuất hiện sớm hơn nhiều so với lúc loài thật sự tuyệt chủng, hiện tượng mang tên Signor và Lipps. Một lớp đá dày đặc một loài có thể phản ánh số lượng đông, vỏ bền hơn, hoặc chỉ là dòng nước đã dồn vỏ lại một chỗ.\n\nCác nhà nghiên cứu xử lý điều đó bằng cách so sánh nhiều địa điểm, làm thí nghiệm phân hủy và đưa các bộ lọc vào mô hình thống kê. Họ cũng công bố chính xác lớp đá và vị trí của từng phát hiện. Một khúc xương thiếu bối cảnh vẫn có thể đẹp, nhưng không còn cho biết nó sống khi nào, bên cạnh những loài gì và vì sao nằm lại ở đó. Bởi vậy, việc khai quật cẩn thận nhiều khi quan trọng không kém chính hóa thạch.",
        keyTakeaways: [
          "Mỗi hóa thạch đều đã đi qua các bộ lọc vật lý, hóa học và con người.",
          "Những nơi ít oxygen hiếm hoi cho thấy sinh vật không có phần cứng thường bị bỏ sót nhiều đến mức nào.",
          "Hóa thạch đầu tiên và cuối cùng đã biết chỉ cho khoảng thời gian gần đúng mà loài từng sống.",
        ],
        didYouKnow: "Những loài lột xác như bọ ba thùy có thể xuất hiện nhiều hơn thực tế, vì một con để lại được vài lớp vỏ.",
        quiz: {
          question: "Hóa thạch cổ nhất đã biết của một loài cho ta biết điều gì?",
          choices: [
            "Chính xác năm loài ấy ra đời",
            "Trước đó không có sinh vật nào tương tự",
            "Lúc đó loài này đã có mặt rồi",
          ],
          correctIndex: 2,
          explanation: "Hóa thạch rất hiếm, nên những cá thể sớm hơn có thể đơn giản là chưa được bảo tồn hoặc chưa được tìm thấy. Loài có thể còn cổ hơn nhiều.",
        },
        previewQuestion: "Làm sao nghiên cứu những loài gần như không để lại dấu vết gì?",
        openQuestions: [
          "Có bao nhiêu nhóm sinh vật cổ không để lại hóa thạch nào mà ta có thể tìm thấy?",
          "Các phân tử ban đầu, như protein, có thể tồn tại bao lâu trong xương hóa thạch?",
          "Điều kiện hóa học nào bảo tồn mô mềm tốt nhất, và phải tác động nhanh đến mức nào?",
        ],
      },
    },
  },
});
