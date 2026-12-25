import { defineTopic, svg } from "../../define.ts";

export const howLightningForms = defineTopic({
  slug: "how-lightning-forms",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect x="0" y="0" width="320" height="70" fill="#22304F"/>
     <path d="M20 40 Q30 14 70 20 Q90 2 130 12 Q170 -2 210 12 Q254 4 276 24 Q312 28 300 50 Q290 60 262 56 Q270 78 250 92 Q256 108 226 110 Q190 118 160 111 Q120 120 96 110 Q66 110 72 92 Q52 78 64 56 Q24 60 20 40 Z" fill="#5C677D"/>
     <path d="M72 92 Q90 82 118 90 Q150 80 184 90 Q220 80 250 92 Q256 108 226 110 Q190 118 160 111 Q120 120 96 110 Q66 110 72 92 Z" fill="#3E4760"/>
     <path d="M40 34 Q60 22 92 28 Q130 14 170 24 Q214 14 270 32" stroke="#8D99AE" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.6"/>
     <g stroke="#E8F7FF" stroke-width="1.3" stroke-linecap="round"><path d="M74 44 h8 M76 40.6 l4 6.8 M80 40.6 l-4 6.8"/><path d="M112 34 h8 M114 30.6 l4 6.8 M118 30.6 l-4 6.8"/><path d="M152 42 h8 M154 38.6 l4 6.8 M158 38.6 l-4 6.8"/><path d="M194 34 h8 M196 30.6 l4 6.8 M200 30.6 l-4 6.8"/><path d="M234 44 h8 M236 40.6 l4 6.8 M240 40.6 l-4 6.8"/></g>
     <g stroke="#F6C453" stroke-width="2" stroke-linecap="round"><path d="M92 40 h7 M95.5 36.5 v7"/><path d="M132 40 h7 M135.5 36.5 v7"/><path d="M174 38 h7 M177.500 34.500 v7"/><path d="M214 42 h7 M217.500 38.500 v7"/></g>
     <g fill="#DCE6EE"><circle cx="100" cy="94" r="5"/><circle cx="128" cy="100" r="6"/><circle cx="160" cy="95" r="5"/><circle cx="192" cy="101" r="6"/><circle cx="222" cy="95" r="5"/></g>
     <g stroke="#277DA1" stroke-width="1.8" stroke-linecap="round"><path d="M97.500 94 h5 M125 100 h6 M157.500 95 h5 M189 101 h6 M219.500 95 h5"/></g>
     <g stroke="#9AD1D4" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M112 84 V58 M107 64 L112 57 L117 64"/><path d="M206 84 V58 M201 64 L206 57 L211 64"/></g>
     <g fill="#E8F7FF"><circle cx="150" cy="68" r="2"/><circle cx="168" cy="72" r="2"/><circle cx="158" cy="60" r="1.6"/></g>
     <circle cx="162" cy="78" r="5" fill="#DCE6EE"/><path d="M156 70 l-4 -3 M168 71 l4 -4 M162 69 v-5" stroke="#F6C453" stroke-width="1.6" stroke-linecap="round"/>
     <path d="M176 110 L164 130 L174 132 L156 152 L166 154 L150 176 L178 149 L168 147 L186 128 L176 126 L188 110 Z" fill="#FFF3D6"/>
     <path d="M164 130 L148 138 L140 150 M168 147 L182 158 L180 166 M156 152 L142 160" stroke="#FFF3D6" stroke-width="1.6" fill="none" stroke-linecap="round"/>
     <path d="M0 170 Q70 158 150 170 Q230 182 320 164 L320 200 L0 200 Z" fill="#35524A"/>
     <path d="M0 184 Q90 174 180 186 Q250 192 320 180 L320 200 L0 200 Z" fill="#2A423B"/>
     <g stroke="#A3C9A8" stroke-width="1.400" stroke-linecap="round" opacity="0.7"><path d="M112 184 v-6 M118 186 v-7 M124 185 v-6 M196 188 v-6 M202 190 v-7 M208 189 v-6"/></g>
     <rect x="246" y="142" width="48" height="32" fill="#E9C46A"/><polygon points="238,144 270,122 302,144" fill="#B5523B"/>
     <rect x="253" y="150" width="13" height="11" fill="#FFF3D6"/><rect x="274" y="152" width="12" height="22" fill="#7A4B3A"/><path d="M259.500 150 v11 M253 155.500 h13" stroke="#B5523B" stroke-width="1"/>
     <rect x="38" y="146" width="5" height="24" fill="#6B4F3A"/><circle cx="40" cy="138" r="14" fill="#4C7A5D"/><circle cx="50" cy="144" r="9" fill="#588B6A"/><circle cx="31" cy="145" r="8" fill="#588B6A"/>
     <g stroke="#8FB8DE" stroke-width="1.200" stroke-linecap="round" opacity="0.7"><path d="M84 120 l-4 12 M104 124 l-4 12 M124 122 l-4 12 M206 120 l-4 12 M226 122 l-4 12 M92 142 l-4 12 M114 146 l-4 12 M214 144 l-4 12"/></g>`,
    "#2F4468",
  ),
  relatedSlugs: ["how-typhoons-form", "why-we-get-goosebumps", "how-batteries-work"],
  vocabulary: [
    {
      id: "electric-charge",
      term: { en: "electric charge", vi: "điện tích" },
      explanation: {
        en: "A property of tiny particles that comes in two kinds, positive and negative. Opposite kinds attract.",
        vi: "Tính chất của những hạt rất nhỏ, gồm hai loại dương và âm. Khác loại thì hút nhau.",
      },
    },
    {
      id: "graupel",
      term: { en: "graupel", vi: "hạt mưa đá mềm" },
      explanation: {
        en: "Soft, crumbly ice pellets that grow when very cold droplets freeze onto them inside a cloud.",
        vi: "Những viên băng xốp, lớn dần khi các giọt nước rất lạnh trong mây đông lại trên bề mặt chúng.",
      },
    },
    {
      id: "updraft",
      term: { en: "updraft", vi: "dòng khí đi lên" },
      explanation: {
        en: "Air that rises quickly inside a storm cloud and carries drops and ice with it.",
        vi: "Luồng không khí bốc nhanh lên cao trong mây dông, mang theo giọt nước và hạt băng.",
      },
    },
    {
      id: "insulator",
      term: { en: "insulator", vi: "chất cách điện" },
      explanation: {
        en: "A material that does not let electricity pass easily, such as rubber or ordinary air.",
        vi: "Vật liệu khó cho dòng điện đi qua, như cao su hay không khí bình thường.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Lightning comes from two clouds crashing into each other.",
      reality:
        "Clouds are only drops, ice and air, so they cannot crash. Lightning starts when bits of ice inside one cloud bump together and separate electric charge.",
    },
    vi: {
      myth: "Sét sinh ra do hai đám mây đâm vào nhau.",
      reality:
        "Mây chỉ là giọt nước, hạt băng và không khí nên không thể đâm nhau. Sét bắt đầu khi các hạt băng trong một đám mây va vào nhau và làm điện tích tách ra.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: you see a flash and hear the thunder 6 seconds later. How far away was the lightning?",
      choices: ["About 6 km", "About 2 km", "About 60 km"],
      correctIndex: 1,
      explanation: "Sound needs about 3 seconds for each kilometer, so 6 seconds means about 2 km. That is close: be indoors.",
    },
    vi: {
      question: "Đoán trước: bạn thấy chớp, 6 giây sau mới nghe tiếng sấm. Tia sét cách bao xa?",
      choices: ["Khoảng 6 km", "Khoảng 2 km", "Khoảng 60 km"],
      correctIndex: 1,
      explanation: "Âm thanh đi mỗi kilômét mất khoảng 3 giây, nên 6 giây là khoảng 2 km. Như vậy là gần, cần ở trong nhà.",
    },
  },
  coReadPrompts: {
    en: [
      "Where is our safest place when we hear thunder at home, at school or on the road?",
      "Have you ever felt a tiny shock from a door handle? How is it like lightning?",
      "How do you feel when it thunders? What helps you feel calm?",
    ],
    vi: [
      "Khi nghe sấm lúc ở nhà, ở trường hay trên đường, chỗ nào an toàn nhất cho mình?",
      "Con đã bao giờ bị tê nhẹ khi chạm vào tay nắm cửa chưa? Nó giống sét ở điểm nào?",
      "Khi trời có sấm, con thấy thế nào? Điều gì giúp con bình tĩnh?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What is lightning?",
        dek: "Bits of ice bump in a cloud and make a giant spark.",
        body: "Lightning is a giant electric spark. It starts high in a storm cloud, where it is freezing cold, even in summer.\n\nWind carries tiny bits of ice up. They bump into bigger, softer ice pellets. Each bump moves a little electricity. Soon the cloud is loaded, and zap! A spark jumps.\n\nThe hot air bursts outward. That sound is thunder.\n\nWhen you hear thunder, go inside a solid building or a closed car. Don't stand under a tree. Inside, you are safe and can listen to the storm.",
        keyTakeaways: [
          "Lightning is a giant spark of electricity.",
          "Bumping bits of ice load the cloud with charge.",
          "When you hear thunder, go indoors.",
        ],
        didYouKnow: "Lightning makes the air around it about five times hotter than the surface of the Sun, but only for a moment.",
        quiz: {
          question: "Where should you go when you hear thunder?",
          choices: ["Under the biggest tree", "Into a nice cool pond", "Into a solid building"],
          correctIndex: 2,
          explanation: "A solid building keeps you safe. Trees and water do not.",
        },
        previewQuestion: "What is going on inside a storm cloud?",
        tryAtHome: {
          title: "Bend water with a balloon",
          materials: ["A balloon", "Dry hair or a wool sweater", "A water tap"],
          steps: [
            "On a day with no storm, let the tap run in a very thin stream.",
            "Rub the balloon on your hair ten times.",
            "Bring it near the water without touching. The charge pulls the water sideways!",
          ],
        },
      },
      explorer: {
        title: "How ice loads a cloud with electricity",
        dek: "Rising crystals and falling pellets turn a cloud into a giant battery.",
        body: "A thundercloud can tower many kilometers high. In its middle, where the air is about −15 to −25 °C, tiny ice crystals, soft ice pellets called graupel and supercooled droplets are all mixed together.\n\nThe updraft lifts the light crystals. The heavier graupel hangs back or falls. When they collide, crystals usually become positive and graupel negative. The top of the cloud fills with positive charge and the middle and lower part with negative charge.\n\nAir is an insulator, so the charge stays apart until the difference grows too great. Then the air breaks down and a spark races through. Most flashes stay inside the cloud. Some reach the ground.\n\nStay safe the way forecasters advise. If you hear thunder, go into a solid building or a closed car. Avoid trees, open fields and water. Keep off taps and wired devices, and wait 30 minutes after the last thunder.",
        keyTakeaways: [
          "Colliding ice crystals and graupel separate electric charge.",
          "Lightning happens when air can no longer hold the charges apart.",
          "Wait indoors until 30 minutes after the last thunder.",
        ],
        didYouKnow: "Vietnam gets around two million lightning strikes a year, so knowing what to do is a useful skill.",
        quiz: {
          question: "Why does the top of a thundercloud usually become positive?",
          choices: [
            "Light, positive ice crystals rise there",
            "It is much closer to the Sun up there",
            "Airplanes leave their charge there",
          ],
          correctIndex: 0,
          explanation: "The updraft lifts the small crystals, which pick up positive charge when they hit graupel.",
        },
        previewQuestion: "How can ice make electricity?",
        tryAtHome: {
          title: "How far is the storm?",
          materials: ["A safe place indoors", "A watch or phone with seconds", "Paper and pencil"],
          steps: [
            "Stay inside, away from the window glass, during a thunderstorm.",
            "When you see a flash, count the seconds until the thunder.",
            "Divide by 3. That is about how many kilometers away it was.",
            "Write down five counts. Are the numbers growing or shrinking? Is the storm leaving or coming?",
          ],
        },
      },
      adult: {
        title: "From ice collisions to a stroke of lightning",
        dek: "What charges a cloud, why the bolt is jagged, and what safety advice rests on.",
        body: "Lightning is an electrical discharge that briefly evens out charge in the atmosphere. The charge comes mainly from collisions between small ice crystals and graupel, in the part of a storm where the updraft is strong and temperatures lie between about −15 and −25 °C. Crystals tend to leave a collision positive and ride upward. Graupel becomes negative and stays lower. The storm becomes a layered charge structure, with a small positive region near its base.\n\nA ground flash begins when a channel called a stepped leader works its way down in jumps of about 50 meters. Each jump responds only to conditions near its tip, which is why the path is jagged. As it nears the ground, tall objects send up sparks of their own. When one connects, a powerful current flows and the channel shines.\n\nThe air is heated to nearly 30,000 °C and expands violently, producing thunder.\n\nThe safety rules follow from this. Tall, isolated objects are more likely to connect, so a lone tree is a bad shelter. Current can travel along wires and pipes, so stay off corded devices and out of the shower. Vietnam's disaster authorities also warn against sheltering in isolated huts in fields, under haystacks or near metal objects, and advise putting down hoes, shovels and fishing rods. If someone is struck, call 115 or 113. The body holds no charge, so it is safe to help.",
        keyTakeaways: [
          "Collisions between ice crystals and graupel do most of the charging.",
          "Stepped leaders react only to nearby air, which makes lightning jagged.",
          "A solid building or closed metal-topped vehicle is the right shelter.",
        ],
        didYouKnow: "Strikes can land in open ground close to taller trees. Height raises the odds, but guarantees nothing.",
        quiz: {
          question: "Why is a lightning channel jagged?",
          choices: [
            "Strong wind keeps blowing it sideways",
            "Falling raindrops reflect it around",
            "It moves forward in short steps",
          ],
          correctIndex: 2,
          explanation: "The stepped leader advances in short jumps and reacts only to charge within about 50 meters of its tip.",
        },
        previewQuestion: "Why does lightning take such a crooked route to the ground?",
      },
      deep_dive: {
        title: "The initiation problem: how lightning starts in a field that seems too weak",
        dek: "Scientists know how clouds charge in outline. The first spark is harder to explain.",
        body: "The leading account of thunderstorm charging is the non-inductive mechanism. Graupel and ice crystals collide in the presence of supercooled water and part with opposite charge, without needing an existing electric field. Laboratory work suggests that the sign depends on temperature. Graupel tends to charge negatively in colder air and positively in air only slightly below freezing. That reversal fits the small pool of positive charge often found near a storm's base.\n\nThe harder question is initiation. In air at sea-level pressure, conventional breakdown needs a field of roughly 2 to 3 million volts per meter. The threshold falls with air density, yet fields measured in thunderclouds are still generally too weak. Something must bridge the gap.\n\nTwo ideas dominate. One is local enhancement: the field is concentrated at the tips of ice particles or stretched droplets, where small discharges can begin and join up. The other is runaway breakdown. An energetic electron, perhaps set loose by a cosmic ray, gains energy from the field faster than collisions remove it. It frees further fast electrons and an avalanche grows. This needs a field about ten times lower than ordinary breakdown, but it also needs a large region and energetic seed particles. Thunderclouds can offer both. The two ideas may work together, and neither is settled.\n\nOnce started, a leader can travel astonishing distances. The World Meteorological Organization has certified a 2017 flash in the United States that stretched 829 kilometers through a large storm complex. Such megaflashes, seen from satellites, show that extensive layers of charge can feed one discharge far from the storm's core.\n\nThat has a practical meaning. Lightning can arrive some distance from the heaviest rain, so the sound of thunder is a better cue than rainfall. Go inside at the first thunder and wait 30 minutes after the last. The rule needs no knowledge of how the spark began.",
        keyTakeaways: [
          "Charge transfer between graupel and ice changes sign with temperature.",
          "Measured cloud fields are generally too weak for ordinary breakdown.",
          "Local enhancement and runaway electrons are leading, unsettled explanations.",
        ],
        didYouKnow: "The longest certified flash was 829 km long. It crossed a huge storm system in the United States in 2017.",
        quiz: {
          question: "What is the puzzle of lightning initiation?",
          choices: [
            "Storm clouds contain no water at all",
            "Fields in clouds seem too weak to start it",
            "Thunder always arrives before the flash",
          ],
          correctIndex: 1,
          explanation: "Fields seen inside storms are generally below the threshold for conventional breakdown, so another process must help.",
        },
        previewQuestion: "If the field in a cloud is too weak to spark, how does lightning begin?",
        openQuestions: [
          "Do ice particles, cosmic rays or both provide the first spark?",
          "What exactly happens on an ice surface when charge moves between colliding particles?",
          "Why do some storms produce megaflashes hundreds of kilometers long?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tia sét là gì?",
        dek: "Các hạt băng va nhau trong mây và tạo ra một tia lửa điện khổng lồ.",
        body: "Sét là một tia lửa điện khổng lồ. Nó bắt đầu ở tít trên cao trong đám mây dông, nơi lạnh cóng ngay cả giữa mùa hè.\n\nGió đưa những hạt băng tí hon bay lên. Chúng va vào những viên băng xốp to hơn. Mỗi cú va truyền đi một chút điện. Dần dần, đám mây chứa đầy điện, và xoẹt! Một tia lửa phóng ra.\n\nKhông khí nóng bung ra thật nhanh. Tiếng động ấy là sấm.\n\nKhi nghe sấm, bạn hãy vào nhà kiên cố hoặc ngồi trong ô tô đóng kín cửa. Đừng đứng dưới gốc cây. Ở trong nhà, bạn được an toàn và có thể lắng nghe cơn dông.",
        keyTakeaways: [
          "Sét là một tia lửa điện khổng lồ.",
          "Các hạt băng va nhau làm đám mây chứa đầy điện.",
          "Nghe thấy sấm thì vào nhà ngay.",
        ],
        didYouKnow: "Sét làm không khí quanh nó nóng gấp khoảng năm lần bề mặt Mặt Trời, nhưng chỉ trong chớp mắt.",
        quiz: {
          question: "Khi nghe tiếng sấm, bạn nên đi đâu?",
          choices: ["Ra dưới gốc cây to", "Xuống ao", "Vào nhà kiên cố"],
          correctIndex: 2,
          explanation: "Nhà kiên cố giữ bạn an toàn. Gốc cây và ao hồ thì không.",
        },
        previewQuestion: "Chuyện gì đang diễn ra bên trong đám mây dông?",
        tryAtHome: {
          title: "Bẻ cong dòng nước bằng bóng bay",
          materials: ["Một quả bóng bay", "Tóc khô hoặc áo len", "Vòi nước"],
          steps: [
            "Vào ngày không có dông, mở vòi cho nước chảy thành dòng thật mảnh.",
            "Cọ quả bóng vào tóc mười lần.",
            "Đưa bóng lại gần dòng nước nhưng đừng chạm vào. Điện tích kéo dòng nước cong sang một bên!",
          ],
        },
      },
      explorer: {
        title: "Hạt băng nạp điện cho đám mây ra sao?",
        dek: "Tinh thể bay lên, viên băng rơi xuống, biến đám mây thành cục pin khổng lồ.",
        body: "Một đám mây dông có thể cao nhiều kilômét. Ở giữa mây, nơi nhiệt độ khoảng −15 đến −25 °C, có lẫn lộn tinh thể băng nhỏ, hạt mưa đá mềm và những giọt nước rất lạnh mà chưa đông.\n\nDòng khí đi lên mang theo các tinh thể nhẹ. Hạt mưa đá mềm nặng hơn nên lơ lửng hoặc rơi xuống. Khi va nhau, tinh thể thường nhiễm điện dương, còn hạt mưa đá mềm nhiễm điện âm. Vì thế đỉnh mây tích điện dương, còn phần giữa và phần dưới tích điện âm.\n\nKhông khí là chất cách điện, nên hai loại điện tích bị giữ tách nhau cho đến khi chênh lệch quá lớn. Lúc ấy không khí không cản nổi nữa, và tia lửa điện phóng qua. Phần lớn tia chớp nằm trong mây. Một số đánh xuống đất.\n\nHãy giữ an toàn theo lời khuyên của các nhà khí tượng. Nghe thấy sấm thì vào nhà kiên cố hoặc ô tô đóng kín cửa. Tránh xa cây cối, đồng trống và ao hồ. Không dùng vòi nước hay thiết bị đang cắm dây, và đợi 30 phút sau tiếng sấm cuối cùng.",
        keyTakeaways: [
          "Tinh thể băng va vào hạt mưa đá mềm làm điện tích tách ra.",
          "Sét xuất hiện khi không khí không còn ngăn được hai loại điện tích.",
          "Ở trong nhà đến 30 phút sau tiếng sấm cuối cùng.",
        ],
        didYouKnow: "Mỗi năm Việt Nam có khoảng hai triệu cú sét, nên biết cách phòng tránh là một kỹ năng rất có ích.",
        quiz: {
          question: "Vì sao đỉnh mây dông thường mang điện dương?",
          choices: [
            "Tinh thể băng nhẹ mang điện dương bay lên đó",
            "Đỉnh mây ở gần Mặt Trời hơn nên nóng hơn",
            "Máy bay bay qua để lại điện tích ở đó",
          ],
          correctIndex: 0,
          explanation: "Dòng khí đi lên nâng các tinh thể nhỏ. Chúng nhiễm điện dương khi va vào hạt mưa đá mềm.",
        },
        previewQuestion: "Làm sao băng lại tạo ra điện được?",
        tryAtHome: {
          title: "Cơn dông cách mình bao xa?",
          materials: ["Một chỗ an toàn trong nhà", "Đồng hồ hoặc điện thoại đếm được giây", "Giấy và bút chì"],
          steps: [
            "Khi có dông, hãy ở trong nhà và đứng xa cửa kính.",
            "Khi thấy chớp, đếm số giây đến lúc nghe tiếng sấm.",
            "Chia cho 3 sẽ ra khoảng cách tính bằng kilômét, gần đúng thôi.",
            "Ghi lại năm lần đếm. Các số tăng hay giảm? Cơn dông đang đi xa hay đến gần?",
          ],
        },
      },
      adult: {
        title: "Từ cú va của hạt băng đến một tia sét",
        dek: "Điều gì nạp điện cho mây, vì sao tia sét ngoằn ngoèo, và cơ sở của lời khuyên an toàn.",
        body: "Sét là hiện tượng phóng điện giúp cân bằng điện tích trong khí quyển trong chốc lát. Điện tích chủ yếu sinh ra khi các tinh thể băng nhỏ va chạm với hạt mưa đá mềm, ở phần mây có dòng khí đi lên mạnh và nhiệt độ khoảng −15 đến −25 °C. Sau va chạm, tinh thể thường mang điện dương và bay lên cao. Hạt mưa đá mềm mang điện âm và ở lại phía dưới. Đám mây trở thành nhiều lớp điện tích, với một vùng dương nhỏ ở gần đáy.\n\nTia sét đánh xuống đất bắt đầu bằng một kênh dẫn gọi là tia tiên đạo, tiến xuống theo từng bước khoảng 50 mét. Mỗi bước chỉ phụ thuộc vào điều kiện ngay gần đầu tia, nên đường đi ngoằn ngoèo. Khi tia đến gần mặt đất, các vật cao cũng phóng tia lửa lên. Khi hai bên gặp nhau, dòng điện rất mạnh chạy qua và kênh dẫn sáng rực.\n\nKhông khí bị nung đến gần 30.000 °C, giãn nở dữ dội và gây ra tiếng sấm.\n\nCác nguyên tắc an toàn xuất phát từ đó. Vật cao đứng trơ trọi dễ bắt sét hơn, nên cây đơn độc là chỗ trú rất tệ. Dòng điện có thể truyền theo dây dẫn và ống nước, vì vậy đừng dùng thiết bị cắm dây hay tắm khi có dông. Tài liệu của Ban Chỉ đạo quốc gia về Phòng, chống thiên tai còn khuyên không đứng cạnh đụn rơm hay vật kim loại, không trú trong nhà trơ trọi giữa đồng, và bỏ cuốc, xẻng, cần câu ra khỏi người. Nếu có người bị sét đánh, hãy gọi 115 hoặc 113. Cơ thể nạn nhân không tích điện nên có thể giúp đỡ an toàn.",
        keyTakeaways: [
          "Va chạm giữa tinh thể băng và hạt mưa đá mềm tạo ra phần lớn điện tích.",
          "Tia tiên đạo chỉ phản ứng với không khí ở gần, nên sét ngoằn ngoèo.",
          "Nhà kiên cố hoặc ô tô mui kim loại đóng kín cửa là chỗ trú đúng.",
        ],
        didYouKnow: "Sét có thể đánh xuống bãi đất trống ngay gần hàng cây cao hơn. Vật cao dễ bị đánh hơn, nhưng không phải lúc nào cũng vậy.",
        quiz: {
          question: "Vì sao tia sét ngoằn ngoèo?",
          choices: [
            "Gió mạnh thổi tia sét lệch đi",
            "Giọt mưa phản chiếu nó khắp nơi",
            "Nó tiến từng đoạn ngắn một",
          ],
          correctIndex: 2,
          explanation: "Tia tiên đạo tiến từng đoạn ngắn và chỉ phản ứng với điện tích trong khoảng 50 mét quanh đầu tia.",
        },
        previewQuestion: "Vì sao sét lại đi đường quanh co như vậy để xuống đất?",
      },
      deep_dive: {
        title: "Bài toán khởi phát: sét bắt đầu thế nào khi điện trường dường như quá yếu?",
        dek: "Khoa học đã hiểu đại thể cách mây tích điện. Tia lửa đầu tiên mới là điều khó giải thích.",
        body: "Cách giải thích hàng đầu về việc mây dông tích điện là cơ chế không cảm ứng. Hạt mưa đá mềm và tinh thể băng va chạm khi xung quanh có nước quá lạnh, rồi tách ra với điện tích trái dấu mà không cần có sẵn điện trường. Thí nghiệm cho thấy dấu của điện tích phụ thuộc vào nhiệt độ. Hạt mưa đá mềm thường nhiễm điện âm ở vùng lạnh hơn và nhiễm điện dương ở vùng chỉ hơi dưới 0 °C. Sự đảo dấu này phù hợp với vùng điện dương nhỏ hay gặp gần đáy mây.\n\nCâu hỏi khó hơn là sét khởi phát ra sao. Ở áp suất như trên mặt biển, muốn đánh thủng không khí theo cách thông thường cần điện trường khoảng 2 đến 3 triệu vôn trên mét. Ngưỡng này giảm khi không khí loãng hơn, nhưng điện trường đo được trong mây dông nhìn chung vẫn quá yếu. Phải có điều gì đó bù vào khoảng thiếu hụt.\n\nCó hai ý tưởng chính. Thứ nhất là tăng cường cục bộ: điện trường tập trung ở đầu nhọn của hạt băng hoặc giọt nước bị kéo dài, nơi các phóng điện nhỏ có thể bắt đầu rồi nối lại. Thứ hai là đánh thủng do electron thoát. Một electron năng lượng cao, có thể do tia vũ trụ tạo ra, nhận năng lượng từ điện trường nhanh hơn mức nó mất đi khi va chạm. Nó giải phóng thêm các electron nhanh khác và tạo thành thác electron. Quá trình này cần điện trường thấp hơn khoảng mười lần so với cách thông thường, nhưng đòi hỏi một vùng rộng và các hạt mồi năng lượng cao. Mây dông có thể đáp ứng cả hai. Hai ý tưởng có thể cùng đúng, và chưa ý tưởng nào được khẳng định.\n\nMột khi đã bắt đầu, tia sét có thể đi rất xa. Tổ chức Khí tượng Thế giới đã xác nhận một tia chớp năm 2017 ở Hoa Kỳ dài 829 kilômét, chạy qua một hệ thống dông lớn. Những tia siêu dài như vậy, quan sát được từ vệ tinh, cho thấy các lớp điện tích trải rộng có thể nuôi một lần phóng điện ở rất xa tâm dông.\n\nĐiều này có ý nghĩa thực tế. Sét có thể xuất hiện cách vùng mưa to một quãng, nên tiếng sấm là dấu hiệu đáng tin hơn lượng mưa. Hãy vào nhà ngay từ tiếng sấm đầu tiên và đợi 30 phút sau tiếng sấm cuối. Quy tắc ấy vẫn đúng dù ta chưa biết tia lửa đầu tiên bắt đầu thế nào.",
        keyTakeaways: [
          "Điện tích trao đổi giữa hạt mưa đá mềm và băng đổi dấu theo nhiệt độ.",
          "Điện trường đo được trong mây nhìn chung quá yếu để đánh thủng không khí theo cách thông thường.",
          "Tăng cường cục bộ và electron thoát là hai cách giải thích hàng đầu, chưa ngã ngũ.",
        ],
        didYouKnow: "Tia chớp dài nhất được xác nhận dài 829 km, trải qua một hệ thống dông khổng lồ ở Hoa Kỳ năm 2017.",
        quiz: {
          question: "Điều bí ẩn về sự khởi phát của sét là gì?",
          choices: [
            "Trong mây dông hoàn toàn không có nước",
            "Điện trường trong mây dường như quá yếu",
            "Tiếng sấm luôn đến trước tia chớp",
          ],
          correctIndex: 1,
          explanation: "Điện trường trong mây dông nhìn chung thấp hơn ngưỡng đánh thủng thông thường, nên phải có quá trình khác hỗ trợ.",
        },
        previewQuestion: "Nếu điện trường trong mây quá yếu để phóng tia lửa, sét bắt đầu bằng cách nào?",
        openQuestions: [
          "Hạt băng, tia vũ trụ hay cả hai tạo ra tia lửa đầu tiên?",
          "Chính xác điều gì xảy ra trên bề mặt băng khi điện tích chuyển giữa các hạt va chạm?",
          "Vì sao một số cơn dông tạo ra những tia chớp dài hàng trăm kilômét?",
        ],
      },
    },
  },
});
