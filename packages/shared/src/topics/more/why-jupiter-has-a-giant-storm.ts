import { defineTopic, svg } from "../../define.ts";

export const whyJupiterHasAGiantStorm = defineTopic({
  slug: "why-jupiter-has-a-giant-storm",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#FFFFFF"><circle cx="16" cy="18" r="1.500"/><circle cx="34" cy="62" r="1.200"/><circle cx="14" cy="112" r="1.500"/><circle cx="30" cy="160" r="1.300"/><circle cx="62" cy="22" r="1.200"/><circle cx="66" cy="184" r="1.500"/><circle cx="20" cy="190" r="1.200"/><circle cx="88" cy="8" r="1.400"/></g>
     <circle cx="222" cy="108" r="132" fill="#F3DDB9"/>
     <path d="M133 11 Q222 -8 311 11 L320 20 V34 Q222 16 113 34 Z" fill="#C9A27A"/>
     <path d="M104 48 Q222 30 320 46 V68 Q222 52 95 72 Z" fill="#B5713F"/>
     <path d="M108 54 q14 -7 26 0 t26 0 t26 -2 t26 0 t26 0 t26 1 t26 1 t26 1" stroke="#E0A06A" stroke-width="4" fill="none" stroke-linecap="round"/>
     <path d="M92 80 Q222 66 320 80 V88 Q222 76 91 90 Z" fill="#E3BD8B"/>
     <path d="M90 104 Q150 96 176 100 Q222 82 272 100 Q300 98 320 104 V166 Q300 160 272 160 Q222 180 176 160 Q140 158 104 168 Z" fill="#C58552"/>
     <path d="M94 114 q20 -6 40 0 t34 -2 M98 150 q20 6 38 0 t32 2 M280 112 q14 -5 40 0 M280 150 q16 5 40 0" stroke="#F3DDB9" stroke-width="4" fill="none" stroke-linecap="round"/>
     <path d="M96 132 q14 -5 28 0 t28 0 M292 131 q12 -5 28 0" stroke="#A2603A" stroke-width="4" fill="none" stroke-linecap="round"/>
     <ellipse cx="224" cy="130" rx="60" ry="37" fill="#F7E6CC"/>
     <ellipse cx="224" cy="130" rx="51" ry="30" fill="#D9552F"/>
     <ellipse cx="224" cy="130" rx="40" ry="22.500" fill="#C23B22"/>
     <path d="M224 130 q8 -5 13 1 q3 9 -13 10 q-23 0 -23 -12 q2 -14 24 -14 q28 1 30 16 q-2 19 -31 20 q-37 -1 -39 -21" stroke="#F2A07B" stroke-width="3.200" fill="none" stroke-linecap="round"/>
     <path d="M270 95 Q224 82 180 95 M187 88 l-8 7 l9 5" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M178 168 Q224 182 268 168 M260 164 l9 4 l-6 8" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M118 190 Q222 181 320 189 V200 H126 Z" fill="#A9714B"/>
     <g fill="#F7E6CC"><ellipse cx="146" cy="193" rx="9" ry="4"/><ellipse cx="290" cy="194" rx="11" ry="4"/><ellipse cx="176" cy="194" rx="6" ry="3"/></g>
     <g transform="translate(46 100)"><circle r="37" fill="none" stroke="#FFFFFF" stroke-width="1.400" stroke-dasharray="3 5" opacity="0.6"/><circle r="33" fill="#2E86DE"/><path d="M-20 -18 q12 -12 26 -6 q8 9 -5 14 q-5 11 -13 9 q-11 -4 -8 -17 Z M6 4 q13 -5 18 4 q-3 14 -14 17 q-9 -8 -4 -21 Z M-24 10 q10 -2 12 7 q-2 9 -6 8 q-8 -6 -6 -15 Z" fill="#58B368"/><path d="M-22 -4 q9 -4 17 0 M4 -24 q8 -2 13 3 M-6 20 q9 -4 16 0" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85"/><path d="M0 -33 A33 33 0 0 0 0 33 A46 46 0 0 1 0 -33 Z" fill="#0B1030" opacity="0.35"/></g>
     <g transform="translate(70 36) rotate(-18)"><rect x="-5" y="-6" width="10" height="12" rx="2" fill="#DDE3EE"/><path d="M-7 0 H-24 M7 0 H24 M0 -8 V-20" stroke="#4C6EF5" stroke-width="6"/><circle r="2.500" fill="#FFD166"/></g>`,
    "#1B1238",
  ),
  relatedSlugs: ["how-typhoons-form", "why-saturn-has-flat-rings", "singing-sand-dunes"],
  vocabulary: [
    {
      id: "great-red-spot",
      term: { en: "Great Red Spot", vi: "Vết Đỏ Lớn" },
      explanation: {
        en: "Jupiter's giant, long-lasting storm. It is an oval of spinning clouds wider than Earth.",
        vi: "Cơn bão khổng lồ kéo dài trên Sao Mộc. Đó là một vùng mây xoáy hình bầu dục, rộng hơn cả Trái Đất.",
      },
    },
    {
      id: "gas-giant",
      term: { en: "gas giant", vi: "hành tinh khí khổng lồ" },
      explanation: {
        en: "A huge planet made mostly of hydrogen and helium, with no solid surface to stand on.",
        vi: "Hành tinh khổng lồ, chủ yếu gồm hydrogen và helium, không có mặt đất rắn để đứng lên.",
      },
    },
    {
      id: "jet-stream",
      term: { en: "jet stream", vi: "dòng tia" },
      explanation: {
        en: "A narrow band of very fast wind. Jupiter has many, blowing east and west.",
        vi: "Dải gió hẹp thổi rất nhanh. Sao Mộc có nhiều dòng tia, thổi về phía đông và phía tây.",
      },
    },
    {
      id: "anticyclone",
      term: { en: "anticyclone", vi: "xoáy nghịch" },
      explanation: {
        en: "A swirl of air around high pressure, turning the opposite way to a typhoon in the same hemisphere.",
        vi: "Vùng khí xoáy quanh tâm áp cao, quay ngược chiều với bão ở cùng bán cầu.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The Great Red Spot has always been there and will never change.",
      reality: "People have watched it without doubt since 1831, and it has been shrinking. Nobody knows whether it will vanish.",
    },
    vi: {
      myth: "Vết Đỏ Lớn lúc nào cũng ở đó và không bao giờ thay đổi.",
      reality: "Ta chỉ biết chắc nó đã được quan sát từ năm 1831, và nó đang nhỏ dần. Chưa ai biết rồi nó có biến mất hay không.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how wide is Jupiter's Great Red Spot?",
      choices: ["As wide as a city", "Wider than Earth", "As wide as a big country"],
      correctIndex: 1,
      explanation: "In 2017 it measured about 16,000 km across, which is 1.3 times as wide as Earth.",
    },
    vi: {
      question: "Đoán trước nhé: Vết Đỏ Lớn trên Sao Mộc rộng bao nhiêu?",
      choices: ["Bằng một thành phố", "Rộng hơn cả Trái Đất", "Bằng một nước lớn"],
      correctIndex: 1,
      explanation: "Năm 2017, nó rộng khoảng 16.000 km, gấp 1,3 lần bề rộng Trái Đất.",
    },
  },
  coReadPrompts: {
    en: [
      "What do storms sound, smell and feel like where we live?",
      "If you could fly over the Great Red Spot, what would you want to look for?",
      "How would you feel if the Red Spot disappeared one day?",
    ],
    vi: [
      "Ở chỗ mình, khi bão đến, con nghe thấy gì, ngửi thấy gì và cảm thấy thế nào?",
      "Nếu được bay ngang Vết Đỏ Lớn, con muốn tìm xem điều gì?",
      "Nếu một ngày Vết Đỏ Lớn biến mất, con sẽ thấy thế nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does Jupiter have a giant storm?",
        dek: "Jupiter's red storm is bigger than Earth, and it has been spinning for a very long time.",
        body: "Jupiter is the biggest planet that goes around our Sun. On it is a huge red spot. That spot is a storm, and it is wider than all of Earth!\n\nOn Earth, a typhoon grows over warm sea. When it moves onto land, it soon gets weak and stops. But Jupiter has no land. It is made of gas and liquid, very deep. So its storm has no ground to slow it down.\n\nStrong winds blow on both sides of the storm. They help it keep turning. People have watched it for almost 200 years!",
        keyTakeaways: ["Jupiter's red spot is a storm wider than Earth.", "Jupiter has no land to slow the storm down.", "Strong winds on both sides help it spin."],
        didYouKnow: "Jupiter is so big that 1,000 Earths could fit inside it.",
        quiz: {
          question: "What does Jupiter not have?",
          choices: ["Solid ground", "Strong winds", "Thick clouds"],
          correctIndex: 0,
          explanation: "Jupiter is made mostly of gas and liquid. There is no land for a storm to hit.",
        },
        previewQuestion: "Guess: how big can a storm get?",
        tryAtHome: {
          title: "A storm in a bowl",
          materials: ["A big round bowl of water", "A spoon", "A pinch of pepper or dried herbs"],
          steps: [
            "Ask a grown-up to help you fill the bowl halfway.",
            "Sprinkle the pepper on top so you can see the water move.",
            "Stir round and round, then lift the spoon out.",
            "Watch your storm. What slows it down in the end?",
          ],
        },
      },
      explorer: {
        title: "The storm that never hits land",
        dek: "No ground below, fast winds on both sides, and a planet that spins in ten hours.",
        body: "The Great Red Spot is an oval storm in Jupiter's southern half. In 2017 it was about 16,000 kilometers wide, or 1.3 times the width of Earth. Winds near its edge blow at more than 400 kilometers per hour.\n\nWhy does it last? First, Jupiter has no solid surface. On Earth, a typhoon loses its warm ocean when it reaches land, and the ground rubs against its winds. Jupiter's storms never meet land.\n\nSecond, Jupiter spins once in about 10 hours. The fast spin helps shape its winds into long bands that flow east and west. The Great Red Spot sits between two of these streams. They blow in opposite directions along its edges and keep it rolling.\n\nThe storm has changed, though. More than a hundred years ago it was about three Earths wide. It has been shrinking, and scientists are not sure what will happen next. They do not know for certain what makes it red, either.",
        keyTakeaways: ["The Great Red Spot was 1.3 times as wide as Earth in 2017.", "With no solid surface, Jupiter has nothing to drag on the storm from below.", "The storm turns between two winds that blow in opposite directions."],
        didYouKnow: "NASA's Juno spacecraft found that the storm reaches hundreds of kilometers below the cloud tops.",
        quiz: {
          question: "What do the winds on either side of the Great Red Spot do?",
          choices: ["They both blow straight up", "They blow in the same direction and carry it away", "They blow in opposite directions and help it turn"],
          correctIndex: 2,
          explanation: "One stream flows east and the other west, so the storm rolls between them.",
        },
        previewQuestion: "A typhoon on Earth lasts days or weeks. What is different on Jupiter?",
        tryAtHome: {
          title: "Roll a storm between two winds",
          materials: ["A pencil or a round marker", "Two sheets of card"],
          steps: [
            "Lay the pencil flat between the two sheets of card, like a sandwich.",
            "Slide the top card left and the bottom card right. The pencil spins in place.",
            "Now slide both cards the same way. What changes?",
            "The cards are Jupiter's winds, and the pencil is the storm.",
          ],
        },
      },
      adult: {
        title: "Why Jupiter's Great Red Spot has lasted so long",
        dek: "It has no coast to cross and no ground to rub against. Even so, it is shrinking.",
        body: "Typhoons are heat engines that run on warm seawater. Cut the supply, or drag the winds across land, and they weaken within days. Jupiter offers no such ending. Beneath its clouds is no solid surface, only hydrogen and helium that grow denser with depth.\n\nThe Great Red Spot is also a different kind of storm. A typhoon spins around low pressure. The Red Spot is an anticyclone, which turns around high pressure. It is held in place by the planet's jet streams, with an eastward one to its south and a strong westward one to its north. It takes several days to turn once.\n\nNASA's Juno spacecraft has measured how deep it goes. Microwave and gravity data suggest a depth of roughly 300 to 500 kilometers below the cloud tops. That is far deeper than any weather on Earth, but shallow next to the storm's width. The jet streams around it reach much deeper, to about 3,000 kilometers.\n\nHow old is it? Astronomers have followed the present spot since 1831. A dark spot was also reported from 1665 to 1713, but nobody recorded one for more than a century after that. A 2024 study concluded that the earlier spot was probably a different storm.\n\nThe spot was once about 40,000 kilometers long. By 2017 it was down to about 16,000. Some researchers wonder if it could break up within decades. Others think that the cloud cover is shrinking more than the storm underneath. The cause of its red color is still being tested in laboratories.",
        keyTakeaways: ["The spot is an anticyclone held between two opposite jet streams.", "Juno data suggest it reaches roughly 300 to 500 kilometers down.", "It has been followed since 1831 and has shrunk a great deal."],
        didYouKnow: "The spot's cloud tops stand about 8 kilometers above the clouds around it.",
        quiz: {
          question: "How does the Great Red Spot differ from a typhoon?",
          choices: ["It has no wind at all, only color", "It turns around high pressure", "It stays over warm seawater"],
          correctIndex: 1,
          explanation: "It is an anticyclone, while typhoons are cyclones around low pressure.",
        },
        previewQuestion: "Is today's Great Red Spot the same one astronomers saw in the 1600s?",
      },
      deep_dive: {
        title: "Inside a long-lived vortex",
        dek: "A lack of friction is only part of the answer. The spot must also be fed, and its roots are only now being measured.",
        body: "A vortex with no ground beneath it still loses energy. It gives off heat to space, mixes with the gas around it and sends out waves. Without supply, the Great Red Spot should fade far sooner than it has. Several sources have been proposed: the jet streams beside it, gas that rises and sinks through the storm, and smaller storms that drift into it. Their shares are still debated.\n\nThe setting matters. Jupiter rotates in 9.9 hours, and strong rotation organizes its winds into alternating bands. At about 22 degrees south, the spot lies between a modest eastward jet on its southern side and a very strong westward jet to the north. In the Southern Hemisphere an anticyclone turns counterclockwise, so the vortex rotates the same way as the shear, which may help it last. The jets also keep the spot's latitude nearly fixed, while its longitude drifts freely.\n\nIts vertical structure was mostly guesswork until Juno. The microwave radiometer senses heat from different depths. It found the spot colder than its surroundings at the top and warmer at the bottom, with a signal reaching more than 300 kilometers down. The gravity team tracked Juno's speed to about 0.01 millimeters per second as it passed over the storm. The result set a limit of about 500 kilometers. The surrounding jets reach some 3,000 kilometers, so the storm floats like a thin pancake within much deeper currents.\n\nThe history is less certain than many books say. Continuous records began in 1878, after about 60 observations from 1831 onward. The spot seen by Cassini and others between 1665 and 1713 was followed by a long silence. The 2024 study judged it to be a different vortex that had vanished.\n\nThe color is also unsettled. One idea, supported by laboratory tests, is that ultraviolet sunlight acts on ammonium hydrosulfide and acetylene high in the clouds and leaves reddish products, a kind of sunburn.\n\nThe spot's length has shrunk by more than half since the late 1800s. If the trend continued in a straight line, it would become circular around 2040. Whether the vortex itself is dying, or only its cloud cap, is one of the main questions for observers today.",
        keyTakeaways: ["The spot turns with the shear of the jets, which may help sustain it.", "Radiometer and gravity data limit its depth to roughly 300 to 500 kilometers.", "Its age, color and future all remain open to debate."],
        didYouKnow: "In late 1800s drawings the spot was about 40,000 km long, room enough for three Earths side by side.",
        quiz: {
          question: "What did Juno's gravity measurements show about the Great Red Spot?",
          choices: ["It goes down no more than about 500 km", "It reaches Jupiter's core", "It is only one cloud layer thick"],
          correctIndex: 0,
          explanation: "The gravity signal limits its depth to about 500 km, far shallower than the jets around it.",
        },
        previewQuestion: "How do you measure the depth of a storm no probe has ever entered?",
        openQuestions: [
          "How much of the spot's energy comes from jet shear, and how much from swallowed storms?",
          "What chemicals make the clouds red?",
          "Will the Great Red Spot settle at a smaller size or break apart?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao Sao Mộc có cơn bão khổng lồ?",
        dek: "Cơn bão đỏ trên Sao Mộc to hơn cả Trái Đất, và nó đã xoáy từ rất lâu rồi.",
        body: "Sao Mộc là hành tinh lớn nhất quay quanh Mặt Trời của chúng ta. Trên đó có một vết đỏ khổng lồ. Vết đỏ ấy là một cơn bão, rộng hơn cả Trái Đất!\n\nỞ Trái Đất, bão lớn lên trên mặt biển ấm. Khi vào đất liền, bão yếu dần rồi tan. Nhưng Sao Mộc không có đất liền. Nó toàn khí và chất lỏng, sâu thăm thẳm. Vì thế cơn bão ở đó không gặp mặt đất nào cản lại.\n\nHai bên cơn bão lại có gió thổi rất mạnh, giúp nó xoáy mãi. Con người đã ngắm cơn bão này gần 200 năm rồi đấy!",
        keyTakeaways: ["Vết đỏ trên Sao Mộc là cơn bão rộng hơn Trái Đất.", "Sao Mộc không có đất liền để cản bão.", "Gió mạnh hai bên giúp bão xoáy mãi."],
        didYouKnow: "Sao Mộc to đến mức chứa được 1.000 Trái Đất bên trong.",
        quiz: {
          question: "Sao Mộc không có thứ gì?",
          choices: ["Mặt đất rắn", "Gió thật mạnh", "Những đám mây"],
          correctIndex: 0,
          explanation: "Sao Mộc chủ yếu là khí và chất lỏng. Ở đó không có đất liền cho bão đổ bộ.",
        },
        previewQuestion: "Đoán xem: một cơn bão có thể to đến đâu?",
        tryAtHome: {
          title: "Cơn bão trong bát nước",
          materials: ["Một bát nước tròn, to", "Một chiếc thìa", "Một nhúm hạt tiêu xay hoặc lá khô vụn"],
          steps: [
            "Nhờ người lớn giúp bạn đổ nước đến nửa bát.",
            "Rắc hạt tiêu lên mặt nước để thấy nước chuyển động.",
            "Khuấy tròn thật đều, rồi nhấc thìa ra.",
            "Ngắm cơn bão của bạn. Cuối cùng, điều gì làm nó chậm lại?",
          ],
        },
      },
      explorer: {
        title: "Cơn bão không bao giờ gặp đất liền",
        dek: "Bên dưới không có mặt đất, hai bên có gió mạnh, và cả hành tinh quay một vòng chỉ mất mười giờ.",
        body: "Vết Đỏ Lớn là một cơn bão hình bầu dục ở nửa phía nam Sao Mộc. Năm 2017, nó rộng khoảng 16.000 kilômét, gấp 1,3 lần Trái Đất. Gió gần rìa bão thổi hơn 400 kilômét mỗi giờ.\n\nVì sao nó sống lâu đến vậy? Thứ nhất, Sao Mộc không có bề mặt rắn. Ở Trái Đất, khi vào đất liền, bão mất nguồn nước biển ấm, gió lại bị mặt đất cản. Bão trên Sao Mộc không bao giờ gặp đất liền.\n\nThứ hai, Sao Mộc quay một vòng chỉ mất khoảng 10 giờ. Vòng quay nhanh góp phần tạo nên những dải gió dài thổi về phía đông và phía tây. Vết Đỏ Lớn nằm giữa hai dải gió như thế. Chúng thổi ngược chiều nhau dọc hai mép bão và giữ cho nó lăn tròn.\n\nTuy vậy, cơn bão cũng thay đổi. Hơn một trăm năm trước, nó rộng bằng khoảng ba Trái Đất. Từ đó nó nhỏ dần, và các nhà khoa học chưa chắc điều gì sẽ xảy ra. Họ cũng chưa biết chắc vì sao nó có màu đỏ.",
        keyTakeaways: ["Năm 2017, Vết Đỏ Lớn rộng gấp 1,3 lần Trái Đất.", "Sao Mộc không có bề mặt rắn, nên không có gì cản bão từ bên dưới.", "Cơn bão xoáy giữa hai dải gió thổi ngược chiều."],
        didYouKnow: "Tàu Juno của NASA phát hiện cơn bão ăn sâu xuống hàng trăm kilômét dưới đỉnh mây.",
        quiz: {
          question: "Gió ở hai bên Vết Đỏ Lớn làm gì?",
          choices: ["Cả hai cùng thổi thẳng lên trên", "Thổi cùng chiều và cuốn nó đi mất", "Thổi ngược chiều, giúp nó xoáy"],
          correctIndex: 2,
          explanation: "Một dải thổi về phía đông, dải kia về phía tây, nên cơn bão lăn tròn ở giữa.",
        },
        previewQuestion: "Bão ở Trái Đất chỉ kéo dài vài ngày hay vài tuần. Trên Sao Mộc có gì khác?",
        tryAtHome: {
          title: "Lăn cơn bão giữa hai luồng gió",
          materials: ["Một cây bút chì hoặc bút tròn", "Hai tấm bìa"],
          steps: [
            "Đặt bút nằm giữa hai tấm bìa, như kẹp bánh mì.",
            "Kéo tấm trên sang trái, tấm dưới sang phải. Cây bút xoay tròn tại chỗ.",
            "Giờ kéo cả hai tấm về cùng một phía. Có gì khác?",
            "Hai tấm bìa là gió trên Sao Mộc, còn cây bút là cơn bão.",
          ],
        },
      },
      adult: {
        title: "Vì sao Vết Đỏ Lớn trên Sao Mộc tồn tại lâu đến thế",
        dek: "Nó không có bờ biển để đổ bộ, cũng không có mặt đất để cọ vào. Dù vậy, nó vẫn đang nhỏ dần.",
        body: "Bão nhiệt đới là những cỗ máy nhiệt chạy bằng nước biển ấm. Cắt nguồn nước ấm, hoặc để gió quét qua đất liền, bão sẽ yếu đi chỉ trong vài ngày. Trên Sao Mộc không có cái kết như vậy. Dưới lớp mây không hề có mặt đất rắn, chỉ có hydrogen và helium càng xuống sâu càng đặc.\n\nVết Đỏ Lớn cũng thuộc một loại xoáy khác. Bão nhiệt đới xoáy quanh vùng áp thấp. Vết Đỏ Lớn là xoáy nghịch, tức là xoáy quanh vùng áp cao. Nó bị kẹp giữa các dòng tia của hành tinh: dòng ở phía nam thổi về hướng đông, còn dòng rất mạnh ở phía bắc thổi về hướng tây. Phải mất vài ngày nó mới xoay hết một vòng.\n\nTàu Juno của NASA đã đo xem cơn bão ăn sâu đến đâu. Dữ liệu vi sóng và trọng lực cho thấy nó sâu khoảng 300 đến 500 kilômét dưới đỉnh mây. Như vậy là sâu hơn hẳn mọi hiện tượng thời tiết trên Trái Đất, nhưng vẫn mỏng so với bề rộng của nó. Các dòng tia xung quanh còn xuống sâu hơn nhiều, tới khoảng 3.000 kilômét.\n\nCơn bão bao nhiêu tuổi? Các nhà thiên văn theo dõi vết đỏ hiện nay từ năm 1831. Từ năm 1665 đến 1713 cũng có người ghi lại một vết sẫm, nhưng hơn một thế kỷ sau đó không ai nhắc tới nữa. Một nghiên cứu năm 2024 kết luận rằng vết cũ nhiều khả năng là một cơn bão khác.\n\nVết đỏ từng dài khoảng 40.000 kilômét. Đến năm 2017, nó chỉ còn khoảng 16.000. Có nhà nghiên cứu cho rằng nó có thể tan trong vài chục năm tới. Người khác lại nghĩ lớp mây co lại nhiều hơn chính cơn bão bên dưới. Nguyên nhân của màu đỏ vẫn đang được thử nghiệm trong phòng thí nghiệm.",
        keyTakeaways: ["Vết Đỏ Lớn là xoáy nghịch, bị kẹp giữa hai dòng tia ngược chiều.", "Dữ liệu của tàu Juno cho thấy nó sâu khoảng 300 đến 500 kilômét.", "Nó được theo dõi từ năm 1831 và đã nhỏ đi rất nhiều."],
        didYouKnow: "Đỉnh mây của Vết Đỏ Lớn cao hơn các đám mây xung quanh khoảng 8 kilômét.",
        quiz: {
          question: "Vết Đỏ Lớn khác bão nhiệt đới ở điểm nào?",
          choices: ["Nó không có gió, chỉ có màu đỏ", "Nó xoáy quanh một vùng áp cao", "Nó luôn nằm trên mặt biển ấm"],
          correctIndex: 1,
          explanation: "Nó là xoáy nghịch, còn bão nhiệt đới là xoáy thuận quanh vùng áp thấp.",
        },
        previewQuestion: "Vết Đỏ Lớn hôm nay có phải là vết mà người ta thấy vào thế kỷ 17 không?",
      },
      deep_dive: {
        title: "Bên trong một xoáy sống lâu",
        dek: "Không có ma sát mới chỉ là một phần câu trả lời. Cơn bão còn phải được tiếp sức, và mãi gần đây ta mới đo được gốc rễ của nó.",
        body: "Một cơn xoáy không có mặt đất bên dưới vẫn mất năng lượng. Nó tỏa nhiệt ra vũ trụ, hòa lẫn với khí xung quanh và phát ra các sóng. Nếu không được tiếp sức, Vết Đỏ Lớn đáng lẽ đã tan từ lâu. Các nhà khoa học đã nêu ra vài nguồn năng lượng: hai dòng tia bên cạnh, luồng khí lên xuống bên trong cơn bão, và những cơn bão nhỏ trôi vào rồi nhập vào nó. Mỗi nguồn góp bao nhiêu thì vẫn còn tranh luận.\n\nBối cảnh xung quanh rất quan trọng. Sao Mộc quay một vòng trong 9,9 giờ, và vòng quay mạnh ấy sắp xếp gió thành các dải xen kẽ. Ở khoảng 22 độ vĩ nam, Vết Đỏ Lớn nằm giữa một dòng tia hướng đông vừa phải ở phía nam và một dòng tia hướng tây rất mạnh ở phía bắc. Tại bán cầu Nam, xoáy nghịch quay ngược chiều kim đồng hồ. Vì vậy cơn bão quay cùng chiều với độ đứt gió, tức sự chênh lệch gió giữa hai bên, và điều này có thể giúp nó tồn tại lâu. Các dòng tia cũng giữ cho vĩ độ của vết đỏ gần như cố định, còn kinh độ thì trôi tự do.\n\nTrước khi có tàu Juno, cấu trúc theo chiều sâu của nó chủ yếu là phỏng đoán. Máy đo bức xạ vi sóng cảm nhận được nhiệt từ nhiều độ sâu khác nhau. Kết quả cho thấy phần trên của cơn bão lạnh hơn xung quanh, phần dưới lại ấm hơn, và dấu hiệu còn thấy ở độ sâu hơn 300 kilômét. Nhóm nghiên cứu trọng lực thì theo dõi tốc độ của Juno khi bay ngang cơn bão, chính xác tới khoảng 0,01 milimét mỗi giây. Nhờ vậy họ xác định được giới hạn chừng 500 kilômét. Các dòng tia xung quanh sâu tới khoảng 3.000 kilômét, nên cơn bão giống như chiếc bánh mỏng nằm trong những dòng chảy sâu hơn nhiều.\n\nLịch sử của nó không chắc chắn như nhiều cuốn sách viết. Ghi chép liên tục bắt đầu từ năm 1878, sau khoảng 60 lần quan sát kể từ năm 1831. Còn vết mà Cassini và những người khác thấy từ năm 1665 đến 1713 thì sau đó bặt tin rất lâu. Nghiên cứu năm 2024 cho rằng đó là một cơn xoáy khác, đã biến mất.\n\nMàu đỏ cũng chưa có lời giải. Một giả thuyết, được thí nghiệm ủng hộ, cho rằng tia cực tím của Mặt Trời tác động lên ammonium hydrosulfide và acetylene ở tầng mây cao, tạo ra những chất màu đỏ, giống như bị cháy nắng.\n\nTừ cuối thế kỷ 19 đến nay, chiều dài của vết đỏ đã giảm hơn một nửa. Nếu cứ giảm đều như vậy, khoảng năm 2040 nó sẽ thành hình tròn. Chính cơn xoáy đang tàn, hay chỉ lớp mây phủ bên trên co lại? Đó là một trong những câu hỏi lớn của những người quan sát hôm nay.",
        keyTakeaways: ["Vết đỏ quay cùng chiều với độ đứt gió giữa hai dòng tia, điều có thể giúp nó tồn tại lâu.", "Dữ liệu vi sóng và trọng lực giới hạn độ sâu của nó ở khoảng 300 đến 500 kilômét.", "Tuổi, màu sắc và tương lai của nó đều còn để ngỏ."],
        didYouKnow: "Cuối thế kỷ 19, vết đỏ dài khoảng 40.000 km, đủ chỗ cho ba Trái Đất xếp cạnh nhau.",
        quiz: {
          question: "Phép đo trọng lực của tàu Juno cho biết điều gì về Vết Đỏ Lớn?",
          choices: ["Nó chỉ sâu tối đa khoảng 500 km", "Nó xuống tận lõi Sao Mộc", "Nó chỉ dày bằng một lớp mây"],
          correctIndex: 0,
          explanation: "Dấu hiệu trọng lực giới hạn độ sâu ở khoảng 500 km, nông hơn nhiều so với các dòng tia xung quanh.",
        },
        previewQuestion: "Làm sao đo được độ sâu của một cơn bão mà chưa tàu thăm dò nào bay vào?",
        openQuestions: [
          "Bao nhiêu năng lượng của vết đỏ đến từ các dòng tia, bao nhiêu từ những cơn bão nhỏ bị nó nuốt?",
          "Chất hóa học nào làm mây có màu đỏ?",
          "Vết Đỏ Lớn sẽ ổn định ở kích thước nhỏ hơn hay sẽ tan rã?",
        ],
      },
    },
  },
});
