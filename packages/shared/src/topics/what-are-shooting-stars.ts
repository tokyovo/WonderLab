import { defineTopic, svg } from "../define.ts";

export const whatAreShootingStars = defineTopic({
  slug: "what-are-shooting-stars",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="24" cy="22" r="1.6" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="62" cy="50" r="1.2" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="94" cy="18" r="1.8" fill="#F6C453"/>
     <circle cx="38" cy="88" r="1.3" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="104" cy="74" r="1.5" fill="#F4F1EA" opacity="0.8"/>
     <circle cx="168" cy="18" r="1.4" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="300" cy="44" r="1.6" fill="#F6C453"/>
     <circle cx="18" cy="118" r="1.2" fill="#F4F1EA" opacity="0.7"/>
     <circle cx="292" cy="116" r="1.3" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="182" cy="62" r="1.3" fill="#F4F1EA" opacity="0.7"/>
     <polygon points="212,34 118.3,48.5 117.7,43.5" fill="#F4A261" opacity="0.9"/>
     <circle cx="118" cy="46" r="3" fill="#F4F1EA"/>
     <polygon points="214,46 151.5,94 148.5,90" fill="#F6C453" opacity="0.9"/>
     <circle cx="150" cy="92" r="3.2" fill="#F4F1EA"/>
     <polygon points="226,56 198.8,114.9 195.2,113.1" fill="#F4E1C1" opacity="0.85"/>
     <circle cx="197" cy="114" r="2.6" fill="#F4F1EA"/>
     <polygon points="256,46 299.9,92.4 296.1,95.6" fill="#8FCBEF" opacity="0.9"/>
     <circle cx="298" cy="94" r="3.2" fill="#F4F1EA"/>
     <polygon points="246,24 276.8,9.6 275.2,6.4" fill="#E9C46A" opacity="0.85"/>
     <circle cx="276" cy="8" r="2" fill="#F4F1EA"/>
     <path d="M0 140 Q70 114 150 130 Q230 146 320 120 L320 200 L0 200 Z" fill="#355070"/>
     <path d="M0 170 Q100 142 200 154 Q270 160 320 152 L320 200 L0 200 Z" fill="#2B2D42"/>
     <polygon points="64,168 150,160 160,171 58,182" fill="#E07A5F"/>
     <path d="M78 168 Q78 140 92 138 Q106 140 106 166 Z" fill="#6D597A"/>
     <line x1="102" y1="146" x2="120" y2="120" stroke="#6D597A" stroke-width="5" stroke-linecap="round"/>
     <circle cx="121" cy="118" r="3" fill="#F4A261"/>
     <circle cx="92" cy="129" r="9" fill="#8C7A66"/>
     <path d="M120 166 Q120 150 130 148 Q140 150 140 164 Z" fill="#E9C46A"/>
     <circle cx="130" cy="141" r="7" fill="#C9844A"/>`,
    "#1D3557",
  ),
  relatedSlugs: ["aurora-lights", "how-do-rockets-launch", "why-saturn-has-flat-rings"],
  vocabulary: [
    {
      id: "meteoroid",
      term: { en: "meteoroid", vi: "thiên thạch" },
      explanation: {
        en: "A small piece of rock, metal, or dust traveling through space. Most are smaller than a pebble.",
        vi: "Một mẩu đá, kim loại hay bụi nhỏ đang bay trong không gian. Phần lớn còn nhỏ hơn một viên sỏi.",
      },
    },
    {
      id: "meteor",
      term: { en: "meteor", vi: "sao băng" },
      explanation: {
        en: "The streak of light you see when a meteoroid plunges into the air and burns up. It is the real name for a shooting star.",
        vi: "Vệt sáng ta thấy khi một thiên thạch lao vào bầu khí quyển và cháy rụi. Đó chính là tên khoa học của ngôi sao băng.",
      },
    },
    {
      id: "meteorite",
      term: { en: "meteorite", vi: "vẫn thạch" },
      explanation: {
        en: "A piece of space rock that survives the trip through the air and lands on the ground.",
        vi: "Mẩu đá từ vũ trụ sống sót qua chặng đường xuyên bầu khí quyển và rơi xuống mặt đất.",
      },
    },
    {
      id: "radiant",
      term: { en: "radiant", vi: "điểm phát xạ" },
      explanation: {
        en: "The spot in the sky that the meteors of a shower seem to fly out from. Showers are named after the constellation it sits in.",
        vi: "Điểm trên bầu trời mà các sao băng trong một trận mưa sao băng dường như bay ra từ đó. Mưa sao băng được đặt tên theo chòm sao chứa điểm này.",
      },
    },
    {
      id: "ablation",
      term: { en: "ablation", vi: "sự bào mòn nhiệt" },
      explanation: {
        en: "The way a meteoroid loses material as its surface heats up and its atoms boil away into the air.",
        vi: "Quá trình thiên thạch mất dần vật chất khi bề mặt nóng lên và các nguyên tử của nó bốc hơi vào không khí.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A shooting star is a star falling out of the sky.",
      reality:
        "A shooting star is a meteor: a speck of space dust or rock, often no bigger than a grain of sand, burning up about 100 kilometers above the ground. Real stars are suns, so far away that their light takes years to reach us, and none of them can fall to Earth.",
    },
    vi: {
      myth: "Sao băng là một ngôi sao rơi khỏi bầu trời.",
      reality:
        "Sao băng là một mẩu bụi hay đá từ vũ trụ, thường chỉ cỡ hạt cát, bốc cháy ở độ cao khoảng 100 kilômét. Những ngôi sao thật là các Mặt Trời ở xa đến mức ánh sáng của chúng phải đi nhiều năm mới tới được chúng ta, và không ngôi sao nào có thể rơi xuống Trái Đất.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how big is the space speck that makes a typical shooting star?",
      choices: [
        "About the size of a car",
        "About the size of a house",
        "Often about the size of a grain of sand or a small pebble",
      ],
      correctIndex: 2,
      explanation:
        "Most shooting stars come from grains of sand or small pebbles. They glow so brightly because they hit the air at tens of kilometers per second.",
    },
    vi: {
      question: "Đoán trước: mẩu vật từ vũ trụ tạo nên một vệt sao băng thông thường to cỡ nào?",
      choices: ["To cỡ một chiếc ô tô", "To cỡ một ngôi nhà", "Thường chỉ cỡ hạt cát hay viên sỏi nhỏ"],
      correctIndex: 2,
      explanation:
        "Phần lớn sao băng sinh ra từ những hạt cát hay viên sỏi nhỏ. Chúng sáng rực như vậy là vì lao vào không khí với tốc độ hàng chục kilômét mỗi giây.",
    },
  },
  coReadPrompts: {
    en: [
      "If you saw a shooting star tonight, what would you wish for?",
      "Why do you think most shooting stars never reach the ground?",
      "Where near your home could you find a sky dark enough to watch for meteors?",
    ],
    vi: [
      "Nếu tối nay con thấy một ngôi sao băng, con sẽ ước điều gì?",
      "Theo con, vì sao phần lớn sao băng không bao giờ rơi được tới mặt đất?",
      "Quanh nhà mình, chỗ nào có bầu trời đủ tối để ngồi ngắm sao băng?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What are shooting stars?",
        dek: "A shooting star is not a star. It is a tiny speck from space that glows as it zooms into the air.",
        body: "On a dark night, you might see a quick streak of light zip across the sky and vanish. People call it a shooting star. But it is not a star at all! Real stars are giant balls of hot, glowing gas, very far away. They never fall down.\n\nA shooting star is really a tiny bit of space rock or dust, often no bigger than a grain of sand. Earth runs into it as both zoom through space. The speck hits the air high above us, far faster than a rocket. It smashes into the air so hard that the speck and the air around it get super hot and glow. In about a second, the speck is all gone. Scientists call that flash of light a meteor.\n\nOn some nights each year, you can see lots of meteors. That is called a meteor shower. All you need is a dark sky, a grown-up, and some patience.",
        keyTakeaways: [
          "A shooting star is a tiny bit of space rock or dust, not a star.",
          "It glows because it smashes into the air very, very fast.",
          "Most shooting stars burn up completely high in the sky.",
        ],
        didYouKnow:
          "Shooting stars usually light up about 100 kilometers above the ground. That is about ten times higher than big airplanes fly.",
        quiz: {
          question: "What is a shooting star really?",
          choices: [
            "A tiny bit of space rock or dust glowing in the air",
            "A star falling down to Earth",
            "A firework far away",
          ],
          correctIndex: 0,
          explanation:
            "A shooting star is a speck from space that gets so hot as it rushes into the air that it glows and burns up.",
        },
        previewQuestion: "Guess: is a shooting star really a star?",
        tryAtHome: {
          title: "Meteor-spotting night",
          materials: ["A grown-up", "A blanket", "Warm clothes", "Paper and a pencil"],
          steps: [
            "With a grown-up, find a safe, dark place away from streetlights, like a garden, a rooftop with a railing, or a countryside field.",
            "Lie on the blanket and look at a big patch of sky. Put screens away and wait about 20 minutes while your eyes get used to the dark.",
            "Each time you see a shooting star, draw a tally mark. Who spotted more, you or your grown-up?",
          ],
        },
      },
      explorer: {
        title: "Meteoroid, meteor, meteorite: one speck, three names",
        dek: "A grain of space dust hits the air at up to 72 kilometers per second, and the crash makes a streak of light.",
        body: "Space is full of small bits of rock, metal, and dust. While one is drifting through space, it is called a meteoroid. Most are smaller than a pebble, and many are as small as grains of sand. When Earth sweeps into one, it enters the air at somewhere between about 11 and 72 kilometers per second. Even the slowest is far faster than a rifle bullet.\n\nAt that speed, the meteoroid rams into air molecules again and again, and bigger ones squash a cushion of air in front of them. Its surface heats to thousands of degrees, and its atoms boil off. The hot atoms crash into the air and knock electrons loose, and both the air and the meteoroid's atoms give off light. That glowing streak, usually between about 80 and 120 kilometers up, is a meteor. Friction is part of the story, but the main heating comes from these violent collisions.\n\nNearly all meteoroids burn up completely. A rare large, strong one may survive, slow down, and land. The piece on the ground is a meteorite. Unusually bright meteors are called fireballs, and very bright ones, especially those that explode, are often called bolides.\n\nMeteor colors can hint at what the speck is made of. Sodium tends to glow yellow-orange and magnesium blue-green, while glowing air adds red. Color is only a clue, because speed and height change it too.",
        keyTakeaways: [
          "A meteoroid is the speck in space, a meteor is the streak of light, and a meteorite is a piece that lands.",
          "Meteoroids hit the air at about 11 to 72 kilometers per second and glow mostly from violent collisions with air.",
          "Nearly all meteoroids burn up completely between about 80 and 120 kilometers up.",
        ],
        didYouKnow:
          "A bright meteor can leave a faint glowing trail, called a train, that hangs in the sky for seconds or even minutes and twists in the high winds.",
        quiz: {
          question: "What do we call a space rock that survives and lands on the ground?",
          choices: ["A meteor", "A meteoroid", "A meteorite"],
          correctIndex: 2,
          explanation:
            "It is a meteoroid in space, a meteor while it glows in the air, and a meteorite once it reaches the ground.",
        },
        previewQuestion: "If a meteor is not a star, where does its light come from?",
        tryAtHome: {
          title: "Squash air and feel it warm up",
          materials: ["A bicycle pump", "A bike tire or ball that needs air", "Your hands"],
          steps: [
            "Rub your palms together fast for ten seconds. That warmth comes from friction.",
            "Pump the tire or ball with about 20 quick strokes, then gently touch the bottom of the pump. It feels warm.",
            "Much of that warmth comes from squashing air, not rubbing. A meteoroid squashes air thousands of times harder, enough to make it glow.",
          ],
        },
      },
      adult: {
        title: "Shooting stars, meteor showers, and how to watch them",
        dek: "A meteor is a grain of comet or asteroid debris burning up high overhead, and showers return on the same dates every year.",
        body: "A shooting star is a meteor, the light made when a meteoroid, usually somewhere between a sand grain and a pebble in size, enters the atmosphere at roughly 11 to 72 kilometers per second. At those speeds each kilogram carries many times the energy of a kilogram of explosive. The grain slams into air molecules, its surface vaporises, and the stripped-off atoms and the air around them are excited and ionised. They glow as they settle back, mostly between about 80 and 120 kilometers up. Almost every meteoroid is gone within a second or two. Rarely, a larger and stronger body survives as a meteorite. Very bright meteors are called fireballs, and the brightest, especially those that explode, are often called bolides. In 2013 a rock around 20 meters across burst over Chelyabinsk in Russia, and its shock wave shattered windows across the city.\n\nOn any dark night you may see a few random meteors an hour. Meteor showers are different. A comet sheds dust each time it passes the Sun, and the dust spreads along its orbit. Where that orbit crosses Earth's, Earth plows through the debris on the same dates every year. The Perseids peak around 12 to 13 August and come from comet Swift–Tuttle. The Geminids peak around 13 to 14 December and come from 3200 Phaethon, an object that looks more like an asteroid than a comet. Because the grains in a shower travel on parallel paths, perspective makes them seem to fly out from one point, the radiant, the same way railway tracks seem to meet in the distance.\n\nHow much material arrives overall is uncertain. Most of it is dust too fine to see, and published estimates range from a few tonnes to more than a hundred tonnes a day, with tens of tonnes a common middle figure.\n\nWatching needs no telescope, which would only shrink your view. Find a dark place, lie back, and give your eyes about 20 minutes to adapt, away from phone screens. After midnight is often better, because your side of Earth then faces forward along its orbit and meets more debris head-on, like the front windscreen of a moving car catching more raindrops than the rear one. In Vietnam, many people still make a wish on a sao băng. A dark countryside or highland sky, far from city lights, gives you the best chance to see one.",
        keyTakeaways: [
          "Meteors are sand- to pebble-sized debris glowing as it vaporises about 80 to 120 kilometers up.",
          "Showers return on fixed dates because Earth crosses a comet's debris trail, and perspective creates the radiant.",
          "Watch from a dark place with no telescope, let your eyes adapt, and try after midnight.",
        ],
        didYouKnow:
          "Comet Swift–Tuttle, the source of the Perseids, has a nucleus about 26 kilometers across and returns roughly every 133 years. It last passed the Sun in 1992.",
        quiz: {
          question: "Why do meteor showers return on about the same dates each year?",
          choices: [
            "The Moon pulls meteors toward Earth on those nights",
            "Earth crosses the same comet debris trail at the same point in its orbit",
            "Stars shed more dust in certain seasons",
          ],
          correctIndex: 1,
          explanation:
            "A shower's debris lies along a comet's orbit. Earth reaches that crossing point at the same time each year.",
        },
        previewQuestion: "Why do the meteors in a shower all seem to come from one spot?",
      },
      deep_dive: {
        title: "Ablation, ionisation, and the dust Earth sweeps up",
        dek: "Meteor physics turns a grain's kinetic energy into light and plasma, but how much matter Earth collects is still argued.",
        body: "A meteoroid arrives at 11 to 72 kilometers per second, between Earth's escape speed and the sum of Earth's orbital speed and the solar escape speed at our distance. Kinetic energy per kilogram therefore runs from about 60 megajoules to over 2,500, roughly 15 to 600 times the energy in a kilogram of TNT. High in the atmosphere, a millimeter-sized grain is smaller than the distance air molecules travel between collisions, so molecules strike its surface one by one with no shock wave. Lower down, or for larger bodies, a compressed shock layer forms in front of the object. Either way, the surface heats to around 2,000 °C or more within a fraction of a second and material is removed by ablation: melting, boiling, and sputtering of atoms.\n\nThe ablated atoms still move at nearly the meteoroid's speed, and their collisions with air excite and ionise both themselves and the air. Most visible light is line emission as electrons fall back, from metals such as iron, magnesium, sodium, and calcium, plus nitrogen and oxygen. Spectra can therefore hint at composition, though temperature and speed shape them too. Only a small fraction of the lost kinetic energy becomes visible light. This luminous efficiency is poorly constrained and depends on speed, so masses inferred from brightness carry large uncertainties. The ionised trail reflects radio waves, which lets radar count meteors by day. Radar revealed daytime showers such as the June Arietids, which are hard to see by eye.\n\nShowers trace debris streams. Comets release dust at low speed relative to the nucleus, so each return lays down a narrow trail that planets then nudge and spread. Modelling individual trails has made it possible to forecast many outbursts, including the Leonid storms around the turn of the millennium, with impressive timing. The Geminids are an awkward case. Their parent, 3200 Phaethon, is a rocky object a few kilometers across that passes very close to the Sun and shows only weak activity there. Recent analyses of spacecraft images suggest its small tail near the Sun is mainly glowing sodium rather than dust, which makes the massive Geminid stream harder to explain. A past breakup or an earlier phase as an active comet are leading ideas.\n\nThe total influx is the biggest open number. Radar counts, spacecraft dust detectors, micrometeorites collected from Antarctic snow, and the metal layers that meteors leave about 80 to 105 kilometers up all constrain it, but they yield estimates from a few tonnes to hundreds of tonnes per day. The methods sample different sizes, and each leans on uncertain conversions such as luminous efficiency, so the disagreement has not been settled.",
        keyTakeaways: [
          "Entry speeds of 11 to 72 kilometers per second give each kilogram 15 to 600 times the energy of TNT, driving rapid ablation.",
          "Meteor light comes mostly from excited metal and air atoms, but low, uncertain luminous efficiency makes mass estimates rough.",
          "Trail models forecast shower outbursts, yet Phaethon's stream and Earth's total dust influx remain unresolved.",
        ],
        didYouKnow:
          "Large telescopes shine lasers at a layer of sodium atoms about 90 kilometers up, left behind by burning meteors, to make artificial guide stars that help them correct for air turbulence.",
        quiz: {
          question: "Why are meteoroid masses estimated from brightness so uncertain?",
          choices: [
            "Only a small, poorly known fraction of the kinetic energy becomes visible light",
            "Meteors are too fast for cameras to record",
            "Every meteoroid is made of pure iron",
          ],
          correctIndex: 0,
          explanation:
            "Brightness has to be converted to mass using the luminous efficiency, which is small, depends on speed, and is not well measured.",
        },
        previewQuestion: "How does a grain of dust turn into a glowing streak of plasma?",
        openQuestions: [
          "How much extraterrestrial material really reaches Earth each day, and why do radar, dust detectors, and Antarctic collections disagree?",
          "What is 3200 Phaethon, and how did it produce a stream as massive as the Geminids?",
          "Do some fireballs really make sounds heard at the same moment they are seen, and if so, how?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Sao băng là gì?",
        dek: "Sao băng không phải là ngôi sao. Đó là một mẩu bụi nhỏ xíu từ vũ trụ phát sáng khi lao vào bầu trời.",
        body: "Vào một đêm thật tối, có khi bạn sẽ thấy một vệt sáng vụt qua bầu trời rồi tắt ngấm. Mọi người gọi đó là sao băng. Nhưng thật ra nó chẳng phải ngôi sao đâu! Những ngôi sao thật là những quả cầu khí nóng rực khổng lồ, ở xa ơi là xa. Chúng không bao giờ rơi xuống cả.\n\nSao băng thật ra là một mẩu đá hay hạt bụi nhỏ xíu từ vũ trụ, nhiều khi chỉ bé bằng hạt cát. Trái Đất và mẩu bụi ấy cùng lao vun vút trong không gian rồi đâm sầm vào nhau. Mẩu bụi lao vào lớp không khí trên cao, nhanh hơn tên lửa rất nhiều. Nó húc vào không khí mạnh đến nỗi cả mẩu bụi lẫn không khí xung quanh nóng rực lên và phát sáng. Chỉ chừng một giây, mẩu bụi đã biến mất. Các nhà khoa học gọi vệt sáng ấy là sao băng.\n\nMỗi năm có vài đêm mình thấy được rất nhiều sao băng, gọi là mưa sao băng. Ở Việt Nam, nhiều bạn nhỏ hay chắp tay ước khi thấy sao băng. Muốn ngắm, mình chỉ cần bầu trời tối, có người lớn đi cùng và thật kiên nhẫn.",
        keyTakeaways: [
          "Sao băng là một mẩu đá hay hạt bụi nhỏ từ vũ trụ, không phải ngôi sao.",
          "Nó phát sáng vì lao vào không khí với tốc độ cực kỳ nhanh.",
          "Phần lớn sao băng cháy hết khi còn ở trên cao.",
        ],
        didYouKnow:
          "Sao băng thường bắt đầu sáng ở độ cao khoảng 100 kilômét, cao gấp chừng mười lần độ cao máy bay chở khách vẫn bay.",
        quiz: {
          question: "Sao băng thật ra là gì?",
          choices: [
            "Một mẩu đá hay hạt bụi nhỏ từ vũ trụ đang phát sáng trong không khí",
            "Một ngôi sao rơi xuống Trái Đất",
            "Pháo hoa bắn ở nơi rất xa",
          ],
          correctIndex: 0,
          explanation:
            "Sao băng là một mẩu bụi từ vũ trụ nóng rực lên khi lao vào không khí, nên phát sáng rồi cháy hết.",
        },
        previewQuestion: "Đoán xem: sao băng có thật là một ngôi sao không?",
        tryAtHome: {
          title: "Đêm săn sao băng",
          materials: ["Một người lớn đi cùng", "Một tấm chăn hoặc chiếu", "Áo ấm", "Giấy và bút chì"],
          steps: [
            "Cùng người lớn tìm một chỗ an toàn và tối, tránh xa đèn đường, như khoảng sân sau nhà hay một bãi cỏ ở quê.",
            "Nằm lên chăn và nhìn một khoảng trời thật rộng. Cất điện thoại đi và chờ chừng 20 phút để mắt quen với bóng tối.",
            "Mỗi lần thấy một vệt sao băng, bạn vạch một gạch lên giấy. Ai đếm được nhiều hơn, bạn hay người lớn?",
          ],
        },
      },
      explorer: {
        title: "Thiên thạch, sao băng, vẫn thạch: một mẩu bụi, ba cái tên",
        dek: "Một hạt bụi vũ trụ lao vào khí quyển với tốc độ có thể tới 72 kilômét mỗi giây, và cú va chạm ấy vẽ nên một vệt sáng.",
        body: "Không gian đầy những mẩu đá, kim loại và bụi nhỏ. Khi còn trôi trong vũ trụ, mỗi mẩu như vậy được gọi là thiên thạch. Phần lớn nhỏ hơn viên sỏi, và rất nhiều mẩu chỉ cỡ hạt cát. Khi Trái Đất quét trúng một mẩu, nó lao vào khí quyển với tốc độ từ khoảng 11 đến 72 kilômét mỗi giây. Ngay cả mẩu chậm nhất cũng nhanh hơn viên đạn súng trường rất nhiều.\n\nVới tốc độ ấy, thiên thạch húc liên tục vào các phân tử khí, còn những mẩu lớn hơn thì nén cả một lớp đệm không khí ở phía trước. Bề mặt nó nóng lên tới hàng nghìn độ, và các nguyên tử trên đó bốc hơi. Những nguyên tử nóng này va vào không khí, làm bật electron ra, và cả không khí lẫn nguyên tử của thiên thạch đều phát sáng. Vệt sáng ấy, thường ở độ cao khoảng 80 đến 120 kilômét, chính là sao băng. Ma sát cũng góp một phần, nhưng nhiệt chủ yếu đến từ những cú va chạm dữ dội này.\n\nGần như mọi thiên thạch đều cháy hết. Hiếm hoi lắm mới có một mẩu lớn và rắn chắc sống sót, chậm dần rồi rơi xuống. Mẩu nằm trên mặt đất ấy gọi là vẫn thạch. Sao băng sáng khác thường được gọi là cầu lửa, còn những vệt cực sáng, nhất là khi phát nổ, thường được gọi là bolide.\n\nMàu của sao băng có thể gợi ý nó làm từ gì. Sodium thường cho ánh vàng cam, magnesium cho ánh xanh lục lam, còn không khí bị nung nóng góp thêm sắc đỏ. Màu sắc chỉ là manh mối, vì tốc độ và độ cao cũng làm màu thay đổi.",
        keyTakeaways: [
          "Thiên thạch là mẩu vật trong vũ trụ, sao băng là vệt sáng, còn vẫn thạch là mẩu rơi được xuống đất.",
          "Thiên thạch lao vào khí quyển với tốc độ khoảng 11 đến 72 kilômét mỗi giây và phát sáng chủ yếu nhờ va chạm dữ dội với không khí.",
          "Gần như mọi thiên thạch đều cháy hết ở độ cao khoảng 80 đến 120 kilômét.",
        ],
        didYouKnow:
          "Một vệt sao băng sáng có thể để lại một dải sáng mờ gọi là vệt đuôi, lơ lửng trên trời vài giây, có khi vài phút, và bị gió trên cao uốn cong.",
        quiz: {
          question: "Mẩu đá vũ trụ sống sót và rơi xuống mặt đất được gọi là gì?",
          choices: ["Sao băng", "Thiên thạch", "Vẫn thạch"],
          correctIndex: 2,
          explanation:
            "Trong vũ trụ nó là thiên thạch, khi phát sáng trong không khí nó là sao băng, còn khi chạm đất nó là vẫn thạch.",
        },
        previewQuestion: "Nếu sao băng không phải là ngôi sao, ánh sáng của nó từ đâu mà có?",
        tryAtHome: {
          title: "Nén không khí và cảm nhận hơi ấm",
          materials: ["Một cái bơm xe đạp", "Một lốp xe hoặc quả bóng cần bơm", "Đôi bàn tay"],
          steps: [
            "Xoa hai lòng bàn tay thật nhanh trong mười giây. Hơi ấm đó đến từ ma sát.",
            "Bơm lốp xe hoặc quả bóng chừng 20 nhát thật nhanh, rồi chạm nhẹ vào phần dưới thân bơm. Bạn sẽ thấy nó ấm lên.",
            "Phần lớn hơi ấm ấy đến từ việc nén không khí chứ không phải cọ xát. Thiên thạch nén không khí mạnh hơn hàng nghìn lần, đủ để phát sáng.",
          ],
        },
      },
      adult: {
        title: "Sao băng, mưa sao băng và cách ngắm chúng",
        dek: "Sao băng là mảnh vụn của sao chổi hay tiểu hành tinh bốc cháy trên cao, còn mưa sao băng trở lại đúng hẹn mỗi năm.",
        body: "Sao băng là ánh sáng sinh ra khi một thiên thạch, thường cỡ từ hạt cát đến viên sỏi, lao vào khí quyển với tốc độ khoảng 11 đến 72 kilômét mỗi giây. Ở tốc độ ấy, mỗi kilôgam mang năng lượng gấp nhiều lần một kilôgam thuốc nổ. Hạt bụi đâm sầm vào các phân tử khí, bề mặt nó bốc hơi, các nguyên tử bị tách ra cùng không khí xung quanh bị kích thích và ion hóa, rồi phát sáng khi trở lại trạng thái bình thường, phần lớn ở độ cao khoảng 80 đến 120 kilômét. Gần như mọi thiên thạch đều biến mất trong một hai giây. Thỉnh thoảng mới có một vật lớn và bền hơn sống sót thành vẫn thạch. Sao băng rất sáng được gọi là cầu lửa, còn những vệt sáng nhất, nhất là khi phát nổ, thường được gọi là bolide. Năm 2013, một khối đá rộng chừng 20 mét đã nổ tung trên bầu trời Chelyabinsk ở Nga, và sóng xung kích của nó làm vỡ cửa kính khắp thành phố.\n\nTrong một đêm tối bất kỳ, mỗi giờ ta có thể thấy vài vệt sao băng lẻ tẻ. Mưa sao băng thì khác. Mỗi lần bay ngang Mặt Trời, sao chổi lại rải bụi, và bụi trải dần dọc theo quỹ đạo của nó. Ở chỗ quỹ đạo ấy cắt quỹ đạo Trái Đất, năm nào Trái Đất cũng lao qua đám mảnh vụn vào đúng những ngày đó. Mưa sao băng Anh Tiên đạt cực điểm khoảng ngày 12 đến 13 tháng 8, có nguồn gốc từ sao chổi Swift–Tuttle. Mưa sao băng Song Tử đạt cực điểm khoảng ngày 13 đến 14 tháng 12, sinh ra từ 3200 Phaethon, một vật thể trông giống tiểu hành tinh hơn là sao chổi. Vì các hạt bụi trong một trận mưa sao băng bay theo những đường song song, hiệu ứng phối cảnh khiến chúng như cùng tỏa ra từ một điểm gọi là điểm phát xạ, giống như hai thanh ray đường sắt trông như chụm lại ở phía xa.\n\nTổng lượng vật chất rơi vào Trái Đất vẫn chưa chắc chắn. Phần lớn là bụi mịn đến mức không thể thấy, và các ước tính đã công bố dao động từ vài tấn đến hơn một trăm tấn mỗi ngày, con số vài chục tấn hay được coi là mức giữa.\n\nNgắm sao băng không cần kính thiên văn, vì kính chỉ thu hẹp tầm nhìn. Hãy tìm một chỗ tối, nằm ngả lưng, cất điện thoại và cho mắt khoảng 20 phút để quen với bóng tối. Sau nửa đêm thường dễ thấy hơn, vì lúc ấy nửa Trái Đất nơi ta đứng quay về phía trước trên quỹ đạo và đón đầu nhiều mảnh vụn hơn, giống như kính chắn gió phía trước của xe đang chạy hứng nhiều hạt mưa hơn kính sau. Ở Việt Nam, nhiều người vẫn giữ thói quen ước một điều khi thấy sao băng. Một bầu trời đồng quê hay vùng cao, xa ánh đèn thành phố, sẽ cho bạn nhiều cơ hội nhất để bắt gặp một vệt sáng như thế.",
        keyTakeaways: [
          "Sao băng là mảnh vụn cỡ hạt cát đến viên sỏi phát sáng khi bốc hơi ở độ cao khoảng 80 đến 120 kilômét.",
          "Mưa sao băng trở lại vào ngày cố định vì Trái Đất cắt qua dải mảnh vụn của sao chổi, và phối cảnh tạo nên điểm phát xạ.",
          "Hãy ngắm ở nơi tối, không cần kính thiên văn, chờ mắt quen bóng tối và thử ngắm sau nửa đêm.",
        ],
        didYouKnow:
          "Sao chổi Swift–Tuttle, nguồn gốc của mưa sao băng Anh Tiên, có nhân rộng khoảng 26 kilômét và cứ chừng 133 năm lại quay về. Lần gần nhất nó đi qua Mặt Trời là năm 1992.",
        quiz: {
          question: "Vì sao mưa sao băng trở lại vào khoảng cùng những ngày mỗi năm?",
          choices: [
            "Mặt Trăng kéo sao băng về phía Trái Đất vào những đêm đó",
            "Trái Đất cắt qua cùng một dải mảnh vụn sao chổi tại cùng một điểm trên quỹ đạo",
            "Các ngôi sao rụng nhiều bụi hơn vào một số mùa",
          ],
          correctIndex: 1,
          explanation:
            "Mảnh vụn của một trận mưa sao băng nằm dọc quỹ đạo sao chổi. Năm nào Trái Đất cũng tới điểm giao cắt ấy vào cùng một thời điểm.",
        },
        previewQuestion: "Vì sao các vệt sao băng trong một trận mưa đều như bay ra từ một chỗ?",
      },
      deep_dive: {
        title: "Bào mòn nhiệt, ion hóa và lớp bụi Trái Đất quét về",
        dek: "Vật lý sao băng biến động năng của một hạt bụi thành ánh sáng và plasma, nhưng Trái Đất thu về bao nhiêu vật chất thì vẫn còn tranh cãi.",
        body: "Thiên thạch lao tới với tốc độ từ 11 đến 72 kilômét mỗi giây, tức là nằm giữa tốc độ thoát của Trái Đất và tổng của tốc độ quỹ đạo Trái Đất với tốc độ thoát khỏi Mặt Trời ở khoảng cách của chúng ta. Vì vậy động năng trên mỗi kilôgam vào khoảng từ 60 đến hơn 2.500 megajun, gấp chừng 15 đến 600 lần năng lượng trong một kilôgam TNT. Ở tầng rất cao, một hạt cỡ milimét còn nhỏ hơn quãng đường các phân tử khí đi được giữa hai lần va chạm, nên phân tử đập vào bề mặt hạt từng cái một, không hề có sóng xung kích. Xuống thấp hơn, hoặc với vật lớn hơn, một lớp khí bị nén thành sóng xung kích hình thành phía trước. Dù theo cách nào, bề mặt cũng nóng lên khoảng 2.000 °C hoặc hơn chỉ trong một phần nhỏ của giây, và vật chất bị lấy đi qua quá trình bào mòn nhiệt: nóng chảy, sôi và bắn phá từng nguyên tử.\n\nCác nguyên tử bị bào ra vẫn bay gần bằng tốc độ của thiên thạch, và khi va vào không khí, cả chúng lẫn không khí đều bị kích thích và ion hóa. Phần lớn ánh sáng nhìn thấy là các vạch phát xạ khi electron trở về mức năng lượng thấp, đến từ kim loại như sắt, magnesium, sodium, calcium, cùng với nitrogen và oxygen. Vì thế quang phổ có thể gợi ý thành phần, dù nhiệt độ và tốc độ cũng nhào nặn nó. Chỉ một phần nhỏ động năng mất đi biến thành ánh sáng nhìn thấy. Hiệu suất phát sáng này chưa được xác định chắc chắn và phụ thuộc vào tốc độ, nên khối lượng suy ra từ độ sáng có sai số lớn. Vệt khí ion hóa phản xạ sóng vô tuyến, nhờ đó radar đếm được sao băng cả ban ngày. Radar đã phát hiện những trận mưa sao băng ban ngày như mưa Bạch Dương tháng 6, vốn khó thấy bằng mắt thường.\n\nMưa sao băng lần theo các dòng mảnh vụn. Sao chổi nhả bụi với vận tốc nhỏ so với nhân, nên mỗi lần quay về nó để lại một dải hẹp, rồi lực hút của các hành tinh xô lệch và làm dải ấy loang rộng. Mô phỏng từng dải riêng đã giúp dự báo nhiều đợt bùng phát, trong đó có các trận bão sao băng Sư Tử quanh thời điểm chuyển giao thiên niên kỷ, với độ chính xác về thời gian rất ấn tượng. Mưa sao băng Song Tử là một trường hợp khó. Thiên thể mẹ của nó, 3200 Phaethon, là một vật thể đá rộng vài kilômét, bay rất sát Mặt Trời nhưng chỉ hoạt động yếu ớt ở đó. Các phân tích gần đây từ ảnh chụp của tàu vũ trụ gợi ý rằng chiếc đuôi nhỏ của nó gần Mặt Trời chủ yếu là sodium phát sáng chứ không phải bụi, khiến dòng mảnh vụn đồ sộ của mưa Song Tử càng khó giải thích. Một lần vỡ vụn trong quá khứ, hay một thời từng là sao chổi hoạt động, là những giả thuyết hàng đầu.\n\nTổng lượng vật chất rơi vào là con số còn bỏ ngỏ lớn nhất. Số đếm bằng radar, máy dò bụi trên tàu vũ trụ, vi vẫn thạch thu từ tuyết Nam Cực và các lớp kim loại mà sao băng để lại ở độ cao khoảng 80 đến 105 kilômét đều giúp thu hẹp con số này, nhưng cho ra những ước tính từ vài tấn đến hàng trăm tấn mỗi ngày. Mỗi phương pháp nhìn vào một dải kích thước khác nhau và đều dựa vào những phép quy đổi chưa chắc chắn như hiệu suất phát sáng, nên sự vênh nhau này vẫn chưa ngã ngũ.",
        keyTakeaways: [
          "Tốc độ 11 đến 72 kilômét mỗi giây cho mỗi kilôgam năng lượng gấp 15 đến 600 lần TNT, thúc đẩy quá trình bào mòn nhiệt diễn ra rất nhanh.",
          "Ánh sáng sao băng chủ yếu đến từ nguyên tử kim loại và khí bị kích thích, nhưng hiệu suất phát sáng thấp và khó đo khiến ước tính khối lượng còn thô.",
          "Mô hình dải bụi dự báo được các đợt bùng phát, nhưng nguồn gốc dòng Song Tử và tổng lượng bụi rơi vào Trái Đất vẫn chưa có lời giải.",
        ],
        didYouKnow:
          "Các kính thiên văn lớn chiếu tia laser vào một lớp nguyên tử sodium ở độ cao khoảng 90 kilômét, do sao băng bốc cháy để lại, để tạo ra những ngôi sao dẫn đường nhân tạo giúp hiệu chỉnh sự nhiễu động của không khí.",
        quiz: {
          question: "Vì sao khối lượng thiên thạch ước tính từ độ sáng lại có sai số lớn?",
          choices: [
            "Chỉ một phần nhỏ và khó xác định của động năng biến thành ánh sáng nhìn thấy",
            "Sao băng bay quá nhanh nên máy ảnh không ghi lại được",
            "Mọi thiên thạch đều làm bằng sắt nguyên chất",
          ],
          correctIndex: 0,
          explanation:
            "Muốn đổi độ sáng ra khối lượng phải dùng hiệu suất phát sáng, một con số nhỏ, phụ thuộc vào tốc độ và chưa được đo chính xác.",
        },
        previewQuestion: "Một hạt bụi biến thành vệt plasma rực sáng như thế nào?",
        openQuestions: [
          "Mỗi ngày thực sự có bao nhiêu vật chất từ vũ trụ rơi xuống Trái Đất, và vì sao radar, máy dò bụi và mẫu thu ở Nam Cực lại cho kết quả vênh nhau?",
          "3200 Phaethon thực chất là gì, và làm sao nó tạo ra được một dòng mảnh vụn đồ sộ như mưa sao băng Song Tử?",
          "Có thật một số cầu lửa phát ra âm thanh nghe thấy ngay lúc nhìn thấy chúng không, và nếu có thì bằng cách nào?",
        ],
      },
    },
  },
});
