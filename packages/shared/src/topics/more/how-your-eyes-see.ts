import { defineTopic, svg } from "../../define.ts";

export const howYourEyesSee = defineTopic({
  slug: "how-your-eyes-see",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="28" cy="28" r="15" fill="#FFD166"/><path d="M28 6 L28 1 M28 50 L28 55 M6 28 L1 28 M50 28 L55 28 M12 12 L8 8 M44 12 L48 8 M12 44 L8 48" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/>
     <path d="M0 154 Q60 142 130 164 Q220 188 320 176 L320 200 L0 200 Z" fill="#8CC97B"/>
     <path d="M42 156 L45 112 L53 112 L56 156 Z" fill="#8A5A3B"/><path d="M47 126 L36 114" stroke="#8A5A3B" stroke-width="4" stroke-linecap="round"/>
     <circle cx="49" cy="84" r="24" fill="#3E9B4F"/><circle cx="30" cy="98" r="15" fill="#4CB060"/><circle cx="68" cy="98" r="15" fill="#348543"/><circle cx="42" cy="78" r="9" fill="#5FC272" opacity="0.7"/>
     <g fill="#E63946"><circle cx="34" cy="98" r="3.4"/><circle cx="56" cy="78" r="3.4"/><circle cx="66" cy="100" r="3.4"/><circle cx="46" cy="96" r="3.4"/></g>
     <path d="M270 114 Q296 118 320 136 L320 158 Q290 142 264 136 Z" fill="#F2C14E"/><path d="M272 122 Q298 126 320 143 M268 129 Q294 134 320 151" fill="none" stroke="#D99A20" stroke-width="1.6"/>
     <circle cx="206" cy="100" r="76" fill="#fff" stroke="#E9C9C0" stroke-width="5"/>
     <path d="M168 40 A71 71 0 1 1 168 160" fill="none" stroke="#E4572E" stroke-width="7"/>
     <path d="M172 45 A65 65 0 1 1 172 155" fill="none" stroke="#FFC9A3" stroke-width="5"/>
     <circle cx="206" cy="100" r="61" fill="#EAF6FF"/>
     <path d="M150 56 Q108 100 150 144 Q142 122 142 100 Q142 78 150 56 Z" fill="#BFE6FA" stroke="#6BB8DC" stroke-width="2.6"/>
     <path d="M150 58 L163 84 L156 87 Q148 74 146 64 Z M150 142 L163 116 L156 113 Q148 126 146 136 Z" fill="#7A4FA3"/>
     <ellipse cx="172" cy="100" rx="11" ry="25" fill="#9BD5F2" stroke="#4A9CC7" stroke-width="2.4"/><path d="M168 84 Q164 98 167 112" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>
     <path d="M166 76 L172 74 L160 66 M166 124 L172 126 L160 134" fill="none" stroke="#C98BB9" stroke-width="3" stroke-linecap="round"/>
     <path d="M49 60 L136 88 L172 96 L270 122" fill="none" stroke="#F4A000" stroke-width="2.6"/><path d="M49 154 L136 112 L172 104 L270 78" fill="none" stroke="#2D6CDF" stroke-width="2.6"/>
     <path d="M88 67 L98 76 L86 78 Z" fill="#F4A000"/><path d="M90 128 L101 129 L95 138 Z" fill="#2D6CDF"/>
     <g transform="translate(262 100) rotate(180) scale(0.42)"><path d="M-6 50 L-3 8 L4 8 L7 50 Z" fill="#8A5A3B"/><circle cx="0" cy="-18" r="24" fill="#3E9B4F"/><circle cx="-18" cy="-4" r="15" fill="#4CB060"/><circle cx="18" cy="-4" r="15" fill="#348543"/><g fill="#E63946"><circle cx="-14" cy="-4" r="4.4"/><circle cx="8" cy="-24" r="4.4"/><circle cx="17" cy="-2" r="4.4"/></g></g>`,
    "#CFEBF7",
  ),
  relatedSlugs: ["how-rainbows-form", "why-the-sky-is-blue", "how-chameleons-change-color"],
  vocabulary: [
    {
      id: "pupil",
      term: { en: "pupil", vi: "đồng tử (con ngươi)" },
      explanation: { en: "The opening in the middle of the iris that lets light into the eye. It looks black.", vi: "Lỗ ở giữa mống mắt cho ánh sáng đi vào mắt. Nhìn từ ngoài, nó có màu đen." },
    },
    {
      id: "iris",
      term: { en: "iris", vi: "mống mắt" },
      explanation: { en: "The colored ring of the eye. It opens and closes the pupil.", vi: "Vòng có màu của mắt. Nó làm đồng tử mở ra hay khép lại." },
    },
    {
      id: "cornea",
      term: { en: "cornea", vi: "giác mạc" },
      explanation: { en: "The clear, curved front of the eye. It does most of the bending of light.", vi: "Lớp trong suốt, cong ở phía trước mắt. Nó làm phần lớn việc bẻ cong ánh sáng." },
    },
    {
      id: "retina",
      term: { en: "retina", vi: "võng mạc (màng lưới)" },
      explanation: { en: "The layer at the back of the eye that catches light and turns it into signals.", vi: "Lớp ở đáy mắt đón ánh sáng và biến nó thành tín hiệu." },
    },
    {
      id: "rods-and-cones",
      term: { en: "rods and cones", vi: "tế bào que và tế bào nón" },
      explanation: { en: "The light-catching cells of the retina. Rods work in dim light, and cones see color.", vi: "Các tế bào bắt ánh sáng ở võng mạc. Tế bào que làm việc khi ánh sáng yếu, tế bào nón nhìn màu." },
    },
  ],
  mythReality: {
    en: { myth: "Your eyes send out rays that touch things.", reality: "Some thinkers in ancient Greece believed this. In fact, light travels the other way. It comes from a lamp or the Sun, bounces off things and enters your eyes. With no light at all, you see nothing." },
    vi: { myth: "Mắt phát ra những tia chạm vào đồ vật.", reality: "Vài nhà tư tưởng Hy Lạp cổ đại từng tin như vậy. Thật ra ánh sáng đi chiều ngược lại. Nó đến từ đèn hoặc Mặt Trời, bật khỏi đồ vật rồi vào mắt ta. Không có chút ánh sáng nào thì ta chẳng thấy gì." },
  },
  prediction: {
    en: {
      question: "Guess first: how does the picture at the back of your eye look?",
      choices: ["Upside down", "The same way up as the real thing", "Only black and white"],
      correctIndex: 0,
      explanation: "Light rays cross on their way through the eye, so the picture lands upside down. Your brain makes sense of it.",
    },
    vi: {
      question: "Đoán trước nhé: bức hình ở đáy mắt trông thế nào?",
      choices: ["Lộn ngược", "Đúng chiều như vật thật", "Chỉ có đen và trắng"],
      correctIndex: 0,
      explanation: "Các tia sáng bắt chéo nhau khi đi qua mắt, nên bức hình bị lộn ngược. Não sẽ hiểu lại cho đúng.",
    },
  },
  coReadPrompts: {
    en: ["Look at each other's eyes in bright light and in dim light. What changes?", "What colors can you still tell apart in a nearly dark room?", "If you could borrow an animal's eyes for a day, which animal would you pick?"],
    vi: ["Nhìn vào mắt nhau ở chỗ sáng rồi chỗ hơi tối. Điều gì thay đổi?", "Trong căn phòng gần tối hẳn, con còn phân biệt được màu nào?", "Nếu được mượn mắt của một con vật trong một ngày, con chọn con nào?"],
  },
  content: {
    en: {
      kids: {
        title: "How do your eyes see?",
        dek: "Light goes in through a little hole, and your brain tells you what it is.",
        body: "Look in a mirror. See the black dot in your eye? It's a hole! It's called the pupil, and light goes in through it.\n\nIn bright light, the hole gets small. In the dark, it opens wide to let in more light.\n\nInside, a clear lens helps to make a tiny picture at the back of your eye. The picture is upside down! Your eye sends it to your brain, and your brain says, “That's a tree!”",
        keyTakeaways: ["The pupil is a hole that lets in light.", "It gets small in bright light and big in the dark.", "Your eyes and your brain work together to see."],
        didYouKnow: "When it is almost dark, you can still see shapes, but colors fade to gray.",
        quiz: {
          question: "What does your pupil do in a dark room?",
          choices: ["It turns blue", "It closes tight", "It opens wide"],
          correctIndex: 2,
          explanation: "A wide pupil lets in more of the little light there is.",
        },
        previewQuestion: "Guess: what is the black dot in your eye?",
        tryAtHome: {
          title: "Watch the window move",
          materials: ["A mirror", "A room with a lamp", "A grown-up"],
          steps: ["Stand near a mirror with the lamp on. Look at your black dots.", "Cover both eyes with your hands and count to 20.", "Take your hands away and look quickly. Did the dots shrink?", "Never look at the Sun, and never shine a light into your eyes."],
        },
      },
      explorer: {
        title: "A camera with a very clever helper",
        dek: "Your eye controls the light, focuses it and turns it into signals. Your brain does the rest.",
        body: "Light bounces off a tree and heads for your eye. First it meets the cornea, a clear dome that does most of the bending. Then it passes through the pupil. The colored iris sets the size of this hole. At 8 millimeters wide, a pupil lets in 16 times as much light as at 2 millimeters.\n\nNext, the lens fine-tunes the focus. A small muscle makes it thicker for near things and lets it flatten for far ones. A small upside-down picture lands on the retina at the back.\n\nTwo kinds of cells catch the light there. Cones see color but need bright light. Rods work in dim light but can't tell colors apart. They turn light into electrical signals, which travel along the optic nerve to your brain. Your brain does the last step: seeing.",
        keyTakeaways: ["The cornea and the lens bend light to make a sharp picture.", "Cones see color, and rods work in dim light.", "The retina turns light into signals for the brain."],
        didYouKnow: "Each eye has a blind spot, where the optic nerve leaves the eye. You rarely notice it.",
        quiz: {
          question: "Why do colors fade when it is nearly dark?",
          choices: ["Things lose their paint at night", "The cones need more light than there is", "The lens turns gray"],
          correctIndex: 1,
          explanation: "In dim light only the rods work well, and rods can't tell colors apart.",
        },
        previewQuestion: "Why do you see shapes but not colors in a dark room?",
        tryAtHome: {
          title: "Find your blind spot",
          materials: ["A sheet of paper", "A pen"],
          steps: ["Draw a small cross on the left and a black dot about 8 cm to its right.", "Hold the paper at arm's length. Cover your left eye and look only at the cross.", "Keep looking at the cross and slowly bring the paper closer.", "At one distance the dot disappears! Its image has landed on your blind spot. Keep moving and it comes back."],
        },
      },
      adult: {
        title: "Seeing is a team effort between eye and brain",
        dek: "The eye bends, measures and converts light. What you experience is the brain's interpretation.",
        body: "The eye forms an image in two stages. The cornea provides about two-thirds of the focusing power, because light changes speed most sharply when it passes from air into the eye. The lens supplies the rest, and it can adjust. To focus on a page, a ring of muscle lets the lens become thicker. To look at the horizon, it relaxes. With age the lens stiffens, which is why many people need reading glasses from middle age on.\n\nBetween cornea and lens sits the iris, which sets the size of the pupil. The width may range from about 2 to 8 millimeters. Because light enters through an area, that is a sixteenfold change. It is useful but modest: the brightest light we can see is around ten billion times stronger than the faintest. Most of the adjustment happens in the retina, where cells change their sensitivity over several minutes.\n\nThe retina holds two main kinds of light-catching cells. Cones provide color and fine detail in good light. They are packed most densely at the fovea, the small spot you point at whatever you are looking at. Rods respond to very faint light but carry no color information.\n\nThe image on the retina is upside down, and it has a gap where the optic nerve leaves the eye. You notice neither. The brain does not look at that picture. It uses the signals to build a stable, upright scene.",
        keyTakeaways: ["The cornea does most of the focusing, and the lens adjusts it.", "The pupil handles only a small part of the eye's adjustment to light.", "The brain builds the scene from signals, not from a finished picture."],
        didYouKnow: "In the 11th century, Ibn al-Haytham used experiments to argue that we see because light enters the eye.",
        quiz: {
          question: "Which part of the eye provides most of its focusing power?",
          choices: ["The iris", "The cornea", "The retina"],
          correctIndex: 1,
          explanation: "Light bends most as it passes from air into the cornea, which gives about two-thirds of the power.",
        },
        previewQuestion: "How much of your adjustment to the dark is due to the pupil?",
      },
      deep_dive: {
        title: "From photon to perception",
        dek: "The optics of the eye are fairly simple. The range of light it handles, and what the retina does next, are not.",
        body: "Treat the cornea and lens as one thin lens about 2 centimeters in front of the retina. Focusing on distant objects then takes a power of about 50 diopters, and focusing at 25 centimeters takes about 54. The eye does this without moving the lens forward or backward, as a camera would. It changes the curve of the lens instead. The needed increase, about 8 percent, is within easy reach of the young, but it shrinks with age.\n\nThe pupil controls area, so the light admitted rises with the square of its diameter. Going from 2 to 8 millimeters gives a factor of 16. The full range of human vision covers a factor of about ten billion. Pupil size must therefore be a small contributor. The rest comes from having two receptor systems and from chemical adaptation within them.\n\nThose receptors are specialized. Rods contain rhodopsin, most sensitive near 498 nanometers, and a single photon can change the output of a cell connected to a rod. Cones contain one of three pigments, with peaks near 420, 534 and 564 nanometers. No single cone reports a color. Color comes from comparing the activity of the three types, so different mixtures of light can look the same if they excite the cones equally. Screens rely on exactly this.\n\nProcessing starts before signals leave the eye. Receptors pass information to bipolar cells and then to ganglion cells, with other cells comparing neighboring points along the way. At the fovea, one cone may have nearly a private line to a ganglion cell, which preserves detail. Toward the edges many receptors share one, which improves sensitivity but costs sharpness. The fibers of the ganglion cells run across the inner surface of the retina and leave together as the optic nerve. Where they exit there are no receptors, which creates the blind spot.\n\nIn the lab here, brightness is multiplied by pupil width squared. That relationship is real. The score, and the limits for “too dark” and “dazzling,” are made up for the game.",
        keyTakeaways: ["Light admitted grows with the square of the pupil's width.", "Color comes from comparing three types of cone.", "Fovea and periphery trade sharpness against sensitivity."],
        didYouKnow: "In the human eye, light passes through several layers of nerve cells before it reaches the rods and cones.",
        quiz: {
          question: "Why can two different mixtures of light look like the same color?",
          choices: ["They excite the three cone types by the same amounts", "The brain picks a color at random", "Rods mix the colors together"],
          correctIndex: 0,
          explanation: "The brain has only the three cone signals to compare. If those match, the colors look identical.",
        },
        previewQuestion: "If the pupil gives a factor of 16, where does the rest of the range come from?",
        openQuestions: ["How does the brain combine quick eye movements into one steady scene?", "How exactly does the brain fill in the blind spot?", "How closely does one person's experience of a color match another's?"],
      },
    },
    vi: {
      kids: {
        title: "Mắt con nhìn thấy bằng cách nào?",
        dek: "Ánh sáng chui qua một cái lỗ nhỏ, rồi não nói cho con biết đó là gì.",
        body: "Con soi gương đi. Thấy chấm đen trong mắt không? Đó là một cái lỗ đấy! Nó tên là đồng tử, còn gọi là con ngươi. Ánh sáng đi vào mắt qua lỗ này.\n\nChỗ sáng, lỗ thu nhỏ lại. Chỗ tối, lỗ mở thật to để đón thêm ánh sáng.\n\nBên trong mắt có một thấu kính trong suốt, giúp tạo ra bức hình tí hon ở đáy mắt. Bức hình ấy lộn ngược! Mắt gửi nó lên não, và não bảo: “Cái cây đấy!”",
        keyTakeaways: ["Đồng tử là cái lỗ cho ánh sáng đi vào mắt.", "Chỗ sáng nó nhỏ lại, chỗ tối nó to ra.", "Mắt và não cùng làm việc để con nhìn thấy."],
        didYouKnow: "Khi trời gần tối hẳn, con vẫn thấy hình dáng đồ vật, nhưng màu sắc nhạt dần thành xám.",
        quiz: {
          question: "Trong phòng tối, đồng tử của con làm gì?",
          choices: ["Chuyển sang màu xanh", "Đóng kín lại", "Mở thật to"],
          correctIndex: 2,
          explanation: "Đồng tử mở to thì đón được nhiều hơn chút ánh sáng ít ỏi trong phòng.",
        },
        previewQuestion: "Đoán xem: chấm đen trong mắt con là gì?",
        tryAtHome: {
          title: "Xem ô cửa sổ chuyển động",
          materials: ["Một chiếc gương", "Căn phòng có đèn", "Một người lớn"],
          steps: ["Bật đèn, đứng gần gương và nhìn hai chấm đen trong mắt.", "Lấy tay che cả hai mắt rồi đếm đến 20.", "Bỏ tay ra và nhìn thật nhanh. Hai chấm đen có nhỏ lại không?", "Đừng bao giờ nhìn thẳng Mặt Trời hay chiếu đèn vào mắt nhé."],
        },
      },
      explorer: {
        title: "Chiếc máy ảnh có trợ lý siêu thông minh",
        dek: "Mắt chỉnh lượng ánh sáng, làm hình rõ nét và biến nó thành tín hiệu. Phần còn lại là của não.",
        body: "Ánh sáng bật khỏi một cái cây và bay về phía mắt bạn. Trước hết nó gặp giác mạc, lớp vòm trong suốt làm phần lớn việc bẻ cong ánh sáng. Rồi nó đi qua đồng tử. Mống mắt, tức vòng có màu, quyết định lỗ này to hay nhỏ. Khi rộng 8 milimét, đồng tử cho lượng ánh sáng đi vào gấp 16 lần lúc rộng 2 milimét.\n\nTiếp theo, thủy tinh thể chỉnh cho hình rõ nét. Một cơ nhỏ giúp nó dày lên khi nhìn gần và dẹt lại khi nhìn xa. Một bức hình nhỏ, lộn ngược hiện lên võng mạc ở đáy mắt.\n\nỞ đó có hai loại tế bào bắt ánh sáng. Tế bào nón nhìn được màu nhưng cần nhiều ánh sáng. Tế bào que làm việc được khi ánh sáng yếu nhưng không phân biệt được màu. Chúng biến ánh sáng thành tín hiệu điện, đi theo dây thần kinh thị giác lên não. Não làm bước cuối cùng: nhìn thấy.",
        keyTakeaways: ["Giác mạc và thủy tinh thể bẻ cong ánh sáng để tạo hình rõ nét.", "Tế bào nón nhìn màu, tế bào que làm việc khi ánh sáng yếu.", "Võng mạc biến ánh sáng thành tín hiệu gửi lên não."],
        didYouKnow: "Mỗi mắt có một điểm mù, nơi dây thần kinh thị giác đi ra khỏi mắt. Bạn hiếm khi nhận ra nó.",
        quiz: {
          question: "Vì sao trời gần tối thì màu sắc nhạt đi?",
          choices: ["Vì ban đêm đồ vật mất màu sơn", "Vì tế bào nón cần nhiều ánh sáng hơn thế", "Vì thủy tinh thể chuyển sang màu xám"],
          correctIndex: 1,
          explanation: "Khi ánh sáng yếu, chỉ có tế bào que làm việc tốt, mà chúng không phân biệt được màu.",
        },
        previewQuestion: "Vì sao trong phòng tối, bạn thấy hình dáng mà không thấy màu?",
        tryAtHome: {
          title: "Tìm điểm mù của bạn",
          materials: ["Một tờ giấy", "Một cây bút"],
          steps: ["Vẽ một dấu cộng nhỏ ở bên trái, rồi vẽ một chấm đen cách nó khoảng 8 cm về bên phải.", "Cầm tờ giấy xa hết tầm tay. Che mắt trái và chỉ nhìn vào dấu cộng.", "Vẫn nhìn dấu cộng, từ từ đưa tờ giấy lại gần.", "Đến một khoảng cách nào đó, chấm đen biến mất! Hình của nó đã rơi đúng vào điểm mù. Đưa giấy lại gần nữa, nó sẽ hiện ra."],
        },
      },
      adult: {
        title: "Nhìn là việc chung của mắt và não",
        dek: "Mắt bẻ cong, đo lường và chuyển đổi ánh sáng. Điều bạn trải nghiệm là cách não diễn giải.",
        body: "Mắt tạo hình qua hai chặng. Giác mạc đảm nhận khoảng hai phần ba khả năng hội tụ, vì tốc độ ánh sáng thay đổi nhiều nhất khi đi từ không khí vào mắt. Thủy tinh thể lo phần còn lại và có thể điều chỉnh. Khi ta nhìn trang sách, một vòng cơ giúp thủy tinh thể dày lên. Khi ta nhìn ra chân trời, nó thả lỏng. Tuổi càng cao, thủy tinh thể càng cứng, nên từ tuổi trung niên nhiều người cần kính đọc sách.\n\nNằm giữa giác mạc và thủy tinh thể là mống mắt, bộ phận chỉnh độ rộng đồng tử. Độ rộng ấy có thể đi từ khoảng 2 đến 8 milimét. Ánh sáng đi qua cả một diện tích, nên như thế là thay đổi 16 lần. Con số ấy có ích nhưng khá khiêm tốn: ánh sáng mạnh nhất ta nhìn được gấp khoảng mười tỉ lần ánh sáng yếu nhất. Phần lớn sự điều chỉnh diễn ra ở võng mạc, nơi các tế bào thay đổi độ nhạy trong nhiều phút.\n\nVõng mạc có hai loại tế bào bắt ánh sáng chính. Tế bào nón cho ta màu sắc và chi tiết khi đủ sáng. Chúng dày đặc nhất ở hố trung tâm, điểm nhỏ mà ta hướng vào bất cứ thứ gì đang nhìn. Tế bào que phản ứng với ánh sáng rất yếu nhưng không mang thông tin về màu.\n\nHình trên võng mạc bị lộn ngược và có một khoảng trống ở chỗ dây thần kinh thị giác đi ra. Ta chẳng nhận thấy cả hai điều đó. Não không ngồi xem bức hình ấy. Nó dùng các tín hiệu để dựng nên một khung cảnh ổn định và đúng chiều.",
        keyTakeaways: ["Giác mạc làm phần lớn việc hội tụ, thủy tinh thể điều chỉnh thêm.", "Đồng tử chỉ góp một phần nhỏ trong việc mắt thích nghi với ánh sáng.", "Não dựng khung cảnh từ các tín hiệu, chứ không nhận một bức hình có sẵn."],
        didYouKnow: "Vào thế kỷ 11, Ibn al-Haytham đã dùng thí nghiệm để lập luận rằng ta nhìn thấy nhờ ánh sáng đi vào mắt.",
        quiz: {
          question: "Bộ phận nào của mắt đảm nhận phần lớn khả năng hội tụ?",
          choices: ["Mống mắt", "Giác mạc", "Võng mạc"],
          correctIndex: 1,
          explanation: "Ánh sáng bị bẻ cong nhiều nhất khi đi từ không khí vào giác mạc, nơi đóng góp khoảng hai phần ba khả năng hội tụ.",
        },
        previewQuestion: "Khi mắt quen dần với bóng tối, đồng tử góp bao nhiêu phần?",
      },
      deep_dive: {
        title: "Từ hạt ánh sáng đến tri giác",
        dek: "Phần quang học của mắt khá đơn giản. Dải ánh sáng mà mắt xử lý, và những gì võng mạc làm sau đó, thì không.",
        body: "Hãy coi giác mạc và thủy tinh thể là một thấu kính mỏng nằm trước võng mạc khoảng 2 centimét. Khi đó, để nhìn rõ vật ở xa cần độ tụ khoảng 50 điốp, còn để nhìn rõ vật cách 25 centimét cần khoảng 54. Mắt làm việc này mà không đẩy thấu kính tới lui như máy ảnh. Nó thay đổi độ cong của thủy tinh thể. Mức tăng cần thiết, khoảng 8%, nằm trong tầm tay của người trẻ, nhưng khả năng ấy giảm dần theo tuổi.\n\nĐồng tử điều chỉnh diện tích, nên lượng ánh sáng đi vào tăng theo bình phương đường kính. Từ 2 lên 8 milimét là tăng 16 lần. Toàn bộ dải nhìn của con người trải rộng khoảng mười tỉ lần. Vậy kích thước đồng tử chỉ có thể đóng góp một phần nhỏ. Phần còn lại đến từ việc mắt có hai hệ tế bào cảm quang và từ sự thích nghi hóa học bên trong chúng.\n\nCác tế bào ấy có chuyên môn riêng. Tế bào que chứa rhodopsin, nhạy nhất ở gần 498 nanomét, và chỉ một photon cũng có thể làm thay đổi tín hiệu của tế bào nối với nó. Mỗi tế bào nón chứa một trong ba sắc tố, với đỉnh nhạy ở gần 420, 534 và 564 nanomét. Không tế bào nón nào tự nó báo được màu. Màu sắc có được nhờ so sánh hoạt động của cả ba loại, nên những hỗn hợp ánh sáng khác nhau vẫn có thể trông giống hệt nếu chúng kích thích các tế bào nón như nhau. Màn hình hoạt động chính nhờ điều này.\n\nViệc xử lý bắt đầu trước khi tín hiệu rời mắt. Tế bào cảm quang chuyển thông tin cho tế bào lưỡng cực rồi đến tế bào hạch, trong khi những tế bào khác so sánh các điểm lân cận. Ở hố trung tâm, một tế bào nón gần như có đường dây riêng tới một tế bào hạch, nhờ đó giữ được chi tiết. Càng ra rìa, càng nhiều tế bào cảm quang dùng chung một đường, nhạy hơn nhưng kém nét hơn. Sợi của các tế bào hạch chạy trên mặt trong võng mạc rồi cùng đi ra thành dây thần kinh thị giác. Chỗ chúng đi ra không có tế bào cảm quang, vì thế sinh ra điểm mù.\n\nTrong phòng thí nghiệm ở đây, độ sáng được nhân với bình phương độ rộng đồng tử. Mối quan hệ ấy là thật. Còn điểm số cùng các mức “quá tối” và “chói” là do trò chơi đặt ra.",
        keyTakeaways: ["Lượng ánh sáng đi vào tăng theo bình phương độ rộng đồng tử.", "Màu sắc có được nhờ so sánh ba loại tế bào nón.", "Hố trung tâm ưu tiên độ nét, còn vùng rìa ưu tiên độ nhạy."],
        didYouKnow: "Trong mắt người, ánh sáng phải đi qua vài lớp tế bào thần kinh rồi mới tới tế bào que và tế bào nón.",
        quiz: {
          question: "Vì sao hai hỗn hợp ánh sáng khác nhau có thể trông cùng một màu?",
          choices: ["Vì chúng kích thích ba loại tế bào nón ở mức như nhau", "Vì não chọn màu một cách ngẫu nhiên", "Vì tế bào que trộn các màu lại"],
          correctIndex: 0,
          explanation: "Não chỉ có ba tín hiệu từ tế bào nón để so sánh. Nếu chúng khớp nhau, hai màu trông giống hệt.",
        },
        previewQuestion: "Nếu đồng tử chỉ góp 16 lần, phần còn lại của dải sáng đến từ đâu?",
        openQuestions: ["Não ghép những chuyển động rất nhanh của mắt thành một khung cảnh ổn định bằng cách nào?", "Chính xác thì não lấp đầy điểm mù ra sao?", "Trải nghiệm về một màu của người này giống người khác đến mức nào?"],
      },
    },
  },
});
