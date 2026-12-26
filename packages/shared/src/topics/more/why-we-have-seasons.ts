import { defineTopic, svg } from "../../define.ts";

export const whyWeHaveSeasons = defineTopic({
  slug: "why-we-have-seasons",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#FFFFFF"><circle cx="24" cy="20" r="1.4"/><circle cx="90" cy="14" r="1.2"/><circle cx="142" cy="30" r="1.5"/><circle cx="214" cy="16" r="1.2"/><circle cx="296" cy="24" r="1.6"/><circle cx="18" cy="178" r="1.4"/><circle cx="104" cy="186" r="1.2"/><circle cx="228" cy="184" r="1.5"/><circle cx="306" cy="172" r="1.2"/><circle cx="120" cy="66" r="1.1"/><circle cx="206" cy="140" r="1.1"/></g>
     <ellipse cx="160" cy="100" rx="116" ry="62" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="3 7" opacity="0.6"/>
     <path d="M212 40 l-9 4 l6 8" stroke="#FFFFFF" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <circle cx="160" cy="100" r="42" fill="#FFB703" opacity="0.16"/><circle cx="160" cy="100" r="33" fill="#FFB703" opacity="0.28"/>
     <circle cx="160" cy="100" r="24" fill="#FFC93C"/><circle cx="153" cy="93" r="9" fill="#FFE99A"/>
     <path d="M196 100 h26 M124 100 h-26 M160 64 v-10 M160 136 v10" stroke="#FFD166" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"/>
     <g transform="translate(44 100)">
       <g transform="rotate(23.5)"><path d="M0 -31 V31" stroke="#EF476F" stroke-width="3" stroke-linecap="round"/><circle r="22" fill="#2E86DE"/><path d="M-13 -13 q9 -8 19 -4 q5 7 -4 10 q-4 7 -9 6 q-8 -3 -6 -12 Z M4 4 q8 -3 11 3 q-2 8 -8 10 q-6 -5 -3 -13 Z" fill="#7BC950"/><path d="M-22 0 H22" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="3 3"/></g>
       <path d="M0 -22 A22 22 0 0 0 0 22 Z" fill="#080B20" opacity="0.5"/>
     </g>
     <g transform="translate(276 100)">
       <g transform="rotate(23.5)"><path d="M0 -31 V31" stroke="#EF476F" stroke-width="3" stroke-linecap="round"/><circle r="22" fill="#2E86DE"/><path d="M-13 -13 q9 -8 19 -4 q5 7 -4 10 q-4 7 -9 6 q-8 -3 -6 -12 Z" fill="#F1F5FF"/><path d="M4 4 q8 -3 11 3 q-2 8 -8 10 q-6 -5 -3 -13 Z" fill="#7BC950"/><path d="M-22 0 H22" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="3 3"/></g>
       <path d="M0 -22 A22 22 0 0 1 0 22 Z" fill="#080B20" opacity="0.5"/>
     </g>
     <g transform="translate(160 162)"><g transform="rotate(23.5)"><path d="M0 -20 V20" stroke="#EF476F" stroke-width="2.4" stroke-linecap="round"/><circle r="14" fill="#2E86DE"/><path d="M-8 -8 q6 -5 12 -3 q3 5 -3 7 q-3 4 -6 3 q-4 -2 -3 -7 Z" fill="#F4A261"/></g></g>
     <g transform="translate(160 38)"><g transform="rotate(23.5)"><path d="M0 -20 V20" stroke="#EF476F" stroke-width="2.4" stroke-linecap="round"/><circle r="14" fill="#2E86DE"/><path d="M-8 -8 q6 -5 12 -3 q3 5 -3 7 q-3 4 -6 3 q-4 -2 -3 -7 Z" fill="#F7A8C4"/></g></g>
     <g transform="translate(26 42)"><circle r="8" fill="#FFD166"/><path d="M0 -13 V-11 M0 11 V13 M-13 0 H-11 M11 0 H13 M-9 -9 l1.500 1.500 M7.500 7.500 l1.500 1.500 M9 -9 l-1.500 1.500 M-7.500 7.500 l-1.500 1.500" stroke="#FFD166" stroke-width="2.2" stroke-linecap="round"/></g>
     <g transform="translate(294 46)" stroke="#D7EBFF" stroke-width="2" stroke-linecap="round"><path d="M0 -11 V11 M-9.500 -5.500 L9.500 5.500 M-9.500 5.500 L9.500 -5.500 M-3 -9 L0 -6 L3 -9 M-3 9 L0 6 L3 9"/></g>
     <g transform="translate(202 172) rotate(20)"><path d="M0 -10 Q10 -4 3 7 L0 12 L-3 7 Q-10 -4 0 -10 Z" fill="#E76F51"/><path d="M0 -6 V11" stroke="#8A3B24" stroke-width="1.3"/></g>
     <g transform="translate(118 26)" fill="#F7A8C4"><circle cy="-5" r="4"/><circle cx="4.800" cy="-1.500" r="4"/><circle cx="3" cy="4" r="4"/><circle cx="-3" cy="4" r="4"/><circle cx="-4.800" cy="-1.500" r="4"/><circle r="2.600" fill="#FFD166"/></g>`,
    "#1D1B4B",
  ),
  relatedSlugs: ["tet-lunar-calendar", "why-leaves-change-color", "what-is-a-solar-eclipse"],
  vocabulary: [
    {
      id: "axis",
      term: { en: "axis", vi: "trục Trái Đất" },
      explanation: {
        en: "The imaginary line through the North and South Poles that Earth spins around.",
        vi: "Đường thẳng tưởng tượng đi qua Cực Bắc và Cực Nam mà Trái Đất quay quanh.",
      },
    },
    {
      id: "hemisphere",
      term: { en: "hemisphere", vi: "bán cầu" },
      explanation: {
        en: "Half of Earth. The equator divides the Northern and Southern Hemispheres.",
        vi: "Một nửa Trái Đất. Đường xích đạo chia Trái Đất thành bán cầu Bắc và bán cầu Nam.",
      },
    },
    {
      id: "solstice",
      term: { en: "solstice", vi: "ngày chí (hạ chí, đông chí)" },
      explanation: {
        en: "The time in June or December when one pole leans most toward the Sun. It gives the longest or shortest day.",
        vi: "Thời điểm trong tháng 6 hoặc tháng 12 khi một cực ngả về Mặt Trời nhiều nhất. Khi đó có ngày dài nhất hoặc ngắn nhất trong năm.",
      },
    },
    {
      id: "equinox",
      term: { en: "equinox", vi: "ngày phân (xuân phân, thu phân)" },
      explanation: {
        en: "The time in March or September when neither pole leans toward the Sun. Day and night are nearly equal.",
        vi: "Thời điểm trong tháng 3 hoặc tháng 9 khi không cực nào ngả về Mặt Trời. Ngày và đêm dài gần bằng nhau.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "It is hot in summer because Earth is closer to the Sun.",
      reality: "Earth is closest to the Sun in early January, in the middle of the northern winter. The tilt of Earth's axis makes the seasons.",
    },
    vi: {
      myth: "Mùa hè nóng vì Trái Đất ở gần Mặt Trời hơn.",
      reality: "Trái Đất gần Mặt Trời nhất vào đầu tháng 1, đúng giữa mùa đông ở bán cầu Bắc. Chính độ nghiêng của trục Trái Đất tạo ra các mùa.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: when it is summer in Việt Nam, what season is it in Australia?",
      choices: ["Summer", "Winter", "Australia has no seasons"],
      correctIndex: 1,
      explanation: "When the north leans toward the Sun, the south leans away. The seasons are swapped.",
    },
    vi: {
      question: "Đoán trước nhé: khi Hà Nội vào hè thì nước Úc là mùa gì?",
      choices: ["Mùa hè", "Mùa đông", "Nước Úc không có mùa"],
      correctIndex: 1,
      explanation: "Khi nửa bắc ngả về phía Mặt Trời thì nửa nam ngả ra xa. Hai bên có mùa trái ngược nhau.",
    },
  },
  coReadPrompts: {
    en: [
      "How can you tell which season it is, just by looking out of the window?",
      "Is your shadow at noon longer in summer or in winter? How could we find out?",
      "Would you like to live in a place with two seasons or four? Why?",
    ],
    vi: [
      "Chỉ nhìn qua cửa sổ, con có đoán được đang là mùa nào không?",
      "Giữa trưa, bóng của con mùa hè dài hơn hay mùa đông dài hơn? Mình kiểm tra bằng cách nào?",
      "Con thích sống ở nơi có hai mùa hay bốn mùa? Vì sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do we have seasons?",
        dek: "Earth leans to one side as it travels. That lean brings us summer and winter.",
        body: "Earth goes around the Sun once a year. But it does not stand up straight. It leans to one side, like a toy top.\n\nFor part of the year, the top half of Earth leans toward the Sun. There the sunlight is strong and the days are long. It is summer! Half a year later, that half leans away. The sunlight is weak and the days are short. Brrr, winter!\n\nWhen the top half has summer, the bottom half has winter. So children in Australia can go swimming at the beach in December.",
        keyTakeaways: ["Earth leans to one side.", "The half leaning toward the Sun has summer.", "The top and bottom halves have opposite seasons."],
        didYouKnow: "Earth is closest to the Sun in January, when Hà Nội is chilly!",
        quiz: {
          question: "What makes summer and winter?",
          choices: ["Earth gets closer to the Sun and then farther away", "The Sun turns itself up and down", "Earth leans to one side"],
          correctIndex: 2,
          explanation: "The lean gives each half its turn at strong sunlight and long days.",
        },
        previewQuestion: "Guess: does Earth stand up straight or lean?",
        tryAtHome: {
          title: "Be the Earth",
          materials: ["A lamp", "An orange or a ball", "A pencil or a sticker"],
          steps: [
            "Ask a grown-up to put the lamp in the middle of the room. The lamp is the Sun.",
            "Put a sticker on the top half of the orange. Tip the top toward one wall.",
            "Walk around the lamp. Keep the top tipped toward that same wall all the time.",
            "Watch the sticker. Where does it get the most light?",
          ],
        },
      },
      explorer: {
        title: "The tilt that makes summer",
        dek: "Two things warm a summer: sunlight that hits more directly, and days that last longer.",
        body: "Earth's axis is tilted by about 23.4 degrees. As Earth circles the Sun, the axis keeps pointing the same way in space. So in June the Northern Hemisphere leans toward the Sun. In December the Southern Hemisphere has its turn.\n\nThe tilt changes sunlight in two ways. First, the Sun climbs higher in the summer sky. Its light lands almost straight down, packed into a small patch of ground. In winter the light comes in at a slant. The same light spreads over more ground, so each patch gets less heat. Second, summer days are longer, so the ground has more hours to warm up.\n\nMany people think summer comes when Earth is nearer the Sun. In fact Earth is farthest away in early July and closest in early January.\n\nNear the equator the Sun is always high. Places such as southern Việt Nam stay warm all year. They have a rainy season and a dry season instead.",
        keyTakeaways: ["Earth's axis tilts about 23.4 degrees and keeps pointing the same way.", "Summer sunlight is more direct, and summer days are longer.", "Distance from the Sun does not cause the seasons."],
        didYouKnow: "Around March 21 and September 23, almost everywhere on Earth gets close to 12 hours of day and 12 hours of night.",
        quiz: {
          question: "Why does slanted winter sunlight warm the ground less?",
          choices: ["It spreads over a larger area", "It has traveled for many more days", "It is a different color"],
          correctIndex: 0,
          explanation: "The same amount of light covers more ground, so each patch gets less energy.",
        },
        previewQuestion: "Earth is farthest from the Sun in July. So why is July hot in the north?",
        tryAtHome: {
          title: "Track your noon shadow",
          materials: ["A stick", "A sunny patch of ground", "Chalk or small stones", "A notebook"],
          steps: [
            "Stand the stick straight up in the sunny patch. Never look at the Sun itself.",
            "At noon, mark the end of the shadow and measure its length.",
            "Do it again at the same time each month.",
            "Short shadows mean a high Sun. In which month is the shadow shortest?",
          ],
        },
      },
      adult: {
        title: "Seasons are about angle, not distance",
        dek: "A tilt of 23.4 degrees beats a 5-million-kilometer change in distance.",
        body: "Ask a room of adults why summer is hot and many will say that Earth is nearer the Sun. The calendar disagrees. Earth is closest around early January, at about 147 million kilometers, and farthest around early July, at about 152 million. The whole planet receives roughly 7 percent more sunlight in January, yet the Northern Hemisphere shivers.\n\nThe real cause is the axis. It is tilted 23.4 degrees and points in the same direction in space all year. Each hemisphere therefore takes a turn leaning toward the Sun, and two effects add up. A high Sun concentrates its light on less ground, and longer days give that light more time to work.\n\nHà Nội, at 21 degrees north, shows both. At noon in late June the Sun stands almost overhead, about 88 degrees above the horizon. In late December it reaches only about 46 degrees, so each square meter of level ground gets around 30 percent less direct sunlight at noon. Daylight shrinks too, from more than 13 hours to under 11.\n\nThe hottest weather usually comes some weeks after the longest day, because land and sea take time to warm up. This is called seasonal lag.\n\nCloser to the equator, the Sun is high in every month and temperature changes little. Seasons there are often marked by rain. Hồ Chí Minh City has a wet season and a dry one, driven by monsoon winds that change direction during the year. Those winds also depend, in the end, on how the tilted Earth is heated.",
        keyTakeaways: ["Earth is closest to the Sun in early January.", "Sun angle and day length together drive the seasons.", "In the tropics, rain often marks the seasons more than temperature does."],
        didYouKnow: "In Hồ Chí Minh City the noon Sun passes directly overhead twice a year, and an upright pole then has almost no shadow.",
        quiz: {
          question: "Why is the hottest time usually a few weeks after the longest day?",
          choices: ["Earth moves closer to the Sun after June", "Land and sea take time to warm up", "The axis tilts further in July"],
          correctIndex: 1,
          explanation: "The ground and oceans keep taking in more heat than they lose for some weeks after the solstice.",
        },
        previewQuestion: "If January brings Earth closest to the Sun, why isn't it the hottest month in the north?",
      },
      deep_dive: {
        title: "Axial parallelism, insolation, and seasons that drift",
        dek: "The seasons follow from simple geometry. Over tens of thousands of years, that geometry changes.",
        body: "The key fact is not only that Earth's axis is tilted, but that its direction stays nearly fixed in space during a year. This is called axial parallelism. If the axis swung around to keep one pole facing the Sun, there would be a tilt but no seasons.\n\nAs a result, the point where the Sun stands directly overhead moves between 23.4 degrees north at the June solstice and 23.4 degrees south at the December solstice. These limits are the tropics of Cancer and Capricorn. At any latitude the Sun's noon height is 90 degrees minus the gap between that latitude and the overhead point. Energy on level ground scales with the sine of the height. For Hà Nội, the sine falls from about 1.00 in June to 0.71 in December, before the shorter day and the longer path through the air are counted.\n\nDistance matters a little. Earth's orbit is slightly elliptical, and sunlight at perihelion in January is almost 7 percent stronger than at aphelion in July. That might suggest harsher southern summers. But the Southern Hemisphere has much more ocean, and water warms and cools slowly, so the effect is hidden. The ellipse leaves another trace. Earth moves faster near perihelion, so the northern spring and summer together last about a week longer than autumn and winter.\n\nNone of these numbers is permanent. The tilt varies between about 22.1 and 24.5 degrees over roughly 41,000 years. A larger tilt makes stronger seasons. The axis also traces a slow circle, called precession, which changes the season in which perihelion falls. The orbit itself becomes more and less stretched. Together these are the Milankovitch cycles. They change how summer sunlight is shared among the latitudes, and they are linked to the timing of ice ages. When northern summers are weak, winter snow can survive and build into ice sheets. One puzzle is that the ice ages of the last million years came about every 100,000 years, although the orbital change with that rhythm affects sunlight only weakly.",
        keyTakeaways: ["Seasons need a tilted axis that keeps a fixed direction.", "Noon Sun height and day length set the energy each latitude receives.", "Tilt, precession and orbit shape change slowly and help pace the ice ages."],
        didYouKnow: "Earth's tilt is now about 23.4 degrees and is slowly getting smaller.",
        quiz: {
          question: "What would happen if Earth's tilt grew to 24.5 degrees?",
          choices: ["The seasons would disappear completely", "The year would become a few days longer", "Summer and winter would differ more"],
          correctIndex: 2,
          explanation: "A larger tilt moves the overhead Sun farther from the equator, which makes the seasons stronger.",
        },
        previewQuestion: "Could a planet be tilted and still have no seasons?",
        openQuestions: [
          "Why did ice ages switch from a rhythm of about 41,000 years to about 100,000 years?",
          "How would seasons work on a planet with a much larger tilt than Earth's?",
          "How will a warmer climate change the length of each season?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao có các mùa?",
        dek: "Trái Đất vừa đi vừa nghiêng mình. Nhờ thế mà có mùa hè và mùa đông.",
        body: "Mỗi năm, Trái Đất đi hết một vòng quanh Mặt Trời. Nhưng nó không đứng thẳng. Nó nghiêng về một bên, giống con quay của bạn.\n\nCó lúc nửa trên của Trái Đất ngả về phía Mặt Trời. Ở đó nắng gắt và ngày dài. Mùa hè đến rồi! Nửa năm sau, nửa trên lại ngả ra xa. Nắng yếu đi, ngày ngắn lại. Rét quá, mùa đông đấy!\n\nKhi nửa trên là mùa hè thì nửa dưới là mùa đông. Vì vậy vào tháng 12, các bạn nhỏ ở nước Úc lại được ra biển bơi lội.",
        keyTakeaways: ["Trái Đất nghiêng về một bên.", "Nửa nào ngả về phía Mặt Trời thì có mùa hè.", "Nửa trên và nửa dưới có mùa trái ngược nhau."],
        didYouKnow: "Trái Đất gần Mặt Trời nhất vào tháng 1, đúng lúc Hà Nội đang rét!",
        quiz: {
          question: "Điều gì tạo ra mùa hè và mùa đông?",
          choices: ["Trái Đất lúc gần, lúc xa Mặt Trời", "Mặt Trời tự nóng lên rồi nguội đi", "Trái Đất nghiêng về một bên"],
          correctIndex: 2,
          explanation: "Nhờ nghiêng, mỗi nửa Trái Đất lần lượt được nhận nắng gắt và ngày dài.",
        },
        previewQuestion: "Đoán xem: Trái Đất đứng thẳng hay nghiêng?",
        tryAtHome: {
          title: "Bạn làm Trái Đất",
          materials: ["Một chiếc đèn", "Một quả cam hoặc quả bóng", "Bút chì hoặc hình dán"],
          steps: [
            "Nhờ người lớn đặt đèn ở giữa phòng. Đèn là Mặt Trời.",
            "Dán hình vào nửa trên của quả cam. Nghiêng phần đỉnh về phía một bức tường.",
            "Đi vòng quanh đèn. Lúc nào cũng giữ phần đỉnh nghiêng về đúng bức tường đó.",
            "Nhìn hình dán nhé. Đứng ở đâu thì nó được chiếu sáng nhiều nhất?",
          ],
        },
      },
      explorer: {
        title: "Độ nghiêng làm nên mùa hè",
        dek: "Mùa hè nóng nhờ hai điều: nắng chiếu thẳng hơn và ngày dài hơn.",
        body: "Trục Trái Đất nghiêng khoảng 23,4 độ. Khi Trái Đất đi quanh Mặt Trời, trục này luôn chỉ về cùng một hướng trong không gian. Vì vậy vào tháng 6, bán cầu Bắc ngả về phía Mặt Trời. Đến tháng 12 thì tới lượt bán cầu Nam.\n\nĐộ nghiêng làm nắng thay đổi theo hai cách. Thứ nhất, mùa hè Mặt Trời lên cao hơn. Tia nắng chiếu gần như thẳng đứng, dồn vào một khoảnh đất nhỏ. Mùa đông, nắng chiếu xiên. Cũng chừng ấy ánh sáng nhưng trải ra vùng đất rộng hơn, nên mỗi khoảnh nhận ít nhiệt hơn. Thứ hai, ngày mùa hè dài hơn, mặt đất có thêm nhiều giờ để nóng lên.\n\nNhiều người tưởng mùa hè đến khi Trái Đất lại gần Mặt Trời. Thật ra Trái Đất ở xa nhất vào đầu tháng 7 và gần nhất vào đầu tháng 1.\n\nGần xích đạo, Mặt Trời lúc nào cũng lên cao. Những nơi như miền Nam Việt Nam ấm quanh năm, và có mùa mưa, mùa khô thay cho bốn mùa.",
        keyTakeaways: ["Trục Trái Đất nghiêng khoảng 23,4 độ và luôn chỉ về một hướng.", "Mùa hè nắng chiếu thẳng hơn và ngày dài hơn.", "Khoảng cách tới Mặt Trời không tạo ra các mùa."],
        didYouKnow: "Khoảng ngày 21 tháng 3 và 23 tháng 9, gần như mọi nơi trên Trái Đất đều có chừng 12 giờ ban ngày và 12 giờ ban đêm.",
        quiz: {
          question: "Vì sao nắng xiên mùa đông làm mặt đất ấm lên ít hơn?",
          choices: ["Vì nắng trải ra vùng đất rộng hơn", "Vì nắng phải đi thêm nhiều ngày", "Vì nắng có màu khác"],
          correctIndex: 0,
          explanation: "Cùng một lượng ánh sáng nhưng phủ lên vùng rộng hơn, nên mỗi khoảnh đất nhận ít năng lượng hơn.",
        },
        previewQuestion: "Tháng 7 Trái Đất ở xa Mặt Trời nhất. Vậy sao Hà Nội lại nóng?",
        tryAtHome: {
          title: "Theo dõi chiếc bóng giữa trưa",
          materials: ["Một cái que", "Một khoảng đất có nắng", "Phấn hoặc vài viên sỏi", "Một cuốn vở"],
          steps: [
            "Cắm que thẳng đứng ở chỗ có nắng. Tuyệt đối không nhìn vào Mặt Trời.",
            "Đúng giữa trưa, đánh dấu đầu chiếc bóng rồi đo chiều dài.",
            "Mỗi tháng làm lại một lần, đúng giờ ấy.",
            "Bóng ngắn nghĩa là Mặt Trời lên cao. Tháng nào bóng ngắn nhất?",
          ],
        },
      },
      adult: {
        title: "Các mùa do góc chiếu, không do khoảng cách",
        dek: "Độ nghiêng 23,4 độ quan trọng hơn hẳn 5 triệu kilômét xa hay gần.",
        body: "Thử hỏi vì sao mùa hè nóng, nhiều người lớn sẽ đáp rằng khi đó Trái Đất gần Mặt Trời hơn. Tờ lịch lại nói khác. Trái Đất gần Mặt Trời nhất vào đầu tháng 1, cách khoảng 147 triệu kilômét, và xa nhất vào đầu tháng 7, khoảng 152 triệu kilômét. Tháng 1, cả hành tinh nhận nhiều nắng hơn chừng 7%, vậy mà bán cầu Bắc vẫn rét.\n\nNguyên nhân thật nằm ở trục quay. Trục nghiêng 23,4 độ và quanh năm chỉ về cùng một hướng trong không gian. Vì thế hai bán cầu lần lượt ngả về phía Mặt Trời, và hai tác động cộng lại với nhau. Mặt Trời lên cao thì nắng dồn vào diện tích nhỏ hơn, còn ngày dài thì nắng có thêm thời gian sưởi ấm.\n\nHà Nội, ở vĩ độ 21 độ Bắc, cho thấy cả hai. Giữa trưa cuối tháng 6, Mặt Trời gần như ở ngay đỉnh đầu, cao khoảng 88 độ so với đường chân trời. Cuối tháng 12, nó chỉ lên được khoảng 46 độ, nên lúc giữa trưa mỗi mét vuông đất bằng nhận ít nắng trực tiếp hơn chừng 30%. Ban ngày cũng ngắn đi, từ hơn 13 giờ xuống dưới 11 giờ.\n\nTrời thường nóng nhất vài tuần sau ngày dài nhất, vì đất và biển cần thời gian để ấm lên. Hiện tượng này gọi là độ trễ mùa.\n\nCàng gần xích đạo, Mặt Trời tháng nào cũng lên cao nên nhiệt độ ít thay đổi. Ở đó người ta thường phân mùa theo mưa. Thành phố Hồ Chí Minh có mùa mưa và mùa khô, do gió mùa đổi hướng trong năm. Xét đến cùng, gió mùa cũng bắt nguồn từ cách Mặt Trời sưởi ấm một Trái Đất nằm nghiêng.",
        keyTakeaways: ["Trái Đất gần Mặt Trời nhất vào đầu tháng 1.", "Góc chiếu của nắng và độ dài ban ngày cùng tạo nên các mùa.", "Ở vùng nhiệt đới, mưa thường phân mùa rõ hơn nhiệt độ."],
        didYouKnow: "Ở Thành phố Hồ Chí Minh, mỗi năm có hai lần Mặt Trời giữa trưa đứng ngay đỉnh đầu. Khi đó cây cột thẳng đứng gần như không có bóng.",
        quiz: {
          question: "Vì sao trời thường nóng nhất vài tuần sau ngày dài nhất?",
          choices: ["Sau tháng 6 Trái Đất tiến lại gần Mặt Trời", "Đất và biển cần thời gian để ấm lên", "Tháng 7 trục Trái Đất nghiêng thêm"],
          correctIndex: 1,
          explanation: "Trong vài tuần sau hạ chí, đất và biển vẫn nhận nhiệt nhiều hơn lượng nhiệt mất đi.",
        },
        previewQuestion: "Tháng 1 Trái Đất gần Mặt Trời nhất, sao bán cầu Bắc lại không nóng nhất?",
      },
      deep_dive: {
        title: "Trục quay giữ hướng, lượng nắng, và những mùa trôi dần",
        dek: "Các mùa sinh ra từ hình học đơn giản. Qua hàng chục nghìn năm, chính hình học ấy cũng thay đổi.",
        body: "Điều then chốt không chỉ là trục Trái Đất nghiêng, mà còn là trong suốt một năm, trục gần như giữ nguyên hướng trong không gian. Nếu trục xoay theo để một cực lúc nào cũng hướng về Mặt Trời, Trái Đất vẫn nghiêng nhưng sẽ không có mùa.\n\nVì trục giữ hướng, nơi Mặt Trời chiếu thẳng đỉnh đầu di chuyển trong năm, từ 23,4 độ Bắc vào hạ chí tháng 6 đến 23,4 độ Nam vào đông chí tháng 12. Hai giới hạn này là chí tuyến Bắc và chí tuyến Nam. Ở một vĩ độ bất kỳ, độ cao của Mặt Trời giữa trưa bằng 90 độ trừ đi khoảng chênh giữa vĩ độ đó và nơi Mặt Trời đứng đỉnh đầu. Năng lượng rơi xuống mặt đất bằng phẳng tỉ lệ với sin của độ cao ấy. Ở Hà Nội, giá trị sin giảm từ khoảng 1,00 vào tháng 6 xuống 0,71 vào tháng 12. Đó là chưa tính ban ngày ngắn hơn và tia nắng phải xuyên qua lớp khí quyển dày hơn.\n\nKhoảng cách cũng có chút ảnh hưởng. Quỹ đạo Trái Đất hơi dẹt, nên nắng ở điểm cận nhật tháng 1 mạnh hơn ở điểm viễn nhật tháng 7 gần 7%. Nghe vậy, ta dễ nghĩ mùa hè ở phía nam phải gay gắt hơn. Nhưng bán cầu Nam có nhiều đại dương hơn hẳn, mà nước thì nóng lên và nguội đi rất chậm, nên tác động này bị che lấp. Quỹ đạo dẹt còn để lại một dấu vết khác. Gần điểm cận nhật, Trái Đất chạy nhanh hơn, vì vậy ở bán cầu Bắc, mùa xuân và mùa hè cộng lại dài hơn mùa thu và mùa đông khoảng một tuần.\n\nKhông con số nào ở trên là vĩnh viễn. Độ nghiêng dao động trong khoảng 22,1 đến 24,5 độ, với chu kỳ chừng 41.000 năm. Nghiêng nhiều hơn thì các mùa khác biệt rõ hơn. Trục quay còn vẽ một vòng tròn rất chậm, gọi là tiến động, làm thay đổi mùa mà Trái Đất đi qua điểm cận nhật. Bản thân quỹ đạo cũng lúc dẹt hơn, lúc tròn hơn. Gộp lại, đó là các chu kỳ Milankovitch. Chúng làm thay đổi cách nắng mùa hè phân bố giữa các vĩ độ, và có liên quan đến thời điểm của các kỷ băng hà. Khi mùa hè phương bắc yếu, tuyết mùa đông không tan hết và tích dần thành những tấm băng khổng lồ. Vẫn còn một câu đố: trong một triệu năm qua, các kỷ băng hà lặp lại sau khoảng 100.000 năm, dù thay đổi quỹ đạo có nhịp ấy chỉ tác động rất nhẹ đến lượng nắng.",
        keyTakeaways: ["Muốn có mùa, trục phải nghiêng và phải giữ nguyên hướng.", "Độ cao Mặt Trời giữa trưa và độ dài ban ngày quyết định năng lượng mỗi vĩ độ nhận được.", "Độ nghiêng, tiến động và hình dạng quỹ đạo đổi rất chậm, góp phần tạo nhịp cho các kỷ băng hà."],
        didYouKnow: "Hiện nay trục Trái Đất nghiêng khoảng 23,4 độ, và độ nghiêng này đang giảm dần rất chậm.",
        quiz: {
          question: "Nếu độ nghiêng của Trái Đất tăng lên 24,5 độ thì sao?",
          choices: ["Các mùa sẽ dần biến mất hoàn toàn", "Một năm sẽ dài thêm vài ngày", "Mùa hè và mùa đông khác nhau rõ hơn"],
          correctIndex: 2,
          explanation: "Nghiêng nhiều hơn thì nơi Mặt Trời đứng đỉnh đầu đi xa xích đạo hơn, nên các mùa mạnh hơn.",
        },
        previewQuestion: "Một hành tinh nằm nghiêng có thể không có mùa không?",
        openQuestions: [
          "Vì sao nhịp của các kỷ băng hà chuyển từ khoảng 41.000 năm sang khoảng 100.000 năm?",
          "Trên một hành tinh nghiêng hơn Trái Đất nhiều, các mùa sẽ ra sao?",
          "Khí hậu ấm lên sẽ làm độ dài mỗi mùa thay đổi thế nào?",
        ],
      },
    },
  },
});
