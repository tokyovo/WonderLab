import { defineCoreTopic, svg } from "../define.ts";

export const timeNearBlackHoles = defineCoreTopic({
  slug: "time-near-black-holes",
  category: "space",
  illustrationSvg: svg(
    `<circle cx="160" cy="100" r="38" fill="#0B0B12"/>
     <circle cx="160" cy="100" r="52" fill="none" stroke="#F4A261" stroke-width="8" opacity="0.9"/>
     <circle cx="160" cy="100" r="70" fill="none" stroke="#E9C46A" stroke-width="3" opacity="0.5"/>
     <circle cx="48" cy="40" r="2" fill="#fff"/>
     <circle cx="280" cy="50" r="1.5" fill="#fff"/>
     <circle cx="250" cy="160" r="2" fill="#fff"/>
     <circle cx="70" cy="150" r="1.5" fill="#fff"/>`,
    "#12141F",
  ),
  content: {
    en: {
      kids: {
        title: "Why does time slow near a black hole?",
        dek: "A black hole bends space and time so much that clocks near it tick slower.",
        body: "A black hole is a place where gravity is extremely strong. Gravity does not only pull on things. It also changes how time flows.\n\nIf you could hover near a black hole, your clock would tick more slowly than a clock far away. To a friend waiting far from the black hole, you would seem to move in slow motion. You would not feel slow yourself. Your clock would just disagree with theirs.",
        keyTakeaways: [
          "Black holes have extremely strong gravity.",
          "Strong gravity makes clocks tick more slowly.",
          "People far away see the slower clock, even if you feel normal.",
        ],
        didYouKnow: "GPS satellites have to correct their clocks because gravity is weaker farther from Earth.",
        quiz: {
          question: "What happens to a clock closer to a black hole?",
          choices: [
            "It ticks faster than a faraway clock",
            "It ticks more slowly than a faraway clock",
            "It stops being a clock",
          ],
          correctIndex: 1,
          explanation: "Stronger gravity slows the passage of time compared with a weaker gravitational field.",
        },
      },
      explorer: {
        title: "Gravitational time dilation",
        dek: "Clocks deeper in a gravity well run slow compared with distant clocks.",
        body: "Einstein's general relativity treats gravity as curved spacetime. Near a massive object, time runs more slowly relative to a distant observer. This is gravitational time dilation.\n\nA black hole is an extreme case. The event horizon is the boundary where escape becomes impossible. Just outside it, the time dilation becomes huge. Light climbing away loses energy and is redshifted. A distant viewer never quite sees an infalling clock cross the horizon. The signals arrive later and later, stretched and dimmed.\n\nThe falling astronaut's own clock keeps normal time for them. Time dilation is a comparison between clocks, not a feeling that your seconds have become sticky.",
        keyTakeaways: [
          "General relativity links gravity to curved spacetime.",
          "Deeper gravity wells slow clocks relative to distant ones.",
          "The falling observer does not feel their own time as abnormal.",
        ],
        didYouKnow: "In the film Interstellar, one hour on a planet near a black hole equals seven years far away.",
        quiz: {
          question: "What is gravitational time dilation?",
          choices: [
            "Clocks run slow in stronger gravity compared with distant clocks",
            "Time always speeds up near mass",
            "Only mechanical clocks are affected",
          ],
          correctIndex: 0,
          explanation: "A clock deeper in a gravitational field ticks more slowly relative to a distant clock.",
        },
      },
      adult: {
        title: "Time slows near black holes",
        dek: "Gravitational time dilation is a measured effect of curved spacetime.",
        body: "In general relativity, gravity is geometry. Mass and energy curve spacetime, and how fast a clock runs depends on where it sits in that curved spacetime. Near Earth the effect is tiny but real. Atomic clocks at different altitudes tick at different rates, and satellite navigation must correct for it.\n\nNear a black hole the same rule becomes dramatic. For a non-rotating black hole, the Schwarzschild time dilation factor depends on how close you are to the horizon. As the radial coordinate approaches the horizon, a hovering clock appears to freeze from far away. Crossing the horizon is uneventful for a freely falling observer in their own proper time, yet no signal from inside reaches the outside.\n\nRotation and charge change the metric, but the core idea remains. Strong gravity redshifts light and slows clocks relative to infinity.",
        keyTakeaways: [
          "Clock rates depend on gravitational potential.",
          "Horizon physics makes distant observers see infalling clocks freeze and redshift.",
          "Proper time for a free-falling observer stays finite through the horizon.",
        ],
        didYouKnow: "In 1960 Pound and Rebka published a measurement of gravitational redshift made in a Harvard tower.",
        quiz: {
          question: "Why must GPS correct satellite clocks?",
          choices: [
            "Satellites move through thicker air",
            "Weaker gravity and orbital speed change clock rates relative to Earth",
            "Space dust magnetizes quartz",
          ],
          correctIndex: 1,
          explanation: "Both gravitational and special-relativistic effects shift satellite clock rates.",
        },
      },
      deep_dive: {
        title: "Metrics, horizons, and proper time",
        dek: "Schwarzschild geometry, redshift, and what a falling clock actually records.",
        body: "The Schwarzschild metric gives the proper time of a static observer as dτ = dt √(1 - 2GM/rc²). The coordinate time t is the time of a distant observer. As r approaches the horizon radius 2GM/c², dτ/dt goes to zero for that static observer, which cannot actually hover at the horizon because the required acceleration diverges.\n\nA freely falling clock follows a geodesic. Its proper time to the horizon from outside is finite. The infinite stretching seen from afar is about the redshift and travel time of outgoing signals, not about the infaller experiencing infinite duration.\n\nGravitational redshift of light follows the same factor. Frequency ratios between emission and reception encode the potential difference. Rotating Kerr black holes add frame dragging and an ergosphere, but horizon redshift remains. Observationally, iron lines from accretion disks and Event Horizon Telescope images probe this strong-field regime.",
        keyTakeaways: [
          "Static Schwarzschild clocks tick as √(1 - 2GM/rc²) relative to infinity.",
          "Infalling proper time to the horizon is finite.",
          "Redshift of escaping light is the observational twin of time dilation.",
        ],
        didYouKnow: "The Schwarzschild radius of the Sun is about 3 kilometers, far inside the real solar surface.",
        quiz: {
          question: "For a freely falling observer, the proper time to cross the horizon is",
          choices: [
            "Infinite",
            "Finite",
            "Undefined because clocks stop existing",
          ],
          correctIndex: 1,
          explanation: "The infaller reaches the horizon in finite proper time. Distant observers see signals infinitely delayed.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao thời gian chậm lại gần hố đen?",
        dek: "Hố đen bẻ cong không gian và thời gian mạnh đến mức đồng hồ ở gần nó chạy chậm hơn.",
        body: "Hố đen là nơi lực hấp dẫn cực mạnh. Hấp dẫn không chỉ kéo đồ vật. Nó còn đổi cách thời gian trôi.\n\nNếu bạn lơ lửng gần một hố đen, đồng hồ của bạn sẽ chạy chậm hơn đồng hồ ở xa. Với người bạn đứng xa hố đen, bạn trông như đang chuyển động chậm. Bản thân bạn không thấy mình chậm. Chỉ là đồng hồ hai bên không còn khớp nhau.",
        keyTakeaways: [
          "Hố đen có lực hấp dẫn cực mạnh.",
          "Hấp dẫn mạnh làm đồng hồ chạy chậm hơn.",
          "Người ở xa thấy đồng hồ chậm, dù bạn vẫn thấy mình bình thường.",
        ],
        didYouKnow: "Vệ tinh GPS phải chỉnh đồng hồ vì hấp dẫn yếu hơn khi ở xa Trái Đất.",
        quiz: {
          question: "Điều gì xảy ra với đồng hồ ở gần hố đen hơn?",
          choices: [
            "Nó chạy nhanh hơn đồng hồ ở xa",
            "Nó chạy chậm hơn đồng hồ ở xa",
            "Nó không còn là đồng hồ nữa",
          ],
          correctIndex: 1,
          explanation: "Hấp dẫn mạnh hơn làm thời gian trôi chậm hơn so với nơi hấp dẫn yếu.",
        },
      },
      explorer: {
        title: "Giãn thời gian do hấp dẫn",
        dek: "Đồng hồ sâu trong giếng hấp dẫn chạy chậm so với đồng hồ ở xa.",
        body: "Thuyết tương đối rộng của Einstein xem hấp dẫn là không-thời gian bị cong. Gần một vật khối lượng lớn, thời gian trôi chậm hơn so với người quan sát ở xa. Đó là giãn thời gian do hấp dẫn.\n\nHố đen là trường hợp cực đoan. Chân trời sự kiện là ranh giới mà việc thoát ra trở nên bất khả. Ngay bên ngoài đó, độ giãn thời gian trở nên khổng lồ. Ánh sáng leo ra mất năng lượng và bị dịch đỏ. Người ở xa không bao giờ thật sự thấy đồng hồ đang rơi cắt qua chân trời. Tín hiệu đến muộn dần, bị kéo dài và mờ đi.\n\nĐồng hồ của phi hành gia đang rơi vẫn chạy bình thường với chính họ. Giãn thời gian là sự so sánh giữa các đồng hồ, không phải cảm giác giây của bạn bị dính lại.",
        keyTakeaways: [
          "Tương đối rộng gắn hấp dẫn với không-thời gian cong.",
          "Giếng hấp dẫn sâu hơn làm đồng hồ chậm so với đồng hồ ở xa.",
          "Người đang rơi không thấy thời gian của mình bất thường.",
        ],
        didYouKnow: "Trong phim Interstellar, một giờ trên hành tinh gần hố đen bằng bảy năm ở nơi xa.",
        quiz: {
          question: "Giãn thời gian do hấp dẫn là gì?",
          choices: [
            "Đồng hồ chạy chậm trong hấp dẫn mạnh hơn so với đồng hồ ở xa",
            "Thời gian luôn nhanh hơn khi gần khối lượng",
            "Chỉ đồng hồ cơ mới bị ảnh hưởng",
          ],
          correctIndex: 0,
          explanation: "Đồng hồ sâu hơn trong trường hấp dẫn chạy chậm hơn so với đồng hồ ở xa.",
        },
      },
      adult: {
        title: "Thời gian chậm lại gần hố đen",
        dek: "Giãn thời gian do hấp dẫn là hiệu ứng đã đo được của không-thời gian cong.",
        body: "Trong tương đối rộng, hấp dẫn là hình học. Khối lượng và năng lượng làm cong không-thời gian, và nhịp đồng hồ phụ thuộc vị trí của nó trong không-thời gian cong ấy. Gần Trái Đất hiệu ứng rất nhỏ nhưng có thật. Đồng hồ nguyên tử ở độ cao khác nhau chạy khác nhịp, và định vị vệ tinh phải hiệu chỉnh.\n\nGần hố đen cùng quy tắc ấy trở nên dữ dội. Với hố đen không quay, hệ số giãn thời gian Schwarzschild phụ thuộc khoảng cách tới chân trời. Khi tọa độ bán kính tiến tới chân trời, đồng hồ đứng yên trông như đóng băng với người ở xa. Việc cắt chân trời lại êm với người rơi tự do theo thời gian riêng của họ, nhưng không tín hiệu nào từ bên trong ra được bên ngoài.\n\nQuay và điện tích đổi metric, nhưng ý cốt lõi vẫn vậy. Hấp dẫn mạnh dịch đỏ ánh sáng và làm chậm đồng hồ so với vô cực.",
        keyTakeaways: [
          "Nhịp đồng hồ phụ thuộc thế hấp dẫn.",
          "Vật lý chân trời khiến người ở xa thấy đồng hồ đang rơi như đóng băng và dịch đỏ.",
          "Thời gian riêng của người rơi tự do vẫn hữu hạn khi qua chân trời.",
        ],
        didYouKnow: "Năm 1960, Pound và Rebka công bố phép đo dịch đỏ hấp dẫn thực hiện trong một tòa tháp ở Đại học Harvard.",
        quiz: {
          question: "Vì sao GPS phải chỉnh đồng hồ vệ tinh?",
          choices: [
            "Vệ tinh bay qua không khí đặc hơn",
            "Hấp dẫn yếu hơn và tốc độ quỹ đạo đổi nhịp đồng hồ so với mặt đất",
            "Bụi vũ trụ từ hóa thạch anh",
          ],
          correctIndex: 1,
          explanation: "Cả hiệu ứng hấp dẫn lẫn tương đối hẹp đều làm lệch nhịp đồng hồ vệ tinh.",
        },
      },
      deep_dive: {
        title: "Metric, chân trời, và thời gian riêng",
        dek: "Hình học Schwarzschild, dịch đỏ, và đồng hồ đang rơi thật sự ghi gì.",
        body: "Metric Schwarzschild cho thời gian riêng của người quan sát tĩnh là dτ = dt √(1 - 2GM/rc²). Thời gian tọa độ t là thời gian của người ở xa. Khi r tiến tới bán kính chân trời 2GM/c², dτ/dt tiến về 0 với người tĩnh ấy, người vốn không thể đứng yên tại chân trời vì gia tốc cần thiết phân kỳ.\n\nĐồng hồ rơi tự do đi theo geodesic. Thời gian riêng tới chân trời từ bên ngoài là hữu hạn. Sự kéo dài vô hạn nhìn từ xa thuộc về dịch đỏ và thời gian truyền của tín hiệu đi ra, không phải người rơi trải qua khoảng thời gian vô hạn.\n\nDịch đỏ hấp dẫn của ánh sáng theo cùng hệ số. Tỉ số tần số giữa lúc phát và lúc nhận mã hóa hiệu thế. Hố đen Kerr quay thêm kéo hệ quy chiếu và vùng ergosphere, nhưng dịch đỏ chân trời vẫn còn. Về quan sát, vạch sắt từ đĩa bồi tụ và ảnh Event Horizon Telescope thăm dò chế độ trường mạnh này.",
        keyTakeaways: [
          "Đồng hồ Schwarzschild tĩnh chạy theo √(1 - 2GM/rc²) so với vô cực.",
          "Thời gian riêng khi rơi tới chân trời là hữu hạn.",
          "Dịch đỏ của ánh sáng thoát ra là cặp song sinh quan sát của giãn thời gian.",
        ],
        didYouKnow: "Bán kính Schwarzschild của Mặt Trời khoảng 3 km, nằm sâu bên trong bề mặt thật.",
        quiz: {
          question: "Với người rơi tự do, thời gian riêng để cắt chân trời là",
          choices: [
            "Vô hạn",
            "Hữu hạn",
            "Không xác định vì đồng hồ ngừng tồn tại",
          ],
          correctIndex: 1,
          explanation: "Người rơi tới chân trời trong thời gian riêng hữu hạn. Người ở xa thấy tín hiệu bị trì hoãn vô hạn.",
        },
      },
    },
  },
});
