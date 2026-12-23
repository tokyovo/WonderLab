import { defineTopic, svg } from "../define.ts";

export const whyVenusIsSoHot = defineTopic({
  slug: "why-venus-is-so-hot",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="250" cy="34" r="17" fill="#F4F1EA" opacity="0.7"/>
     <path d="M0 0 L320 0 L320 40 Q280 52 240 42 Q200 32 160 44 Q120 56 80 44 Q40 32 0 44 Z" fill="#F6C453" opacity="0.8"/>
     <path d="M0 44 Q40 32 80 44 Q120 56 160 44 Q200 32 240 42 Q280 52 320 40 L320 62 Q280 72 240 62 Q200 52 160 64 Q120 76 80 64 Q40 52 0 64 Z" fill="#F4E1C1" opacity="0.7"/>
     <path d="M0 64 Q40 52 80 64 Q120 76 160 64 Q200 52 240 62 Q280 72 320 62 L320 74 Q280 84 240 74 Q200 64 160 76 Q120 88 80 76 Q40 64 0 76 Z" fill="#C9844A" opacity="0.35"/>
     <path d="M176 152 L226 98 L246 98 L304 152 Z" fill="#C9844A"/>
     <path d="M229 98 L243 98 L246 118 L240 140 L236 122 L230 112 Z" fill="#E07A5F"/>
     <ellipse cx="236" cy="98" rx="10" ry="3" fill="#C45C4A"/>
     <path d="M0 150 Q80 138 160 148 Q240 158 320 146 L320 200 L0 200 Z" fill="#C45C4A"/>
     <ellipse cx="44" cy="178" rx="26" ry="6" fill="#6B4F3A" opacity="0.7"/>
     <ellipse cx="188" cy="186" rx="34" ry="7" fill="#6B4F3A" opacity="0.7"/>
     <ellipse cx="282" cy="176" rx="22" ry="5" fill="#6B4F3A" opacity="0.7"/>
     <line x1="80" y1="84" x2="80" y2="140" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 7"/>
     <path d="M72 128 L80 142 L88 128" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M28 146 Q36 136 28 126 Q20 116 28 106 Q36 96 28 88" stroke="#E56B6F" stroke-width="4" stroke-linecap="round" fill="none"/>
     <path d="M21 94 L28 86 L35 94" stroke="#E56B6F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M50 88 Q58 98 50 108 Q42 118 50 128 Q58 136 50 142" stroke="#E56B6F" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.75"/>
     <path d="M43 136 L50 144 L57 136" stroke="#E56B6F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.75"/>
     <path d="M146 134 Q150 128 146 122 Q142 116 146 110" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M300 128 Q304 122 300 116 Q296 110 300 104" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>
     <line x1="94" y1="162" x2="102" y2="146" stroke="#6D597A" stroke-width="3" stroke-linecap="round"/>
     <line x1="130" y1="162" x2="122" y2="146" stroke="#6D597A" stroke-width="3" stroke-linecap="round"/>
     <ellipse cx="112" cy="162" rx="28" ry="6" fill="#6D597A"/>
     <circle cx="112" cy="138" r="16" fill="#F4F1EA"/>
     <circle cx="104" cy="140" r="4" fill="#2B2D42"/>
     <rect x="108" y="116" width="8" height="8" fill="#8C7A66"/>
     <ellipse cx="112" cy="116" rx="22" ry="5" fill="#6D597A"/>
     <line x1="112" y1="111" x2="112" y2="98" stroke="#2B2D42" stroke-width="2" stroke-linecap="round"/>
     <circle cx="112" cy="97" r="2.5" fill="#E56B6F"/>`,
    "#E9C46A",
  ),
  relatedSlugs: ["why-the-sun-shines", "why-mars-is-red", "why-saturn-has-flat-rings"],
  vocabulary: [
    {
      id: "greenhouse-effect",
      term: { en: "greenhouse effect", vi: "hiệu ứng nhà kính" },
      explanation: {
        en: "When gases in a planet's air let sunlight in but hold back heat trying to escape, so the surface stays warmer.",
        vi: "Hiện tượng các chất khí trong bầu khí quyển cho ánh nắng đi vào nhưng giữ lại nhiệt muốn thoát ra, khiến bề mặt hành tinh ấm hơn.",
      },
    },
    {
      id: "runaway-greenhouse",
      term: { en: "runaway greenhouse", vi: "hiệu ứng nhà kính mất kiểm soát" },
      explanation: {
        en: "A greenhouse effect that feeds itself: warming puts more heat-trapping gas into the air, which causes more warming, until oceans boil away.",
        vi: "Hiệu ứng nhà kính tự khuếch đại: nóng lên làm thêm khí giữ nhiệt bay vào không khí, rồi lại nóng thêm nữa, cho tới khi đại dương bốc hơi hết.",
      },
    },
    {
      id: "infrared",
      term: { en: "infrared", vi: "tia hồng ngoại" },
      explanation: {
        en: "Light our eyes cannot see. Warm things, like the ground on a sunny day, give off heat as infrared.",
        vi: "Loại ánh sáng mắt người không nhìn thấy được. Vật ấm, như mặt đất ngày nắng, tỏa nhiệt dưới dạng tia hồng ngoại.",
      },
    },
    {
      id: "atmospheric-pressure",
      term: { en: "atmospheric pressure", vi: "áp suất khí quyển" },
      explanation: {
        en: "How hard the weight of a planet's air presses down on the surface. On Venus it is about 90 times stronger than on Earth.",
        vi: "Sức nặng của bầu khí quyển đè lên bề mặt hành tinh. Trên sao Kim, nó mạnh gấp khoảng 90 lần trên Trái Đất.",
      },
    },
    {
      id: "retrograde-rotation",
      term: { en: "retrograde rotation", vi: "tự quay ngược chiều" },
      explanation: {
        en: "Spinning the opposite way from most planets. On Venus the Sun would rise in the west and set in the east.",
        vi: "Tự quay theo chiều ngược với phần lớn các hành tinh. Trên sao Kim, Mặt Trời sẽ mọc ở hướng tây và lặn ở hướng đông.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The closer a planet is to the Sun, the hotter it must be, so Mercury is the hottest planet.",
      reality:
        "Venus is almost twice as far from the Sun as Mercury, yet its surface is hotter, about 465 °C day and night. Its thick carbon dioxide atmosphere traps heat. Mercury has almost no air, so its nights fall to around −180 °C.",
    },
    vi: {
      myth: "Hành tinh càng gần Mặt Trời thì càng nóng, nên sao Thủy là hành tinh nóng nhất.",
      reality:
        "Sao Kim ở xa Mặt Trời gần gấp đôi sao Thủy, vậy mà bề mặt lại nóng hơn, khoảng 465 °C cả ngày lẫn đêm. Bầu khí quyển dày đặc khí cacbon điôxít giữ nhiệt lại. Sao Thủy gần như không có không khí, nên ban đêm lạnh xuống khoảng −180 °C.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which planet has the hottest surface?",
      choices: ["Mercury, closest to the Sun", "Venus, the second planet", "Jupiter, the biggest planet"],
      correctIndex: 1,
      explanation:
        "Venus wins. Its thick carbon dioxide air keeps the ground at about 465 °C, hotter than even the sunny side of Mercury.",
    },
    vi: {
      question: "Đoán trước: hành tinh nào có bề mặt nóng nhất?",
      choices: ["Sao Thủy, gần Mặt Trời nhất", "Sao Kim, hành tinh thứ hai", "Sao Mộc, hành tinh lớn nhất"],
      correctIndex: 1,
      explanation:
        "Sao Kim thắng. Lớp không khí dày đặc khí cacbon điôxít giữ mặt đất ở khoảng 465 °C, nóng hơn cả phía ban ngày của sao Thủy.",
    },
  },
  coReadPrompts: {
    en: [
      "Venus is sometimes called Earth's twin. In what ways is it like Earth, and in what ways is it very different?",
      "If you could build a robot to visit Venus, how would you keep it from cooking?",
      "Can you think of a place at home that gets hot because heat cannot escape?",
    ],
    vi: [
      "Sao Kim đôi khi được gọi là chị em sinh đôi của Trái Đất. Nó giống Trái Đất ở đâu, và khác hẳn ở đâu?",
      "Nếu được chế tạo một con robot thám hiểm sao Kim, con sẽ làm gì để nó không bị nướng chín?",
      "Con có nghĩ ra chỗ nào trong nhà bị nóng lên vì hơi nóng không thoát ra được không?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is Venus so hot?",
        dek: "Venus is not the closest planet to the Sun, but its thick blanket of air makes it the hottest.",
        body: "Mercury is the planet closest to the Sun, so you might guess it is the hottest. But the hottest planet is Venus, the second one out! On Venus the ground is about 465 degrees, day and night. That is hot enough to melt lead, and much hotter than any oven in your kitchen.\n\nVenus is wrapped in a super thick blanket of air, made mostly of a gas called carbon dioxide. Sunlight sneaks through and warms the ground. The warm ground tries to send its heat back out to space, but the thick air holds it in, a bit like a car parked in the sun with all its windows shut. This is called the greenhouse effect. Mercury has almost no air, so its heat escapes and its nights turn freezing cold.\n\nVenus is also covered in thick, yellowish clouds made of acid. A few robot landers have reached the ground. The heat and squeeze broke each one within about two hours.",
        keyTakeaways: [
          "Venus is the hottest planet, even though Mercury is closer to the Sun.",
          "Venus's thick carbon dioxide air traps heat, like a closed car in the sun.",
          "The ground on Venus stays hot enough to melt lead, day and night.",
        ],
        didYouKnow:
          "On Venus a day is longer than a year! It spins so slowly, and backwards, that it travels all the way around the Sun before it turns around once.",
        quiz: {
          question: "What keeps Venus so hot?",
          choices: ["A ring of ice around it", "Lots of deep oceans", "A super thick blanket of air"],
          correctIndex: 2,
          explanation:
            "Venus's thick air, made mostly of carbon dioxide, lets sunlight in but stops heat from getting back out.",
        },
        previewQuestion: "Guess: is the planet closest to the Sun also the hottest?",
        tryAtHome: {
          title: "Make a mini greenhouse",
          materials: [
            "A grown-up",
            "Two clear glass jars or glasses of the same size",
            "Clear plastic wrap",
            "A kitchen thermometer, or your hand",
          ],
          steps: [
            "With a grown-up, put both jars next to each other in a sunny spot, like a windowsill.",
            "Cover the top of one jar tightly with plastic wrap. Leave the other jar open.",
            "Wait about 30 minutes. Then have your grown-up check the air inside each jar with the thermometer, or carefully feel inside each one. Which is warmer?",
            "The covered jar keeps its warm air in. Venus's thick air holds in heat in a similar way, only much, much more strongly.",
          ],
        },
      },
      explorer: {
        title: "A blanket of carbon dioxide on Earth's twin",
        dek: "Venus is about Earth's size, but crushing air made almost entirely of carbon dioxide traps its heat day and night.",
        body: "Venus is nearly the same size as Earth, so it is sometimes called Earth's twin. Up close, the twins could hardly be more different. The surface of Venus sits at about 465 °C, hotter than the sunny side of Mercury, which reaches about 430 °C. Mercury has almost no air to hold heat, so its nights plunge to about −180 °C. On Venus, the temperature barely changes between day and night, or between the poles and the equator.\n\nThe reason is the air. Venus's atmosphere is about 96 percent carbon dioxide, and there is so much of it that the pressure at the ground is roughly 90 times Earth's. Standing there would feel like being about 900 metres under the sea. Sunlight that reaches the ground warms it, and the warm ground gives off heat as infrared light. Carbon dioxide absorbs infrared and sends much of it back down. With such a thick layer, heat can only escape very slowly, so the surface keeps heating until it is extremely hot. Scientists call this a runaway greenhouse effect.\n\nHigh above, clouds of sulfuric acid reflect most of the sunlight back into space. Venus still stays scorching, because the little sunlight that gets through cannot escape as heat. Venus also spins backwards and very slowly. One spin takes about 243 Earth days, while one trip around the Sun takes about 225.",
        keyTakeaways: [
          "Venus's surface is about 465 °C, hotter than Mercury's sunny side.",
          "Its carbon dioxide air is so thick that the pressure is about 90 times Earth's.",
          "Acid clouds reflect most sunlight, but the heat that gets in cannot easily get out.",
        ],
        didYouKnow:
          "In 1982 the Soviet lander Venera 13 sent back colour pictures from Venus's surface and kept working for about 127 minutes before the heat and pressure ended it.",
        quiz: {
          question: "Why does Venus stay hot even at night?",
          choices: [
            "Its thick carbon dioxide air traps heat all around the planet",
            "Its volcanoes erupt every night",
            "It is the planet closest to the Sun",
          ],
          correctIndex: 0,
          explanation:
            "The heavy atmosphere holds heat so well that the night side stays almost as hot as the day side.",
        },
        previewQuestion: "How can a planet that reflects most sunlight still be the hottest?",
        tryAtHome: {
          title: "White clouds, dark ground: reflect or absorb?",
          materials: [
            "A sheet of white paper",
            "A sheet of black paper",
            "Two ice cubes of the same size",
            "A sunny windowsill or table",
          ],
          steps: [
            "Lay the two sheets side by side in direct sunlight and put an ice cube on each.",
            "Check every few minutes. Which ice cube melts first?",
            "White paper reflects much of the sunlight, like Venus's bright clouds. Dark paper absorbs it and warms up. Venus reflects most sunlight, yet the thick air traps whatever heat does get in.",
          ],
        },
      },
      adult: {
        title: "How Venus became hotter than Mercury",
        dek: "Venus may once have been milder. A thick carbon dioxide atmosphere, and the water it lost, turned it into the hottest planet.",
        body: "Mercury orbits closer to the Sun, yet Venus is the hotter planet. Its surface averages about 465 °C, well above lead's melting point of 327 °C, and it barely cools at night or near the poles. Mercury's sunny side reaches about 430 °C, but with almost no atmosphere its nights drop to around −180 °C.\n\nThe difference is Venus's atmosphere. It is about 96 percent carbon dioxide, with most of the rest nitrogen, and it is so massive that the surface pressure is around 90 to 92 times Earth's, similar to being about 900 metres deep in the ocean. Visible sunlight that reaches the ground is absorbed and re-emitted as infrared. Carbon dioxide, helped by traces of water vapour and sulfur dioxide, absorbs that infrared. In such a deep atmosphere heat can only leak out from high altitudes, so the surface has to be extremely hot for enough energy to escape. Thick sulfuric acid clouds add a twist. They reflect about three-quarters of incoming sunlight, so the surface lives in a dim orange gloom, yet it remains far hotter than a kitchen oven on its highest setting.\n\nHow did Venus get this way? A leading idea involves water. Venus's atmosphere has about a hundred times or more the ratio of heavy hydrogen, deuterium, to ordinary hydrogen that Earth's oceans have. That pattern fits a planet that lost a lot of water to space, since lighter hydrogen escapes more easily. As the young Sun brightened, any water on Venus would have evaporated, and water vapour is itself a strong greenhouse gas, which would have pushed temperatures higher still. Without oceans, carbon dioxide could no longer be stored in rocks, as it largely is on Earth. Whether Venus ever actually had liquid oceans is debated.\n\nVenus is not easy to study. In the 1970s and 1980s the Soviet Venera landers survived on the surface for anywhere from under an hour to about two hours. Venera 13 lasted about 127 minutes. NASA's Magellan orbiter mapped the planet by radar in the early 1990s.\n\nVenus offers a useful check on climate science. The same physics of greenhouse gases that explains Venus explains Earth's climate, and models are tested against both. Most studies conclude that human emissions cannot turn Earth into Venus, since Earth's carbon dioxide is measured in hundredths of a percent, not 96 percent. Venus shows how strongly the makeup of an atmosphere can shape a planet's fate.",
        keyTakeaways: [
          "Venus averages about 465 °C because a massive carbon dioxide atmosphere traps heat.",
          "Bright acid clouds reflect most sunlight, but the surface still cannot shed heat easily.",
          "Venus probably lost a lot of water to space, but whether it once had oceans is debated.",
        ],
        didYouKnow:
          "Venus spins backwards so slowly that a single rotation takes about 243 Earth days, longer than its 225-day year. Its upper clouds, though, race around the planet in about four Earth days.",
        quiz: {
          question: "What clue suggests Venus lost a lot of water long ago?",
          choices: [
            "Its surface is covered in dry riverbeds full of salt",
            "Its atmosphere is unusually rich in deuterium, heavy hydrogen",
            "Its clouds are made of ice crystals",
          ],
          correctIndex: 1,
          explanation:
            "Ordinary hydrogen escapes to space more easily than deuterium, so a planet that loses lots of water ends up with extra deuterium left behind.",
        },
        previewQuestion: "Was Venus always this hot, or did something change?",
      },
      deep_dive: {
        title: "Venus's energy balance, lost oceans, and the phosphine puzzle",
        dek: "Venus absorbs less sunlight than Earth yet bakes at 465 °C. Its past water and present chemistry remain open questions.",
        body: "Venus receives almost twice the sunlight Earth does, but its sulfuric acid clouds reflect roughly three-quarters of it. By most estimates the planet absorbs less solar energy per square metre than Earth. Its surface still averages about 465 °C. The resolution is optical depth. Venus radiates to space mainly from high in the atmosphere, near the cloud tops, where it is well below freezing. Below that level, a massive carbon dioxide atmosphere, with surface pressure around 90 to 92 bar, is nearly opaque to infrared across most wavelengths. Temperature climbs steadily with depth through tens of kilometres of thick gas, so the surface ends up very hot. Pressure-broadened carbon dioxide bands, collision-induced absorption, water vapour, sulfur dioxide, and the clouds together close most of the infrared windows.\n\nThe atmosphere also moves strangely. The planet rotates backwards once in about 243 Earth days, while its year lasts about 225, so a solar day there is about 117 Earth days. Yet the cloud tops circle the planet in roughly four days, a superrotation that models still struggle to reproduce in detail. Something in the upper clouds also absorbs much of the incoming ultraviolet light, and its identity is still uncertain.\n\nVenus's water history is debated. The deuterium-to-hydrogen ratio in its atmosphere is about a hundred times or more Earth's, which points to large water loss, but not to how much water there was or whether it was ever liquid. Some climate models suggest that a slowly rotating early Venus could have kept a reflective cloud deck on its dayside and stayed temperate with oceans for a long time. Other models find the young planet was too hot for water vapour to condense in the first place, so oceans never formed. Crater counts suggest much of the surface is only a few hundred million years old, which erased older geological evidence. In 2023 researchers reported a volcanic vent that appeared to change shape between Magellan radar images taken months apart, evidence that Venus may be volcanically active today.\n\nThe clouds also sparked a chemistry controversy. In 2020 a team reported phosphine, at about 20 parts per billion, from telescope observations. On Earth, phosphine is mostly linked to life or industry, so the claim drew wide attention. Reanalyses then lowered the signal, questioned the data processing, or suggested sulfur dioxide could explain it. Some later observations have reported phosphine again, others have not found it, and no explanation is agreed. The question remains open.\n\nNew missions are planned. NASA's VERITAS orbiter would map the surface by radar, and its DAVINCI probe would descend through the atmosphere measuring gases. ESA's EnVision would combine radar mapping with atmospheric study. All are aimed at the 2030s, though schedules and funding can change.",
        keyTakeaways: [
          "Venus absorbs less sunlight than Earth but is far hotter, because its massive atmosphere only lets heat escape from high up.",
          "Superrotating clouds and an unidentified ultraviolet absorber are still not fully understood.",
          "Whether Venus had oceans, and whether its clouds hold phosphine, remain debated.",
        ],
        didYouKnow:
          "About 50 to 60 kilometres above Venus's surface, the pressure and temperature are fairly close to those at Earth's surface, which is why some scientists have proposed floating research stations there.",
        quiz: {
          question: "How can Venus be so hot when it absorbs less sunlight than Earth?",
          choices: [
            "Its core gives off most of the heat",
            "It is much closer to the Sun than Earth",
            "Its thick atmosphere only lets heat escape from high up, so the surface must be extremely hot",
          ],
          correctIndex: 2,
          explanation:
            "Venus sheds heat from near its cold cloud tops. Through the deep, infrared-opaque air below, temperature rises steadily until the surface reaches about 465 °C.",
        },
        previewQuestion: "If Venus's clouds reflect most sunlight, where does all its heat come from?",
        openQuestions: [
          "Did Venus ever have liquid water oceans, and if so, for how long?",
          "What unknown substance in Venus's clouds absorbs so much ultraviolet light?",
          "Is phosphine really present in Venus's clouds, and if it is, what chemistry produces it?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao sao Kim nóng đến thế?",
        dek: "Sao Kim không phải hành tinh gần Mặt Trời nhất, nhưng lớp không khí dày như chăn khiến nó nóng nhất.",
        body: "Sao Thủy là hành tinh gần Mặt Trời nhất, nên có thể con sẽ đoán nó nóng nhất. Nhưng hành tinh nóng nhất lại là sao Kim, hành tinh thứ hai cơ! Mặt đất trên sao Kim nóng khoảng 465 độ, cả ngày lẫn đêm. Nóng đến mức chì cũng chảy ra, nóng hơn bất kỳ cái lò nướng nào trong bếp nhà mình.\n\nSao Kim được quấn trong một lớp không khí cực dày, chủ yếu là một chất khí tên là cacbon điôxít. Ánh nắng len qua lớp khí ấy và sưởi ấm mặt đất. Mặt đất ấm lên muốn trả hơi nóng ngược ra không gian, nhưng lớp không khí dày giữ nó lại, hơi giống một chiếc ô tô đỗ ngoài nắng mà đóng kín hết cửa kính. Người ta gọi đó là hiệu ứng nhà kính. Sao Thủy thì gần như không có không khí, nên hơi nóng bay mất và ban đêm ở đó lạnh cóng.\n\nSao Kim còn bị phủ kín bởi những đám mây vàng vàng, dày đặc, làm bằng axit. Đã có vài robot đáp xuống được mặt đất sao Kim. Cái nóng và sức ép ở đó làm hỏng từng chiếc chỉ trong khoảng hai tiếng.",
        keyTakeaways: [
          "Sao Kim là hành tinh nóng nhất, dù sao Thủy ở gần Mặt Trời hơn.",
          "Lớp không khí dày đặc cacbon điôxít của sao Kim giữ nhiệt lại, giống chiếc ô tô đóng kín cửa ngoài nắng.",
          "Mặt đất sao Kim nóng đủ để làm chảy chì, cả ngày lẫn đêm.",
        ],
        didYouKnow:
          "Trên sao Kim, một ngày còn dài hơn một năm! Nó tự quay chậm đến thế, lại quay ngược chiều, nên đã đi hết một vòng quanh Mặt Trời mà vẫn chưa tự quay xong một vòng.",
        quiz: {
          question: "Điều gì giữ cho sao Kim nóng như vậy?",
          choices: ["Một vành đai băng quanh nó", "Rất nhiều đại dương sâu", "Một lớp không khí cực dày như tấm chăn"],
          correctIndex: 2,
          explanation:
            "Lớp không khí dày của sao Kim, chủ yếu là cacbon điôxít, cho ánh nắng đi vào nhưng chặn hơi nóng không cho thoát ra.",
        },
        previewQuestion: "Đoán xem: hành tinh gần Mặt Trời nhất có phải cũng nóng nhất không?",
        tryAtHome: {
          title: "Làm một nhà kính tí hon",
          materials: [
            "Một người lớn đi cùng",
            "Hai lọ hoặc cốc thủy tinh trong suốt cùng cỡ",
            "Màng bọc thực phẩm trong suốt",
            "Một nhiệt kế nhà bếp, hoặc bàn tay của con",
          ],
          steps: [
            "Cùng người lớn đặt hai cái lọ cạnh nhau ở chỗ có nắng, như bậu cửa sổ.",
            "Bọc kín miệng một lọ bằng màng bọc thực phẩm. Để lọ kia mở.",
            "Chờ khoảng 30 phút. Rồi nhờ người lớn đo không khí trong từng lọ bằng nhiệt kế, hoặc con cẩn thận đưa tay vào cảm nhận. Lọ nào ấm hơn?",
            "Lọ được bọc kín giữ hơi ấm ở bên trong. Lớp không khí dày của sao Kim cũng giữ nhiệt theo cách tương tự, chỉ là mạnh hơn rất, rất nhiều.",
          ],
        },
      },
      explorer: {
        title: "Tấm chăn cacbon điôxít trên người chị em sinh đôi của Trái Đất",
        dek: "Sao Kim to gần bằng Trái Đất, nhưng lớp không khí nặng trĩu, gần như toàn cacbon điôxít, giữ nhiệt cả ngày lẫn đêm.",
        body: "Sao Kim có kích thước gần bằng Trái Đất, nên đôi khi được gọi là chị em sinh đôi của Trái Đất. Nhưng nhìn kỹ thì hai chị em khác nhau một trời một vực. Bề mặt sao Kim nóng khoảng 465 °C, nóng hơn cả phía ban ngày của sao Thủy, vốn chỉ lên tới khoảng 430 °C. Sao Thủy gần như không có không khí giữ nhiệt, nên ban đêm tụt xuống khoảng −180 °C. Còn trên sao Kim, nhiệt độ gần như chẳng đổi giữa ngày và đêm, hay giữa hai cực và xích đạo.\n\nBí mật nằm ở không khí. Khí quyển sao Kim có khoảng 96 phần trăm là cacbon điôxít, và dày đến mức áp suất ở mặt đất gấp khoảng 90 lần Trái Đất. Đứng ở đó sẽ giống như đang ở sâu chừng 900 mét dưới biển. Ánh nắng xuống tới mặt đất làm nó ấm lên, và mặt đất ấm tỏa nhiệt dưới dạng tia hồng ngoại. Cacbon điôxít hấp thụ tia hồng ngoại và trả phần lớn ngược xuống dưới. Với một lớp khí dày như thế, nhiệt chỉ thoát ra được rất chậm, nên bề mặt cứ nóng dần lên tới mức khủng khiếp. Các nhà khoa học gọi đây là hiệu ứng nhà kính mất kiểm soát.\n\nTrên cao, những đám mây axit sunfuric phản xạ phần lớn ánh nắng trở lại không gian. Thế mà sao Kim vẫn nóng như lò, vì chút ánh nắng lọt được xuống không thể thoát ra dưới dạng nhiệt. Sao Kim còn tự quay ngược chiều và rất chậm. Một vòng tự quay mất khoảng 243 ngày Trái Đất, còn một vòng quanh Mặt Trời chỉ mất khoảng 225 ngày.",
        keyTakeaways: [
          "Bề mặt sao Kim nóng khoảng 465 °C, nóng hơn cả phía ban ngày của sao Thủy.",
          "Lớp không khí cacbon điôxít dày đến mức áp suất gấp khoảng 90 lần Trái Đất.",
          "Mây axit phản xạ phần lớn ánh nắng, nhưng nhiệt đã vào thì khó mà ra.",
        ],
        didYouKnow:
          "Năm 1982, tàu đổ bộ Venera 13 của Liên Xô gửi về những bức ảnh màu từ mặt đất sao Kim và hoạt động được khoảng 127 phút trước khi bị cái nóng và áp suất đánh gục.",
        quiz: {
          question: "Vì sao sao Kim vẫn nóng cả vào ban đêm?",
          choices: [
            "Lớp không khí cacbon điôxít dày đặc giữ nhiệt khắp hành tinh",
            "Núi lửa của nó phun trào mỗi đêm",
            "Nó là hành tinh gần Mặt Trời nhất",
          ],
          correctIndex: 0,
          explanation:
            "Lớp khí quyển nặng nề giữ nhiệt giỏi đến mức phía ban đêm nóng gần bằng phía ban ngày.",
        },
        previewQuestion: "Một hành tinh phản xạ gần hết ánh nắng sao vẫn là hành tinh nóng nhất?",
        tryAtHome: {
          title: "Mây trắng, đất tối: phản xạ hay hấp thụ?",
          materials: [
            "Một tờ giấy trắng",
            "Một tờ giấy đen",
            "Hai viên đá lạnh cùng cỡ",
            "Một bậu cửa sổ hoặc mặt bàn có nắng chiếu",
          ],
          steps: [
            "Đặt hai tờ giấy cạnh nhau dưới nắng trực tiếp, rồi đặt lên mỗi tờ một viên đá lạnh.",
            "Cứ vài phút lại xem một lần. Viên đá nào tan trước?",
            "Giấy trắng phản xạ nhiều ánh nắng, giống những đám mây sáng của sao Kim. Giấy đen hấp thụ ánh nắng và ấm lên. Sao Kim phản xạ phần lớn ánh nắng, nhưng lớp không khí dày vẫn giữ chặt chút nhiệt đã lọt vào.",
          ],
        },
      },
      adult: {
        title: "Sao Kim đã nóng hơn sao Thủy như thế nào",
        dek: "Sao Kim có thể từng ôn hòa hơn. Một bầu khí quyển cacbon điôxít dày đặc, cùng lượng nước đã mất, biến nó thành hành tinh nóng nhất.",
        body: "Sao Thủy ở gần Mặt Trời hơn, vậy mà sao Kim mới là hành tinh nóng hơn. Bề mặt sao Kim nóng trung bình khoảng 465 °C, cao hơn hẳn nhiệt độ nóng chảy của chì là 327 °C, và gần như không nguội đi vào ban đêm hay ở vùng cực. Phía ban ngày của sao Thủy lên tới khoảng 430 °C, nhưng vì gần như không có khí quyển nên đêm xuống chỉ còn khoảng −180 °C.\n\nKhác biệt nằm ở khí quyển sao Kim. Nó gồm khoảng 96 phần trăm cacbon điôxít, phần lớn còn lại là nitơ, và nặng đến mức áp suất bề mặt gấp khoảng 90 đến 92 lần Trái Đất, tương đương độ sâu chừng 900 mét dưới đại dương. Ánh nắng nhìn thấy được xuống tới mặt đất thì bị hấp thụ, rồi tỏa ra lại dưới dạng tia hồng ngoại. Cacbon điôxít, cùng chút hơi nước và lưu huỳnh điôxít, hấp thụ tia hồng ngoại ấy. Trong một bầu khí quyển sâu như vậy, nhiệt chỉ rò ra được từ trên cao, nên bề mặt buộc phải cực nóng thì năng lượng mới thoát ra đủ. Những đám mây axit sunfuric dày đặc còn tạo thêm một nghịch lý. Chúng phản xạ khoảng ba phần tư ánh nắng chiếu tới, nên mặt đất chìm trong ánh sáng cam mờ đục, vậy mà vẫn nóng hơn hẳn lò nướng trong bếp khi vặn hết cỡ.\n\nSao Kim đã thành ra thế này bằng cách nào? Một giả thuyết hàng đầu liên quan đến nước. Trong khí quyển sao Kim, tỉ lệ giữa hydro nặng, tức đơteri, và hydro thường cao gấp khoảng một trăm lần hoặc hơn so với nước biển trên Trái Đất. Dấu vết đó khớp với một hành tinh đã mất rất nhiều nước vào không gian, vì hydro nhẹ dễ thoát ra hơn. Khi Mặt Trời thời trẻ sáng dần lên, nước trên sao Kim, nếu có, sẽ bốc hơi, mà hơi nước lại là một khí nhà kính mạnh, càng đẩy nhiệt độ lên cao. Không còn đại dương, cacbon điôxít cũng không thể được cất giữ trong đá như phần lớn lượng cacbon trên Trái Đất. Sao Kim có từng thật sự có đại dương nước lỏng hay không thì vẫn còn tranh cãi.\n\nNghiên cứu sao Kim chẳng dễ dàng gì. Trong thập niên 1970 và 1980, các tàu đổ bộ Venera của Liên Xô chỉ trụ được trên bề mặt từ chưa đầy một tiếng đến khoảng hai tiếng. Venera 13 trụ được khoảng 127 phút. Tàu quỹ đạo Magellan của NASA đã lập bản đồ hành tinh này bằng radar vào đầu thập niên 1990.\n\nSao Kim là một phép thử hữu ích cho khoa học khí hậu. Cùng một thứ vật lý về khí nhà kính giải thích được cả sao Kim lẫn khí hậu Trái Đất, và các mô hình được kiểm chứng trên cả hai. Phần lớn nghiên cứu kết luận rằng khí thải của con người không thể biến Trái Đất thành sao Kim, vì lượng cacbon điôxít trên Trái Đất chỉ tính bằng phần trăm của phần trăm, chứ không phải 96 phần trăm. Sao Kim cho thấy thành phần của một bầu khí quyển có thể định đoạt số phận của cả một hành tinh mạnh mẽ đến nhường nào.",
        keyTakeaways: [
          "Sao Kim nóng trung bình khoảng 465 °C vì bầu khí quyển cacbon điôxít khổng lồ giữ nhiệt lại.",
          "Mây axit sáng phản xạ phần lớn ánh nắng, nhưng bề mặt vẫn rất khó tỏa nhiệt ra ngoài.",
          "Sao Kim có lẽ đã mất rất nhiều nước vào không gian, nhưng chuyện nó từng có đại dương hay không vẫn còn tranh cãi.",
        ],
        didYouKnow:
          "Sao Kim tự quay ngược chiều chậm đến mức một vòng mất khoảng 243 ngày Trái Đất, lâu hơn cả một năm 225 ngày của nó. Vậy mà những tầng mây trên cao lại chạy hết một vòng quanh hành tinh chỉ trong khoảng bốn ngày Trái Đất.",
        quiz: {
          question: "Manh mối nào cho thấy sao Kim đã mất rất nhiều nước từ lâu?",
          choices: [
            "Bề mặt nó đầy lòng sông khô đóng muối",
            "Khí quyển của nó giàu đơteri, tức hydro nặng, một cách bất thường",
            "Mây của nó làm bằng tinh thể băng",
          ],
          correctIndex: 1,
          explanation:
            "Hydro thường thoát vào không gian dễ hơn đơteri, nên hành tinh nào mất nhiều nước sẽ còn lại dư đơteri.",
        },
        previewQuestion: "Sao Kim lúc nào cũng nóng như thế, hay đã có điều gì thay đổi?",
      },
      deep_dive: {
        title: "Cân bằng năng lượng, đại dương đã mất và bí ẩn phosphine trên sao Kim",
        dek: "Sao Kim hấp thụ ít ánh nắng hơn Trái Đất mà vẫn nóng tới 465 °C. Quá khứ có nước và hóa học hiện tại của nó vẫn là những câu hỏi mở.",
        body: "Sao Kim nhận lượng ánh nắng gần gấp đôi Trái Đất, nhưng những đám mây axit sunfuric phản xạ đi khoảng ba phần tư. Theo phần lớn ước tính, mỗi mét vuông của hành tinh này hấp thụ ít năng lượng Mặt Trời hơn Trái Đất. Vậy mà bề mặt vẫn nóng trung bình khoảng 465 °C. Lời giải nằm ở độ dày quang học. Sao Kim tỏa nhiệt ra không gian chủ yếu từ tầng rất cao, gần đỉnh mây, nơi nhiệt độ thấp hơn điểm đóng băng nhiều. Bên dưới tầng đó là một bầu khí quyển cacbon điôxít khổng lồ, áp suất bề mặt khoảng 90 đến 92 bar, gần như chắn hoàn toàn tia hồng ngoại ở hầu hết bước sóng. Nhiệt độ cứ tăng đều theo độ sâu qua hàng chục kilômét khí đặc, nên tới mặt đất thì đã cực nóng. Các dải hấp thụ của cacbon điôxít bị giãn rộng vì áp suất, hiện tượng hấp thụ do va chạm phân tử, hơi nước, lưu huỳnh điôxít và lớp mây cùng nhau bịt kín gần hết các khe hở cho tia hồng ngoại.\n\nKhí quyển sao Kim còn chuyển động rất lạ. Hành tinh tự quay ngược chiều mỗi vòng mất khoảng 243 ngày Trái Đất, trong khi một năm của nó dài khoảng 225 ngày, nên một ngày mặt trời ở đó dài khoảng 117 ngày Trái Đất. Thế mà đỉnh mây lại chạy hết một vòng quanh hành tinh chỉ trong khoảng bốn ngày, một hiện tượng siêu tự quay mà các mô hình vẫn khó tái hiện chi tiết. Ở tầng mây trên còn có một chất gì đó hấp thụ phần lớn tia tử ngoại chiếu tới, và đến nay người ta vẫn chưa chắc nó là gì.\n\nLịch sử nước của sao Kim vẫn còn tranh cãi. Tỉ lệ đơteri trên hydro trong khí quyển sao Kim cao gấp khoảng một trăm lần hoặc hơn so với Trái Đất, chứng tỏ hành tinh đã mất rất nhiều nước, nhưng không cho biết ban đầu có bao nhiêu nước hay nước từng ở dạng lỏng hay chưa. Một số mô hình khí hậu cho rằng sao Kim thời sơ khai, vì quay chậm, có thể giữ một lớp mây phản xạ ở phía ban ngày và duy trì khí hậu ôn hòa có đại dương trong thời gian dài. Những mô hình khác lại thấy hành tinh trẻ khi ấy quá nóng để hơi nước kịp ngưng tụ, nên đại dương chưa bao giờ hình thành. Số lượng hố va chạm cho thấy phần lớn bề mặt chỉ mới vài trăm triệu năm tuổi, nên các dấu vết địa chất cũ hơn đã bị xóa. Năm 2023, các nhà nghiên cứu báo cáo một miệng núi lửa dường như đổi hình dạng giữa hai ảnh radar của Magellan chụp cách nhau vài tháng, một bằng chứng cho thấy sao Kim có thể vẫn còn núi lửa hoạt động.\n\nNhững đám mây còn khơi mào một cuộc tranh luận hóa học. Năm 2020, một nhóm nghiên cứu công bố phát hiện phosphine ở mức khoảng 20 phần tỷ qua quan sát bằng kính thiên văn. Trên Trái Đất, phosphine chủ yếu gắn với sự sống hoặc công nghiệp, nên tuyên bố này gây chú ý rộng rãi. Các phân tích lại sau đó hạ thấp tín hiệu, đặt dấu hỏi về cách xử lý dữ liệu, hoặc cho rằng lưu huỳnh điôxít có thể giải thích được nó. Vài quan sát về sau lại báo cáo thấy phosphine, số khác thì không, và chưa có cách giải thích nào được đồng thuận. Câu hỏi vẫn còn bỏ ngỏ.\n\nNhững sứ mệnh mới đang được lên kế hoạch. Tàu quỹ đạo VERITAS của NASA sẽ lập bản đồ bề mặt bằng radar, còn tàu thăm dò DAVINCI sẽ lao xuống xuyên qua khí quyển để đo các chất khí. EnVision của ESA sẽ kết hợp lập bản đồ radar với nghiên cứu khí quyển. Tất cả đều nhắm tới thập niên 2030, dù lịch trình và ngân sách có thể thay đổi.",
        keyTakeaways: [
          "Sao Kim hấp thụ ít ánh nắng hơn Trái Đất nhưng nóng hơn nhiều, vì khí quyển khổng lồ chỉ cho nhiệt thoát ra từ tầng cao.",
          "Hiện tượng mây siêu tự quay và chất hấp thụ tia tử ngoại chưa rõ danh tính vẫn chưa được hiểu trọn vẹn.",
          "Sao Kim từng có đại dương hay không, và mây của nó có phosphine hay không, vẫn còn tranh cãi.",
        ],
        didYouKnow:
          "Ở độ cao khoảng 50 đến 60 kilômét trên bề mặt sao Kim, áp suất và nhiệt độ khá gần với mặt đất Trái Đất, nên một số nhà khoa học từng đề xuất đặt trạm nghiên cứu lơ lửng ở đó.",
        quiz: {
          question: "Sao Kim hấp thụ ít ánh nắng hơn Trái Đất, vậy sao lại nóng đến thế?",
          choices: [
            "Lõi của nó tỏa ra phần lớn nhiệt",
            "Nó ở gần Mặt Trời hơn Trái Đất rất nhiều",
            "Khí quyển dày chỉ cho nhiệt thoát ra từ tầng cao, nên bề mặt buộc phải cực nóng",
          ],
          correctIndex: 2,
          explanation:
            "Sao Kim tỏa nhiệt từ gần đỉnh mây lạnh giá. Xuyên qua lớp khí sâu chắn tia hồng ngoại bên dưới, nhiệt độ tăng dần cho tới khi bề mặt đạt khoảng 465 °C.",
        },
        previewQuestion: "Nếu mây sao Kim phản xạ gần hết ánh nắng, thì toàn bộ sức nóng của nó từ đâu ra?",
        openQuestions: [
          "Sao Kim đã từng có đại dương nước lỏng chưa, và nếu có thì trong bao lâu?",
          "Chất bí ẩn nào trong mây sao Kim hấp thụ nhiều tia tử ngoại đến vậy?",
          "Mây sao Kim có thật sự chứa phosphine không, và nếu có thì phản ứng hóa học nào tạo ra nó?",
        ],
      },
    },
  },
});
