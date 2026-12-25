import { defineTopic, svg } from "../../define.ts";

export const whyPlutoIsADwarfPlanet = defineTopic({
  slug: "why-pluto-is-a-dwarf-planet",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#F4F1EA"><circle cx="20" cy="16" r="1.3"/><circle cx="66" cy="34" r="1"/><circle cx="118" cy="12" r="1.5"/><circle cx="168" cy="26" r="1"/><circle cx="226" cy="14" r="1.4"/><circle cx="302" cy="26" r="1.2"/><circle cx="14" cy="124" r="1.2"/><circle cx="106" cy="188" r="1.3"/><circle cx="308" cy="186" r="1.2"/></g>
     <circle cx="-6" cy="100" r="34" fill="#F48C06" opacity="0.25"/><circle cx="-6" cy="100" r="22" fill="#FFBA08"/>
     <path d="M42 -10 Q86 100 42 210 M66 -10 Q114 100 66 210" stroke="#4CC9F0" stroke-width="1.2" stroke-dasharray="4 5" fill="none" opacity="0.6"/>
     <circle cx="64" cy="98" r="8" fill="#4895EF"/><path d="M58 95 Q64 91 68 96 Q64 101 59 100 Z" fill="#52B788"/>
     <circle cx="89" cy="86" r="14" fill="#E9C46A"/><path d="M76 82 H102 M75.500 88 H102.500 M78 94 H100" stroke="#BC6C25" stroke-width="2.4" opacity="0.7"/><ellipse cx="94" cy="91" rx="4" ry="2.300" fill="#D62828"/>
     <path d="M126 -10 Q186 100 126 210 L320 210 L320 -10 Z" fill="#3C4A7A" opacity="0.28"/>
     <g fill="#A9BCD0"><path d="M150 28 l9 -4 l7 6 l-3 8 l-10 1 Z"/><path d="M178 58 l6 -3 l5 5 l-4 6 l-7 -2 Z"/><path d="M152 168 l8 -5 l8 5 l-2 8 l-11 1 Z"/><path d="M280 34 l8 -4 l8 6 l-4 9 l-11 -1 Z"/><path d="M296 78 l6 -3 l5 6 l-5 5 l-6 -2 Z"/><path d="M288 158 l10 -4 l8 7 l-6 9 l-11 -3 Z"/><path d="M196 182 l6 -4 l6 4 l-3 6 l-7 0 Z"/><path d="M250 18 l5 -3 l5 4 l-3 5 l-6 0 Z"/><path d="M146 112 l6 -3 l5 5 l-4 5 l-6 -1 Z"/></g>
     <g fill="#6C7FA6"><circle cx="196" cy="34" r="3.500"/><circle cx="270" cy="184" r="4"/><circle cx="306" cy="126" r="3"/><circle cx="172" cy="140" r="3"/><circle cx="160" cy="80" r="2.500"/><circle cx="236" cy="178" r="2.500"/></g>
     <circle cx="230" cy="104" r="46" fill="#D9B99B"/>
     <path d="M185 94 Q196 76 214 82 Q204 98 214 112 Q202 128 187 118 Q183 106 185 94 Z" fill="#7F5539" opacity="0.75"/>
     <path d="M252 63 Q268 72 274 90 Q262 84 250 74 Z" fill="#9C6644" opacity="0.6"/>
     <path d="M238 138 C206 120 210 92 226 92 Q235 92 238 101 Q242 91 252 93 C268 97 262 124 238 138 Z" fill="#FFF3E0"/>
     <path d="M230 58 A46 46 0 0 1 230 150 A60 60 0 0 0 230 58 Z" fill="#1D2B53" opacity="0.18"/>
     <circle cx="222" cy="107" r="2.600" fill="#2B2D42"/><circle cx="248" cy="107" r="2.600" fill="#2B2D42"/><path d="M229 114 Q235 121 242 114" stroke="#2B2D42" stroke-width="2" fill="none" stroke-linecap="round"/>
     <circle cx="288" cy="112" r="11" fill="#8D99AE"/><path d="M280 105 Q287 100 294 104" stroke="#9C4A3C" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="291" cy="116" r="2" fill="#6C757D"/>`,
    "#0B1033",
  ),
  relatedSlugs: ["what-is-gravity", "how-big-is-space", "why-jupiter-has-a-giant-storm"],
  vocabulary: [
    {
      id: "dwarf-planet",
      term: { en: "dwarf planet", vi: "hành tinh lùn" },
      explanation: {
        en: "A nearly round world that circles the Sun, is not a moon, and shares its path with other objects.",
        vi: "Thiên thể gần tròn quay quanh Mặt Trời, không phải vệ tinh, và còn đi chung đường với nhiều vật thể khác.",
      },
    },
    {
      id: "kuiper-belt",
      term: { en: "Kuiper Belt", vi: "vành đai Kuiper" },
      explanation: {
        en: "A wide ring of icy bodies beyond Neptune. Pluto lives there.",
        vi: "Vành đai rộng gồm nhiều thiên thể băng ở phía ngoài Sao Hải Vương. Sao Diêm Vương nằm ở đó.",
      },
    },
    {
      id: "orbit",
      term: { en: "orbit", vi: "quỹ đạo" },
      explanation: {
        en: "The path one object follows around another, such as a planet around the Sun.",
        vi: "Đường đi của một vật quanh một vật khác, chẳng hạn hành tinh quanh Mặt Trời.",
      },
    },
    {
      id: "iau",
      term: { en: "International Astronomical Union (IAU)", vi: "Hiệp hội Thiên văn Quốc tế (IAU)" },
      explanation: {
        en: "The world organization of astronomers. It agrees on names and definitions for things in space.",
        vi: "Tổ chức của các nhà thiên văn trên toàn thế giới. Tổ chức này thống nhất tên gọi và định nghĩa cho các thiên thể.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Pluto lost its place because it is too small.",
      reality: "Small size alone is not the rule. Pluto is round, as required. It is a dwarf planet because it has not cleared its path of similar objects.",
    },
    vi: {
      myth: "Sao Diêm Vương bị loại vì quá nhỏ.",
      reality: "Quy tắc không chỉ xét kích thước. Sao Diêm Vương vẫn tròn đúng yêu cầu. Nó là hành tinh lùn vì chưa dọn sạch những vật thể tương tự quanh đường đi.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which is wider, Pluto or our Moon?",
      choices: ["Pluto", "They are the same", "Our Moon"],
      correctIndex: 2,
      explanation: "Pluto is only about two-thirds as wide as the Moon.",
    },
    vi: {
      question: "Đoán trước: Sao Diêm Vương và Mặt Trăng, bên nào rộng hơn?",
      choices: ["Sao Diêm Vương", "Bằng nhau", "Mặt Trăng"],
      correctIndex: 2,
      explanation: "Bề ngang Sao Diêm Vương chỉ bằng khoảng hai phần ba Mặt Trăng.",
    },
  },
  coReadPrompts: {
    en: ["Is a tomato a fruit or a vegetable? Who gets to decide?", "If you wrote the rule for planets, would Pluto be one? Why?"],
    vi: ["Cà chua là quả hay là rau? Ai là người quyết định?", "Nếu con được đặt quy tắc cho hành tinh, Sao Diêm Vương có được chọn không? Vì sao?"],
  },
  content: {
    en: {
      kids: {
        title: "Why Pluto is a dwarf planet",
        dek: "Pluto is round and lovely, but it shares its path with a crowd.",
        body: "Pluto is a small, icy world very far from the Sun. For 76 years people called it the ninth planet. Then astronomers found more worlds like it. Were they all planets?\n\nIn 2006, astronomers made three rules. A planet goes around the Sun. It is round. And it has cleared its path, like a broom sweeping a road. Pluto passes the first two. But thousands of icy worlds live near its path. So we call Pluto a dwarf planet. It is still the same amazing place!",
        keyTakeaways: ["Pluto goes around the Sun and is round.", "It shares its path with many icy worlds.", "That makes it a dwarf planet."],
        didYouKnow: "An 11-year-old girl named Venetia Burney suggested the name Pluto over breakfast in 1930.",
        quiz: {
          question: "Which planet rule does Pluto break?",
          choices: ["It must be round", "It must clear its path", "It must go around the Sun"],
          correctIndex: 1,
          explanation: "Pluto shares its path with lots of other icy worlds.",
        },
        previewQuestion: "What must a world do to be called a planet?",
        tryAtHome: {
          title: "Sweep a path",
          materials: ["A big ball", "A small ball", "Paper crumbs or dry beans", "A smooth floor"],
          steps: [
            "Scatter the crumbs in a wide ring on the floor.",
            "Roll the big ball around the ring a few times. Does it push the crumbs away?",
            "Now roll the small ball. How many crumbs are left? Real planets use gravity, not pushing, but the big ones clear more too. Pick up every crumb when you finish.",
          ],
        },
      },
      explorer: {
        title: "The case of the ninth planet",
        dek: "New discoveries forced astronomers to decide what the word planet really means.",
        body: "Pluto was discovered in 1930 and joined the list as planet number nine. It was always an odd one. It is smaller than our Moon, and its long oval path sometimes brings it closer to the Sun than Neptune.\n\nLater, telescopes found many icy bodies in the same far region, called the Kuiper Belt. In 2005 astronomers announced Eris, which is about as big as Pluto. Either Eris was a planet too, or the word needed a clear meaning.\n\nIn 2006 the International Astronomical Union voted. A planet must orbit the Sun, be nearly round, and have cleared other objects of similar size from around its orbit. Pluto fails only the last test. It became a dwarf planet, together with Eris and Ceres. Haumea and Makemake joined soon after.\n\nIn 2015 the New Horizons spacecraft flew past and found mountains of water ice and a huge bright plain shaped like a heart.",
        keyTakeaways: ["Finding Eris pushed astronomers to define the word planet.", "A planet must orbit the Sun, be nearly round and clear its orbit.", "Five dwarf planets are officially recognized so far."],
        didYouKnow: "Ceres went through this too. It was called a planet after its discovery in 1801, then an asteroid, and now it is a dwarf planet.",
        quiz: {
          question: "Which discovery helped start the 2006 decision?",
          choices: ["Eris, about as big as Pluto", "A new little moon around Mars", "A set of bright rings around Pluto"],
          correctIndex: 0,
          explanation: "If Pluto was a planet, Eris had to be one too. Astronomers needed a clear rule.",
        },
        previewQuestion: "What would you do if a tenth, eleventh and twelfth planet turned up?",
        tryAtHome: {
          title: "Pluto on a toilet-paper map",
          materials: ["A roll of toilet paper", "A pen", "A long hallway or yard"],
          steps: [
            "Draw the Sun at the start. One sheet stands for the distance from the Sun to Earth.",
            "Unroll it and mark Earth after 1 sheet, Jupiter after 5, Saturn after 9 and a half, Uranus after 19 and Neptune after 30.",
            "Mark Pluto after 39 sheets. That is its average distance.",
            "Pluto's path runs from 30 to 49 sheets. Color that stretch, then find where it touches Neptune's distance. Roll the paper up to use later.",
          ],
        },
      },
      adult: {
        title: "How Pluto got a new label",
        dek: "The 2006 vote was less about one small world than about how to sort a solar system that kept getting more crowded.",
        body: "Pluto was found in 1930 and taught as the ninth planet for three quarters of a century. It never fitted well. It is 2,377 kilometers across, about two-thirds the width of the Moon. Its 248-year orbit is tilted and so stretched that from 1979 to 1999 Pluto was closer to the Sun than Neptune.\n\nThen the Kuiper Belt came into view, a region beyond Neptune with thousands of icy bodies. Pluto began to look less like a lonely planet and more like a large member of a crowd. Eris, announced in 2005 and nearly the same size, brought the question to a head.\n\nThe International Astronomical Union answered in 2006 with three conditions. A planet orbits the Sun, has enough mass for gravity to pull it into a nearly round shape, and has cleared the neighborhood around its orbit. A body that meets the first two but not the third, and is not a moon, is a dwarf planet.\n\nThere was a precedent. Ceres was listed as a planet after 1801, until so many neighbors turned up that astronomers gave them their own class, the asteroids. Not every scientist accepts the 2006 wording. Some would call any world that is round a planet, wherever it orbits. The vote changed a category, not the object. New Horizons showed in 2015 that Pluto has nitrogen-ice plains, water-ice mountains and a thin atmosphere.",
        keyTakeaways: ["Pluto fails only the condition about clearing its orbit.", "Ceres was reclassified in a similar way in the 19th century.", "Some planetary scientists still reject the 2006 definition."],
        didYouKnow: "Pluto's largest moon, Charon, is about half as wide as Pluto. The pair is often called a double planet.",
        quiz: {
          question: "Which statement matches the IAU definition?",
          choices: ["Any object that is round counts as a planet", "A dwarf planet must be made mostly of ice", "A dwarf planet hasn't cleared its orbit"],
          correctIndex: 2,
          explanation: "It is also nearly round. Shape and orbit matter, but what the object is made of does not appear in the definition.",
        },
        previewQuestion: "Which earlier \"planet\" was moved to a new category long before Pluto?",
      },
      deep_dive: {
        title: "Clearing the neighborhood: can the third rule be measured?",
        dek: "The IAU wording gives no numbers, but several calculations find a wide gap between the eight planets and everything else.",
        body: "IAU Resolution B5 of 2006 names three conditions for a planet in the Solar System. It orbits the Sun, it has assumed a hydrostatic equilibrium (nearly round) shape, and it \"has cleared the neighborhood around its orbit\". The third is the one that excludes Pluto, and the text does not say how clear is clear. Critics seized on this. Alan Stern, who led the New Horizons mission, pointed out that Earth shares its region with thousands of near-Earth asteroids, and Jupiter with about 100,000 Trojans.\n\nThe usual reply is that clearing means gravitational dominance, not an empty lane, and dominance can be calculated. Stern himself, with Harold Levison, had proposed in 2000 a parameter that estimates whether a body can scatter smaller ones out of its zone over the age of the universe. Steven Soter compared a body's mass with the mass of everything else sharing its zone. Jean-Luc Margot later used only the mass of the body, the size of its orbit and the mass of its star. In his measure, a value above 1 means the body can clear its zone. Earth scores about 800 and Mars, the lowest of the eight, about 54. Ceres scores 0.04, Pluto 0.028 and Eris 0.020. No object falls in the wide gap between.\n\nThese measures have an odd consequence. The mass needed grows with distance from the star, so the same body could count as a planet close in and a dwarf planet farther out. To those who study orbits, that is sensible, since the definition describes a role. To many geologists it is a flaw, since a world's own properties would not have changed.\n\nPluto's relation to Neptune is a neat test. Their distances from the Sun overlap, yet they never collide, because Pluto completes two orbits for every three of Neptune. Neptune's gravity maintains that rhythm. So Pluto does not contradict Neptune's dominance. It is evidence for it.\n\nRoundness is fuzzy too. It is hard to measure for remote bodies, so the count of dwarf planets, officially five, could grow past a hundred.",
        keyTakeaways: ["The IAU text sets no numerical threshold for clearing an orbit.", "Margot's measure puts every planet above 50 and every dwarf planet below 0.1.", "Pluto and Neptune are locked in a 2:3 rhythm that keeps them apart."],
        didYouKnow: "By Margot's measure, a body with Earth's mass would stop counting as a planet if it orbited the Sun beyond about 380 times Earth's distance.",
        quiz: {
          question: "Why do Pluto and Neptune never collide, although their distances from the Sun overlap?",
          choices: ["Their orbits keep a steady rhythm", "Neptune has already cleared Pluto away", "Pluto has no gravity to pull with"],
          correctIndex: 0,
          explanation: "Pluto makes two orbits for every three of Neptune. This 2:3 resonance keeps them well apart whenever Pluto crosses Neptune's distance.",
        },
        previewQuestion: "Can \"clearing the neighborhood\" be turned into a number?",
        openQuestions: ["How many round worlds are waiting beyond Neptune?", "Should a planet be defined by what it is or by what it does in its orbit?", "Is there an ocean of liquid water deep inside Pluto today?"],
      },
    },
    vi: {
      kids: {
        title: "Vì sao Sao Diêm Vương là hành tinh lùn",
        dek: "Sao Diêm Vương tròn xinh, nhưng nó đi chung đường với cả một đám đông.",
        body: "Sao Diêm Vương là một thế giới băng giá nhỏ bé ở rất xa Mặt Trời. Suốt 76 năm, mọi người gọi nó là hành tinh thứ chín. Rồi các nhà thiên văn tìm thấy thêm nhiều thiên thể giống nó. Chẳng lẽ tất cả đều là hành tinh?\n\nNăm 2006, các nhà thiên văn đặt ra ba quy tắc. Hành tinh phải quay quanh Mặt Trời. Hành tinh phải tròn. Và hành tinh phải dọn sạch đường đi, như cây chổi quét đường vậy. Sao Diêm Vương đạt hai quy tắc đầu. Nhưng gần đường đi của nó có hàng nghìn thiên thể băng. Vì thế ta gọi nó là hành tinh lùn. Nó vẫn là thế giới tuyệt vời như xưa!",
        keyTakeaways: ["Sao Diêm Vương tròn và quay quanh Mặt Trời.", "Nó đi chung đường với nhiều thiên thể băng.", "Vì thế nó là hành tinh lùn."],
        didYouKnow: "Năm 1930, cô bé 11 tuổi Venetia Burney đã nghĩ ra cái tên Pluto trong bữa sáng. Pluto là tên quốc tế của Sao Diêm Vương.",
        quiz: {
          question: "Sao Diêm Vương không đạt quy tắc nào?",
          choices: ["Phải tròn", "Phải dọn sạch đường đi", "Phải quay quanh Mặt Trời"],
          correctIndex: 1,
          explanation: "Sao Diêm Vương đi chung đường với rất nhiều thiên thể băng khác.",
        },
        previewQuestion: "Một thiên thể phải thế nào mới được gọi là hành tinh?",
        tryAtHome: {
          title: "Quét sạch đường đi",
          materials: ["Một quả bóng to", "Một quả bóng nhỏ", "Giấy vụn hoặc hạt đậu khô", "Sàn nhà nhẵn"],
          steps: [
            "Rải giấy vụn thành một vòng tròn rộng trên sàn.",
            "Lăn quả bóng to theo vòng tròn vài lượt. Nó có đẩy giấy vụn ra không?",
            "Giờ lăn quả bóng nhỏ. Còn lại bao nhiêu mẩu giấy? Hành tinh thật dọn đường bằng lực hấp dẫn chứ không đẩy, nhưng hành tinh lớn cũng dọn sạch hơn. Chơi xong nhớ nhặt hết nhé.",
          ],
        },
      },
      explorer: {
        title: "Vụ án hành tinh thứ chín",
        dek: "Những khám phá mới buộc các nhà thiên văn phải quyết định “hành tinh” thật sự nghĩa là gì.",
        body: "Sao Diêm Vương được phát hiện năm 1930 và được xếp làm hành tinh thứ chín. Nó luôn hơi khác thường. Nó nhỏ hơn cả Mặt Trăng, và đường đi hình bầu dục dài có lúc đưa nó tới gần Mặt Trời hơn Sao Hải Vương.\n\nVề sau, kính thiên văn tìm thấy nhiều thiên thể băng ở cùng vùng xa xôi ấy, gọi là vành đai Kuiper. Năm 2005, các nhà thiên văn công bố Eris, thiên thể to gần bằng Sao Diêm Vương. Hoặc Eris cũng là hành tinh, hoặc từ “hành tinh” cần một định nghĩa rõ ràng.\n\nNăm 2006, Hiệp hội Thiên văn Quốc tế bỏ phiếu. Hành tinh phải quay quanh Mặt Trời, có dạng gần tròn, và đã dọn sạch các vật thể lớn tương tự quanh quỹ đạo của mình. Sao Diêm Vương chỉ trượt điều cuối cùng. Nó trở thành hành tinh lùn, cùng với Eris và Ceres. Không lâu sau có thêm Haumea và Makemake.\n\nNăm 2015, tàu New Horizons bay ngang qua và nhìn thấy những ngọn núi bằng băng cùng một đồng bằng sáng rộng lớn có hình trái tim.",
        keyTakeaways: ["Việc tìm ra Eris thúc đẩy giới thiên văn định nghĩa từ “hành tinh”.", "Hành tinh phải quay quanh Mặt Trời, gần tròn và dọn sạch quỹ đạo.", "Đến nay có năm hành tinh lùn được công nhận chính thức."],
        didYouKnow: "Ceres cũng từng trải qua chuyện này. Sau khi được phát hiện năm 1801, nó được gọi là hành tinh, rồi thành tiểu hành tinh, và nay là hành tinh lùn.",
        quiz: {
          question: "Phát hiện nào góp phần dẫn tới quyết định năm 2006?",
          choices: ["Eris, to gần bằng Sao Diêm Vương", "Một vệ tinh mới tí hon của Sao Hỏa", "Vành đai sáng quanh Sao Diêm Vương"],
          correctIndex: 0,
          explanation: "Nếu Sao Diêm Vương là hành tinh thì Eris cũng phải là hành tinh. Giới thiên văn cần một quy tắc rõ ràng.",
        },
        previewQuestion: "Nếu cứ tìm ra hành tinh thứ mười, mười một, mười hai thì bạn sẽ làm gì?",
        tryAtHome: {
          title: "Bản đồ hệ Mặt Trời bằng giấy vệ sinh",
          materials: ["Một cuộn giấy vệ sinh", "Một cây bút", "Hành lang dài hoặc sân"],
          steps: [
            "Vẽ Mặt Trời ở đầu cuộn giấy. Mỗi ô giấy là khoảng cách từ Mặt Trời tới Trái Đất.",
            "Trải giấy ra. Đánh dấu Trái Đất ở ô 1, Sao Mộc ở ô 5, Sao Thổ ở ô 9 rưỡi, Sao Thiên Vương ở ô 19 và Sao Hải Vương ở ô 30.",
            "Đánh dấu Sao Diêm Vương ở ô 39. Đó là khoảng cách trung bình của nó.",
            "Thật ra đường đi của Sao Diêm Vương kéo từ ô 30 tới ô 49. Tô màu đoạn đó và tìm chỗ nó chạm tới khoảng cách của Sao Hải Vương. Xong thì cuộn giấy lại để dùng tiếp.",
          ],
        },
      },
      adult: {
        title: "Sao Diêm Vương được xếp loại lại như thế nào",
        dek: "Cuộc bỏ phiếu năm 2006 không chỉ bàn về một thiên thể nhỏ, mà bàn cách phân loại một hệ Mặt Trời ngày càng đông đúc.",
        body: "Sao Diêm Vương được tìm thấy năm 1930 và có mặt trong sách giáo khoa như hành tinh thứ chín suốt ba phần tư thế kỷ. Nó chưa bao giờ thật sự hợp với nhóm này. Đường kính của nó là 2.377 km, khoảng hai phần ba Mặt Trăng. Quỹ đạo 248 năm của nó nghiêng và dẹt đến mức từ năm 1979 đến 1999, nó ở gần Mặt Trời hơn cả Sao Hải Vương.\n\nRồi vành đai Kuiper dần lộ diện, một vùng ngoài Sao Hải Vương với hàng nghìn thiên thể băng. Sao Diêm Vương trông không còn giống một hành tinh đơn độc, mà giống một thành viên lớn trong đám đông. Eris, được công bố năm 2005 và có kích thước gần tương đương, khiến câu hỏi không thể trì hoãn nữa.\n\nNăm 2006, Hiệp hội Thiên văn Quốc tế trả lời bằng ba điều kiện. Hành tinh phải quay quanh Mặt Trời, có đủ khối lượng để lực hấp dẫn kéo nó thành dạng gần tròn, và đã dọn sạch vùng lân cận quỹ đạo. Thiên thể đạt hai điều đầu, không đạt điều thứ ba và không phải vệ tinh thì là hành tinh lùn.\n\nChuyện này từng có tiền lệ. Ceres được xếp là hành tinh sau năm 1801, cho tới khi người ta tìm ra quá nhiều hàng xóm của nó và lập riêng một nhóm gọi là tiểu hành tinh. Không phải nhà khoa học nào cũng đồng ý với định nghĩa năm 2006. Một số người muốn gọi mọi thiên thể tròn là hành tinh, dù nó quay ở đâu. Cuộc bỏ phiếu chỉ đổi cách phân loại chứ không đổi thiên thể. Năm 2015, tàu New Horizons cho thấy Sao Diêm Vương có đồng bằng băng nitrogen, núi băng nước và một bầu khí quyển mỏng.",
        keyTakeaways: ["Sao Diêm Vương chỉ không đạt điều kiện dọn sạch quỹ đạo.", "Ceres từng bị xếp lại theo cách tương tự vào thế kỷ 19.", "Một số nhà khoa học hành tinh đến nay vẫn không chấp nhận định nghĩa năm 2006."],
        didYouKnow: "Charon, vệ tinh lớn nhất của Sao Diêm Vương, rộng khoảng một nửa Sao Diêm Vương. Cặp đôi này thường được gọi là hành tinh đôi.",
        quiz: {
          question: "Câu nào đúng với định nghĩa của IAU?",
          choices: ["Bất cứ vật nào tròn cũng là hành tinh", "Hành tinh lùn phải làm chủ yếu bằng băng", "Hành tinh lùn chưa dọn sạch quỹ đạo"],
          correctIndex: 2,
          explanation: "Nó cũng phải gần tròn. Định nghĩa xét hình dạng và quỹ đạo, không nhắc tới việc thiên thể được cấu tạo từ gì.",
        },
        previewQuestion: "“Hành tinh” nào đã bị chuyển sang nhóm khác từ rất lâu trước Sao Diêm Vương?",
      },
      deep_dive: {
        title: "“Dọn sạch vùng lân cận”: quy tắc thứ ba có đo được không?",
        dek: "Văn bản của IAU không đưa ra con số nào, nhưng nhiều cách tính đều cho thấy khoảng cách rất xa giữa tám hành tinh và phần còn lại.",
        body: "Nghị quyết B5 năm 2006 của IAU nêu ba điều kiện để một thiên thể trong hệ Mặt Trời là hành tinh. Nó quay quanh Mặt Trời, có hình dạng cân bằng thủy tĩnh (gần tròn), và “đã dọn sạch vùng lân cận quỹ đạo của mình”. Điều thứ ba chính là điều loại Sao Diêm Vương, và văn bản không nói sạch đến mức nào thì gọi là sạch. Giới phê bình xoáy vào điểm này. Alan Stern, người dẫn dắt sứ mệnh New Horizons, chỉ ra rằng Trái Đất cũng chung vùng với hàng nghìn tiểu hành tinh gần Trái Đất, còn Sao Mộc thì có khoảng 100.000 tiểu hành tinh Troy.\n\nCâu trả lời thường gặp là “dọn sạch” có nghĩa là chi phối bằng lực hấp dẫn, không phải là một con đường trống trơn, và sự chi phối ấy tính được. Chính Stern cùng Harold Levison đã đề xuất năm 2000 một tham số ước lượng xem một thiên thể có hất được các vật nhỏ ra khỏi vùng của nó trong khoảng thời gian bằng tuổi vũ trụ hay không. Steven Soter thì so khối lượng thiên thể với tổng khối lượng mọi vật khác trong cùng vùng. Về sau, Jean-Luc Margot chỉ dùng khối lượng thiên thể, kích thước quỹ đạo và khối lượng ngôi sao. Theo thước đo của ông, giá trị lớn hơn 1 nghĩa là thiên thể dọn được vùng của mình. Trái Đất đạt khoảng 800, còn Sao Hỏa, thấp nhất trong tám hành tinh, đạt khoảng 54. Ceres chỉ được 0,04, Sao Diêm Vương 0,028 và Eris 0,020. Không thiên thể nào nằm trong khoảng trống mênh mông ở giữa.\n\nCác thước đo này dẫn tới một hệ quả lạ. Càng xa ngôi sao thì khối lượng cần có càng lớn, nên cùng một thiên thể có thể là hành tinh khi ở gần và là hành tinh lùn khi ở xa. Với người nghiên cứu quỹ đạo, điều đó hợp lý, vì định nghĩa mô tả một vai trò. Với nhiều nhà địa chất, đó là khiếm khuyết, vì bản thân thiên thể có thay đổi gì đâu.\n\nQuan hệ giữa Sao Diêm Vương và Sao Hải Vương là một phép thử thú vị. Khoảng cách tới Mặt Trời của chúng có lúc trùng nhau, nhưng chúng không bao giờ va chạm, vì Sao Diêm Vương đi được hai vòng thì Sao Hải Vương đi đúng ba vòng. Lực hấp dẫn của Sao Hải Vương duy trì nhịp điệu đó. Vì vậy Sao Diêm Vương không hề phủ nhận vai trò chi phối của Sao Hải Vương mà còn là bằng chứng cho vai trò ấy.\n\nĐộ tròn cũng là tiêu chí mơ hồ. Rất khó đo hình dạng của những thiên thể quá xa, nên số hành tinh lùn, chính thức là năm, có thể sẽ vượt quá một trăm.",
        keyTakeaways: ["Văn bản của IAU không đặt ngưỡng bằng số cho việc dọn sạch quỹ đạo.", "Theo thước đo của Margot, mọi hành tinh đều trên 50, mọi hành tinh lùn đều dưới 0,1.", "Sao Diêm Vương và Sao Hải Vương bị khóa trong nhịp 2:3 nên luôn cách xa nhau."],
        didYouKnow: "Theo thước đo của Margot, một thiên thể nặng bằng Trái Đất sẽ không còn được tính là hành tinh nếu nó quay quanh Mặt Trời ở khoảng cách xa hơn chừng 380 lần khoảng cách của Trái Đất.",
        quiz: {
          question: "Vì sao Sao Diêm Vương và Sao Hải Vương không bao giờ va chạm dù khoảng cách tới Mặt Trời có lúc trùng nhau?",
          choices: ["Hai quỹ đạo giữ một nhịp đều đặn", "Sao Hải Vương đã hất Sao Diêm Vương đi", "Sao Diêm Vương không có lực hấp dẫn"],
          correctIndex: 0,
          explanation: "Cứ Sao Diêm Vương đi hai vòng thì Sao Hải Vương đi ba vòng. Cộng hưởng 2:3 này giữ chúng cách xa nhau mỗi khi Sao Diêm Vương đi qua khoảng cách của Sao Hải Vương.",
        },
        previewQuestion: "Có thể biến “dọn sạch vùng lân cận” thành một con số không?",
        openQuestions: ["Còn bao nhiêu thiên thể tròn đang chờ được tìm thấy ngoài Sao Hải Vương?", "Nên định nghĩa hành tinh theo bản chất của nó hay theo vai trò của nó trên quỹ đạo?", "Ngày nay sâu bên trong Sao Diêm Vương có đại dương nước lỏng không?"],
      },
    },
  },
});
