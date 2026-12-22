import { defineTopic, svg } from "../define.ts";

export const sonDoongCaveJungle = defineTopic({
  slug: "son-doong-cave-jungle",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 0 L320 0 L320 92 C292 70 254 60 222 54 C194 48 126 48 98 54 C66 60 28 70 0 92 Z" fill="#1D3557"/>
     <path d="M124 24 L132 12 L148 8 L170 6 L188 10 L198 22 L192 34 L176 40 L150 42 L132 36 Z" fill="#8FCBEF"/>
     <ellipse cx="176" cy="20" rx="10" ry="4" fill="#F4F1EA"/>
     <path d="M128 18 C130 10 138 8 142 12 C146 4 156 4 160 10 C166 4 176 4 180 10 C186 6 194 10 196 18 C182 12 142 12 128 18 Z" fill="#2A9D8F"/>
     <path d="M140 38 L138 52 M178 38 L181 56 M158 42 L158 50" stroke="#81B29A" stroke-width="2" stroke-linecap="round"/>
     <polygon points="134,38 188,38 244,166 78,166" fill="#F6C453" opacity="0.22"/>
     <path d="M0 80 L0 200 L46 200 C32 160 36 116 22 90 Z" fill="#1D3557"/>
     <path d="M320 80 L320 200 L276 200 C290 160 286 116 300 90 Z" fill="#1D3557"/>
     <path d="M118 78 C118 70 130 68 136 72 C140 62 158 62 162 70 C168 64 182 66 184 74 C192 74 196 82 188 84 L122 84 C114 84 112 80 118 78 Z" fill="#F4F1EA" opacity="0.8"/>
     <path d="M180 100 C182 94 192 92 196 96 C200 90 214 90 216 98 C222 98 224 104 218 106 L184 106 C178 106 176 102 180 100 Z" fill="#F4F1EA" opacity="0.6"/>
     <path d="M96 104 C98 98 106 96 110 100 C114 94 126 94 128 102 C134 102 134 108 128 108 L100 108 C94 108 92 106 96 104 Z" fill="#F4F1EA" opacity="0.5"/>
     <path d="M70 168 C92 140 228 140 252 168 Z" fill="#6B4F3A"/>
     <path d="M88 156 C86 140 98 130 110 134 C112 118 128 110 140 118 C146 100 170 96 180 110 C192 102 212 108 212 122 C226 120 238 134 232 150 L232 156 Z" fill="#2A9D8F"/>
     <path d="M106 156 C104 146 114 140 122 144 C126 132 140 128 148 136 C154 124 172 124 176 136 C186 130 200 136 198 148 C206 148 212 152 210 156 Z" fill="#81B29A"/>
     <path d="M134 156 L134 146 M166 156 L166 144 M192 156 L192 148" stroke="#6B4F3A" stroke-width="3" stroke-linecap="round"/>
     <path d="M0 172 C80 162 160 182 240 170 C280 164 300 172 320 168 L320 200 L0 200 Z" fill="#277DA1"/>
     <path d="M40 184 L84 184 M150 190 L196 190 M240 182 L272 182" stroke="#8FCBEF" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
     <polygon points="262,172 270,124 278,172" fill="#8C7A66"/>
     <polygon points="282,172 288,142 294,172" fill="#8C7A66"/>
     <polygon points="38,174 45,132 52,174" fill="#8C7A66"/>
     <circle cx="66" cy="150" r="3.5" fill="#F4A261"/>
     <path d="M62 168 L62 158 C62 155 64 154 66 154 C68 154 70 155 70 158 L70 168 Z" fill="#E07A5F"/>
     <path d="M69 149 L96 141" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>`,
    "#355070",
  ),
  relatedSlugs: ["ha-long-bay-karst-towers", "mekong-delta-floods", "tardigrades-in-space"],
  vocabulary: [
    {
      id: "doline",
      term: { en: "doline", vi: "hố sụt (giếng trời)" },
      explanation: {
        en: "A bowl- or pit-shaped hollow in limestone country. In Sơn Đoòng, two dolines formed where parts of the cave roof collapsed, opening skylights to the surface.",
        vi: "Hố trũng hình phễu hay hình giếng ở vùng đá vôi. Ở Sơn Đoòng, hai hố sụt hình thành tại nơi trần hang sập xuống, mở ra những giếng trời thông lên mặt đất.",
      },
    },
    {
      id: "condensation",
      term: { en: "condensation", vi: "ngưng tụ" },
      explanation: {
        en: "When water vapor in the air cools and turns into tiny liquid droplets, making fog, cloud, or dew.",
        vi: "Hiện tượng hơi nước trong không khí lạnh đi và chuyển thành những giọt nước li ti, tạo nên sương mù, mây hay sương đọng.",
      },
    },
    {
      id: "underground-river",
      term: { en: "underground river", vi: "sông ngầm" },
      explanation: {
        en: "A river that flows through caves beneath the surface. Over millions of years, the river in Sơn Đoòng helped carve the cave.",
        vi: "Dòng sông chảy qua các hang động bên dưới mặt đất. Qua hàng triệu năm, dòng sông trong Sơn Đoòng đã góp phần khoét nên hang.",
      },
    },
    {
      id: "speleothem",
      term: { en: "speleothem", vi: "thạch nhũ" },
      explanation: {
        en: "Any mineral formation that grows in a cave from dripping or flowing water, such as stalactites, stalagmites, and flowstone.",
        vi: "Tên gọi chung cho các khối khoáng vật lớn dần trong hang nhờ nước nhỏ giọt hoặc chảy tràn, như nhũ đá, măng đá hay những lớp đá phủ trên vách.",
      },
    },
    {
      id: "cave-pearl",
      term: { en: "cave pearl", vi: "ngọc động" },
      explanation: {
        en: "A small, usually round stone that grows layer by layer in a shallow cave pool, as dripping water coats a grain with calcite and keeps it moving.",
        vi: "Viên đá nhỏ, thường tròn, lớn dần từng lớp trong vũng nước nông trong hang, khi nước nhỏ giọt phủ calcite lên một hạt nhân và giữ cho nó không dính xuống đáy.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Caves are always pitch dark and lifeless, with no weather at all.",
      reality:
        "Where a cave roof has collapsed, sunlight and rain pour in. In Sơn Đoòng, two of these skylights feed patches of real forest, and air of different temperatures meeting inside the cave makes fog and cloud. Even the fully dark stretches can hold animals adapted to darkness.",
    },
    vi: {
      myth: "Hang động nào cũng tối om, không có sự sống và chẳng có thời tiết gì.",
      reality:
        "Ở nơi trần hang sập xuống, ánh nắng và nước mưa tràn vào. Trong hang Sơn Đoòng, hai giếng trời như thế nuôi những khoảnh rừng thật sự, còn các luồng không khí nóng lạnh khác nhau gặp nhau tạo nên sương mù và mây ngay trong hang. Ngay cả những đoạn tối hoàn toàn cũng có thể có những loài vật thích nghi với bóng tối.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how can a forest grow inside a cave?",
      choices: [
        "Parts of the roof collapsed, letting in sunlight and rain",
        "The trees grow without any light",
        "Explorers planted it and lit it with lamps",
      ],
      correctIndex: 0,
      explanation:
        "Where the roof fell in, giant skylights called dolines let sunlight and rain reach the cave floor, so plants could grow.",
    },
    vi: {
      question: "Đoán trước: làm sao rừng có thể mọc bên trong hang động?",
      choices: [
        "Một phần trần hang sập xuống, cho ánh nắng và nước mưa lọt vào",
        "Cây cối mọc được mà không cần ánh sáng",
        "Các nhà thám hiểm trồng rừng rồi thắp đèn cho cây",
      ],
      correctIndex: 0,
      explanation:
        "Nơi trần hang sập, những giếng trời khổng lồ gọi là hố sụt cho ánh nắng và nước mưa xuống tới đáy hang, nên cây cối mọc lên được.",
    },
  },
  coReadPrompts: {
    en: [
      "If you could stand on the floor of Sơn Đoòng and look up through a skylight, what would you hope to see?",
      "Where have you seen tiny water drops or fog appear when warm, damp air met something cold?",
      "Why do you think only a small number of visitors are allowed into the cave each year?",
    ],
    vi: [
      "Nếu được đứng dưới đáy hang Sơn Đoòng và ngước nhìn lên giếng trời, con mong sẽ thấy gì?",
      "Con đã bao giờ thấy sương hay giọt nước li ti xuất hiện khi hơi ấm gặp vật lạnh chưa? Ở đâu?",
      "Theo con, vì sao mỗi năm chỉ một số ít du khách được vào hang?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does Sơn Đoòng Cave grow its own jungle and clouds?",
        dek: "Giant holes in the cave roof let in sunshine and rain, and mixing air makes clouds inside.",
        body: "Deep in the mountains of central Vietnam is a cave so big that a jungle grows inside it and clouds float under its roof. It is called Sơn Đoòng. Some parts of it are tall enough to fit a skyscraper.\n\nLong ago, a river slowly carved the cave through the rock. In two places, the cave's roof grew weak and crashed down. That left two giant holes open to the sky, like enormous windows. Sunlight shines down through them, and rain falls in. Seeds dropped in from the forest above. With light and water, trees, ferns, and vines grew on the cave floor. Now there is a real forest down there!\n\nAnd the clouds? Deep inside, the cave's air stays about the same temperature all year. The air outside is sometimes warmer and sometimes cooler. Where the two kinds of air meet, near the entrances and the big holes, water in the air turns into tiny drops. Lots of tiny drops make fog, like a little cloud inside the cave.",
        keyTakeaways: [
          "Sơn Đoòng is a giant cave in central Vietnam with a river inside.",
          "Two holes in the roof let in sunlight and rain, so a jungle grows.",
          "Fog forms where warmer and cooler air meet inside the cave.",
        ],
        didYouKnow:
          "A local man named Hồ Khanh found the cave's entrance while out in the forest. He heard a river roaring inside and felt cold wind blowing out of the rock.",
        quiz: {
          question: "What lets sunlight into Sơn Đoòng Cave?",
          choices: [
            "Glowing rocks",
            "Lamps left behind by explorers",
            "Giant holes where the roof fell in",
          ],
          correctIndex: 2,
          explanation:
            "Long ago, parts of the roof collapsed and made huge skylights called dolines.",
        },
        previewQuestion: "Guess: can a forest grow inside a cave?",
        tryAtHome: {
          title: "Make cave fog on a cold glass",
          materials: ["A glass", "Ice cubes", "Cold water", "A towel"],
          steps: [
            "Fill the glass with ice and cold water. Dry the outside with the towel.",
            "Wait a few minutes, then look closely at the outside of the glass.",
            "See the tiny drops? Water vapor in the warm room air cooled down when it touched the cold glass. In Sơn Đoòng, warm and cool air meet in a similar way and make fog.",
          ],
        },
      },
      explorer: {
        title: "A cave with skylights, a forest, and its own weather",
        dek: "Collapsed sections of roof let light and rain into Sơn Đoòng, and temperature differences fill it with fog.",
        body: "Sơn Đoòng lies in Phong Nha–Kẻ Bàng National Park in central Vietnam, a region of limestone mountains riddled with caves. Over millions of years, an underground river dissolved and scoured a tunnel through the rock. In places the passage is about 200 meters tall and around 150 meters wide. By one widely quoted estimate, it is the largest known cave passage in the world by volume.\n\nIn two places, the ceiling grew thin and weak, then collapsed. The falls left huge openings called dolines, which work like skylights. Sunlight reaches the cave floor beneath them for part of each day, and monsoon rain pours in. Seeds fell from the forest above or were carried in by wind and animals. Now trees, ferns, mosses, and vines cover these sunlit patches, and explorers nicknamed one of them the Garden of Edam. Insects, birds, and other animals live there too. Between the dolines, the cave is pitch dark.\n\nThe cave even has weather. Deep inside, the air stays at nearly the same temperature all year, while outside it swings between scorching summers and cooler winters. Air flows between the entrances and the dolines. Where warm, moist air meets cooler air, its water vapor condenses into tiny droplets. That makes drifting banks of fog, and sometimes clouds rise up and out through the skylights.",
        keyTakeaways: [
          "An underground river carved Sơn Đoòng through limestone over millions of years.",
          "Two collapsed sections of roof, called dolines, let in light and rain, so forests grow inside.",
          "Fog forms where warm, moist air meets cooler air near the entrances and dolines.",
        ],
        didYouKnow:
          "Near the far end of the cave stands a calcite wall reported to be 60 to 90 meters high. Explorers called it the Great Wall of Vietnam, and it stopped the first expedition in 2009.",
        quiz: {
          question: "Why does fog form inside Sơn Đoòng?",
          choices: [
            "The underground river boils",
            "Warm, moist air meets cooler air and its water vapor condenses",
            "Bats breathe out clouds",
          ],
          correctIndex: 1,
          explanation:
            "When moist air cools, its invisible water vapor turns into tiny droplets that hang in the air as fog.",
        },
        previewQuestion: "How can a cave have its own weather?",
        tryAtHome: {
          title: "A doline in a shoebox",
          materials: ["A shoebox with a lid", "A small pot with a young bean seedling", "Water"],
          steps: [
            "Put the seedling in its pot at one end of the shoebox. Give it a little water.",
            "Put the lid on, but slide it so a small gap stays open at the other end. That gap is your doline.",
            "Place the box near a window with the gap facing the light. Peek inside every day, and water the plant when the soil feels dry.",
            "After a few days, the stem bends toward the gap. Plants grow toward light, which is why the cave's forest grows right where the skylights are.",
          ],
        },
      },
      adult: {
        title: "How collapsed roofs gave Sơn Đoòng a forest and its own fog",
        dek: "Two roof collapses opened the cave to sun and rain, and the meeting of cave air with outside air fills it with fog.",
        body: "Sơn Đoòng lies beneath the limestone hills of Phong Nha–Kẻ Bàng National Park, a World Heritage Site in central Vietnam, in Quảng Bình, which became part of Quảng Trị province in a 2025 merger. The park's limestone began forming roughly 400 million years ago and is riddled with caves. Sơn Đoòng was carved by the Rào Thương river, which still flows through it. Explorers have mapped a main passage more than 5 kilometers long, in places about 200 meters high and 150 meters wide. Its volume is often given as about 38 million cubic meters, which would make it the largest known cave passage on Earth, though cave volumes vary with how they are measured.\n\nThe discovery is a local story. Around 1990 or 1991, Hồ Khanh, a man from the area, came across the entrance while working in the forest. He heard a river roaring inside and felt cold air flowing out, but he did not go in, and for years he could not find the spot again. He relocated it in 2008, and in 2009 he guided a British Cave Research Association team led by Howard and Deb Limbert, working with Vietnamese scientists, to the entrance. That expedition was stopped by a calcite wall, reported as anywhere from 60 to 90 meters high, nicknamed the Great Wall of Vietnam. A team climbed it in 2010 and reached the end of the passage.\n\nThe jungle exists because the roof failed. Along the passage, two sections of ceiling collapsed, probably where the rock was thinner or weakened by fractures, leaving dolines open to the sky. Light and rain reach the floor beneath them, and soil has gathered on the piles of fallen rock. Seeds arrive from the forest above, carried by wind, water, and animals. The result is rainforest growing far below the surface, with trees, ferns, mosses, and vines, along with insects and birds. The second doline, which explorers nicknamed the Garden of Edam, is the best known. Away from the skylights, the cave returns to total darkness.\n\nThe weather comes from temperature contrast. Air deep in a large cave tends to stay near the region's average yearly temperature, while outside air swings with the seasons and the time of day. Those differences, and the differences in air density that come with them, drive airflow between the entrances and the dolines. When warm, moist air cools as it meets cave air, or when the two mix, water vapor condenses into droplets. Visitors describe fog filling the passage near the dolines and mist drifting up through the openings, like a cloud forming inside a room. The river adds moisture and keeps the air close to saturation.",
        keyTakeaways: [
          "Sơn Đoòng's main passage runs more than 5 km and is among the largest known by volume.",
          "Roof collapses created dolines that let in light and rain, so a rainforest grows inside.",
          "Fog forms when cave air and outside air at different temperatures meet and mix.",
        ],
        didYouKnow:
          "Visits are tightly limited. Only small guided expeditions go in, during the drier months, because the river can flood the cave in the rainy season.",
        quiz: {
          question: "What made the forest inside Sơn Đoòng possible?",
          choices: [
            "Collapsed roof sections that opened skylights to sun and rain",
            "Heat rising from the underground river",
            "Plants that need no light at all",
          ],
          correctIndex: 0,
          explanation:
            "The dolines let sunlight and rain reach the floor, and soil built up on the fallen rock below.",
        },
        previewQuestion: "What does a collapsed cave roof have to do with a rainforest?",
      },
      deep_dive: {
        title: "Microclimate and ecology beneath Sơn Đoòng's dolines",
        dek: "Collapse dolines turn a dark river cave into a chain of light zones, and density-driven airflow gives it fog, wind, and its own humidity.",
        body: "Sơn Đoòng is a river cave in the Phong Nha–Kẻ Bàng karst, one of the oldest large karst areas in Asia, cut into limestone that began forming roughly 400 million years ago. The Rào Thương river followed weaknesses in the rock, probably including a fault zone, and enlarged the passage by dissolution and mechanical erosion over millions of years. The cave's exact age is uncertain. Survey-based estimates put its volume at about 38 million cubic meters, which would make it the largest known cave passage by volume, although such rankings depend on how a passage is measured and on where one cave is said to end and another to begin.\n\nThe dolines are collapse features. Where the roof was thinned by dissolution and weakened by fractures, it failed and dropped enormous volumes of rock onto the floor. Those breakdown piles became ground for soil and roots. Beneath each opening, light falls from full daylight to total darkness over a short distance, producing the zones cave biologists describe: a lit zone where photosynthesis is possible, a dim twilight zone, and a dark zone with no plant growth. In the lit zones a rainforest has formed, presumably from seeds of the surrounding forest. Near the light, rock and speleothems are often coated green with algae and moss. The dark zone depends on food brought in by the river, by animals, and by material falling through the dolines. Biological surveys of the cave remain limited, so how isolated the doline forests are, and which species live in the dark zone, is poorly documented.\n\nLarge caves are thermally buffered. The surrounding rock keeps deep cave air close to the mean annual surface temperature, while outside air swings by day and by season. Density differences, combined with openings at different heights, drive a chimney effect. In the cooler season, relatively warm, buoyant cave air tends to rise out through upper openings while cooler air is drawn in lower down, and in the hot season the flow can reverse. Fog forms by two routes. Warm, humid outside air can cool below its dew point as it enters. And because the amount of vapor air can hold rises steeply with temperature, mixing two nearly saturated air masses of different temperatures can push the blend past saturation. Evaporation from the river and wet surfaces keeps humidity high. Long-term measurements of airflow and humidity in Sơn Đoòng are scarce, so much of this picture rests on expedition observations and on what is known from other caves.\n\nThe same water and air shape the cave's minerals. Calcite precipitates when carbon dioxide escapes from dripping water into cave air, building stalagmites, flowstone, and the Great Wall of Vietnam, a calcite barrier 60 to 90 meters high depending on the source. In shallow pools stirred by drips, calcite coats loose grains in concentric layers to form cave pearls, and Sơn Đoòng's are reported to be unusually large. Evaporation in moving air near openings can change where and how calcite forms. That sensitivity matters for conservation. Access is limited to small guided groups in the drier months, and proposals in the 2010s to build a cable car into the area drew strong public opposition. How visitor numbers affect humidity, carbon dioxide levels, and fragile formations has not been fully measured.",
        keyTakeaways: [
          "Collapse dolines create light gradients that allow photosynthesis in an otherwise dark river cave.",
          "Thermal buffering and openings at different heights drive airflow, and cooling or mixing of moist air makes fog.",
          "Airflow, humidity, and dripping water also control how speleothems and cave pearls grow.",
        ],
        didYouKnow:
          "Cave biologists divide caves into lit, twilight, and dark zones. Because Sơn Đoòng has two dolines, that sequence repeats more than once along a single passage.",
        quiz: {
          question:
            "Which process can make fog where cave air meets outside air, even if neither is cooled much on its own?",
          choices: [
            "Photosynthesis in the doline forest",
            "Calcite precipitation on flowstone",
            "Mixing two nearly saturated air masses at different temperatures",
          ],
          correctIndex: 2,
          explanation:
            "Saturation vapor pressure rises steeply with temperature, so a blend of two nearly saturated air masses can hold less vapor than they carried, and the excess condenses.",
        },
        previewQuestion: "What controls where fog forms inside a giant cave?",
        openQuestions: [
          "How do airflow direction, humidity, and fog in Sơn Đoòng change across the seasons, and how much does each doline contribute compared with the entrances?",
          "Are the doline forests ecologically isolated from the forest above, and does the cave's dark zone hold species found nowhere else?",
          "How does visitor traffic change carbon dioxide, humidity, and speleothem growth, and what visitor limits keep the cave stable?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao trong hang Sơn Đoòng lại có rừng và có mây?",
        dek: "Những lỗ hổng khổng lồ trên trần hang đón nắng và mưa, còn không khí nóng lạnh gặp nhau tạo thành mây ngay trong hang.",
        body: "Sâu trong núi rừng miền Trung nước mình có một hang động lớn đến mức cả một khu rừng mọc bên trong, và mây lơ lửng dưới trần hang. Đó là hang Sơn Đoòng. Có những đoạn hang cao đến nỗi một tòa nhà chọc trời cũng đứng lọt.\n\nTừ rất lâu rồi, một dòng sông chậm rãi khoét xuyên qua lòng núi đá và tạo nên hang. Ở hai chỗ, trần hang yếu dần rồi sập xuống. Thế là có hai lỗ hổng khổng lồ mở lên bầu trời, giống như hai ô cửa sổ thật lớn. Ánh nắng chiếu xuống qua đó, nước mưa cũng rơi vào. Hạt giống từ khu rừng phía trên rơi xuống theo. Có ánh sáng, có nước, cây cối, dương xỉ và dây leo mọc lên dưới đáy hang. Giờ ở dưới đó có cả một khu rừng thật!\n\nCòn mây thì sao? Sâu trong hang, không khí giữ nhiệt độ gần như không đổi quanh năm. Không khí bên ngoài thì có lúc nóng hơn, có lúc lạnh hơn. Ở chỗ hai luồng không khí gặp nhau, gần cửa hang và hai ô cửa sổ trên trần, hơi nước trong không khí biến thành những giọt nước li ti. Thật nhiều giọt li ti gom lại thành sương mù, như một đám mây nhỏ ngay trong hang.",
        keyTakeaways: [
          "Sơn Đoòng là một hang động khổng lồ ở miền Trung, có sông chảy bên trong.",
          "Hai lỗ hổng trên trần hang đón nắng và mưa, nên rừng mọc được.",
          "Sương mù hình thành ở nơi không khí nóng và lạnh gặp nhau trong hang.",
        ],
        didYouKnow:
          "Người tìm ra cửa hang là chú Hồ Khanh, một người dân địa phương hay đi rừng. Chú nghe thấy tiếng sông chảy ầm ầm bên trong và cảm nhận gió lạnh thổi ra từ vách đá.",
        quiz: {
          question: "Điều gì cho ánh nắng lọt vào hang Sơn Đoòng?",
          choices: [
            "Những hòn đá phát sáng",
            "Đèn do các nhà thám hiểm để lại",
            "Những lỗ hổng khổng lồ nơi trần hang sập xuống",
          ],
          correctIndex: 2,
          explanation:
            "Từ rất lâu, một phần trần hang đã sập xuống, tạo thành những giếng trời khổng lồ gọi là hố sụt.",
        },
        previewQuestion: "Đoán xem: rừng cây có thể mọc bên trong hang động không?",
        tryAtHome: {
          title: "Tạo sương hang động trên cốc nước lạnh",
          materials: ["Một cái cốc", "Đá viên", "Nước lạnh", "Một chiếc khăn"],
          steps: [
            "Cho đá viên và nước lạnh vào cốc. Dùng khăn lau khô mặt ngoài cốc.",
            "Chờ vài phút rồi nhìn thật kỹ mặt ngoài cốc nhé.",
            "Bạn thấy những giọt nước li ti không? Hơi nước trong không khí ấm của căn phòng gặp cốc lạnh thì lạnh đi và đọng lại. Trong hang Sơn Đoòng, không khí ấm và mát gặp nhau cũng tạo ra sương theo cách tương tự.",
          ],
        },
      },
      explorer: {
        title: "Hang động có giếng trời, có rừng và có cả thời tiết riêng",
        dek: "Những đoạn trần hang sập xuống cho ánh sáng và nước mưa vào Sơn Đoòng, còn chênh lệch nhiệt độ phủ sương mù khắp lòng hang.",
        body: "Sơn Đoòng nằm trong Vườn quốc gia Phong Nha – Kẻ Bàng ở miền Trung, một vùng núi đá vôi chằng chịt hang động. Qua hàng triệu năm, một dòng sông ngầm vừa hòa tan vừa bào mòn đá, khoét nên một đường hang xuyên núi. Có những đoạn hang cao khoảng 200 mét và rộng chừng 150 mét. Theo một ước tính được nhắc đến rộng rãi, đây là đường hang lớn nhất từng được biết trên thế giới nếu tính theo thể tích.\n\nỞ hai nơi, trần hang mỏng và yếu dần rồi đổ sập. Những lần sập ấy để lại các hố sụt khổng lồ, hoạt động như giếng trời. Mỗi ngày, ánh nắng chiếu xuống đáy hang bên dưới trong một khoảng thời gian, và mưa gió mùa trút xuống. Hạt giống từ khu rừng phía trên rơi xuống, hoặc được gió và động vật mang vào. Giờ đây cây gỗ, dương xỉ, rêu và dây leo phủ kín những khoảng đất có nắng ấy, và các nhà thám hiểm đặt cho một khu rừng cái tên vui là Vườn Edam. Côn trùng, chim và nhiều loài vật khác cũng sống ở đó. Giữa hai giếng trời, lòng hang tối đen như mực.\n\nHang còn có cả thời tiết riêng. Sâu bên trong, không khí giữ nhiệt độ gần như không đổi quanh năm, trong khi bên ngoài lúc thì nóng như đổ lửa mùa hè, lúc lại se lạnh mùa đông. Không khí di chuyển qua lại giữa các cửa hang và giếng trời. Ở nơi không khí ấm và ẩm gặp không khí mát hơn, hơi nước ngưng tụ thành những giọt li ti. Thế là sương mù giăng thành từng dải, và đôi khi mây bốc lên rồi thoát ra ngoài qua giếng trời.",
        keyTakeaways: [
          "Một dòng sông ngầm đã khoét Sơn Đoòng xuyên qua đá vôi trong hàng triệu năm.",
          "Hai đoạn trần hang sập xuống, gọi là hố sụt, đón ánh sáng và nước mưa, nên rừng mọc được trong hang.",
          "Sương mù hình thành ở nơi không khí ấm, ẩm gặp không khí mát hơn, gần cửa hang và giếng trời.",
        ],
        didYouKnow:
          "Gần cuối hang có một bức vách calcite cao từ 60 đến 90 mét, tùy nguồn. Các nhà thám hiểm gọi nó là Bức tường Việt Nam, và chính nó đã chặn bước đoàn thám hiểm đầu tiên năm 2009.",
        quiz: {
          question: "Vì sao trong hang Sơn Đoòng có sương mù?",
          choices: [
            "Vì nước sông ngầm sôi lên",
            "Vì không khí ấm, ẩm gặp không khí mát hơn khiến hơi nước ngưng tụ",
            "Vì đàn dơi thở ra mây",
          ],
          correctIndex: 1,
          explanation:
            "Khi không khí ẩm lạnh đi, hơi nước vô hình trong đó biến thành những giọt nước li ti lơ lửng, chính là sương mù.",
        },
        previewQuestion: "Làm sao một hang động lại có thời tiết riêng?",
        tryAtHome: {
          title: "Giếng trời trong hộp giày",
          materials: ["Một hộp giày có nắp", "Một chậu nhỏ có cây đậu non", "Nước"],
          steps: [
            "Đặt chậu cây đậu non ở một đầu hộp giày. Tưới cho cây một chút nước.",
            "Đậy nắp, nhưng kéo lệch nắp để chừa một khe hở nhỏ ở đầu bên kia. Khe hở ấy là giếng trời của bạn.",
            "Đặt hộp gần cửa sổ, quay khe hở về phía có ánh sáng. Ngày nào cũng hé xem, và tưới khi thấy đất khô.",
            "Sau vài ngày, thân cây sẽ nghiêng về phía khe hở. Cây cối luôn vươn về phía ánh sáng, vì thế rừng trong hang Sơn Đoòng mọc lên đúng ở chỗ có giếng trời.",
          ],
        },
      },
      adult: {
        title: "Sơn Đoòng: khi trần hang sập xuống, rừng và mây ra đời",
        dek: "Hai lần sụt trần mở hang ra đón nắng và mưa, còn không khí trong hang gặp không khí bên ngoài khiến sương mù giăng kín.",
        body: "Sơn Đoòng nằm dưới dãy núi đá vôi của Vườn quốc gia Phong Nha – Kẻ Bàng, một Di sản Thiên nhiên Thế giới ở miền Trung, thuộc tỉnh Quảng Bình cũ, nay là một phần của tỉnh Quảng Trị sau đợt sáp nhập năm 2025. Đá vôi ở đây bắt đầu hình thành từ khoảng 400 triệu năm trước và chằng chịt hang động. Sơn Đoòng do sông Rào Thương khoét nên, và dòng sông ấy vẫn chảy qua hang đến hôm nay. Các nhà thám hiểm đã đo vẽ một đường hang chính dài hơn 5 kilômét, có đoạn cao khoảng 200 mét và rộng khoảng 150 mét. Thể tích hang thường được nêu vào khoảng 38 triệu mét khối, đủ để xếp nó vào hàng đường hang lớn nhất từng được biết trên Trái Đất, dù số đo thể tích hang động còn tùy phương pháp.\n\nCâu chuyện tìm ra hang gắn với một người dân địa phương. Khoảng năm 1990 hoặc 1991, ông Hồ Khanh tình cờ gặp cửa hang khi đang đi rừng. Ông nghe tiếng sông ầm ầm bên trong, thấy hơi lạnh phả ra, nhưng không dám vào, và suốt nhiều năm sau không tìm lại được lối cũ. Năm 2008 ông tìm lại được cửa hang, và năm 2009 ông dẫn đường cho đoàn thám hiểm của Hiệp hội Nghiên cứu Hang động Anh do vợ chồng Howard và Deb Limbert dẫn đầu, phối hợp cùng các nhà khoa học Việt Nam. Đoàn năm ấy bị chặn lại trước một vách calcite cao từ 60 đến 90 mét, tùy nguồn, được đặt tên là Bức tường Việt Nam. Năm 2010, một đoàn đã leo qua bức vách và đi tới cuối đường hang.\n\nKhu rừng tồn tại được là nhờ trần hang sụp đổ. Dọc đường hang có hai đoạn trần đã sập, nhiều khả năng ở nơi lớp đá mỏng hơn hoặc bị khe nứt làm yếu, để lại những hố sụt mở thẳng lên bầu trời. Ánh sáng và nước mưa xuống tới đáy hang bên dưới, còn đất tích tụ dần trên những đống đá đổ. Hạt giống từ rừng phía trên theo gió, theo nước và theo động vật mà tới. Kết quả là một khoảnh rừng nhiệt đới mọc sâu dưới mặt đất, có cây gỗ, dương xỉ, rêu, dây leo, cùng côn trùng và chim chóc. Hố sụt thứ hai, được các nhà thám hiểm đặt tên là Vườn Edam, là nơi nổi tiếng nhất. Rời xa giếng trời, lòng hang trở lại tối đen hoàn toàn.\n\nThời tiết trong hang đến từ sự chênh lệch nhiệt độ. Không khí sâu trong một hang động lớn thường giữ gần mức nhiệt độ trung bình năm của vùng, trong khi không khí bên ngoài thay đổi theo mùa, theo ngày đêm. Chênh lệch nhiệt độ, kéo theo chênh lệch tỉ trọng không khí, đẩy các luồng gió đi lại giữa cửa hang và giếng trời. Khi không khí ấm và ẩm lạnh đi lúc gặp không khí trong hang, hoặc khi hai luồng khí hòa trộn, hơi nước ngưng tụ thành giọt. Du khách kể về những dải sương mù giăng kín lòng hang gần giếng trời và làn sương bốc lên qua miệng hố, như mây đang hình thành trong một căn phòng. Dòng sông góp thêm hơi ẩm, giữ cho không khí luôn gần bão hòa.",
        keyTakeaways: [
          "Đường hang chính của Sơn Đoòng dài hơn 5 km, thuộc hàng lớn nhất từng được biết về thể tích.",
          "Trần hang sập tạo thành hố sụt đón ánh sáng và nước mưa, nên rừng nhiệt đới mọc lên trong hang.",
          "Sương mù hình thành khi không khí trong hang và bên ngoài, ở nhiệt độ khác nhau, gặp và hòa trộn vào nhau.",
        ],
        didYouKnow:
          "Lượng khách vào hang được giới hạn chặt chẽ. Chỉ những đoàn thám hiểm nhỏ có hướng dẫn được vào, trong những tháng khô ráo, vì mùa mưa nước sông có thể dâng ngập hang.",
        quiz: {
          question: "Điều gì giúp khu rừng trong hang Sơn Đoòng tồn tại?",
          choices: [
            "Những đoạn trần hang sập xuống, mở giếng trời đón nắng và mưa",
            "Hơi nóng bốc lên từ dòng sông ngầm",
            "Những loài cây không cần chút ánh sáng nào",
          ],
          correctIndex: 0,
          explanation:
            "Hố sụt cho ánh nắng và nước mưa xuống tới đáy hang, còn đất tích tụ dần trên đống đá đổ bên dưới.",
        },
        previewQuestion: "Một đoạn trần hang sập thì liên quan gì đến một khu rừng nhiệt đới?",
      },
      deep_dive: {
        title: "Vi khí hậu và hệ sinh thái dưới những hố sụt của Sơn Đoòng",
        dek: "Hố sụt biến một hang sông tối tăm thành chuỗi vùng sáng, còn dòng khí sinh ra từ chênh lệch tỉ trọng mang đến cho hang sương mù, gió và độ ẩm riêng.",
        body: "Sơn Đoòng là một hang sông trong khối karst Phong Nha – Kẻ Bàng, một trong những vùng karst lớn cổ nhất châu Á, được khoét vào lớp đá vôi bắt đầu hình thành từ khoảng 400 triệu năm trước. Sông Rào Thương men theo những chỗ yếu trong khối đá, nhiều khả năng có cả một đới đứt gãy, rồi mở rộng đường hang bằng cả hòa tan lẫn bào mòn cơ học trong hàng triệu năm. Tuổi chính xác của hang vẫn chưa rõ. Các ước tính dựa trên số liệu đo vẽ cho thể tích khoảng 38 triệu mét khối, nghĩa là đây có thể là đường hang lớn nhất từng được biết tính theo thể tích, dù những bảng xếp hạng như vậy phụ thuộc vào cách đo một đường hang và cách xác định nơi hang này kết thúc, hang khác bắt đầu.\n\nCác hố sụt là dạng địa hình do sập đổ. Ở nơi trần hang bị hòa tan làm mỏng đi và bị khe nứt làm yếu, nó đã sụp, đổ một khối lượng đá khổng lồ xuống đáy hang. Những đống đá sập ấy trở thành nền cho đất và rễ cây bám vào. Bên dưới mỗi miệng hố, ánh sáng giảm từ nắng trời xuống bóng tối tuyệt đối chỉ trong một quãng ngắn, tạo nên các vùng mà giới sinh học hang động vẫn mô tả: vùng sáng nơi cây có thể quang hợp, vùng chạng vạng chuyển tiếp, và vùng tối nơi không cây nào mọc nổi. Ở vùng sáng, một khu rừng nhiệt đới đã hình thành, nhiều khả năng từ hạt giống của rừng xung quanh. Gần nguồn sáng, đá và thạch nhũ thường phủ một lớp xanh của tảo và rêu. Vùng tối sống nhờ thức ăn từ bên ngoài đưa vào: do dòng sông cuốn theo, do động vật mang tới, và do vật chất rơi qua hố sụt. Các khảo sát sinh học trong hang còn hạn chế, nên mức độ cách biệt của những khu rừng dưới hố sụt, và những loài nào sống trong vùng tối, vẫn chưa được ghi nhận đầy đủ.\n\nHang động lớn có khả năng điều hòa nhiệt rất tốt. Khối đá bao quanh giữ cho không khí sâu trong hang ở gần mức nhiệt độ trung bình năm trên mặt đất, trong khi không khí bên ngoài dao động theo ngày đêm và theo mùa. Chênh lệch tỉ trọng không khí, cộng với các cửa mở ở độ cao khác nhau, tạo nên hiệu ứng ống khói. Vào mùa mát, không khí trong hang tương đối ấm và nhẹ hơn có xu hướng bốc lên, thoát ra qua các cửa phía trên, còn không khí mát bị hút vào ở phía dưới; sang mùa nóng, dòng khí có thể đảo chiều. Sương mù hình thành theo hai con đường. Không khí nóng ẩm bên ngoài có thể lạnh đi dưới điểm sương khi tràn vào hang. Và vì lượng hơi nước không khí giữ được tăng rất nhanh theo nhiệt độ, việc hòa trộn hai khối khí gần bão hòa ở nhiệt độ khác nhau có thể đẩy hỗn hợp vượt ngưỡng bão hòa. Hơi nước bốc lên từ dòng sông và các bề mặt ẩm ướt giữ cho độ ẩm luôn cao. Số liệu đo dài hạn về dòng khí và độ ẩm trong Sơn Đoòng còn ít ỏi, nên phần lớn bức tranh này dựa vào quan sát của các đoàn thám hiểm và hiểu biết từ những hang động khác.\n\nChính nước và không khí ấy cũng tạc nên khoáng vật trong hang. Calcite kết tủa khi khí carbon dioxide thoát ra từ nước nhỏ giọt vào không khí trong hang, xây nên măng đá, những lớp đá phủ trên vách, và cả bức vách calcite cao từ 60 đến 90 mét (tùy nguồn) mang tên Bức tường Việt Nam. Trong những vũng nước nông được giọt nước khuấy động, calcite phủ quanh các hạt rời thành từng lớp đồng tâm, tạo nên ngọc động, và ngọc ở Sơn Đoòng được ghi nhận là lớn khác thường. Sự bốc hơi trong luồng khí chuyển động gần các cửa mở có thể thay đổi nơi và cách calcite kết tủa. Sự nhạy cảm đó rất quan trọng với công tác bảo tồn. Việc tham quan chỉ dành cho các nhóm nhỏ có hướng dẫn trong những tháng khô ráo, và các đề xuất xây cáp treo vào khu vực này trong thập niên 2010 đã vấp phải sự phản đối mạnh mẽ của công chúng. Lượng khách ảnh hưởng thế nào đến độ ẩm, nồng độ khí carbon dioxide và các khối thạch nhũ mong manh thì vẫn chưa được đo đạc đầy đủ.",
        keyTakeaways: [
          "Hố sụt tạo nên dải chuyển tiếp ánh sáng, cho phép quang hợp trong một hang sông vốn tối tăm.",
          "Khả năng điều hòa nhiệt và các cửa mở ở độ cao khác nhau tạo ra dòng khí, còn sự lạnh đi hay hòa trộn của không khí ẩm sinh ra sương mù.",
          "Dòng khí, độ ẩm và nước nhỏ giọt cũng quyết định cách thạch nhũ và ngọc động lớn lên.",
        ],
        didYouKnow:
          "Giới sinh học chia hang động thành vùng sáng, vùng chạng vạng và vùng tối. Vì Sơn Đoòng có hai hố sụt, chuỗi vùng ấy lặp lại hơn một lần dọc theo cùng một đường hang.",
        quiz: {
          question:
            "Quá trình nào có thể tạo ra sương nơi không khí trong hang gặp không khí bên ngoài, dù không khối khí nào tự lạnh đi nhiều?",
          choices: [
            "Sự quang hợp của rừng dưới hố sụt",
            "Sự kết tủa calcite trên vách đá",
            "Sự hòa trộn hai khối khí gần bão hòa ở nhiệt độ khác nhau",
          ],
          correctIndex: 2,
          explanation:
            "Áp suất hơi bão hòa tăng rất nhanh theo nhiệt độ, nên hỗn hợp của hai khối khí gần bão hòa giữ được ít hơi nước hơn tổng lượng chúng mang theo, và phần dư ngưng tụ lại.",
        },
        previewQuestion: "Điều gì quyết định nơi sương mù hình thành trong một hang động khổng lồ?",
        openQuestions: [
          "Hướng gió, độ ẩm và sương mù trong Sơn Đoòng thay đổi thế nào qua các mùa, và mỗi hố sụt đóng góp bao nhiêu so với các cửa hang?",
          "Những khu rừng dưới hố sụt có thực sự cách biệt về sinh thái với rừng trên mặt đất không, và vùng tối của hang có loài nào không tìm thấy ở nơi khác?",
          "Lượng khách tham quan làm thay đổi nồng độ khí carbon dioxide, độ ẩm và sự phát triển của thạch nhũ ra sao, và giới hạn khách bao nhiêu thì hang vẫn ổn định?",
        ],
      },
    },
  },
});
