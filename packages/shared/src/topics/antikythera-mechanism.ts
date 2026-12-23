import { defineTopic, svg } from "../define.ts";

export const antikytheraMechanism = defineTopic({
  slug: "antikythera-mechanism",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 186 Q40 178 80 186 T160 186 T240 186 T320 186 L320 200 L0 200 Z" fill="#8FCBEF"/>
     <path d="M72 52 Q96 26 140 30 Q186 30 204 66 Q214 110 196 150 Q168 184 120 178 Q78 172 66 134 Q56 92 72 52 Z" fill="#2A9D8F" opacity="0.3"/>
     <circle cx="130" cy="104" r="60" fill="none" stroke="#C9844A" stroke-width="10" stroke-dasharray="5.24 5.23"/>
     <circle cx="130" cy="104" r="51" fill="none" stroke="#C9844A" stroke-width="10"/>
     <rect x="125" y="56" width="10" height="96" fill="#C9844A"/>
     <rect x="82" y="99" width="96" height="10" fill="#C9844A"/>
     <circle cx="130" cy="104" r="12" fill="#E9C46A"/>
     <circle cx="130" cy="104" r="4" fill="#2B2D42"/>
     <circle cx="188" cy="46" r="22" fill="none" stroke="#E9C46A" stroke-width="8" stroke-dasharray="4.94 4.93"/>
     <circle cx="188" cy="46" r="18" fill="#E9C46A"/>
     <circle cx="188" cy="46" r="4" fill="#2B2D42"/>
     <circle cx="216" cy="136" r="32" fill="none" stroke="#F4A261" stroke-width="9" stroke-dasharray="5.03 5.02"/>
     <circle cx="216" cy="136" r="27" fill="#F4A261"/>
     <circle cx="216" cy="136" r="5" fill="#2B2D42"/>
     <circle cx="284" cy="44" r="16" fill="#2B2D42"/>
     <path d="M284 28 A16 16 0 0 1 284 60 Z" fill="#F4F1EA"/>
     <circle cx="248" cy="22" r="2.5" fill="#F6C453"/>
     <circle cx="304" cy="88" r="2.5" fill="#F6C453"/>
     <circle cx="270" cy="96" r="2" fill="#F6C453"/>
     <circle cx="30" cy="30" r="2.5" fill="#F6C453"/>
     <rect x="16" y="134" width="58" height="52" rx="6" fill="#F4F1EA" stroke="#C9844A" stroke-width="3"/>
     <path d="M45 160 A3 3 0 0 1 51 160 A6 6 0 0 1 39 160 A9 9 0 0 1 57 160 A12 12 0 0 1 33 160 A15 15 0 0 1 63 160" stroke="#264653" stroke-width="2.5" fill="none" stroke-linecap="round"/>
     <line x1="45" y1="160" x2="62" y2="146" stroke="#E76F51" stroke-width="2.5" stroke-linecap="round"/>`,
    "#DCEEF7",
  ),
  relatedSlugs: ["polynesian-wayfinding", "roman-concrete", "how-eclipses-happen"],
  vocabulary: [
    {
      id: "gear",
      term: { en: "gear", vi: "bánh răng" },
      explanation: {
        en: "A wheel with teeth around its edge. When two gears mesh, turning one turns the other, faster or slower depending on how many teeth each has.",
        vi: "Bánh xe có răng quanh vành. Khi hai bánh răng ăn khớp, quay bánh này thì bánh kia quay theo, nhanh hơn hay chậm hơn tùy số răng của mỗi bánh.",
      },
    },
    {
      id: "eclipse",
      term: { en: "eclipse", vi: "nhật thực và nguyệt thực" },
      explanation: {
        en: "A solar eclipse happens when the Moon blocks the Sun. A lunar eclipse happens when Earth's shadow falls on the Moon.",
        vi: "Nhật thực xảy ra khi Mặt Trăng che khuất Mặt Trời. Nguyệt thực xảy ra khi bóng Trái Đất phủ lên Mặt Trăng.",
      },
    },
    {
      id: "saros-cycle",
      term: { en: "saros cycle", vi: "chu kỳ Saros" },
      explanation: {
        en: "A period of 223 lunar months, a little over 18 years, after which a similar pattern of eclipses repeats.",
        vi: "Khoảng thời gian 223 tháng âm lịch, tức hơn 18 năm một chút, sau đó nhật thực và nguyệt thực lặp lại theo một khuôn mẫu gần giống trước.",
      },
    },
    {
      id: "metonic-cycle",
      term: { en: "Metonic cycle", vi: "chu kỳ Meton" },
      explanation: {
        en: "A 19-year cycle that contains almost exactly 235 lunar months. It helps keep a Moon-based calendar in step with the seasons.",
        vi: "Chu kỳ 19 năm chứa gần đúng 235 tháng âm lịch. Nó giúp lịch tính theo Mặt Trăng luôn khớp với các mùa trong năm.",
      },
    },
    {
      id: "pin-and-slot",
      term: { en: "pin-and-slot gearing", vi: "cơ cấu chốt và rãnh" },
      explanation: {
        en: "Two gears on slightly offset axles, linked by a pin on one that slides in a slot on the other. One turns steadily while the other speeds up and slows down.",
        vi: "Hai bánh răng đặt trên hai trục hơi lệch nhau, nối bằng một cái chốt trên bánh này trượt trong rãnh của bánh kia. Bánh này quay đều thì bánh kia lúc nhanh lúc chậm.",
      },
    },
    {
      id: "ct-scan",
      term: { en: "X-ray CT scan", vi: "chụp cắt lớp vi tính (CT)" },
      explanation: {
        en: "An X-ray method that takes many images from different angles and combines them into 3D slices, so scientists can see inside an object without breaking it.",
        vi: "Phương pháp dùng tia X chụp vật thể từ nhiều góc rồi ghép lại thành những lát cắt ba chiều, giúp nhìn vào bên trong mà không phải đập vỡ.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The Antikythera mechanism is too advanced for its time, so it must be alien technology or a gadget lost by a visitor from the future.",
      reality:
        "It is astonishing, but everything in it fits what Greek scholars knew: Babylonian cycles for eclipses, Greek geometric models of the Moon, and bronze gears shaped by hand. Ancient writers such as Cicero describe similar sky machines. What makes it unique is survival. Bronze was usually melted down and reused, and this one was kept safe by the sea.",
    },
    vi: {
      myth: "Cỗ máy Antikythera tân tiến vượt xa thời đại, hẳn phải là công nghệ của người ngoài hành tinh hoặc món đồ đánh rơi của kẻ du hành thời gian.",
      reality:
        "Cỗ máy quả thật đáng kinh ngạc, nhưng mọi thứ trong nó đều khớp với hiểu biết của các học giả Hy Lạp thời ấy: các chu kỳ nhật thực, nguyệt thực của người Babylon, mô hình hình học về Mặt Trăng của người Hy Lạp, và những bánh răng đồng được gia công bằng tay. Các tác giả cổ đại như Cicero cũng từng mô tả những cỗ máy mô phỏng bầu trời tương tự. Điều khiến nó độc nhất là đã sống sót: đồ đồng thường bị nấu chảy để dùng lại, còn chiếc này được biển cả giữ hộ.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what was the Antikythera mechanism mainly built to do?",
      choices: [
        "Measure how deep the sea was",
        "Show where the Sun and Moon were and predict eclipses",
        "Point sailors north like a compass",
      ],
      correctIndex: 1,
      explanation:
        "Turning its handle moved pointers for the Sun, the Moon and probably the planets, and a spiral dial on the back marked the months when eclipses could happen.",
    },
    vi: {
      question: "Đoán trước: cỗ máy Antikythera chủ yếu được làm ra để làm gì?",
      choices: [
        "Đo độ sâu của biển",
        "Chỉ vị trí Mặt Trời, Mặt Trăng và đoán trước nhật thực, nguyệt thực",
        "Chỉ hướng bắc cho thủy thủ như một chiếc la bàn",
      ],
      correctIndex: 1,
      explanation:
        "Quay tay quay là các kim chỉ Mặt Trời, Mặt Trăng và có lẽ cả các hành tinh cùng chuyển động, còn một mặt số xoắn ốc ở mặt sau đánh dấu những tháng có thể xảy ra nhật thực, nguyệt thực.",
    },
  },
  coReadPrompts: {
    en: [
      "If you could build a machine that predicts something, what would you want it to predict?",
      "Why might it have taken scientists more than a hundred years to understand this machine?",
      "Which things in our home have gears inside them?",
    ],
    vi: [
      "Nếu được chế tạo một cỗ máy đoán trước một điều gì đó, con muốn nó đoán điều gì?",
      "Theo con, vì sao các nhà khoa học phải mất hơn một trăm năm mới hiểu được cỗ máy này?",
      "Trong nhà mình có những đồ vật nào bên trong có bánh răng?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What was the ancient computer found in a shipwreck?",
        dek: "Divers pulled crusty green lumps from the sea. Inside were tiny bronze gears that once predicted the sky.",
        body: "More than a hundred years ago, in 1900, sponge divers near a small Greek island called Antikythera found an old shipwreck on the seabed. The ship had sunk more than 2,000 years ago. Out came statues, pots and some crusty green lumps that nobody paid much attention to at first.\n\nThen, in 1902, a museum expert looked closely at one lump and spotted something amazing: a gear, which is a wheel with tiny teeth around its edge. Inside the lumps were about 30 bronze gears. Long ago they sat in a wooden box about the size of a shoebox, with a handle on the side. When someone turned the handle, the gears turned, and pointers moved around dials on the front and back.\n\nWhat did it do? It worked like a sky calendar. It showed where the Sun and Moon were among the stars, and how much of the Moon was lit up. It could even warn when an eclipse might happen, when the Moon hides the Sun or Earth's shadow covers the Moon. Some people call it the world's oldest computer. Nothing so clever with gears is known again for more than a thousand years.",
        keyTakeaways: [
          "Sponge divers found the Antikythera shipwreck in 1900, and a gear was spotted in 1902.",
          "The surviving pieces hold about 30 bronze gears, once turned by a handle.",
          "The machine showed the Sun and Moon and helped predict eclipses.",
        ],
        didYouKnow:
          "The gears are so crusty and broken that scientists used giant X-ray machines to look inside them without breaking them.",
        quiz: {
          question: "What did the Antikythera mechanism help people predict?",
          choices: ["Eclipses of the Sun and Moon", "Tomorrow's weather", "Who would win a race"],
          correctIndex: 0,
          explanation:
            "A dial on the back marked the months when an eclipse of the Sun or the Moon could happen.",
        },
        previewQuestion: "Guess: how could a box of gears know when an eclipse is coming?",
        tryAtHome: {
          title: "Make gears and count the turns",
          materials: [
            "A piece of corrugated cardboard, the kind with a wavy layer inside",
            "Two circles cut from stiff card, one small and one about twice as wide",
            "Sticky tape",
            "Two push pins and a thick piece of cardboard as a base",
            "A marker",
            "An adult helper",
          ],
          steps: [
            "Ask an adult to peel the flat paper off one side of the corrugated cardboard so the wavy bumps show, and to cut two long strips of it.",
            "Wrap one bumpy strip around the edge of each circle, bumps facing out, and tape it. Now you have two gears with teeth! Draw a dot on the edge of each one.",
            "Ask your adult to pin both gears to the base so their bumps fit together. Turn the small gear slowly. How many times does it go round while the big gear turns once?",
          ],
        },
      },
      explorer: {
        title: "Inside the Antikythera mechanism: a Greek sky machine",
        dek: "Hand-cut bronze gears turned a single handle into the movements of the Sun, the Moon and the calendar.",
        body: "In 1900, sponge divers sheltering from a storm near the Greek island of Antikythera found a wreck more than 40 metres down. It was a cargo ship that sank around 2,000 years ago, loaded with bronze and marble statues. Among the finds were lumps of corroded bronze. In 1902 the archaeologist Valerios Stais noticed a gear wheel inside one of them.\n\nToday the remains are 82 fragments holding about 30 gears, kept at the National Archaeological Museum in Athens. The device was probably made in the 2nd or 1st century BCE, though experts still argue about the exact date. It sat in a wooden case and was turned by a handle. A large main wheel drove trains of smaller gears, and the number of teeth on each gear set how fast each pointer moved.\n\nOn the front, pointers showed the Sun and Moon moving around a ring of zodiac constellations, next to a calendar ring of days. A little ball, half pale and half dark, turned to show the Moon's phase. On the back were two spiral dials. The upper spiral followed the Metonic cycle: 19 years hold almost exactly 235 lunar months. The lower spiral followed the saros cycle of 223 months, and some of its boxes carried symbols for expected eclipses. A small dial even tracked the four-year cycle of the great Greek games, including the Olympics.\n\nThe cleverest part copies the Moon's changing speed. Seen from Earth, the Moon moves against the background stars faster at some times than at others. Two gears joined by a pin sliding in a slot made the Moon pointer speed up and slow down, matching a theory of the astronomer Hipparchus.",
        keyTakeaways: [
          "The mechanism's 82 surviving fragments hold about 30 bronze gears.",
          "Front dials showed the Sun, the Moon and the Moon's phase, while back spirals tracked the Metonic and saros cycles.",
          "A pin-and-slot gear pair copied the Moon's changing speed, following Hipparchus.",
        ],
        didYouKnow:
          "The gear teeth are triangular. They were probably shaped by hand with files, and each gear was cut from a thin sheet of bronze.",
        quiz: {
          question: "Why did the Moon pointer need a pin-and-slot gear pair?",
          choices: [
            "To make the pointer glow at night",
            "Because the Moon moves faster at some times and slower at others",
            "To stop the handle from turning backwards",
          ],
          correctIndex: 1,
          explanation:
            "The pin sliding in the slot turned a steady input into a speeding-up and slowing-down output, like the real Moon.",
        },
        previewQuestion: "How can gears with different numbers of teeth turn time into motion?",
        tryAtHome: {
          title: "Gear ratios on a bicycle",
          materials: [
            "A bicycle with gears you can see",
            "A small piece of tape",
            "Paper and a pencil",
            "An adult to help hold the bike",
          ],
          steps: [
            "Ask an adult to turn the bike upside down so it rests on its seat and handlebars, and to hold it steady. Keep fingers well away from the chain, gears and spokes.",
            "Count the teeth on the front chainring, where the pedals are, and on the back sprocket the chain is on. Divide the front number by the back number. That is your prediction for how many times the back wheel turns for one turn of the pedals.",
            "Stick the tape at the top of the back wheel's rim. Turn the pedal slowly through exactly one full turn while someone counts the wheel's turns, then gently stop the wheel.",
            "Compare the result with your prediction. Then think like an ancient engineer: if a 20-tooth gear drives a 60-tooth gear, how many turns of the small gear make the big one turn once?",
          ],
        },
      },
      adult: {
        title: "The Antikythera mechanism: ancient Greece's calculator of the heavens",
        dek: "A corroded box of gears from a Greek shipwreck turned out to be the most complex machine known from the ancient world.",
        body: "In 1900, Greek sponge divers working off Antikythera, a small island between the Peloponnese and Crete, found the wreck of a large merchant ship. Salvage in 1900 and 1901, one of the first major underwater archaeology projects, raised bronze and marble statues, glassware and pottery. Coins and pottery suggest the ship went down around 70 to 60 BCE. In 1902 the archaeologist Valerios Stais noticed a gear wheel in one of the corroded bronze lumps taken to the National Archaeological Museum in Athens. The mechanism now survives as 82 fragments holding about 30 gears.\n\nFor decades it baffled scholars. The physicist and historian of science Derek de Solla Price worked on it for about two decades, using radiographs made with the Greek radiographer Charalambos Karakalos, and in 1974 published Gears from the Greeks. He showed it was a calendar computer and worked out much of its gearing, though parts of his reconstruction later proved wrong. In the 1990s Michael Wright of London's Science Museum, with Alan Bromley, pushed further using X-ray tomography and built working models. The breakthrough came with the Antikythera Mechanism Research Project. In 2005 the team brought a powerful X-ray CT scanner to Athens and used reflectance imaging to bring out faint lettering on the surfaces. Their 2006 paper in Nature, led by Tony Freeth, revealed hidden gears and read thousands of characters of inscriptions, text sometimes described as a user's manual engraved on the device.\n\nThe picture that emerged is of a hand-cranked astronomical calculator in a wooden case roughly the size of a shoebox. On the front, pointers moved around a zodiac ring and a calendar ring usually read as the 365-day Egyptian year, showing the positions of the Sun and Moon, while a half-pale, half-dark ball turned to show the Moon's phase. Inscriptions indicate that it also showed the five planets known to the Greeks. The back carried two spiral dials. The upper spiral, with 235 month cells over five turns, tracked the 19-year Metonic cycle that keeps lunar months in step with solar years, and a small subsidiary dial tracked the four-year cycle of the Panhellenic games, including the Olympics. The lower spiral, with 223 cells over four turns, tracked the saros eclipse cycle. Some cells carried glyphs for predicted solar and lunar eclipses, with times of day.\n\nIts most elegant trick handles the Moon's uneven pace. The Moon moves faster when it is nearest Earth and slower when it is farthest. In the mechanism, two gears on slightly offset axles are linked by a pin on one that slides in a slot on the other, so a steady input becomes a varying output. This reproduces the lunar theory of Hipparchus, the great astronomer of the 2nd century BCE. The pin-and-slot unit itself rides on a slowly turning larger gear, so the point of fastest motion drifts around the sky, as it does in the real Moon's orbit over about nine years.\n\nNo surviving object of comparable complexity is known for well over a thousand years, until the astronomical clocks of 14th-century Europe. Ancient writers do mention similar devices: Cicero describes a sky model made by Archimedes and another built by Posidonius. The mechanism may be unique in surviving rather than in kind. Bronze was valuable and routinely melted down for reuse, and this one escaped only because it sank.",
        keyTakeaways: [
          "Found in a wreck that sank around 70 to 60 BCE, the mechanism is a hand-cranked bronze calculator with about 30 surviving gears.",
          "It showed the Sun, the Moon and the Moon's phase, tracked the Metonic and games cycles, and predicted eclipses on a 223-month saros dial.",
          "Price's 1974 study and the 2005 CT and surface imaging revealed its gearing and thousands of characters of inscriptions.",
        ],
        didYouKnow:
          "In 1959 Price introduced the mechanism to a wide audience in Scientific American, in an article titled \"An Ancient Greek Computer\".",
        quiz: {
          question: "What does the lower spiral dial on the back of the mechanism track?",
          choices: [
            "The 19-year Metonic cycle",
            "The four-year cycle of the Greek games",
            "The 223-month saros eclipse cycle",
          ],
          correctIndex: 2,
          explanation:
            "The lower spiral has 223 month cells over four turns, and glyphs in some cells mark predicted solar and lunar eclipses.",
        },
        previewQuestion: "What could a Greek astronomer do with a machine that predicted eclipses?",
      },
      deep_dive: {
        title: "Tooth counts, pins and slots: reverse-engineering the Antikythera gear trains",
        dek: "How researchers rebuild an ancient machine from corroded fragments, and why its origin and date are still argued over.",
        body: "Reconstruction starts with counting teeth, which is harder than it sounds. Most gears are broken, bent or buried inside fragments, so researchers measure the surviving arc of each one in CT slices, estimate its full tooth count, and then test the estimate against astronomy. A count becomes convincing when the gear train it implies yields a known astronomical period. The logic is that of any clock: a pointer's rate equals the input rate multiplied by the tooth ratios along its train. The four-spoked main wheel turns once per year. In the standard reconstruction, the train toward the Moon pointer multiplies that rate by 64/38, 48/24 and 127/32, which comes to exactly 254/19: the Moon circles the zodiac 254 times in 19 years. The 127-tooth gear is there because 127 is half of 254 and is prime, so no smaller gears could supply that factor. Other trains drive the back dials, where the Metonic pointer must cover 235 months in 19 years and the saros pointer 223 months in four turns, and a large gear in the saros train is reconstructed with 223 teeth. These periods come from Babylonian astronomy, which had tracked lunar and eclipse cycles for centuries. The mechanism turns Babylonian arithmetic into Greek bronze.\n\nThe lunar train is the showpiece. Hipparchus represented the Moon's variable speed, its first anomaly, with an epicycle or an equivalent eccentric circle. The mechanism does it with two 50-tooth gears on axes offset by about a millimetre. A pin on one engages a slot in the other, so as one turns steadily, the other runs alternately ahead and behind. The 2006 study showed that the whole assembly is carried epicyclically on the large 223-tooth gear, which turns slowly so that the place of fastest motion drifts around the zodiac, as the Moon's line of apsides does in about 8.85 years. The output is then carried by concentric shafts to the front Moon pointer. Michael Wright worked out how a small gear arrangement turned the Moon-phase ball using the difference between the Moon's motion and the Sun's.\n\nWho made it, and when, is less settled. In 2008 Freeth and colleagues read the month names on the Metonic dial as Corinthian, a calendar family used in Corinth's colonies, and suggested Syracuse, Archimedes' city, or northwest Greece. That revived an old link: Cicero describes a sky model built by Archimedes, who died in 212 BCE, and another by Posidonius, who taught on Rhodes. Later epigraphic work argued that the calendar fits Epirus in northwest Greece better than Syracuse. Rhodes, where Hipparchus made many of his observations, remains a strong candidate as a place of making or use, and the ship's cargo suggests it had been loading in the eastern Aegean. Dating is just as contested. Letter shapes in the inscriptions suggest the later 2nd or early 1st century BCE. In 2014 Christián Carman and James Evans, matching the eclipse sequence on the saros dial to real eclipses, argued that the dial's cycle began in 205 BCE, and Freeth, working independently that year, reached a similarly early date. A dial's starting point need not be the year a device was built, so these results constrain the design rather than date the object.\n\nMost of the planetary gearing is lost. In 2021 the UCL Antikythera Research Team, led by Freeth, published in Scientific Reports a reconstruction of the whole front display. It used period relations recovered from numbers in the front cover inscription, including 462 years for Venus and 442 years for Saturn, and arranged the Sun, the Moon and the five planets on concentric rings read against the zodiac. It is the most complete model so far and fits the tight space the surviving evidence allows, but it remains a hypothesis. Other questions are still open: whether the front calendar ring had 365 holes, for the Egyptian year, or about 354, as some recent statistical studies of its surviving holes suggest, and what the device was for, whether teaching, display or practical calculation.\n\nIt also poses a puzzle about lineage. A Byzantine portable sundial with a small geared calendar, from around the 6th century CE and now in London's Science Museum, and the geared lunar calendar described by the scholar al-Bīrūnī in the early 11th century suggest that the craft thinned out rather than vanished. Still, nothing approaching the Antikythera mechanism's complexity survives until the astronomical clocks of medieval Europe.",
        keyTakeaways: [
          "Tooth counts are estimated from CT data and confirmed when gear trains reproduce known periods, such as 254 lunar circuits of the zodiac in 19 years.",
          "A pin-and-slot pair carried on the 223-tooth gear reproduces Hipparchus's lunar anomaly and the slow turning of the Moon's orbit.",
          "Corinthian month names, Rhodes and an Archimedean tradition compete as origins, and the 2021 planetary model is still a hypothesis.",
        ],
        didYouKnow:
          "223 is a prime number, so no combination of smaller gears can supply that factor. To build the saros train, the maker had to cut a single gear with 223 teeth.",
        quiz: {
          question: "What does the pin-and-slot assembly reproduce?",
          choices: [
            "The Moon's changing speed, following Hipparchus's lunar theory",
            "The daily tides at Rhodes",
            "The changing brightness of Venus",
          ],
          correctIndex: 0,
          explanation:
            "Two 50-tooth gears on offset axes turn a steady rate into a varying one, matching Hipparchus's model of the Moon's first anomaly.",
        },
        previewQuestion: "How do you rebuild a machine when most of its gears are missing?",
        openQuestions: [
          "How exactly was the planetary display geared, and how closely does the 2021 reconstruction match the original?",
          "Where and by whom was the mechanism made, and was it one of a family of similar devices that are now lost?",
          "Did the front calendar ring have 365 holes or about 354, and what calendar did its maker or owner actually use?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Chiếc máy tính cổ xưa dưới đáy biển là gì?",
        dek: "Thợ lặn vớt lên những cục xanh xanh sần sùi. Bên trong là những bánh răng đồng tí hon từng dùng để đoán trước bầu trời.",
        body: "Hơn một trăm năm trước, vào năm 1900, mấy người thợ lặn mò bọt biển ở gần một hòn đảo nhỏ của Hy Lạp tên là Antikythera đã tìm thấy một con tàu đắm dưới đáy biển. Con tàu ấy chìm từ hơn 2.000 năm trước. Người ta vớt lên tượng, bình gốm và vài cục gì đó xanh xanh, sần sùi mà lúc đầu chẳng ai để ý.\n\nĐến năm 1902, một nhà khảo cổ ở bảo tàng nhìn thật kỹ một cục như thế và phát hiện ra điều kỳ lạ: một chiếc bánh răng, tức là bánh xe có những chiếc răng nhỏ xíu quanh vành. Bên trong các cục ấy có khoảng 30 bánh răng bằng đồng. Ngày xưa, chúng nằm trong một chiếc hộp gỗ cỡ hộp giày, bên hông có tay quay. Quay tay quay là các bánh răng chuyển động, và những chiếc kim chạy quanh các mặt số ở cả mặt trước lẫn mặt sau.\n\nCỗ máy dùng để làm gì? Nó giống như một cuốn lịch bầu trời. Nó cho biết Mặt Trời và Mặt Trăng đang ở đâu giữa các vì sao, và Mặt Trăng đang tròn hay khuyết. Nó còn báo trước khi nào có thể xảy ra nhật thực, lúc Mặt Trăng che Mặt Trời, hay nguyệt thực, lúc bóng Trái Đất phủ lên Mặt Trăng. Có người gọi nó là chiếc máy tính cổ nhất thế giới. Suốt hơn một nghìn năm sau đó, người ta chưa tìm thấy cỗ máy bánh răng nào tinh xảo đến thế.",
        keyTakeaways: [
          "Thợ lặn tìm thấy tàu đắm Antikythera năm 1900, và chiếc bánh răng đầu tiên được phát hiện năm 1902.",
          "Những mảnh còn lại chứa khoảng 30 bánh răng đồng, từng chuyển động nhờ một tay quay.",
          "Cỗ máy chỉ vị trí Mặt Trời, Mặt Trăng và giúp đoán trước nhật thực, nguyệt thực.",
        ],
        didYouKnow:
          "Các bánh răng gỉ sét và vỡ vụn đến mức các nhà khoa học phải dùng những cỗ máy chụp tia X khổng lồ để nhìn vào bên trong mà không làm vỡ chúng.",
        quiz: {
          question: "Cỗ máy Antikythera giúp con người đoán trước điều gì?",
          choices: ["Nhật thực và nguyệt thực", "Thời tiết ngày mai", "Ai sẽ thắng một cuộc đua"],
          correctIndex: 0,
          explanation:
            "Một mặt số ở mặt sau đánh dấu những tháng có thể xảy ra nhật thực hoặc nguyệt thực.",
        },
        previewQuestion: "Đoán xem: làm sao một hộp bánh răng lại biết trước khi nào có nhật thực?",
        tryAtHome: {
          title: "Làm bánh răng và đếm vòng quay",
          materials: [
            "Một miếng bìa các-tông có lớp giấy gợn sóng bên trong, loại dùng làm thùng giấy",
            "Hai hình tròn cắt từ bìa cứng, một nhỏ và một to gấp đôi",
            "Băng dính",
            "Hai chiếc đinh ghim và một tấm bìa dày làm đế",
            "Một cây bút dạ",
            "Một người lớn giúp sức",
          ],
          steps: [
            "Nhờ người lớn bóc lớp giấy phẳng ở một mặt miếng bìa các-tông để lộ những gợn sóng, rồi cắt thành hai dải dài.",
            "Quấn mỗi dải gợn sóng quanh mép một hình tròn, gợn sóng quay ra ngoài, rồi dán lại. Thế là con có hai bánh răng rồi! Vẽ một chấm lên mép mỗi bánh.",
            "Nhờ người lớn ghim hai bánh răng lên tấm đế sao cho gợn sóng của chúng khớp vào nhau. Con quay thật chậm bánh nhỏ. Bánh nhỏ phải quay mấy vòng thì bánh to mới quay được một vòng?",
          ],
        },
      },
      explorer: {
        title: "Bên trong cỗ máy Antikythera: bộ máy đo trời của người Hy Lạp",
        dek: "Những bánh răng đồng cắt bằng tay đã biến một tay quay thành chuyển động của Mặt Trời, Mặt Trăng và cả cuốn lịch.",
        body: "Năm 1900, một nhóm thợ lặn mò bọt biển ghé vào đảo Antikythera của Hy Lạp để tránh bão, và tình cờ phát hiện một xác tàu ở độ sâu hơn 40 mét. Đó là một con tàu chở hàng chìm khoảng 2.000 năm trước, chất đầy tượng đồng và tượng cẩm thạch. Trong số đồ vớt lên có những cục đồng gỉ sét. Năm 1902, nhà khảo cổ Valerios Stais nhận ra một bánh răng nằm lẫn trong một cục như thế.\n\nNgày nay, những gì còn lại gồm 82 mảnh vỡ chứa khoảng 30 bánh răng, được lưu giữ tại Bảo tàng Khảo cổ Quốc gia ở Athens. Cỗ máy có lẽ được chế tạo vào thế kỷ 2 hoặc thế kỷ 1 trước Công nguyên, dù giới chuyên gia vẫn tranh luận về niên đại chính xác. Nó nằm trong một hộp gỗ và được vận hành bằng tay quay. Một bánh răng chính thật lớn truyền chuyển động sang các chuỗi bánh răng nhỏ hơn, và số răng trên mỗi bánh quyết định mỗi chiếc kim quay nhanh hay chậm.\n\nỞ mặt trước, các kim chỉ Mặt Trời và Mặt Trăng di chuyển quanh một vòng các chòm sao hoàng đạo, bên cạnh một vòng lịch ghi ngày. Một quả cầu nhỏ, nửa sáng nửa tối, xoay để cho biết Mặt Trăng đang ở tuần trăng nào. Mặt sau có hai mặt số hình xoắn ốc. Vòng xoắn phía trên theo chu kỳ Meton: 19 năm chứa gần đúng 235 tháng âm lịch. Vòng xoắn phía dưới theo chu kỳ Saros dài 223 tháng, và một số ô trên đó có ký hiệu báo những lần nhật thực, nguyệt thực có thể xảy ra. Một mặt số nhỏ còn theo dõi chu kỳ bốn năm của các đại hội thể thao lớn ở Hy Lạp, trong đó có Thế vận hội Olympic.\n\nPhần tài tình nhất là cách cỗ máy bắt chước tốc độ thay đổi của Mặt Trăng. Nhìn từ Trái Đất, Mặt Trăng có lúc lướt qua nền sao nhanh hơn, có lúc chậm hơn. Hai bánh răng nối với nhau bằng một cái chốt trượt trong khe rãnh khiến kim Mặt Trăng lúc nhanh lúc chậm, đúng như lý thuyết của nhà thiên văn Hipparchus. Con thử nghĩ xem: chỉ bằng vài bánh răng, người xưa đã khiến một chiếc kim bắt chước được bước đi của Mặt Trăng!",
        keyTakeaways: [
          "82 mảnh vỡ còn lại của cỗ máy giữ khoảng 30 bánh răng đồng.",
          "Mặt trước chỉ Mặt Trời, Mặt Trăng và tuần trăng, còn các vòng xoắn mặt sau theo dõi chu kỳ Meton và chu kỳ Saros.",
          "Một cặp bánh răng có chốt và rãnh bắt chước tốc độ thay đổi của Mặt Trăng, theo lý thuyết của Hipparchus.",
        ],
        didYouKnow:
          "Răng của các bánh răng có hình tam giác. Chúng có lẽ được giũa bằng tay, và mỗi bánh được cắt ra từ một tấm đồng mỏng.",
        quiz: {
          question: "Vì sao kim Mặt Trăng cần một cặp bánh răng có chốt và rãnh?",
          choices: [
            "Để kim phát sáng vào ban đêm",
            "Vì Mặt Trăng có lúc đi nhanh, có lúc đi chậm",
            "Để tay quay không bị quay ngược",
          ],
          correctIndex: 1,
          explanation:
            "Cái chốt trượt trong rãnh biến chuyển động đều thành chuyển động lúc nhanh lúc chậm, giống hệt Mặt Trăng thật.",
        },
        previewQuestion: "Những bánh răng có số răng khác nhau biến thời gian thành chuyển động bằng cách nào?",
        tryAtHome: {
          title: "Tỉ số bánh răng trên chiếc xe đạp",
          materials: [
            "Một chiếc xe đạp nhìn rõ đĩa và líp",
            "Một mẩu băng dính",
            "Giấy và bút chì",
            "Một người lớn giúp giữ xe",
          ],
          steps: [
            "Nhờ người lớn lật ngược xe đạp cho tựa trên yên và tay lái, rồi giữ cho xe đứng vững. Luôn để ngón tay tránh xa xích, bánh răng và nan hoa.",
            "Đếm số răng trên đĩa trước, chỗ gắn bàn đạp, và trên chiếc líp sau mà xích đang chạy qua. Lấy số răng đĩa trước chia cho số răng líp sau. Đó là dự đoán của con về số vòng bánh sau quay khi bàn đạp quay một vòng.",
            "Dán băng dính lên vành bánh sau, ở vị trí cao nhất. Quay bàn đạp thật chậm đúng một vòng trong khi một người đếm số vòng bánh xe, rồi nhẹ nhàng hãm bánh lại.",
            "So kết quả với dự đoán. Rồi thử nghĩ như một kỹ sư cổ đại: nếu bánh 20 răng quay bánh 60 răng, bánh nhỏ phải quay mấy vòng thì bánh lớn mới quay được một vòng?",
          ],
        },
      },
      adult: {
        title: "Cỗ máy Antikythera: bộ máy tính thiên văn của Hy Lạp cổ đại",
        dek: "Một hộp bánh răng gỉ sét từ con tàu đắm Hy Lạp hóa ra là cỗ máy phức tạp nhất được biết đến từ thế giới cổ đại.",
        body: "Năm 1900, những thợ lặn mò bọt biển người Hy Lạp làm việc ngoài khơi Antikythera, hòn đảo nhỏ nằm giữa bán đảo Peloponnese và đảo Crete, đã phát hiện xác một con tàu buôn lớn. Đợt trục vớt kéo dài từ năm 1900 sang năm 1901, một trong những dự án khảo cổ dưới nước quy mô lớn đầu tiên, đã đưa lên tượng đồng, tượng cẩm thạch, đồ thủy tinh và đồ gốm. Tiền xu và đồ gốm cho thấy con tàu chìm vào khoảng những năm 70 đến 60 trước Công nguyên. Năm 1902, nhà khảo cổ Valerios Stais để ý thấy một bánh răng nằm trong một khối đồng gỉ đã được đưa về Bảo tàng Khảo cổ Quốc gia ở Athens. Ngày nay cỗ máy còn lại 82 mảnh, với khoảng 30 bánh răng.\n\nSuốt nhiều thập kỷ, nó khiến giới học giả bối rối. Nhà vật lý kiêm sử gia khoa học Derek de Solla Price đã dành khoảng hai mươi năm cho cỗ máy, dùng ảnh chụp phóng xạ do chuyên gia người Hy Lạp Charalambos Karakalos thực hiện, và năm 1974 công bố công trình Gears from the Greeks, tức Bánh răng của người Hy Lạp. Ông chứng minh đây là một cỗ máy tính lịch và giải được phần lớn hệ bánh răng, dù một số chi tiết trong bản phục dựng của ông về sau tỏ ra chưa đúng. Thập niên 1990, Michael Wright ở Bảo tàng Khoa học London cùng Alan Bromley tiến xa hơn nhờ kỹ thuật chụp cắt lớp bằng tia X, và Wright còn chế tạo những mô hình chạy được. Bước ngoặt đến với Dự án Nghiên cứu Cỗ máy Antikythera. Năm 2005, nhóm nghiên cứu đưa hẳn một máy chụp cắt lớp vi tính (CT) tia X cỡ lớn đến Athens, đồng thời dùng kỹ thuật chụp ảnh phản xạ ánh sáng để làm nổi những nét chữ mờ trên bề mặt. Bài báo đăng trên tạp chí Nature năm 2006, do Tony Freeth đứng tên đầu, đã hé lộ những bánh răng ẩn bên trong và đọc được hàng nghìn ký tự khắc, phần chữ mà có người ví như một cuốn hướng dẫn sử dụng khắc ngay trên cỗ máy.\n\nBức tranh hiện ra là một cỗ máy tính thiên văn quay tay, đặt trong hộp gỗ cỡ hộp giày. Ở mặt trước, các kim di chuyển trên một vòng hoàng đạo và một vòng lịch thường được hiểu là năm Ai Cập 365 ngày, chỉ vị trí Mặt Trời và Mặt Trăng, kèm một quả cầu nửa sáng nửa tối xoay để báo tuần trăng. Các dòng chữ khắc cho thấy nó còn biểu diễn cả năm hành tinh mà người Hy Lạp biết đến. Mặt sau có hai mặt số xoắn ốc. Vòng trên gồm 235 ô tháng trải qua năm vòng xoắn, theo chu kỳ Meton 19 năm, giúp giữ tháng âm khớp với năm dương, kèm một mặt số phụ nhỏ theo dõi chu kỳ bốn năm của các đại hội thể thao toàn Hy Lạp, trong đó có Olympic. Vòng dưới gồm 223 ô trải qua bốn vòng xoắn, theo chu kỳ Saros. Một số ô mang ký hiệu báo trước nhật thực, nguyệt thực, kèm cả giờ trong ngày.\n\nThủ thuật đẹp nhất của cỗ máy là cách xử lý bước đi không đều của Mặt Trăng. Mặt Trăng đi nhanh hơn khi ở gần Trái Đất nhất và chậm hơn khi ở xa nhất. Trong cỗ máy, hai bánh răng đặt trên hai trục lệch nhau một chút, nối bằng một cái chốt trên bánh này trượt trong rãnh của bánh kia, biến chuyển động đều thành chuyển động lúc nhanh lúc chậm. Cơ cấu ấy tái hiện lý thuyết về Mặt Trăng của Hipparchus, nhà thiên văn lớn ở thế kỷ 2 trước Công nguyên. Bản thân cụm chốt và rãnh lại được gắn trên một bánh răng lớn quay chậm, để điểm Mặt Trăng đi nhanh nhất cũng trôi dần quanh bầu trời, giống như trên quỹ đạo thật của Mặt Trăng trong khoảng chín năm.\n\nTrong suốt hơn một nghìn năm sau đó, chưa có hiện vật nào còn lại có độ phức tạp tương đương, cho tới những chiếc đồng hồ thiên văn ở châu Âu thế kỷ 14. Dù vậy, các tác giả cổ đại có nhắc tới những cỗ máy tương tự: Cicero kể về một mô hình bầu trời do Archimedes chế tạo và một mô hình khác do Posidonius làm ra. Có lẽ cỗ máy Antikythera độc nhất vì đã sống sót, chứ chưa chắc vì là chiếc duy nhất từng có. Đồng là kim loại quý, thường bị nấu chảy để dùng lại, và chiếc này còn đến nay chỉ vì nó đã chìm xuống biển.",
        keyTakeaways: [
          "Được tìm thấy trên con tàu chìm khoảng những năm 70 đến 60 trước Công nguyên, cỗ máy là một bộ máy tính bằng đồng quay tay, còn lại khoảng 30 bánh răng.",
          "Nó chỉ vị trí Mặt Trời, Mặt Trăng và tuần trăng, theo dõi chu kỳ Meton cùng chu kỳ đại hội thể thao, và báo trước nhật thực, nguyệt thực trên mặt số Saros 223 tháng.",
          "Công trình năm 1974 của Price cùng đợt chụp CT và chụp ảnh bề mặt năm 2005 đã hé lộ hệ bánh răng và hàng nghìn ký tự khắc.",
        ],
        didYouKnow:
          "Năm 1959, Price giới thiệu cỗ máy tới đông đảo độc giả qua bài viết trên tạp chí Scientific American mang tựa đề \"An Ancient Greek Computer\", tức \"Một chiếc máy tính Hy Lạp cổ đại\".",
        quiz: {
          question: "Mặt số xoắn ốc phía dưới ở mặt sau cỗ máy theo dõi điều gì?",
          choices: [
            "Chu kỳ Meton 19 năm",
            "Chu kỳ bốn năm của các đại hội thể thao Hy Lạp",
            "Chu kỳ Saros 223 tháng của nhật thực, nguyệt thực",
          ],
          correctIndex: 2,
          explanation:
            "Vòng xoắn phía dưới có 223 ô tháng trải qua bốn vòng, và ký hiệu ở một số ô đánh dấu những lần nhật thực, nguyệt thực được dự đoán.",
        },
        previewQuestion: "Một nhà thiên văn Hy Lạp có thể làm gì với một cỗ máy đoán trước được nhật thực?",
      },
      deep_dive: {
        title: "Đếm răng, chốt và rãnh: giải mã các chuỗi bánh răng của cỗ máy Antikythera",
        dek: "Các nhà nghiên cứu dựng lại một cỗ máy cổ từ những mảnh vỡ gỉ sét ra sao, và vì sao nguồn gốc lẫn niên đại của nó vẫn còn gây tranh cãi.",
        body: "Muốn phục dựng cỗ máy, trước hết phải đếm răng, và việc này khó hơn ta tưởng. Phần lớn bánh răng đã gãy, cong vênh hoặc nằm vùi trong các mảnh vỡ, nên các nhà nghiên cứu đo phần cung răng còn lại của từng bánh trên những lát cắt CT, ước tính tổng số răng, rồi đem con số ấy đối chiếu với thiên văn học. Một con số chỉ thật sự đáng tin khi chuỗi bánh răng mà nó tạo nên cho ra đúng một chu kỳ thiên văn đã biết. Nguyên lý cũng giống mọi chiếc đồng hồ: tốc độ của một chiếc kim bằng tốc độ đầu vào nhân với các tỉ số răng dọc theo chuỗi bánh răng dẫn tới nó. Bánh răng chính bốn nan hoa quay đúng một vòng mỗi năm. Trong bản phục dựng được chấp nhận rộng rãi, chuỗi bánh răng dẫn về phía kim Mặt Trăng nhân tốc độ này với 64/38, 48/24 và 127/32, ra đúng 254/19: trong 19 năm, Mặt Trăng đi trọn vòng hoàng đạo 254 lần. Bánh răng 127 răng có mặt vì 127 bằng một nửa của 254 và là số nguyên tố, nên không thể ghép từ các bánh nhỏ hơn để có thừa số ấy. Những chuỗi khác dẫn tới các mặt số phía sau, nơi kim Meton phải đi hết 235 tháng trong 19 năm và kim Saros đi hết 223 tháng qua bốn vòng xoắn, và một bánh răng lớn trong chuỗi Saros được phục dựng với 223 răng. Những chu kỳ này đến từ thiên văn học Babylon, vốn đã theo dõi các chu kỳ của Mặt Trăng, nhật thực và nguyệt thực suốt nhiều thế kỷ. Cỗ máy đã biến phép tính của người Babylon thành những bánh răng đồng của người Hy Lạp.\n\nChuỗi bánh răng Mặt Trăng là phần đặc sắc nhất. Hipparchus mô tả tốc độ thay đổi của Mặt Trăng, tức dị thường thứ nhất, bằng một vòng ngoại luân hoặc một vòng tròn lệch tâm tương đương. Cỗ máy làm điều đó bằng hai bánh răng 50 răng đặt trên hai trục lệch nhau chừng một milimét. Một cái chốt trên bánh này cài vào khe rãnh của bánh kia, nên khi một bánh quay đều thì bánh kia lúc vượt lên trước, lúc tụt lại sau. Nghiên cứu năm 2006 cho thấy cả cụm này được gắn theo kiểu truyền động hành tinh trên bánh răng lớn 223 răng. Bánh này quay chậm, khiến vị trí Mặt Trăng đi nhanh nhất trôi dần quanh hoàng đạo, đúng như đường nối điểm cận địa và viễn địa của quỹ đạo Mặt Trăng xoay trọn một vòng trong khoảng 8,85 năm. Chuyển động sau đó được dẫn qua các trục lồng nhau ra kim Mặt Trăng ở mặt trước. Michael Wright đã tìm ra cách một cụm bánh răng nhỏ xoay quả cầu tuần trăng dựa vào hiệu số giữa chuyển động của Mặt Trăng và của Mặt Trời.\n\nAi làm ra cỗ máy và vào lúc nào thì chưa ngã ngũ. Năm 2008, Freeth và cộng sự đọc tên các tháng trên mặt số Meton và nhận ra chúng thuộc họ lịch Corinth, loại lịch dùng ở các thuộc địa của Corinth, từ đó gợi ý Syracuse, quê hương của Archimedes, hoặc vùng tây bắc Hy Lạp. Điều này làm sống lại một mối liên hệ xưa: Cicero kể về một mô hình bầu trời do Archimedes, người mất năm 212 trước Công nguyên, chế tạo, và một mô hình khác của Posidonius, người dạy học trên đảo Rhodes. Những nghiên cứu văn khắc về sau lập luận rằng bộ lịch này hợp với vùng Epirus ở tây bắc Hy Lạp hơn là Syracuse. Rhodes, nơi Hipparchus thực hiện nhiều quan sát của mình, vẫn là một ứng viên sáng giá, hoặc là nơi chế tạo, hoặc là nơi sử dụng, và hàng hóa trên tàu cho thấy con tàu đã nhận hàng ở vùng đông Aegea. Niên đại cũng gây tranh cãi không kém. Nét chữ trên các dòng khắc gợi ý khoảng cuối thế kỷ 2 hoặc đầu thế kỷ 1 trước Công nguyên. Năm 2014, Christián Carman và James Evans so chuỗi nhật thực, nguyệt thực trên mặt số Saros với các lần thực có thật và cho rằng chu kỳ của mặt số bắt đầu từ năm 205 trước Công nguyên; cùng năm ấy, Freeth làm việc độc lập và cũng đi đến một mốc sớm tương tự. Nhưng điểm khởi đầu của một mặt số không nhất thiết là năm cỗ máy ra đời, nên các kết quả này chỉ khoanh vùng thiết kế chứ không định niên đại cho chính hiện vật.\n\nPhần lớn hệ bánh răng cho các hành tinh đã mất. Năm 2021, Nhóm nghiên cứu Antikythera của Đại học College London (UCL), do Freeth dẫn dắt, công bố trên tạp chí Scientific Reports một bản phục dựng toàn bộ mặt trước. Bản phục dựng dùng các hệ thức chu kỳ rút ra từ những con số trong dòng chữ khắc trên nắp trước, trong đó có 462 năm cho sao Kim và 442 năm cho sao Thổ, rồi xếp Mặt Trời, Mặt Trăng và năm hành tinh trên những vòng đồng tâm, đọc theo vòng hoàng đạo. Đây là mô hình đầy đủ nhất cho tới nay và gói gọn được trong khoảng không gian chật hẹp mà bằng chứng còn lại cho phép, nhưng vẫn chỉ là một giả thuyết. Nhiều câu hỏi khác vẫn bỏ ngỏ: vòng lịch mặt trước có 365 lỗ theo năm Ai Cập, hay chừng 354 lỗ như một số phân tích thống kê gần đây về các lỗ còn sót lại gợi ý, và cỗ máy dùng để làm gì, để dạy học, để trưng bày hay để tính toán thực sự.\n\nCỗ máy cũng đặt ra một câu đố về dòng dõi. Một chiếc đồng hồ mặt trời bỏ túi thời Byzantine có bộ lịch bánh răng nhỏ, khoảng thế kỷ 6 Công nguyên, nay thuộc Bảo tàng Khoa học London, cùng bộ lịch Mặt Trăng dùng bánh răng mà học giả al-Bīrūnī mô tả vào đầu thế kỷ 11, cho thấy nghề này có lẽ chỉ thưa dần chứ không biến mất hẳn. Dù vậy, chưa có hiện vật nào còn lại phức tạp gần bằng cỗ máy Antikythera cho đến những chiếc đồng hồ thiên văn của châu Âu thời trung cổ.",
        keyTakeaways: [
          "Số răng được ước tính từ dữ liệu CT và chỉ được xác nhận khi chuỗi bánh răng tái tạo đúng các chu kỳ đã biết, như 254 vòng Mặt Trăng đi quanh hoàng đạo trong 19 năm.",
          "Cặp chốt và rãnh gắn trên bánh răng 223 răng tái hiện dị thường Mặt Trăng theo Hipparchus và sự xoay chậm của quỹ đạo Mặt Trăng.",
          "Tên tháng kiểu Corinth, đảo Rhodes và truyền thống Archimedes cùng cạnh tranh để giải thích nguồn gốc, còn mô hình hành tinh năm 2021 vẫn là giả thuyết.",
        ],
        didYouKnow:
          "223 là số nguyên tố, nên không thể ghép các bánh răng nhỏ hơn để có thừa số ấy. Muốn làm chuỗi bánh răng Saros, người thợ phải cắt hẳn một bánh răng có 223 răng.",
        quiz: {
          question: "Cụm chốt và rãnh trong cỗ máy tái hiện điều gì?",
          choices: [
            "Tốc độ thay đổi của Mặt Trăng, theo lý thuyết của Hipparchus",
            "Thủy triều hằng ngày ở đảo Rhodes",
            "Độ sáng thay đổi của sao Kim",
          ],
          correctIndex: 0,
          explanation:
            "Hai bánh răng 50 răng trên hai trục lệch nhau biến tốc độ đều thành tốc độ thay đổi, khớp với mô hình của Hipparchus về dị thường thứ nhất của Mặt Trăng.",
        },
        previewQuestion: "Làm sao phục dựng một cỗ máy khi phần lớn bánh răng đã mất?",
        openQuestions: [
          "Phần hiển thị các hành tinh được truyền động bằng bánh răng chính xác ra sao, và bản phục dựng năm 2021 sát với nguyên bản đến đâu?",
          "Cỗ máy được làm ở đâu, bởi ai, và nó có phải là một trong cả một dòng thiết bị tương tự nay đã thất lạc không?",
          "Vòng lịch mặt trước có 365 lỗ hay chừng 354 lỗ, và người làm hay người sở hữu cỗ máy thực sự dùng loại lịch nào?",
        ],
      },
    },
  },
});
