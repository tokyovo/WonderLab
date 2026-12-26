import { defineTopic, svg } from "../../define.ts";

export const howTyphoonsForm = defineTopic({
  slug: "how-typhoons-form",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect x="0" y="0" width="320" height="40" fill="#5E8FB8"/>
     <path d="M0 146 Q40 140 80 146 T160 146 T240 146 T320 146 L320 200 L0 200 Z" fill="#E07A5F"/>
     <path d="M0 158 Q40 152 80 158 T160 158 T240 158 T320 158 L320 200 L0 200 Z" fill="#D9A05B"/>
     <path d="M0 172 Q40 166 80 172 T160 172 T240 172 T320 172 L320 200 L0 200 Z" fill="#277DA1"/>
     <path d="M0 187 Q40 182 80 187 T160 187 T240 187 T320 187 L320 200 L0 200 Z" fill="#1D3557"/>
     <path d="M14 44 Q40 26 84 32 Q120 20 150 34 L150 48 Q96 44 60 54 Q28 58 14 44 Z" fill="#E9F1F7"/>
     <path d="M306 44 Q280 26 236 32 Q200 20 170 34 L170 48 Q224 44 260 54 Q292 58 306 44 Z" fill="#E9F1F7"/>
     <path d="M104 142 Q92 116 104 92 Q100 62 126 40 Q144 32 150 40 Q150 92 146 142 Z" fill="#C9D9E6"/>
     <path d="M216 142 Q228 116 216 92 Q220 62 194 40 Q176 32 170 40 Q170 92 174 142 Z" fill="#C9D9E6"/>
     <path d="M116 142 Q108 112 120 88 Q120 62 138 46 Q146 90 140 142 Z" fill="#A9C0D3"/>
     <path d="M204 142 Q212 112 200 88 Q200 62 182 46 Q174 90 180 142 Z" fill="#A9C0D3"/>
     <path d="M46 142 Q38 120 50 104 Q48 82 66 74 Q84 80 80 102 Q88 122 80 142 Z" fill="#C9D9E6"/>
     <path d="M274 142 Q282 120 270 104 Q272 82 254 74 Q236 80 240 102 Q232 122 240 142 Z" fill="#C9D9E6"/>
     <path d="M54 142 Q50 122 60 108 Q62 92 70 88 Q76 108 72 142 Z M266 142 Q270 122 260 108 Q258 92 250 88 Q244 108 248 142 Z" fill="#A9C0D3"/>
     <rect x="150" y="34" width="20" height="110" fill="#BFE3F5"/>
     <circle cx="160" cy="16" r="9" fill="#F6C453"/>
     <g stroke="#277DA1" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M160 50 V120 M154 112 L160 121 L166 112"/></g>
     <g stroke="#E76F51" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M130 132 Q126 96 137 62 M130 70 L138 60 L143 71"/><path d="M190 132 Q194 96 183 62 M177 71 L182 60 L190 70"/><path d="M64 134 V104 M58 112 L64 102 L70 112"/><path d="M256 134 V104 M250 112 L256 102 L262 112"/></g>
     <g stroke="#F4F1EA" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 136 H40 M32 130 L41 136 L32 142"/><path d="M86 136 H100 M94 131 L101 136 L94 141"/><path d="M310 136 H280 M288 130 L279 136 L288 142"/><path d="M234 136 H220 M226 131 L219 136 L226 141"/></g>
     <g stroke="#F4F1EA" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M112 34 H88 M95 28 L87 34 L95 40" stroke="#5E8FB8"/><path d="M208 34 H232 M225 28 L233 34 L225 40" stroke="#5E8FB8"/></g>
     <g stroke="#F6C453" stroke-width="1.800" fill="none" stroke-linecap="round"><path d="M24 150 q4 -5 0 -10 M108 152 q4 -5 0 -10 M212 152 q4 -5 0 -10 M298 150 q4 -5 0 -10"/></g>
     <g stroke="#4F7CA3" stroke-width="1.300" stroke-linecap="round"><path d="M110 122 l-3 9 M118 104 l-3 9 M124 124 l-3 8 M208 122 l3 9 M202 104 l3 9 M196 124 l3 8 M52 124 l-2 8 M76 124 l-2 8 M246 124 l2 8 M268 124 l2 8"/></g>
     <g transform="translate(290 18)"><rect x="-4" y="-4" width="8" height="8" rx="1" fill="#F4F1EA"/><rect x="-17" y="-3" width="11" height="6" fill="#1D3557"/><rect x="6" y="-3" width="11" height="6" fill="#1D3557"/><path d="M0 4 v4 M-3 9 q3 -3 6 0" stroke="#F4F1EA" stroke-width="1.200" fill="none"/></g>`,
    "#7FAFD1",
  ),
  relatedSlugs: ["how-lightning-forms", "why-jupiter-has-a-giant-storm", "mekong-delta-floods"],
  vocabulary: [
    {
      id: "tropical-cyclone",
      term: { en: "tropical cyclone", vi: "xoáy thuận nhiệt đới" },
      explanation: {
        en: "The scientific name for a spinning storm born over warm sea. Typhoons and hurricanes are strong ones in different oceans.",
        vi: "Tên khoa học của cơn bão xoáy sinh ra trên biển ấm. Bão và áp thấp nhiệt đới đều thuộc loại này.",
      },
    },
    {
      id: "eye",
      term: { en: "eye", vi: "mắt bão" },
      explanation: {
        en: "The calm, mostly clear center of a strong typhoon. The strongest winds circle right around it.",
        vi: "Vùng lặng gió, ít mây ở chính giữa cơn bão mạnh. Gió mạnh nhất xoáy ngay quanh vùng này.",
      },
    },
    {
      id: "wind-shear",
      term: { en: "wind shear", vi: "độ đứt gió" },
      explanation: {
        en: "A change in wind speed or direction with height. A lot of it tilts a storm and weakens it.",
        vi: "Sự thay đổi tốc độ hoặc hướng gió theo độ cao. Độ đứt gió lớn làm bão bị nghiêng và yếu đi.",
      },
    },
    {
      id: "storm-surge",
      term: { en: "storm surge", vi: "nước dâng do bão" },
      explanation: {
        en: "Sea water pushed onto the coast by a storm's wind, higher than the normal tide.",
        vi: "Nước biển bị gió bão dồn vào bờ, cao hơn mức thủy triều bình thường.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "When the wind drops and the sky clears, the typhoon is over.",
      reality:
        "It may be the eye passing over. The other side of the storm follows, with wind from the opposite direction. Stay indoors until the authorities say it is safe.",
    },
    vi: {
      myth: "Gió lặng và trời quang nghĩa là bão đã tan.",
      reality:
        "Có thể mắt bão đang đi qua. Nửa còn lại của cơn bão sẽ tới, gió thổi từ hướng ngược lại. Hãy ở trong nhà đến khi chính quyền thông báo an toàn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where does a typhoon get its energy?",
      choices: ["From warm sea water", "From flashes of lightning", "From the full Moon"],
      correctIndex: 0,
      explanation: "Water evaporates from warm sea. When it turns into cloud, it releases the heat that drives the storm.",
    },
    vi: {
      question: "Đoán trước: bão lấy năng lượng từ đâu?",
      choices: ["Từ nước biển ấm", "Từ sấm sét", "Từ Mặt Trăng"],
      correctIndex: 0,
      explanation: "Nước bốc hơi từ mặt biển ấm. Khi hơi nước biến thành mây, nó tỏa ra nhiệt giúp cơn bão hoạt động.",
    },
  },
  coReadPrompts: {
    en: [
      "What would you put in our family storm bag? What would help you feel cozy?",
      "Has a storm ever passed our home? What did we do well, and what would we do sooner?",
      "Which neighbor might need a hand getting ready for a storm?",
    ],
    vi: [
      "Con sẽ bỏ gì vào túi phòng bão của nhà mình? Thứ gì giúp con thấy yên tâm?",
      "Nhà mình đã từng đón bão chưa? Mình đã làm tốt điều gì, lần sau nên làm gì sớm hơn?",
      "Hàng xóm nào có thể cần nhà mình giúp chuẩn bị khi bão sắp đến?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does a typhoon start?",
        dek: "Warm sea water feeds a giant spinning storm.",
        body: "A typhoon begins over warm sea. Warm, damp air floats up and turns into clouds. More air rushes in below to fill the gap. That is the wind.\n\nBecause Earth turns, the wind curls around. Soon the clouds spin in a huge ring. In the middle is a calm spot called the eye.\n\nOver land there is no warm sea to feed it, so it fades.\n\nWhen a typhoon comes, stay inside with your family, away from windows. Grown-ups will listen to the news and know when it is safe.",
        keyTakeaways: [
          "Typhoons are born over warm sea.",
          "The calm middle is called the eye.",
          "Stay indoors, away from windows, until grown-ups say it is safe.",
        ],
        didYouKnow: "Typhoon and hurricane are two names for the same kind of storm. The name depends on which ocean it is in.",
        quiz: {
          question: "What is the calm middle of a typhoon called?",
          choices: ["The nose", "The eye", "The tail"],
          correctIndex: 1,
          explanation: "It is the eye. The strongest wind blows in a ring around it.",
        },
        previewQuestion: "What does a typhoon eat to grow big?",
        tryAtHome: {
          title: "Spin a storm in a bowl",
          materials: ["A wide bowl of water", "A spoon", "A pinch of pepper or tiny paper bits"],
          steps: [
            "Stir the water in a circle, then lift the spoon out.",
            "Sprinkle the pepper on top.",
            "Watch it curl into bands. Which part moves the least? That is like the eye.",
          ],
        },
      },
      explorer: {
        title: "The heat engine over the sea",
        dek: "Warm water, damp air and a spinning planet build a typhoon.",
        body: "Typhoons, hurricanes and cyclones are the same thing: tropical cyclones. In our part of the Pacific, strong ones are called typhoons.\n\nThe recipe starts with sea water of about 27 °C or more, down to around 50 meters. Water evaporates and rises. High up, the vapor condenses into cloud and gives off heat. That heat makes the air lighter, so it rises faster and pulls in more damp air.\n\nEarth's rotation bends the inflowing air into a spiral. Near the equator the bending is too weak, so typhoons rarely form there. Winds high above must also be gentle, or they tilt the storm apart.\n\nOnce winds pass about 119 km/h, an eye usually opens. It is calm, but the ring of cloud around it, the eyewall, has the strongest wind.\n\nOn land, the storm loses its warm water and weakens. Heavy rain can continue, so follow official advice even after the wind drops.",
        keyTakeaways: [
          "Condensing water vapor releases the heat that powers a typhoon.",
          "Earth's rotation makes the storm spin.",
          "Typhoons weaken over land, but rain and floods can go on.",
        ],
        didYouKnow: "A typical storm of this strength is nearly 500 km wide, yet its eye may be only 30 to 65 km across.",
        quiz: {
          question: "Why do typhoons rarely form right at the equator?",
          choices: [
            "The sea there is frozen all year long",
            "There are never any clouds there",
            "The wind hardly bends there",
          ],
          correctIndex: 2,
          explanation: "Earth's rotation bends the wind too little near the equator. The air flows straight in and fills the low pressure instead of spinning around it.",
        },
        previewQuestion: "How can calm, warm water turn into a spinning storm?",
        tryAtHome: {
          title: "Make a paper wind spiral",
          materials: ["Paper", "Scissors", "Thread", "A warm lamp or sunny window sill", "A grown-up"],
          steps: [
            "Draw a spiral on paper, cut along it, and tie thread to the center.",
            "With a grown-up, hold it well above a warm lamp. Never use a flame, and don't let it touch the bulb.",
            "Rising warm air turns the spiral. Move it away from the lamp. What happens when the heat is gone?",
          ],
        },
      },
      adult: {
        title: "What feeds a typhoon, and what the eye really means",
        dek: "A typhoon is a heat engine. Knowing how it runs makes the safety advice easier to follow.",
        body: "A tropical cyclone draws its energy from the sea. Water evaporates from a warm surface, rises and condenses, and the heat released warms the core. Pressure at the surface falls and more moist air spirals inward. Forecasters look for water of at least 26.5 to 27 °C through the top 50 meters, moist air, an existing disturbance, enough distance from the equator, and little change of wind with height.\n\nIn the strongest storms air rises in a ring, the eyewall, and sinks in the center, leaving a clear eye. People inside it may think the storm has ended. It is only half over, and the wind returns from the opposite direction.\n\nLandfall cuts the supply of heat and moisture, so winds usually weaken quickly. Rain may continue for days, bringing floods and landslides far from the coast. When Typhoon Yagi struck northern Vietnam in September 2024, wind was only one part of the harm.\n\nUNICEF Vietnam's guidance is simple. Prepare a kit with water, food, medicine, a flashlight and documents. Secure loose objects and trim branches early. If told to evacuate, go at once. During the storm stay indoors, away from windows. Afterward, keep clear of fallen power lines, and return only when the authorities say it is safe. Children cope better when they know the plan and can talk about their worries.",
        keyTakeaways: [
          "Heat released by condensing vapor drives the storm.",
          "A sudden calm can be the eye, with more wind to follow.",
          "Prepare early, evacuate when told, and wait for the official all-clear.",
        ],
        didYouKnow: "NOAA estimates that making clouds and rain in one hurricane may release 400 times as much energy as its winds.",
        quiz: {
          question: "Why does a typhoon usually weaken after landfall?",
          choices: [
            "It loses the warm sea that feeds it",
            "Earth stops rotating beneath the storm",
            "Its eye grows too big for it to move",
          ],
          correctIndex: 0,
          explanation: "Over land there is much less warm, moist air. The evaporation that feeds the storm drops sharply, so its heat engine runs down.",
        },
        previewQuestion: "Why can the quietest moment of a typhoon be a risky one?",
      },
      deep_dive: {
        title: "Intensity, eyewalls and a warming ocean",
        dek: "Tracks have become easier to predict. Sudden strengthening remains hard.",
        body: "A mature tropical cyclone is a warm-core vortex. Air spirals in near the surface, gathering heat and moisture from the ocean, ascends in the eyewall and flows out near the top of the troposphere. Because rotating air tends to keep its angular momentum, it speeds up as it approaches the center. Close in, outward centrifugal force and the pressure gradient come into balance, and the inflow turns upward before reaching the axis. Gentle sinking in the middle warms and dries the air, which keeps the eye clear. Even so, NOAA notes that eye formation is not fully understood.\n\nSeveral processes limit strength. Vertical wind shear tilts the vortex and lets dry air in. The storm's own winds stir colder water up from below, so a slow-moving storm can choke its fuel supply unless the warm layer is deep. In intense storms an outer eyewall may form, starve the inner one and replace it. The storm weakens for a time, then may recover.\n\nRapid intensification is usually defined as a gain of at least 55 km/h in sustained wind within 24 hours. About 20 to 30 percent of tropical cyclones go through it, including most of the strongest. It has low predictability, partly because the environments of storms that intensify quickly look much like those of storms that do not. Close to a coast, it shortens the time people have to act.\n\nClimate change adds further questions. NOAA's Geophysical Fluid Dynamics Laboratory reports that, for 2 °C of global warming, average intensity is projected to rise by about 1 to 10 percent, with a larger share of storms reaching the top categories. Warmer air also holds about 7 percent more water vapor per degree, so rainfall should increase, and higher seas raise storm surges. The total number of storms is less certain, and most models show a decrease or little change. No single typhoon can be explained by warming alone, but the background in which each one forms is shifting.",
        keyTakeaways: [
          "Angular momentum speeds up inflowing air and helps shape the eyewall.",
          "Shear, ocean cooling and eyewall replacement all limit intensity.",
          "Warming is projected to bring stronger, wetter storms, not clearly more of them.",
        ],
        didYouKnow: "In 2001, Typhoon Vamei formed near Singapore only about 1.5 degrees north of the equator, which is very rare.",
        quiz: {
          question: "What is most confidently expected of tropical cyclones in a warmer world?",
          choices: [
            "Many more storms in every single ocean",
            "Heavier rain and more intense storms",
            "Storms that no longer have any eyes",
          ],
          correctIndex: 1,
          explanation: "Projections agree on more rain and on a greater share of very intense storms. They agree less on the total number of storms.",
        },
        previewQuestion: "Why is it harder to forecast a typhoon's strength than its path?",
        openQuestions: [
          "What exactly triggers rapid intensification in one storm and not in a similar one?",
          "How and why does an eye form at the moment it does?",
          "Will the total number of tropical cyclones rise, fall or stay about the same as the planet warms?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Bão sinh ra như thế nào?",
        dek: "Nước biển ấm nuôi một cơn gió xoáy khổng lồ.",
        body: "Bão bắt đầu trên mặt biển ấm. Không khí ấm và ẩm bay lên cao rồi biến thành mây. Không khí khác ùa vào bên dưới để lấp chỗ trống. Đó chính là gió.\n\nVì Trái Đất quay, gió bị uốn cong thành vòng. Dần dần, mây xoay thành một vòng tròn khổng lồ. Ở giữa có một chỗ lặng gió, gọi là mắt bão.\n\nKhi vào đất liền, bão không còn biển ấm để “ăn” nên yếu dần.\n\nKhi có bão, bạn hãy ở trong nhà cùng gia đình và tránh xa cửa sổ. Người lớn sẽ nghe tin tức và biết khi nào an toàn.",
        keyTakeaways: [
          "Bão sinh ra trên mặt biển ấm.",
          "Chỗ lặng gió ở giữa gọi là mắt bão.",
          "Ở trong nhà, tránh xa cửa sổ, đến khi người lớn báo an toàn.",
        ],
        didYouKnow: "Ở Đại Tây Dương, người ta gọi loại bão này là “hurricane”. Tên khác nhau nhưng cùng là một kiểu bão.",
        quiz: {
          question: "Chỗ lặng gió ở giữa cơn bão gọi là gì?",
          choices: ["Mũi bão", "Mắt bão", "Đuôi bão"],
          correctIndex: 1,
          explanation: "Đó là mắt bão. Gió mạnh nhất thổi thành vòng ngay quanh mắt bão.",
        },
        previewQuestion: "Bão “ăn” gì mà lớn thế?",
        tryAtHome: {
          title: "Tạo cơn bão trong bát nước",
          materials: ["Một bát nước rộng miệng", "Một cái thìa", "Một nhúm hạt tiêu xay hoặc giấy vụn"],
          steps: [
            "Khuấy nước theo vòng tròn rồi nhấc thìa ra.",
            "Rắc hạt tiêu lên mặt nước.",
            "Xem chúng cuộn thành từng dải. Chỗ nào chuyển động ít nhất? Chỗ ấy giống mắt bão.",
          ],
        },
      },
      explorer: {
        title: "Cỗ máy nhiệt trên mặt biển",
        dek: "Nước ấm, không khí ẩm và Trái Đất quay cùng tạo nên cơn bão.",
        body: "Bão ở Việt Nam, “hurricane” ở Đại Tây Dương hay “cyclone” ở Ấn Độ Dương đều là một loại: xoáy thuận nhiệt đới.\n\nCông thức bắt đầu bằng nước biển ấm từ khoảng 27 °C, ấm đến độ sâu chừng 50 mét. Nước bốc hơi và bay lên. Trên cao, hơi nước ngưng tụ thành mây và tỏa nhiệt. Nhiệt ấy làm không khí nhẹ đi, bốc lên nhanh hơn và hút thêm không khí ẩm vào.\n\nTrái Đất tự quay làm luồng gió thổi vào bị uốn thành đường xoắn ốc. Ở sát xích đạo, tác động này quá yếu nên bão hiếm khi hình thành. Gió trên cao cũng phải nhẹ, nếu không cơn bão sẽ bị nghiêng và tan rã.\n\nKhi gió vượt khoảng 119 km/h, mắt bão thường hiện ra. Trong mắt bão trời khá lặng, nhưng bức tường mây bao quanh, gọi là thành mắt bão, lại có gió mạnh nhất.\n\nVào đất liền, bão mất nguồn nước ấm nên yếu đi. Mưa to vẫn có thể kéo dài, vì vậy hãy làm theo hướng dẫn chính thức cả khi gió đã giảm.",
        keyTakeaways: [
          "Hơi nước ngưng tụ tỏa ra nhiệt, cung cấp năng lượng cho bão.",
          "Trái Đất tự quay làm cơn bão xoáy tròn.",
          "Bão yếu đi khi vào đất liền, nhưng mưa và lũ có thể còn tiếp diễn.",
        ],
        didYouKnow: "Một cơn bão mạnh thường rộng gần 500 km, nhưng mắt bão có khi chỉ rộng 30 đến 65 km.",
        quiz: {
          question: "Vì sao bão hiếm khi hình thành ngay tại xích đạo?",
          choices: [
            "Biển ở đó đóng băng quanh năm",
            "Trời ở đó không bao giờ có mây",
            "Gió ở đó gần như không bị lệch",
          ],
          correctIndex: 2,
          explanation: "Gần xích đạo, Trái Đất quay làm gió lệch hướng quá ít. Gió thổi thẳng vào vùng áp thấp và lấp đầy nó, thay vì xoáy quanh.",
        },
        previewQuestion: "Làm sao mặt biển ấm và êm lại biến thành cơn bão xoáy?",
        tryAtHome: {
          title: "Làm vòng xoáy giấy",
          materials: ["Giấy", "Kéo", "Sợi chỉ", "Đèn bàn ấm hoặc bậu cửa sổ có nắng", "Một người lớn"],
          steps: [
            "Vẽ đường xoắn ốc lên giấy, cắt theo nét vẽ rồi buộc chỉ vào tâm.",
            "Cùng người lớn treo vòng xoáy cao hơn hẳn bóng đèn ấm. Không dùng lửa và đừng để giấy chạm bóng đèn.",
            "Không khí ấm bay lên làm vòng giấy quay. Đưa nó ra xa đèn. Hết hơi ấm thì chuyện gì xảy ra?",
          ],
        },
      },
      adult: {
        title: "Điều gì nuôi cơn bão, và lúc lặng gió có nghĩa là gì",
        dek: "Bão là một cỗ máy nhiệt. Hiểu cách nó vận hành thì dễ làm theo lời khuyên an toàn hơn.",
        body: "Xoáy thuận nhiệt đới lấy năng lượng từ biển. Nước bốc hơi từ mặt biển ấm, bay lên rồi ngưng tụ, và lượng nhiệt tỏa ra làm ấm vùng lõi. Khí áp ở mặt biển giảm nên càng nhiều không khí ẩm xoáy vào trong. Các nhà dự báo tìm những điều kiện như nước ấm ít nhất 26,5 đến 27 °C trong lớp 50 mét trên cùng, không khí ẩm, một vùng nhiễu động có sẵn, vị trí đủ xa xích đạo và gió ít thay đổi theo độ cao.\n\nỞ những cơn bão mạnh nhất, không khí bốc lên thành một vòng gọi là thành mắt bão, rồi chìm xuống ở tâm, tạo ra mắt bão quang mây. Người ở trong đó dễ tưởng bão đã hết. Thật ra mới qua một nửa, và gió sẽ quay lại từ hướng ngược lại.\n\nKhi đổ bộ, bão bị cắt nguồn nhiệt và ẩm nên gió thường yếu đi nhanh. Mưa có thể kéo dài nhiều ngày, gây lũ và sạt lở ở nơi cách xa bờ biển. Khi bão Yagi (bão số 3) vào miền Bắc tháng 9 năm 2024, gió chỉ là một phần của thiệt hại.\n\nHướng dẫn của UNICEF Việt Nam khá đơn giản. Hãy chuẩn bị sẵn túi khẩn cấp gồm nước, thực phẩm, thuốc, đèn pin và giấy tờ. Chằng buộc đồ đạc và tỉa cành cây từ sớm. Khi được yêu cầu sơ tán, hãy đi ngay. Trong lúc bão, ở trong nhà và tránh xa cửa sổ. Sau bão, tránh xa dây điện bị đứt và chỉ trở về khi chính quyền báo an toàn. Trẻ em sẽ vững vàng hơn khi biết trước kế hoạch và được nói ra nỗi lo của mình.",
        keyTakeaways: [
          "Nhiệt tỏa ra khi hơi nước ngưng tụ làm cơn bão hoạt động.",
          "Gió bỗng lặng có thể là mắt bão, sau đó gió sẽ trở lại.",
          "Chuẩn bị sớm, sơ tán khi được yêu cầu và chờ thông báo an toàn.",
        ],
        didYouKnow: "Theo NOAA, năng lượng tỏa ra khi tạo mây và mưa trong một cơn bão có thể gấp khoảng 400 lần năng lượng của gió bão.",
        quiz: {
          question: "Vì sao bão thường yếu đi sau khi đổ bộ?",
          choices: [
            "Bão mất nguồn không khí ấm và ẩm từ biển",
            "Trái Đất ngừng quay bên dưới cơn bão",
            "Mắt bão quá to nên không di chuyển được",
          ],
          correctIndex: 0,
          explanation: "Trên đất liền, lượng nước bốc hơi nuôi bão giảm mạnh nên cỗ máy nhiệt yếu dần.",
        },
        previewQuestion: "Vì sao lúc yên tĩnh nhất của cơn bão lại có thể nguy hiểm?",
      },
      deep_dive: {
        title: "Cường độ, thành mắt bão và đại dương đang ấm lên",
        dek: "Dự báo đường đi của bão đã tốt hơn. Dự báo bão mạnh lên đột ngột vẫn rất khó.",
        body: "Một xoáy thuận nhiệt đới trưởng thành là một xoáy có lõi ấm. Không khí xoáy vào ở gần mặt biển, nhận nhiệt và ẩm từ đại dương, bốc lên trong thành mắt bão rồi tỏa ra ở gần đỉnh tầng đối lưu. Vì không khí đang quay có xu hướng giữ nguyên mômen động lượng, nó tăng tốc khi tiến gần tâm. Đến gần tâm, lực li tâm hướng ra ngoài cân bằng với lực do chênh lệch khí áp, nên dòng khí chuyển hướng bốc lên trước khi chạm tới trục. Ở giữa, không khí chìm xuống nhẹ nhàng, ấm lên và khô đi, giữ cho mắt bão quang mây. Dù vậy, NOAA lưu ý rằng cơ chế hình thành mắt bão vẫn chưa được hiểu trọn vẹn.\n\nCó nhiều quá trình giới hạn sức mạnh của bão. Độ đứt gió thẳng đứng làm xoáy bị nghiêng và để không khí khô lọt vào. Chính gió bão khuấy nước lạnh từ dưới lên, nên một cơn bão di chuyển chậm có thể tự làm cạn nguồn nhiên liệu, trừ khi lớp nước ấm đủ dày. Ở những cơn bão rất mạnh, một thành mắt bão bên ngoài có thể hình thành, lấy mất nguồn ẩm của thành bên trong rồi thay thế nó. Bão yếu đi một thời gian, sau đó có thể mạnh trở lại.\n\nBão mạnh lên nhanh thường được định nghĩa là khi sức gió duy trì tăng ít nhất 55 km/h trong 24 giờ. Khoảng 20 đến 30 phần trăm xoáy thuận nhiệt đới trải qua giai đoạn này, trong đó có phần lớn những cơn mạnh nhất. Hiện tượng này khó dự báo, một phần vì môi trường quanh các cơn bão mạnh lên nhanh trông rất giống môi trường của những cơn bão khác. Nếu xảy ra gần bờ, nó rút ngắn thời gian để người dân ứng phó.\n\nBiến đổi khí hậu đặt thêm nhiều câu hỏi. Phòng thí nghiệm Động lực học Chất lưu Địa vật lý của NOAA cho biết, nếu Trái Đất ấm thêm 2 °C, cường độ trung bình của bão được dự tính tăng khoảng 1 đến 10 phần trăm, và tỉ lệ bão đạt các cấp mạnh nhất sẽ cao hơn. Không khí ấm hơn cũng chứa được thêm khoảng 7 phần trăm hơi nước cho mỗi độ, nên mưa bão sẽ lớn hơn, còn mực nước biển cao hơn làm nước dâng do bão nghiêm trọng hơn. Tổng số cơn bão thì kém chắc chắn hơn, phần lớn mô hình cho thấy giảm hoặc ít thay đổi. Không thể giải thích riêng một cơn bão nào chỉ bằng sự nóng lên, nhưng bối cảnh nơi mỗi cơn bão hình thành đang thay đổi.",
        keyTakeaways: [
          "Sự bảo toàn mômen động lượng làm không khí tăng tốc và góp phần tạo thành mắt bão.",
          "Độ đứt gió, nước biển nguội đi và sự thay thế thành mắt bão đều giới hạn cường độ.",
          "Khí hậu ấm lên được dự tính làm bão mạnh hơn, mưa nhiều hơn, nhưng chưa chắc nhiều cơn hơn.",
        ],
        didYouKnow: "Năm 2001, bão Vamei hình thành gần Singapore, chỉ cách xích đạo khoảng 1,5 vĩ độ về phía bắc, một trường hợp rất hiếm.",
        quiz: {
          question: "Điều gì được dự tính chắc chắn hơn cả về bão khi khí hậu ấm lên?",
          choices: [
            "Mọi đại dương đều có nhiều bão hơn hẳn",
            "Mưa lớn hơn và tỉ lệ bão rất mạnh cao hơn",
            "Bão sẽ không còn mắt bão nữa",
          ],
          correctIndex: 1,
          explanation: "Các dự tính thống nhất về lượng mưa và tỉ lệ bão mạnh nhiều hơn là về tổng số cơn bão.",
        },
        previewQuestion: "Vì sao dự báo sức mạnh của bão khó hơn dự báo đường đi?",
        openQuestions: [
          "Điều gì khiến một cơn bão mạnh lên rất nhanh, còn cơn bão tương tự thì không?",
          "Mắt bão hình thành như thế nào và vì sao lại đúng vào lúc đó?",
          "Khi Trái Đất ấm lên, tổng số cơn bão sẽ tăng, giảm hay gần như không đổi?",
        ],
      },
    },
  },
});
