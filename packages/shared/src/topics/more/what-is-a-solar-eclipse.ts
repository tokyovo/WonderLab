import { defineTopic, svg } from "../../define.ts";

export const whatIsASolarEclipse = defineTopic({
  slug: "what-is-a-solar-eclipse",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<rect y="110" width="320" height="50" fill="#5A3A6E" opacity="0.55"/><rect y="136" width="320" height="30" fill="#F08A5D" opacity="0.55"/>
     <g fill="#FFFFFF"><circle cx="22" cy="24" r="1.6"/><circle cx="60" cy="50" r="1.2"/><circle cx="86" cy="18" r="1.4"/><circle cx="240" cy="20" r="1.6"/><circle cx="278" cy="44" r="1.3"/><circle cx="300" cy="18" r="1.5"/><circle cx="36" cy="84" r="1.3"/><circle cx="290" cy="86" r="1.6"/><circle cx="112" cy="8" r="1.1"/></g>
     <g fill="#F6F1FF">
       <path d="M160 66 L92 40 L118 62 Z M160 66 L84 74 L118 78 Z M160 66 L228 38 L202 62 Z M160 66 L238 78 L202 80 Z" opacity="0.35"/>
       <path d="M160 66 L146 0 L166 16 Z M160 66 L132 128 L152 116 Z M160 66 L190 126 L172 116 Z" opacity="0.28"/>
       <circle cx="160" cy="66" r="52" opacity="0.12"/><circle cx="160" cy="66" r="44" opacity="0.25"/><circle cx="160" cy="66" r="37" opacity="0.65"/>
     </g>
     <circle cx="160" cy="66" r="33" fill="#0B0A18"/>
     <path d="M182 37 q8 -3 7 6 M128 80 q-8 2 -4 8" stroke="#FF5D73" stroke-width="3" fill="none" stroke-linecap="round"/>
     <circle cx="187" cy="47" r="5" fill="#FFFFFF"/><path d="M187 34 L189 45 L201 47 L189 49 L187 60 L185 49 L173 47 L185 45 Z" fill="#FFFFFF" opacity="0.9"/>
     <path d="M0 150 L40 134 L76 150 L122 138 L166 152 L214 136 L262 152 L320 138 V200 H0 Z" fill="#2B2047"/>
     <path d="M0 170 Q80 158 160 168 T320 164 V200 H0 Z" fill="#181230"/>
     <g transform="translate(110 168)">
       <path d="M-11 24 V6 Q0 -4 11 6 V24 Z" fill="#EF476F"/><circle cy="-8" r="11" fill="#E8B58C"/><path d="M-11 -9 Q-9 -21 2 -20 Q12 -18 11 -8 Q4 -14 -11 -9 Z" fill="#1A1226"/>
       <rect x="-10" y="-11" width="21" height="7" rx="2" fill="#F6C453"/><rect x="-7" y="-10" width="7" height="5" rx="1" fill="#111"/><rect x="2" y="-10" width="7" height="5" rx="1" fill="#111"/>
     </g>
     <g transform="translate(150 164)">
       <path d="M-15 28 V8 Q0 -5 15 8 V28 Z" fill="#118AB2"/><circle cy="-9" r="13" fill="#D9A06F"/><path d="M-13 -8 Q-15 -25 1 -24 Q15 -23 13 -6 Q6 -16 -13 -8 Z" fill="#3A2418"/>
       <rect x="-12" y="-13" width="25" height="8" rx="2" fill="#F4F1EA"/><rect x="-9" y="-12" width="9" height="6" rx="1" fill="#111"/><rect x="2" y="-12" width="9" height="6" rx="1" fill="#111"/><path d="M-15 12 Q-26 18 -34 14" stroke="#118AB2" stroke-width="7" stroke-linecap="round" fill="none"/>
     </g>
     <g transform="translate(192 170)">
       <path d="M-10 22 V6 Q0 -4 10 6 V22 Z" fill="#06D6A0"/><circle cy="-7" r="10" fill="#E8B58C"/><path d="M-10 -6 Q-11 -19 0 -18 Q11 -18 10 -5 Q5 -13 -10 -6 Z" fill="#1A1226"/><circle cx="-11" cy="-7" r="4" fill="#1A1226"/><circle cx="11" cy="-7" r="4" fill="#1A1226"/>
       <rect x="-9" y="-10" width="19" height="7" rx="2" fill="#FF8FA3"/><rect x="-7" y="-9" width="7" height="5" rx="1" fill="#111"/><rect x="2" y="-9" width="7" height="5" rx="1" fill="#111"/>
     </g>
     <path d="M264 168 V122 M264 122 q-16 -8 -24 4 M264 122 q-6 -16 -20 -12 M264 122 q6 -18 20 -12 M264 122 q16 -8 24 6" stroke="#100C22" stroke-width="5" fill="none" stroke-linecap="round"/>
     <path d="M36 168 v-16 l14 -10 l14 10 v16 Z" fill="#100C22"/><rect x="46" y="154" width="8" height="8" fill="#FFD166"/>`,
    "#1E1840",
  ),
  relatedSlugs: ["mid-autumn-moon-tides", "the-moon-keeps-one-face", "why-the-sun-shines"],
  vocabulary: [
    {
      id: "eclipse",
      term: { en: "solar eclipse", vi: "nhật thực" },
      explanation: {
        en: "What happens when the Moon passes between the Sun and Earth and blocks some or all of the Sun.",
        vi: "Hiện tượng Mặt Trăng đi vào giữa Mặt Trời và Trái Đất, che một phần hoặc toàn bộ Mặt Trời.",
      },
    },
    {
      id: "umbra",
      term: { en: "umbra", vi: "vùng bóng tối" },
      explanation: {
        en: "The dark inner part of the Moon's shadow. Inside it, the Sun is completely blocked.",
        vi: "Phần tối nhất ở giữa bóng của Mặt Trăng. Đứng trong đó, ta thấy Mặt Trời bị che kín.",
      },
    },
    {
      id: "penumbra",
      term: { en: "penumbra", vi: "vùng nửa tối" },
      explanation: {
        en: "The lighter outer part of the shadow. Inside it, only part of the Sun is blocked.",
        vi: "Phần bóng nhạt hơn ở bên ngoài. Đứng trong đó, ta chỉ thấy Mặt Trời bị che một phần.",
      },
    },
    {
      id: "corona",
      term: { en: "corona", vi: "vành nhật hoa" },
      explanation: {
        en: "The Sun's thin, pale outer atmosphere. It appears when the Moon hides the bright disk.",
        vi: "Lớp khí quyển ngoài cùng, mỏng và nhạt, của Mặt Trời. Nó hiện ra khi Mặt Trăng che mất đĩa sáng.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Very dark sunglasses are enough for watching an eclipse.",
      reality: "No sunglasses are safe for this. Nobody should look at the Sun without proper eclipse glasses, which are thousands of times darker.",
    },
    vi: {
      myth: "Chỉ cần đeo kính râm thật tối là xem được nhật thực.",
      reality: "Không loại kính râm nào an toàn cả. Không ai được nhìn Mặt Trời nếu thiếu kính xem nhật thực đạt chuẩn, loại kính tối hơn kính râm hàng nghìn lần.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why isn't there a solar eclipse every month?",
      choices: ["The Moon sometimes stops for a rest", "Clouds always hide it from us", "The Moon's path is a bit tilted"],
      correctIndex: 2,
      explanation: "The Moon's path is tilted by about 5 degrees. Most new Moons pass above or below the Sun, and the shadow misses Earth.",
    },
    vi: {
      question: "Đoán trước nhé: vì sao không phải tháng nào cũng có nhật thực?",
      choices: ["Có lúc Mặt Trăng đứng yên để nghỉ", "Mây lúc nào cũng che mất nhật thực", "Đường đi của Mặt Trăng hơi nghiêng"],
      correctIndex: 2,
      explanation: "Đường đi của Mặt Trăng nghiêng khoảng 5 độ. Phần lớn các tháng nó đi chệch lên trên hoặc xuống dưới Mặt Trời, nên bóng của nó trượt khỏi Trái Đất.",
    },
  },
  coReadPrompts: {
    en: [
      "How would you explain to a friend why we never look at the Sun without eclipse glasses?",
      "What do you think birds and other animals do when the day suddenly goes dark?",
      "Long ago nobody knew why the Sun went dark. What story might you have made up?",
    ],
    vi: [
      "Con sẽ giải thích thế nào để bạn mình hiểu vì sao không được nhìn Mặt Trời khi thiếu kính xem nhật thực?",
      "Theo con, chim và các con vật khác làm gì khi trời đang sáng bỗng tối sầm?",
      "Ngày xưa chưa ai biết vì sao Mặt Trời tối đi. Nếu là con, con sẽ kể câu chuyện gì?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What is a solar eclipse?",
        dek: "Sometimes the Moon slides in front of the Sun, and day turns dark for a few minutes.",
        body: "The Moon travels around Earth. Once in a while it passes right in front of the Sun. Its shadow falls on us, and the day grows dark! This is a solar eclipse.\n\nThe Moon is much smaller than the Sun. But it is also much closer to us. That is how it can cover the whole Sun, just as your thumb can hide a big house.\n\nRemember this rule: never look at the Sun without proper eclipse glasses. Sunglasses do not protect you. Always watch with a grown-up.",
        keyTakeaways: ["In a solar eclipse, the Moon blocks the Sun.", "The small Moon can hide the Sun because it is much closer.", "Never look at the Sun without proper eclipse glasses."],
        didYouKnow: "During an eclipse, sunlight through a kitchen colander makes lots of tiny crescent Suns on the ground.",
        quiz: {
          question: "What must you use to look at a solar eclipse?",
          choices: ["Dark sunglasses", "Proper eclipse glasses", "Your fingers over your eyes"],
          correctIndex: 1,
          explanation: "Only proper eclipse glasses or a special solar viewer protect your eyes. Check with a grown-up.",
        },
        previewQuestion: "Guess: how can the little Moon hide the giant Sun?",
        tryAtHome: {
          title: "Make a lamp eclipse",
          materials: ["A lamp", "A small ball or coin", "A bigger ball for Earth"],
          steps: [
            "Ask a grown-up to switch on the lamp. This is your Sun. Never use the real one.",
            "Hold the big ball in the lamp's light.",
            "Move the small ball between them until its shadow lands on the big ball.",
            "Who lives inside the shadow? They would see an eclipse!",
          ],
        },
      },
      explorer: {
        title: "When the Moon's shadow touches Earth",
        dek: "A lucky match in size, a line of three bodies, and a shadow that races across the ground.",
        body: "A solar eclipse can happen only at new Moon, when the Moon is between the Sun and Earth. The Sun is about 400 times wider than the Moon, but also about 400 times farther away. So in our sky they look almost the same size.\n\nThe Moon's shadow has two parts. In the small dark middle, the umbra, the Sun is completely covered. In the wide, pale edge, the penumbra, you see a Sun with a bite taken out. The dark spot sweeps across Earth in a narrow path, and each place gets a few minutes of darkness at most.\n\nWhy not every month? The Moon's path is tilted by about 5 degrees, so its shadow usually misses us.\n\nOne rule matters most: nobody should look at the Sun without proper eclipse glasses. Even a thin sliver of Sun can harm your eyes for good. Sunglasses are not enough. Never use a telescope, binoculars or a camera with eclipse glasses.",
        keyTakeaways: ["A solar eclipse happens only at new Moon.", "People in the umbra see a total eclipse, and people in the penumbra see a partial one.", "Never look at the Sun without proper eclipse glasses, even when only a sliver shows."],
        didYouKnow: "On average, one spot on Earth waits about 375 years between total solar eclipses.",
        quiz: {
          question: "You are standing in the penumbra. What happens to the Sun?",
          choices: ["Part of it is covered", "All of it is covered", "Nothing changes"],
          correctIndex: 0,
          explanation: "In the penumbra the Moon blocks only part of the Sun. You still need eclipse glasses to look.",
        },
        previewQuestion: "Why do two people in different cities see different eclipses on the same day?",
        tryAtHome: {
          title: "See the Sun without looking at it",
          materials: ["Two sheets of white card", "A pin", "A sunny day", "A grown-up"],
          steps: [
            "With a grown-up, make one small, neat pinhole in the first card.",
            "Turn your back to the Sun. Never look at the Sun, and never look through the hole.",
            "Hold the first card up so sunlight passes over your shoulder and through the hole.",
            "Catch the small round spot of light on the second card. It is a picture of the Sun! During an eclipse it would have a bite missing.",
          ],
        },
      },
      adult: {
        title: "Solar eclipses: a coincidence with a schedule",
        dek: "The Moon is 400 times smaller than the Sun and 400 times nearer. That match makes total eclipses possible.",
        body: "A solar eclipse is a shadow falling on Earth. It needs a new Moon, and it needs the Moon to cross the plane of Earth's orbit at nearly the same moment. The Moon's orbit is tilted by about five degrees to that plane, so in most months the shadow passes above or below us. Only during two periods a year, called eclipse seasons, does the line-up work.\n\nWhat you see depends on where you stand and how far away the Moon is. Inside the narrow umbra, the Sun vanishes and the pale corona appears. That track is often less than about 160 kilometers wide. Around it, over thousands of kilometers, the eclipse is partial. When the Moon is farther away, it looks too small to cover the Sun. A bright ring remains, and the eclipse is called annular.\n\nTotal eclipses occur somewhere about every 18 months, yet any one place waits about 375 years on average. Việt Nam had its turn on October 24, 1995, when the path crossed Phan Thiết and gave almost two minutes of darkness.\n\nPlease take safety seriously. Nobody should look at the Sun without proper eclipse glasses or a handheld solar viewer that meets the international standard. Ordinary sunglasses are not safe at any darkness. Throw away viewers that are scratched or torn, and supervise children. Never look through a camera, binoculars or a telescope while wearing eclipse glasses, because the focused light can burn through the filter. A pinhole projector, used with your back to the Sun, is a good alternative.",
        keyTakeaways: ["Eclipses need a new Moon that also crosses the plane of Earth's orbit.", "Total, partial and annular eclipses depend on your position and the Moon's distance.", "Nobody should look at the Sun without proper eclipse glasses. Sunglasses and scratched viewers are not safe."],
        didYouKnow: "Astronomers in China were predicting eclipses as early as the 4th century BC.",
        quiz: {
          question: "What makes an eclipse annular instead of total?",
          choices: ["It happens in the middle of the night", "Earth's shadow covers the Moon", "The Moon is farther away than usual"],
          correctIndex: 2,
          explanation: "A more distant Moon looks smaller, so a ring of Sun stays visible. Eclipse glasses are needed the whole time.",
        },
        previewQuestion: "Total eclipses happen every 18 months or so. Why have so few people seen one?",
      },
      deep_dive: {
        title: "Shadow cones, nodes, and the timing of eclipses",
        dek: "The geometry is simple enough to forecast centuries ahead, but Earth's uneven spin limits how exactly we can say where.",
        body: "The Moon's umbra is a cone that narrows with distance, and its tip reaches about as far as Earth. This near match drives everything else. When the Moon is close enough, the cone meets the ground and the eclipse is total. When the Moon is near apogee, its farthest point, the cone ends short of the surface. Observers in the region beyond the tip, the antumbra, see an annular eclipse. On rare occasions Earth's curve makes a single eclipse total in some places and annular in others. That is a hybrid eclipse.\n\nThe umbra on the ground is typically 100 to 160 kilometers wide, while the penumbra spans more than 6,000. The Moon's orbital motion sweeps the shadow across Earth in a few hours. Earth's rotation carries observers in the same general direction, which lengthens totality, most of all near the equator. In our era the theoretical limit is a little over seven and a half minutes.\n\nEclipses occur near the nodes, the two points where the Moon's tilted orbit crosses the ecliptic plane. The Sun appears to pass a node about every six months, which gives two eclipse seasons a year. After 18 years and about 11 days, a period called a saros, the Sun, Moon and node return to nearly the same arrangement. A similar eclipse follows, but Earth has turned an extra third of a day, so the path shifts roughly a third of the way around the globe.\n\nPredicting that a distant eclipse will happen is easier than predicting where. Earth's rotation is slowing, and not at a steady rate. Old eclipse records let researchers work backward and measure how the length of the day has changed.\n\nEclipses also serve solar physics. With the bright disk hidden, scientists can study the inner corona. It reaches about 2 million °C, far hotter than the 5,500 °C surface, and the reason is still under study.\n\nThe safety rule does not change with knowledge. Nobody should look at the Sun without proper eclipse glasses or an equivalent solar viewer. Telescopes, cameras and binoculars need a special solar filter fixed over the front. Without one, they can cause severe eye injury instantly.",
        keyTakeaways: ["The umbra's tip falls close to Earth's distance, so small changes decide between total and annular.", "Nodes set the eclipse seasons, and the saros brings similar eclipses back after about 18 years.", "Nobody should look at the Sun without proper eclipse glasses, and optics need a front-mounted solar filter."],
        didYouKnow: "In 1973, observers on a Concorde flew along the Moon's shadow and stretched totality to about 74 minutes.",
        quiz: {
          question: "Why is it hard to say exactly where an eclipse in the far future will be seen?",
          choices: ["The Sun moves at random", "Earth's rotation slows unevenly", "The Moon's orbit has no tilt"],
          correctIndex: 1,
          explanation: "Small changes in Earth's spin add up, so the longitude below the shadow is uncertain.",
        },
        previewQuestion: "How can an old record of darkness tell us how fast Earth used to spin?",
        openQuestions: [
          "What heats the corona to temperatures so much higher than the Sun's surface?",
          "How exactly can ancient eclipse records reveal changes in Earth's rotation?",
          "How do animals sense and respond to the sudden dark of totality?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Nhật thực là gì?",
        dek: "Thỉnh thoảng Mặt Trăng đi ngang trước Mặt Trời, và ban ngày bỗng tối đi vài phút.",
        body: "Mặt Trăng đi vòng quanh Trái Đất. Lâu lâu, nó đi qua ngay trước Mặt Trời. Bóng của nó phủ xuống chỗ ta, và trời đang sáng bỗng tối đi! Đó là nhật thực.\n\nMặt Trăng nhỏ hơn Mặt Trời rất nhiều, nhưng lại ở gần ta hơn rất nhiều. Vì thế nó che được cả Mặt Trời, giống như ngón tay cái của bạn che được cả ngôi nhà ở xa.\n\nBạn hãy nhớ kỹ: tuyệt đối không nhìn Mặt Trời nếu không có kính xem nhật thực đạt chuẩn. Kính râm không bảo vệ được mắt. Lúc nào cũng phải xem cùng người lớn.",
        keyTakeaways: ["Khi có nhật thực, Mặt Trăng che mất Mặt Trời.", "Mặt Trăng nhỏ che được Mặt Trời vì ở gần ta hơn nhiều.", "Tuyệt đối không nhìn Mặt Trời nếu không có kính xem nhật thực đạt chuẩn."],
        didYouKnow: "Lúc có nhật thực, nắng lọt qua cái rổ nhiều lỗ sẽ in xuống đất rất nhiều Mặt Trời tí hon hình lưỡi liềm.",
        quiz: {
          question: "Muốn xem nhật thực, bạn phải dùng gì?",
          choices: ["Kính râm thật đen và to", "Kính xem nhật thực đạt chuẩn", "Lấy mấy ngón tay che trước mắt"],
          correctIndex: 1,
          explanation: "Chỉ kính xem nhật thực đạt chuẩn mới bảo vệ được mắt bạn. Hãy nhờ người lớn kiểm tra kính.",
        },
        previewQuestion: "Đoán xem: Mặt Trăng bé xíu làm sao che được Mặt Trời khổng lồ?",
        tryAtHome: {
          title: "Làm nhật thực bằng đèn",
          materials: ["Một chiếc đèn", "Một quả bóng nhỏ hoặc đồng xu", "Một quả bóng to làm Trái Đất"],
          steps: [
            "Nhờ người lớn bật đèn. Đèn là Mặt Trời của bạn. Không bao giờ chơi trò này với Mặt Trời thật.",
            "Giơ quả bóng to ra trước ánh đèn.",
            "Đưa quả bóng nhỏ vào giữa, đến khi bóng của nó in lên quả bóng to.",
            "Ai sống trong vùng bóng ấy sẽ được thấy nhật thực đấy!",
          ],
        },
      },
      explorer: {
        title: "Khi bóng Mặt Trăng chạm vào Trái Đất",
        dek: "Hai kích thước khớp nhau may mắn, ba thiên thể thẳng hàng, và một chiếc bóng chạy vun vút trên mặt đất.",
        body: "Nhật thực chỉ xảy ra vào ngày trăng mới, khi Mặt Trăng ở giữa Mặt Trời và Trái Đất. Mặt Trời rộng gấp khoảng 400 lần Mặt Trăng, nhưng cũng ở xa hơn khoảng 400 lần. Vì vậy trên bầu trời, trông chúng gần như to bằng nhau.\n\nBóng của Mặt Trăng có hai phần. Ở vùng bóng tối nhỏ chính giữa, Mặt Trời bị che kín. Ở vùng nửa tối rộng và nhạt bên ngoài, bạn thấy Mặt Trời như bị cắn mất một miếng. Đốm tối quét qua Trái Đất thành một dải hẹp, và mỗi nơi chỉ tối vài phút là cùng.\n\nSao không phải tháng nào cũng có? Vì đường đi của Mặt Trăng nghiêng khoảng 5 độ, nên bóng của nó thường trượt ra ngoài Trái Đất.\n\nQuy tắc quan trọng nhất: không ai được nhìn Mặt Trời khi không có kính xem nhật thực đạt chuẩn. Chỉ một vệt nắng mỏng cũng có thể làm hỏng mắt vĩnh viễn. Kính râm không đủ an toàn. Cũng không được đeo kính xem nhật thực rồi nhìn qua kính thiên văn, ống nhòm hay máy ảnh.",
        keyTakeaways: ["Nhật thực chỉ xảy ra vào ngày trăng mới.", "Ở vùng bóng tối, ta thấy nhật thực toàn phần; ở vùng nửa tối, ta thấy nhật thực một phần.", "Không nhìn Mặt Trời nếu thiếu kính xem nhật thực đạt chuẩn, kể cả khi chỉ còn một vệt sáng."],
        didYouKnow: "Tính trung bình, một nơi trên Trái Đất phải đợi khoảng 375 năm mới lại có nhật thực toàn phần.",
        quiz: {
          question: "Bạn đang ở vùng nửa tối. Mặt Trời sẽ thế nào?",
          choices: ["Bị che một phần", "Bị che kín hoàn toàn", "Không có gì thay đổi"],
          correctIndex: 0,
          explanation: "Ở vùng nửa tối, Mặt Trăng chỉ che một phần Mặt Trời. Muốn nhìn, bạn vẫn phải có kính xem nhật thực.",
        },
        previewQuestion: "Vì sao cùng một ngày mà người ở hai thành phố lại thấy nhật thực khác nhau?",
        tryAtHome: {
          title: "Ngắm Mặt Trời mà không nhìn Mặt Trời",
          materials: ["Hai tấm bìa trắng", "Một chiếc ghim", "Một ngày nắng", "Một người lớn đi cùng"],
          steps: [
            "Cùng người lớn chọc một lỗ nhỏ, tròn và gọn trên tấm bìa thứ nhất.",
            "Quay lưng về phía Mặt Trời. Không nhìn Mặt Trời, cũng không ghé mắt nhìn qua lỗ.",
            "Giơ tấm bìa thứ nhất lên sao cho nắng đi qua vai bạn rồi lọt qua lỗ.",
            "Hứng đốm sáng tròn nhỏ trên tấm bìa thứ hai. Đó là hình của Mặt Trời! Khi có nhật thực, đốm sáng sẽ khuyết một miếng.",
          ],
        },
      },
      adult: {
        title: "Nhật thực: sự trùng hợp có lịch hẹn",
        dek: "Mặt Trăng nhỏ hơn Mặt Trời 400 lần nhưng cũng gần hơn 400 lần. Nhờ vậy mới có nhật thực toàn phần.",
        body: "Nhật thực là lúc một chiếc bóng rơi xuống Trái Đất. Muốn vậy phải đúng kỳ trăng mới, và gần như cùng lúc đó Mặt Trăng phải đi ngang mặt phẳng quỹ đạo của Trái Đất. Quỹ đạo Mặt Trăng nghiêng khoảng năm độ so với mặt phẳng này, nên đa số các tháng bóng của nó đi chệch lên trên hoặc xuống dưới ta. Mỗi năm chỉ có hai giai đoạn thẳng hàng được, gọi là mùa thiên thực.\n\nBạn thấy gì còn tùy bạn đứng ở đâu và Mặt Trăng đang xa hay gần. Trong vùng bóng tối hẹp, Mặt Trời biến mất và vành nhật hoa nhạt hiện ra. Dải này thường rộng chưa đến 160 kilômét. Xung quanh, trên một vùng hàng nghìn kilômét, chỉ thấy nhật thực một phần. Quỹ đạo Mặt Trăng hơi dẹt, nên khi ở gần điểm xa nhất, trông nó quá nhỏ để che hết Mặt Trời. Một vòng sáng còn sót lại, và đó là nhật thực hình khuyên.\n\nCứ khoảng 18 tháng, đâu đó trên Trái Đất lại có nhật thực toàn phần, nhưng trung bình mỗi nơi phải chờ chừng 375 năm. Việt Nam gặp dịp ấy ngày 24 tháng 10 năm 1995, khi dải bóng tối đi qua Phan Thiết và làm trời tối gần hai phút.\n\nXin đừng xem nhẹ chuyện an toàn. Không ai được nhìn Mặt Trời nếu không có kính xem nhật thực hoặc tấm lọc cầm tay đạt tiêu chuẩn quốc tế. Kính râm thông thường dù tối đến đâu cũng không an toàn. Hãy bỏ những chiếc kính bị xước hay rách, và luôn trông chừng trẻ nhỏ. Đừng đeo kính xem nhật thực rồi nhìn qua máy ảnh, ống nhòm hay kính thiên văn, vì ánh sáng hội tụ có thể đốt thủng lớp lọc. Hộp chiếu qua lỗ kim, dùng khi quay lưng về phía Mặt Trời, là một cách thay thế rất tốt.",
        keyTakeaways: ["Nhật thực cần có trăng mới và Mặt Trăng phải đi ngang mặt phẳng quỹ đạo Trái Đất.", "Nhật thực toàn phần, một phần hay hình khuyên tùy vào chỗ đứng và khoảng cách tới Mặt Trăng.", "Không ai được nhìn Mặt Trời nếu thiếu kính xem nhật thực đạt chuẩn. Kính râm hay kính xước đều không an toàn."],
        didYouKnow: "Từ thế kỷ 4 trước Công nguyên, các nhà thiên văn Trung Quốc đã bắt đầu dự đoán nhật thực.",
        quiz: {
          question: "Vì sao có lúc là nhật thực hình khuyên chứ không phải toàn phần?",
          choices: ["Vì nó xảy ra vào ban đêm", "Vì bóng Trái Đất che Mặt Trăng", "Vì Mặt Trăng đang ở xa ta hơn"],
          correctIndex: 2,
          explanation: "Mặt Trăng ở xa thì trông nhỏ hơn, nên vẫn còn một vòng Mặt Trời sáng. Suốt thời gian đó phải dùng kính xem nhật thực.",
        },
        previewQuestion: "Khoảng 18 tháng lại có một lần nhật thực toàn phần. Sao ít người được thấy đến vậy?",
      },
      deep_dive: {
        title: "Nón bóng, giao điểm và nhịp hẹn của nhật thực",
        dek: "Hình học của nhật thực đủ đơn giản để dự báo trước hàng trăm năm, nhưng nhịp quay không đều của Trái Đất khiến ta khó nói chính xác nơi nào sẽ thấy.",
        body: "Vùng bóng tối của Mặt Trăng là một hình nón thuôn dần, và chóp nón vươn tới gần đúng khoảng cách của Trái Đất. Sự khớp nhau sít sao này quyết định mọi điều còn lại. Khi Mặt Trăng đủ gần, hình nón chạm mặt đất và ta có nhật thực toàn phần. Khi Mặt Trăng ở gần viễn điểm, tức điểm xa nhất, hình nón kết thúc trước khi tới mặt đất. Người đứng trong vùng phía sau chóp nón sẽ thấy nhật thực hình khuyên. Hiếm hơn, vì mặt đất cong, cùng một lần nhật thực có nơi thấy toàn phần, nơi khác lại thấy hình khuyên. Đó là nhật thực lai.\n\nTrên mặt đất, vùng bóng tối thường rộng 100 đến 160 kilômét, còn vùng nửa tối trải hơn 6.000 kilômét. Mặt Trăng chuyển động trên quỹ đạo, kéo chiếc bóng quét qua Trái Đất trong vài giờ. Trái Đất tự quay cũng mang người quan sát đi gần như cùng chiều, nên thời gian bị che kín kéo dài thêm, nhất là ở gần xích đạo. Trong thời đại của chúng ta, giới hạn lý thuyết là hơn bảy phút rưỡi một chút.\n\nNhật thực xảy ra ở gần các giao điểm, tức hai điểm mà quỹ đạo nghiêng của Mặt Trăng cắt mặt phẳng hoàng đạo. Khoảng sáu tháng một lần, Mặt Trời lại đi qua một giao điểm, nên mỗi năm có hai mùa thiên thực. Sau 18 năm và chừng 11 ngày, gọi là một chu kỳ saros, Mặt Trời, Mặt Trăng và giao điểm trở lại vị trí gần như cũ. Một lần nhật thực tương tự sẽ xảy ra, nhưng Trái Đất đã quay thêm khoảng một phần ba ngày, nên dải bóng tối dịch đi chừng một phần ba vòng địa cầu.\n\nBiết trước một lần nhật thực xa xôi sẽ xảy ra thì dễ hơn biết nó xảy ra ở đâu. Trái Đất đang quay chậm dần, mà lại chậm không đều. Nhờ các ghi chép nhật thực thời xưa, các nhà nghiên cứu lần ngược lại được độ dài của ngày đã thay đổi thế nào.\n\nNhật thực còn giúp ích cho vật lý Mặt Trời. Khi đĩa sáng bị che, các nhà khoa học nghiên cứu được phần trong của vành nhật hoa. Nơi đây nóng tới khoảng 2 triệu °C, nóng hơn hẳn bề mặt chỉ 5.500 °C, và nguyên nhân vẫn đang được tìm hiểu.\n\nDù hiểu biết đến đâu, quy tắc an toàn vẫn không đổi. Không ai được nhìn Mặt Trời nếu không có kính xem nhật thực đạt chuẩn hoặc tấm lọc tương đương. Kính thiên văn, máy ảnh và ống nhòm phải có kính lọc Mặt Trời chuyên dụng gắn ở phía trước. Thiếu kính lọc này, mắt có thể bị tổn thương nặng ngay tức khắc.",
        keyTakeaways: ["Chóp nón bóng tối nằm gần sát khoảng cách của Trái Đất, nên chênh lệch nhỏ cũng đủ đổi từ toàn phần sang hình khuyên.", "Các giao điểm tạo nên mùa thiên thực, còn chu kỳ saros đưa những lần nhật thực giống nhau trở lại sau khoảng 18 năm.", "Không ai được nhìn Mặt Trời nếu thiếu kính xem nhật thực đạt chuẩn, và ống kính phải có kính lọc gắn phía trước."],
        didYouKnow: "Năm 1973, một nhóm quan sát trên máy bay Concorde đã bay theo bóng Mặt Trăng và kéo dài thời gian nhật thực toàn phần lên khoảng 74 phút.",
        quiz: {
          question: "Vì sao khó nói chính xác nơi sẽ thấy một lần nhật thực ở tương lai rất xa?",
          choices: ["Mặt Trời di chuyển lung tung", "Trái Đất quay chậm dần không đều", "Quỹ đạo Mặt Trăng không hề nghiêng"],
          correctIndex: 1,
          explanation: "Những thay đổi nhỏ trong nhịp quay của Trái Đất cộng dồn lại, nên không chắc kinh độ nào sẽ nằm dưới chiếc bóng.",
        },
        previewQuestion: "Một ghi chép cổ về lúc trời tối cho ta biết ngày xưa Trái Đất quay nhanh thế nào bằng cách nào?",
        openQuestions: [
          "Điều gì làm vành nhật hoa nóng hơn bề mặt Mặt Trời đến thế?",
          "Các ghi chép nhật thực cổ cho biết thay đổi trong nhịp quay của Trái Đất chính xác đến mức nào?",
          "Các loài vật cảm nhận và phản ứng ra sao khi trời đột ngột tối lại?",
        ],
      },
    },
  },
});
