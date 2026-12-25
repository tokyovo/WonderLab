import { defineTopic, svg } from "../../define.ts";

export const howTelescopesSeeThePast = defineTopic({
  slug: "how-telescopes-see-the-past",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="250" cy="52" r="70" fill="#5A189A" opacity="0.28"/>
     <circle cx="96" cy="40" r="50" fill="#3A0CA3" opacity="0.3"/>
     <g fill="#F4F1EA"><circle cx="18" cy="18" r="1.4"/><circle cx="46" cy="62" r="1"/><circle cx="72" cy="22" r="1.6"/><circle cx="120" cy="14" r="1.1"/><circle cx="142" cy="66" r="1.4"/><circle cx="176" cy="24" r="1"/><circle cx="204" cy="96" r="1.3"/><circle cx="300" cy="104" r="1.5"/><circle cx="308" cy="16" r="1.2"/><circle cx="28" cy="104" r="1.2"/><circle cx="214" cy="12" r="1.5"/><circle cx="276" cy="120" r="1"/></g>
     <path d="M112 128 L262 32 L286 66 L122 140 Z" fill="#FFE08A" opacity="0.2"/>
     <path d="M116 132 L272 50" stroke="#FFE08A" stroke-width="1.6" stroke-dasharray="3 6" fill="none"/>
     <g transform="translate(276 46) rotate(-28)"><ellipse rx="36" ry="15" fill="#9D4EDD" opacity="0.45"/><ellipse rx="26" ry="10" fill="#C77DFF" opacity="0.7"/><path d="M-32 3 Q-20 -14 2 -9 Q20 -6 13 4" stroke="#F4F1EA" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M32 -3 Q20 14 -2 9 Q-20 6 -13 -4" stroke="#F4F1EA" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse rx="8" ry="5" fill="#FFE8A3"/></g>
     <g transform="translate(206 86)"><path d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" fill="#FFD166"/><circle r="3" fill="#FFF8E1"/></g>
     <g transform="translate(160 108)"><circle r="9" fill="#F48C06"/><path d="M0 -14 V-11 M0 14 V11 M-14 0 H-11 M14 0 H11 M-10 -10 L-8 -8 M10 10 L8 8 M10 -10 L8 -8 M-10 10 L-8 8" stroke="#FFBA08" stroke-width="2" stroke-linecap="round"/></g>
     <g fill="#FFF8E1" stroke="#7B2CBF" stroke-width="1"><path d="M228 60 h16 v11 h-16 Z"/><path d="M228 60 l8 6 l8 -6" fill="none"/><path d="M178 88 h14 v10 h-14 Z"/><path d="M178 88 l7 5 l7 -5" fill="none"/><path d="M134 114 h12 v9 h-12 Z"/><path d="M134 114 l6 5 l6 -5" fill="none"/></g>
     <path d="M0 176 Q70 148 150 168 T320 160 V200 H0 Z" fill="#1B4332"/>
     <path d="M0 188 Q90 168 180 184 T320 178 V200 H0 Z" fill="#081C15"/>
     <g transform="translate(92 146)"><path d="M0 0 L-16 38 M0 0 L16 38 M0 0 V38" stroke="#ADB5BD" stroke-width="3.6" stroke-linecap="round"/><g transform="rotate(-30)"><rect x="-32" y="-10" width="62" height="19" rx="4" fill="#E9ECEF"/><rect x="24" y="-13" width="12" height="25" rx="3" fill="#4CC9F0"/><rect x="-42" y="-6" width="12" height="11" rx="2" fill="#495057"/><rect x="-14" y="-10" width="6" height="19" fill="#F72585"/></g><circle r="4.5" fill="#495057"/></g>
     <g transform="translate(42 158)"><path d="M-9 30 Q-10 8 0 6 Q10 8 9 30 Z" fill="#F72585"/><path d="M5 12 L15 6" stroke="#F1C27D" stroke-width="4" stroke-linecap="round"/><circle cy="-2" r="8.5" fill="#F1C27D"/><path d="M-9 -1 Q-10 -12 0 -12 Q9 -12 8 -4 Q0 -8 -9 -1 Z" fill="#2B2D42"/><circle cx="4.5" cy="-2" r="1.2" fill="#2B2D42"/></g>`,
    "#10002B",
  ),
  relatedSlugs: ["how-big-is-space", "time-near-black-holes", "why-stars-twinkle"],
  vocabulary: [
    {
      id: "light-year",
      term: { en: "light-year", vi: "năm ánh sáng" },
      explanation: {
        en: "The distance light travels in one year, about 9.5 trillion kilometers. It measures distance, not time.",
        vi: "Quãng đường ánh sáng đi được trong một năm, khoảng 9,5 nghìn tỉ km. Đây là đơn vị đo độ dài, không phải thời gian.",
      },
    },
    {
      id: "galaxy",
      term: { en: "galaxy", vi: "thiên hà" },
      explanation: {
        en: "A huge family of stars, gas and dust held together by gravity. Ours is the Milky Way.",
        vi: "Một tập hợp khổng lồ gồm sao, khí và bụi được lực hấp dẫn giữ lại với nhau. Thiên hà của chúng ta là Ngân Hà.",
      },
    },
    {
      id: "redshift",
      term: { en: "redshift", vi: "dịch chuyển đỏ" },
      explanation: {
        en: "The stretching of light to longer, redder waves. Light from distant galaxies is stretched because space expands while it travels.",
        vi: "Hiện tượng sóng ánh sáng bị kéo dài về phía màu đỏ. Ánh sáng từ thiên hà xa bị kéo dài vì không gian giãn nở trong lúc nó di chuyển.",
      },
    },
    {
      id: "infrared",
      term: { en: "infrared", vi: "tia hồng ngoại" },
      explanation: {
        en: "Light with waves too long for our eyes to see. The Webb telescope is built to catch it.",
        vi: "Loại ánh sáng có bước sóng quá dài nên mắt ta không thấy được. Kính Webb được chế tạo để thu loại ánh sáng này.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Every star you see at night has already died.",
      reality: "Nearly all of them are still shining. The stars you can see without a telescope are at most some thousands of light-years away, and stars usually live for millions or billions of years.",
    },
    vi: {
      myth: "Mọi ngôi sao ta thấy ban đêm đều đã chết từ lâu.",
      reality: "Gần như tất cả vẫn đang sáng. Những ngôi sao thấy được bằng mắt thường chỉ cách ta nhiều nhất vài nghìn năm ánh sáng, còn sao thường sống hàng triệu tới hàng tỉ năm.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: if the Sun switched off this second, when would you notice?",
      choices: ["Straight away", "After about 8 minutes", "After a whole day"],
      correctIndex: 1,
      explanation: "Sunlight takes about 8 minutes to reach us, so the last light would keep arriving until then. Don't worry, the Sun can't really switch off!",
    },
    vi: {
      question: "Đoán trước: nếu Mặt Trời tắt ngay giây này, bao lâu sau bạn mới biết?",
      choices: ["Biết ngay lập tức", "Khoảng 8 phút sau", "Một ngày sau"],
      correctIndex: 1,
      explanation: "Ánh nắng mất khoảng 8 phút để tới Trái Đất, nên những tia cuối cùng vẫn đến cho tới lúc đó. Đừng lo, Mặt Trời không thể tắt phụt như bóng đèn đâu!",
    },
  },
  coReadPrompts: {
    en: [
      "If someone 10 light-years away watched our home tonight, what would they see us doing?",
      "Which moment from the past would you look at if you had a magic telescope?",
    ],
    vi: [
      "Nếu ai đó ở cách ta 10 năm ánh sáng ngắm nhà mình tối nay, họ sẽ thấy cả nhà đang làm gì?",
      "Nếu có chiếc kính thần nhìn được quá khứ, con muốn xem khoảnh khắc nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Telescopes see long ago",
        dek: "Light takes time to travel, so looking far away means looking into the past.",
        body: "Light is super fast. It could zip from Earth to the Moon in a little over one second! But space is so big that even light needs a long time to cross it.\n\nLight from the Sun takes about 8 minutes to reach you. Light from the next nearest star takes more than 4 years. So you see that star as it was 4 years ago. Telescopes catch light from much farther away. Some of it set out before there were any people, or even dinosaurs!",
        keyTakeaways: ["Light needs time to travel.", "Sunlight is about 8 minutes old when it reaches you.", "The farther you look, the longer ago you see."],
        didYouKnow: "Even the Moon you see is a tiny bit old. Its light left 1.3 seconds ago.",
        quiz: {
          question: "Why do we see a star as it was years ago?",
          choices: ["Its light needs years to get here", "Telescopes are slow to switch on", "Stars never change, not even a bit"],
          correctIndex: 0,
          explanation: "The star is so far away that its light travels for years before it reaches your eye.",
        },
        previewQuestion: "Can you ever see the Sun as it is right now?",
        tryAtHome: {
          title: "The letter game",
          materials: ["Three pieces of paper", "A pencil", "A long room or a yard"],
          steps: [
            "Ask a grown-up to be a star at the far end. They draw what they are doing right now.",
            "Walk slowly to bring the drawing back to the start. While you walk, the star changes its pose.",
            "Look at the drawing, then at the star. The drawing shows the past, just like starlight does!",
          ],
        },
      },
      explorer: {
        title: "A time machine made of mirrors",
        dek: "Light moves at 300,000 kilometers per second, and space is so wide that old light is still arriving.",
        body: "Nothing travels faster than light. It covers about 300,000 kilometers every second. Around the house that seems instant. Across space it is not.\n\nMoonlight is 1.3 seconds old when it reaches you. Sunlight is about 8 minutes old, and light from Neptune about 4 hours. For stars, astronomers use the light-year, the distance light covers in one year. The nearest star after the Sun is a little over 4 light-years away, so we see it as it was over 4 years ago.\n\nThe Andromeda Galaxy is about 2.5 million light-years away. Its light left long before our own species existed. The Webb telescope goes much further. It has spotted galaxies whose light set out more than 13 billion years ago, when the universe was young. A telescope can't visit the past, but it can catch the light that comes from it.",
        keyTakeaways: ["Light travels about 300,000 km every second.", "A light-year is a distance: how far light goes in a year.", "Webb has caught light more than 13 billion years old."],
        didYouKnow: "From a very dark place you can see the Andromeda Galaxy with your own eyes. That light is about 2.5 million years old.",
        quiz: {
          question: "What does a light-year measure?",
          choices: ["Time", "Brightness", "Distance"],
          correctIndex: 2,
          explanation: "It is the distance light travels in one year, about 9.5 trillion kilometers.",
        },
        previewQuestion: "What could someone in a galaxy 60 million light-years away see on Earth?",
        tryAtHome: {
          title: "Your birthday star",
          materials: ["Paper and a pencil", "A free star map or star app", "A grown-up to help search"],
          steps: [
            "Write down your age. Light from a star that many light-years away left around the time you were born.",
            "With a grown-up, search for a star at about that distance. For age 8 or 9, try Sirius, which is 8.6 light-years away.",
            "Use the map or app to see when it is up, then go outside and find it.",
            "Next year, pick a new birthday star a little farther away.",
          ],
        },
      },
      adult: {
        title: "Why looking out is looking back",
        dek: "Every telescope image is a picture of the past, and the best ones show how galaxies grew up.",
        body: "Light in empty space travels about 300,000 kilometers per second, or roughly 9.5 trillion kilometers per year. That distance is a light-year. Because no signal can go faster, an image of anything in the sky is out of date by exactly the time its light took to arrive.\n\nClose to home the delay is small: 1.3 seconds for the Moon, about 8 minutes for the Sun, about 4 hours for Neptune. The nearest star system is a little over 4 light-years away. The Orion Nebula is about 1,500, and the Andromeda Galaxy about 2.5 million. Light from the Virgo Cluster, more than 50 million light-years away, set out some time after the age of dinosaurs ended.\n\nFor astronomers the delay is a gift. They can't watch one galaxy grow for billions of years, but they can compare galaxies at many distances, and so at many ages of the universe. The nearby ones show the present, and the distant ones show the childhood of galaxies.\n\nThe farthest light brings a problem. The universe expands while the light travels, and that stretches its waves. Visible and ultraviolet light from the first galaxies reaches us as infrared, which our eyes can't see. The Webb telescope was built with a large mirror and infrared detectors to collect it. In 2024 and 2025 it confirmed galaxies seen as they were less than 300 million years after the Big Bang.",
        keyTakeaways: ["Every image of the sky is delayed by the travel time of light.", "Comparing galaxies at different distances shows how galaxies change over time.", "Expansion stretches the oldest light into infrared, which Webb was built to see."],
        didYouKnow: "The delay works both ways. With an impossibly good telescope, someone in the Virgo Cluster could see Earth as it was more than 50 million years ago.",
        quiz: {
          question: "Why does Webb observe in infrared?",
          choices: ["Old galaxies only ever made infrared light", "Early galaxies' light got stretched", "Infrared travels faster than visible light"],
          correctIndex: 1,
          explanation: "The light left as ultraviolet and visible light. The expansion of space stretched its waves into infrared on the way.",
        },
        previewQuestion: "How can astronomers study the history of galaxies without waiting billions of years?",
      },
      deep_dive: {
        title: "Lookback time, redshift and the edge of what we can see",
        dek: "At great distances, \"how far\" and \"how long ago\" stop being the same question, and redshift becomes the number to trust.",
        body: "For nearby objects, distance in light-years and lookback time in years are the same number. Over billions of light-years they part ways, because space expands while the light is in flight. Take the galaxy JADES-GS-z14-0. Its light traveled for about 13.4 billion years. Yet the matter that sent it is now estimated to be about 34 billion light-years away. Nothing outran light. The space between us grew.\n\nThat is why astronomers quote redshift, written z, which they can measure directly. A redshift z means that every wave has been stretched by a factor of 1 + z. JADES-GS-z14-0 was first reported at z of about 14.3, and later work gives about 14.2, so its light arrives with waves some 15 times longer than when it left. Ultraviolet light becomes infrared. Turning z into an age needs a model of how the universe expanded, so quoted ages shift slightly when that model is refined.\n\nMeasuring z reliably takes a spectrum. Images through colored filters give a first estimate from the sharp drop in brightness where hydrogen gas absorbs ultraviolet light. That estimate can go wrong, because a dusty galaxy that is much closer may look similar. Spectroscopy then confirms or rejects the candidate. In 2025 the galaxy MoM-z14 was confirmed at z = 14.44, about 280 million years after the Big Bang, and took the record.\n\nThere are further traps. Telescopes find the brightest galaxies first, so an early sample is not a fair cross-section. And each galaxy is seen at one instant only. Its history must be pieced together by comparing populations at different redshifts, not by watching any single one. Webb's aim is the period NASA calls cosmic dawn, from roughly 50 million to one billion years after the Big Bang. The first stars formed then, but how soon, and in what kind of galaxies, is still being worked out.",
        keyTakeaways: ["Light-travel time and present-day distance differ widely for remote galaxies because space expands.", "A redshift z means waves were stretched by a factor of 1 + z.", "Record distances need a spectrum, since colors alone can mislead."],
        didYouKnow: "Oxygen has been found in JADES-GS-z14-0. Oxygen is made inside stars, so stars had already lived and died there less than 300 million years after the Big Bang.",
        quiz: {
          question: "A galaxy has a redshift of 14. By what factor have its light waves been stretched?",
          choices: ["15", "14", "1.4"],
          correctIndex: 0,
          explanation: "The stretch factor is 1 + z, so 1 + 14 = 15.",
        },
        previewQuestion: "How can a galaxy be 34 billion light-years away if its light traveled for only 13.4 billion years?",
        openQuestions: ["When exactly did the very first stars light up?", "How did some early galaxies become so bright so quickly?", "What part did black holes play in the growth of the first galaxies?"],
      },
    },
    vi: {
      kids: {
        title: "Kính thiên văn nhìn thấy ngày xưa",
        dek: "Ánh sáng cần thời gian để đi, nên nhìn càng xa là nhìn càng sâu vào quá khứ.",
        body: "Ánh sáng chạy nhanh cực kỳ. Từ Trái Đất tới Mặt Trăng, nó chỉ mất hơn một giây! Nhưng vũ trụ rộng đến nỗi ánh sáng cũng phải đi rất lâu.\n\nÁnh nắng mất khoảng 8 phút mới tới chỗ bạn. Ánh sáng từ ngôi sao gần nhất sau Mặt Trời thì mất hơn 4 năm. Thế là bạn đang thấy ngôi sao ấy của 4 năm về trước. Kính thiên văn còn bắt được ánh sáng từ những nơi xa hơn nhiều. Có tia sáng đã lên đường từ khi chưa có con người, thậm chí chưa có cả khủng long!",
        keyTakeaways: ["Ánh sáng cần thời gian để đi.", "Ánh nắng đã khoảng 8 phút tuổi khi tới chỗ bạn.", "Nhìn càng xa thì thấy chuyện càng xưa."],
        didYouKnow: "Mặt Trăng bạn thấy cũng hơi “cũ” một chút. Ánh sáng của nó đã lên đường từ 1,3 giây trước.",
        quiz: {
          question: "Vì sao ta thấy một ngôi sao của nhiều năm về trước?",
          choices: ["Vì ánh sáng của nó đi mất nhiều năm", "Vì kính thiên văn chạy rất chậm", "Vì ngôi sao không bao giờ thay đổi"],
          correctIndex: 0,
          explanation: "Ngôi sao ở xa đến mức ánh sáng của nó phải đi nhiều năm mới tới mắt bạn.",
        },
        previewQuestion: "Có khi nào ta thấy được Mặt Trời đúng ngay lúc này không?",
        tryAtHome: {
          title: "Trò chơi đưa thư",
          materials: ["Ba tờ giấy", "Một cây bút chì", "Một căn phòng dài hoặc khoảng sân"],
          steps: [
            "Nhờ người lớn làm ngôi sao đứng ở đầu bên kia. Ngôi sao vẽ lại mình đang làm gì ngay lúc đó.",
            "Bạn đi thật chậm để mang bức vẽ về chỗ xuất phát. Trong lúc bạn đi, ngôi sao đổi tư thế.",
            "Nhìn bức vẽ rồi nhìn ngôi sao. Bức vẽ kể chuyện quá khứ, y như ánh sao vậy!",
          ],
        },
      },
      explorer: {
        title: "Cỗ máy thời gian làm bằng gương",
        dek: "Ánh sáng đi 300.000 km mỗi giây, nhưng vũ trụ rộng đến mức những tia sáng cổ xưa vẫn đang trên đường tới.",
        body: "Không gì nhanh hơn ánh sáng. Mỗi giây nó đi được khoảng 300.000 km. Ở trong nhà, ta tưởng như ánh sáng tới ngay tức khắc. Nhưng ngoài vũ trụ thì không.\n\nÁnh trăng đã 1,3 giây tuổi khi tới chỗ bạn. Ánh nắng khoảng 8 phút tuổi, còn ánh sáng từ Sao Hải Vương khoảng 4 giờ tuổi. Với các ngôi sao, nhà thiên văn dùng đơn vị năm ánh sáng, tức quãng đường ánh sáng đi trong một năm. Ngôi sao gần nhất sau Mặt Trời cách ta hơn 4 năm ánh sáng, nên ta đang thấy nó của hơn 4 năm trước.\n\nThiên hà Tiên Nữ cách ta khoảng 2,5 triệu năm ánh sáng. Ánh sáng của nó lên đường từ rất lâu trước khi loài người chúng ta xuất hiện. Kính Webb còn nhìn xa hơn nhiều. Nó đã thấy những thiên hà mà ánh sáng lên đường hơn 13 tỉ năm trước, khi vũ trụ còn rất trẻ. Kính thiên văn không đưa ta về quá khứ được, nhưng nó hứng được ánh sáng từ quá khứ gửi tới.",
        keyTakeaways: ["Mỗi giây ánh sáng đi khoảng 300.000 km.", "Năm ánh sáng là quãng đường ánh sáng đi trong một năm.", "Kính Webb đã bắt được ánh sáng hơn 13 tỉ năm tuổi."],
        didYouKnow: "Ở nơi thật tối, bạn có thể thấy thiên hà Tiên Nữ bằng mắt thường. Ánh sáng ấy đã khoảng 2,5 triệu năm tuổi.",
        quiz: {
          question: "Năm ánh sáng dùng để đo gì?",
          choices: ["Thời gian", "Độ sáng", "Khoảng cách"],
          correctIndex: 2,
          explanation: "Đó là quãng đường ánh sáng đi được trong một năm, khoảng 9,5 nghìn tỉ km.",
        },
        previewQuestion: "Ai đó ở thiên hà cách ta 60 triệu năm ánh sáng sẽ thấy gì trên Trái Đất?",
        tryAtHome: {
          title: "Ngôi sao sinh nhật của bạn",
          materials: ["Giấy và bút chì", "Bản đồ sao hoặc ứng dụng ngắm sao miễn phí", "Một người lớn cùng tìm kiếm"],
          steps: [
            "Viết tuổi của bạn ra giấy. Ngôi sao cách ta đúng bấy nhiêu năm ánh sáng đã gửi ánh sáng đi vào khoảng lúc bạn chào đời.",
            "Cùng người lớn tìm một ngôi sao ở khoảng cách ấy. Nếu bạn 8 hoặc 9 tuổi, hãy thử sao Thiên Lang, cách ta 8,6 năm ánh sáng.",
            "Dùng bản đồ hoặc ứng dụng xem khi nào ngôi sao mọc, rồi ra ngoài tìm nó.",
            "Sang năm, chọn một ngôi sao sinh nhật mới xa hơn một chút.",
          ],
        },
      },
      adult: {
        title: "Vì sao nhìn ra xa là nhìn về quá khứ",
        dek: "Bức ảnh nào của kính thiên văn cũng là ảnh của quá khứ, và những bức xa nhất cho thấy các thiên hà đã lớn lên thế nào.",
        body: "Trong chân không, ánh sáng đi khoảng 300.000 km mỗi giây, tức chừng 9,5 nghìn tỉ km mỗi năm. Quãng đường ấy gọi là một năm ánh sáng. Vì không tín hiệu nào nhanh hơn, hình ảnh của mọi vật trên trời luôn chậm hơn thực tại đúng bằng thời gian ánh sáng đi tới ta.\n\nỞ gần thì độ trễ rất nhỏ: 1,3 giây với Mặt Trăng, khoảng 8 phút với Mặt Trời, khoảng 4 giờ với Sao Hải Vương. Hệ sao gần nhất cách ta hơn 4 năm ánh sáng. Tinh vân Lạp Hộ cách khoảng 1.500 năm ánh sáng, còn thiên hà Tiên Nữ khoảng 2,5 triệu. Ánh sáng từ cụm thiên hà Xử Nữ, cách ta hơn 50 triệu năm ánh sáng, lên đường một thời gian sau khi thời khủng long kết thúc.\n\nVới các nhà thiên văn, độ trễ này là một món quà. Họ không thể ngồi xem một thiên hà lớn lên suốt hàng tỉ năm, nhưng có thể so sánh các thiên hà ở nhiều khoảng cách, tức là ở nhiều độ tuổi của vũ trụ. Thiên hà gần cho thấy hiện tại, còn thiên hà xa cho thấy thời thơ ấu.\n\nÁnh sáng xa nhất lại đặt ra một khó khăn. Vũ trụ giãn nở trong lúc ánh sáng di chuyển và kéo dài bước sóng của nó. Ánh sáng khả kiến và tử ngoại từ những thiên hà đầu tiên khi tới ta đã thành tia hồng ngoại, thứ mắt người không thấy được. Kính Webb có gương lớn và cảm biến hồng ngoại chính là để thu loại ánh sáng này. Trong năm 2024 và 2025, nó đã xác nhận những thiên hà ở thời điểm chưa đầy 300 triệu năm sau Vụ Nổ Lớn.",
        keyTakeaways: ["Mọi hình ảnh trên bầu trời đều trễ đúng bằng thời gian ánh sáng di chuyển.", "So sánh các thiên hà ở nhiều khoảng cách cho biết chúng thay đổi thế nào theo thời gian.", "Sự giãn nở kéo ánh sáng cổ nhất thành hồng ngoại, loại ánh sáng mà Webb được chế tạo để thu."],
        didYouKnow: "Độ trễ có ở cả hai chiều. Nếu có một chiếc kính mạnh đến mức không tưởng, ai đó ở cụm Xử Nữ sẽ thấy Trái Đất của hơn 50 triệu năm trước.",
        quiz: {
          question: "Vì sao kính Webb quan sát bằng tia hồng ngoại?",
          choices: ["Các thiên hà cổ chỉ phát ra tia hồng ngoại", "Ánh sáng thiên hà sơ khai đã bị kéo dài", "Tia hồng ngoại đi nhanh hơn ánh sáng khả kiến"],
          correctIndex: 1,
          explanation: "Lúc rời thiên hà, đó là ánh sáng tử ngoại và khả kiến. Không gian giãn nở đã kéo dài sóng của nó thành hồng ngoại dọc đường đi.",
        },
        previewQuestion: "Làm sao nghiên cứu lịch sử các thiên hà mà không phải chờ hàng tỉ năm?",
      },
      deep_dive: {
        title: "Thời gian nhìn lại, dịch chuyển đỏ và giới hạn của tầm nhìn",
        dek: "Ở khoảng cách rất lớn, “xa bao nhiêu” và “bao lâu về trước” không còn là một câu hỏi, và dịch chuyển đỏ mới là con số đáng tin.",
        body: "Với các thiên thể gần, khoảng cách tính bằng năm ánh sáng và thời gian nhìn lại tính bằng năm là cùng một con số. Qua hàng tỉ năm ánh sáng, hai con số ấy tách nhau ra, vì không gian giãn nở trong lúc ánh sáng đang bay. Hãy xem thiên hà JADES-GS-z14-0. Ánh sáng của nó đã đi khoảng 13,4 tỉ năm. Thế nhưng phần vật chất phát ra ánh sáng ấy nay được ước tính cách ta khoảng 34 tỉ năm ánh sáng. Không có gì vượt qua ánh sáng cả. Chính khoảng không gian ở giữa đã lớn lên.\n\nVì vậy giới thiên văn dùng độ dịch chuyển đỏ, ký hiệu z, một đại lượng đo được trực tiếp. Độ dịch chuyển đỏ z nghĩa là mỗi bước sóng đã bị kéo dài 1 + z lần. JADES-GS-z14-0 ban đầu được công bố với z khoảng 14,3, các kết quả sau này cho khoảng 14,2, tức sóng ánh sáng khi tới nơi dài gấp chừng 15 lần lúc xuất phát. Tia tử ngoại vì thế trở thành hồng ngoại. Muốn đổi z thành tuổi thì cần một mô hình về sự giãn nở của vũ trụ, nên các con số về tuổi có thể xê dịch chút ít khi mô hình được tinh chỉnh.\n\nMuốn đo z cho chắc chắn thì phải có quang phổ. Ảnh chụp qua các kính lọc màu cho ước tính ban đầu, dựa vào chỗ độ sáng tụt hẳn do khí hydrogen hấp thụ tia tử ngoại. Ước tính này có thể sai, vì một thiên hà nhiều bụi ở gần hơn nhiều cũng có thể trông tương tự. Quang phổ sau đó sẽ xác nhận hoặc bác bỏ ứng viên. Năm 2025, thiên hà MoM-z14 được xác nhận ở z = 14,44, khoảng 280 triệu năm sau Vụ Nổ Lớn, và lập kỷ lục mới.\n\nVẫn còn những cái bẫy khác. Kính thiên văn thường tìm ra các thiên hà sáng nhất trước, nên mẫu quan sát ban đầu không đại diện cho tất cả. Hơn nữa, mỗi thiên hà chỉ được nhìn thấy ở đúng một thời điểm. Lịch sử của chúng phải được chắp nối bằng cách so sánh các nhóm thiên hà ở nhiều độ dịch chuyển đỏ, chứ không thể theo dõi riêng một thiên hà nào. Mục tiêu của Webb là giai đoạn NASA gọi là bình minh vũ trụ, từ khoảng 50 triệu đến một tỉ năm sau Vụ Nổ Lớn. Những ngôi sao đầu tiên ra đời khi ấy, nhưng sớm đến mức nào và trong những thiên hà ra sao thì vẫn đang được tìm hiểu.",
        keyTakeaways: ["Với thiên hà rất xa, thời gian ánh sáng di chuyển và khoảng cách hiện nay khác hẳn nhau vì không gian giãn nở.", "Độ dịch chuyển đỏ z nghĩa là bước sóng đã bị kéo dài 1 + z lần.", "Kỷ lục về khoảng cách cần có quang phổ, vì chỉ dựa vào màu sắc có thể nhầm."],
        didYouKnow: "Người ta đã tìm thấy oxygen trong JADES-GS-z14-0. Oxygen được tạo ra bên trong các ngôi sao, nên ở đó đã có những ngôi sao sinh ra rồi chết đi khi vũ trụ chưa đầy 300 triệu năm tuổi.",
        quiz: {
          question: "Một thiên hà có độ dịch chuyển đỏ bằng 14. Sóng ánh sáng của nó đã bị kéo dài bao nhiêu lần?",
          choices: ["15 lần", "14 lần", "1,4 lần"],
          correctIndex: 0,
          explanation: "Hệ số kéo dài là 1 + z, tức 1 + 14 = 15.",
        },
        previewQuestion: "Sao một thiên hà có thể cách ta 34 tỉ năm ánh sáng khi ánh sáng của nó chỉ đi 13,4 tỉ năm?",
        openQuestions: ["Chính xác khi nào những ngôi sao đầu tiên bừng sáng?", "Vì sao một số thiên hà sơ khai sáng lên nhanh đến vậy?", "Hố đen góp phần gì vào sự lớn lên của các thiên hà đầu tiên?"],
      },
    },
  },
});
