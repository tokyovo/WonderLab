import { defineTopic, svg } from "../define.ts";

export const haLongBayKarstTowers = defineTopic({
  slug: "ha-long-bay-karst-towers",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="232" cy="56" r="20" fill="#F6C453"/>
     <path d="M92 136 C90 110 96 86 106 86 C116 86 120 112 118 136 Z M150 136 C148 104 156 70 168 70 C180 70 188 102 186 136 Z M196 136 C194 118 200 100 208 100 C216 100 220 118 218 136 Z M262 136 C260 112 270 92 282 92 C294 92 302 114 300 136 Z" fill="#6D597A" opacity="0.25"/>
     <path d="M118 138 C114 104 122 64 134 64 C146 64 150 104 146 138 Z M214 138 C212 112 218 84 228 84 C238 84 242 112 240 138 Z" fill="#6D597A" opacity="0.5"/>
     <rect x="0" y="134" width="320" height="66" fill="#277DA1"/>
     <path d="M0 176 C60 170 120 182 180 176 C240 170 280 178 320 174 L320 200 L0 200 Z" fill="#1B6CA8"/>
     <path d="M20 152 C30 160 70 160 82 152 C70 168 32 168 20 152 Z M238 158 C248 166 286 166 296 158 C284 174 250 174 238 158 Z" fill="#1D3557" opacity="0.3"/>
     <path d="M22 152 C24 148 24 144 20 140 C14 110 14 64 30 42 C42 28 64 28 74 44 C88 66 90 108 84 140 C80 144 80 148 82 152 Z" fill="#355070"/>
     <path d="M66 46 C78 64 82 104 78 136 L72 136 C76 104 72 68 62 50 Z" fill="#3D5A80"/>
     <path d="M19 138 C36 144 66 144 85 138 C80 143 79 148 82 152 L22 152 C24 148 24 143 19 138 Z" fill="#1D3557"/>
     <path d="M24 56 C28 40 40 30 52 30 C64 30 74 38 78 50 C72 48 68 54 60 52 C52 50 46 58 38 56 C32 58 28 56 24 56 Z" fill="#2A9D8F"/>
     <path d="M241 158 C243 154 243 150 238 146 C232 116 236 74 250 56 C260 44 278 44 286 58 C298 78 300 114 295 146 C291 150 291 154 293 158 Z" fill="#355070"/>
     <path d="M278 60 C290 78 292 110 288 142 L282 142 C286 110 284 80 274 64 Z" fill="#3D5A80"/>
     <path d="M237 144 C254 150 280 150 296 144 C291 149 290 154 293 158 L241 158 C243 154 242 149 237 144 Z" fill="#1D3557"/>
     <path d="M242 70 C246 56 256 46 266 46 C276 46 284 52 288 62 C282 60 276 66 270 64 C262 62 256 70 250 68 C246 70 244 70 242 70 Z" fill="#81B29A"/>
     <path d="M197 148 C199 145 198 142 195 139 C191 130 194 118 202 116 C210 114 214 124 212 134 C211 138 209 141 207 143 C206 145 206 147 207 148 Z M215 148 C216 146 216 144 214 142 C213 134 218 124 224 126 C230 128 230 136 226 142 C224 144 223 146 224 148 Z" fill="#355070"/>
     <path d="M194 122 C196 114 204 110 210 116 C206 116 202 120 194 122 Z M216 130 C218 124 224 122 228 128 C224 127 220 128 216 130 Z" fill="#81B29A"/>
     <path d="M150 108 L150 160 M138 122 L138 160" stroke="#6B4F3A" stroke-width="2" stroke-linecap="round"/>
     <path d="M152 110 C166 114 178 128 180 156 L152 156 Z" fill="#E07A5F"/>
     <path d="M139 124 C146 128 150 140 149 156 L139 156 Z" fill="#E07A5F"/>
     <path d="M152 122 L172 122 M152 133 L177 133 M152 144 L179 144 M139 136 L147 136 M139 146 L149 146" stroke="#C45C4A" stroke-width="1.5"/>
     <path d="M126 158 L186 158 C184 165 178 170 170 170 L140 170 C133 170 128 165 126 158 Z" fill="#6B4F3A"/>
     <path d="M96 164 L118 164 M106 184 L142 184 M192 156 L230 156 M10 176 L40 176 M262 182 L296 182" stroke="#8FCBEF" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
     <path d="M186 40 Q190 36 194 40 Q198 36 202 40 M202 30 Q205 27 208 30 Q211 27 214 30" stroke="#2B2D42" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["son-doong-cave-jungle", "mid-autumn-moon-tides", "why-do-earthquakes-happen"],
  vocabulary: [
    {
      id: "limestone",
      term: { en: "limestone", vi: "đá vôi" },
      explanation: {
        en: "Rock made mostly of calcium carbonate, often from the shells and skeletons of sea creatures that piled up on ancient seafloors.",
        vi: "Loại đá chủ yếu gồm calcium carbonate, thường hình thành từ vỏ và xương của sinh vật biển tích tụ dưới đáy những vùng biển xưa.",
      },
    },
    {
      id: "karst",
      term: { en: "karst", vi: "địa hình karst" },
      explanation: {
        en: "A landscape shaped when water slowly dissolves rock such as limestone, leaving towers, caves, sinkholes, and underground rivers.",
        vi: "Dạng địa hình hình thành khi nước hòa tan dần những loại đá như đá vôi, để lại tháp đá, hang động, hố sụt và sông ngầm.",
      },
    },
    {
      id: "carbonic-acid",
      term: { en: "carbonic acid", vi: "carbonic acid" },
      explanation: {
        en: "A weak acid made when carbon dioxide dissolves in water. It slowly eats away at limestone.",
        vi: "Một loại acid yếu tạo thành khi khí carbon dioxide hòa vào nước. Nó gặm mòn đá vôi từng chút một.",
      },
    },
    {
      id: "tower-karst",
      term: { en: "tower karst (fenglin)", vi: "karst dạng tháp (fenglin)" },
      explanation: {
        en: "Karst with steep limestone towers standing apart on a flat floor. When peaks still share a common base, geologists call it fengcong, or cone karst.",
        vi: "Địa hình karst có những tháp đá vôi dựng đứng, đứng riêng lẻ trên một nền phẳng. Khi các đỉnh còn chung một chân đế, giới địa chất gọi là phong tùng (fengcong), hay karst dạng nón.",
      },
    },
    {
      id: "notch",
      term: { en: "notch", vi: "ngấn biển (hàm ếch)" },
      explanation: {
        en: "A groove cut into the foot of a limestone island at sea level by dissolving seawater, small waves, and rock-scraping creatures.",
        vi: "Rãnh khoét vào chân đảo đá vôi ngay mực nước biển, do nước biển hòa tan, sóng nhỏ vỗ và những sinh vật gặm đá tạo nên.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The islands of Hạ Long Bay rose up out of the sea.",
      reality:
        "The towers were carved on dry land first, when the sea stood far lower during the last ice age. As the ice melted, the sea rose and flooded the low ground between the hills, so only the hilltops stayed above water. The sea came to the towers, not the other way round.",
    },
    vi: {
      myth: "Các đảo ở vịnh Hạ Long nhô lên từ lòng biển.",
      reality:
        "Những tháp đá được tạc trên đất liền trước, khi mực nước biển trong thời kỳ băng hà cuối cùng còn thấp hơn bây giờ rất nhiều. Khi băng tan, biển dâng lên, tràn vào vùng đất trũng giữa các ngọn núi, chỉ còn đỉnh núi nhô khỏi mặt nước. Chính biển đã tìm đến các tháp đá, chứ đảo không trồi lên từ biển.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how did Hạ Long Bay's stone towers end up standing in the sea?",
      choices: [
        "Volcanoes pushed them up from the seabed",
        "Waves stacked rocks into tall piles",
        "The sea rose and flooded a land of limestone hills",
      ],
      correctIndex: 2,
      explanation:
        "Rain carved the hills on dry land. When the last ice age ended, the rising sea drowned the low ground and left the hilltops as islands.",
    },
    vi: {
      question: "Đoán trước: vì sao những tháp đá ở vịnh Hạ Long lại đứng giữa biển?",
      choices: [
        "Núi lửa đẩy chúng lên từ đáy biển",
        "Sóng biển chất đá thành từng đống cao",
        "Biển dâng lên, nhấn chìm một vùng đồi núi đá vôi",
      ],
      correctIndex: 2,
      explanation:
        "Nước mưa tạc nên các ngọn núi trên đất liền. Khi thời kỳ băng hà cuối cùng kết thúc, biển dâng tràn vào vùng trũng, chỉ để lại đỉnh núi thành đảo.",
    },
  },
  coReadPrompts: {
    en: [
      "Look at a photo of Hạ Long Bay together. Which island looks most like an animal or an object to you?",
      "If the sea rose a little higher, what would happen to the smallest islands?",
      "Rain is only water. How can it carve something as hard as rock?",
    ],
    vi: [
      "Cùng xem một bức ảnh vịnh Hạ Long nhé. Con thấy hòn đảo nào giống một con vật hay một đồ vật?",
      "Nếu nước biển dâng cao thêm chút nữa, những hòn đảo nhỏ nhất sẽ ra sao?",
      "Nước mưa chỉ là nước thôi. Vậy làm sao nó khoét được cả đá cứng?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does Hạ Long Bay have thousands of limestone pillars?",
        dek: "Rain slowly carved hills out of old seabed rock, and then the sea rose around them.",
        body: "In Hạ Long Bay, in northern Vietnam, about 1,600 rocky islands poke up out of calm green water. Many are tall and steep, like giant stone pillars wearing hats of jungle. How did they get there?\n\nThe islands are made of limestone. It formed on the floor of ancient seas, hundreds of millions of years ago, from shells and tiny sea creatures piled up layer on layer. Very slowly, the Earth pushed that old seabed up into dry land. Then the rain went to work. Rainwater mixes with a gas called carbon dioxide and turns very slightly acidic, a bit like super-weak soda water. Year after year, it dissolved the limestone along cracks, carving deep valleys and leaving tall hills between them.\n\nLong ago, in the last ice age, the sea was much lower and the bay was dry land. When the ice melted, the sea rose and filled the valleys. Only the tops of the hills stayed above the water. They became the islands we see today.",
        keyTakeaways: [
          "The islands are made of limestone that formed in ancient seas.",
          "Slightly acidic rainwater dissolved the rock and carved tall hills.",
          "The sea rose after the last ice age and turned the hilltops into islands.",
        ],
        didYouKnow:
          "The name Hạ Long means “descending dragon”. An old legend says dragons flew down to help protect the land and spat out jewels that became the islands.",
        quiz: {
          question: "What turned the hills of Hạ Long into islands?",
          choices: [
            "The sea rose and filled the valleys between them",
            "The hills floated out to sea",
            "A storm dug deep holes around them",
          ],
          correctIndex: 0,
          explanation:
            "When the ice age ended, melting ice made the sea rise. Water filled the low valleys, and only the hilltops stayed dry.",
        },
        previewQuestion: "Guess: were Hạ Long's islands always surrounded by sea?",
        tryAtHome: {
          title: "Flood your own bay",
          materials: ["A baking tray or plastic box", "Play dough or clay", "A jug of water"],
          steps: [
            "Shape five or six bumpy hills from play dough, some tall and some short. Press them onto the tray close together.",
            "Slowly pour water into the tray. Watch the low valleys fill up first.",
            "Keep pouring. The short hills disappear, and the tall ones become islands. That is what the rising sea did to Hạ Long Bay.",
          ],
        },
      },
      explorer: {
        title: "From seabed to stone forest to sea",
        dek: "Hạ Long's towers took three big steps: rock made in ancient seas, rain carving on land, and a sea that rose after the ice age.",
        body: "Hạ Long Bay's story comes in three acts. In act one, ancient seas covered this part of Asia. Shells, corals, and countless tiny creatures built from calcium carbonate settled on the seafloor and hardened into thick layers of limestone, most of it hundreds of millions of years ago. In act two, slow movements of Earth's crust lifted those layers above the sea, bending and cracking them.\n\nThen the rain took over. Falling through air and soaking through soil, rainwater picks up carbon dioxide and becomes carbonic acid, the same weak acid that gives soda water its tingle. Carbonic acid dissolves limestone. It works fastest along cracks, widening them into gullies and then valleys. In a hot, wet climate like northern Vietnam's, with heavy summer rain and thick plant life pumping carbon dioxide into the soil, limestone dissolves quickly. Over millions of years the land became a stone forest of cone-shaped hills and steep towers, hollowed out by caves.\n\nAct three was fast by comparison. About 20,000 years ago, in the last ice age, so much water was locked up in ice sheets that the sea stood roughly 120 meters lower than today. Most of the Gulf of Tonkin was dry land. As the ice melted, the sea returned and flooded the low ground between the towers. Today Hạ Long Bay has about 1,600 islands, and close to 2,000 if neighboring Bái Tử Long Bay is counted. At the waterline the sea is still busy, cutting a groove called a notch into the foot of each island.",
        keyTakeaways: [
          "Hạ Long's limestone formed from sea creatures on ancient seafloors.",
          "Carbonic acid in rain and soil dissolved the rock along cracks, carving towers over millions of years.",
          "When the last ice age ended, the sea rose about 120 meters and drowned the landscape.",
        ],
        didYouKnow:
          "Some islands hide a lagoon in their middle, reached by small boat or kayak through a low sea tunnel. These lagoons are old hollows in the karst that the sea flooded.",
        quiz: {
          question: "Why can rainwater dissolve limestone?",
          choices: [
            "Rain is salty",
            "Rain is warm",
            "Rain picks up carbon dioxide and becomes a weak acid",
          ],
          correctIndex: 2,
          explanation:
            "Carbon dioxide from the air and soil turns rainwater into carbonic acid, which changes limestone into a substance that dissolves and washes away.",
        },
        previewQuestion: "How can rain carve a mountain into a tower?",
        tryAtHome: {
          title: "Acid that eats rock",
          materials: [
            "A small piece of clean eggshell or seashell",
            "White vinegar",
            "Plain water",
            "Two clear glasses",
            "An adult helper",
          ],
          steps: [
            "With an adult, pour a little vinegar into one glass and the same amount of plain water into the other.",
            "Drop a piece of eggshell into each glass. Watch closely for tiny bubbles.",
            "The bubbles in the vinegar are carbon dioxide escaping as the acid dissolves the shell. Eggshell and limestone are both made of calcium carbonate.",
            "Rain is a much weaker acid than vinegar, so it works far more slowly, but in Hạ Long it has had millions of years. Keep vinegar away from your eyes, and wash your hands afterwards.",
          ],
        },
      },
      adult: {
        title: "How rain and a rising sea built Hạ Long Bay",
        dek: "The bay is a drowned karst landscape: limestone hills carved on land, then flooded when the last ice age ended.",
        body: "Hạ Long Bay, on Vietnam's northeast coast in the Gulf of Tonkin, holds roughly 1,600 limestone islands and islets, and close to 2,000 when neighboring Bái Tử Long Bay is included. Counts vary, partly because it is hard to say when a rock becomes an island. UNESCO listed the bay as a World Heritage Site in 1994 for its scenery and again in 2000 for its geology, and in 2023 extended the site to take in the Cát Bà archipelago.\n\nThe rock began as seafloor. Most of it is limestone laid down in warm, shallow seas hundreds of millions of years ago, built from the calcium carbonate shells and skeletons of marine life. Movements of Earth's crust later raised these layers above sea level and broke them with joints and faults. Those cracks set the pattern for everything that followed.\n\nLimestone resists scraping but is vulnerable to acid. Rain absorbs carbon dioxide from the air, and much more from soil, where roots and decaying plants release it. The result is carbonic acid, which turns calcium carbonate into dissolved calcium bicarbonate that water carries away. In northern Vietnam's hot, wet monsoon climate, under thick vegetation, the process runs fast. Water followed the cracks, widened them into valleys and sinkholes, and left steep-sided hills between them. Geologists describe the result with two Chinese terms: fengcong, clusters of cone-shaped peaks joined at the base, and fenglin, isolated towers standing on a flat floor. Hạ Long has both.\n\nThen came the flood. About 20,000 years ago, at the height of the last ice age, global sea level was around 120 meters lower than today, and the floor of the Gulf of Tonkin was dry land. As the ice sheets melted, the sea spread across the shelf and, within roughly the last ten thousand years, into the valleys of the Hạ Long karst. What visitors see is the top half of a hill country whose lower half is underwater. At the waterline the sea keeps working. Dissolution, small waves, and rock-boring creatures cut notches into the foot of each island, undercutting cliffs that sometimes collapse. Inside the islands, caves such as Sửng Sốt on Bồ Hòn Island were hollowed out much earlier by water moving through the rock.",
        keyTakeaways: [
          "Hạ Long is a drowned karst landscape of about 1,600 islands, depending on how you count.",
          "Carbonic acid from rain and soil dissolved cracked limestone into cones and towers.",
          "Rising seas after the last ice age flooded the valleys, and notches still undercut the islands today.",
        ],
        didYouKnow:
          "Hòn Trống Mái, the “rooster and hen” islet, balances on a base worn thin by the notch at the waterline.",
        quiz: {
          question: "Why are Hạ Long's islands surrounded by water?",
          choices: [
            "Tectonic plates recently pushed them up from the seabed",
            "Sea level rose after the last ice age and flooded a karst landscape",
            "Waves cut channels through a single giant plateau",
          ],
          correctIndex: 1,
          explanation:
            "The towers were carved on land. The rising sea drowned the valleys between them within roughly the last ten thousand years.",
        },
        previewQuestion: "What turned a limestone hill country into a bay full of islands?",
      },
      deep_dive: {
        title: "Drowned tower karst: dissolution, base level, and the sea",
        dek: "Hạ Long records three processes at once: tropical karst dissolution, a base level that moved with the ice ages, and marine notching at today's shoreline.",
        body: "Hạ Long Bay is usually described as a drowned fengcong and fenglin karst. Most of the island limestone is generally dated to the Carboniferous and Permian periods, roughly 350 to 250 million years ago, and was deposited as carbonate platforms in shallow tropical seas. Tectonic uplift and deformation later raised and fractured it. The karst landforms are far younger than the rock. Their development is commonly put at around 20 million years under a humid tropical climate, but dating the start of a karst landscape is difficult, and that figure is an estimate rather than a measurement.\n\nThe chemistry is simple; the rates are not. Carbon dioxide dissolves in water to form carbonic acid, which converts solid calcite into calcium and bicarbonate ions in solution. Atmospheric carbon dioxide alone makes rain only mildly acidic. The larger driver is soil, where root respiration and decomposition raise carbon dioxide to many times the level in open air. Warm water actually holds less dissolved gas than cold water, but heavy rain and intense biological activity in tropical soils more than compensate, which is one reason tropical karst is so dramatic. Dissolution concentrates where water concentrates: along joints and faults, in closed depressions, and at the foot of slopes. Depressions deepen and merge, cones become separated, and where the land surface is lowered close to the water table, isolated towers can stand on a flat plain. How fengcong evolves into fenglin, and how much tower steepness comes from swamps and rivers undercutting the base, is still discussed among karst researchers.\n\nBase level is the key to Hạ Long. During glacial periods, sea level fell by up to about 120 meters and exposed the floor of the Gulf of Tonkin. The karst then sat far inland, drained by rivers and groundwater flowing toward a distant coast. Repeated glacial cycles moved that base level up and down many times, and caves at different heights in the islands may record some of those stands. After the Last Glacial Maximum, about 20,000 years ago, the sea rose and reached the bay during the Holocene. Enclosed lagoons inside some islands, entered by boat through low tunnels, are closed depressions that the sea flooded.\n\nAt today's shoreline the main sculptor is the notch. Tropical limestone coasts develop intertidal notches through seawater dissolution, wave action, and bioerosion by organisms that graze or bore into the rock, such as snails, chitons, boring bivalves, and sponges. In a sheltered bay like Hạ Long, where waves are usually small, chemical and biological attack matters a great deal. Notches undercut cliffs until slabs fall away, which keeps island walls steep. Notches at other heights suggest that relative sea level has not stayed fixed, but assigning an age and a cause to each level, whether an old sea stand, tidal range, or local land movement, remains an open problem. The towers are slowly being consumed, at rates that are only partly measured, and their future shape will also depend on how fast the sea rises this century.",
        keyTakeaways: [
          "The limestone is hundreds of millions of years old, but the karst landforms are much younger.",
          "Soil carbon dioxide drives fast dissolution in the tropics, focused along joints and faults.",
          "A shifting base level drowned the karst, and intertidal notches keep reshaping it today.",
        ],
        didYouKnow:
          "Some caves in the islands sit well above today's sea level. Water carved them while it moved through the rock at other levels, long before the sea flooded the bay.",
        quiz: {
          question:
            "Warm water holds less carbon dioxide than cold water. Why can tropical karst still dissolve faster?",
          choices: [
            "Heavy rain and biologically active soils supply far more carbon dioxide and water",
            "Tropical limestone contains no calcium carbonate",
            "Tropical seawater is more acidic than rain",
          ],
          correctIndex: 0,
          explanation:
            "Root respiration and decay raise soil carbon dioxide, and monsoon rain moves large volumes of water through the rock.",
        },
        previewQuestion:
          "If warm water holds less carbon dioxide, why are tropical karst landscapes so dramatic?",
        openQuestions: [
          "How exactly does cone karst (fengcong) evolve into isolated towers (fenglin), and how much did undercutting at old base levels shape Hạ Long's steep walls?",
          "Which notch levels in the bay record older sea stands, and which reflect tides, local land movement, or uneven erosion?",
          "How fast are the islands losing rock today to dissolution, notching, and cliff collapse, and how will sea-level rise change that?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao vịnh Hạ Long có hàng nghìn cột đá vôi?",
        dek: "Nước mưa chậm rãi tạc nên những ngọn núi từ đá của đáy biển xưa, rồi biển dâng lên bao quanh chúng.",
        body: "Ở vịnh Hạ Long, miền Bắc nước mình, có khoảng 1.600 hòn đảo đá nhô lên giữa làn nước xanh êm. Nhiều đảo cao và dựng đứng, trông như những cột đá khổng lồ đội mũ rừng xanh. Các đảo ấy từ đâu mà có nhỉ?\n\nĐảo được làm từ đá vôi. Đá vôi hình thành dưới đáy những vùng biển rất xưa, cách đây hàng trăm triệu năm, từ vỏ sò ốc và các sinh vật biển nhỏ xíu chồng lên nhau từng lớp. Rất chậm rãi, Trái Đất đẩy đáy biển cũ ấy lên thành đất liền. Rồi nước mưa bắt tay vào việc. Nước mưa hòa với một chất khí tên là carbon dioxide (khí cacbonic) và trở nên hơi chua một chút xíu, giống như nước có ga thật nhạt. Năm này qua năm khác, nước mưa hòa tan đá vôi dọc theo các khe nứt, khoét thành những thung lũng sâu và để lại những ngọn núi cao.\n\nTừ rất lâu rồi, vào thời kỳ băng hà cuối cùng, mực nước biển thấp hơn bây giờ rất nhiều và vịnh còn là đất liền. Khi băng tan, biển dâng lên và tràn vào các thung lũng. Chỉ còn đỉnh núi nhô khỏi mặt nước. Đó chính là những hòn đảo mà mình thấy hôm nay.",
        keyTakeaways: [
          "Các đảo được làm từ đá vôi, hình thành dưới đáy biển xưa.",
          "Nước mưa hơi chua đã hòa tan đá và tạc nên những ngọn núi cao.",
          "Biển dâng lên sau thời kỳ băng hà, biến đỉnh núi thành đảo.",
        ],
        didYouKnow:
          "Hạ Long nghĩa là “rồng đáp xuống”. Truyền thuyết kể rằng đàn rồng bay xuống giúp dân ta giữ nước, nhả ra châu ngọc, và châu ngọc ấy hóa thành các hòn đảo.",
        quiz: {
          question: "Điều gì đã biến những ngọn núi ở Hạ Long thành đảo?",
          choices: [
            "Biển dâng lên và tràn vào các thung lũng giữa núi",
            "Những ngọn núi tự trôi ra biển",
            "Một cơn bão đào hố sâu quanh núi",
          ],
          correctIndex: 0,
          explanation:
            "Khi thời kỳ băng hà kết thúc, băng tan làm nước biển dâng. Nước tràn vào những thung lũng thấp, chỉ còn đỉnh núi nhô lên khỏi mặt nước.",
        },
        previewQuestion: "Đoán xem: các đảo ở Hạ Long có phải lúc nào cũng nằm giữa biển không?",
        tryAtHome: {
          title: "Làm một vịnh biển của riêng bạn",
          materials: ["Một khay nướng bánh hoặc hộp nhựa", "Đất nặn", "Một ca nước"],
          steps: [
            "Nặn năm, sáu ngọn núi lồi lõm, có ngọn cao ngọn thấp. Ấn chúng xuống khay, đặt sát nhau.",
            "Từ từ rót nước vào khay. Bạn để ý xem nước tràn vào những chỗ trũng giữa các ngọn núi trước.",
            "Rót thêm nữa. Núi thấp chìm mất, núi cao biến thành đảo. Biển dâng cũng đã làm nên vịnh Hạ Long như thế đấy.",
          ],
        },
      },
      explorer: {
        title: "Từ đáy biển thành rừng đá, rồi lại về với biển",
        dek: "Tháp đá Hạ Long trải qua ba chặng: đá vôi hình thành trong biển cổ, nước mưa tạc núi trên đất liền, và biển dâng sau thời kỳ băng hà.",
        body: "Câu chuyện của vịnh Hạ Long có ba hồi. Hồi thứ nhất, biển cổ phủ kín vùng đất này. Vỏ sò, san hô và vô số sinh vật nhỏ có vỏ bằng calcium carbonate lắng xuống đáy biển, rồi đông cứng thành những lớp đá vôi dày, phần lớn từ hàng trăm triệu năm trước. Hồi thứ hai, vỏ Trái Đất chuyển động chậm chạp, nâng các lớp đá lên khỏi mặt biển, uốn cong và làm chúng nứt nẻ.\n\nĐến lượt nước mưa ra tay. Khi rơi qua không khí và thấm qua đất, nước mưa hòa thêm khí carbon dioxide và tạo thành carbonic acid, chính là loại acid yếu làm nên vị the the của nước có ga. Carbonic acid hòa tan đá vôi. Nó làm việc nhanh nhất ở các khe nứt, nới rộng chúng thành rãnh, rồi thành thung lũng. Ở vùng khí hậu nóng ẩm như miền Bắc nước ta, mưa mùa hè nhiều, cây cối rậm rạp thải khí carbon dioxide vào đất, nên đá vôi bị hòa tan khá nhanh. Qua hàng triệu năm, cả vùng biến thành một rừng đá với những ngọn núi hình nón và tháp đá dựng đứng, bên trong rỗng thành hang.\n\nHồi thứ ba diễn ra nhanh hơn nhiều. Khoảng 20.000 năm trước, giữa thời kỳ băng hà cuối cùng, nước bị khóa trong các khối băng khổng lồ nhiều đến mức mực nước biển thấp hơn bây giờ chừng 120 mét. Phần lớn vịnh Bắc Bộ khi ấy là đất liền. Băng tan, biển dâng trở lại và tràn vào vùng trũng giữa các tháp đá. Ngày nay vịnh Hạ Long có khoảng 1.600 hòn đảo, gần 2.000 nếu tính cả vịnh Bái Tử Long bên cạnh. Ở mép nước, biển vẫn miệt mài khoét vào chân mỗi hòn đảo một đường rãnh gọi là ngấn biển.",
        keyTakeaways: [
          "Đá vôi ở Hạ Long hình thành từ sinh vật biển dưới đáy biển cổ.",
          "Carbonic acid trong nước mưa và trong đất đã hòa tan đá dọc theo khe nứt, tạc nên tháp đá qua hàng triệu năm.",
          "Khi thời kỳ băng hà cuối cùng kết thúc, biển dâng khoảng 120 mét và nhấn chìm cả vùng.",
        ],
        didYouKnow:
          "Có những hòn đảo giấu cả một hồ nước giữa lòng, chỉ vào được bằng thuyền nhỏ hay thuyền kayak qua một đường hầm thấp sát mặt biển. Những hồ ấy là các vùng trũng của địa hình karst bị biển tràn vào.",
        quiz: {
          question: "Vì sao nước mưa hòa tan được đá vôi?",
          choices: [
            "Vì nước mưa mặn",
            "Vì nước mưa ấm",
            "Vì nước mưa hòa khí carbon dioxide và trở thành acid yếu",
          ],
          correctIndex: 2,
          explanation:
            "Khí carbon dioxide từ không khí và từ đất hòa vào nước mưa tạo thành carbonic acid. Acid này biến đá vôi thành chất tan được trong nước, rồi dòng nước cuốn đi.",
        },
        previewQuestion: "Làm sao nước mưa có thể tạc một ngọn núi thành tháp đá?",
        tryAtHome: {
          title: "Acid gặm đá",
          materials: [
            "Một mẩu vỏ trứng sạch hoặc vỏ sò",
            "Giấm trắng",
            "Nước lọc",
            "Hai cốc thủy tinh trong",
            "Một người lớn hỗ trợ",
          ],
          steps: [
            "Nhờ người lớn rót một ít giấm vào một cốc, và lượng nước lọc tương tự vào cốc còn lại.",
            "Thả vào mỗi cốc một mẩu vỏ trứng. Quan sát thật kỹ những bọt khí li ti.",
            "Bọt khí trong cốc giấm là khí carbon dioxide thoát ra khi acid hòa tan vỏ trứng. Vỏ trứng và đá vôi đều được làm từ calcium carbonate.",
            "Nước mưa là acid yếu hơn giấm rất nhiều nên làm việc chậm hơn hẳn, nhưng ở Hạ Long nó đã có hàng triệu năm. Nhớ giữ giấm tránh xa mắt và rửa tay sau khi làm xong.",
          ],
        },
      },
      adult: {
        title: "Nước mưa và biển dâng đã tạc nên vịnh Hạ Long ra sao?",
        dek: "Vịnh Hạ Long là một vùng karst bị biển nhấn chìm: núi đá vôi được tạc trên đất liền, rồi ngập nước khi thời kỳ băng hà cuối cùng kết thúc.",
        body: "Vịnh Hạ Long, nằm ở bờ biển đông bắc Việt Nam trong vịnh Bắc Bộ, có khoảng 1.600 đảo và đảo nhỏ bằng đá vôi, gần 2.000 nếu tính cả vịnh Bái Tử Long liền kề. Các con số không thống nhất, một phần vì khó định ra khi nào một mỏm đá được coi là đảo. UNESCO công nhận vịnh là Di sản Thiên nhiên Thế giới năm 1994 nhờ giá trị cảnh quan, lần nữa năm 2000 nhờ giá trị địa chất, và năm 2023 mở rộng di sản sang quần đảo Cát Bà.\n\nĐá ở đây vốn là đáy biển. Phần lớn là đá vôi lắng đọng trong những vùng biển nông và ấm từ hàng trăm triệu năm trước, cấu tạo từ vỏ và xương bằng calcium carbonate của sinh vật biển. Về sau, chuyển động của vỏ Trái Đất nâng các lớp đá này lên khỏi mặt biển và làm chúng vỡ ra theo các khe nứt và đứt gãy. Chính những vết nứt ấy vạch sẵn đường cho mọi thứ diễn ra sau đó.\n\nĐá vôi chịu mài mòn khá tốt nhưng lại yếu trước acid. Nước mưa hấp thụ khí carbon dioxide từ không khí, và còn hấp thụ nhiều hơn khi thấm qua đất, nơi rễ cây và xác thực vật phân hủy thải ra khí này. Kết quả là carbonic acid, biến calcium carbonate thành calcium bicarbonate hòa tan để dòng nước mang đi. Với khí hậu gió mùa nóng ẩm và thảm thực vật dày của miền Bắc, quá trình này diễn ra nhanh. Nước len theo khe nứt, khoét rộng chúng thành thung lũng và hố sụt, chừa lại những ngọn núi vách dựng đứng. Giới địa chất mô tả cảnh quan này bằng hai thuật ngữ gốc Trung Quốc: phong tùng (fengcong), những cụm đỉnh hình nón nối nhau ở chân, và phong linh (fenglin), những tháp đá đứng riêng lẻ trên nền phẳng. Hạ Long có cả hai kiểu.\n\nRồi biển tràn vào. Khoảng 20.000 năm trước, ở đỉnh điểm của thời kỳ băng hà cuối cùng, mực nước biển toàn cầu thấp hơn hiện nay chừng 120 mét, và đáy vịnh Bắc Bộ là đất liền. Khi các khối băng tan, biển dần phủ lên thềm lục địa, rồi trong khoảng mười nghìn năm trở lại đây tràn vào các thung lũng của vùng karst Hạ Long. Những gì du khách thấy hôm nay chỉ là nửa trên của một miền đồi núi, còn nửa dưới đã chìm trong nước. Ở mép nước, biển vẫn tiếp tục làm việc. Sự hòa tan, những con sóng nhỏ và các sinh vật đục đá khoét vào chân mỗi hòn đảo thành ngấn biển, mà sách địa lý quen gọi là hàm ếch sóng vỗ, khiến vách đá bị hẫng chân và đôi khi sụp xuống. Bên trong các đảo, những hang động như hang Sửng Sốt trên đảo Bồ Hòn đã được dòng nước ngầm khoét ra từ trước đó rất lâu.",
        keyTakeaways: [
          "Hạ Long là vùng karst bị biển nhấn chìm, với khoảng 1.600 đảo tùy cách đếm.",
          "Carbonic acid từ nước mưa và từ đất đã hòa tan đá vôi nứt nẻ thành núi nón và tháp đá.",
          "Biển dâng sau thời kỳ băng hà tràn ngập các thung lũng, và ngấn biển vẫn đang khoét chân đảo đến hôm nay.",
        ],
        didYouKnow:
          "Hòn Trống Mái, đôi đá trông như gà trống và gà mái, đứng chênh vênh trên phần chân đã bị ngấn biển khoét mỏng ở mép nước.",
        quiz: {
          question: "Vì sao các đảo ở Hạ Long nằm giữa biển?",
          choices: [
            "Mảng kiến tạo mới đẩy chúng lên từ đáy biển gần đây",
            "Mực nước biển dâng sau thời kỳ băng hà và nhấn chìm một vùng karst",
            "Sóng biển cắt một cao nguyên khổng lồ thành nhiều mảnh",
          ],
          correctIndex: 1,
          explanation:
            "Các tháp đá được tạc trên đất liền. Biển dâng đã nhấn chìm thung lũng giữa chúng trong khoảng mười nghìn năm trở lại đây.",
        },
        previewQuestion: "Điều gì đã biến một miền đồi núi đá vôi thành vịnh biển đầy đảo?",
      },
      deep_dive: {
        title: "Karst tháp bị nhấn chìm: hòa tan, mực xâm thực cơ sở và biển",
        dek: "Hạ Long ghi lại cùng lúc ba quá trình: sự hòa tan karst nhiệt đới, mực xâm thực cơ sở lên xuống theo các kỳ băng hà, và ngấn biển khoét vào đường bờ hiện tại.",
        body: "Vịnh Hạ Long thường được mô tả là một vùng karst phong tùng (fengcong) và phong linh (fenglin) bị biển nhấn chìm. Phần lớn đá vôi của các đảo thường được xếp vào kỷ Carbon và kỷ Permi, khoảng 350 đến 250 triệu năm trước, lắng đọng thành các thềm carbonate trong biển nông nhiệt đới. Về sau, chuyển động kiến tạo nâng khối đá lên, làm nó biến dạng và nứt vỡ. Bản thân địa hình karst thì trẻ hơn đá rất nhiều. Quá trình karst hóa ở đây thường được ước tính kéo dài khoảng 20 triệu năm trong khí hậu nhiệt đới ẩm, nhưng xác định thời điểm khởi đầu của một vùng karst rất khó, nên con số này là ước lượng chứ không phải số đo.\n\nPhản ứng hóa học thì đơn giản, tốc độ mới là chuyện phức tạp. Khí carbon dioxide hòa vào nước tạo thành carbonic acid, và acid này biến calcite rắn thành ion calcium và ion bicarbonate tan trong nước. Chỉ riêng khí carbon dioxide trong khí quyển thì nước mưa chỉ hơi chua nhẹ. Động lực lớn hơn nằm trong đất, nơi hô hấp của rễ cây và sự phân hủy đẩy nồng độ khí carbon dioxide lên gấp nhiều lần ngoài trời. Nước ấm thực ra giữ được ít khí hòa tan hơn nước lạnh, nhưng mưa lớn và hoạt động sinh học mạnh mẽ trong đất nhiệt đới bù lại còn dư, và đó là một lý do khiến karst nhiệt đới ngoạn mục đến vậy. Sự hòa tan tập trung ở nơi nước tập trung: dọc khe nứt và đứt gãy, trong các vùng trũng kín, và ở chân sườn núi. Các vùng trũng sâu dần rồi nối vào nhau, các ngọn núi nón tách rời, và ở nơi mặt đất bị hạ thấp gần mực nước ngầm, những tháp đá riêng lẻ có thể đứng trên một đồng bằng phẳng. Fengcong chuyển thành fenglin chính xác ra sao, và vách tháp dựng đứng có bao nhiêu phần nhờ đầm lầy, sông suối khoét vào chân núi, vẫn còn được giới nghiên cứu karst bàn cãi.\n\nMực xâm thực cơ sở là chìa khóa để hiểu Hạ Long. Trong các thời kỳ băng hà, mực nước biển hạ xuống tới khoảng 120 mét, để lộ đáy vịnh Bắc Bộ. Khi đó vùng karst nằm sâu trong đất liền, được sông suối và nước ngầm tiêu thoát về một bờ biển ở rất xa. Các chu kỳ băng hà lặp lại khiến mực xâm thực cơ sở lên xuống nhiều lần, và những tầng hang ở các độ cao khác nhau trong đảo có thể ghi lại một phần những mốc ấy. Sau cực đại băng hà cuối cùng, khoảng 20.000 năm trước, biển dâng lên và tràn tới vịnh trong thế Holocen. Những hồ nước kín giữa lòng một số đảo, nơi thuyền nhỏ phải luồn qua hang thấp mới vào được, chính là các vùng trũng kín bị biển nhấn chìm.\n\nỞ đường bờ hiện tại, nhà điêu khắc chính là ngấn biển. Bờ đá vôi nhiệt đới hình thành ngấn ở vùng triều nhờ tổng hợp của sự hòa tan do nước biển, tác động của sóng, và sự xói mòn sinh học do các sinh vật gặm hoặc đục vào đá như ốc, song kinh, các loài hai mảnh vỏ đục đá và bọt biển. Trong một vịnh kín gió như Hạ Long, nơi sóng thường nhỏ, tác động hóa học và sinh học đóng vai trò rất lớn. Ngấn biển khoét sâu vào chân vách cho đến khi từng mảng đá sụp xuống, nhờ vậy vách đảo luôn dựng đứng. Những ngấn ở các độ cao khác cho thấy mực nước biển tương đối không hề cố định, nhưng việc xác định tuổi và nguyên nhân của từng ngấn, là mực biển cổ, biên độ thủy triều hay chuyển động vỏ đất cục bộ, vẫn là câu hỏi mở. Các tháp đá đang dần bị tiêu hao với tốc độ mới chỉ được đo đạc một phần, và hình dạng tương lai của chúng còn tùy vào tốc độ biển dâng trong thế kỷ này.",
        keyTakeaways: [
          "Đá vôi có tuổi hàng trăm triệu năm, nhưng địa hình karst trẻ hơn rất nhiều.",
          "Khí carbon dioxide trong đất thúc đẩy sự hòa tan nhanh ở vùng nhiệt đới, tập trung dọc khe nứt và đứt gãy.",
          "Mực xâm thực cơ sở thay đổi đã nhấn chìm vùng karst, và ngấn biển vẫn tiếp tục tạc lại nó.",
        ],
        didYouKnow:
          "Một số hang trong các đảo nằm cao hơn hẳn mực nước biển hiện nay. Nước đã khoét chúng khi chảy qua khối đá ở những mực khác, từ rất lâu trước khi biển tràn vào vịnh.",
        quiz: {
          question:
            "Nước ấm giữ được ít khí carbon dioxide hơn nước lạnh. Vậy vì sao karst nhiệt đới vẫn có thể bị hòa tan nhanh hơn?",
          choices: [
            "Mưa lớn và đất giàu hoạt động sinh học cung cấp nhiều khí carbon dioxide và nước hơn hẳn",
            "Đá vôi nhiệt đới không chứa calcium carbonate",
            "Nước biển nhiệt đới chua hơn nước mưa",
          ],
          correctIndex: 0,
          explanation:
            "Hô hấp của rễ cây và sự phân hủy làm tăng khí carbon dioxide trong đất, còn mưa gió mùa đưa một lượng nước rất lớn đi qua khối đá.",
        },
        previewQuestion:
          "Nếu nước ấm giữ ít khí carbon dioxide hơn, vì sao địa hình karst nhiệt đới lại ngoạn mục đến thế?",
        openQuestions: [
          "Karst dạng nón (fengcong) chuyển thành tháp đá riêng lẻ (fenglin) chính xác ra sao, và sự khoét chân núi ở các mực xâm thực cơ sở cũ đã góp bao nhiêu phần vào vách dựng đứng của Hạ Long?",
          "Những ngấn nào trong vịnh ghi lại mực biển cổ, và ngấn nào phản ánh thủy triều, chuyển động vỏ đất cục bộ hay sự xói mòn không đều?",
          "Hiện nay các đảo mất đi bao nhiêu đá do hòa tan, ngấn biển và sụp lở vách, và biển dâng sẽ thay đổi điều đó ra sao?",
        ],
      },
    },
  },
});
