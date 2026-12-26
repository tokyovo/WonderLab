import { defineTopic, svg } from "../../define.ts";

export const howBigIsSpace = defineTopic({
  slug: "how-big-is-space",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="250" cy="62" r="88" fill="#2B1E5C" opacity="0.6"/>
     <circle cx="250" cy="62" r="60" fill="#3F2B7E" opacity="0.6"/>
     <g fill="none" stroke-linecap="round">
       <path d="M250 62 C268 44 300 52 298 76 C296 100 256 108 232 98" stroke="#F7B2D9" stroke-width="7" opacity="0.8"/>
       <path d="M250 62 C232 80 200 72 202 48 C204 24 244 16 268 26" stroke="#A9C7FF" stroke-width="7" opacity="0.8"/>
       <path d="M250 62 C264 52 284 58 284 74 C284 88 262 94 246 90" stroke="#FFE3F1" stroke-width="3"/>
       <path d="M250 62 C236 72 216 66 216 50 C216 36 238 30 254 34" stroke="#E4EEFF" stroke-width="3"/>
     </g>
     <ellipse cx="250" cy="62" rx="15" ry="11" fill="#FFE9A8"/>
     <circle cx="250" cy="62" r="6" fill="#FFFFFF"/>
     <g fill="#FFFFFF"><circle cx="292" cy="62" r="1.6"/><circle cx="210" cy="38" r="1.6"/><circle cx="272" cy="98" r="1.4"/><circle cx="226" cy="24" r="1.4"/><circle cx="238" cy="104" r="1.2"/><circle cx="302" cy="90" r="1.3"/></g>
     <path d="M20 178 Q90 176 132 146 T206 92" stroke="#FFD166" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>
     <circle cx="42" cy="150" r="23" fill="#2E86DE"/>
     <path d="M28 138 q8 -9 17 -6 q4 7 -4 9 q-3 7 -9 5 q-6 -2 -4 -8 Z M46 150 q10 -4 14 2 q-1 9 -9 12 q-6 -5 -5 -14 Z M26 156 q7 -1 8 5 l-2 5 q-6 -4 -6 -10 Z" fill="#58B368"/>
     <path d="M42 127 A23 23 0 0 0 42 173 A32 32 0 0 1 42 127 Z" fill="#0B1030" opacity="0.35"/>
     <circle cx="96" cy="128" r="7" fill="#E8E6DA"/><circle cx="94" cy="126" r="1.6" fill="#BDB9A6"/><circle cx="99" cy="130" r="1.2" fill="#BDB9A6"/>
     <circle cx="138" cy="106" r="14" fill="#FFB703"/><circle cx="138" cy="106" r="19" fill="#FFB703" opacity="0.25"/><circle cx="134" cy="102" r="5" fill="#FFE08A"/>
     <path d="M178 76 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill="#FF8FA3"/>
     <g transform="translate(66 176)"><rect x="-3" y="-3" width="6" height="12" rx="3" fill="#EF476F"/><circle cy="-8" r="5" fill="#F2C9A1"/><path d="M-5 -9 q5 -8 10 0 Z" fill="#2B2D42"/><path d="M3 0 L11 -8" stroke="#F2C9A1" stroke-width="2.4" stroke-linecap="round"/><rect x="9" y="-14" width="13" height="5" rx="2" fill="#D8DEE9" transform="rotate(-34 9 -14)"/></g>
     <path d="M0 200 V186 Q60 178 130 188 T320 180 V200 Z" fill="#17123A"/>
     <g fill="#FFFFFF"><circle cx="16" cy="22" r="1.6"/><circle cx="58" cy="44" r="1.2"/><circle cx="92" cy="18" r="1.8"/><circle cx="130" cy="48" r="1.2"/><circle cx="160" cy="22" r="1.5"/><circle cx="20" cy="84" r="1.3"/><circle cx="72" cy="86" r="1.6"/><circle cx="184" cy="134" r="1.4"/><circle cx="230" cy="152" r="1.7"/><circle cx="284" cy="142" r="1.3"/><circle cx="306" cy="164" r="1.6"/><circle cx="160" cy="164" r="1.2"/></g>
     <g transform="translate(262 158) rotate(-20)"><ellipse rx="11" ry="4" fill="#A9C7FF" opacity="0.8"/><circle r="2.5" fill="#fff"/></g>
     <g transform="translate(112 72) rotate(30)"><ellipse rx="7" ry="2.6" fill="#F7B2D9" opacity="0.8"/><circle r="1.7" fill="#fff"/></g>`,
    "#120E33",
  ),
  relatedSlugs: ["how-telescopes-see-the-past", "how-small-is-an-atom", "why-pluto-is-a-dwarf-planet"],
  vocabulary: [
    {
      id: "light-year",
      term: { en: "light-year", vi: "năm ánh sáng" },
      explanation: {
        en: "The distance light travels in one year, about 9.5 trillion kilometers. It measures distance, not time.",
        vi: "Quãng đường ánh sáng đi được trong một năm, khoảng 9,5 nghìn tỉ kilômét. Đây là đơn vị đo độ dài, không phải đo thời gian.",
      },
    },
    {
      id: "galaxy",
      term: { en: "galaxy", vi: "thiên hà" },
      explanation: {
        en: "A huge group of stars, planets, gas and dust held together by gravity. Ours is the Milky Way.",
        vi: "Một tập hợp khổng lồ gồm sao, hành tinh, khí và bụi được lực hấp dẫn giữ lại với nhau. Thiên hà của chúng ta tên là Ngân Hà.",
      },
    },
    {
      id: "astronomical-unit",
      term: { en: "astronomical unit", vi: "đơn vị thiên văn" },
      explanation: {
        en: "The average distance from Earth to the Sun, about 150 million kilometers.",
        vi: "Khoảng cách trung bình từ Trái Đất đến Mặt Trời, khoảng 150 triệu kilômét.",
      },
    },
    {
      id: "observable-universe",
      term: { en: "observable universe", vi: "vũ trụ quan sát được" },
      explanation: {
        en: "The part of the universe whose light has had time to reach us. The whole universe may be much larger.",
        vi: "Phần vũ trụ mà ánh sáng từ đó đã kịp đi tới chỗ ta. Toàn bộ vũ trụ có thể còn lớn hơn nhiều.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A light-year is a very long time.",
      reality: "A light-year is a distance. It is how far light travels in one year, about 9.5 trillion kilometers.",
    },
    vi: {
      myth: "Năm ánh sáng là một khoảng thời gian rất dài.",
      reality: "Năm ánh sáng là một khoảng cách. Đó là quãng đường ánh sáng đi trong một năm, khoảng 9,5 nghìn tỉ kilômét.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how many Earths could you line up between Earth and the Moon?",
      choices: ["About 3", "About 30", "About 3,000"],
      correctIndex: 1,
      explanation: "The Moon is about 384,400 km away, which leaves room for 30 Earth-sized planets.",
    },
    vi: {
      question: "Đoán trước nhé: giữa Trái Đất và Mặt Trăng xếp vừa bao nhiêu Trái Đất?",
      choices: ["Khoảng 3", "Khoảng 30", "Khoảng 3.000"],
      correctIndex: 1,
      explanation: "Mặt Trăng cách ta khoảng 384.400 km, đủ chỗ cho 30 hành tinh to bằng Trái Đất.",
    },
  },
  coReadPrompts: {
    en: [
      "What is the farthest place you have ever traveled to? How long did it take?",
      "If you could send a message that takes four years to arrive, what would you say?",
      "Does thinking about a huge universe make you feel small, lucky, or something else?",
    ],
    vi: [
      "Nơi xa nhất con từng đến là đâu? Đi mất bao lâu?",
      "Nếu gửi một lời nhắn mà bốn năm sau mới tới nơi, con sẽ viết gì?",
      "Nghĩ đến vũ trụ rộng lớn, con thấy mình bé nhỏ, may mắn, hay thấy thế nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How big is space?",
        dek: "So big that even light, the fastest thing there is, needs years and years to cross it.",
        body: "Earth feels huge. But 30 Earths could fit between us and the Moon! The Sun is much farther away. Its light takes about 8 minutes to reach your face.\n\nNow think of the next nearest star. Its light needs more than 4 years to get here. Most of the way there is just empty space.\n\nAll the stars you see at night belong to our galaxy, the Milky Way. It has a vast number of stars. And beyond it are billions of other galaxies!",
        keyTakeaways: [
          "Space is mostly empty, with huge gaps between things.",
          "Light from the Sun takes about 8 minutes to reach us.",
          "Our galaxy, the Milky Way, is one of billions.",
        ],
        didYouKnow: "When you look at the Sun's light on the floor, you see light that left the Sun about 8 minutes ago.",
        quiz: {
          question: "What is between the Sun and the next star?",
          choices: ["Mostly empty space", "A wall of stars", "Lots of air"],
          correctIndex: 0,
          explanation: "Stars live very far apart. Almost everything between them is empty.",
        },
        previewQuestion: "Guess: how long does sunlight take to reach you?",
        tryAtHome: {
          title: "Walk to the Moon",
          materials: ["A ball for Earth", "A smaller ball about a quarter as wide, for the Moon"],
          steps: [
            "Put the big ball on the floor. This is Earth.",
            "Guess where the Moon should go. Put the small ball there.",
            "Now measure 30 ball-widths from Earth and move the Moon there. Were you surprised?",
          ],
        },
      },
      explorer: {
        title: "Measuring space with light",
        dek: "Kilometers run out of room fast, so astronomers use the speed of light as a ruler.",
        body: "Light travels about 300,000 kilometers every second. Nothing goes faster. That makes it a handy ruler for space.\n\nLight from the Moon reaches us in a little over a second. Sunlight takes about 8 minutes. Light from Proxima Centauri, the nearest star after the Sun, takes about 4.2 years. We say the star is 4.2 light-years away. One light-year is about 9.5 trillion kilometers.\n\nOur galaxy, the Milky Way, is more than 100,000 light-years wide. The nearest large galaxy, Andromeda, is 2.5 million light-years away. On a dark night you can see it without a telescope, as a faint smudge.\n\nThere is a strange twist. Light carries a picture of the moment it set out. We see Proxima Centauri as it was about four years ago, and Andromeda as it was 2.5 million years ago. The farther we look, the further back in time we see.",
        keyTakeaways: [
          "A light-year is the distance light covers in a year, about 9.5 trillion km.",
          "The nearest star after the Sun is about 4.2 light-years away.",
          "Looking far away means looking back in time.",
        ],
        didYouKnow: "NASA's Voyager 1 left Earth in 1977 and is the most distant object people have made. It may still need about 30,000 years to fly past the far edge of the icy cloud around our solar system.",
        quiz: {
          question: "Andromeda is 2.5 million light-years away. What do we see tonight?",
          choices: ["Andromeda as it will look one day far ahead", "Andromeda exactly as it is right now", "Andromeda as it was long, long ago"],
          correctIndex: 2,
          explanation: "Its light needed 2.5 million years to reach our eyes, so the picture is that old.",
        },
        previewQuestion: "Why do astronomers say that looking far means looking into the past?",
        tryAtHome: {
          title: "A solar neighborhood in your street",
          materials: ["Chalk or a small stone", "A tape measure or your own steps", "Paper and a pencil"],
          steps: [
            "Let 1 centimeter stand for the trip from Earth to the Sun, 150 million km.",
            "Make a tiny dot on the ground for the Sun. Mark Earth 1 centimeter away.",
            "On this scale the next star would be about 2.7 kilometers away. With a grown-up, find a place on a map that is that far from home.",
          ],
        },
      },
      adult: {
        title: "How big is space? A ladder of tens",
        dek: "Our sense of size fails somewhere past the horizon. Counting in powers of ten brings it back.",
        body: "Multiply your height by ten, then by ten again. Seven steps take you to the width of Earth, about 12,756 kilometers. Between the eighth and ninth you reach the Moon, 384,400 kilometers away. At about the eleventh is the Sun, 150 million kilometers away. This distance is called the astronomical unit.\n\nThen the ladder goes quiet. The next star, Proxima Centauri, sits at 4.24 light-years, about 270,000 times farther than the Sun. The space between is not perfectly empty. It holds the outer planets, thin gas, and probably the Oort Cloud, a vast shell of icy bodies that has never been seen directly. Yet almost all of it is nothing.\n\nA little over four more steps bring you to the Milky Way, more than 100,000 light-years across. At galaxy scale, the crowding changes. Stars are separated by tens of millions of times their own width, but large galaxies are often only tens of widths apart. Andromeda is 2.5 million light-years away, about 25 Milky Ways laid end to end. Galaxies gather into groups and clusters, and those form a web with great empty voids.\n\nThe last step is a limit on sight. The observable universe is the region whose light has had time to reach us since the universe began 13.8 billion years ago. It is about 93 billion light-years across. Space has stretched while the light was traveling, so the figure is far larger than 13.8 billion doubled. Nobody knows how much lies beyond.",
        keyTakeaways: [
          "Powers of ten let one short scale run from a person to the universe.",
          "The nearest star is about 270,000 times farther away than the Sun.",
          "The observable universe is about 93 billion light-years across, and the whole may be larger.",
        ],
        didYouKnow: "Even at about 720,000 kilometers per hour, the Sun takes roughly 230 million years to circle the Milky Way once.",
        quiz: {
          question: "Why is the observable universe wider than 27.6 billion light-years?",
          choices: ["Light used to travel much slower than now", "Space stretched as the light traveled", "Galaxies keep pushing light backward"],
          correctIndex: 1,
          explanation: "The places that sent the oldest light have been carried much farther away by the expansion of space.",
        },
        previewQuestion: "If the universe is 13.8 billion years old, how can we see 46 billion light-years in each direction?",
      },
      deep_dive: {
        title: "The distance ladder and the edge of what we can see",
        dek: "Nobody has ever run a tape measure to a galaxy. Each cosmic distance rests on a nearer one.",
        body: "No single method can measure every distance in space. Astronomers link several together, and the chain is called the cosmic distance ladder. Each rung is calibrated by the one below it.\n\nInside the solar system, radar timing gives planet distances very precisely, and these fix the astronomical unit. The next rung is parallax. As Earth moves around the Sun, a nearby star seems to shift slightly against the background. A star that shifts by one arcsecond for a baseline of one astronomical unit is one parsec away, or 3.26 light-years. Even Proxima Centauri lies farther than that, at 1.30 parsecs.\n\nFarther out, astronomers use standard candles. These are objects whose true brightness can be worked out some other way. Cepheid variable stars pulse with a period that depends on their true brightness. Compare that with how bright they look, and the inverse square law gives the distance. Type Ia supernovae do the same job across far greater distances. In 1998, distant supernovae turned out fainter than expected. So the expansion of the universe is speeding up. The unknown cause is named dark energy.\n\nAt the largest scale, the word \"distance\" needs care. Space expands while light crosses it. The light travel time from a very remote galaxy may be over 13 billion years, but the galaxy is now much farther than 13 billion light-years away. Cosmologists use comoving distance, which gives the separation as it is today. By that measure the edge of the observable universe is about 46.5 billion light-years away in every direction, or 93 billion across. In meters, that is about 8.8 × 10²⁶.\n\nThis edge is not a wall. Every observer has an observable universe centered on themselves. We cannot see the first 380,000 years directly with light, because matter was then an opaque glowing fog. The oldest light we can detect, the cosmic microwave background, dates from the moment that fog cleared. As for the whole universe, measurements show that space is very close to flat. That fits an infinite universe, and it also fits one that is finite but far larger than our view.",
        keyTakeaways: [
          "Radar, parallax, Cepheids and supernovae form a ladder in which each rung calibrates the next.",
          "Comoving distance puts the edge of the observable universe about 46.5 billion light-years away.",
          "The size of the whole universe is unknown, and it could be infinite.",
        ],
        didYouKnow: "The parsec gets its name from \"parallax\" and \"arcsecond\", the two ideas used to define it.",
        quiz: {
          question: "What makes a Cepheid star useful for measuring distance?",
          choices: ["Its pulse rate reveals its true brightness", "It never changes brightness", "It is always the same distance from Earth"],
          correctIndex: 0,
          explanation: "Its period gives its true brightness. Comparing that with how bright it looks gives the distance.",
        },
        previewQuestion: "How can you measure the distance to something nobody can ever visit?",
        openQuestions: [
          "Is the whole universe finite or infinite?",
          "What is dark energy, and will it always speed up the expansion?",
          "Why do different methods of measuring the expansion rate give slightly different answers?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vũ trụ rộng đến mức nào?",
        dek: "Rộng đến nỗi ánh sáng, thứ nhanh nhất trên đời, cũng phải đi rất nhiều năm.",
        body: "Trái Đất to thật đấy. Vậy mà giữa ta và Mặt Trăng còn xếp vừa 30 Trái Đất! Mặt Trời thì ở xa hơn nhiều. Ánh nắng phải đi khoảng 8 phút mới chạm tới má bạn.\n\nCòn ngôi sao gần nhất tiếp theo thì sao? Ánh sáng của nó phải đi hơn 4 năm mới đến đây. Trên quãng đường ấy, hầu hết chỉ là khoảng không trống rỗng.\n\nNhững ngôi sao bạn thấy ban đêm đều thuộc về thiên hà của chúng ta, tên là Ngân Hà. Ngân Hà có nhiều sao đến mức không ai đếm xuể. Và ngoài kia còn hàng tỉ thiên hà khác nữa!",
        keyTakeaways: [
          "Vũ trụ gần như trống rỗng, mọi thứ ở rất xa nhau.",
          "Ánh sáng Mặt Trời mất khoảng 8 phút để tới Trái Đất.",
          "Ngân Hà của chúng ta chỉ là một trong hàng tỉ thiên hà.",
        ],
        didYouKnow: "Vệt nắng trên sàn nhà bạn đã rời Mặt Trời từ khoảng 8 phút trước.",
        quiz: {
          question: "Giữa Mặt Trời và ngôi sao kế tiếp có gì?",
          choices: ["Hầu hết là khoảng không", "Một bức tường sao", "Rất nhiều không khí"],
          correctIndex: 0,
          explanation: "Các ngôi sao ở rất xa nhau. Khoảng giữa chúng gần như trống rỗng.",
        },
        previewQuestion: "Đoán xem: ánh nắng đi mất bao lâu mới tới chỗ bạn?",
        tryAtHome: {
          title: "Đi bộ lên Mặt Trăng",
          materials: ["Một quả bóng làm Trái Đất", "Một quả bóng nhỏ, rộng bằng khoảng một phần tư, làm Mặt Trăng"],
          steps: [
            "Đặt quả bóng to xuống sàn. Đây là Trái Đất.",
            "Đoán xem Mặt Trăng ở đâu rồi đặt quả bóng nhỏ vào đó.",
            "Giờ hãy đo 30 lần bề rộng quả bóng to và dời Mặt Trăng ra đó. Bạn có bất ngờ không?",
          ],
        },
      },
      explorer: {
        title: "Đo vũ trụ bằng ánh sáng",
        dek: "Tính bằng kilômét thì con số dài lê thê, nên các nhà thiên văn lấy ánh sáng làm thước đo.",
        body: "Mỗi giây ánh sáng đi được khoảng 300.000 kilômét. Không gì nhanh hơn thế. Vì vậy ánh sáng là cây thước rất tiện để đo vũ trụ.\n\nÁnh sáng từ Mặt Trăng tới ta trong hơn một giây. Ánh sáng Mặt Trời mất khoảng 8 phút. Còn từ Cận Tinh, ngôi sao gần nhất sau Mặt Trời, ánh sáng phải đi khoảng 4,2 năm. Ta nói ngôi sao ấy cách ta 4,2 năm ánh sáng. Một năm ánh sáng dài khoảng 9,5 nghìn tỉ kilômét.\n\nNgân Hà, thiên hà của chúng ta, rộng hơn 100.000 năm ánh sáng. Thiên hà lớn gần nhất là Tiên Nữ, cách ta 2,5 triệu năm ánh sáng. Vào đêm thật tối, bạn có thể thấy nó bằng mắt thường, mờ mờ như một vệt khói.\n\nChuyện lạ là thế này: ánh sáng mang theo hình ảnh của lúc nó lên đường. Ta đang thấy Cận Tinh của khoảng bốn năm trước, và thiên hà Tiên Nữ của 2,5 triệu năm trước. Nhìn càng xa, ta càng nhìn sâu vào quá khứ.",
        keyTakeaways: [
          "Năm ánh sáng là quãng đường ánh sáng đi trong một năm, khoảng 9,5 nghìn tỉ km.",
          "Ngôi sao gần nhất sau Mặt Trời cách ta khoảng 4,2 năm ánh sáng.",
          "Nhìn ra xa cũng là nhìn về quá khứ.",
        ],
        didYouKnow: "Tàu Voyager 1 của NASA rời Trái Đất năm 1977 và là vật thể nhân tạo ở xa ta nhất. Có thể nó còn cần khoảng 30.000 năm mới bay qua hết đám mây băng bao quanh hệ Mặt Trời.",
        quiz: {
          question: "Thiên hà Tiên Nữ cách ta 2,5 triệu năm ánh sáng. Đêm nay ta thấy gì?",
          choices: ["Thiên hà Tiên Nữ trong tương lai", "Thiên hà Tiên Nữ đúng lúc này", "Thiên hà Tiên Nữ của 2,5 triệu năm trước"],
          correctIndex: 2,
          explanation: "Ánh sáng của nó đi 2,5 triệu năm mới tới mắt ta, nên hình ảnh cũng cũ chừng ấy.",
        },
        previewQuestion: "Vì sao nói nhìn càng xa là nhìn càng sâu vào quá khứ?",
        tryAtHome: {
          title: "Hệ Mặt Trời thu nhỏ trong khu phố",
          materials: ["Một viên phấn hoặc hòn sỏi nhỏ", "Thước dây, hoặc đếm bước chân", "Giấy và bút chì"],
          steps: [
            "Quy ước 1 xentimét là quãng đường từ Trái Đất đến Mặt Trời, tức 150 triệu km.",
            "Chấm một chấm thật nhỏ trên mặt đất làm Mặt Trời, rồi đánh dấu Trái Đất cách đó 1 xentimét.",
            "Theo tỉ lệ này, ngôi sao kế tiếp ở xa khoảng 2,7 kilômét. Cùng người lớn mở bản đồ, tìm một nơi cách nhà chừng ấy.",
          ],
        },
      },
      adult: {
        title: "Vũ trụ rộng bao nhiêu? Chiếc thang nhân mười",
        dek: "Trực giác của ta về kích thước mất tác dụng khi vượt quá chân trời. Đếm theo lũy thừa của mười sẽ giúp lấy lại cảm giác ấy.",
        body: "Hãy nhân chiều cao của bạn với mười, rồi lại nhân mười. Sau bảy bước, bạn đến bề rộng của Trái Đất, khoảng 12.756 kilômét. Giữa bước thứ tám và thứ chín là Mặt Trăng, cách ta 384.400 kilômét. Đến khoảng bước thứ mười một là Mặt Trời, cách 150 triệu kilômét. Khoảng cách này được gọi là một đơn vị thiên văn.\n\nSau đó chiếc thang bỗng vắng lặng. Ngôi sao kế tiếp, Cận Tinh, cách ta 4,24 năm ánh sáng, xa gấp khoảng 270.000 lần Mặt Trời. Khoảng giữa không hẳn trống trơn. Ở đó có các hành tinh vòng ngoài, có khí loãng, và có lẽ cả đám mây Oort, một lớp vỏ khổng lồ gồm các vật thể băng mà chưa ai quan sát được trực tiếp. Dù vậy, gần như tất cả vẫn là khoảng không.\n\nThêm hơn bốn bước nữa là Ngân Hà, rộng hơn 100.000 năm ánh sáng. Ở cỡ thiên hà, mật độ đổi khác hẳn. Các ngôi sao cách nhau hàng chục triệu lần đường kính của chúng, còn các thiên hà lớn thường chỉ cách nhau vài chục lần bề rộng. Thiên hà Tiên Nữ cách ta 2,5 triệu năm ánh sáng, bằng khoảng 25 Ngân Hà nối đuôi nhau. Các thiên hà tụ thành nhóm và đám, rồi đan thành một mạng lưới xen giữa những khoảng trống mênh mông.\n\nBước cuối cùng là giới hạn của tầm nhìn. Vũ trụ quan sát được là vùng mà ánh sáng từ đó đã kịp tới chỗ ta kể từ khi vũ trụ ra đời, 13,8 tỉ năm trước. Vùng này rộng khoảng 93 tỉ năm ánh sáng. Không gian đã giãn ra trong lúc ánh sáng đang đi, nên con số ấy lớn hơn nhiều so với hai lần 13,8 tỉ. Bên ngoài còn bao nhiêu nữa thì chưa ai biết.",
        keyTakeaways: [
          "Nhờ lũy thừa của mười, một chiếc thang ngắn đi được từ con người đến cả vũ trụ.",
          "Ngôi sao gần nhất xa gấp khoảng 270.000 lần Mặt Trời.",
          "Vũ trụ quan sát được rộng khoảng 93 tỉ năm ánh sáng, còn toàn bộ vũ trụ có thể lớn hơn.",
        ],
        didYouKnow: "Dù lao đi khoảng 720.000 kilômét mỗi giờ, Mặt Trời vẫn cần chừng 230 triệu năm để đi hết một vòng quanh Ngân Hà.",
        quiz: {
          question: "Vì sao vũ trụ quan sát được rộng hơn 27,6 tỉ năm ánh sáng?",
          choices: ["Ngày xưa ánh sáng đi chậm hơn bây giờ", "Không gian giãn ra khi ánh sáng đang đi", "Các thiên hà cứ đẩy ánh sáng lùi lại"],
          correctIndex: 1,
          explanation: "Những nơi phát ra ánh sáng cổ nhất đã bị sự giãn nở của không gian đưa ra xa hơn rất nhiều.",
        },
        previewQuestion: "Vũ trụ mới 13,8 tỉ năm tuổi, sao ta nhìn được xa 46 tỉ năm ánh sáng về mỗi phía?",
      },
      deep_dive: {
        title: "Thang khoảng cách và rìa của những gì ta thấy được",
        dek: "Chưa ai kéo thước dây tới một thiên hà. Mỗi khoảng cách trong vũ trụ đều dựa trên một khoảng cách gần hơn.",
        body: "Không có phương pháp nào đo được mọi khoảng cách trong vũ trụ. Các nhà thiên văn nối nhiều phương pháp lại thành một chuỗi, gọi là thang khoảng cách vũ trụ. Mỗi bậc thang được chuẩn hóa nhờ bậc ngay dưới nó.\n\nTrong hệ Mặt Trời, người ta bắn sóng radar tới các hành tinh rồi đo thời gian sóng dội về. Kết quả rất chính xác và cho biết độ dài của đơn vị thiên văn. Bậc tiếp theo là thị sai. Khi Trái Đất đi quanh Mặt Trời, một ngôi sao gần dường như xê dịch đôi chút so với nền sao ở xa. Nếu với đường đáy một đơn vị thiên văn mà ngôi sao xê dịch một giây cung, nó cách ta một parsec, tức 3,26 năm ánh sáng. Ngay cả Cận Tinh cũng xa hơn thế, tới 1,30 parsec.\n\nXa hơn nữa, các nhà thiên văn dùng ngọn nến chuẩn. Đó là những thiên thể mà ta suy ra được độ sáng thật bằng một cách khác. Sao biến quang Cepheid sáng tối theo chu kỳ, và chu kỳ ấy phụ thuộc vào độ sáng thật của nó. So độ sáng thật với độ sáng nhìn thấy, rồi áp dụng định luật nghịch đảo bình phương, ta tính được khoảng cách. Siêu tân tinh loại Ia cũng làm việc đó ở những khoảng cách xa hơn nhiều. Năm 1998, các siêu tân tinh ở xa được phát hiện là mờ hơn dự đoán. Điều đó cho thấy vũ trụ đang giãn nở ngày càng nhanh. Nguyên nhân chưa rõ, được đặt tên là năng lượng tối.\n\nỞ quy mô lớn nhất, ta phải cẩn thận với chữ “khoảng cách”. Không gian giãn ra trong lúc ánh sáng băng qua. Ánh sáng từ một thiên hà rất xa có thể đã đi hơn 13 tỉ năm, nhưng hiện giờ thiên hà ấy cách ta xa hơn nhiều so với 13 tỉ năm ánh sáng. Các nhà vũ trụ học dùng khoảng cách đồng chuyển động, tức khoảng cách tính ở thời điểm hiện nay. Theo cách đo này, rìa của vũ trụ quan sát được cách ta khoảng 46,5 tỉ năm ánh sáng về mọi hướng, nghĩa là rộng 93 tỉ năm ánh sáng. Tính bằng mét, con số ấy vào khoảng 8,8 × 10²⁶.\n\nRìa này không phải là một bức tường. Mỗi người quan sát đều có một vũ trụ quan sát được lấy chính mình làm tâm. Ta không thể dùng ánh sáng để nhìn thẳng vào 380.000 năm đầu tiên, vì khi đó vật chất là một màn sương rực sáng và mờ đục. Ánh sáng cổ nhất ta thu được, gọi là bức xạ nền vi sóng vũ trụ, có từ lúc màn sương ấy tan. Còn về toàn bộ vũ trụ, các phép đo cho thấy không gian gần như phẳng. Điều đó phù hợp với một vũ trụ vô hạn, nhưng cũng phù hợp với một vũ trụ hữu hạn lớn hơn rất nhiều so với tầm nhìn của ta.",
        keyTakeaways: [
          "Radar, thị sai, sao Cepheid và siêu tân tinh nối thành một chiếc thang, bậc dưới chuẩn hóa cho bậc trên.",
          "Theo khoảng cách đồng chuyển động, rìa của vũ trụ quan sát được cách ta khoảng 46,5 tỉ năm ánh sáng.",
          "Chưa ai biết toàn bộ vũ trụ lớn bao nhiêu, và nó có thể vô hạn.",
        ],
        didYouKnow: "Tên gọi parsec ghép từ hai chữ tiếng Anh “parallax” (thị sai) và “arcsecond” (giây cung), đúng hai khái niệm dùng để định nghĩa nó.",
        quiz: {
          question: "Vì sao sao Cepheid giúp đo được khoảng cách?",
          choices: ["Chu kỳ sáng tối cho biết độ sáng thật của nó", "Độ sáng của nó không bao giờ đổi", "Nó luôn cách Trái Đất một khoảng như nhau"],
          correctIndex: 0,
          explanation: "Từ chu kỳ, ta biết độ sáng thật. So với độ sáng nhìn thấy, ta tính ra khoảng cách.",
        },
        previewQuestion: "Làm sao đo được khoảng cách tới một nơi không ai có thể đặt chân đến?",
        openQuestions: [
          "Toàn bộ vũ trụ là hữu hạn hay vô hạn?",
          "Năng lượng tối là gì, và nó có mãi làm vũ trụ giãn nở nhanh hơn không?",
          "Vì sao các cách đo tốc độ giãn nở lại cho kết quả hơi khác nhau?",
        ],
      },
    },
  },
});
