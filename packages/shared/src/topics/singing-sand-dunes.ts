import { defineTopic, svg } from "../define.ts";

export const singingSandDunes = defineTopic({
  slug: "singing-sand-dunes",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="66" cy="46" r="34" fill="#F6C453" opacity="0.35"/>
     <circle cx="66" cy="46" r="22" fill="#F6C453"/>
     <path d="M0 132 C30 118 70 96 104 94 C124 93 144 104 168 124 C200 112 236 104 270 106 C292 107 308 112 320 116 L320 200 L0 200 Z" fill="#E9C46A"/>
     <path d="M104 94 C96 108 104 120 92 140 L168 140 L168 124 C144 104 124 93 104 94 Z" fill="#C9844A" opacity="0.55"/>
     <path d="M0 188 C60 176 110 124 170 80 C188 68 204 62 218 66 C240 74 262 120 300 168 C308 176 314 178 320 178 L320 200 L0 200 Z" fill="#F4A261"/>
     <path d="M212 64 C196 92 210 128 172 200 L320 200 L320 178 C314 178 308 176 300 168 C262 120 240 74 218 66 Z" fill="#C9844A"/>
     <path d="M212 64 C196 92 210 128 172 200" stroke="#F4E1C1" stroke-width="2" fill="none" opacity="0.55"/>
     <path d="M218 86 C224 112 222 140 212 172 M232 96 C242 122 242 150 236 182 M248 116 C258 138 262 160 260 188" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <path d="M30 178 C80 166 116 140 150 114 M60 190 C110 176 140 152 172 128" stroke="#E07A5F" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.3"/>
     <circle cx="214" cy="192" r="2.2" fill="#8C7A66"/>
     <circle cx="230" cy="188" r="1.8" fill="#8C7A66"/>
     <circle cx="246" cy="193" r="2.2" fill="#8C7A66"/>
     <circle cx="262" cy="189" r="1.6" fill="#8C7A66"/>
     <circle cx="276" cy="194" r="1.8" fill="#8C7A66"/>
     <path d="M257 81 A34 34 0 0 1 274 110" stroke="#6D597A" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.85"/>
     <path d="M266 65 A52 52 0 0 1 292 110" stroke="#6D597A" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.55"/>
     <path d="M275 49 A70 70 0 0 1 310 110" stroke="#6D597A" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.3"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["why-do-cats-purr", "why-do-earthquakes-happen", "blood-falls-antarctica"],
  vocabulary: [
    {
      id: "slip-face",
      term: { en: "slip face", vi: "sườn trượt" },
      explanation: {
        en: "The steep, downwind side of a dune, where sand piles up and then slides down in avalanches.",
        vi: "Sườn dốc phía khuất gió của cồn cát, nơi cát dồn lại rồi lở xuống thành từng đợt.",
      },
    },
    {
      id: "booming-dune",
      term: { en: "booming dune", vi: "cồn cát hát" },
      explanation: {
        en: "A dune that gives out a loud, low hum when sand avalanches down its slip face.",
        vi: "Cồn cát phát ra tiếng ngân trầm và vang khi cát lở xuống sườn trượt.",
      },
    },
    {
      id: "well-sorted-sand",
      term: { en: "well-sorted sand", vi: "cát chọn lọc tốt" },
      explanation: {
        en: "Sand whose grains are all close to the same size.",
        vi: "Cát có các hạt gần như cùng một cỡ.",
      },
    },
    {
      id: "hertz",
      term: { en: "hertz (Hz)", vi: "héc (Hz)" },
      explanation: {
        en: "A unit that counts vibrations per second. Booming dunes usually hum somewhere around 70 to 110 Hz.",
        vi: "Đơn vị đếm số lần dao động mỗi giây. Cồn cát hát thường ngân ở khoảng 70 đến 110 Hz.",
      },
    },
    {
      id: "waveguide",
      term: { en: "waveguide", vi: "ống dẫn sóng" },
      explanation: {
        en: "A layer or channel that traps waves and guides them along, the way a pipe guides sound.",
        vi: "Một lớp hay một đường dẫn giữ sóng lại bên trong và dẫn sóng đi, giống như cái ống dẫn âm thanh.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Singing dunes are just the wind whistling over the sand.",
      reality:
        "The hum comes from the sand itself as it avalanches down a dune's steep slip face. Wind can set off an avalanche, but even on a calm day a person sliding down the slope can make a booming dune sing.",
    },
    vi: {
      myth: "Cồn cát hát chỉ là tiếng gió rít qua mặt cát.",
      reality:
        "Tiếng ngân đến từ chính cát khi cát lở xuống sườn trượt dốc đứng của cồn. Gió có thể gây ra trận lở, nhưng ngay cả hôm lặng gió, một người ngồi trượt xuống sườn cát cũng có thể làm cồn cát cất tiếng.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what makes a booming dune hum?",
      choices: [
        "Wind whistling over the top",
        "Sand avalanching down the steep side",
        "Water flowing deep under the dune",
      ],
      correctIndex: 1,
      explanation:
        "The hum starts when a sheet of dry sand slides down the dune's steep slip face.",
    },
    vi: {
      question: "Đoán trước: điều gì làm cồn cát hát ngân lên?",
      choices: [
        "Gió rít qua đỉnh cồn",
        "Cát lở xuống sườn dốc",
        "Nước chảy ngầm sâu bên dưới cồn cát",
      ],
      correctIndex: 1,
      explanation:
        "Tiếng ngân bắt đầu khi một mảng cát khô trượt xuống sườn trượt dốc đứng của cồn cát.",
    },
  },
  coReadPrompts: {
    en: [
      "What everyday sounds are low and humming, like a booming dune?",
      "Why do you think damp sand stays quiet?",
      "If you could visit one singing dune, which desert would you pick, and why?",
    ],
    vi: [
      "Con biết những âm thanh trầm, ù ù nào giống tiếng cồn cát hát?",
      "Theo con, vì sao cát ẩm lại im lặng?",
      "Nếu được đến thăm một cồn cát biết hát, con muốn đến sa mạc nào, vì sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do some sand dunes sing?",
        dek: "When dry sand slides down a steep dune, some dunes make a deep, humming song.",
        body: "Imagine climbing a giant hill of sand in the desert. You sit at the top and slide down the steep side. As the sand rushes down with you, the whole dune starts to hum, low and loud, like a huge cello or an airplane far away. Scientists call these booming dunes.\n\nThe song comes from the sand itself. Millions of tiny grains tumble down the slope together, bumping and rubbing as they go. When the grains move in step, their tiny bumps join into one big hum that you can feel in your tummy. Only a few dozen places on Earth have dunes like this, in deserts in China, Africa, Arabia, and the United States.\n\nNot every kind of sand can sing. It must be very dry, and the grains must be round, smooth, and almost all the same size. If rain makes the sand damp, the dune goes quiet until the sun dries it out again.",
        keyTakeaways: [
          "Some dunes hum when dry sand slides down their steep side.",
          "The sound comes from millions of grains moving together.",
          "Singing sand must be dry, smooth, and evenly sized.",
        ],
        didYouKnow:
          "Mingsha Shan in China has a name that means Singing Sand Mountain. Visitors slide down its dunes, and on dry days the sand can hum back.",
        quiz: {
          question: "What kind of sand can sing?",
          choices: [
            "Wet, muddy sand",
            "Sand mixed with pebbles and shells",
            "Very dry sand with round grains that are all about the same size",
          ],
          correctIndex: 2,
          explanation:
            "Booming dunes need dry, smooth, evenly sized grains that can slide down together.",
        },
        previewQuestion: "Guess: can a hill of sand make music?",
        tryAtHome: {
          title: "Make a mini sand avalanche",
          materials: [
            "A baking tray or shallow box",
            "Dry sand, salt, or uncooked rice",
            "A spoon",
            "A little water in a cup",
          ],
          steps: [
            "Ask a grown-up where it is okay to make a little mess, such as outside or on newspaper.",
            "Pile the dry sand at one end of the tray to make a small dune.",
            "Slowly lift that end of the tray until the sand starts to slide. Watch it pour down like a waterfall and listen closely.",
            "Stir a spoon of water into some of the sand and try again. Damp sand clumps and sticks instead of flowing.",
            "Real booming dunes need huge slopes of special desert sand, but you just made the same kind of sand avalanche.",
          ],
        },
      },
      explorer: {
        title: "How a dune turns into a giant instrument",
        dek: "A booming dune hums a steady low note when its slip face avalanches, and only dry, rounded, evenly sized sand can do it.",
        body: "Wind builds a dune by pushing sand up its gentle side. At the top, sand piles up until the far side gets too steep, at about 30 to 35 degrees, and then it gives way in an avalanche. That steep side is called the slip face, and it is where a booming dune sings.\n\nThe song is a low, steady hum, usually somewhere between about 70 and 110 hertz. That means 70 to 110 vibrations every second, close to the low notes of a cello. It can be surprisingly loud, and it keeps going as long as the sand keeps sliding. People can start it by pushing sand over the crest or by sliding down the slope, and natural avalanches can set it off too.\n\nNot every dune can boom. The grains must be very dry, well rounded, and well sorted, which means they are nearly all the same size. A little moisture glues grains together so they stop flowing freely, which is why booming dunes often go quiet after rain. Booming dunes are rare. They are known near Dunhuang in China, in parts of the Sahara and the Arabian Peninsula, and at the Eureka Dunes in California. Do not confuse them with squeaky beach sand. Beach sand can squeak under your feet, but that sound is short and much higher.",
        keyTakeaways: [
          "Booming happens when sand avalanches down a dune's steep slip face.",
          "The hum is low, usually about 70 to 110 vibrations per second.",
          "Only very dry, rounded, evenly sized sand can boom, and rain silences it.",
        ],
        didYouKnow:
          "Marco Polo wrote of a desert where travelers said they heard spirit voices, drums, and other instruments. Some people think he was describing booming sand.",
        quiz: {
          question: "Why does a booming dune often go quiet after rain?",
          choices: [
            "Damp grains stick together and cannot slide freely",
            "Rain makes the dune too cold to sing",
            "Rain washes all the sand away",
          ],
          correctIndex: 0,
          explanation:
            "Even a little moisture glues grains together, so the slip face stops flowing smoothly.",
        },
        previewQuestion: "What does sand need to be like for a dune to sing?",
        tryAtHome: {
          title: "Clapping in sync: noise versus a note",
          materials: ["Three or more people", "Your hands"],
          steps: [
            "Everyone claps at their own speed, at random. Listen: it sounds like rain, with no clear beat.",
            "Now everyone claps together, in time with one leader. The sound gets louder and the beat is easy to hear.",
            "One idea about booming dunes is that grains in the avalanche start bumping in step, like your clapping in time. Bumps about 100 times a second would blend into a low hum.",
          ],
        },
      },
      adult: {
        title: "What it takes for a sand dune to boom",
        dek: "A booming dune hums at a steady low pitch when its slip face avalanches, but only if the sand is dry, rounded, and evenly sized.",
        body: "Booming dunes produce one of nature's strangest sounds: a loud, low, sustained hum, often compared to a propeller plane, a didgeridoo, or an organ pipe. The note is surprisingly pure. Depending on the dune, its main frequency usually sits somewhere around 70 to 110 hertz, with fainter overtones above it. People standing nearby often say they feel it in their chest as much as hear it, and the sand itself can be felt vibrating underfoot.\n\nThe trigger is always an avalanche. Wind pushes sand up a dune's gentle windward side and drops it just past the crest, so the downwind slip face steepens until it fails at roughly 30 to 35 degrees. When a large sheet of sand slides, naturally or because someone has slid down it, the dune can start to boom and keep going for as long as the flow lasts. Small slumps tend to give only short bursts. Researchers trigger booming on purpose by sitting and sliding down the slope, which is also a popular tourist activity at Mingsha Shan near Dunhuang in China.\n\nThe sand has to meet strict conditions. Booming sand is very dry, and its grains are rounded and well sorted, meaning they are close to the same size. Moisture seems to be the main enemy. A little dampness binds grains together, and booming dunes often fall silent after rain until the surface dries. These conditions help explain why booming dunes are rare. Only a few dozen sites are known, including Mingsha Shan, parts of the Sahara and the Arabian Peninsula, and the Eureka Dunes in Death Valley National Park, California. Marco Polo described a desert where travelers heard voices and the sound of drums, and later writers have suggested he was hearing the dunes.\n\nBooming is not the same as squeaking. Clean sand on some beaches squeaks or whistles when you walk on it, but that sound is short and much higher-pitched. The physics of booming is still debated. One group of researchers argues that grains in the sliding layer collide in sync and set the pitch themselves. Another argues that the dune's dry surface layer traps and shapes the sound, like a resonating chamber. Both agree the sand has to slide. They disagree about what chooses the note.",
        keyTakeaways: [
          "A booming dune's hum is low and nearly pure, often around 70 to 110 hertz.",
          "It happens only when sand avalanches down the slip face, and only with dry, rounded, well-sorted grains.",
          "Scientists agree on the trigger but still debate what sets the pitch.",
        ],
        didYouKnow:
          "In his account of the Beagle voyage, Charles Darwin mentioned a hill in Chile that local people called El Bramador, meaning the roarer or bellower.",
        quiz: {
          question: "How is squeaking beach sand different from a booming dune?",
          choices: [
            "It is lower and louder",
            "It gives a short, higher-pitched squeak instead of a long, low hum",
            "It only makes sound when the sand is wet",
          ],
          correctIndex: 1,
          explanation:
            "Squeaking sand makes brief, higher sounds underfoot. Booming is a sustained low note from a large avalanche.",
        },
        previewQuestion: "Why can one dune boom while the dune next door stays silent?",
      },
      deep_dive: {
        title: "Booming dunes: synchronised grains or a resonating dune?",
        dek: "One school says colliding grains lock into step and set the note. Another says the dune's dry surface layer works as a waveguide. The data have not settled it.",
        body: "A booming emission is a sustained, nearly monochromatic sound. Its fundamental frequency usually falls somewhere between about 70 and 110 Hz, depending on the site, with harmonics above it. It appears only during avalanches on the slip face, which sits near the angle of repose, and only in dry, well-sorted, well-rounded sand. A few dozen booming sites are known worldwide. The puzzle is the purity of the tone. A falling sheet of sand is a chaotic flow of grains, yet it produces something closer to a held note than a hiss. Two lines of research give different answers about what selects that note.\n\nThe first comes from French physicists, among them Bruno Andreotti and a group led by Stéphane Douady, starting in the mid-2000s. They focus on the shear layer at the base of the avalanche, where grains ride over the grains beneath them. In a gravity-driven granular flow the shear rate scales roughly as the square root of gravity divided by grain diameter, so each grain passes its neighbors at a rate set mostly by grain size. For desert grains a few tenths of a millimeter across, that rate lands in the region of 100 Hz. The claim is that the collisions synchronise. The sound wave in the sand nudges the grains into step, and the moving surface then acts like the cone of a loudspeaker. Douady's group reported that the pitch measured at several dune fields tracked grain size roughly as this model predicts, and that desert sand could be made to boom in laboratory channels, far from any dune.\n\nThe second comes from a team at the California Institute of Technology, including Nathalie Vriend and Melany Hunt, who studied the Eureka and Dumont dunes in California with geophones and seismic surveys. They found that booming dunes were layered: a loose, dry surface layer in which sound travels slowly, sitting on denser sand in which it travels faster. Sound energy can bounce around inside that top layer, which then behaves like a waveguide or resonator. In this account the thickness of the layer and the sound speeds in it help set the frequency, and the avalanche mainly supplies the energy. Since moisture changes how sand is packed below the surface, the idea could also help explain why booming comes and goes with the weather.\n\nEach account has evidence the other has to explain. Booming in the lab, with no layered dune beneath, and a pitch that follows grain size favor the synchronisation view. Field measurements that link booming to a layered dune favor the waveguide view. Some researchers suspect both are partly right, with the grains generating and locking the oscillation and the dune filtering or amplifying it. Other questions remain open: why dryness and narrow sorting matter so much, what role grain surfaces play, how millions of grains fall into step at all, and why squeaking beach sand, which also needs clean, rounded grains, gives a far higher and shorter sound.",
        keyTakeaways: [
          "Booming is a sustained, nearly pure tone of roughly 70 to 110 Hz made only by avalanching dry, well-sorted sand.",
          "The synchronisation model ties the pitch to grain collisions whose rate is set by grain size and gravity.",
          "The waveguide model ties it to a dry surface layer that traps sound, and the debate is still open.",
        ],
        didYouKnow:
          "If the synchronisation model is right, the same sand avalanching under weaker gravity, as on Mars, should hum at a lower pitch.",
        quiz: {
          question: "In the synchronisation model, what mainly sets the booming pitch?",
          choices: [
            "The thickness of the dune's dry surface layer",
            "The total height of the dune",
            "The rate of grain collisions in the sliding layer, set mostly by grain size and gravity",
          ],
          correctIndex: 2,
          explanation:
            "Shear in a gravity-driven grain flow scales with the square root of gravity over grain diameter, which puts collision rates near the observed pitch.",
        },
        previewQuestion: "Do the grains choose the note, or does the dune?",
        openQuestions: [
          "In the field, do synchronised grain collisions, a surface-layer waveguide, or both set the pitch of booming?",
          "Why do dryness, roundness, and narrow grain-size sorting matter so much, and do grain surfaces play a role?",
          "How do millions of colliding grains fall into step, and why do small avalanches give only short bursts?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao có những cồn cát biết hát?",
        dek: "Khi cát khô trượt xuống sườn dốc, có những cồn cát ngân lên một tiếng trầm và vang.",
        body: "Bạn thử tưởng tượng mình leo lên một đồi cát khổng lồ giữa sa mạc. Bạn ngồi trên đỉnh rồi trượt xuống sườn dốc. Cát ào ào chảy xuống theo bạn, và cả cồn cát bỗng ngân lên một tiếng trầm và to, nghe như tiếng một cây đàn khổng lồ hay tiếng máy bay vọng lại từ xa. Các nhà khoa học gọi đó là những cồn cát biết hát.\n\nTiếng hát ấy đến từ chính những hạt cát. Hàng triệu hạt cát tí hon cùng lăn xuống dốc, va vào nhau và cọ vào nhau. Khi các hạt cát chuyển động cùng một nhịp, những cú va chạm nhỏ xíu gộp lại thành một tiếng ngân lớn, lớn đến mức bạn thấy bụng mình rung rung. Cả Trái Đất chỉ có vài chục nơi có cồn cát như vậy, ở các sa mạc của Trung Quốc, châu Phi, bán đảo Ả Rập và nước Mỹ.\n\nKhông phải cát nào cũng hát được. Cát phải thật khô, hạt cát phải tròn, nhẵn và gần như to bằng nhau. Nếu mưa làm cát ẩm, cồn cát sẽ im lặng cho tới khi nắng hong khô trở lại.",
        keyTakeaways: [
          "Có những cồn cát ngân lên khi cát khô trượt xuống sườn dốc.",
          "Tiếng ngân đến từ hàng triệu hạt cát cùng chuyển động.",
          "Muốn hát được, cát phải khô, nhẵn và các hạt to gần bằng nhau.",
        ],
        didYouKnow:
          "Ở Trung Quốc có Minh Sa Sơn, cái tên nghĩa là núi cát reo. Du khách ngồi trượt xuống đồi cát, và vào những ngày khô ráo, cát có thể ngân lên đáp lại.",
        quiz: {
          question: "Loại cát nào hát được?",
          choices: [
            "Cát ướt lẫn bùn",
            "Cát lẫn sỏi và vỏ sò",
            "Cát thật khô, hạt tròn và to gần bằng nhau",
          ],
          correctIndex: 2,
          explanation:
            "Cồn cát chỉ hát khi cát khô và các hạt tròn, nhẵn, đều cỡ, nhờ vậy chúng trượt xuống cùng nhau thật trơn tru.",
        },
        previewQuestion: "Đoán xem: một đồi cát có thể phát ra tiếng nhạc không?",
        tryAtHome: {
          title: "Làm một trận lở cát tí hon",
          materials: [
            "Một cái khay nướng bánh hoặc hộp nông",
            "Cát khô, muối hạt hoặc gạo sống",
            "Một cái thìa",
            "Một ít nước trong cốc",
          ],
          steps: [
            "Nhờ bố mẹ chọn chỗ có thể bày bừa một chút, như ngoài hiên hay trên mấy tờ báo trải sẵn.",
            "Dồn cát khô về một đầu khay thành một cồn cát nhỏ.",
            "Từ từ nâng đầu khay đó lên cho tới khi cát bắt đầu trượt. Quan sát cát đổ xuống như thác và lắng tai nghe nhé.",
            "Trộn một thìa nước vào một ít cát rồi thử lại. Cát ẩm vón lại và dính chặt chứ không chảy nữa.",
            "Cồn cát thật cần những sườn dốc khổng lồ phủ loại cát sa mạc đặc biệt mới hát được, nhưng bạn vừa tạo ra đúng kiểu lở cát giống như vậy đấy.",
          ],
        },
      },
      explorer: {
        title: "Khi cồn cát hóa thành nhạc cụ khổng lồ",
        dek: "Cồn cát hát ngân một nốt trầm đều đặn khi sườn trượt đổ lở, và chỉ cát khô, tròn hạt, đều cỡ mới làm được điều đó.",
        body: "Gió đắp nên cồn cát bằng cách đẩy cát lên sườn thoải. Lên tới đỉnh, cát dồn lại cho tới khi sườn bên kia dốc quá mức, khoảng 30 đến 35 độ, rồi đổ sập thành một trận lở. Sườn dốc hay lở ấy gọi là sườn trượt, và đó chính là nơi cồn cát cất tiếng hát.\n\nTiếng hát là một tiếng ngân trầm và đều, thường nằm đâu đó trong khoảng 70 đến 110 héc, tức là 70 đến 110 lần rung mỗi giây, gần với những nốt thấp của đàn cello. Tiếng ngân có thể to đến bất ngờ và kéo dài chừng nào cát còn trượt. Người ta có thể đánh thức cồn cát bằng cách đẩy cát qua mép đỉnh hoặc ngồi trượt xuống sườn, còn những trận lở tự nhiên cũng có thể làm cát hát.\n\nKhông phải cồn cát nào cũng hát. Hạt cát phải thật khô, tròn và được chọn lọc tốt, nghĩa là gần như cùng một cỡ. Chỉ cần hơi ẩm một chút là các hạt dính vào nhau, không chảy tự do được nữa, vì thế cồn cát hát thường im bặt sau cơn mưa. Cồn cát hát rất hiếm. Người ta biết đến chúng ở gần Đôn Hoàng (Trung Quốc), ở vài vùng của sa mạc Sahara và bán đảo Ả Rập, và ở cồn cát Eureka tại California (Mỹ). Đừng nhầm chúng với cát kêu trên bãi biển. Cát biển có thể kêu ken két dưới chân, nhưng tiếng ấy ngắn và cao hơn nhiều.",
        keyTakeaways: [
          "Cồn cát hát khi cát lở xuống sườn trượt dốc đứng.",
          "Tiếng ngân rất trầm, thường khoảng 70 đến 110 lần rung mỗi giây.",
          "Chỉ cát thật khô, tròn hạt và đều cỡ mới hát được, mưa xuống là im.",
        ],
        didYouKnow:
          "Marco Polo từng kể về một sa mạc nơi khách lữ hành nghe thấy tiếng ma gọi, tiếng trống và tiếng nhạc cụ. Có người cho rằng ông đang tả tiếng cát hát.",
        quiz: {
          question: "Vì sao cồn cát hát thường im lặng sau mưa?",
          choices: [
            "Hạt cát ẩm dính vào nhau, không trượt tự do được",
            "Mưa làm cồn cát lạnh quá nên không hát",
            "Mưa cuốn trôi hết cát đi",
          ],
          correctIndex: 0,
          explanation:
            "Chỉ một chút hơi ẩm cũng đủ làm các hạt cát dính lại, nên sườn trượt không còn chảy trơn tru.",
        },
        previewQuestion: "Cát phải như thế nào thì cồn cát mới hát được?",
        tryAtHome: {
          title: "Vỗ tay đồng loạt: tiếng ồn và tiếng nhịp",
          materials: ["Từ ba người trở lên", "Đôi bàn tay"],
          steps: [
            "Mọi người vỗ tay tùy thích, mỗi người một tốc độ. Lắng nghe: tiếng vỗ lộp độp như mưa rơi, chẳng có nhịp nào rõ ràng.",
            "Giờ mọi người cùng vỗ theo nhịp của một người dẫn. Tiếng vỗ to hơn hẳn và nhịp nghe rất rõ.",
            "Một giả thuyết về cồn cát hát cho rằng các hạt cát trong trận lở bắt đầu va vào nhau cùng một nhịp, giống như mọi người vỗ tay đồng loạt. Những cú va chạm chừng 100 lần mỗi giây sẽ hòa thành một tiếng ngân trầm.",
          ],
        },
      },
      adult: {
        title: "Điều gì giúp một cồn cát cất tiếng ngân?",
        dek: "Cồn cát hát ngân một nốt trầm đều đặn khi sườn trượt đổ lở, nhưng chỉ khi cát khô, hạt tròn và đều cỡ.",
        body: "Cồn cát hát tạo ra một trong những âm thanh lạ lùng nhất của tự nhiên: một tiếng ngân to, trầm và kéo dài, thường được ví với tiếng máy bay cánh quạt, tiếng kèn didgeridoo của thổ dân Úc hay tiếng ống đàn organ. Nốt nhạc ấy trong đến bất ngờ. Tùy từng cồn cát, tần số chính thường nằm quanh khoảng 70 đến 110 héc, kèm theo những bồi âm nhỏ hơn ở phía trên. Người đứng gần thường kể rằng họ cảm thấy tiếng ngân rung trong lồng ngực chẳng kém gì nghe bằng tai, và mặt cát dưới chân cũng rung lên.\n\nThứ châm ngòi bao giờ cũng là một trận lở cát. Gió đẩy cát lên sườn đón gió thoải và thả cát xuống ngay sau đỉnh, khiến sườn trượt phía khuất gió dốc dần cho tới khi đổ sập ở khoảng 30 đến 35 độ. Khi một mảng cát lớn trượt xuống, dù tự lở hay do có người vừa trượt qua, cồn cát có thể bắt đầu ngân và ngân mãi chừng nào dòng cát còn chảy. Những lần lở nhỏ thường chỉ cho ra vài tiếng ngắn. Các nhà nghiên cứu hay tự ngồi trượt xuống sườn cát để gây ra tiếng ngân, và ở Minh Sa Sơn gần Đôn Hoàng (Trung Quốc), trượt cát còn là trò vui quen thuộc của du khách.\n\nCát phải đáp ứng những điều kiện khắt khe. Cát biết hát rất khô, hạt tròn và được chọn lọc tốt, tức là các hạt gần như cùng cỡ. Hơi ẩm có lẽ là kẻ thù lớn nhất. Chỉ hơi ẩm một chút là các hạt kết dính với nhau, và cồn cát hát thường im lặng sau mưa cho tới khi lớp mặt khô trở lại. Những điều kiện ấy giải thích phần nào vì sao cồn cát hát hiếm gặp. Người ta mới biết đến khoảng vài chục nơi, trong đó có Minh Sa Sơn, vài vùng của sa mạc Sahara và bán đảo Ả Rập, và cồn cát Eureka trong Vườn quốc gia Thung lũng Chết ở California. Marco Polo từng tả một sa mạc nơi khách lữ hành nghe thấy tiếng người gọi và tiếng trống, và nhiều người đời sau cho rằng đó chính là tiếng cát.\n\nCát hát khác với cát kêu. Cát sạch ở một số bãi biển kêu ken két hay rít lên khi ta bước qua, nhưng tiếng ấy rất ngắn và cao hơn nhiều. Còn cơ chế của tiếng ngân thì đến nay vẫn còn tranh cãi. Một nhóm nhà nghiên cứu cho rằng các hạt cát trong lớp đang trượt va chạm đồng bộ với nhau và tự quyết định cao độ. Nhóm khác lại cho rằng lớp cát khô trên bề mặt cồn giữ âm lại và định hình nó, giống như một hộp cộng hưởng. Hai bên đều đồng ý rằng cát phải trượt, chỉ bất đồng ở chỗ điều gì chọn ra nốt nhạc.",
        keyTakeaways: [
          "Tiếng ngân của cồn cát hát trầm và gần như thuần một nốt, thường quanh 70 đến 110 héc.",
          "Nó chỉ xuất hiện khi cát lở xuống sườn trượt, và chỉ với cát khô, tròn hạt, chọn lọc tốt.",
          "Giới khoa học thống nhất về thứ châm ngòi nhưng vẫn tranh luận điều gì quyết định cao độ.",
        ],
        didYouKnow:
          "Trong ghi chép về chuyến đi trên tàu Beagle, Charles Darwin có nhắc tới một ngọn đồi ở Chile mà người dân địa phương gọi là El Bramador, nghĩa là kẻ gầm vang.",
        quiz: {
          question: "Cát kêu trên bãi biển khác cồn cát hát ở điểm nào?",
          choices: [
            "Nó trầm hơn và to hơn",
            "Nó chỉ kêu một tiếng ngắn và cao, chứ không ngân dài và trầm",
            "Nó chỉ kêu khi cát ướt",
          ],
          correctIndex: 1,
          explanation:
            "Cát kêu phát ra những tiếng ngắn và cao dưới bước chân. Cồn cát hát thì ngân một nốt trầm kéo dài khi có trận lở lớn.",
        },
        previewQuestion: "Vì sao có cồn cát ngân vang còn cồn cát ngay bên cạnh lại im lặng?",
      },
      deep_dive: {
        title: "Cồn cát hát: hạt cát đồng bộ hay cồn cát cộng hưởng?",
        dek: "Một trường phái cho rằng các hạt cát va chạm khớp nhịp và tự đặt ra nốt nhạc. Trường phái kia cho rằng lớp cát khô bề mặt hoạt động như một ống dẫn sóng. Dữ liệu vẫn chưa phân xử được.",
        body: "Tiếng ngân của cồn cát hát là một âm kéo dài, gần như đơn sắc. Tần số cơ bản của nó thường nằm đâu đó trong khoảng 70 đến 110 Hz tùy từng nơi, kèm theo các họa âm. Âm này chỉ xuất hiện khi sườn trượt, vốn nằm sát góc nghỉ của cát, đổ lở, và chỉ với cát khô, chọn lọc tốt, hạt tròn. Trên thế giới mới biết đến khoảng vài chục điểm cát hát. Câu đố nằm ở độ trong của âm. Một mảng cát đổ xuống vốn là dòng hạt hỗn loạn, vậy mà âm thanh nó tạo ra lại giống một nốt nhạc được giữ lâu hơn là một tiếng xào xạc. Hai hướng nghiên cứu đưa ra những câu trả lời khác nhau về việc cái gì chọn ra nốt nhạc ấy.\n\nHướng thứ nhất đến từ các nhà vật lý Pháp, trong đó có Bruno Andreotti và nhóm của Stéphane Douady, bắt đầu từ giữa thập niên 2000. Họ tập trung vào lớp cắt ở đáy trận lở, nơi các hạt cát trượt lên lớp hạt bên dưới. Trong một dòng hạt chảy nhờ trọng lực, tốc độ cắt tỉ lệ gần đúng với căn bậc hai của gia tốc trọng trường chia cho đường kính hạt, nên nhịp mỗi hạt vượt qua hạt bên cạnh chủ yếu do cỡ hạt quyết định. Với hạt cát sa mạc cỡ vài phần mười milimét, nhịp này rơi vào khoảng 100 Hz. Họ cho rằng các va chạm trở nên đồng bộ. Sóng âm trong cát kéo các hạt vào cùng một nhịp, và bề mặt đang chuyển động khi đó hoạt động như màng loa. Nhóm của Douady cho biết cao độ đo ở nhiều cánh đồng cồn cát đi theo cỡ hạt gần đúng như mô hình dự đoán, và họ đã làm cát sa mạc hát được trong các máng thí nghiệm, cách xa mọi cồn cát.\n\nHướng thứ hai đến từ một nhóm tại Viện Công nghệ California (Caltech), trong đó có Nathalie Vriend và Melany Hunt. Họ nghiên cứu cồn cát Eureka và Dumont ở California bằng máy thu địa chấn và các phép khảo sát địa chấn. Họ thấy cồn cát hát có cấu trúc phân lớp: một lớp cát khô, xốp trên bề mặt, nơi âm truyền chậm, nằm trên lớp cát chặt hơn, nơi âm truyền nhanh hơn. Năng lượng âm có thể dội qua dội lại trong lớp trên cùng, khiến lớp này hoạt động như một ống dẫn sóng hay hộp cộng hưởng. Theo cách giải thích này, bề dày của lớp và tốc độ âm trong đó góp phần quyết định tần số, còn trận lở chủ yếu cung cấp năng lượng. Độ ẩm làm thay đổi cách cát nén chặt bên dưới bề mặt, nên ý tưởng này cũng có thể giúp giải thích vì sao cát hát lúc có lúc không tùy thời tiết.\n\nMỗi cách giải thích đều có những bằng chứng mà bên kia phải lý giải. Việc cát hát được trong phòng thí nghiệm mà không cần cồn cát phân lớp bên dưới, cùng với cao độ đi theo cỡ hạt, nghiêng về phía mô hình đồng bộ. Các phép đo ngoài thực địa gắn tiếng ngân với cấu trúc phân lớp của cồn lại nghiêng về phía mô hình ống dẫn sóng. Một số nhà nghiên cứu ngờ rằng cả hai đều đúng một phần: các hạt cát tạo ra và khóa nhịp dao động, còn cồn cát lọc hoặc khuếch đại nó. Nhiều câu hỏi khác vẫn bỏ ngỏ, chẳng hạn vì sao độ khô và độ đều cỡ hạt lại quan trọng đến thế, bề mặt hạt cát đóng vai trò gì, hàng triệu hạt cát khớp nhịp với nhau bằng cách nào, và vì sao cát kêu trên bãi biển, cũng cần hạt sạch và tròn, lại phát ra âm cao hơn và ngắn hơn nhiều.",
        keyTakeaways: [
          "Tiếng ngân là một âm kéo dài, gần như thuần, khoảng 70 đến 110 Hz, chỉ sinh ra khi cát khô, chọn lọc tốt đổ lở.",
          "Mô hình đồng bộ gắn cao độ với nhịp va chạm của hạt, vốn do cỡ hạt và trọng lực quyết định.",
          "Mô hình ống dẫn sóng gắn cao độ với lớp cát khô bề mặt giữ âm lại, và cuộc tranh luận vẫn chưa ngã ngũ.",
        ],
        didYouKnow:
          "Nếu mô hình đồng bộ đúng, cùng một loại cát đổ lở ở nơi trọng lực yếu hơn, như trên Sao Hỏa, sẽ ngân ở cao độ thấp hơn.",
        quiz: {
          question: "Theo mô hình đồng bộ, điều gì chủ yếu quyết định cao độ tiếng ngân?",
          choices: [
            "Bề dày lớp cát khô trên bề mặt cồn",
            "Chiều cao của cả cồn cát",
            "Nhịp va chạm của các hạt trong lớp đang trượt, chủ yếu do cỡ hạt và trọng lực quyết định",
          ],
          correctIndex: 2,
          explanation:
            "Tốc độ cắt trong dòng hạt chảy nhờ trọng lực tỉ lệ với căn bậc hai của gia tốc trọng trường chia cho đường kính hạt, cho ra nhịp va chạm gần với cao độ đo được.",
        },
        previewQuestion: "Hạt cát chọn ra nốt nhạc, hay chính cồn cát chọn?",
        openQuestions: [
          "Ngoài thực địa, va chạm đồng bộ của hạt cát, lớp dẫn sóng trên bề mặt, hay cả hai quyết định cao độ tiếng ngân?",
          "Vì sao độ khô, độ tròn và độ đều cỡ hạt lại quan trọng đến thế, và bề mặt hạt cát có góp phần không?",
          "Hàng triệu hạt cát va chạm khớp nhịp với nhau bằng cách nào, và vì sao những trận lở nhỏ chỉ cho ra vài tiếng ngắn?",
        ],
      },
    },
  },
});
