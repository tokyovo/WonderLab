import { defineCoreTopic, svg } from "../define.ts";

export const timeNearBlackHoles = defineCoreTopic({
  slug: "time-near-black-holes",
  category: "space",
  illustrationSvg: svg(
    `<defs><linearGradient id="time-near-black-holes-disk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".45" stop-color="#FFB347"/><stop offset="1" stop-color="#D1502E"/></linearGradient></defs>
     <circle cx="112" cy="92" r="120" fill="#2B1840" opacity=".55"/><circle cx="112" cy="92" r="86" fill="#4A2148" opacity=".5"/>
     <g fill="#fff"><circle cx="7.8" cy="25.6" r="1.6"/><circle cx="47.9" cy="12.3" r="0.8"/><circle cx="47.6" cy="192.5" r="0.8"/><circle cx="210.6" cy="30.2" r="1.6"/><circle cx="189" cy="26.7" r="1.6"/><circle cx="22.7" cy="13.9" r="1"/><circle cx="265" cy="193.9" r="0.8"/><circle cx="207" cy="64.7" r="1"/><circle cx="308.6" cy="194.8" r="1.2"/><circle cx="13" cy="156.4" r="1.2"/><circle cx="221" cy="22.4" r="1.6"/><circle cx="19.1" cy="141.1" r="1.2"/><circle cx="34.8" cy="192.7" r="0.8"/><circle cx="303.8" cy="42.6" r="1"/><circle cx="250" cy="57.4" r="1.2"/><circle cx="310.2" cy="98.1" r="0.8"/><circle cx="11.7" cy="98" r="1.6"/><circle cx="58.9" cy="12.7" r="0.8"/><circle cx="17.1" cy="132.3" r="1.6"/><circle cx="279.3" cy="43.3" r="1.2"/><circle cx="262.1" cy="10.3" r="1.2"/><circle cx="221.7" cy="74.7" r="1"/><circle cx="24.6" cy="51.8" r="1.6"/><circle cx="52.1" cy="159.2" r="0.8"/><circle cx="310.1" cy="57.2" r="1.2"/><circle cx="240.4" cy="61.7" r="1"/><circle cx="246.5" cy="48.8" r="1"/><circle cx="166" cy="168.8" r="1.2"/><circle cx="70.6" cy="174.2" r="1.6"/><circle cx="19.1" cy="113.6" r="1"/><circle cx="19" cy="187.3" r="1.2"/><circle cx="295.6" cy="47.3" r="1.6"/><circle cx="174.4" cy="18.7" r="1.6"/><circle cx="32" cy="168.9" r="0.8"/><circle cx="296.2" cy="79.3" r="1.2"/><circle cx="197.1" cy="42.8" r="1"/><circle cx="265.7" cy="11.5" r="1.6"/><circle cx="177.5" cy="154.7" r="1.6"/></g>
     <g transform="rotate(-12 112 92)"><circle cx="112" cy="92" r="52" fill="none" stroke="#FFB347" stroke-width="13" opacity=".35"/><circle cx="112" cy="92" r="49" fill="none" stroke="url(#time-near-black-holes-disk)" stroke-width="8"/>
     <ellipse cx="112" cy="94" rx="98" ry="20" fill="#D1502E" opacity=".45"/><ellipse cx="112" cy="94" rx="88" ry="15" fill="url(#time-near-black-holes-disk)"/><circle cx="112" cy="92" r="41" fill="#05050B"/><circle cx="112" cy="92" r="42" fill="none" stroke="#FFF3CF" stroke-width="2"/>
     <path d="M24 94 A88 15 0 0 0 200 94 Q196 90 184 88 Q150 99 112 99 Q74 99 40 88 Q28 90 24 94 Z" fill="url(#time-near-black-holes-disk)"/><path d="M34 98 Q112 116 190 98 M50 96 Q112 108 174 96" stroke="#FFF3CF" stroke-width="1.800" fill="none" opacity=".8"/></g>
     <path d="M178 62 Q222 66 240 88" stroke="#C9D3EA" stroke-width="2" stroke-dasharray="4 5" fill="none"/>
     <g transform="translate(158 48) rotate(-24)"><path d="M-26 -7 L-40 -3 L-26 3 Z" fill="#FFD166"/><path d="M-26 -11 H6 Q24 -9 30 0 Q24 9 6 9 H-26 Z" fill="#F4F1EA"/><path d="M-26 -11 L-34 -21 H-20 L-8 -11 Z M-26 9 L-34 19 H-20 L-8 9 Z" fill="#EF476F"/><path d="M14 -9.500 Q24 -8 30 0 Q24 8 14 9 Z" fill="#EF476F"/><circle cx="1" cy="-1" r="7.500" fill="#4CC9F0" stroke="#7B8AA8" stroke-width="2"/><circle cx="1" cy="0" r="4.200" fill="#D9A06F"/><path d="M-3.500 0 Q-4 -6 1 -5.500 Q6 -6 5.500 0 Q1 -3 -3.500 0 Z" fill="#2B1B17"/></g>
     <circle cx="196" cy="34" r="20" fill="#F4F1EA"/><circle cx="196" cy="34" r="17" fill="#FFFDF6"/><path d="M196 34V20.1A13.9 13.9 0 0 1 203 21.9Z" fill="#EF476F"/><path d="M210.6 34L208.2 34M208.7 41.3L206.6 40.1M203.3 46.7L202.1 44.6M196 48.6L196 46.2M188.7 46.7L189.9 44.6M183.3 41.3L185.4 40.1M181.4 34L183.8 34M183.3 26.7L185.4 27.9M188.7 21.3L189.9 23.4M196 19.4L196 21.8M203.3 21.3L202.1 23.4M208.7 26.7L206.6 27.9" stroke="#1D2338" stroke-width="1.600"/><path d="M196 20.8V34L201.6 24.3" stroke="#1D2338" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="196" cy="34" r="2.500" fill="#1D2338"/>
     <circle cx="256" cy="172" r="66" fill="#74C0FC" opacity=".2"/><circle cx="256" cy="172" r="59" fill="#2E86DE"/><path d="M208 140 Q230 112 262 114 Q296 118 308 146 Q290 160 262 150 Q230 158 208 140 Z M214 172 q18 -8 26 6 q0 16 -12 22 h-20 Z M286 170 q12 -6 22 2 q-2 16 -12 28 h-4 q-12 -14 -6 -30 Z" fill="#58B368"/>
     <g transform="translate(228 126)"><path d="M-14 0 V-15 H14 V0 Z" fill="#F2CC8F"/><path d="M-19 -13 L0 -30 L19 -13 Z" fill="#E07A5F"/><rect x="-4" y="-10" width="8" height="10" fill="#6B4030"/></g>
     <g transform="translate(256 126)"><path d="M-3 -8 V0 M3 -8 V0" stroke="#355070" stroke-width="3.500" stroke-linecap="round"/><path d="M-6.500 -6 Q-7 -21 0 -21 Q7 -21 6.500 -6 Z" fill="#06D6A0"/><path d="M-5 -17 L-12 -27" stroke="#D9A06F" stroke-width="3.500" stroke-linecap="round"/><circle cy="-27" r="6.500" fill="#D9A06F"/><path d="M-6.500 -26 Q-8 -35 0 -34.500 Q8 -35 6.500 -26 Q0 -31 -6.500 -26 Z" fill="#F4F1EA"/><circle cx="-3" cy="-26" r="1" fill="#1D2338"/><circle cx="2" cy="-26" r="1" fill="#1D2338"/><path d="M-3 -23 q2.500 2.500 5 0" stroke="#1D2338" stroke-width="1.200" fill="none"/></g>
     <circle cx="262" cy="60" r="27" fill="#F4F1EA"/><circle cx="262" cy="60" r="24" fill="#FFFDF6"/><path d="M262 60V40.3A19.7 19.7 0 1 1 252.2 43Z" fill="#4CC9F0"/><path d="M282.6 60L279.3 60M279.9 70.3L277 68.6M272.3 77.9L270.6 75M262 80.6L262 77.3M251.7 77.9L253.4 75M244.1 70.3L247 68.6M241.4 60L244.7 60M244.1 49.7L247 51.4M251.7 42.1L253.4 45M262 39.4L262 42.7M272.3 42.1L270.6 45M279.9 49.7L277 51.4" stroke="#1D2338" stroke-width="1.600"/><path d="M262 41.3V60L254.1 46.4" stroke="#1D2338" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="262" cy="60" r="2.500" fill="#1D2338"/>
     <path d="M262 88 V94" stroke="#F4F1EA" stroke-width="3"/>`,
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
