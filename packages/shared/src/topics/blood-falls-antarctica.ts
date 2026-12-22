import { defineTopic, svg } from "../define.ts";

export const bloodFallsAntarctica = defineTopic({
  slug: "blood-falls-antarctica",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="276" cy="36" r="22" fill="#F4F1EA" opacity="0.35"/>
     <circle cx="276" cy="36" r="13" fill="#F6C453"/>
     <path d="M0 84 L40 64 L84 76 L130 50 L176 72 L222 54 L266 70 L320 58 L320 140 L0 140 Z" fill="#8C7A66"/>
     <path d="M190 124 L244 92 L320 102 L320 160 L190 160 Z" fill="#6B4F3A"/>
     <path d="M0 74 C70 66 150 72 210 86 L198 92 L0 96 Z" fill="#F4F1EA"/>
     <path d="M0 96 L198 92 L210 86 L224 158 L0 162 Z" fill="#8FCBEF"/>
     <path d="M18 96 L32 96 L28 161 L14 161 Z" fill="#F4F1EA" opacity="0.55"/>
     <path d="M62 95 L72 95 L70 160 L58 160 Z" fill="#F4F1EA" opacity="0.55"/>
     <path d="M166 93 L178 93 L182 159 L170 159 Z" fill="#F4F1EA" opacity="0.55"/>
     <line x1="46" y1="100" x2="44" y2="156" stroke="#277DA1" stroke-width="2" opacity="0.55"/>
     <line x1="90" y1="98" x2="92" y2="156" stroke="#277DA1" stroke-width="2" opacity="0.55"/>
     <line x1="154" y1="96" x2="156" y2="156" stroke="#277DA1" stroke-width="2" opacity="0.55"/>
     <line x1="202" y1="94" x2="214" y2="154" stroke="#277DA1" stroke-width="2" opacity="0.55"/>
     <path d="M0 160 L224 156 L320 158 L320 200 L0 200 Z" fill="#F4F1EA"/>
     <path d="M20 180 L80 176 M160 188 L230 185 M40 194 L110 192" stroke="#8FCBEF" stroke-width="2.5" stroke-linecap="round"/>
     <ellipse cx="124" cy="92" rx="20" ry="4" fill="#C45C4A" opacity="0.8"/>
     <path d="M113 94 L131 94 C131 108 135 120 133 132 C132 144 137 152 142 160 L104 160 C109 152 112 144 111 132 C110 120 115 108 113 94 Z" fill="#C45C4A"/>
     <path d="M121 96 C121 110 124 122 121 134 C119 144 121 152 123 160" stroke="#9B2226" stroke-width="5" stroke-linecap="round" fill="none"/>
     <path d="M134 97 C137 107 140 115 141 124" stroke="#C45C4A" stroke-width="3.5" stroke-linecap="round" fill="none"/>
     <path d="M129 100 C129 116 131 128 130 140" stroke="#E07A5F" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <ellipse cx="124" cy="164" rx="42" ry="8" fill="#C45C4A"/>
     <ellipse cx="120" cy="165" rx="22" ry="4.5" fill="#9B2226"/>
     <ellipse cx="154" cy="170" rx="16" ry="3" fill="#E07A5F" opacity="0.8"/>
     <line x1="285" y1="176" x2="304" y2="195" stroke="#2B2D42" stroke-width="8" stroke-linecap="round"/>
     <circle cx="264" cy="155" r="30" fill="#F4E1C1" stroke="#2B2D42" stroke-width="5"/>
     <circle cx="252" cy="146" r="5" fill="#C45C4A"/>
     <circle cx="270" cy="140" r="3.5" fill="#E07A5F"/>
     <circle cx="276" cy="160" r="4.5" fill="#9B2226"/>
     <circle cx="256" cy="166" r="3" fill="#E07A5F"/>
     <circle cx="282" cy="148" r="2.5" fill="#C45C4A"/>
     <path d="M246 156 L258 152" stroke="#6D597A" stroke-width="5" stroke-linecap="round"/>
     <path d="M264 170 L276 174" stroke="#2A9D8F" stroke-width="5" stroke-linecap="round"/>`,
    "#8FCBEF",
  ),
  relatedSlugs: ["why-mars-is-red", "tardigrades-in-space", "why-ice-floats"],
  vocabulary: [
    {
      id: "glacier",
      term: { en: "glacier", vi: "sông băng" },
      explanation: {
        en: "A huge mass of ice, built from snow packed down over many years, that creeps slowly downhill like a frozen river.",
        vi: "Một khối băng khổng lồ, hình thành từ tuyết nén chặt qua nhiều năm, trườn rất chậm xuống thấp như một dòng sông đóng băng.",
      },
    },
    {
      id: "brine",
      term: { en: "brine", vi: "nước muối đậm đặc" },
      explanation: {
        en: "Water with a large amount of salt dissolved in it, often much saltier than seawater.",
        vi: "Nước có rất nhiều muối hòa tan, thường mặn hơn nước biển nhiều.",
      },
    },
    {
      id: "oxidation",
      term: { en: "oxidation", vi: "sự oxy hóa" },
      explanation: {
        en: "A chemical change in which a substance such as iron reacts with oxygen. Oxidised iron is often red, orange, or brown.",
        vi: "Phản ứng hóa học trong đó một chất, chẳng hạn sắt, kết hợp với oxygen. Sắt bị oxy hóa thường có màu đỏ, cam hoặc nâu.",
      },
    },
    {
      id: "freezing-point",
      term: { en: "freezing point", vi: "điểm đóng băng" },
      explanation: {
        en: "The temperature at which a liquid turns solid. Dissolved salt lowers it, so salty water stays liquid below 0 °C.",
        vi: "Nhiệt độ mà tại đó chất lỏng hóa rắn. Muối hòa tan làm điểm này hạ xuống, nên nước mặn vẫn ở dạng lỏng dưới 0 °C.",
      },
    },
    {
      id: "extremophile",
      term: { en: "extremophile", vi: "sinh vật ưa cực" },
      explanation: {
        en: "A living thing that thrives where most life could not, such as in extreme cold, saltiness, or total darkness.",
        vi: "Sinh vật sống khỏe ở nơi phần lớn sự sống không chịu nổi, như lạnh khắc nghiệt, mặn chát hay tối hoàn toàn.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Blood Falls is red because blood or red algae color the ice.",
      reality:
        "No blood is involved, and the early guess of red algae was wrong. Salty, iron-rich water seeps out from under the glacier. It is clear underground and turns rusty red-orange when its iron meets the oxygen in the air.",
    },
    vi: {
      myth: "Thác Máu có màu đỏ vì máu hoặc tảo đỏ nhuộm màu băng.",
      reality:
        "Chẳng có giọt máu nào, và phỏng đoán tảo đỏ thuở ban đầu cũng sai. Nước muối giàu sắt rỉ ra từ dưới sông băng. Khi còn dưới lòng đất, nước ấy trong suốt, chỉ ngả đỏ cam như gỉ sắt khi sắt gặp oxygen trong không khí.",
    },
  },
  prediction: {
    en: {
      question:
        "Guess first: what color is the Blood Falls water while it is still hidden under the glacier?",
      choices: ["Clear", "Bright red", "Black"],
      correctIndex: 0,
      explanation:
        "Under the ice the brine is clear. It turns red only after its iron meets oxygen in the air.",
    },
    vi: {
      question: "Đoán trước: khi còn ẩn dưới sông băng, nước của Thác Máu có màu gì?",
      choices: ["Trong suốt", "Đỏ tươi", "Đen"],
      correctIndex: 0,
      explanation:
        "Dưới lớp băng, nước muối trong suốt. Nó chỉ ngả đỏ sau khi sắt gặp khí oxygen (khí oxy) trong không khí.",
    },
  },
  coReadPrompts: {
    en: [
      "Why do you think the explorers in 1911 guessed the red came from algae?",
      "How can water stay liquid when it is colder than the temperature where plain water freezes?",
      "If tiny living things can survive in dark, salty water under ice on Earth, where else might life hide?",
    ],
    vi: [
      "Theo con, vì sao năm 1911 các nhà thám hiểm lại đoán màu đỏ là do tảo?",
      "Làm sao nước vẫn ở dạng lỏng khi đã lạnh hơn mức làm nước thường đóng băng?",
      "Nếu sinh vật tí hon sống được trong nước mặn tối om dưới băng trên Trái Đất, thì sự sống còn có thể ẩn nấp ở đâu nữa?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does a glacier in Antarctica bleed red?",
        dek: "Salty, iron-filled water trickles out from under the ice and turns rusty red when it meets the air.",
        body: "In Antarctica, at the end of a huge river of ice called Taylor Glacier, a red-orange stain spills down the white ice. It looks as if the glacier is bleeding, so people call it Blood Falls. But there is no blood at all.\n\nDeep under the glacier is a pocket of very salty water, packed with iron. Down there it is clear, like tap water. When it trickles out into the air, the iron meets oxygen and rusts, just like an old bike left out in the rain. The rust turns the water red-orange. The water is so salty that it stays runny even when it is colder than the temperature where plain water turns to ice!\n\nHere is the most amazing part. Tiny living things called microbes live in that dark, salty water. They get no sunlight at all. Instead, they get their energy from iron and other chemicals around them. Scientists study them to imagine what life might be like on other icy worlds.",
        keyTakeaways: [
          "Blood Falls is salty, iron-filled water flowing out from under a glacier.",
          "The water turns red when its iron meets oxygen in the air.",
          "Tiny microbes live in the dark, salty water without any sunlight.",
        ],
        didYouKnow:
          "The first explorers to see Blood Falls, in 1911, thought the red came from tiny red algae, living things a little like seaweed. They guessed wrong!",
        quiz: {
          question: "What makes Blood Falls red?",
          choices: [
            "Real blood from animals",
            "Red paint",
            "Iron that rusts when it meets the air",
          ],
          correctIndex: 2,
          explanation:
            "The salty water carries iron. When the iron meets oxygen in the air, it rusts and turns red-orange.",
        },
        previewQuestion: "Guess: is the water red while it is still hidden under the glacier?",
        tryAtHome: {
          title: "Salty water vs plain water in the freezer",
          materials: ["Two small plastic cups", "Water", "Two spoonfuls of salt", "A spoon", "A freezer"],
          steps: [
            "Fill both cups halfway with water. Stir the salt into one cup until it disappears, and remember which cup is salty.",
            "With a grown-up's help, put both cups in the freezer.",
            "Check after one hour, then again after two hours. Which cup freezes first? Is the salty one still slushy?",
            "Salt makes water need more cold before it freezes. That is how the brine under Taylor Glacier stays runny.",
          ],
        },
      },
      explorer: {
        title: "Rusty brine from under the ice",
        dek: "An ancient pocket of salty, iron-rich water leaks from Taylor Glacier and rusts the moment it meets the air.",
        body: "Blood Falls sits at the snout, or front edge, of Taylor Glacier in Antarctica's McMurdo Dry Valleys, one of the coldest and driest deserts on Earth. In 1911, geologist Griffith Taylor and his team, part of a British expedition, saw the red-stained ice and guessed that red algae had colored it. Scientists later found a different answer hidden beneath the glacier.\n\nUnder Taylor Glacier lies brine, water much saltier than the sea. Scientists think it is left over from seawater that once filled the valley and was trapped and concentrated as the ice moved in. The brine holds plenty of dissolved iron but almost no oxygen, so underground it stays clear. When it seeps out at the glacier's edge, oxygen in the air reacts with the iron. The iron oxidises into tiny rusty particles that stain the ice red-orange.\n\nThe brine is well below 0 °C, yet it flows. Salt lowers the freezing point of water. And when some of the water does freeze, it gives off a little heat and leaves the rest of the brine even saltier, which helps it stay liquid. Living in that dark, cold, salty water are communities of microbes. With no sunlight to use, they get their energy from chemistry, using iron and sulfur compounds in place of the oxygen we breathe.",
        keyTakeaways: [
          "Blood Falls is iron-rich, salty brine leaking from under Taylor Glacier.",
          "The brine is clear underground and turns red-orange as its iron oxidises in air.",
          "Salt keeps the brine liquid below 0 °C, and microbes live in it without sunlight.",
        ],
        didYouKnow:
          "Taylor Glacier is the coldest glacier known to have water flowing through it persistently.",
        quiz: {
          question: "Why does the brine stay clear while it is under the glacier?",
          choices: [
            "It has no iron in it",
            "There is almost no oxygen down there to rust the iron",
            "Sunlight bleaches it",
          ],
          correctIndex: 1,
          explanation:
            "The iron only rusts and turns red when it meets oxygen, and the brine has almost none until it reaches the air.",
        },
        previewQuestion: "How can water flow inside a glacier that is far below freezing?",
        tryAtHome: {
          title: "Make water colder than ice",
          materials: [
            "A cup of crushed ice or small ice cubes",
            "Three or four spoonfuls of salt",
            "A kitchen thermometer",
            "A spoon",
            "An adult helper",
          ],
          steps: [
            "Add a splash of water to the ice and stir. With an adult, measure the temperature. It should be close to 0 °C.",
            "Stir in the salt and wait a few minutes. Measure again. The temperature drops below 0 °C, yet more of the ice turns to liquid.",
            "Touch the outside of the cup for a second or two and look for frost. Do not hold the salty ice in your hand, because it can get cold enough to hurt skin.",
            "Salt lets water stay liquid below 0 °C. The Blood Falls brine uses the same trick inside a frozen glacier.",
          ],
        },
      },
      adult: {
        title: "Blood Falls: Antarctica's rusty, living brine",
        dek: "A century-old mystery in the Dry Valleys turned out to be ancient salty water, iron chemistry, and microbes living without light.",
        body: "At the snout of Taylor Glacier, in Antarctica's McMurdo Dry Valleys, a rust-colored stain spills down the ice cliff and spreads across the frozen surface of West Lake Bonney. A party led by geologist Griffith Taylor, part of Robert Falcon Scott's Terra Nova expedition, saw it in 1911 and suspected red algae. The color turned out to be chemistry. The outflow is brine from beneath the glacier, much saltier than seawater, rich in dissolved iron and nearly free of oxygen. Underground it is clear. Once it reaches the air, its iron oxidises and settles out as rusty particles that stain the ice.\n\nWhere the brine came from is still being pieced together. The leading idea is that it began as seawater, from a time when the sea reached into the valley, and grew saltier as it partly froze and was sealed off beneath the advancing glacier. It may have been isolated for more than a million years, though dating such a system is difficult. Keeping it liquid is another puzzle, because the ice of Taylor Glacier is far below 0 °C. Scientists still disagree about how much of its bed is frozen to the ground. Salt lowers the freezing point. And when some of the water freezes, it releases latent heat and leaves the remaining brine saltier still. In 2017, Badgeley and colleagues used radar to trace brine moving beneath and within the glacier to the falls, which makes Taylor the coldest glacier known to have persistently flowing water.\n\nThe brine is not lifeless. In 2009, Jill Mikucki and colleagues reported a community of microbes living in it, in total darkness and with almost no oxygen. Their evidence suggests the microbes break down old organic matter by handing electrons to iron and sulfur compounds instead of oxygen, a kind of chemical breathing that keeps those elements cycling. A sealed ecosystem running on rock chemistry under ice gives scientists a way to think about life elsewhere: in salty water that may once have pooled beneath Martian ice, or in the ocean thought to lie under the icy shell of Jupiter's moon Europa.\n\nEven the red color held a surprise. In a 2022 paper, Elizabeth Sklute and colleagues examined Blood Falls samples with electron microscopes and found that much of the iron sat not in a crystalline mineral but in tiny nanospheres, roughly a hundred times smaller than a human red blood cell, that also contained elements such as silicon, calcium, aluminum, and sodium. Because these particles are not crystals, instruments that identify minerals by their crystal structure, such as some carried by Mars rovers, could overlook them. It is a useful warning for anyone reading the chemistry of other worlds.",
        keyTakeaways: [
          "Blood Falls is iron-rich, oxygen-poor brine that turns red when its iron oxidises in air.",
          "Salt and the heat released by partial freezing keep the brine flowing inside a very cold glacier.",
          "Microbes live in the dark brine, and its iron sits largely in tiny non-crystalline nanospheres.",
        ],
        didYouKnow:
          "Blood Falls does not pour out at a steady rate. The brine is released in pulses, so the size of the red stain changes from season to season.",
        quiz: {
          question: "What did the 2017 radar study of Taylor Glacier reveal?",
          choices: [
            "Liquid brine moving beneath and within the glacier",
            "A hidden volcano heating the ice",
            "A lake of fresh water with no salt",
          ],
          correctIndex: 0,
          explanation:
            "Radar traced brine through the glacier to Blood Falls, showing that liquid water persists inside very cold ice.",
        },
        previewQuestion:
          "How does water stay liquid, and even support life, inside one of Earth's coldest glaciers?",
      },
      deep_dive: {
        title: "Blood Falls: buried brine, iron and sulfur cycling, and lessons for icy worlds",
        dek: "An oxygen-free, iron-rich brine under Taylor Glacier shows how salt, latent heat, and microbial chemistry can sustain liquid water and life in deep cold.",
        body: "Blood Falls is the episodic outflow of a subglacial brine at the terminus of Taylor Glacier, an outlet glacier that flows from the East Antarctic Ice Sheet into Taylor Valley and ends in West Lake Bonney. The brine is hypersaline, dominated by sodium chloride, anoxic, and rich in dissolved ferrous iron (Fe²⁺). Its chemistry points to a marine source: seawater from an earlier incursion of the sea into the valley, concentrated by freezing and isolated beneath the glacier. The age of that isolation is uncertain. Published estimates exceed a million years, but they depend on assumptions about the valley's glacial and marine history. On contact with the atmosphere, Fe²⁺ oxidises to Fe³⁺, which is far less soluble and precipitates as the rust-colored deposit that stains the ice and lake surface.\n\nKeeping that brine liquid is a thermodynamic problem. The ice of Taylor Glacier is well below freezing, and studies disagree about how much of its bed is frozen to the ground. Yet brine moves through it. In a 2017 study, Badgeley and colleagues combined radio-echo sounding with modeling, identified brine beneath the glacier, and traced an englacial pathway carrying it to the falls. Two effects help. High salinity depresses the freezing point well below 0 °C. And freezing limits itself: as some water freezes out, it releases latent heat that warms the surrounding ice and concentrates the remaining brine, lowering its freezing point further. An airborne electromagnetic survey published in 2015 suggested that briny groundwater may extend widely beneath the Dry Valleys, so the falls may be one visible outlet of a larger system.\n\nThe brine also supports life. Mikucki and colleagues reported in 2009 that it hosts an active microbial community living without light and essentially without oxygen. Their geochemical and genetic data pointed to a catalytic sulfur cycle. Sulfur compounds appear to be repeatedly reduced and reoxidised rather than steadily used up, while ferric iron serves as the ultimate electron acceptor for breaking down old organic carbon, perhaps left over from the valley's marine past. That microbial activity may help explain why the brine carries so much dissolved ferrous iron. How fast the community grows, and how it has changed over its long isolation, are still open questions.\n\nThe pigment itself was re-examined in a 2022 paper. Using transmission electron microscopy, Sklute and colleagues found much of the iron in amorphous nanospheres, roughly a hundredth the size of a human red blood cell, carrying silicon, calcium, aluminum, and sodium alongside iron, rather than in a well-crystallized iron oxide. That matters beyond Antarctica. X-ray diffraction, the method behind instruments such as Curiosity's CheMin, identifies crystalline phases in detail, while amorphous material registers only as a poorly characterised fraction. Blood Falls is therefore both a habitat analogue, for brines that may exist under Martian ice or beneath the shells of ocean worlds such as Europa and Enceladus, and a caution that chemistry important to life could slip past instruments built to identify minerals.",
        keyTakeaways: [
          "Blood Falls is anoxic, Fe²⁺-rich, hypersaline brine of likely marine origin that oxidises on reaching air.",
          "Freezing-point depression and latent heat keep a brine network flowing inside a very cold glacier.",
          "Microbes cycle sulfur and iron without light, and the iron precipitates largely as amorphous nanospheres.",
        ],
        didYouKnow:
          "Scientists have long treated the McMurdo Dry Valleys as one of Earth's best stand-ins for Mars, testing ideas and instruments there before sending them to the red planet.",
        quiz: {
          question: "Why might rover instruments miss the iron that colors Blood Falls?",
          choices: [
            "It dissolves instantly in sunlight",
            "It is too magnetic to measure",
            "It sits in non-crystalline nanospheres that diffraction struggles to identify",
          ],
          correctIndex: 2,
          explanation:
            "X-ray diffraction identifies minerals by their crystal structure, so amorphous iron-rich nanospheres show up poorly.",
        },
        previewQuestion:
          "What can a leaking Antarctic brine teach us about searching for life on Mars and Europa?",
        openQuestions: [
          "How old is the Blood Falls brine, and exactly how and when was it sealed beneath Taylor Glacier?",
          "How far does the brine network extend under the Dry Valleys, and how connected are its pockets?",
          "How do the microbes divide their energy between iron and sulfur chemistry, and could similar communities live in brines on Mars or in icy moons?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao một sông băng ở Nam Cực lại chảy ra dòng đỏ như máu?",
        dek: "Nước mặn chứa đầy sắt rỉ ra từ dưới lớp băng, rồi ngả đỏ như gỉ sắt khi gặp không khí.",
        body: "Ở Nam Cực, nơi tận cùng của một dòng sông băng khổng lồ tên là Taylor, có một vệt đỏ cam loang dài trên nền băng trắng. Trông cứ như sông băng đang chảy máu, nên người ta gọi nơi này là Thác Máu. Nhưng bạn yên tâm, ở đó chẳng có giọt máu nào đâu.\n\nSâu dưới sông băng có một túi nước rất mặn, chứa đầy sắt. Ở dưới đó, nước trong veo như nước máy. Khi nước rỉ ra ngoài không khí, sắt gặp oxygen và bị gỉ, giống hệt chiếc xe đạp cũ để ngoài mưa. Lớp gỉ ấy nhuộm dòng nước thành màu đỏ cam. Nước mặn đến mức vẫn chảy được, dù đã lạnh hơn cả mức làm nước thường đóng băng!\n\nĐiều kỳ diệu nhất là trong dòng nước tối om và mặn chát ấy vẫn có những sinh vật tí hon gọi là vi sinh vật. Chúng chẳng có chút ánh nắng nào. Thay vào đó, chúng lấy năng lượng từ sắt và những chất hóa học xung quanh. Các nhà khoa học nghiên cứu chúng để hình dung sự sống có thể trông ra sao trên những thế giới băng giá khác.",
        keyTakeaways: [
          "Thác Máu là dòng nước mặn chứa đầy sắt chảy ra từ dưới sông băng.",
          "Nước ngả đỏ khi sắt trong nước gặp oxygen trong không khí.",
          "Những vi sinh vật tí hon sống trong dòng nước mặn tối om, không cần ánh nắng.",
        ],
        didYouKnow:
          "Những nhà thám hiểm đầu tiên nhìn thấy Thác Máu, vào năm 1911, đã đoán màu đỏ là do tảo đỏ, một loại sinh vật tí hon hơi giống rong biển. Họ đoán sai rồi!",
        quiz: {
          question: "Điều gì làm Thác Máu có màu đỏ?",
          choices: ["Máu thật của động vật", "Sơn đỏ", "Sắt bị gỉ khi gặp không khí"],
          correctIndex: 2,
          explanation:
            "Dòng nước mặn mang theo sắt. Khi sắt gặp oxygen trong không khí, nó bị gỉ và ngả màu đỏ cam.",
        },
        previewQuestion: "Đoán xem: khi còn nằm dưới sông băng, nước đã có màu đỏ chưa?",
        tryAtHome: {
          title: "So nước muối với nước thường trong ngăn đá",
          materials: ["Hai cốc nhựa nhỏ", "Nước", "Hai thìa muối", "Một cái thìa", "Ngăn đá tủ lạnh"],
          steps: [
            "Rót nước vào cả hai cốc tới một nửa. Khuấy muối vào một cốc cho tới khi tan hết, và nhớ đánh dấu cốc nào là cốc nước muối nhé.",
            "Nhờ bố mẹ giúp đặt cả hai cốc vào ngăn đá.",
            "Một tiếng sau xem thử, rồi hai tiếng sau xem lại. Cốc nào đông đá trước? Cốc nước muối có phải vẫn còn sền sệt không?",
            "Muối khiến nước phải lạnh hơn nữa mới đông được. Nhờ vậy, nước muối dưới sông băng Taylor vẫn chảy.",
          ],
        },
      },
      explorer: {
        title: "Dòng nước muối gỉ sắt từ dưới lớp băng",
        dek: "Một túi nước muối giàu sắt từ thời xa xưa rỉ ra từ sông băng Taylor, và gỉ ngay khi chạm vào không khí.",
        body: "Thác Máu nằm ở mép trước của sông băng Taylor, trong Thung lũng Khô McMurdo ở Nam Cực, một trong những hoang mạc lạnh và khô nhất Trái Đất. Năm 1911, nhà địa chất Griffith Taylor cùng đoàn của ông, thuộc một cuộc thám hiểm của Anh, nhìn thấy mảng băng nhuốm đỏ và đoán rằng tảo đỏ đã tạo nên màu ấy. Mãi về sau, các nhà khoa học mới tìm ra câu trả lời khác, nằm ẩn bên dưới sông băng.\n\nDưới sông băng Taylor là nước muối, mặn hơn nước biển rất nhiều. Các nhà khoa học cho rằng đó là phần còn sót lại của nước biển từng tràn vào thung lũng, bị băng giữ lại và cô đặc dần khi sông băng tiến tới. Nước muối này chứa nhiều sắt hòa tan nhưng gần như không có oxygen, nên khi còn dưới lòng đất nó vẫn trong. Lúc rỉ ra ở mép sông băng, oxygen trong không khí phản ứng với sắt. Sắt bị oxy hóa thành những hạt gỉ li ti, nhuộm băng thành màu đỏ cam.\n\nDòng nước muối ấy lạnh dưới 0 °C khá nhiều, vậy mà vẫn chảy. Muối hạ thấp điểm đóng băng của nước. Hơn nữa, khi một phần nước đông lại, nó tỏa ra một chút nhiệt và khiến phần nước còn lại càng mặn hơn, giúp nước muối tiếp tục ở dạng lỏng. Trong dòng nước tối, lạnh và mặn ấy có cả những quần thể vi sinh vật. Không có ánh nắng, chúng lấy năng lượng từ hóa học, dùng các hợp chất của sắt và lưu huỳnh thay cho oxygen mà chúng ta hít thở.",
        keyTakeaways: [
          "Thác Máu là nước muối giàu sắt rỉ ra từ dưới sông băng Taylor.",
          "Dưới lòng đất nước muối trong suốt, và ngả đỏ cam khi sắt bị oxy hóa ngoài không khí.",
          "Muối giữ cho nước ở dạng lỏng dưới 0 °C, và vi sinh vật sống trong đó mà không cần ánh nắng.",
        ],
        didYouKnow:
          "Sông băng Taylor là sông băng lạnh nhất từng được biết có nước chảy liên tục bên trong.",
        quiz: {
          question: "Vì sao nước muối vẫn trong khi còn ở dưới sông băng?",
          choices: [
            "Vì trong nước không có sắt",
            "Vì dưới đó gần như không có oxygen để làm sắt gỉ",
            "Vì ánh nắng tẩy trắng nước",
          ],
          correctIndex: 1,
          explanation:
            "Sắt chỉ gỉ và ngả đỏ khi gặp oxygen, mà nước muối gần như không có oxygen cho tới lúc chạm vào không khí.",
        },
        previewQuestion: "Làm sao nước lại chảy được bên trong một sông băng lạnh dưới 0 °C rất nhiều?",
        tryAtHome: {
          title: "Làm nước lạnh hơn cả đá",
          materials: [
            "Một cốc đá bào hoặc đá viên nhỏ",
            "Ba đến bốn thìa muối",
            "Một nhiệt kế nhà bếp",
            "Một cái thìa",
            "Một người lớn giúp đỡ",
          ],
          steps: [
            "Thêm một chút nước vào cốc đá rồi khuấy đều. Cùng người lớn đo nhiệt độ. Con số sẽ gần 0 °C.",
            "Khuấy muối vào, đợi vài phút rồi đo lại. Nhiệt độ tụt xuống dưới 0 °C, vậy mà đá lại tan ra thành nước nhiều hơn.",
            "Chạm nhẹ vào thành cốc một hai giây và tìm lớp sương giá bám bên ngoài. Đừng cầm hỗn hợp đá muối trong tay, vì nó có thể lạnh tới mức làm tổn thương da.",
            "Muối giúp nước vẫn ở dạng lỏng dưới 0 °C. Nước muối của Thác Máu cũng dùng đúng mẹo ấy bên trong một sông băng đóng băng.",
          ],
        },
      },
      adult: {
        title: "Thác Máu: dòng nước muối gỉ sắt và đầy sự sống ở Nam Cực",
        dek: "Bí ẩn hơn trăm năm ở Thung lũng Khô hóa ra là nước mặn cổ xưa, phản ứng của sắt và những vi sinh vật sống không cần ánh sáng.",
        body: "Ở mép trước của sông băng Taylor, trong Thung lũng Khô McMurdo ở Nam Cực, một vệt màu gỉ sắt đổ dài xuống vách băng rồi loang ra trên mặt băng của nhánh phía tây hồ Bonney. Năm 1911, đoàn khảo sát do nhà địa chất Griffith Taylor dẫn đầu, thuộc cuộc thám hiểm Terra Nova của Robert Falcon Scott, đã nhìn thấy nó và ngờ rằng thủ phạm là tảo đỏ. Hóa ra màu đỏ là chuyện hóa học. Dòng chảy ấy là nước muối từ dưới sông băng, mặn hơn nước biển nhiều, giàu sắt hòa tan và gần như không có oxygen. Dưới lòng đất, nước trong suốt. Khi ra tới không khí, sắt bị oxy hóa và lắng xuống thành những hạt gỉ nhuộm màu băng.\n\nNước muối đến từ đâu vẫn đang được chắp nối dần. Giả thuyết được ủng hộ nhiều nhất cho rằng nó vốn là nước biển, từ thời biển còn lấn sâu vào thung lũng, rồi mặn dần lên khi một phần bị đóng băng và bị sông băng tiến tới bịt kín bên dưới. Có thể nó đã bị cô lập hơn một triệu năm, dù việc xác định tuổi của một hệ như vậy rất khó. Việc nó còn ở dạng lỏng lại là một câu đố khác, vì băng của sông băng Taylor lạnh dưới 0 °C rất nhiều. Đáy sông băng đóng chặt vào nền đất đá đến mức nào thì các nhà khoa học vẫn chưa thống nhất. Muối hạ thấp điểm đóng băng. Thêm vào đó, khi một phần nước đông đặc, nó tỏa ra ẩn nhiệt và khiến phần nước muối còn lại càng mặn hơn. Năm 2017, Badgeley và cộng sự dùng radar lần theo dòng nước muối di chuyển bên dưới và bên trong sông băng tới tận thác, qua đó Taylor trở thành sông băng lạnh nhất từng được biết có nước chảy liên tục.\n\nDòng nước muối này không hề vô sinh. Năm 2009, Jill Mikucki và cộng sự công bố một quần thể vi sinh vật sống trong đó, giữa bóng tối hoàn toàn và gần như không có oxygen. Bằng chứng của họ cho thấy vi sinh vật phân giải chất hữu cơ cũ bằng cách chuyển electron cho các hợp chất sắt và lưu huỳnh thay vì cho oxygen, một kiểu hô hấp hóa học giúp những nguyên tố ấy được tuần hoàn liên tục. Một hệ sinh thái khép kín dưới băng, chạy bằng hóa học của đá, cho các nhà khoa học một cách hình dung về sự sống ở nơi khác: trong nước mặn có thể từng đọng lại dưới lớp băng sao Hỏa, hay trong đại dương được cho là nằm dưới lớp vỏ băng của Europa, vệ tinh của sao Mộc.\n\nNgay cả màu đỏ cũng ẩn chứa bất ngờ. Trong một bài báo năm 2022, Elizabeth Sklute và cộng sự soi các mẫu từ Thác Máu dưới kính hiển vi điện tử và thấy phần lớn sắt không nằm trong một khoáng chất kết tinh, mà trong những hạt cầu nano tí hon, nhỏ hơn hồng cầu người khoảng trăm lần, chứa cả các nguyên tố như silicon, calcium, nhôm và sodium. Vì những hạt này không phải tinh thể, các thiết bị nhận diện khoáng chất dựa trên cấu trúc tinh thể, như một số thiết bị trên xe tự hành sao Hỏa, có thể bỏ sót chúng. Đó là lời nhắc hữu ích cho bất kỳ ai đang đọc hóa học của những thế giới khác.",
        keyTakeaways: [
          "Thác Máu là nước muối giàu sắt, nghèo oxygen, ngả đỏ khi sắt bị oxy hóa ngoài không khí.",
          "Muối và nhiệt tỏa ra khi nước đông đặc một phần giữ cho nước muối chảy được trong một sông băng rất lạnh.",
          "Vi sinh vật sống trong dòng nước muối tối tăm, còn sắt phần lớn nằm trong những hạt cầu nano không kết tinh.",
        ],
        didYouKnow:
          "Thác Máu không chảy đều đặn. Nước muối thoát ra theo từng đợt, nên vệt đỏ to nhỏ khác nhau qua mỗi mùa.",
        quiz: {
          question: "Nghiên cứu radar năm 2017 về sông băng Taylor đã cho thấy điều gì?",
          choices: [
            "Nước muối lỏng đang di chuyển bên dưới và bên trong sông băng",
            "Một ngọn núi lửa ẩn giấu đang sưởi ấm lớp băng",
            "Một hồ nước ngọt hoàn toàn không có muối",
          ],
          correctIndex: 0,
          explanation:
            "Radar lần ra đường đi của nước muối xuyên qua sông băng tới Thác Máu, cho thấy nước lỏng vẫn tồn tại bên trong lớp băng rất lạnh.",
        },
        previewQuestion:
          "Làm sao nước vẫn ở dạng lỏng, thậm chí nuôi được sự sống, bên trong một trong những sông băng lạnh nhất Trái Đất?",
      },
      deep_dive: {
        title: "Thác Máu: nước muối bị chôn vùi, chu trình sắt và lưu huỳnh, và bài học cho những thế giới băng giá",
        dek: "Một khối nước muối giàu sắt, không có oxygen dưới sông băng Taylor cho thấy muối, ẩn nhiệt và hóa học vi sinh có thể duy trì nước lỏng cùng sự sống giữa giá lạnh khắc nghiệt.",
        body: "Thác Máu là nơi một khối nước muối dưới băng thoát ra theo từng đợt ở đầu cuối sông băng Taylor. Đây là một nhánh sông băng tách ra từ dải băng Đông Nam Cực, chảy xuống thung lũng Taylor và kết thúc ở nhánh phía tây hồ Bonney. Nước muối này siêu mặn, chủ yếu là sodium chloride, không có oxygen và giàu sắt(II) (Fe²⁺) hòa tan. Thành phần hóa học của nó chỉ về nguồn gốc biển: nước biển từ một đợt biển lấn vào thung lũng trước kia, bị cô đặc do đóng băng và bị cô lập bên dưới sông băng. Thời gian cô lập vẫn chưa chắc chắn. Các ước tính đã công bố vượt quá một triệu năm, nhưng chúng phụ thuộc vào những giả định về lịch sử băng hà và biển của thung lũng. Khi tiếp xúc với khí quyển, Fe²⁺ bị oxy hóa thành Fe³⁺, dạng kém tan hơn nhiều, rồi kết tủa thành lớp cặn màu gỉ sắt nhuộm lên băng và mặt hồ.\n\nGiữ cho khối nước muối ấy ở dạng lỏng là một bài toán nhiệt động lực học. Băng của sông băng Taylor lạnh dưới điểm đóng băng rất nhiều, và các nghiên cứu chưa thống nhất đáy của nó đóng chặt vào nền đến mức nào. Vậy mà nước muối vẫn di chuyển được bên trong. Trong một nghiên cứu năm 2017, Badgeley và cộng sự kết hợp phương pháp đo phản xạ sóng radar với mô hình hóa, xác định được nước muối bên dưới sông băng và lần ra một đường dẫn xuyên trong lòng băng đưa nước tới thác. Có hai hiệu ứng hỗ trợ. Độ mặn cao hạ điểm đóng băng xuống thấp hơn 0 °C nhiều. Và sự đóng băng tự giới hạn chính nó: khi một phần nước đông lại, ẩn nhiệt tỏa ra làm ấm lớp băng xung quanh, đồng thời cô đặc phần nước muối còn lại, khiến điểm đóng băng hạ thêm nữa. Một cuộc khảo sát điện từ thực hiện từ trên không, công bố năm 2015, gợi ý rằng nước ngầm mặn có thể trải rộng bên dưới Thung lũng Khô, nên Thác Máu có lẽ chỉ là một cửa thoát lộ ra của cả một hệ thống lớn hơn.\n\nKhối nước muối này còn nuôi dưỡng sự sống. Năm 2009, Mikucki và cộng sự công bố rằng nó chứa một quần thể vi sinh vật đang hoạt động, sống không ánh sáng và gần như không có oxygen. Dữ liệu địa hóa và di truyền của họ chỉ về một chu trình lưu huỳnh xúc tác. Các hợp chất lưu huỳnh dường như liên tục bị khử rồi lại bị oxy hóa thay vì cạn dần, còn sắt(III) đóng vai trò chất nhận electron cuối cùng để phân giải carbon hữu cơ cũ, có thể là di sản từ quá khứ biển của thung lũng. Hoạt động vi sinh ấy có thể giúp giải thích vì sao nước muối chứa nhiều sắt(II) hòa tan đến vậy. Quần thể này sinh trưởng nhanh đến đâu, và đã thay đổi ra sao qua thời gian cô lập dài đằng đẵng, vẫn là những câu hỏi còn bỏ ngỏ.\n\nBản thân sắc tố đỏ được xem xét lại trong một bài báo năm 2022. Dùng kính hiển vi điện tử truyền qua, Sklute và cộng sự phát hiện phần lớn sắt nằm trong những hạt cầu nano vô định hình, cỡ một phần trăm kích thước hồng cầu người, mang theo silicon, calcium, nhôm và sodium bên cạnh sắt, chứ không nằm trong một oxide sắt kết tinh tốt. Điều này có ý nghĩa vượt ra ngoài Nam Cực. Nhiễu xạ tia X, phương pháp đứng sau những thiết bị như CheMin trên xe tự hành Curiosity, nhận diện chi tiết các pha tinh thể, trong khi vật chất vô định hình chỉ hiện ra như một phần khó xác định. Vì thế Thác Máu vừa là một hình mẫu môi trường sống, cho những khối nước muối có thể tồn tại dưới băng sao Hỏa hay bên dưới lớp vỏ của các thế giới đại dương như Europa và Enceladus, vừa là lời cảnh báo rằng thứ hóa học quan trọng với sự sống có thể lọt qua những thiết bị được chế tạo để nhận diện khoáng chất.",
        keyTakeaways: [
          "Thác Máu là nước muối siêu mặn, không oxygen, giàu Fe²⁺, nhiều khả năng có nguồn gốc biển, bị oxy hóa khi ra tới không khí.",
          "Điểm đóng băng bị hạ thấp cùng ẩn nhiệt giúp một mạng lưới nước muối chảy được trong một sông băng rất lạnh.",
          "Vi sinh vật tuần hoàn lưu huỳnh và sắt không cần ánh sáng, còn sắt kết tủa phần lớn thành hạt cầu nano vô định hình.",
        ],
        didYouKnow:
          "Từ lâu, các nhà khoa học đã xem Thung lũng Khô McMurdo là một trong những nơi trên Trái Đất giống sao Hỏa nhất, và thử nghiệm ý tưởng lẫn thiết bị ở đó trước khi gửi tới hành tinh đỏ.",
        quiz: {
          question: "Vì sao thiết bị trên xe tự hành có thể bỏ sót loại sắt tạo màu cho Thác Máu?",
          choices: [
            "Vì nó tan biến ngay dưới ánh nắng",
            "Vì nó có từ tính quá mạnh nên không đo được",
            "Vì nó nằm trong những hạt cầu nano không kết tinh, khó nhận diện bằng nhiễu xạ",
          ],
          correctIndex: 2,
          explanation:
            "Nhiễu xạ tia X nhận diện khoáng chất qua cấu trúc tinh thể, nên những hạt cầu nano giàu sắt vô định hình hiện lên rất mờ nhạt.",
        },
        previewQuestion:
          "Một dòng nước muối rỉ ra ở Nam Cực có thể dạy ta điều gì về việc tìm kiếm sự sống trên sao Hỏa và Europa?",
        openQuestions: [
          "Nước muối của Thác Máu bao nhiêu tuổi, và chính xác thì nó bị bịt kín dưới sông băng Taylor như thế nào, vào lúc nào?",
          "Mạng lưới nước muối trải rộng đến đâu bên dưới Thung lũng Khô, và các túi nước muối thông với nhau tới mức nào?",
          "Vi sinh vật phân chia nguồn năng lượng giữa hóa học của sắt và của lưu huỳnh ra sao, và liệu những quần thể tương tự có thể sống trong nước muối trên sao Hỏa hay trên các vệ tinh băng giá không?",
        ],
      },
    },
  },
});
