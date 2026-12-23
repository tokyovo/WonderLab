import { defineTopic, svg } from "../define.ts";

export const howLightningForms = defineTopic({
  slug: "how-lightning-forms",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 150 Q80 128 160 142 Q240 156 320 134 L320 200 L0 200 Z" fill="#2A9D8F"/>
     <path d="M0 176 Q110 156 210 168 Q270 174 320 164 L320 200 L0 200 Z" fill="#1D3557"/>
     <path d="M30 160 Q29 150 23 141 M30 160 L31 140 M30 160 Q32 150 38 143 M52 160 Q51 150 45 141 M52 160 L53 140 M52 160 Q54 150 60 143 M74 160 Q73 150 67 141 M74 160 L75 140 M74 160 Q76 150 82 143 M96 160 Q95 150 89 141 M96 160 L97 140 M96 160 Q98 150 104 143" stroke="#81B29A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M50 46 Q90 22 150 24 Q200 12 250 24 Q290 26 306 44 Q280 52 160 50 Q80 52 50 46 Z" fill="#6D597A"/>
     <ellipse cx="96" cy="64" rx="44" ry="24" fill="#3D5A80"/>
     <ellipse cx="150" cy="56" rx="52" ry="30" fill="#3D5A80"/>
     <ellipse cx="212" cy="62" rx="50" ry="26" fill="#3D5A80"/>
     <ellipse cx="256" cy="70" rx="34" ry="18" fill="#3D5A80"/>
     <ellipse cx="160" cy="80" rx="108" ry="16" fill="#2B2D42"/>
     <path d="M126 34 L136 34 M131 29 L131 39 M176 30 L186 30 M181 25 L181 35 M226 36 L236 36 M231 31 L231 41" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M108 72 L118 72 M160 76 L170 76 M210 72 L220 72" stroke="#8FCBEF" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M128 148 L118 147 M155 148 L165 147" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round"/>
     <polygon points="166,86 146,118 160,118 140,150 176,108 162,108 180,86" fill="#F6C453"/>
     <path d="M156 104 L136 106 L126 116 L114 118" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M78 92 L70 112 M96 94 L88 114 M228 92 L220 112 M248 90 L240 110 M266 92 L258 112 M112 96 L104 116" stroke="#8FCBEF" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
     <rect x="236" y="134" width="40" height="28" fill="#E07A5F"/>
     <polygon points="230,136 256,116 282,136" fill="#C45C4A"/>
     <rect x="244" y="142" width="10" height="10" fill="#F6C453"/>
     <rect x="262" y="146" width="8" height="16" fill="#6B4F3A"/>
     <circle cx="20" cy="18" r="1.4" fill="#F4F1EA" opacity="0.6"/>
     <circle cx="304" cy="22" r="1.4" fill="#F4F1EA" opacity="0.6"/>`,
    "#355070",
  ),
  relatedSlugs: ["why-magnets-stick", "aurora-lights", "how-airplanes-stay-up"],
  vocabulary: [
    {
      id: "cumulonimbus",
      term: { en: "cumulonimbus", vi: "mây vũ tích" },
      explanation: {
        en: "The tall, towering thundercloud that makes lightning. Its top can spread out flat like an anvil.",
        vi: "Loại mây dông cao sừng sững sinh ra sấm sét. Đỉnh mây có thể bè ra phẳng như cái đe.",
      },
    },
    {
      id: "graupel",
      term: { en: "graupel", vi: "hạt băng xốp" },
      explanation: {
        en: "Soft, crumbly pellets of ice, a bit like tiny snowballs. Their collisions with ice crystals help charge a storm cloud.",
        vi: "Những viên băng mềm và xốp, giống quả cầu tuyết tí hon. Chúng va chạm với tinh thể băng và góp phần tích điện cho đám mây dông.",
      },
    },
    {
      id: "stepped-leader",
      term: { en: "stepped leader", vi: "tia tiên đạo bậc" },
      explanation: {
        en: "A faint, branching channel of charged air that zigzags down from a cloud in short jumps before a strike.",
        vi: "Một kênh không khí tích điện mờ, phân nhánh, đi xuống từ đám mây theo từng bước nhảy ngắn trước khi sét đánh.",
      },
    },
    {
      id: "return-stroke",
      term: { en: "return stroke", vi: "tia phóng ngược" },
      explanation: {
        en: "The huge surge of current that races up the channel once the leader touches down. It is the bright flash you see.",
        vi: "Dòng điện cực mạnh lao ngược lên theo kênh dẫn khi tia tiên đạo chạm đất. Đó chính là ánh chớp sáng lóa mà ta nhìn thấy.",
      },
    },
    {
      id: "thunder",
      term: { en: "thunder", vi: "sấm" },
      explanation: {
        en: "The sound of air that lightning heats so fast it bursts outward in a shock wave.",
        vi: "Âm thanh của không khí bị tia sét nung nóng nhanh đến mức nổ bung ra thành sóng xung kích.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Lightning never strikes the same place twice.",
      reality:
        "It often does. Tall, pointed, isolated things get hit again and again. The Empire State Building in New York is struck roughly 20 times in a typical year, and the same tree or hilltop can be hit in storm after storm.",
    },
    vi: {
      myth: "Sét không bao giờ đánh hai lần vào cùng một chỗ.",
      reality:
        "Sét đánh lại chỗ cũ là chuyện thường. Những vật cao, nhọn và đứng trơ trọi bị đánh trúng hết lần này đến lần khác. Tòa nhà Empire State ở New York trung bình bị sét đánh khoảng 20 lần mỗi năm, và cùng một cái cây hay đỉnh đồi có thể dính sét qua nhiều trận dông.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how hot is the air inside a lightning bolt?",
      choices: [
        "About as hot as boiling water",
        "Several times hotter than the surface of the Sun",
        "About as hot as a campfire",
      ],
      correctIndex: 1,
      explanation:
        "For a split second the channel reaches roughly 30,000 °C, several times hotter than the Sun's surface.",
    },
    vi: {
      question: "Đoán trước: không khí bên trong một tia sét nóng cỡ nào?",
      choices: [
        "Nóng ngang nước sôi",
        "Nóng gấp mấy lần bề mặt Mặt Trời",
        "Nóng ngang một đống lửa trại",
      ],
      correctIndex: 1,
      explanation:
        "Trong khoảnh khắc, kênh sét nóng tới khoảng 30.000 °C, gấp mấy lần bề mặt Mặt Trời.",
    },
  },
  coReadPrompts: {
    en: [
      "Next time there is a storm, can we count the seconds between the flash and the boom together?",
      "Where is the safest place in our home to wait out a thunderstorm?",
      "Why do you think we see the flash before we hear the thunder?",
    ],
    vi: [
      "Lần tới trời có dông, mình cùng đếm số giây từ lúc thấy chớp đến lúc nghe sấm nhé?",
      "Trong nhà mình, chỗ nào an toàn nhất để ngồi chờ cơn dông đi qua?",
      "Theo con, vì sao mình thấy tia chớp trước rồi mới nghe tiếng sấm?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does lightning form?",
        dek: "Lightning is a giant spark that jumps out of a storm cloud, and thunder is the boom it makes.",
        body: "Have you ever touched a door handle and felt a tiny zap? That little spark is static electricity. Lightning is the same kind of spark, only millions of times bigger, and it comes from a storm cloud.\n\nInside a tall storm cloud, strong winds push bits of ice up and down. Tiny ice crystals and soft, mushy hail bump into each other again and again. Each bump moves a little bit of electric charge. The light crystals get carried up high, and the heavier hail stays lower down. Soon the top and the middle of the cloud hold opposite charges. When too much charge builds up, a giant spark jumps across. Flash! That is lightning.\n\nLightning makes the air around it hotter than the surface of the Sun. The hot air bursts outward so fast that it makes a huge boom. That is thunder. When you hear thunder, go inside with a grown-up and stay there until the storm has passed.",
        keyTakeaways: [
          "Lightning is a giant spark of electricity from a storm cloud.",
          "Bits of ice bumping together inside the cloud build up the charge.",
          "Thunder is the boom of air heated by lightning, so go indoors when you hear it.",
        ],
        didYouKnow:
          "Most lightning never touches the ground. It jumps from one part of a cloud to another, or from one cloud to the next.",
        quiz: {
          question: "What is thunder?",
          choices: [
            "The sound of air bursting outward after lightning heats it",
            "Clouds bumping into each other",
            "Rain hitting the roof very hard",
          ],
          correctIndex: 0,
          explanation:
            "Lightning heats the air so fast that it bursts outward with a boom. That boom is thunder.",
        },
        previewQuestion: "Guess: is lightning hotter or colder than the surface of the Sun?",
        tryAtHome: {
          title: "Make a tiny storm spark",
          materials: ["A balloon", "Dry hair or a wool sweater", "Small bits of tissue paper"],
          steps: [
            "Blow up the balloon and tie it, with a grown-up's help if you need it.",
            "Rub the balloon fast on dry hair or a wool sweater for about ten seconds.",
            "Hold the balloon just above the paper bits. Watch them jump up and cling! Rubbing moved charge around, a bit like ice bumping inside a storm cloud.",
          ],
        },
      },
      explorer: {
        title: "Ice, wind, and a giant spark",
        dek: "Collisions between bits of ice split electric charge inside a thundercloud until the air can no longer hold it back.",
        body: "Lightning is born in a cumulonimbus, the towering thundercloud that can reach 10 kilometres or more into the sky. Warm, damp air rushes upward inside it in strong updrafts. High up, the water freezes into tiny ice crystals and into graupel, soft pellets of ice that look like mini hailstones.\n\nAs the updrafts toss them around, crystals and graupel collide millions of times. Each collision moves a tiny bit of charge. In the main charging zone, graupel usually ends up negative and the light crystals end up positive. Updrafts carry the crystals toward the top of the cloud, while the heavier graupel hangs lower. Scientists are still working out exactly why charge moves this way, and temperature seems to decide which particle gets which charge.\n\nAir normally blocks electricity, but when enough charge piles up, it gives way. A faint channel called a stepped leader zigzags down from the cloud in short jumps. As it nears the ground, a spark called an upward streamer rises from a tree or building to meet it. When they connect, a huge current surges up the channel. That bright return stroke is the flash you see.\n\nThe channel heats to around 30,000 °C in a split second. The air expands so violently that it makes a shock wave, which spreads out as the rumble of thunder. Light reaches you almost instantly, but sound takes about 3 seconds to travel 1 kilometre, so the gap between flash and boom tells you how far away the strike was.",
        keyTakeaways: [
          "Collisions between graupel and ice crystals separate charge inside a thundercloud.",
          "A stepped leader comes down, an upward streamer rises to meet it, and the return stroke makes the flash.",
          "Thunder is a shock wave from superheated air, and every 3 seconds of delay means about 1 kilometre.",
        ],
        didYouKnow:
          "Lightning often flickers because one flash can hold several strokes, one after another, down the same channel in less than a second.",
        quiz: {
          question: "Which particles usually carry positive charge toward the top of a thundercloud?",
          choices: ["Raindrops", "Graupel pellets", "Small ice crystals"],
          correctIndex: 2,
          explanation:
            "Light ice crystals tend to pick up positive charge in collisions, and updrafts lift them high. Graupel tends to go negative and stays lower.",
        },
        previewQuestion: "Why do you see lightning before you hear the thunder?",
        tryAtHome: {
          title: "Flash-to-bang storm counter",
          materials: [
            "A grown-up",
            "A window to watch from indoors",
            "A clock or timer",
            "Paper and a pencil",
          ],
          steps: [
            "During a thunderstorm, stay indoors with a grown-up and watch the sky from a few steps back from the window.",
            "When you see a flash, count the seconds until you hear the thunder.",
            "Divide the seconds by 3 to estimate how many kilometres away the strike was, and write it down.",
            "Repeat for several flashes. Are the numbers shrinking, so the storm is coming closer, or growing as it moves away?",
          ],
        },
      },
      adult: {
        title: "Lightning safety and the science of a strike",
        dek: "Earth sees roughly 40 to 50 flashes every second, and knowing how they form explains the safety rules.",
        body: "A thunderstorm is a charge-separating machine. Inside a cumulonimbus, updrafts lift moisture far above the freezing level, where ice crystals, supercooled droplets, and graupel, a soft hail, mix together. When graupel and crystals collide, charge passes between them. In the main charging region, graupel typically becomes negative and the crystals positive. Updrafts loft the light crystals toward the top of the cloud, leaving a broad negative region in its middle and positive charge above. The exact microphysics is still studied, and laboratory work shows that the sign of the transfer can flip depending on temperature and how much liquid water is present.\n\nMost flashes never reach the ground. Roughly three in four stay inside a cloud or jump between clouds, though the ratio varies from region to region. In a typical cloud-to-ground strike, a negatively charged stepped leader works its way down in jumps of tens of metres. As it nears the ground, positive streamers rise from tall, pointed objects. Once one connects, a return stroke carrying a current of typically tens of thousands of amperes surges up the channel and heats it to roughly 30,000 °C, several times hotter than the Sun's surface. The air expands explosively, and that shock wave decays into thunder.\n\nSound covers about a kilometre every 3 seconds, or a mile every 5, so counting from flash to bang gives the distance. But lightning can strike more than 10 kilometres from the heart of a storm, so if you can hear thunder at all, you are close enough to be hit. That is the logic behind the saying, \"When thunder roars, go indoors.\" No place outdoors is truly safe. A building with wiring and plumbing, or a hard-topped metal car with the windows shut, offers real protection. Common guidance is to wait 30 minutes after the last thunder before going back outside.\n\nIn Vietnam, the rainy season brings frequent thunderstorms, often building through the afternoon. People working in open rice fields, fishing on open water, or sheltering under a lone tree are the most exposed. Open ground, hilltops, water, and isolated trees are the places to leave first when the sky darkens.",
        keyTakeaways: [
          "Graupel and ice crystals colliding in updrafts separate charge, though the details are still studied.",
          "Most flashes stay in the clouds, and a ground strike heats its channel to roughly 30,000 °C.",
          "If you can hear thunder, go indoors, and wait about 30 minutes after the last rumble.",
        ],
        didYouKnow:
          "A car protects you because current flows around its metal shell, not because of its rubber tyres. Soft-top and open vehicles offer little protection.",
        quiz: {
          question: "You count 9 seconds between a flash and its thunder. Roughly how far away was the strike?",
          choices: ["About 9 kilometres", "About 3 kilometres", "About 30 kilometres"],
          correctIndex: 1,
          explanation:
            "Sound travels about 1 kilometre every 3 seconds, so 9 seconds means roughly 3 kilometres. That is close enough to be dangerous.",
        },
        previewQuestion: "If you can hear thunder, are you close enough to be struck?",
      },
      deep_dive: {
        title: "Charging, leaders, and the lightning initiation puzzle",
        dek: "The sequence of a flash is well measured, but how clouds charge and how a spark starts in fields that seem too weak are still open questions.",
        body: "The leading explanation for thunderstorm electrification is the non-inductive graupel-ice mechanism. When a rimed graupel pellet and a small ice crystal collide in the presence of supercooled water, they bounce apart having exchanged a tiny charge, on the order of femtocoulombs. Laboratory experiments since the 1970s show that the sign depends on temperature and on the cloud's liquid water content. Under many conditions graupel charges negatively below a reversal temperature, often placed somewhere around −10 to −20 °C, and positively above it. Combined with updrafts that loft crystals and let graupel sink, this yields the textbook tripole: a main negative region at mid levels, positive charge above, and a smaller positive pocket near the base. Real storms often show more complicated, stacked layers. Why charge moves at the molecular scale, whether through differences in how fast each surface grows, a thin liquid-like surface layer, or something else, is still argued.\n\nA negative cloud-to-ground flash begins with a stepped leader, a dim, branching channel that advances in steps of tens of metres, pausing for tens of microseconds between them. High-speed cameras and radio mapping show that each step involves a short-lived segment that forms ahead of the tip and then links back. Near the ground, the intensified field at tall objects launches upward connecting leaders. Attachment completes the circuit, and a return stroke travels up the ionised path at roughly a third to half the speed of light, with peak currents commonly in the tens of kiloamperes. Spectroscopy puts the channel temperature near 30,000 K. Pressure in the channel, only a few centimetres wide, briefly jumps to many times atmospheric, and the shock relaxes into the sound wave we hear as thunder. Dart leaders often retrace the channel for further strokes, typically three or four per flash, which is why lightning flickers.\n\nThe largest open problem is initiation. Balloon and aircraft measurements inside storms rarely find electric fields above a few hundred kilovolts per metre, several times weaker than dry air needs to break down at those altitudes. Proposed explanations include field enhancement at the tips of ice particles and drops, collective effects among many particles, and runaway electron avalanches seeded by cosmic rays. Radio observations have shown some flashes beginning with extremely fast bursts of breakdown, which favour streamer processes among clusters of ice particles, but no single mechanism has been confirmed.\n\nStorms also produce terrestrial gamma-ray flashes, bursts of high-energy radiation lasting fractions of a millisecond that satellites detect from orbit, showing that thunderclouds can act as natural particle accelerators. Satellite optical sensors put the global rate at roughly 40 to 50 flashes per second, concentrated over land and the tropics. How that rate will change as the climate warms is unsettled, and published projections do not all agree on the size or even the direction of the change in every region.",
        keyTakeaways: [
          "Graupel-ice collisions with supercooled water separate charge, and the sign depends on temperature and liquid water.",
          "A stepped leader, upward connecting leader, and return stroke make a ground flash, heating the channel near 30,000 K.",
          "Measured storm fields look too weak to start a spark, so lightning initiation remains unresolved.",
        ],
        didYouKnow:
          "Some thunderstorms emit gamma rays energetic enough to be detected by satellites hundreds of kilometres above them.",
        quiz: {
          question: "Why is lightning initiation still a puzzle?",
          choices: [
            "Clouds contain no ice above the freezing level",
            "Return strokes travel faster than light",
            "Measured fields in storms are weaker than air normally needs to break down",
          ],
          correctIndex: 2,
          explanation:
            "Balloon and aircraft data rarely show fields strong enough to break down air, so something must help a spark get started.",
        },
        previewQuestion: "If storm clouds seem too weak to make a spark, how does lightning start at all?",
        openQuestions: [
          "What starts a lightning flash when measured electric fields in storms look too weak to break down air?",
          "What molecular process decides whether graupel gains or loses charge when it collides with an ice crystal?",
          "How will global lightning rates change as the climate warms, and why do projections disagree?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tia sét hình thành như thế nào?",
        dek: "Tia sét là một tia lửa điện khổng lồ bắn ra từ đám mây dông, còn tiếng sấm là tiếng nổ của nó.",
        body: "Con đã bao giờ chạm vào tay nắm cửa và thấy tê một cái chưa? Tia lửa bé xíu ấy là tĩnh điện. Tia sét cũng là một tia lửa điện như vậy, chỉ có điều to hơn hàng triệu lần và phóng ra từ đám mây dông.\n\nTrong đám mây dông cao sừng sững, gió mạnh đẩy những mẩu băng bay lên bay xuống. Các tinh thể băng tí hon và những viên băng xốp mềm mềm va vào nhau liên tục. Mỗi lần va chạm lại chuyển đi một chút điện. Tinh thể băng nhẹ bị gió đưa lên tít trên cao, còn những viên băng nặng hơn ở lại phía dưới. Thế là phần đỉnh và phần giữa đám mây mang hai loại điện trái ngược nhau. Khi điện dồn lại quá nhiều, một tia lửa khổng lồ phóng vụt qua. Lóe! Đó chính là tia sét.\n\nTia sét làm không khí xung quanh nóng hơn cả bề mặt Mặt Trời. Không khí nóng bung ra nhanh đến mức tạo thành tiếng nổ thật to. Đó là tiếng sấm. Khi nghe sấm, con hãy cùng người lớn vào nhà và ở trong đó cho đến khi cơn dông đi qua nhé.",
        keyTakeaways: [
          "Tia sét là một tia lửa điện khổng lồ phóng ra từ đám mây dông.",
          "Những mẩu băng va vào nhau trong đám mây làm điện tích dồn lại.",
          "Sấm là tiếng nổ của không khí bị sét nung nóng, nên nghe sấm là phải vào nhà.",
        ],
        didYouKnow:
          "Phần lớn tia sét không bao giờ chạm đất. Chúng chỉ phóng từ chỗ này sang chỗ khác trong một đám mây, hoặc từ đám mây này sang đám mây kia.",
        quiz: {
          question: "Tiếng sấm là gì?",
          choices: [
            "Tiếng không khí nổ bung ra sau khi bị tia sét nung nóng",
            "Tiếng các đám mây đụng vào nhau",
            "Tiếng mưa đập thật mạnh lên mái nhà",
          ],
          correctIndex: 0,
          explanation:
            "Tia sét nung nóng không khí nhanh đến mức không khí bung ra thành một tiếng nổ. Tiếng nổ ấy là tiếng sấm.",
        },
        previewQuestion: "Đoán xem: tia sét nóng hơn hay lạnh hơn bề mặt Mặt Trời?",
        tryAtHome: {
          title: "Tạo tia điện mini như trong mây dông",
          materials: ["Một quả bóng bay", "Mái tóc khô hoặc một chiếc áo len", "Vài mẩu giấy ăn xé nhỏ"],
          steps: [
            "Thổi căng quả bóng bay rồi buộc lại, nhờ người lớn giúp nếu cần.",
            "Cọ thật nhanh quả bóng lên mái tóc khô hoặc áo len trong khoảng mười giây.",
            "Đưa quả bóng lại gần phía trên mấy mẩu giấy. Xem kìa, giấy nhảy lên bám vào bóng! Việc cọ xát đã dịch chuyển điện tích, hơi giống những mẩu băng va vào nhau trong mây dông.",
          ],
        },
      },
      explorer: {
        title: "Băng, gió và một tia lửa khổng lồ",
        dek: "Những mẩu băng va chạm nhau chia tách điện tích trong đám mây dông, cho đến khi không khí không còn ngăn nổi nữa.",
        body: "Tia sét ra đời trong mây vũ tích, loại mây dông cao ngất có thể vươn lên 10 kilômét hoặc hơn. Bên trong, không khí nóng ẩm bị hút lên rất mạnh thành những luồng khí bốc lên. Lên đến trên cao, hơi nước đông lại thành các tinh thể băng tí hon và thành hạt băng xốp, những viên băng mềm trông như mưa đá loại nhỏ.\n\nBị luồng khí bốc lên quăng quật, tinh thể băng và hạt băng xốp va vào nhau hàng triệu lần. Mỗi lần va chạm lại chuyển đi một chút điện tích. Ở vùng tích điện chính, hạt băng xốp thường nhận điện âm, còn tinh thể băng nhẹ nhận điện dương. Luồng khí bốc lên đưa tinh thể băng về phía đỉnh mây, còn hạt băng xốp nặng hơn lơ lửng ở thấp hơn. Các nhà khoa học vẫn đang tìm hiểu chính xác vì sao điện tích lại dịch chuyển như vậy, và có vẻ nhiệt độ quyết định hạt nào nhận loại điện nào.\n\nBình thường không khí cản dòng điện rất tốt, nhưng khi điện tích dồn lại đủ nhiều, không khí đành chịu thua. Một kênh dẫn mờ gọi là tia tiên đạo bậc đi xuống từ đám mây theo đường dích dắc, từng bước nhảy ngắn. Khi nó tới gần mặt đất, một tia đón ngược từ ngọn cây hay nóc nhà vươn lên gặp nó. Lúc hai bên nối vào nhau, một dòng điện cực mạnh tràn ngược lên kênh dẫn. Tia phóng ngược sáng lóa ấy chính là ánh chớp ta nhìn thấy.\n\nChỉ trong tích tắc, kênh sét nóng tới khoảng 30.000 °C. Không khí giãn nở dữ dội đến mức tạo thành sóng xung kích, rồi lan ra thành tiếng sấm ì ầm. Ánh sáng tới mắt ta gần như ngay lập tức, nhưng âm thanh phải mất khoảng 3 giây mới đi được 1 kilômét, nên khoảng cách giữa chớp và sấm cho biết tia sét ở xa bao nhiêu.",
        keyTakeaways: [
          "Hạt băng xốp và tinh thể băng va chạm nhau làm điện tích tách ra trong đám mây dông.",
          "Tia tiên đạo bậc đi xuống, tia đón đi lên gặp nó, rồi tia phóng ngược tạo nên ánh chớp.",
          "Sấm là sóng xung kích từ không khí bị nung cực nóng, và cứ 3 giây chậm trễ là khoảng 1 kilômét.",
        ],
        didYouKnow:
          "Tia chớp hay nhấp nháy vì một lần sét có thể gồm vài cú phóng điện nối tiếp nhau trên cùng một kênh dẫn, tất cả chưa đầy một giây.",
        quiz: {
          question: "Loại hạt nào thường mang điện dương lên phía đỉnh đám mây dông?",
          choices: ["Giọt mưa", "Hạt băng xốp", "Tinh thể băng nhỏ"],
          correctIndex: 2,
          explanation:
            "Tinh thể băng nhẹ thường nhận điện dương khi va chạm và được luồng khí đưa lên cao. Hạt băng xốp thường mang điện âm và ở thấp hơn.",
        },
        previewQuestion: "Vì sao mình thấy tia chớp trước rồi mới nghe tiếng sấm?",
        tryAtHome: {
          title: "Đếm giây từ chớp đến sấm",
          materials: [
            "Một người lớn ở cùng",
            "Một ô cửa sổ để quan sát từ trong nhà",
            "Đồng hồ hoặc máy bấm giờ",
            "Giấy và bút chì",
          ],
          steps: [
            "Khi trời đang dông, hãy ở trong nhà cùng người lớn và ngắm bầu trời, đứng lùi xa cửa sổ vài bước.",
            "Thấy tia chớp thì bắt đầu đếm số giây cho đến khi nghe tiếng sấm.",
            "Chia số giây cho 3 để ước tính tia sét cách mình bao nhiêu kilômét, rồi ghi lại.",
            "Làm lại với vài tia chớp nữa. Các con số nhỏ dần, tức là cơn dông đang tới gần, hay lớn dần vì nó đang đi xa?",
          ],
        },
      },
      adult: {
        title: "Sét hình thành ra sao và cách giữ an toàn",
        dek: "Mỗi giây Trái Đất có chừng 40 đến 50 tia chớp, và hiểu cách chúng hình thành giúp ta hiểu vì sao cần những quy tắc an toàn.",
        body: "Một cơn dông là một cỗ máy tách điện tích. Trong mây vũ tích, các luồng khí bốc lên đưa hơi ẩm lên rất cao, vượt qua mực đóng băng, nơi tinh thể băng, giọt nước siêu lạnh và hạt băng xốp trộn lẫn vào nhau. Khi hạt băng xốp va vào tinh thể băng, điện tích chuyển từ hạt này sang hạt kia. Ở vùng tích điện chính, hạt băng xốp thường nhiễm điện âm, còn tinh thể băng nhiễm điện dương. Luồng khí đẩy tinh thể băng nhẹ lên phía đỉnh mây, để lại một vùng điện âm rộng ở giữa và điện dương ở phía trên. Cơ chế vi mô chính xác vẫn đang được nghiên cứu, và các thí nghiệm cho thấy chiều chuyển điện tích có thể đảo ngược tùy theo nhiệt độ và lượng nước lỏng trong mây.\n\nPhần lớn tia chớp không chạm đất. Khoảng ba phần tư chỉ phóng trong lòng một đám mây hoặc giữa các đám mây, dù tỷ lệ này khác nhau theo từng vùng. Ở một cú sét đánh xuống đất điển hình, tia tiên đạo bậc mang điện âm nhích dần xuống theo những bước nhảy dài vài chục mét. Khi nó tới gần mặt đất, các tia đón mang điện dương vươn lên từ những vật cao và nhọn. Khi một tia đón nối được với tia tiên đạo, tia phóng ngược mang dòng điện thường tới hàng chục nghìn ampe lao lên kênh dẫn, nung nó tới khoảng 30.000 °C, nóng gấp mấy lần bề mặt Mặt Trời. Không khí giãn nở như một vụ nổ, và sóng xung kích ấy nhỏ dần thành tiếng sấm.\n\nÂm thanh đi được khoảng một kilômét sau mỗi 3 giây, nên đếm từ lúc thấy chớp đến lúc nghe sấm là ước được khoảng cách. Nhưng sét có thể đánh xa tâm cơn dông hơn 10 kilômét, nên hễ còn nghe được sấm là bạn vẫn đang ở trong tầm sét. Đó là lý do của lời khuyên: nghe sấm là vào nhà. Ở ngoài trời không có chỗ nào thật sự an toàn. Một ngôi nhà có hệ thống điện và đường ống nước, hoặc một chiếc ô tô mui kim loại đóng kín cửa kính, mới thực sự che chắn được. Lời khuyên phổ biến là chờ 30 phút sau tiếng sấm cuối cùng rồi hãy ra ngoài.\n\nỞ Việt Nam, mùa mưa mang theo nhiều cơn dông, thường kéo đến vào buổi chiều. Người làm đồng giữa cánh ruộng trống, người đánh cá trên mặt nước, hay ai trú mưa dưới một cái cây đứng một mình là những người dễ gặp nguy hiểm nhất. Khi trời bắt đầu tối sầm, bãi trống, đỉnh đồi, sông hồ và những cây đứng đơn độc là những chỗ cần rời đi trước tiên.",
        keyTakeaways: [
          "Hạt băng xốp và tinh thể băng va chạm trong luồng khí bốc lên làm tách điện tích, dù chi tiết vẫn đang được nghiên cứu.",
          "Phần lớn tia chớp ở trong mây, còn một cú sét đánh xuống đất nung kênh dẫn tới khoảng 30.000 °C.",
          "Nghe được sấm là phải vào nhà, và chờ khoảng 30 phút sau tiếng sấm cuối cùng.",
        ],
        didYouKnow:
          "Ô tô bảo vệ được bạn là nhờ dòng điện chạy vòng qua lớp vỏ kim loại, chứ không phải nhờ lốp cao su. Xe mui mềm hay xe không mui gần như không che chắn được gì.",
        quiz: {
          question: "Bạn đếm được 9 giây từ lúc thấy chớp đến lúc nghe sấm. Tia sét cách bạn khoảng bao xa?",
          choices: ["Khoảng 9 kilômét", "Khoảng 3 kilômét", "Khoảng 30 kilômét"],
          correctIndex: 1,
          explanation:
            "Âm thanh đi khoảng 1 kilômét mỗi 3 giây, nên 9 giây tương ứng chừng 3 kilômét. Khoảng cách đó đủ gần để nguy hiểm.",
        },
        previewQuestion: "Nếu còn nghe thấy sấm, liệu bạn có đang ở trong tầm sét đánh?",
      },
      deep_dive: {
        title: "Tích điện, tia tiên đạo và bí ẩn khởi phát của tia sét",
        dek: "Diễn biến của một tia sét đã được đo đạc kỹ, nhưng mây tích điện ra sao và tia lửa khởi phát thế nào trong một điện trường tưởng như quá yếu thì vẫn còn bỏ ngỏ.",
        body: "Cách giải thích được ủng hộ nhiều nhất cho sự tích điện của mây dông là cơ chế không cảm ứng giữa hạt băng xốp và tinh thể băng. Khi một hạt băng xốp phủ lớp băng đọng va vào một tinh thể băng nhỏ, trong môi trường có nước siêu lạnh, hai hạt bật ra sau khi đã trao đổi một lượng điện tích rất nhỏ, cỡ femtoculông. Các thí nghiệm trong phòng từ thập niên 1970 cho thấy dấu của điện tích phụ thuộc vào nhiệt độ và hàm lượng nước lỏng trong mây. Trong nhiều điều kiện, hạt băng xốp nhiễm điện âm khi nhiệt độ thấp hơn một nhiệt độ đảo chiều, thường được đặt quanh khoảng −10 đến −20 °C, và nhiễm điện dương khi ấm hơn mức đó. Kết hợp với luồng khí bốc lên nâng tinh thể băng và để hạt băng xốp chìm xuống, ta có cấu trúc ba cực trong sách giáo khoa: một vùng điện âm chính ở tầng giữa, điện dương ở phía trên và một túi điện dương nhỏ gần chân mây. Các cơn dông thực tế thường có nhiều lớp điện tích chồng lên nhau phức tạp hơn. Còn vì sao điện tích dịch chuyển ở cấp độ phân tử, do tốc độ lớn lên khác nhau của bề mặt mỗi hạt, do một lớp mỏng gần như lỏng trên bề mặt băng, hay do điều gì khác, thì vẫn đang tranh luận.\n\nMột tia sét âm đánh từ mây xuống đất bắt đầu bằng tia tiên đạo bậc, một kênh dẫn mờ, phân nhánh, tiến xuống theo từng bước dài vài chục mét và dừng vài chục micrô giây giữa các bước. Camera tốc độ cao và các hệ thống định vị vô tuyến cho thấy mỗi bước gắn với một đoạn kênh ngắn ngủi hình thành phía trước đầu tia rồi nối ngược trở lại. Gần mặt đất, điện trường được tăng cường ở các vật cao làm bật lên những tia tiên đạo đón ngược. Khi hai bên gặp nhau, mạch điện khép kín, và tia phóng ngược lao lên theo đường đã bị ion hóa với tốc độ khoảng một phần ba đến một nửa tốc độ ánh sáng, cường độ dòng đỉnh thường cỡ hàng chục kiloampe. Đo quang phổ cho thấy nhiệt độ kênh gần 30.000 K. Áp suất trong kênh, chỉ rộng vài centimét, trong chốc lát tăng lên gấp nhiều lần áp suất khí quyển, rồi sóng xung kích dịu dần thành sóng âm mà ta nghe là tiếng sấm. Các tia tiên đạo dạng mũi tên thường đi lại theo kênh cũ để tạo những cú phóng tiếp theo, thường ba đến bốn cú cho mỗi tia sét, nên ánh chớp mới nhấp nháy.\n\nBài toán lớn nhất còn bỏ ngỏ là sự khởi phát. Các phép đo bằng khí cầu và máy bay trong lòng cơn dông hiếm khi ghi được điện trường vượt quá vài trăm kilôvôn trên mét, yếu hơn vài lần so với mức không khí khô cần để bị đánh thủng ở độ cao đó. Các giả thuyết đưa ra gồm điện trường được khuếch đại ở đầu nhọn của hạt băng và giọt nước, hiệu ứng tập thể của rất nhiều hạt, và thác electron chạy trốn được tia vũ trụ châm ngòi. Các quan sát vô tuyến đã ghi nhận một số tia sét khởi đầu bằng những đợt đánh thủng cực nhanh, nghiêng về các quá trình phóng điện giữa những cụm hạt băng, nhưng chưa có cơ chế nào được khẳng định.\n\nCơn dông còn tạo ra các chớp tia gamma trên mặt đất, những đợt bức xạ năng lượng cao kéo dài chưa đến một phần nghìn giây mà vệ tinh phát hiện được từ quỹ đạo, cho thấy mây dông có thể hoạt động như máy gia tốc hạt tự nhiên. Các cảm biến quang học trên vệ tinh ước tính toàn cầu có khoảng 40 đến 50 tia chớp mỗi giây, tập trung trên đất liền và vùng nhiệt đới. Tần suất này sẽ thay đổi thế nào khi khí hậu nóng lên vẫn chưa ngã ngũ, và các dự báo đã công bố chưa thống nhất về mức độ, thậm chí cả chiều hướng thay đổi ở một số vùng.",
        keyTakeaways: [
          "Va chạm giữa hạt băng xốp và tinh thể băng khi có nước siêu lạnh làm tách điện tích, và dấu điện phụ thuộc vào nhiệt độ cùng lượng nước lỏng.",
          "Tia tiên đạo bậc, tia tiên đạo đón ngược và tia phóng ngược tạo nên một cú sét đánh xuống đất, nung kênh dẫn tới gần 30.000 K.",
          "Điện trường đo được trong cơn dông có vẻ quá yếu để khởi phát tia lửa, nên cách sét bắt đầu vẫn chưa có lời giải.",
        ],
        didYouKnow:
          "Một số cơn dông phát ra tia gamma mạnh đến mức vệ tinh bay cao hàng trăm kilômét phía trên vẫn ghi nhận được.",
        quiz: {
          question: "Vì sao sự khởi phát của tia sét vẫn là một câu đố?",
          choices: [
            "Mây không hề chứa băng ở trên mực đóng băng",
            "Tia phóng ngược đi nhanh hơn ánh sáng",
            "Điện trường đo được trong cơn dông yếu hơn mức không khí thường cần để bị đánh thủng",
          ],
          correctIndex: 2,
          explanation:
            "Số liệu từ khí cầu và máy bay hiếm khi cho thấy điện trường đủ mạnh để đánh thủng không khí, nên phải có điều gì đó giúp tia lửa khởi phát.",
        },
        previewQuestion: "Nếu điện trường trong mây dông có vẻ quá yếu để tạo tia lửa, thì tia sét bắt đầu bằng cách nào?",
        openQuestions: [
          "Điều gì khởi phát một tia sét khi điện trường đo được trong cơn dông có vẻ quá yếu để đánh thủng không khí?",
          "Quá trình phân tử nào quyết định hạt băng xốp nhận thêm hay mất đi điện tích khi va vào tinh thể băng?",
          "Tần suất sét trên toàn cầu sẽ thay đổi ra sao khi khí hậu nóng lên, và vì sao các dự báo lại vênh nhau?",
        ],
      },
    },
  },
});
