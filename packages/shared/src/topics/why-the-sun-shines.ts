import { defineTopic, svg } from "../define.ts";

export const whyTheSunShines = defineTopic({
  slug: "why-the-sun-shines",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="22" cy="26" r="1.5" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="208" cy="22" r="1.8" fill="#F6C453"/>
     <circle cx="298" cy="34" r="1.4" fill="#F4F1EA" opacity="0.8"/>
     <circle cx="226" cy="176" r="1.3" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="302" cy="168" r="1.7" fill="#F4F1EA" opacity="0.8"/>
     <circle cx="20" cy="184" r="1.2" fill="#F4E1C1" opacity="0.7"/>
     <path d="M154 158 L162 166 M96 182 L96 194 M38 158 L30 166 M14 100 L2 100 M38 42 L30 34 M96 18 L96 6 M154 42 L162 34" stroke="#F6C453" stroke-width="4" stroke-linecap="round"/>
     <circle cx="96" cy="100" r="74" fill="#F4A261"/>
     <circle cx="64" cy="60" r="7" fill="#F6C453" opacity="0.55"/>
     <circle cx="44" cy="94" r="5" fill="#F6C453" opacity="0.5"/>
     <circle cx="86" cy="40" r="5" fill="#F6C453" opacity="0.5"/>
     <circle cx="56" cy="130" r="6" fill="#F6C453" opacity="0.45"/>
     <path d="M96 100 L170 100 A74 74 0 0 1 96 174 Z" fill="#E07A5F"/>
     <path d="M96 100 L146 100 A50 50 0 0 1 96 150 Z" fill="#E9C46A"/>
     <path d="M96 100 L119 100 A23 23 0 0 1 96 123 Z" fill="#F4F1EA"/>
     <path d="M150 112 A9 9 0 0 1 158 126" stroke="#F4E1C1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <path d="M128 146 A9 9 0 0 1 143 141" stroke="#F4E1C1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <path d="M100 158 A9 9 0 0 1 114 163" stroke="#F4E1C1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <path d="M110 112 L122 106 L119 119 L131 115 L128 128 L139 126 L134 136" stroke="#C45C4A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <circle cx="102" cy="107" r="3.5" fill="#E56B6F"/>
     <circle cx="109" cy="106" r="3.5" fill="#F6C453"/>
     <line x1="184" y1="88" x2="250" y2="94" stroke="#F6C453" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7" opacity="0.85"/>
     <line x1="186" y1="104" x2="250" y2="104" stroke="#F6C453" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7" opacity="0.85"/>
     <line x1="184" y1="120" x2="250" y2="114" stroke="#F6C453" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 7" opacity="0.85"/>
     <circle cx="274" cy="104" r="15" fill="#277DA1"/>
     <path d="M264 96 Q272 90 278 98 Q274 106 266 104 Z" fill="#81B29A"/>
     <path d="M276 110 Q284 106 286 112 Q282 118 276 116 Z" fill="#81B29A"/>`,
    "#1D3557",
  ),
  relatedSlugs: ["why-venus-is-so-hot", "aurora-lights", "time-near-black-holes"],
  vocabulary: [
    {
      id: "nuclear-fusion",
      term: { en: "nuclear fusion", vi: "phản ứng nhiệt hạch" },
      explanation: {
        en: "When tiny atomic centres, called nuclei, crash together so hard that they join into a heavier nucleus and release energy.",
        vi: "Khi những hạt nhân nguyên tử tí hon va vào nhau mạnh đến mức dính lại thành một hạt nhân nặng hơn và giải phóng năng lượng.",
      },
    },
    {
      id: "proton-proton-chain",
      term: { en: "proton–proton chain", vi: "chuỗi proton–proton" },
      explanation: {
        en: "The main set of fusion steps in the Sun's core. It turns four hydrogen nuclei into one helium nucleus.",
        vi: "Chuỗi các bước nhiệt hạch chính trong lõi Mặt Trời, biến bốn hạt nhân hydro thành một hạt nhân heli.",
      },
    },
    {
      id: "radiative-zone",
      term: { en: "radiative zone", vi: "vùng bức xạ" },
      explanation: {
        en: "The thick layer around the core where energy creeps outward as light, absorbed and given off again countless times.",
        vi: "Lớp dày bao quanh lõi, nơi năng lượng nhích dần ra ngoài dưới dạng ánh sáng, bị hấp thụ rồi phát ra lại vô số lần.",
      },
    },
    {
      id: "photosphere",
      term: { en: "photosphere", vi: "quang quyển" },
      explanation: {
        en: "The Sun's visible surface, at about 5,500 °C. It is the layer that sunlight escapes from into space.",
        vi: "Bề mặt nhìn thấy được của Mặt Trời, nóng khoảng 5.500 °C. Ánh nắng thoát ra không gian từ lớp này.",
      },
    },
    {
      id: "neutrino",
      term: { en: "neutrino", vi: "hạt neutrino" },
      explanation: {
        en: "A tiny, almost massless particle made by fusion. It flies straight out of the Sun and passes through Earth almost untouched.",
        vi: "Một hạt cực nhỏ, khối lượng gần như bằng không, sinh ra từ phản ứng nhiệt hạch. Nó bay thẳng ra khỏi Mặt Trời và xuyên qua Trái Đất gần như không bị cản.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The Sun is a giant fire, burning like a huge lump of coal.",
      reality:
        "Fire needs oxygen, and a Sun made of coal would have burned out within a few thousand years. The Sun shines because of nuclear fusion: in its core, hydrogen nuclei join to make helium, and a tiny amount of mass turns into a huge amount of energy.",
    },
    vi: {
      myth: "Mặt Trời là một đám lửa khổng lồ, cháy như một cục than đá to.",
      reality:
        "Lửa cần oxy, và nếu Mặt Trời làm bằng than đá thì nó đã cháy hết chỉ sau vài nghìn năm. Mặt Trời sáng nhờ phản ứng nhiệt hạch: trong lõi, các hạt nhân hydro kết hợp thành heli, và một chút xíu khối lượng biến thành một lượng năng lượng khổng lồ.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how long does sunlight take to travel from the Sun to Earth?",
      choices: ["It arrives instantly", "About 8 minutes", "About one whole day"],
      correctIndex: 1,
      explanation:
        "Light is the fastest thing there is, but the Sun is about 150 million kilometres away, so sunlight takes about 8 minutes and 20 seconds to reach us.",
    },
    vi: {
      question: "Đoán trước: ánh nắng đi từ Mặt Trời tới Trái Đất mất bao lâu?",
      choices: ["Tới ngay lập tức", "Khoảng 8 phút", "Khoảng một ngày"],
      correctIndex: 1,
      explanation:
        "Ánh sáng nhanh nhất trong mọi thứ, nhưng Mặt Trời ở cách ta khoảng 150 triệu kilômét, nên ánh nắng phải mất chừng 8 phút 20 giây mới tới nơi.",
    },
  },
  coReadPrompts: {
    en: [
      "The sunshine on your skin left the Sun about 8 minutes ago. What were you doing 8 minutes ago?",
      "Why do you think people long ago guessed the Sun was burning like a fire?",
      "What would life on Earth be like if the Sun stopped shining?",
    ],
    vi: [
      "Tia nắng đang chiếu lên da con đã rời Mặt Trời từ khoảng 8 phút trước. Tám phút trước con đang làm gì?",
      "Theo con, vì sao người xưa đoán Mặt Trời cháy giống như lửa?",
      "Nếu Mặt Trời ngừng chiếu sáng, cuộc sống trên Trái Đất sẽ ra sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does the Sun shine?",
        dek: "Deep inside the Sun, tiny bits of hydrogen squeeze together and turn into light and heat.",
        body: "The Sun is a star. It is a giant ball of super hot gas, so big that more than a million Earths could fit inside it. Its middle, called the core, is about 15 million degrees. That is far hotter than any oven or volcano.\n\nIn the core, the tiniest bits of hydrogen, the Sun's main fuel, crash together so hard that they stick. When they join, they become a different gas called helium, and a tiny bit of matter turns into a burst of energy. Scientists call this fusion. It happens more times every second than anyone could ever count. The energy slowly works its way out, and at last it shines from the Sun's surface as light and warmth.\n\nThat light zooms across space and reaches us in about 8 minutes. So the sunshine on your face left the Sun 8 minutes ago! The Sun is so bright that it can hurt your eyes. Never look straight at it, not even with sunglasses.",
        keyTakeaways: [
          "The Sun is a star, a giant ball of very hot gas.",
          "In its core, hydrogen joins together to make helium and gives off energy.",
          "Sunlight takes about 8 minutes to reach us, and we must never look straight at the Sun.",
        ],
        didYouKnow:
          "The Sun is about 4.6 billion years old, and scientists think it has enough fuel to keep shining for about 5 billion more years.",
        quiz: {
          question: "What happens in the Sun's core to make its energy?",
          choices: [
            "Tiny bits of hydrogen join together to make helium",
            "Giant piles of coal burn",
            "Lightning strikes over and over",
          ],
          correctIndex: 0,
          explanation:
            "Hydrogen squeezes together into helium. This is called fusion, and it gives off the energy that becomes sunlight.",
        },
        previewQuestion: "Guess: is the Sun a big fire, or something else?",
        tryAtHome: {
          title: "See the Sun safely with a pinhole",
          materials: [
            "A grown-up",
            "Two pieces of white card",
            "A paper hole punch, or a kitchen colander",
          ],
          steps: [
            "Ask a grown-up to punch one small hole near the middle of one card.",
            "Go outside on a sunny day and stand with your back to the Sun. Never turn around to look at the Sun itself.",
            "Hold the card with the hole up high so sunlight shines through it onto the second card. Move the cards apart until you see a small bright circle. That circle is a picture of the Sun!",
            "No cards? Hold a colander above the ground and look for lots of tiny round suns in its shadow.",
          ],
        },
      },
      explorer: {
        title: "Fusion: how the Sun turns mass into light",
        dek: "In the Sun's core, four protons become one helium nucleus, and the tiny bit of mass that goes missing becomes sunlight.",
        body: "The Sun is a ball of mostly hydrogen and helium, about 109 times wider than Earth. Its own enormous weight squeezes its centre, the core, until it reaches about 15 million °C and is packed more than ten times denser than lead.\n\nIn the core, hydrogen nuclei, which are single protons, race around and smash into each other. Protons all carry a positive charge, so they normally push each other away. In the heat and crush of the core, a few get close enough to fuse anyway. Through a series of steps called the proton–proton chain, four protons end up as one helium nucleus. The helium weighs a little less than the four protons did. That missing mass, about 0.7 percent, becomes energy, as Einstein's equation E = mc² describes. The letter c stands for the speed of light, a gigantic number, so a little mass makes a lot of energy. Every second, the Sun turns about 4 million tonnes of mass into energy.\n\nThat energy does not rush out. It bounces around inside the Sun for thousands of years or more, then rides huge currents of hot, rising gas to the surface. From the visible surface, at about 5,500 °C, light streams into space and reaches Earth in about 8 minutes and 20 seconds.",
        keyTakeaways: [
          "The Sun's core is about 15 million °C and squeezed denser than lead.",
          "Four protons fuse into one helium nucleus, and about 0.7 percent of their mass becomes energy.",
          "Energy takes thousands of years or more to leave the Sun, but only about 8 minutes to reach Earth.",
        ],
        didYouKnow:
          "The Sun holds about 99.8 percent of all the mass in the solar system. All the planets, moons, and asteroids together make up the rest.",
        quiz: {
          question: "Where does the energy from fusion come from?",
          choices: [
            "Oxygen burning in the core",
            "A tiny amount of mass turned into energy",
            "Heat left over from lightning",
          ],
          correctIndex: 1,
          explanation:
            "The helium made by fusion weighs slightly less than the protons that formed it. That lost mass becomes energy, following E = mc².",
        },
        previewQuestion: "How can losing a tiny bit of mass light up the whole solar system?",
        tryAtHome: {
          title: "Sun and Earth scale walk",
          materials: [
            "A ball about 10 centimetres wide",
            "A sticky note with a dot about 1 millimetre wide",
            "A tape measure",
            "A timer",
          ],
          steps: [
            "Put the ball on the ground outside or in a long hallway. It is your Sun.",
            "Measure about 11 metres away and stick the note there. The tiny dot is Earth at the same scale.",
            "Set a timer for 8 minutes and 20 seconds. That is how long real sunlight takes to cross that gap. Walk back and forth between Sun and Earth until it rings.",
          ],
        },
      },
      adult: {
        title: "From a coal-fire puzzle to fusion: how the Sun really shines",
        dek: "Nineteenth-century physics could not explain the Sun's long life. Nuclear fusion can, and its energy takes a very long route out.",
        body: "In the 19th century the Sun's power was a genuine puzzle. If it were a lump of coal burning in oxygen, it would have burned out within a few thousand years. Hermann von Helmholtz and Lord Kelvin proposed instead that the Sun was slowly shrinking under its own gravity and turning that energy into heat. That could last tens of millions of years, which seemed generous until geologists, and Charles Darwin, argued that Earth's history needed far longer. The answer came in the 20th century. In 1920 Arthur Eddington suggested that the Sun fuses hydrogen into helium, and in 1939 Hans Bethe worked out how the reactions proceed.\n\nThe core, roughly the inner quarter of the Sun's radius, sits at about 15 million °C. There, hydrogen nuclei fuse into helium through the proton–proton chain. Four protons become one helium nucleus, and about 0.7 percent of their mass is released as energy. Each second the Sun fuses roughly 600 million tonnes of hydrogen, and about 4 million tonnes of mass become energy. That sounds alarming, but the Sun is so massive that in 4.6 billion years it has lost only a few hundredths of a percent of its mass this way.\n\nThe energy leaves slowly. In the radiative zone, light is absorbed and re-emitted countless times, each time heading off in a random direction. Estimates of how long this journey takes vary widely, from thousands to more than a hundred thousand years. In the outer third of the Sun, the gas churns like a pot of boiling soup, carrying heat upward in rising cells. At the visible surface, the photosphere, at about 5,500 °C, light finally streams freely. It crosses about 150 million kilometres and reaches Earth in about 8 minutes and 20 seconds.\n\nThe Sun is a middle-aged star. It is about 4.6 billion years old and has roughly 5 billion years of core hydrogen left, after which it is expected to swell into a red giant. It is also brightening very slowly, by something like 10 percent every billion years.\n\nOne practical note. The Sun is never safe to stare at, including during a partial eclipse. Ordinary sunglasses do not protect your eyes. Use certified solar viewing glasses, or project the Sun's image through a pinhole.",
        keyTakeaways: [
          "Burning and gravitational shrinking could not explain the Sun's age. Hydrogen fusion can.",
          "The Sun turns about 4 million tonnes of mass into energy each second, a tiny fraction of its total.",
          "Energy wanders out for thousands of years or more, then sunlight reaches Earth in about 8 minutes 20 seconds.",
        ],
        didYouKnow:
          "Litre for litre, your body makes more heat than the Sun's core does. The Sun is bright because its core is so huge, not because each bit burns fiercely.",
        quiz: {
          question: "Why did 19th-century scientists struggle to explain the Sun?",
          choices: [
            "They thought the Sun was much smaller than the Moon",
            "They could not measure the Sun's temperature at all",
            "Neither burning nor gravitational shrinking could keep it shining for billions of years",
          ],
          correctIndex: 2,
          explanation:
            "Coal would last only thousands of years and shrinking only tens of millions. Nuclear fusion was needed to explain a Sun billions of years old.",
        },
        previewQuestion: "If the Sun is not burning like coal, what keeps it shining for billions of years?",
      },
      deep_dive: {
        title: "Tunnelling protons and ghostly neutrinos",
        dek: "Quantum mechanics lets the Sun's protons fuse at all, and neutrinos from the core let us check that the theory is right.",
        body: "By everyday standards the Sun's core is fiercely hot, but for fusion it is surprisingly cold. At about 15 million °C, the typical energy of a proton is hundreds of times too small to climb over the electric repulsion between two positive charges, the Coulomb barrier. Classically, almost no fusion should happen. The way through is quantum tunnelling, first worked out for radioactive decay by George Gamow in 1928. A proton has a small but real probability of appearing on the far side of the barrier without ever having enough energy to cross it. Fusion in the Sun happens mostly in a narrow band of energies, where tunnelling is likely enough and fast-moving protons are still common enough.\n\nEven then, the first step of the proton–proton chain is extraordinarily slow. Two protons must not only meet but also, during their brief encounter, have one of them turn into a neutron through the weak nuclear force, making deuterium, a positron, and a neutrino. A given proton in the core waits on the order of billions of years for this to happen. That bottleneck is why the Sun burns steadily for billions of years instead of exploding. The later steps are quick. Overall each helium-4 nucleus releases about 26.7 MeV. A second route, the CNO cycle, uses carbon, nitrogen, and oxygen as catalysts and supplies roughly 1 percent of the Sun's energy.\n\nPhotons born in the core do not travel far. In the radiative zone they are absorbed and re-emitted constantly, so energy diffuses outward in a random walk. How long that takes depends on the opacity model, and published estimates run from thousands of years to well over a hundred thousand. Above about 70 percent of the radius, convection takes over, and the boiling pattern we see on the photosphere marks its tops.\n\nNeutrinos skip all that. They carry about 2 percent of the fusion energy and leave the Sun in about two seconds. Around 65 billion pass through each square centimetre of your body every second. Starting in the late 1960s, Raymond Davis caught a few of them in a huge tank of dry-cleaning fluid deep underground and found only about a third of the predicted number. For three decades this solar neutrino problem was blamed on either the solar models or the experiments. The answer turned out to be the neutrinos themselves. They come in three types and change between them in flight, an effect called neutrino oscillation, which requires them to have mass. Around 2001 and 2002 the Sudbury Neutrino Observatory in Canada measured all types together and found the total matched the solar models. Nobel Prizes followed in 2002 and 2015. In 2020 the Borexino experiment reported the first detection of neutrinos from the CNO cycle.\n\nNot everything fits. Newer measurements of the Sun's chemical makeup, taken from its spectrum, have at times disagreed with the interior structure inferred from helioseismology, the study of the Sun's vibrations. This solar abundance problem has narrowed but is not fully settled.",
        keyTakeaways: [
          "Protons fuse only because quantum tunnelling lets them slip through the Coulomb barrier.",
          "A slow weak-force step makes the Sun burn steadily, and energy takes thousands of years or more to random-walk out.",
          "Missing solar neutrinos revealed neutrino oscillation, and solar models now match neutrino counts well.",
        ],
        didYouKnow:
          "Neutrino detectors work through rock, so they record solar neutrinos at night too, after the particles have passed straight through the whole Earth.",
        quiz: {
          question: "What solved the solar neutrino problem?",
          choices: [
            "Neutrinos change type on the way to Earth, so early detectors missed many",
            "The Sun turned out to be cooler than expected",
            "Fusion in the core had temporarily slowed down",
          ],
          correctIndex: 0,
          explanation:
            "Early detectors saw only one type. Neutrino oscillation turns some into other types, and measuring all types together matched the predictions.",
        },
        previewQuestion: "How can protons fuse when they do not have enough energy to touch?",
        openQuestions: [
          "Why do some measurements of the Sun's chemical makeup clash with what helioseismology reveals about its interior?",
          "How much do the proton–proton chain and the CNO cycle each contribute, and what can future neutrino detectors tell us about the core's composition?",
          "How long does energy really take to escape the radiative zone, and how sensitive is the answer to opacity models?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao Mặt Trời chiếu sáng?",
        dek: "Sâu bên trong Mặt Trời, những hạt hydro bé tí ép chặt vào nhau và biến thành ánh sáng cùng hơi ấm.",
        body: "Mặt Trời là một ngôi sao. Đó là một quả cầu khí nóng rực khổng lồ, to đến mức hơn một triệu Trái Đất mới lấp đầy được. Phần giữa của nó gọi là lõi, nóng tới khoảng 15 triệu độ. Nóng hơn mọi cái lò hay ngọn núi lửa rất, rất nhiều.\n\nTrong lõi, những hạt hydro bé xíu, thứ nhiên liệu chính của Mặt Trời, va vào nhau mạnh đến nỗi dính chặt lại. Khi dính vào nhau, chúng thành một chất khí khác tên là heli, và một chút xíu vật chất biến thành một luồng năng lượng. Các nhà khoa học gọi đó là phản ứng nhiệt hạch. Mỗi giây nó xảy ra nhiều lần đến mức không ai đếm xuể. Năng lượng ấy chậm rãi tìm đường ra ngoài, rồi cuối cùng tỏa ra từ bề mặt Mặt Trời thành ánh sáng và hơi ấm.\n\nÁnh sáng đó bay vèo qua không gian và tới chỗ mình sau khoảng 8 phút. Vậy là tia nắng trên má con đã rời Mặt Trời từ 8 phút trước đấy! Mặt Trời sáng tới mức có thể làm hỏng mắt. Con đừng bao giờ nhìn thẳng vào nó nhé, kể cả khi đeo kính râm.",
        keyTakeaways: [
          "Mặt Trời là một ngôi sao, một quả cầu khí cực nóng khổng lồ.",
          "Trong lõi, hydro kết hợp thành heli và tỏa ra năng lượng.",
          "Ánh nắng mất khoảng 8 phút mới tới chỗ mình, và mình không bao giờ được nhìn thẳng vào Mặt Trời.",
        ],
        didYouKnow:
          "Mặt Trời đã khoảng 4,6 tỷ tuổi, và các nhà khoa học cho rằng nó còn đủ nhiên liệu để chiếu sáng thêm chừng 5 tỷ năm nữa.",
        quiz: {
          question: "Điều gì xảy ra trong lõi Mặt Trời để tạo ra năng lượng?",
          choices: [
            "Những hạt hydro bé tí kết hợp với nhau thành heli",
            "Những đống than khổng lồ bốc cháy",
            "Sấm sét đánh liên hồi",
          ],
          correctIndex: 0,
          explanation:
            "Hydro ép vào nhau thành heli. Đó là phản ứng nhiệt hạch, và nó tỏa ra năng lượng để rồi trở thành ánh nắng.",
        },
        previewQuestion: "Đoán xem: Mặt Trời là một đám lửa lớn, hay là thứ gì khác?",
        tryAtHome: {
          title: "Ngắm Mặt Trời an toàn qua lỗ nhỏ",
          materials: [
            "Một người lớn đi cùng",
            "Hai tấm bìa cứng màu trắng",
            "Một cái bấm lỗ giấy, hoặc một cái rổ nhựa có lỗ",
          ],
          steps: [
            "Nhờ người lớn bấm một lỗ nhỏ ở gần giữa một tấm bìa.",
            "Ra ngoài vào một ngày nắng và đứng quay lưng về phía Mặt Trời. Tuyệt đối không quay lại nhìn thẳng vào Mặt Trời nhé.",
            "Giơ tấm bìa có lỗ lên cao để nắng chiếu qua lỗ xuống tấm bìa thứ hai. Kéo hai tấm bìa xa nhau dần cho tới khi thấy một vòng tròn nhỏ sáng rõ. Vòng tròn ấy chính là hình Mặt Trời đó!",
            "Không có bìa thì sao? Con giơ cái rổ nhựa lên trên mặt đất và tìm thật nhiều Mặt Trời tí hon tròn tròn trong bóng rổ.",
          ],
        },
      },
      explorer: {
        title: "Nhiệt hạch: Mặt Trời biến khối lượng thành ánh sáng ra sao",
        dek: "Trong lõi Mặt Trời, bốn proton hợp thành một hạt nhân heli, và chút khối lượng hao hụt ấy trở thành ánh nắng.",
        body: "Mặt Trời là một quả cầu chủ yếu gồm hydro và heli, rộng gấp khoảng 109 lần Trái Đất. Chính sức nặng khủng khiếp của nó ép phần trung tâm, tức là lõi, tới mức nhiệt độ lên khoảng 15 triệu °C và vật chất đặc hơn chì tới hơn mười lần.\n\nTrong lõi, các hạt nhân hydro, mỗi hạt chỉ là một proton, lao đi tứ phía và va vào nhau. Proton nào cũng mang điện dương nên bình thường chúng đẩy nhau ra. Thế nhưng trong cái nóng và sức ép của lõi, vẫn có một số proton đến đủ gần để hợp nhất. Qua một loạt bước gọi là chuỗi proton–proton, bốn proton cuối cùng thành một hạt nhân heli. Hạt heli này nhẹ hơn tổng bốn proton ban đầu một chút. Phần khối lượng hụt đi, khoảng 0,7 phần trăm, biến thành năng lượng, đúng như phương trình E = mc² của Einstein. Chữ c là tốc độ ánh sáng, một con số khổng lồ, nên chỉ chút khối lượng thôi cũng cho ra rất nhiều năng lượng. Mỗi giây, Mặt Trời biến khoảng 4 triệu tấn khối lượng thành năng lượng.\n\nNăng lượng ấy không vội vã thoát ra. Nó loanh quanh bên trong Mặt Trời hàng nghìn năm hoặc lâu hơn nữa, rồi theo những dòng khí nóng khổng lồ cuộn lên bề mặt. Từ bề mặt nhìn thấy được, nóng khoảng 5.500 °C, ánh sáng tỏa vào không gian và tới Trái Đất sau chừng 8 phút 20 giây.",
        keyTakeaways: [
          "Lõi Mặt Trời nóng khoảng 15 triệu °C và bị nén đặc hơn cả chì.",
          "Bốn proton hợp thành một hạt nhân heli, và khoảng 0,7 phần trăm khối lượng của chúng biến thành năng lượng.",
          "Năng lượng mất hàng nghìn năm hoặc lâu hơn để ra khỏi Mặt Trời, nhưng chỉ khoảng 8 phút để tới Trái Đất.",
        ],
        didYouKnow:
          "Mặt Trời chiếm khoảng 99,8 phần trăm toàn bộ khối lượng của hệ Mặt Trời. Tất cả hành tinh, vệ tinh và tiểu hành tinh gộp lại chỉ là phần còn lại.",
        quiz: {
          question: "Năng lượng của phản ứng nhiệt hạch đến từ đâu?",
          choices: [
            "Oxy cháy trong lõi",
            "Một lượng khối lượng rất nhỏ biến thành năng lượng",
            "Hơi nóng còn sót lại sau những tia sét",
          ],
          correctIndex: 1,
          explanation:
            "Hạt heli sinh ra từ nhiệt hạch nhẹ hơn một chút so với các proton tạo nên nó. Phần khối lượng mất đi biến thành năng lượng, theo E = mc².",
        },
        previewQuestion: "Mất đi một chút xíu khối lượng thì làm sao thắp sáng được cả hệ Mặt Trời?",
        tryAtHome: {
          title: "Đi bộ theo tỉ lệ Mặt Trời và Trái Đất",
          materials: [
            "Một quả bóng rộng khoảng 10 xăng-ti-mét",
            "Một tờ giấy nhớ có chấm tròn rộng khoảng 1 mi-li-mét",
            "Một cuộn thước dây",
            "Một đồng hồ hẹn giờ",
          ],
          steps: [
            "Đặt quả bóng xuống sân hoặc ở đầu một hành lang dài. Đó là Mặt Trời của con.",
            "Đo ra xa khoảng 11 mét rồi dán tờ giấy nhớ ở đó. Chấm tròn bé xíu chính là Trái Đất theo cùng tỉ lệ.",
            "Hẹn giờ 8 phút 20 giây, bằng thời gian ánh nắng thật đi hết khoảng cách ấy. Đi qua đi lại giữa Mặt Trời và Trái Đất cho tới khi chuông reo.",
          ],
        },
      },
      adult: {
        title: "Từ câu đố than đá đến nhiệt hạch: Mặt Trời thật sự chiếu sáng thế nào",
        dek: "Vật lý thế kỷ 19 không giải thích nổi vì sao Mặt Trời sống lâu đến vậy. Nhiệt hạch thì giải thích được, và năng lượng của nó phải đi một chặng đường rất dài.",
        body: "Vào thế kỷ 19, nguồn năng lượng của Mặt Trời là một câu đố thực sự. Nếu Mặt Trời là một cục than cháy trong oxy, nó đã tắt ngấm chỉ sau vài nghìn năm. Hermann von Helmholtz và Lord Kelvin đề xuất rằng Mặt Trời đang co lại rất chậm dưới sức hút của chính nó và biến năng lượng ấy thành nhiệt. Cách này có thể kéo dài hàng chục triệu năm, nghe đã rộng rãi, cho tới khi các nhà địa chất, cùng Charles Darwin, cho rằng lịch sử Trái Đất cần lâu hơn thế rất nhiều. Lời giải đến vào thế kỷ 20. Năm 1920, Arthur Eddington cho rằng Mặt Trời tổng hợp hydro thành heli, và năm 1939, Hans Bethe tìm ra các phản ứng ấy diễn ra cụ thể thế nào.\n\nLõi Mặt Trời, chiếm chừng một phần tư bán kính phía trong, nóng khoảng 15 triệu °C. Ở đó, các hạt nhân hydro hợp thành heli qua chuỗi proton–proton. Bốn proton thành một hạt nhân heli, và khoảng 0,7 phần trăm khối lượng của chúng được giải phóng thành năng lượng. Mỗi giây Mặt Trời đốt khoảng 600 triệu tấn hydro, và khoảng 4 triệu tấn khối lượng biến thành năng lượng. Nghe thì đáng lo, nhưng Mặt Trời nặng đến mức suốt 4,6 tỷ năm qua nó mới mất vài phần trăm của một phần trăm khối lượng theo cách này.\n\nNăng lượng thoát ra rất chậm. Trong vùng bức xạ, ánh sáng bị hấp thụ rồi phát ra lại vô số lần, mỗi lần lại đi theo một hướng ngẫu nhiên. Các ước tính về thời gian của hành trình này chênh nhau rất xa, từ vài nghìn năm đến hơn một trăm nghìn năm. Ở một phần ba bên ngoài của Mặt Trời, khí cuộn lên như nồi canh đang sôi, mang nhiệt đi lên theo từng ô đối lưu. Tới bề mặt nhìn thấy được, tức quang quyển, nóng khoảng 5.500 °C, ánh sáng mới tự do bay đi. Nó vượt qua chừng 150 triệu kilômét và tới Trái Đất sau khoảng 8 phút 20 giây.\n\nMặt Trời là một ngôi sao trung niên. Nó khoảng 4,6 tỷ tuổi và còn chừng 5 tỷ năm hydro trong lõi, sau đó được dự đoán sẽ phình to thành một sao khổng lồ đỏ. Nó cũng đang sáng dần lên rất chậm, cỡ khoảng 10 phần trăm sau mỗi tỷ năm.\n\nMột lưu ý thực tế. Nhìn chằm chằm vào Mặt Trời không bao giờ an toàn, kể cả khi đang có nhật thực một phần. Kính râm thông thường không bảo vệ được mắt. Hãy dùng kính ngắm Mặt Trời đạt chuẩn, hoặc chiếu hình Mặt Trời qua một lỗ nhỏ.",
        keyTakeaways: [
          "Sự cháy hay sự co lại vì hấp dẫn đều không giải thích được tuổi của Mặt Trời. Nhiệt hạch hydro thì giải thích được.",
          "Mỗi giây Mặt Trời biến khoảng 4 triệu tấn khối lượng thành năng lượng, chỉ là một phần cực nhỏ trong tổng khối lượng của nó.",
          "Năng lượng lang thang hàng nghìn năm hoặc lâu hơn mới ra tới ngoài, rồi ánh nắng tới Trái Đất sau khoảng 8 phút 20 giây.",
        ],
        didYouKnow:
          "Tính trên mỗi lít, cơ thể bạn tỏa nhiệt còn nhiều hơn lõi Mặt Trời. Mặt Trời sáng rực là nhờ lõi của nó quá khổng lồ, chứ không phải vì từng chút một cháy dữ dội.",
        quiz: {
          question: "Vì sao các nhà khoa học thế kỷ 19 bế tắc khi giải thích Mặt Trời?",
          choices: [
            "Họ nghĩ Mặt Trời nhỏ hơn Mặt Trăng rất nhiều",
            "Họ hoàn toàn không đo được nhiệt độ Mặt Trời",
            "Cả sự cháy lẫn sự co lại vì hấp dẫn đều không giữ cho nó sáng được hàng tỷ năm",
          ],
          correctIndex: 2,
          explanation:
            "Than đá chỉ cháy được vài nghìn năm, còn co lại chỉ đủ vài chục triệu năm. Phải cần đến nhiệt hạch mới giải thích được một Mặt Trời hàng tỷ tuổi.",
        },
        previewQuestion: "Nếu Mặt Trời không cháy như than, điều gì giữ cho nó sáng suốt hàng tỷ năm?",
      },
      deep_dive: {
        title: "Proton xuyên hầm và neutrino bóng ma",
        dek: "Cơ học lượng tử cho phép proton trong Mặt Trời hợp nhất, còn neutrino từ lõi giúp ta kiểm chứng lý thuyết ấy.",
        body: "Theo chuẩn đời thường, lõi Mặt Trời nóng khủng khiếp, nhưng với phản ứng nhiệt hạch thì nó lại lạnh đến bất ngờ. Ở khoảng 15 triệu °C, năng lượng điển hình của một proton nhỏ hơn hàng trăm lần mức cần để vượt qua lực đẩy điện giữa hai điện tích dương, gọi là hàng rào Coulomb. Theo vật lý cổ điển, gần như không có phản ứng nào xảy ra. Lối thoát là hiệu ứng đường hầm lượng tử, được George Gamow tìm ra năm 1928 khi giải thích hiện tượng phóng xạ. Một proton có xác suất nhỏ nhưng có thật để xuất hiện ở phía bên kia hàng rào mà chưa bao giờ có đủ năng lượng để vượt qua nó. Nhiệt hạch trong Mặt Trời chủ yếu diễn ra trong một dải năng lượng hẹp, nơi khả năng xuyên hầm đủ cao mà proton chạy nhanh vẫn còn đủ nhiều.\n\nNgay cả thế, bước đầu tiên của chuỗi proton–proton vẫn chậm lạ thường. Hai proton không chỉ phải gặp nhau, mà trong khoảnh khắc ngắn ngủi ấy, một hạt còn phải biến thành neutron nhờ lực hạt nhân yếu, tạo ra đơteri, một positron và một neutrino. Một proton trong lõi phải chờ cỡ hàng tỷ năm mới đến lượt. Nút thắt này khiến Mặt Trời cháy đều đặn suốt hàng tỷ năm thay vì bùng nổ. Các bước sau đó diễn ra nhanh. Tính chung, mỗi hạt nhân heli-4 giải phóng khoảng 26,7 MeV. Một con đường khác, chu trình CNO, dùng cacbon, nitơ và oxy làm chất xúc tác và đóng góp khoảng 1 phần trăm năng lượng Mặt Trời.\n\nPhoton sinh ra trong lõi không đi được xa. Trong vùng bức xạ, chúng liên tục bị hấp thụ và phát ra lại, nên năng lượng khuếch tán ra ngoài theo kiểu bước đi ngẫu nhiên. Mất bao lâu còn tùy mô hình độ chắn sáng, và các ước tính đã công bố trải từ vài nghìn năm tới hơn một trăm nghìn năm. Từ khoảng 70 phần trăm bán kính trở ra, đối lưu nắm quyền, và những hạt sôi lăn tăn ta thấy trên quang quyển chính là đỉnh các ô đối lưu ấy.\n\nNeutrino thì bỏ qua tất cả. Chúng mang khoảng 2 phần trăm năng lượng nhiệt hạch và rời Mặt Trời chỉ trong khoảng hai giây. Mỗi giây có chừng 65 tỷ neutrino xuyên qua mỗi xăng-ti-mét vuông cơ thể bạn. Từ cuối thập niên 1960, Raymond Davis bắt được vài hạt trong một bể dung dịch giặt khô khổng lồ đặt sâu dưới lòng đất, và chỉ thấy khoảng một phần ba con số dự đoán. Suốt ba thập kỷ, bài toán neutrino Mặt Trời này bị đổ cho mô hình Mặt Trời hoặc cho thí nghiệm. Hóa ra lời giải nằm ở chính neutrino. Chúng có ba loại và đổi loại trong lúc bay, gọi là dao động neutrino, điều chỉ xảy ra được nếu neutrino có khối lượng. Khoảng năm 2001 và 2002, Đài quan sát Neutrino Sudbury ở Canada đo cùng lúc cả ba loại và thấy tổng số khớp với mô hình Mặt Trời. Các giải Nobel năm 2002 và 2015 đã ghi nhận những khám phá này. Năm 2020, thí nghiệm Borexino công bố lần đầu phát hiện neutrino từ chu trình CNO.\n\nKhông phải mọi thứ đều khớp. Có lúc các phép đo mới về thành phần hóa học của Mặt Trời, lấy từ quang phổ, lại vênh với cấu trúc bên trong suy ra từ địa chấn học Mặt Trời, ngành nghiên cứu các dao động của Mặt Trời. Khoảng vênh của bài toán thành phần Mặt Trời này đã thu hẹp nhưng chưa khép lại hoàn toàn.",
        keyTakeaways: [
          "Proton hợp nhất được chỉ vì hiệu ứng đường hầm lượng tử cho chúng lách qua hàng rào Coulomb.",
          "Một bước chậm chạp do lực yếu chi phối giữ cho Mặt Trời cháy đều, còn năng lượng mất hàng nghìn năm hoặc hơn để bước ngẫu nhiên ra ngoài.",
          "Những neutrino bị thiếu đã hé lộ hiện tượng dao động neutrino, và nay mô hình Mặt Trời khớp tốt với số neutrino đo được.",
        ],
        didYouKnow:
          "Máy dò neutrino vẫn hoạt động xuyên qua đá, nên chúng ghi được neutrino Mặt Trời cả vào ban đêm, sau khi các hạt đã đi xuyên qua toàn bộ Trái Đất.",
        quiz: {
          question: "Điều gì đã giải quyết bài toán neutrino Mặt Trời?",
          choices: [
            "Neutrino đổi loại trên đường tới Trái Đất, nên các máy dò đầu tiên bỏ sót nhiều hạt",
            "Mặt Trời hóa ra nguội hơn dự kiến",
            "Phản ứng nhiệt hạch trong lõi tạm thời chậm lại",
          ],
          correctIndex: 0,
          explanation:
            "Các máy dò đầu tiên chỉ thấy được một loại. Dao động neutrino biến một phần thành các loại khác, và khi đo cả ba loại cùng lúc thì kết quả khớp dự đoán.",
        },
        previewQuestion: "Làm sao proton hợp nhất được khi chúng không đủ năng lượng để chạm vào nhau?",
        openQuestions: [
          "Vì sao một số phép đo thành phần hóa học của Mặt Trời lại vênh với những gì địa chấn học Mặt Trời cho biết về bên trong nó?",
          "Chuỗi proton–proton và chu trình CNO mỗi bên đóng góp bao nhiêu, và các máy dò neutrino tương lai sẽ cho ta biết gì về thành phần của lõi?",
          "Năng lượng thật sự mất bao lâu để thoát khỏi vùng bức xạ, và câu trả lời phụ thuộc nhạy đến đâu vào mô hình độ chắn sáng?",
        ],
      },
    },
  },
});
