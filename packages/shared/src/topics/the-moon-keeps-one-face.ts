import { defineCoreTopic, svg } from "../define.ts";

export const theMoonKeepsOneFace = defineCoreTopic({
  slug: "the-moon-keeps-one-face",
  category: "space",
  illustrationSvg: svg(
    `<circle cx="230" cy="100" r="54" fill="#E8E4D9"/>
     <circle cx="214" cy="86" r="10" fill="#C9C2B2"/>
     <circle cx="248" cy="118" r="14" fill="#C9C2B2"/>
     <circle cx="70" cy="100" r="28" fill="#3A7CA5"/>
     <circle cx="62" cy="92" r="8" fill="#7CB518"/>
     <path d="M98 100 H176" stroke="#F4F1EA" stroke-width="2" stroke-dasharray="6 6"/>`,
    "#0E1A2B",
  ),
  content: {
    en: {
      kids: {
        title: "Why do we always see the same face of the Moon?",
        dek: "The Moon spins once each time it circles Earth.",
        body: "The Moon does spin. It just spins at a special pace. It turns once on its axis in the same time it takes to go once around Earth.\n\nThat matching spin keeps one side facing us. People call it tidal locking. The far side is not dark forever. It gets sunlight too. We simply cannot see it from Earth.",
        keyTakeaways: [
          "The Moon does rotate.",
          "One spin takes as long as one orbit.",
          "The far side still gets daylight.",
        ],
        didYouKnow: "The first photos of the Moon's far side came from a spacecraft in 1959.",
        quiz: {
          question: "Why do we see only one face of the Moon from Earth?",
          choices: [
            "The Moon never spins",
            "The Moon spins once per orbit, so one side stays toward Earth",
            "The far side is always in darkness",
          ],
          correctIndex: 1,
          explanation: "Tidal locking matches the Moon's rotation period to its orbital period.",
        },
      },
      explorer: {
        title: "Tidal locking of the Moon",
        dek: "Earth's gravity raised tides in the young Moon and slowed its spin.",
        body: "Long ago the Moon rotated faster. Earth's gravity stretched the Moon into a slight bulge. Because the Moon was spinning, that bulge was dragged out of line. Earth's pull on the offset bulge acted like a brake.\n\nOver a huge span of time the spin slowed until one rotation matched one orbit. After that, the same hemisphere faced Earth. The Moon still wobbles a little, a motion called libration, so we actually see a bit more than half of its surface over time.\n\nThe far side is not the dark side. Day and night sweep across the whole Moon as it orbits.",
        keyTakeaways: [
          "Tidal friction slowed the Moon's early spin.",
          "A locked Moon keeps one hemisphere toward Earth.",
          "Libration lets us see slightly more than 50 percent of the surface.",
        ],
        didYouKnow: "Many moons in the solar system are tidally locked to their planets.",
        quiz: {
          question: "What is libration?",
          choices: [
            "The Moon turning inside out",
            "A slight wobble that reveals a bit more of the lunar surface",
            "The Moon stopping its orbit",
          ],
          correctIndex: 1,
          explanation: "Libration is an apparent wobble that lets Earth see slightly more than half the Moon.",
        },
      },
      adult: {
        title: "Why the Moon shows one face",
        dek: "Tidal torques synchronized the Moon's spin with its orbit.",
        body: "The Moon is in synchronous rotation. Its sidereal rotation period equals its orbital period, about 27.3 days. That is why one hemisphere faces Earth on average.\n\nThe lock is a fossil of tidal evolution. Earth raised tides in the solid Moon. Internal friction dissipated energy and torqued the spin toward the lowest-energy synchronous state. Earth's own rotation is still slowing for a related reason, and the Moon is slowly receding.\n\nBecause the orbit is elliptical and tilted, the Moon's orbital speed and viewing angle vary. Those librations reveal about 59 percent of the surface over time, not a strict 50 percent. The far side remains hidden from any single Earth viewpoint, which is why spacecraft had to go there to map it.",
        keyTakeaways: [
          "Synchronous rotation matches spin period to orbital period.",
          "Tidal dissipation drove the Moon into that lock.",
          "Libration exposes about 59 percent of the lunar surface from Earth.",
        ],
        didYouKnow: "The far side has a thicker crust and fewer dark maria than the near side.",
        quiz: {
          question: "About how much of the Moon can Earth observers see over time?",
          choices: ["Exactly 50 percent", "About 59 percent", "The entire surface"],
          correctIndex: 1,
          explanation: "Libration lets observers see roughly 59 percent of the lunar surface.",
        },
      },
      deep_dive: {
        title: "Tidal evolution and spin-orbit resonance",
        dek: "How dissipation, torque, and orbital eccentricity produce a 1:1 lock.",
        body: "A satellite with a permanent quadrupole feels a tidal torque when its spin is not aligned with the tide raised by the planet. Dissipation, often parameterized by a quality factor Q and Love number k2, lets the bulge lag or lead. The torque drives the spin toward a resonance. For a low-eccentricity orbit the end state is 1:1 synchronous rotation.\n\nThe Moon's current state is a Cassini state, with the spin axis, orbit normal, and ecliptic normal arranged in a stable geometry. Higher-order librations remain. Capture into the resonance depended on the early magma ocean, recession rate, and Earth's own tidal response.\n\nThe same physics locks many exoplanet candidates close to their stars, with climate consequences. For the Moon, laser ranging still measures recession of a few centimeters per year, the ongoing signature of Earth-Moon tidal exchange.",
        keyTakeaways: [
          "Tidal torque plus dissipation drive spin toward resonance.",
          "The Moon occupies a Cassini state, not a perfectly frozen pose.",
          "Lunar laser ranging still tracks tidal recession.",
        ],
        didYouKnow: "Apollo astronauts left retroreflectors that labs still ping with lasers to measure the Earth-Moon distance.",
        quiz: {
          question: "What end state does tidal evolution favor for a low-eccentricity moon?",
          choices: [
            "No rotation at all",
            "1:1 synchronous rotation",
            "Rotation faster than the orbit forever",
          ],
          correctIndex: 1,
          explanation: "Tidal dissipation drives a low-eccentricity satellite into 1:1 spin-orbit lock.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao ta luôn thấy một mặt của Mặt Trăng?",
        dek: "Mặt Trăng tự quay một vòng mỗi lần đi hết một vòng quanh Trái Đất.",
        body: "Mặt Trăng vẫn tự quay. Nó chỉ quay với nhịp đặc biệt. Nó xoay một vòng quanh trục đúng bằng thời gian đi một vòng quanh Trái Đất.\n\nNhịp khớp ấy giữ một phía luôn hướng về chúng ta. Người ta gọi đó là khóa thủy triều. Mặt xa không tối mãi. Nó cũng nhận ánh nắng. Chỉ là từ Trái Đất ta không nhìn thấy.",
        keyTakeaways: [
          "Mặt Trăng vẫn tự quay.",
          "Một vòng tự quay kéo dài bằng một vòng quỹ đạo.",
          "Mặt xa vẫn có ban ngày.",
        ],
        didYouKnow: "Ảnh đầu tiên về mặt xa của Mặt Trăng đến từ tàu vũ trụ năm 1959.",
        quiz: {
          question: "Vì sao từ Trái Đất ta chỉ thấy một mặt của Mặt Trăng?",
          choices: [
            "Mặt Trăng không bao giờ tự quay",
            "Mặt Trăng quay một vòng mỗi quỹ đạo nên một phía luôn hướng về Trái Đất",
            "Mặt xa luôn nằm trong bóng tối",
          ],
          correctIndex: 1,
          explanation: "Khóa thủy triều khớp chu kỳ tự quay của Mặt Trăng với chu kỳ quỹ đạo.",
        },
      },
      explorer: {
        title: "Khóa thủy triều của Mặt Trăng",
        dek: "Hấp dẫn Trái Đất từng nâng thủy triều trên Mặt Trăng trẻ và hãm vòng quay.",
        body: "Ngày xưa Mặt Trăng quay nhanh hơn. Hấp dẫn Trái Đất kéo Mặt Trăng thành một chỗ phình nhẹ. Vì Mặt Trăng đang quay, chỗ phình bị kéo lệch. Lực hút của Trái Đất lên chỗ phình lệch ấy như một cái phanh.\n\nQua thời gian rất dài, vòng quay chậm lại đến khi một vòng tự quay khớp một vòng quỹ đạo. Từ đó một bán cầu luôn hướng về Trái Đất. Mặt Trăng vẫn lắc nhẹ, gọi là bình động, nên theo thời gian ta thấy hơn một nửa bề mặt một chút.\n\nMặt xa không phải mặt tối. Ngày và đêm quét qua cả Mặt Trăng khi nó đi trên quỹ đạo.",
        keyTakeaways: [
          "Ma sát thủy triều hãm vòng quay sớm của Mặt Trăng.",
          "Mặt Trăng bị khóa giữ một bán cầu hướng về Trái Đất.",
          "Bình động cho ta thấy hơn 50 phần trăm bề mặt một chút.",
        ],
        didYouKnow: "Nhiều vệ tinh trong hệ Mặt Trời bị khóa thủy triều với hành tinh của chúng.",
        quiz: {
          question: "Bình động là gì?",
          choices: [
            "Mặt Trăng lộn từ trong ra ngoài",
            "Một cú lắc nhẹ để lộ thêm một phần bề mặt Mặt Trăng",
            "Mặt Trăng dừng quỹ đạo",
          ],
          correctIndex: 1,
          explanation: "Bình động là chuyển động lắc biểu kiến giúp Trái Đất thấy hơn một nửa Mặt Trăng một chút.",
        },
      },
      adult: {
        title: "Vì sao Mặt Trăng chỉ khoe một mặt",
        dek: "Mô men thủy triều đồng bộ vòng quay của Mặt Trăng với quỹ đạo.",
        body: "Mặt Trăng đang quay đồng bộ. Chu kỳ tự quay theo sao bằng chu kỳ quỹ đạo, khoảng 27,3 ngày. Vì thế trung bình một bán cầu hướng về Trái Đất.\n\nKhóa này là hóa thạch của tiến hóa thủy triều. Trái Đất nâng thủy triều trong lòng Mặt Trăng rắn. Ma sát bên trong tiêu tán năng lượng và tạo mô men đưa vòng quay về trạng thái đồng bộ năng lượng thấp nhất. Vòng quay của chính Trái Đất vẫn đang chậm lại vì lý do liên quan, và Mặt Trăng đang lùi xa dần.\n\nVì quỹ đạo elip và nghiêng, tốc độ quỹ đạo và góc nhìn thay đổi. Các bình động ấy để lộ khoảng 59 phần trăm bề mặt theo thời gian, không phải đúng 50 phần trăm. Mặt xa vẫn khuất với một điểm nhìn trên Trái Đất, nên tàu vũ trụ phải tới đó mới lập bản đồ được.",
        keyTakeaways: [
          "Quay đồng bộ khớp chu kỳ tự quay với chu kỳ quỹ đạo.",
          "Tiêu tán thủy triều đưa Mặt Trăng vào khóa ấy.",
          "Bình động để lộ khoảng 59 phần trăm bề mặt Mặt Trăng từ Trái Đất.",
        ],
        didYouKnow: "Mặt xa có vỏ dày hơn và ít biển tối hơn mặt gần.",
        quiz: {
          question: "Theo thời gian, người quan sát trên Trái Đất thấy khoảng bao nhiêu phần Mặt Trăng?",
          choices: ["Đúng 50 phần trăm", "Khoảng 59 phần trăm", "Toàn bộ bề mặt"],
          correctIndex: 1,
          explanation: "Bình động cho phép thấy khoảng 59 phần trăm bề mặt Mặt Trăng.",
        },
      },
      deep_dive: {
        title: "Tiến hóa thủy triều và cộng hưởng quay-quỹ đạo",
        dek: "Tiêu tán, mô men, và độ lệch tâm tạo khóa 1:1 thế nào.",
        body: "Một vệ tinh có tứ cực vĩnh cửu chịu mô men thủy triều khi vòng quay không thẳng với thủy triều do hành tinh nâng lên. Tiêu tán, thường tham số hóa bằng hệ số chất lượng Q và số Love k2, cho chỗ phình trễ hoặc sớm. Mô men đưa vòng quay về một cộng hưởng. Với quỹ đạo lệch tâm thấp, trạng thái cuối là quay đồng bộ 1:1.\n\nTrạng thái hiện tại của Mặt Trăng là trạng thái Cassini, với trục quay, pháp tuyến quỹ đạo và pháp tuyến hoàng đạo xếp trong một hình học ổn định. Bình động bậc cao vẫn còn. Việc bị bắt vào cộng hưởng phụ thuộc đại dương magma sớm, tốc độ lùi xa, và đáp ứng thủy triều của chính Trái Đất.\n\nCùng vật lý ấy khóa nhiều ứng viên ngoại hành tinh sát sao chủ, kèm hệ quả khí hậu. Với Mặt Trăng, đo laser vẫn thấy nó lùi vài centimet mỗi năm, dấu vết đang diễn ra của trao đổi thủy triều Trái Đất-Mặt Trăng.",
        keyTakeaways: [
          "Mô men thủy triều cộng tiêu tán đưa vòng quay về cộng hưởng.",
          "Mặt Trăng ở trạng thái Cassini, không phải một tư thế đóng băng hoàn hảo.",
          "Đo laser Mặt Trăng vẫn theo dõi sự lùi xa do thủy triều.",
        ],
        didYouKnow: "Phi hành gia Apollo để lại gương phản xạ mà các phòng thí nghiệm vẫn chiếu laser để đo khoảng cách Trái Đất-Mặt Trăng.",
        quiz: {
          question: "Tiến hóa thủy triều ưu tiên trạng thái cuối nào cho vệ tinh lệch tâm thấp?",
          choices: [
            "Không tự quay nữa",
            "Quay đồng bộ 1:1",
            "Quay nhanh hơn quỹ đạo mãi mãi",
          ],
          correctIndex: 1,
          explanation: "Tiêu tán thủy triều đưa vệ tinh lệch tâm thấp vào khóa quay-quỹ đạo 1:1.",
        },
      },
    },
  },
});
