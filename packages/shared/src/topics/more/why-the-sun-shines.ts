import { defineTopic, svg } from "../../define.ts";

export const whyTheSunShines = defineTopic({
  slug: "why-the-sun-shines",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#FFFFFF"><circle cx="18" cy="26" r="1.5"/><circle cx="46" cy="70" r="1.2"/><circle cx="30" cy="120" r="1.6"/><circle cx="58" cy="172" r="1.3"/><circle cx="268" cy="22" r="1.4"/><circle cx="304" cy="54" r="1.6"/><circle cx="296" cy="178" r="1.4"/><circle cx="84" cy="22" r="1.2"/></g>
     <circle cx="132" cy="104" r="98" fill="#FF7B00" opacity="0.16"/><circle cx="132" cy="104" r="88" fill="#FF7B00" opacity="0.25"/>
     <path d="M66 50 Q38 26 58 14 Q72 12 78 38 M206 146 Q240 158 230 176 Q214 184 194 160 M54 136 q-26 6 -20 20 q10 6 28 -6" fill="none" stroke="#FF5400" stroke-width="6" stroke-linecap="round"/>
     <circle cx="132" cy="104" r="78" fill="#FF8C1A"/>
     <path d="M132 104 L132 26 A78 78 0 0 1 200 142 Z" fill="#D9480F"/>
     <path d="M132 104 L132 38 A66 66 0 0 1 189 137 Z" fill="#F76707"/>
     <path d="M132 104 L132 56 A48 48 0 0 1 174 128 Z" fill="#FFA62B"/>
     <path d="M132 104 L132 80 A24 24 0 0 1 153 116 Z" fill="#FFF3B0"/>
     <g stroke="#FFD8A8" stroke-width="2" fill="none" stroke-linecap="round"><path d="M150 46 q8 -6 14 2 q4 8 -4 10"/><path d="M178 70 q10 0 10 9 q-1 9 -10 7"/><path d="M182 106 q9 4 6 12 q-5 7 -12 2"/></g>
     <path d="M142 92 l7 -9 l3 8 l8 -7 l1 9 l10 -5" stroke="#FFFFFF" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
     <g fill="#E8590C" opacity="0.7"><ellipse cx="94" cy="80" rx="9" ry="6"/><ellipse cx="78" cy="118" rx="7" ry="5"/><ellipse cx="112" cy="146" rx="10" ry="6"/></g>
     <g fill="#5C2A08"><ellipse cx="94" cy="80" rx="4" ry="2.5"/><ellipse cx="112" cy="146" rx="4.5" ry="2.500"/></g>
     <path d="M156 100 L216 78" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3 4"/>
     <circle cx="262" cy="86" r="46" fill="#2B1055" stroke="#FFD43B" stroke-width="3"/>
     <g><circle cx="234" cy="68" r="8" fill="#FF6B6B"/><circle cx="236" cy="104" r="8" fill="#FF6B6B"/><path d="M231 68 h6 M234 65 v6 M233 104 h6 M236 101 v6" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/></g>
     <path d="M244 72 l8 5 M246 100 l7 -5" stroke="#FFD43B" stroke-width="2.4" stroke-linecap="round"/>
     <path d="M270 58 L275 74 L291 68 L282 82 L298 90 L281 93 L286 110 L273 99 L262 112 L262 95 L250 88 L263 80 Z" fill="#FFE066"/>
     <circle cx="268" cy="82" r="7" fill="#FF6B6B"/><circle cx="279" cy="84" r="7" fill="#74C0FC"/><circle cx="268" cy="92" r="7" fill="#74C0FC"/><circle cx="278" cy="94" r="7" fill="#FF6B6B"/>
     <g transform="translate(286 158)"><circle r="13" fill="#2E86DE"/><path d="M-8 -7 q6 -5 11 -2 q3 5 -3 6 q-3 4 -6 3 q-4 -3 -2 -7 Z M2 3 q5 -2 7 2 q-1 5 -5 6 q-4 -3 -2 -8 Z" fill="#58B368"/><path d="M0 -13 A13 13 0 0 1 0 13 A19 19 0 0 0 0 -13 Z" fill="#0B1030" opacity="0.4"/></g>
     <path d="M218 134 q8 -6 14 2 t14 4 t14 6" stroke="#FFE066" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M212 150 q8 -5 14 2 t14 4 t14 5" stroke="#FFA94D" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    "#1A0E3A",
  ),
  relatedSlugs: ["what-is-gravity", "how-plants-eat-sunlight", "what-is-a-solar-eclipse"],
  vocabulary: [
    {
      id: "nuclear-fusion",
      term: { en: "nuclear fusion", vi: "phản ứng nhiệt hạch" },
      explanation: {
        en: "Small atomic nuclei joining to make a bigger one. In the Sun it turns hydrogen into helium and releases energy.",
        vi: "Các hạt nhân nhỏ ghép lại thành hạt nhân lớn hơn. Trong Mặt Trời, phản ứng này biến hydrogen thành helium và tỏa năng lượng.",
      },
    },
    {
      id: "proton",
      term: { en: "proton", vi: "proton" },
      explanation: {
        en: "A tiny particle with a positive charge. The nucleus of ordinary hydrogen is a single proton.",
        vi: "Hạt rất nhỏ mang điện tích dương. Hạt nhân của hydrogen thường chỉ là một proton.",
      },
    },
    {
      id: "plasma",
      term: { en: "plasma", vi: "plasma" },
      explanation: {
        en: "Gas so hot that its atoms have lost electrons. The Sun is made of it.",
        vi: "Chất khí nóng đến mức các nguyên tử mất electron. Mặt Trời được làm từ plasma.",
      },
    },
    {
      id: "solar-core",
      term: { en: "core", vi: "lõi Mặt Trời" },
      explanation: {
        en: "The hot, dense center of the Sun, at about 15 million °C. Fusion happens here.",
        vi: "Phần trung tâm nóng và đặc của Mặt Trời, khoảng 15 triệu °C. Phản ứng nhiệt hạch diễn ra ở đây.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The Sun is a ball of fire.",
      reality: "Fire needs fuel and oxygen, and it only rearranges atoms. The Sun joins hydrogen nuclei into helium, which releases far more energy.",
    },
    vi: {
      myth: "Mặt Trời là một quả cầu lửa đang cháy.",
      reality: "Lửa cần chất đốt và oxygen, và chỉ sắp xếp lại các nguyên tử. Mặt Trời thì ghép hạt nhân hydrogen thành helium, tỏa ra năng lượng lớn hơn nhiều.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where in the Sun is its light and heat made?",
      choices: ["Deep in its center", "On its surface", "In the space around it"],
      correctIndex: 0,
      explanation: "Only the center is hot and squeezed enough for hydrogen to join into helium.",
    },
    vi: {
      question: "Đoán trước nhé: ánh sáng và sức nóng của Mặt Trời sinh ra ở đâu?",
      choices: ["Sâu trong tâm", "Trên bề mặt", "Ở khoảng không xung quanh"],
      correctIndex: 0,
      explanation: "Chỉ phần tâm mới đủ nóng và bị ép đủ chặt để hydrogen ghép thành helium.",
    },
  },
  coReadPrompts: {
    en: [
      "Name five things you did today that needed the Sun. Did your breakfast need it too?",
      "What would a day without any sunlight feel like?",
      "If you could ask a scientist one question about the Sun, what would it be?",
    ],
    vi: [
      "Con kể năm việc hôm nay cần đến Mặt Trời nhé. Bữa sáng của con có cần không?",
      "Nếu một ngày không có chút nắng nào thì sẽ ra sao?",
      "Nếu được hỏi nhà khoa học một câu về Mặt Trời, con sẽ hỏi gì?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does the Sun shine?",
        dek: "The Sun is not on fire. It joins tiny things together, and that makes light.",
        body: "The Sun looks like a big fire. But it is not burning! It is a giant ball of very hot gas. Most of that gas is called hydrogen.\n\nThe Sun is so heavy that it squeezes its own middle. The middle gets hotter than anything on Earth's surface. There, tiny bits of hydrogen crash together and stick. They turn into something new, called helium. Each time, a little energy pops out.\n\nThat energy slowly travels out of the Sun. Then it flies to us as sunlight. It warms your skin and helps plants grow.",
        keyTakeaways: ["The Sun is a ball of very hot gas, not a fire.", "In its middle, hydrogen bits join to make helium.", "Joining lets out energy, which becomes sunlight."],
        didYouKnow: "The Sun is so big that 1.3 million Earths could fit inside it!",
        quiz: {
          question: "What does the Sun turn hydrogen into?",
          choices: ["Smoke", "Water", "Helium"],
          correctIndex: 2,
          explanation: "Hydrogen bits join to make helium. It is the same gas that lifts party balloons.",
        },
        previewQuestion: "Guess: is the Sun really on fire?",
        tryAtHome: {
          title: "Feel the Sun's energy",
          materials: ["Two cups of cool water", "A sunny window", "A shady spot"],
          steps: [
            "Put one cup in the sun and one in the shade. Do not look at the Sun.",
            "Wait one hour.",
            "Dip a finger in each cup. Which one is warmer?",
            "That warmth was made deep inside the Sun!",
          ],
        },
      },
      explorer: {
        title: "A star that squeezes itself bright",
        dek: "Gravity crushes the Sun's core until hydrogen turns into helium.",
        body: "Everything the Sun does begins with its weight. Its gravity pulls all its gas inward, and the center gets squeezed. The core reaches about 15 million °C. At that heat, atoms fall apart into bare nuclei and loose electrons.\n\nA hydrogen nucleus is just one proton. Protons repel each other, like magnets turned the wrong way. But in the hot, crowded core, a few come close enough to stick. Step by step, four protons become one helium nucleus. This is called nuclear fusion.\n\nThe helium has slightly less mass than the four protons had. The missing mass has become energy. Einstein's famous equation, E = mc², says how much.\n\nThe energy takes a long time to get out, about 170,000 years according to NASA. After that it crosses space to Earth in about 8 minutes. The Sun also stays steady. Gravity pulls in, hot gas pushes out, and the two are balanced.",
        keyTakeaways: ["Gravity makes the Sun's core hot and dense.", "Fusion joins four protons, step by step, into one helium nucleus.", "A little mass disappears and becomes energy."],
        didYouKnow: "The Sun's surface is about 5,500 °C. That is cool next to its core, which is about 15 million °C.",
        quiz: {
          question: "Why must the core be so hot for fusion?",
          choices: ["Cold protons are too heavy", "Protons repel each other and must move fast to get close", "Heat makes the protons bigger"],
          correctIndex: 1,
          explanation: "Fast protons can come close enough to stick in spite of the push between them.",
        },
        previewQuestion: "How can joining tiny particles light up a whole solar system?",
        tryAtHome: {
          title: "Be the protons",
          materials: ["Two large magnets, too big to swallow", "A strip of sticky tape or some modeling clay"],
          steps: [
            "Turn the magnets so they push each other away. They act like two protons.",
            "Put a small bit of clay on the face of each magnet.",
            "Push them together slowly and gently. Do they spring apart?",
            "Now press harder until the clay sticks. In the Sun, speed does the pushing and the strong nuclear force does the sticking.",
          ],
        },
      },
      adult: {
        title: "How the Sun has shone for 4.6 billion years",
        dek: "Chemistry could never do it. The Sun runs on a tiny loss of mass.",
        body: "If the Sun were burning like coal, it would have run out long ago. Its real source is nuclear fusion. In the core, hydrogen nuclei combine into helium, and the product has about 0.7 percent less mass than what went in. That difference leaves as energy.\n\nThe amounts are hard to picture. Around 600 million tonnes of hydrogen are converted every second, and about 4 million tonnes of that become energy. Even so, the Sun has some 5 billion years left.\n\nHere is a surprise. The core is about 15 million °C, but each cubic meter makes only a few hundred watts at most, similar to an active compost heap. The Sun is bright because it is huge, and not because fusion inside it is fierce. Most protons bounce off each other for billions of years before one finally fuses.\n\nThat slowness keeps the Sun stable. If the core made too much energy, it would swell and cool, and fusion would slow down. If it made too little, gravity would squeeze it and fusion would pick up.\n\nThe energy moves outward as radiation, which is absorbed and re-emitted again and again, and then in rising currents of hot plasma. NASA puts the trip through the inner zone at about 170,000 years. From the surface, light reaches us in about eight minutes. The sunlight on your hand today began its journey when early humans were still sharing the planet with Neanderthals.",
        keyTakeaways: ["Fusion turns about 0.7 percent of the hydrogen's mass into energy.", "The Sun is powerful because it is huge. Each cubic meter of its core makes little power.", "A natural feedback keeps its output steady."],
        didYouKnow: "According to NASA, every 1.5 millionths of a second the Sun releases more energy than all humans use in a year.",
        quiz: {
          question: "What happens if the Sun's core starts to make a little too much energy?",
          choices: ["It expands and cools, which slows fusion", "It explodes at once", "It pulls in more hydrogen from space"],
          correctIndex: 0,
          explanation: "This feedback works like a thermostat and keeps the Sun steady.",
        },
        previewQuestion: "How can something no more powerful per cubic meter than compost light up a solar system?",
      },
      deep_dive: {
        title: "The proton–proton chain and a star held in balance",
        dek: "Fusion in the Sun depends on quantum tunneling and on one extraordinarily unlikely first step.",
        body: "In stars of the Sun's mass, most energy comes from the proton–proton chain. First, two protons fuse into deuterium. One proton turns into a neutron, releasing a positron and a neutrino. Next, the deuterium captures another proton and becomes helium-3, with a gamma ray. In the most common branch, two helium-3 nuclei then combine into helium-4 and give back two protons. Overall, four protons make one helium-4 nucleus and release about 26.7 MeV. Heavier stars rely mainly on a different route, the CNO cycle, in which carbon, nitrogen and oxygen act as catalysts.\n\nTwo obstacles make the process slow. The first is electric repulsion. Even at 15 million °C, a typical proton has too little energy to climb over the barrier. Quantum mechanics allows it to tunnel through, with a small probability. The second is the weak nuclear force. Two protons cannot stay bound as a pair, so one must change into a neutron during the very brief encounter. An average proton in the core waits about 9 billion years for this to happen. That first step sets the pace of the whole Sun.\n\nThe core extends to roughly a fifth or a quarter of the solar radius. At its center the density is about 150 grams per cubic centimeter. Models put the peak power there at only about 277 watts per cubic meter. Fusion falls off steeply farther out and has almost stopped by 30 percent of the radius, where the temperature is around 7 million °C.\n\nHow do we know, when no light comes straight out of the core? Neutrinos do. They barely interact with matter, so they leave the Sun in seconds and arrive here about eight minutes later. In 2014 the Borexino experiment in Italy reported direct detection of neutrinos from that first proton–proton step. The number matched the predictions of solar models.\n\nThe balance is not eternal. As helium builds up, the core contracts and grows hotter, and the Sun slowly brightens. In about 5 billion years the core's hydrogen will run out. The Sun will swell into a red giant and later leave behind a white dwarf.",
        keyTakeaways: ["The proton–proton chain turns four protons into helium-4 and about 26.7 MeV.", "Quantum tunneling makes fusion possible, and the weak force makes it slow.", "Neutrinos confirm what is happening in the core right now."],
        didYouKnow: "Fusion in the Sun is not a true chain reaction, because one fusion does not trigger the next. Heat and pressure keep it going.",
        quiz: {
          question: "Which step limits the speed of fusion in the Sun?",
          choices: ["Two helium-3 nuclei combining", "Light leaving the surface", "Two protons fusing into deuterium"],
          correctIndex: 2,
          explanation: "It needs both tunneling and a rare weak-force change, so an average proton waits billions of years.",
        },
        previewQuestion: "The Sun's core is too cool for fusion by classical physics. So why does it shine?",
        openQuestions: [
          "Exactly how much carbon, nitrogen and oxygen does the Sun's core contain?",
          "Can we build a fusion power plant that produces electricity reliably?",
          "How do the Sun's inner flows create its 11-year cycle of activity?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao Mặt Trời sáng?",
        dek: "Mặt Trời không hề bốc cháy. Nó ghép những hạt tí hon lại với nhau, và thế là có ánh sáng.",
        body: "Mặt Trời trông như một đống lửa khổng lồ. Nhưng nó không cháy đâu! Nó là một quả cầu khí cực nóng, phần lớn là khí hydrogen.\n\nMặt Trời nặng đến mức tự ép chặt phần giữa của mình. Ở đó nóng kinh khủng, nóng hơn mọi thứ trên mặt đất. Những hạt hydrogen bé xíu lao vào nhau rồi dính lại, biến thành một chất mới tên là helium. Mỗi lần như vậy, một chút năng lượng lại bật ra.\n\nNăng lượng ấy từ từ đi ra khỏi Mặt Trời, rồi bay đến chỗ bạn thành ánh nắng. Nắng sưởi ấm da bạn và giúp cây lớn lên.",
        keyTakeaways: ["Mặt Trời là quả cầu khí rất nóng, không phải đống lửa.", "Ở giữa Mặt Trời, các hạt hydrogen ghép lại thành helium.", "Khi ghép lại, chúng tỏa năng lượng, và năng lượng thành ánh nắng."],
        didYouKnow: "Mặt Trời to đến mức chứa được 1,3 triệu Trái Đất!",
        quiz: {
          question: "Mặt Trời biến hydrogen thành gì?",
          choices: ["Khói", "Nước", "Helium"],
          correctIndex: 2,
          explanation: "Các hạt hydrogen ghép lại thành helium. Đó cũng là loại khí làm bóng bay bay lên.",
        },
        previewQuestion: "Đoán xem: Mặt Trời có đang cháy thật không?",
        tryAtHome: {
          title: "Cảm nhận năng lượng Mặt Trời",
          materials: ["Hai cốc nước mát", "Một ô cửa sổ có nắng", "Một chỗ râm"],
          steps: [
            "Đặt một cốc ngoài nắng, một cốc trong bóng râm. Đừng nhìn vào Mặt Trời nhé.",
            "Đợi một tiếng.",
            "Nhúng ngón tay vào từng cốc. Cốc nào ấm hơn?",
            "Hơi ấm ấy được làm ra từ sâu trong lòng Mặt Trời đấy!",
          ],
        },
      },
      explorer: {
        title: "Ngôi sao tự ép mình cho sáng",
        dek: "Lực hấp dẫn nén chặt lõi Mặt Trời đến khi hydrogen biến thành helium.",
        body: "Mọi chuyện bắt đầu từ sức nặng của Mặt Trời. Lực hấp dẫn kéo toàn bộ khí vào trong, nên phần tâm bị ép rất chặt. Lõi nóng tới khoảng 15 triệu °C. Ở nhiệt độ ấy, nguyên tử vỡ ra thành hạt nhân trần và các electron tự do.\n\nHạt nhân hydrogen chỉ là một proton. Các proton đẩy nhau, giống hai nam châm quay cùng cực vào nhau. Nhưng trong chiếc lõi nóng và chật chội, vài hạt đến đủ gần để dính lại. Qua từng bước, bốn proton trở thành một hạt nhân helium. Đó là phản ứng nhiệt hạch.\n\nHạt helium có khối lượng nhỏ hơn bốn proton ban đầu một chút. Phần khối lượng mất đi đã biến thành năng lượng. Công thức nổi tiếng E = mc² của Einstein cho biết được bao nhiêu.\n\nNăng lượng mất rất lâu mới thoát ra ngoài, theo NASA là khoảng 170.000 năm. Sau đó, nó chỉ cần chừng 8 phút để vượt không gian tới Trái Đất. Mặt Trời cũng luôn ổn định: lực hấp dẫn kéo vào, khí nóng đẩy ra, hai bên cân bằng nhau.",
        keyTakeaways: ["Lực hấp dẫn làm lõi Mặt Trời nóng và đặc.", "Phản ứng nhiệt hạch ghép dần bốn proton thành một hạt nhân helium.", "Một chút khối lượng mất đi và biến thành năng lượng."],
        didYouKnow: "Bề mặt Mặt Trời nóng khoảng 5.500 °C. Vậy mà so với phần lõi 15 triệu °C thì vẫn là mát.",
        quiz: {
          question: "Vì sao lõi phải thật nóng thì mới có phản ứng nhiệt hạch?",
          choices: ["Vì proton lạnh thì quá nặng", "Vì các proton đẩy nhau, phải lao thật nhanh mới đến gần được", "Vì sức nóng làm proton to ra"],
          correctIndex: 1,
          explanation: "Proton lao nhanh mới đến đủ gần để dính vào nhau, dù chúng vẫn đẩy nhau.",
        },
        previewQuestion: "Vì sao ghép những hạt bé xíu lại thắp sáng được cả hệ Mặt Trời?",
        tryAtHome: {
          title: "Đóng vai proton",
          materials: ["Hai nam châm to, không thể nuốt được", "Một ít đất nặn"],
          steps: [
            "Xoay hai nam châm cho chúng đẩy nhau. Chúng giống như hai proton.",
            "Gắn một mẩu đất nặn nhỏ lên mặt mỗi nam châm.",
            "Đẩy nhẹ và chậm lại gần nhau. Chúng có bật ra không?",
            "Giờ ấn mạnh đến khi đất nặn dính vào nhau. Trong Mặt Trời, tốc độ lo việc đẩy, còn lực hạt nhân mạnh lo việc dính.",
          ],
        },
      },
      adult: {
        title: "Mặt Trời đã sáng suốt 4,6 tỉ năm bằng cách nào",
        dek: "Phản ứng hóa học không thể làm được điều đó. Mặt Trời sống nhờ mất đi một chút khối lượng.",
        body: "Nếu Mặt Trời cháy như than, nó đã tắt từ rất lâu. Nguồn năng lượng thật của nó là phản ứng nhiệt hạch. Trong lõi, các hạt nhân hydrogen kết hợp thành helium, và sản phẩm nhẹ hơn nguyên liệu ban đầu khoảng 0,7%. Phần chênh lệch ấy thoát ra dưới dạng năng lượng.\n\nCon số thật khó hình dung. Mỗi giây có khoảng 600 triệu tấn hydrogen được chuyển hóa, trong đó chừng 4 triệu tấn trở thành năng lượng. Dù vậy, Mặt Trời vẫn còn sống được khoảng 5 tỉ năm nữa.\n\nĐiều bất ngờ là thế này. Lõi nóng khoảng 15 triệu °C, nhưng mỗi mét khối ở đó nhiều nhất chỉ sinh ra vài trăm watt, tương đương một đống phân ủ đang hoai. Mặt Trời sáng là nhờ quá lớn, chứ không phải vì phản ứng bên trong dữ dội. Phần lớn proton cứ va vào nhau rồi bật ra suốt hàng tỉ năm trước khi có một lần kết hợp được.\n\nChính sự chậm chạp ấy giữ cho Mặt Trời ổn định. Nếu lõi sinh quá nhiều năng lượng, nó phồng ra, nguội bớt và phản ứng chậm lại. Nếu sinh quá ít, lực hấp dẫn ép lõi chặt hơn và phản ứng lại nhanh lên.\n\nNăng lượng đi ra ngoài trước hết ở dạng bức xạ, bị hấp thụ rồi phát lại hết lần này đến lần khác, sau đó theo những dòng plasma nóng dâng lên. NASA ước tính chặng đường qua vùng bên trong mất khoảng 170.000 năm. Từ bề mặt, ánh sáng chỉ mất chừng tám phút để đến chỗ ta. Vệt nắng trên tay bạn hôm nay đã lên đường từ thời loài người còn sống cùng người Neanderthal.",
        keyTakeaways: ["Phản ứng nhiệt hạch biến khoảng 0,7% khối lượng hydrogen thành năng lượng.", "Mặt Trời mạnh vì nó khổng lồ, còn mỗi mét khối lõi chỉ sinh rất ít năng lượng.", "Một cơ chế tự điều chỉnh giữ cho Mặt Trời tỏa sáng đều đặn."],
        didYouKnow: "Theo NASA, cứ mỗi 1,5 phần triệu giây, Mặt Trời tỏa ra nhiều năng lượng hơn cả loài người dùng trong một năm.",
        quiz: {
          question: "Nếu lõi Mặt Trời bắt đầu sinh hơi nhiều năng lượng thì sao?",
          choices: ["Lõi nở ra, nguội bớt và phản ứng chậm lại", "Mặt Trời nổ tung ngay", "Mặt Trời hút thêm hydrogen từ không gian"],
          correctIndex: 0,
          explanation: "Cơ chế này giống như bộ điều nhiệt, giữ cho Mặt Trời luôn ổn định.",
        },
        previewQuestion: "Mỗi mét khối chỉ mạnh ngang đống phân ủ, sao Mặt Trời thắp sáng được cả hệ hành tinh?",
      },
      deep_dive: {
        title: "Chuỗi proton–proton và ngôi sao ở thế cân bằng",
        dek: "Phản ứng nhiệt hạch trong Mặt Trời dựa vào hiệu ứng đường hầm lượng tử, và vào một bước mở đầu cực kỳ hiếm khi xảy ra.",
        body: "Ở những ngôi sao có khối lượng cỡ Mặt Trời, phần lớn năng lượng đến từ chuỗi proton–proton. Trước hết, hai proton kết hợp thành deuterium. Một proton biến thành neutron, giải phóng một positron và một hạt neutrino. Tiếp theo, deuterium bắt thêm một proton để thành helium-3 và phát ra tia gamma. Trong nhánh phổ biến nhất, hai hạt nhân helium-3 kết hợp thành helium-4 và trả lại hai proton. Tính chung, bốn proton tạo thành một hạt nhân helium-4 và giải phóng khoảng 26,7 MeV. Những ngôi sao nặng hơn chủ yếu dùng con đường khác là chu trình CNO, trong đó carbon, nitrogen và oxygen đóng vai trò chất xúc tác.\n\nCó hai trở ngại làm quá trình này chậm. Thứ nhất là lực đẩy điện. Ngay ở 15 triệu °C, một proton bình thường vẫn không đủ năng lượng để vượt qua rào cản. Cơ học lượng tử cho phép nó “chui hầm” qua, với xác suất nhỏ. Thứ hai là lực hạt nhân yếu. Hai proton không thể gắn thành một cặp bền, nên một hạt phải biến thành neutron ngay trong lần gặp gỡ cực ngắn ngủi. Trung bình, một proton trong lõi phải chờ khoảng 9 tỉ năm mới gặp dịp đó. Chính bước đầu tiên này quyết định nhịp độ của cả Mặt Trời.\n\nLõi chiếm khoảng một phần năm đến một phần tư bán kính Mặt Trời. Ngay tại tâm, khối lượng riêng vào khoảng 150 gam trên centimét khối. Theo các mô hình, công suất lớn nhất ở đó chỉ chừng 277 watt trên mét khối. Càng ra xa, phản ứng càng giảm rất nhanh, và gần như ngừng hẳn ở khoảng 30% bán kính, nơi nhiệt độ chừng 7 triệu °C.\n\nKhông có ánh sáng nào đi thẳng từ lõi ra, vậy sao ta biết được những điều này? Nhờ neutrino. Hạt này hầu như không tương tác với vật chất, nên thoát khỏi Mặt Trời chỉ sau vài giây và tới Trái Đất sau khoảng tám phút. Năm 2014, thí nghiệm Borexino ở Ý công bố đã thu được trực tiếp neutrino sinh ra từ bước proton–proton đầu tiên. Số lượng khớp với dự đoán của các mô hình.\n\nThế cân bằng này không kéo dài mãi. Khi helium tích tụ, lõi co lại và nóng hơn, khiến Mặt Trời sáng dần lên rất chậm. Khoảng 5 tỉ năm nữa, hydrogen trong lõi sẽ cạn. Mặt Trời sẽ phồng lên thành sao khổng lồ đỏ, rồi cuối cùng để lại một sao lùn trắng.",
        keyTakeaways: ["Chuỗi proton–proton biến bốn proton thành helium-4 và khoảng 26,7 MeV năng lượng.", "Hiệu ứng đường hầm lượng tử làm cho phản ứng có thể xảy ra, còn lực yếu làm cho nó chậm.", "Neutrino cho ta biết điều đang diễn ra trong lõi ngay lúc này."],
        didYouKnow: "Phản ứng trong Mặt Trời không thật sự là phản ứng dây chuyền, vì lần kết hợp này không kích hoạt lần kế tiếp. Sức nóng và áp suất mới là thứ duy trì nó.",
        quiz: {
          question: "Bước nào quyết định tốc độ phản ứng nhiệt hạch trong Mặt Trời?",
          choices: ["Hai hạt nhân helium-3 kết hợp", "Ánh sáng rời khỏi bề mặt", "Hai proton kết hợp thành deuterium"],
          correctIndex: 2,
          explanation: "Bước này cần cả hiệu ứng đường hầm lẫn một biến đổi hiếm gặp do lực yếu, nên trung bình mỗi proton phải chờ hàng tỉ năm.",
        },
        previewQuestion: "Theo vật lý cổ điển, lõi Mặt Trời chưa đủ nóng để có phản ứng nhiệt hạch. Vậy sao nó vẫn sáng?",
        openQuestions: [
          "Chính xác thì lõi Mặt Trời chứa bao nhiêu carbon, nitrogen và oxygen?",
          "Con người có xây được nhà máy nhiệt hạch phát điện ổn định không?",
          "Các dòng chảy bên trong Mặt Trời tạo ra chu kỳ hoạt động 11 năm như thế nào?",
        ],
      },
    },
  },
});
