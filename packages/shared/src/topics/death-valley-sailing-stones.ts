import { defineTopic, svg } from "../define.ts";

export const deathValleySailingStones = defineTopic({
  slug: "death-valley-sailing-stones",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="60" cy="38" r="22" fill="#F6C453" opacity="0.35"/>
     <circle cx="60" cy="38" r="14" fill="#F6C453"/>
     <path d="M0 92 L36 60 L74 80 L118 42 L166 82 L208 58 L250 80 L292 50 L320 66 L320 92 Z" fill="#6D597A"/>
     <path d="M0 94 L34 78 L76 88 L140 70 L200 90 L262 74 L320 86 L320 96 L0 96 Z" fill="#8C7A66"/>
     <rect x="0" y="94" width="320" height="106" fill="#F4F1EA"/>
     <path d="M0 116 L34 122 L60 112 L96 118 M34 122 L44 146 L20 160 M44 146 L84 150 L104 136 M150 100 L170 112 L214 106 M170 112 L164 130 M232 106 L250 96 M246 140 L288 136 L320 146 M288 136 L298 112 L320 108 M262 170 L300 180 L304 200 M96 176 L120 196 M60 186 L96 176" stroke="#E9C46A" stroke-width="1.5" stroke-linecap="round" fill="none"/>
     <path d="M12 190 C60 184 104 150 150 154 C170 156 184 156 194 154" stroke="#C9844A" stroke-width="7" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M118 112 C160 104 204 128 250 124" stroke="#C9844A" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M20 104 L42 110 L58 102 L82 108" stroke="#C9844A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.7"/>
     <polygon points="104,138 160,128 196,140 200,164 150,176 98,168" fill="#8FCBEF" opacity="0.55"/>
     <polygon points="104,138 160,128 196,140 200,164 150,176 98,168" fill="none" stroke="#277DA1" stroke-width="1.5" opacity="0.7"/>
     <path d="M140 132 L148 152 L132 170" stroke="#F4F1EA" stroke-width="1.5" fill="none" opacity="0.9"/>
     <polygon points="210,112 240,108 244,118 212,122" fill="#8FCBEF" opacity="0.5"/>
     <ellipse cx="214" cy="154" rx="20" ry="12" fill="#6B4F3A"/>
     <ellipse cx="210" cy="149" rx="11" ry="5" fill="#8C7A66"/>
     <ellipse cx="258" cy="123" rx="11" ry="6.5" fill="#6B4F3A"/>
     <ellipse cx="256" cy="120" rx="6" ry="2.6" fill="#8C7A66"/>
     <ellipse cx="88" cy="107" rx="7" ry="4" fill="#6B4F3A"/>
     <path d="M34 140 L78 140 M44 152 L84 152 M28 164 L70 164" stroke="#277DA1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6"/>
     <path d="M72 136 L78 140 L72 144 M78 148 L84 152 L78 156 M64 160 L70 164 L64 168" stroke="#277DA1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["namibia-fairy-circles", "why-ice-floats", "singing-sand-dunes"],
  vocabulary: [
    {
      id: "playa",
      term: { en: "playa", vi: "lòng hồ khô (playa)" },
      explanation: {
        en: "A flat, dry lakebed in a desert. It holds water only briefly after rare rain.",
        vi: "Đáy một hồ đã cạn, bằng phẳng, nằm giữa sa mạc. Nó chỉ đọng nước trong thời gian ngắn sau những trận mưa hiếm hoi.",
      },
    },
    {
      id: "windowpane-ice",
      term: { en: "windowpane ice", vi: "băng mỏng như kính" },
      explanation: {
        en: "Ice only a few millimetres thick, thin and clear like a pane of window glass.",
        vi: "Lớp băng chỉ dày vài milimét, mỏng và trong như tấm kính cửa sổ.",
      },
    },
    {
      id: "ice-shove",
      term: { en: "ice shove", vi: "băng xô đẩy" },
      explanation: {
        en: "When wind or currents drive floating ice against objects or a shore, pushing rocks and soil along.",
        vi: "Hiện tượng gió hay dòng nước đẩy băng trôi ép vào vật cản hoặc bờ, xô cả đá và đất đi theo.",
      },
    },
    {
      id: "time-lapse",
      term: { en: "time-lapse camera", vi: "máy ảnh chụp tua nhanh" },
      explanation: {
        en: "A camera that takes a photo at set intervals, so slow events can be replayed quickly.",
        vi: "Máy ảnh tự chụp sau mỗi khoảng thời gian định sẵn, nhờ đó những diễn biến chậm có thể được xem lại thật nhanh.",
      },
    },
    {
      id: "gps-tracker",
      term: { en: "GPS tracker", vi: "thiết bị định vị GPS" },
      explanation: {
        en: "A small device that uses satellite signals to record exactly where it is and when it moved.",
        vi: "Thiết bị nhỏ dùng tín hiệu vệ tinh để ghi lại chính xác vị trí của nó và thời điểm nó di chuyển.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Nobody knows how the sailing stones move, so it must be magnetism or something stranger.",
      reality:
        "Scientists filmed and tracked the rocks moving in the winter of 2013 to 2014. After rare rain, a shallow pond freezes into thin ice, and light winds push broken ice panels that shove the rocks across the soft mud.",
    },
    vi: {
      myth: "Chẳng ai biết vì sao những hòn đá ở Thung lũng Chết tự di chuyển, nên hẳn là do từ trường hay điều gì còn kỳ bí hơn.",
      reality:
        "Các nhà khoa học đã quay phim và theo dõi những hòn đá di chuyển vào mùa đông năm 2013 sang 2014. Sau những trận mưa hiếm hoi, một vũng nước nông đóng thành lớp băng mỏng, và gió nhẹ đẩy các mảng băng vỡ xô những hòn đá trượt trên lớp bùn mềm.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what moves the heavy rocks across Racetrack Playa?",
      choices: [
        "Fierce winds alone",
        "Thin sheets of floating ice pushed by light winds",
        "Animals rolling them at night",
      ],
      correctIndex: 1,
      explanation:
        "Cameras and GPS trackers showed broken sheets of thin ice, pushed by gentle breezes, shoving the rocks through shallow water over soft mud.",
    },
    vi: {
      question: "Đoán trước: điều gì đẩy những hòn đá nặng trượt trên lòng hồ khô Racetrack?",
      choices: [
        "Chỉ riêng những cơn gió dữ dội",
        "Những tấm băng mỏng nổi trên nước được gió nhẹ đẩy đi",
        "Thú hoang lăn đá vào ban đêm",
      ],
      correctIndex: 1,
      explanation:
        "Máy ảnh và thiết bị GPS cho thấy những tấm băng mỏng vỡ ra, được gió nhẹ đẩy đi, xô những hòn đá trượt qua làn nước nông trên lớp bùn mềm.",
    },
  },
  coReadPrompts: {
    en: [
      "If you found a rock with a long track behind it, what clues would you look for to work out how it moved?",
      "Why do you think nobody saw the rocks move for so many years?",
      "Why is it important to leave the rocks where they are, even if they look like a perfect souvenir?",
    ],
    vi: [
      "Nếu con thấy một hòn đá có vệt dài phía sau, con sẽ tìm manh mối gì để đoán xem nó đã di chuyển thế nào?",
      "Theo con, vì sao suốt nhiều năm chẳng ai nhìn thấy những hòn đá di chuyển?",
      "Vì sao mình nên để những hòn đá ở nguyên chỗ cũ, dù trông chúng rất hợp để mang về làm kỷ niệm?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do the sailing stones of Death Valley move by themselves?",
        dek: "In a California desert, heavy rocks slide across a dry lakebed and leave long tracks. Thin ice and a gentle wind are the secret.",
        body: "In Death Valley, a hot desert in California, there is a flat, dry lakebed called Racetrack Playa. Rocks lie scattered across it, and behind many of them are long tracks in the dried mud, as if the rocks had gone for a walk. Some of these rocks are heavier than a grown-up! For a very long time, nobody had ever seen one move.\n\nThen, in the winter of 2013, scientists finally watched it happen. Here is the trick. After a rare rain, a very shallow pond forms on the lakebed. On cold nights, the top of the pond freezes into ice as thin as a window. In the morning, the sun cracks the ice into big floating sheets. A gentle breeze pushes the sheets, and the sheets push the rocks slowly through the soft mud underneath.\n\nWhen the water dries up, the tracks are left behind. The rocks do not move by magic. They get a push from ice and wind.",
        keyTakeaways: [
          "The sailing stones sit on a flat, dry lakebed in Death Valley, California.",
          "After rain, a shallow pond freezes into very thin ice on cold nights.",
          "Wind pushes floating ice sheets, and the ice pushes the rocks through the mud.",
        ],
        didYouKnow:
          "The rocks creep along at only a few metres per minute. That is much slower than you walk.",
        quiz: {
          question: "What pushes the sailing stones?",
          choices: [
            "Floating sheets of thin ice pushed by the wind",
            "Desert animals at night",
            "Giant magnets under the ground",
          ],
          correctIndex: 0,
          explanation:
            "A gentle wind pushes big, thin sheets of floating ice, and the ice shoves the rocks through the soft mud.",
        },
        previewQuestion: "Guess: can a gentle breeze move a rock heavier than a grown-up?",
        tryAtHome: {
          title: "Ice raft push",
          materials: [
            "A grown-up helper",
            "A flat baking tray",
            "Water and a freezer",
            "A wide, shallow tub or sink",
            "A small pebble",
          ],
          steps: [
            "With your grown-up, pour a very thin layer of water into the tray and freeze it overnight.",
            "Put about 1 centimetre of cold water in the tub. Set the pebble on the bottom so its top pokes out of the water.",
            "Ask your grown-up to pop out the ice sheet, or a big piece of it, and float it on the water just behind the pebble.",
            "Blow gently on the ice. Watch the floating sheet slide and nudge the pebble along, just like on Racetrack Playa.",
          ],
        },
      },
      explorer: {
        title: "Ice, wind, and a decades-old rock mystery",
        dek: "For decades people argued about the moving rocks of Racetrack Playa, until GPS trackers and time-lapse cameras caught them sliding.",
        body: "Racetrack Playa is a dried-up lakebed in Death Valley National Park, California, a few kilometres long and remarkably flat. Rocks tumble onto it from a hillside at one end. Many of them have slid across the cracked mud and left trails, some straight, some curving or zigzagging, and some hundreds of metres long. The heaviest rocks that have moved weigh hundreds of kilograms.\n\nFor decades, people guessed. Maybe very strong winds shoved the rocks. Maybe thick ice froze around them and floated them. Maybe slimy algae made the mud slick. Some even suspected pranks. In the late 1960s and 1970s, geologists Bob Sharp and Dwight Carey named and tracked around 30 rocks for years. They showed that many really did move, but they never saw it happen.\n\nStarting in 2011, cousins Richard Norris and James Norris and their colleagues set up a weather station and time-lapse cameras, and placed rocks fitted with GPS trackers on the playa with the park's permission. In December 2013 they were there when it happened. A pond only a few centimetres deep had frozen into ice just a few millimetres thick. As the sun rose, the ice broke into large panels. Light winds pushed the panels, which shoved the rocks along at a few metres per minute. Some moves lasted seconds, others several minutes. The team published its results in 2014.\n\nThe trails form under the water while the pond still covers them. When it dries, the tracks remain, sometimes for years.",
        keyTakeaways: [
          "Rocks on Racetrack Playa leave trails, some hundreds of metres long.",
          "Old ideas included strong winds, ice collars, slick algae, and pranks.",
          "In 2013 to 2014, cameras and GPS showed thin ice panels pushed by light winds moving the rocks.",
        ],
        didYouKnow:
          "Ice floats because it is less dense than water. That is what lets a sheet only a few millimetres thick ride on the pond and catch the wind.",
        quiz: {
          question: "How thick was the ice that pushed the rocks in 2013?",
          choices: ["About a metre", "About 30 centimetres", "Just a few millimetres"],
          correctIndex: 2,
          explanation:
            "The ice was thin windowpane ice, only a few millimetres thick, but the panels were wide enough to catch plenty of wind.",
        },
        previewQuestion: "Why would it take decades to catch a rock in the act of moving?",
        tryAtHome: {
          title: "Fan versus ice raft",
          materials: [
            "A wide, shallow tub",
            "Water",
            "A thin sheet of ice frozen in a tray",
            "Two similar pebbles",
            "A paper fan or a small battery-powered fan",
            "A ruler and a timer",
          ],
          steps: [
            "Put about 1 centimetre of water in the tub. Place the two pebbles on the bottom at one end so their tops stick out of the water.",
            "Fan the first pebble on its own for 30 seconds. Measure how far it moves. It may not move at all.",
            "Float the ice sheet just behind the second pebble and fan the ice for 30 seconds. Measure again.",
            "Compare your results. A wide sheet of ice catches far more wind than a small rock, which is how a light breeze can move a heavy stone.",
          ],
        },
      },
      adult: {
        title: "How Death Valley's sailing stones were finally caught moving",
        dek: "After decades of guesses, GPS-tagged rocks and time-lapse cameras showed that thin, wind-driven ice does the pushing.",
        body: "Racetrack Playa sits high in a remote corner of Death Valley National Park, an ancient lakebed a few kilometres long and so flat that rain spreads across it as a sheet. Rocks, mostly broken from the dark dolomite hillside at its southern end, lie scattered over the cracked clay. Behind many are furrows, some straight, some curved, some turning sharply, and some running for hundreds of metres. The heaviest rocks known to have moved weigh hundreds of kilograms.\n\nThe trails drew theories for much of the twentieth century: hurricane-force gusts on slick mud, rocks lifted by collars of ice, films of algae, dust devils, and, inevitably, pranksters or stranger forces. Geologists Robert Sharp and Dwight Carey tracked around 30 named rocks from the late 1960s and reported in 1976 that many had moved, apparently in winter and when the surface was wet. They suspected wind on a slippery surface, but nobody saw a move.\n\nRichard Norris, a paleobiologist, and his cousin James Norris, an engineer, set out to catch one, together with colleagues including planetary scientist Ralph Lorenz. With park permission they placed rocks fitted with GPS loggers, a weather station, and time-lapse cameras. In December 2013 they happened to be on site when the playa held a pond a few centimetres deep. Cold nights had frozen its surface into windowpane ice a few millimetres thick. On sunny late mornings the ice broke into panels that could be tens of metres across. Winds of only about 3 to 5 metres per second drove the panels, which pushed rocks at a few metres per minute for spells of seconds to several minutes. Further moves followed into early 2014, and the team described them in PLOS ONE in 2014. Floating ice explains much: it is less dense than water, so it rides on the pond and gathers wind over a large area.\n\nThe recipe is demanding: enough rain to make a pond, freezing nights, sun to break the ice, and wind, all in sequence. That is why moves are rare and seldom seen. If you visit, leave the rocks alone. Collecting is prohibited, rocks have been stolen, and vehicles or footprints on wet clay can scar the surface for years.",
        keyTakeaways: [
          "Sharp and Carey showed in the 1970s that many rocks moved, but no one saw a move until 2013.",
          "Thin windowpane ice, broken into wide panels and pushed by light winds, shoves the rocks across soft mud.",
          "Moves need rain, freezing nights, sun, and wind in sequence, so they are rare.",
        ],
        didYouKnow:
          "The rocks moved so slowly in 2013 that the researchers suggested earlier visitors may have watched it happen without noticing.",
        quiz: {
          question: "What wind speed pushed the ice panels in the 2013 to 2014 observations?",
          choices: [
            "Hurricane-force gusts over 30 metres per second",
            "Light winds of roughly 3 to 5 metres per second",
            "No wind at all, only melting",
          ],
          correctIndex: 1,
          explanation:
            "Light winds were enough, because wide ice panels gather force from the wind over a large area and pass it to the rocks.",
        },
        previewQuestion: "How could a light breeze move a rock weighing hundreds of kilograms?",
      },
      deep_dive: {
        title: "Ice shove on a playa: the physics of Racetrack's moving rocks",
        dek: "Wind on a rock is too weak, wind on an ice sheet is not, and that difference resolved a long-running geological puzzle.",
        body: "The core problem was force. To slide a rock across clay, something has to overcome friction, which grows with the rock's weight. Wind drag on the rock itself grows with its exposed area and with the square of wind speed, and a squat rock offers little area. Estimates from the twentieth century suggested that even on slick, wet mud, large rocks would need gusts of hurricane strength or more. Such winds are not observed on the playa often enough, if at all, to explain the trails. So any wind-driven explanation needed something to collect force over a much larger area.\n\nIce is the obvious candidate, and two versions were proposed. In one, ice freezes around a rock as a collar. Its buoyancy then reduces the rock's effective weight and friction, and the rock floats or nearly floats as the pond deepens. Ralph Lorenz and colleagues explored this idea, often called the ice raft model, around 2011. In the other, an ice sheet acts like a sail. Wind drag over the whole sheet, plus drag from the water moving beneath it, is passed to any rock the sheet presses against. This is essentially ice shove, a process known from lakeshores where wind-driven ice bulldozes boulders.\n\nThe 2014 PLOS ONE study by Richard Norris, James Norris, Lorenz, and colleagues favoured the second mechanism for the moves they recorded. The pond was a few centimetres deep, so rocks were not floated free. The ice was only about 3 to 6 millimetres thick, and on sunny mornings it fractured into floating panels, some tens of metres across. Winds of roughly 3 to 5 metres per second drove the panels at a few metres per minute. Several rocks often moved at the same time. That explains parallel trails that puzzled earlier workers, and as panels rotated or broke, rocks could turn abruptly. Trails were cut under water into soft clay and became visible only after the pond evaporated. Some rocks moved repeatedly over the winter, and the longest recorded displacements exceeded 200 metres.\n\nSeveral questions remain. The researchers observed a handful of events in one winter, and it is not certain that every trail on the playa formed this way. Very large rocks or unusual trail shapes might need thicker ice, stronger winds, ice collars, or combinations of mechanisms. How often the right sequence of rain, frost, sun, and wind occurs, and how a warming climate might change it, is poorly known. Trails have also been reported on a few other playas in the region, where the same physics probably applies but has seldom been observed directly.",
        keyTakeaways: [
          "Wind on a rock alone is far too weak, but wind on a wide ice panel gathers enough force to push it.",
          "The 2014 study observed millimetre-thin ice panels, driven by 3 to 5 metre-per-second winds, shoving rocks at a few metres per minute.",
          "Whether every trail, including those of the largest rocks, formed this way is still uncertain.",
        ],
        didYouKnow:
          "The moving rocks cut their trails while submerged, so the tracks only appeared once the shallow pond dried out.",
        quiz: {
          question: "Why can a thin ice panel move a rock that wind alone cannot?",
          choices: [
            "The panel collects wind drag over a large area and transfers it to the rock",
            "Ice makes the rock lighter by melting part of it",
            "Cold air is much heavier than warm air",
          ],
          correctIndex: 0,
          explanation:
            "Drag grows with area, so a panel tens of metres across gathers far more force than a rock's small exposed face.",
        },
        previewQuestion: "Why couldn't wind alone push the rocks of Racetrack Playa?",
        openQuestions: [
          "Did every trail on Racetrack Playa form by ice shove, or do some need ice collars, stronger winds, or other mechanisms?",
          "How often does the full sequence of rain, frost, sun, and wind happen, and how might climate change alter it?",
          "Could the same physics explain sliding-rock trails seen on other playas, and has it been observed there directly?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao những hòn đá ở Thung lũng Chết tự trượt đi được?",
        dek: "Giữa một sa mạc ở California, những hòn đá nặng trượt trên lòng hồ khô và để lại vệt dài. Bí mật nằm ở lớp băng mỏng và làn gió nhẹ.",
        body: "Ở Thung lũng Chết, một sa mạc nóng bỏng tại bang California nước Mỹ, có một lòng hồ khô bằng phẳng tên là Racetrack Playa. Đá nằm rải rác khắp nơi, và sau lưng nhiều hòn đá là những vệt dài trên lớp bùn khô, cứ như chúng vừa đi dạo một vòng vậy. Có hòn còn nặng hơn cả một người lớn! Suốt rất nhiều năm, chưa ai tận mắt thấy chúng di chuyển.\n\nRồi vào mùa đông năm 2013, các nhà khoa học cuối cùng cũng chứng kiến. Bí mật là thế này. Sau một trận mưa hiếm hoi, một vũng nước rất nông đọng lại trên lòng hồ. Những đêm lạnh, mặt nước đóng thành lớp băng mỏng như tấm kính cửa sổ. Sáng ra, nắng làm băng nứt thành những tấm lớn nổi trên mặt nước. Làn gió nhẹ đẩy các tấm băng, và tấm băng lại đẩy những hòn đá chầm chậm trượt trên lớp bùn mềm bên dưới.\n\nKhi nước khô đi, các vệt trượt vẫn còn ở lại. Những hòn đá chẳng hề có phép thuật. Chúng chỉ được băng và gió đẩy giúp mà thôi.",
        keyTakeaways: [
          "Những hòn đá biết trượt nằm trên một lòng hồ khô bằng phẳng ở Thung lũng Chết, California.",
          "Sau mưa, vũng nước nông đóng thành lớp băng rất mỏng vào những đêm lạnh.",
          "Gió đẩy các tấm băng nổi, và băng đẩy đá trượt qua lớp bùn.",
        ],
        didYouKnow:
          "Những hòn đá chỉ nhích đi vài mét mỗi phút, chậm hơn con đi bộ nhiều.",
        quiz: {
          question: "Cái gì đẩy những hòn đá trượt đi?",
          choices: [
            "Những tấm băng mỏng nổi trên nước được gió đẩy",
            "Thú hoang trong sa mạc vào ban đêm",
            "Những thỏi nam châm khổng lồ dưới lòng đất",
          ],
          correctIndex: 0,
          explanation:
            "Làn gió nhẹ đẩy những tấm băng mỏng và rộng nổi trên nước, và băng xô những hòn đá trượt qua lớp bùn mềm.",
        },
        previewQuestion: "Đoán xem: một làn gió nhẹ có đẩy nổi hòn đá nặng hơn người lớn không?",
        tryAtHome: {
          title: "Bè băng đẩy sỏi",
          materials: [
            "Một người lớn giúp đỡ",
            "Một khay nướng bánh phẳng",
            "Nước và tủ đá",
            "Một chậu rộng và nông, hoặc bồn rửa",
            "Một viên sỏi nhỏ",
          ],
          steps: [
            "Cùng người lớn đổ một lớp nước thật mỏng vào khay rồi để vào tủ đá qua đêm.",
            "Đổ khoảng 1 xăng-ti-mét nước lạnh vào chậu. Đặt viên sỏi xuống đáy sao cho đầu sỏi nhô lên khỏi mặt nước.",
            "Nhờ người lớn lấy tấm băng ra, cả tấm hay một mảng to đều được, rồi thả nổi ngay phía sau viên sỏi.",
            "Thổi nhẹ vào tấm băng. Xem tấm băng nổi trượt đi và đẩy viên sỏi nhích theo, y như ở Racetrack Playa.",
          ],
        },
      },
      explorer: {
        title: "Băng, gió và bí ẩn hòn đá kéo dài hàng chục năm",
        dek: "Suốt nhiều thập kỷ, người ta tranh cãi về những hòn đá biết đi ở Racetrack Playa, cho đến khi thiết bị GPS và máy ảnh chụp tua nhanh bắt quả tang chúng đang trượt.",
        body: "Racetrack Playa là một lòng hồ đã cạn trong Vườn quốc gia Thung lũng Chết ở California, dài vài kilômét và phẳng đến lạ lùng. Đá từ sườn đồi ở một đầu hồ lăn xuống. Nhiều hòn đã trượt trên lớp bùn nứt nẻ và để lại vệt, có vệt thẳng, có vệt cong hay ngoằn ngoèo, có vệt dài hàng trăm mét. Những hòn nặng nhất từng di chuyển nặng tới hàng trăm kilôgam.\n\nSuốt nhiều thập kỷ, người ta chỉ biết đoán. Có thể gió cực mạnh đã xô đá đi. Có thể băng dày đóng quanh đá rồi làm đá nổi lên. Có thể lớp tảo nhớt khiến bùn trơn trượt. Có người còn ngờ là ai đó bày trò đùa. Từ cuối thập niên 1960 sang thập niên 1970, hai nhà địa chất Bob Sharp và Dwight Carey đặt tên và theo dõi khoảng 30 hòn đá trong nhiều năm. Họ chứng minh rằng nhiều hòn thật sự đã di chuyển, nhưng chưa bao giờ nhìn thấy cảnh đó.\n\nTừ năm 2011, hai anh em họ Richard Norris và James Norris cùng các đồng nghiệp dựng một trạm thời tiết, đặt máy ảnh chụp tua nhanh và thả những hòn đá gắn thiết bị GPS lên lòng hồ, với sự cho phép của ban quản lý vườn. Tháng 12 năm 2013, họ có mặt đúng lúc chuyện xảy ra. Một vũng nước chỉ sâu vài xăng-ti-mét đã đóng thành lớp băng dày vỏn vẹn vài milimét. Khi mặt trời lên, băng vỡ thành những mảng lớn. Gió nhẹ đẩy các mảng băng, và băng xô đá đi với tốc độ vài mét mỗi phút. Có lần đá chỉ nhích vài giây, có lần trượt suốt mấy phút liền. Nhóm công bố kết quả vào năm 2014.\n\nCác vệt trượt hình thành dưới nước, khi vũng nước còn phủ kín. Lúc nước khô đi, vệt vẫn còn đó, có khi tới nhiều năm.",
        keyTakeaways: [
          "Đá ở Racetrack Playa để lại những vệt trượt, có vệt dài hàng trăm mét.",
          "Các giả thuyết cũ gồm gió cực mạnh, vòng băng bao quanh đá, tảo trơn và trò đùa của ai đó.",
          "Mùa đông 2013 sang 2014, máy ảnh và GPS cho thấy những mảng băng mỏng được gió nhẹ đẩy đã làm đá di chuyển.",
        ],
        didYouKnow:
          "Băng nổi được vì nó nhẹ hơn nước. Nhờ vậy, một tấm băng chỉ dày vài milimét vẫn nằm trên mặt vũng và hứng được gió.",
        quiz: {
          question: "Lớp băng đẩy đá đi vào năm 2013 dày khoảng bao nhiêu?",
          choices: ["Khoảng một mét", "Khoảng 30 xăng-ti-mét", "Chỉ vài milimét"],
          correctIndex: 2,
          explanation:
            "Đó là lớp băng mỏng như kính, chỉ dày vài milimét, nhưng các mảng băng đủ rộng để hứng được rất nhiều gió.",
        },
        previewQuestion: "Vì sao phải mất hàng chục năm mới bắt quả tang được một hòn đá đang di chuyển?",
        tryAtHome: {
          title: "Quạt gió và bè băng",
          materials: [
            "Một chậu rộng và nông",
            "Nước",
            "Một tấm băng mỏng làm đông trong khay",
            "Hai viên sỏi giống nhau",
            "Một chiếc quạt giấy hoặc quạt nhỏ chạy pin",
            "Thước kẻ và đồng hồ bấm giờ",
          ],
          steps: [
            "Đổ khoảng 1 xăng-ti-mét nước vào chậu. Đặt hai viên sỏi xuống đáy ở một đầu chậu sao cho đầu sỏi nhô khỏi mặt nước.",
            "Quạt riêng viên sỏi thứ nhất trong 30 giây. Đo xem nó đi được bao xa. Có khi nó chẳng nhúc nhích chút nào.",
            "Thả tấm băng nổi ngay sau viên sỏi thứ hai rồi quạt vào tấm băng trong 30 giây. Đo lại lần nữa.",
            "So sánh kết quả. Tấm băng rộng hứng được nhiều gió hơn hẳn một viên đá nhỏ, và đó là cách làn gió nhẹ đẩy được cả hòn đá nặng.",
          ],
        },
      },
      adult: {
        title: "Cuối cùng cũng bắt quả tang những hòn đá biết đi ở Thung lũng Chết",
        dek: "Sau nhiều thập kỷ phỏng đoán, những hòn đá gắn GPS và máy ảnh chụp tua nhanh đã cho thấy chính lớp băng mỏng được gió đẩy là thứ xô đá đi.",
        body: "Racetrack Playa nằm trên cao ở một góc hẻo lánh của Vườn quốc gia Thung lũng Chết. Đó là một lòng hồ cổ dài vài kilômét, phẳng đến mức mưa xuống là nước loang ra thành một lớp mỏng. Đá, phần lớn vỡ ra từ sườn đồi đá dolomit sẫm màu ở đầu phía nam, nằm rải rác trên mặt sét nứt nẻ. Phía sau nhiều hòn là những rãnh trượt, có rãnh thẳng, có rãnh cong, có rãnh ngoặt gấp, có rãnh kéo dài hàng trăm mét. Những hòn nặng nhất từng được biết là đã di chuyển nặng tới hàng trăm kilôgam.\n\nSuốt phần lớn thế kỷ 20, các vệt trượt khơi lên đủ loại giả thuyết: gió mạnh như bão trên mặt bùn trơn, đá được những vòng băng nâng lên, màng tảo, lốc bụi, và tất nhiên cả kẻ chơi khăm hay những thế lực kỳ bí hơn. Hai nhà địa chất Robert Sharp và Dwight Carey theo dõi khoảng 30 hòn đá được đặt tên từ cuối thập niên 1960, và năm 1976 họ báo cáo rằng nhiều hòn đã dịch chuyển, có vẻ là vào mùa đông và khi mặt hồ ẩm ướt. Họ nghi là gió thổi trên bề mặt trơn, nhưng chưa ai chứng kiến một lần đá di chuyển.\n\nRichard Norris, một nhà cổ sinh vật học, và người anh em họ James Norris, một kỹ sư, quyết tâm bắt quả tang, cùng với các đồng nghiệp, trong đó có nhà khoa học hành tinh Ralph Lorenz. Được ban quản lý vườn cho phép, họ đặt những hòn đá gắn thiết bị ghi GPS, một trạm thời tiết và máy ảnh chụp tua nhanh. Tháng 12 năm 2013, họ tình cờ có mặt đúng lúc lòng hồ đọng một vũng nước sâu vài xăng-ti-mét. Những đêm lạnh đã làm mặt nước đóng thành lớp băng mỏng như kính, dày vài milimét. Vào những buổi gần trưa nắng ráo, băng vỡ thành những mảng có thể rộng hàng chục mét. Gió chỉ khoảng 3 đến 5 mét mỗi giây đã đủ đẩy các mảng băng, và chúng xô đá đi với tốc độ vài mét mỗi phút, mỗi đợt kéo dài từ vài giây đến vài phút. Những lần di chuyển khác tiếp nối sang đầu năm 2014, và nhóm mô tả chúng trên tạp chí PLOS ONE năm 2014. Việc băng nổi lý giải được nhiều điều: băng nhẹ hơn nước nên nằm trên mặt vũng và hứng gió trên cả một diện tích lớn.\n\nCông thức này rất khắt khe: đủ mưa để thành vũng, đêm đủ lạnh để đóng băng, nắng để làm vỡ băng, rồi gió, tất cả phải đến đúng thứ tự. Vì vậy đá hiếm khi di chuyển và càng hiếm khi có người thấy. Nếu bạn ghé thăm, hãy để yên những hòn đá. Nhặt đá mang về là bị cấm, đã từng có đá bị đánh cắp, còn vết bánh xe hay dấu chân trên lớp sét ướt có thể hằn lại nhiều năm.",
        keyTakeaways: [
          "Thập niên 1970, Sharp và Carey cho thấy nhiều hòn đá đã dịch chuyển, nhưng phải đến năm 2013 mới có người chứng kiến.",
          "Lớp băng mỏng như kính, vỡ thành những mảng rộng và được gió nhẹ đẩy, xô đá trượt trên bùn mềm.",
          "Đá chỉ di chuyển khi có mưa, đêm giá lạnh, nắng và gió theo đúng trình tự, nên hiện tượng này rất hiếm.",
        ],
        didYouKnow:
          "Năm 2013, những hòn đá di chuyển chậm đến nỗi các nhà nghiên cứu cho rằng có thể đã từng có du khách chứng kiến cảnh ấy mà chẳng để ý.",
        quiz: {
          question: "Trong các quan sát năm 2013 sang 2014, gió mạnh cỡ nào đã đẩy các mảng băng?",
          choices: [
            "Gió giật cấp bão, trên 30 mét mỗi giây",
            "Gió nhẹ, khoảng 3 đến 5 mét mỗi giây",
            "Không có gió, băng chỉ tan ra",
          ],
          correctIndex: 1,
          explanation:
            "Gió nhẹ là đủ, vì những mảng băng rộng gom lực gió trên một diện tích lớn rồi truyền sang đá.",
        },
        previewQuestion: "Làm sao một làn gió nhẹ có thể đẩy một hòn đá nặng hàng trăm kilôgam?",
      },
      deep_dive: {
        title: "Băng xô đẩy trên lòng hồ khô: vật lý của những hòn đá ở Racetrack",
        dek: "Gió thổi vào hòn đá thì quá yếu, gió thổi vào tấm băng thì không, và khác biệt ấy đã giải được một câu đố địa chất kéo dài.",
        body: "Mấu chốt của bài toán là lực. Muốn đẩy một hòn đá trượt trên mặt sét, phải thắng được ma sát, mà ma sát tăng theo trọng lượng của đá. Lực cản của gió lên chính hòn đá tăng theo diện tích hứng gió và theo bình phương tốc độ gió, trong khi một hòn đá thấp và chắc chỉ có diện tích hứng gió nhỏ. Các ước tính trong thế kỷ 20 cho rằng ngay cả trên lớp bùn ướt trơn, những hòn đá lớn vẫn cần gió giật mạnh cỡ bão hoặc hơn. Gió như vậy không xuất hiện trên lòng hồ đủ thường xuyên, nếu có, để giải thích các vệt trượt. Vì thế, mọi lời giải thích dựa vào gió đều cần thêm một thứ gom lực trên một diện tích lớn hơn nhiều.\n\nBăng là ứng viên hiển nhiên, và có hai phiên bản được đưa ra. Ở phiên bản thứ nhất, băng đóng quanh hòn đá thành một chiếc vòng. Lực nổi của vòng băng làm giảm trọng lượng hiệu dụng và ma sát của đá, và khi vũng nước sâu thêm, đá nổi lên hoặc gần như nổi. Ralph Lorenz và cộng sự đã khảo sát ý tưởng này, thường gọi là mô hình bè băng, vào khoảng năm 2011. Ở phiên bản thứ hai, tấm băng hoạt động như một cánh buồm. Lực cản của gió trên toàn bộ tấm băng, cộng với lực kéo của dòng nước chảy bên dưới, được truyền sang bất kỳ hòn đá nào mà tấm băng tì vào. Về bản chất đây là hiện tượng băng xô đẩy, vốn đã được biết đến ở bờ các hồ nước, nơi băng bị gió lùa ủi cả những tảng đá lớn.\n\nNghiên cứu năm 2014 trên tạp chí PLOS ONE của Richard Norris, James Norris, Lorenz và cộng sự nghiêng về cơ chế thứ hai cho những lần di chuyển mà họ ghi lại. Vũng nước chỉ sâu vài xăng-ti-mét, nên đá không hề được nâng nổi. Băng chỉ dày khoảng 3 đến 6 milimét, và vào những buổi sáng nắng, nó vỡ thành các mảng nổi, có mảng rộng hàng chục mét. Gió khoảng 3 đến 5 mét mỗi giây đẩy các mảng băng đi với tốc độ vài mét mỗi phút. Nhiều hòn đá thường cùng di chuyển một lúc. Điều này giải thích những vệt trượt song song từng làm các nhà nghiên cứu trước đó bối rối, và khi các mảng băng xoay hay vỡ ra, đá có thể đột ngột đổi hướng. Các vệt được khắc dưới nước vào lớp sét mềm và chỉ lộ ra sau khi vũng nước bốc hơi. Một số hòn đá di chuyển nhiều lần trong mùa đông đó, và quãng dịch chuyển dài nhất được ghi nhận vượt quá 200 mét.\n\nVẫn còn vài câu hỏi. Các nhà nghiên cứu mới quan sát được một số ít sự kiện trong một mùa đông, nên chưa chắc mọi vệt trượt trên lòng hồ đều hình thành theo cách này. Những hòn đá rất lớn hay những vệt có hình dạng lạ có thể cần băng dày hơn, gió mạnh hơn, vòng băng, hoặc sự kết hợp của nhiều cơ chế. Trình tự mưa, sương giá, nắng và gió đúng kiểu ấy diễn ra thường xuyên đến đâu, và khí hậu ấm lên có thể thay đổi nó ra sao, vẫn còn ít được biết. Vệt đá trượt cũng được ghi nhận ở một vài lòng hồ khô khác trong vùng, nơi có lẽ cùng một cơ chế vật lý đang hoạt động, nhưng hiếm khi được quan sát trực tiếp.",
        keyTakeaways: [
          "Gió thổi riêng vào hòn đá thì quá yếu, nhưng gió thổi lên một mảng băng rộng gom đủ lực để đẩy đá đi.",
          "Nghiên cứu năm 2014 ghi nhận những mảng băng dày vài milimét, được gió 3 đến 5 mét mỗi giây đẩy, xô đá đi vài mét mỗi phút.",
          "Liệu mọi vệt trượt, kể cả vệt của những hòn đá lớn nhất, có hình thành theo cách này hay không vẫn chưa chắc chắn.",
        ],
        didYouKnow:
          "Những hòn đá khắc vệt trượt khi đang chìm dưới nước, nên vệt chỉ hiện ra sau khi vũng nước nông khô cạn.",
        quiz: {
          question: "Vì sao một mảng băng mỏng đẩy được hòn đá mà riêng gió không đẩy nổi?",
          choices: [
            "Mảng băng gom lực cản của gió trên một diện tích lớn rồi truyền sang hòn đá",
            "Băng làm tan một phần hòn đá nên đá nhẹ đi",
            "Không khí lạnh nặng hơn không khí nóng rất nhiều",
          ],
          correctIndex: 0,
          explanation:
            "Lực cản tăng theo diện tích, nên một mảng băng rộng hàng chục mét gom được nhiều lực hơn hẳn mặt hứng gió nhỏ bé của hòn đá.",
        },
        previewQuestion: "Vì sao riêng gió không thể đẩy những hòn đá ở Racetrack Playa?",
        openQuestions: [
          "Mọi vệt trượt ở Racetrack Playa đều do băng xô đẩy, hay có vệt cần đến vòng băng, gió mạnh hơn hoặc cơ chế khác?",
          "Trình tự đầy đủ gồm mưa, sương giá, nắng và gió xảy ra thường xuyên đến đâu, và biến đổi khí hậu có thể thay đổi nó thế nào?",
          "Cùng cơ chế vật lý ấy có giải thích được vệt đá trượt ở những lòng hồ khô khác không, và đã có ai quan sát trực tiếp ở đó chưa?",
        ],
      },
    },
  },
});
