import { defineTopic, svg } from "../../define.ts";

export const couldWeLiveOnMars = defineTopic({
  slug: "could-we-live-on-mars",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="120" fill="#F0B48A"/><rect width="320" height="52" fill="#D98A62" opacity="0.6"/>
     <circle cx="252" cy="36" r="24" fill="#FFF3D6" opacity="0.35"/><circle cx="252" cy="36" r="11" fill="#FFF8E7"/>
     <circle cx="60" cy="24" r="3" fill="#F9E3CF"/><path d="M118 34 q6 -4 9 1 q1 5 -5 5 q-6 0 -4 -6 Z" fill="#E9C9AE"/>
     <path d="M0 112 L44 74 L78 98 L128 52 L156 52 L212 104 L258 82 L320 114 V130 H0 Z" fill="#B5583A"/>
     <path d="M128 52 L136 60 L144 55 L150 61 L156 52 Z" fill="#8C3B25"/>
     <path d="M0 110 Q80 98 160 110 T320 106 V200 H0 Z" fill="#C8643C"/>
     <path d="M0 152 Q90 136 190 154 T320 148 V200 H0 Z" fill="#A8482C"/>
     <g fill="#8C3B25"><ellipse cx="34" cy="172" rx="16" ry="4"/><ellipse cx="288" cy="178" rx="20" ry="5"/><ellipse cx="184" cy="190" rx="13" ry="3"/><circle cx="66" cy="188" r="3"/><circle cx="246" cy="164" r="2.500"/></g>
     <path d="M96 150 A56 56 0 0 1 208 150 Z" fill="#BDE8F5" opacity="0.8"/>
     <path d="M100 150 A52 52 0 0 1 204 150 Z" fill="#E9F9FF" opacity="0.55"/>
     <path d="M152 94 V150 M118 106 Q134 122 134 150 M186 106 Q170 122 170 150 M102 126 H202" stroke="#F8F9FA" stroke-width="2" fill="none"/>
     <rect x="92" y="148" width="120" height="8" rx="3" fill="#E9ECEF"/>
     <g><rect x="110" y="140" width="28" height="8" fill="#6B4226"/><path d="M114 140 q-4 -8 0 -12 q4 4 0 12 M123 140 q-5 -10 0 -16 q5 6 0 16 M132 140 q-4 -8 0 -12 q4 4 0 12" fill="#40916C"/><circle cx="123" cy="122" r="3" fill="#E63946"/></g>
     <g transform="translate(182 128)"><circle cy="-6" r="6" fill="#F1C27D"/><path d="M-6 -7 Q-5 -14 1 -13 Q7 -12 6 -6 Q0 -10 -6 -7 Z" fill="#2B2D42"/><path d="M-6 1 Q0 -2 6 1 L7 20 H-7 Z" fill="#4361EE"/></g>
     <path d="M212 150 V136 Q212 128 224 128 H236 V150 Z" fill="#DEE2E6"/><rect x="224" y="133" width="9" height="17" rx="2" fill="#495057"/>
     <g transform="translate(266 128)"><rect x="-8" y="2" width="16" height="22" rx="5" fill="#F8F9FA"/><rect x="-13" y="3" width="6" height="16" rx="2" fill="#ADB5BD"/><circle cy="-6" r="10" fill="#F8F9FA"/><path d="M-3 -11 Q8 -12 8 -5 Q8 1 -3 0 Z" fill="#F48C06"/><path d="M8 7 L18 0" stroke="#F8F9FA" stroke-width="5" stroke-linecap="round"/><path d="M-4 24 V34 M4 24 V34" stroke="#F8F9FA" stroke-width="6" stroke-linecap="round"/><rect x="-3" y="8" width="7" height="5" fill="#E63946"/></g>
     <g transform="translate(46 134)"><rect x="-24" y="0" width="46" height="9" rx="2" fill="#E9ECEF"/><rect x="-20" y="-6" width="14" height="6" fill="#F4A261"/><path d="M12 0 V-16" stroke="#6C757D" stroke-width="3"/><rect x="5" y="-23" width="15" height="8" rx="2" fill="#495057"/><circle cx="16" cy="-19" r="2.200" fill="#4CC9F0"/><g fill="#343A40"><circle cx="-18" cy="15" r="6"/><circle cx="-1" cy="15" r="6"/><circle cx="16" cy="15" r="6"/></g><g fill="#ADB5BD"><circle cx="-18" cy="15" r="2"/><circle cx="-1" cy="15" r="2"/><circle cx="16" cy="15" r="2"/></g></g>`,
    "#F0B48A",
  ),
  relatedSlugs: ["why-mars-is-red", "living-on-the-space-station", "how-do-rockets-launch"],
  vocabulary: [
    {
      id: "air-pressure",
      term: { en: "air pressure", vi: "áp suất khí quyển" },
      explanation: {
        en: "The push of air on everything it touches. On Mars it is less than one percent of the push at sea level on Earth.",
        vi: "Sức ép của không khí lên mọi vật nó chạm vào. Trên Sao Hỏa, sức ép này chưa bằng 1% so với ở mực nước biển trên Trái Đất.",
      },
    },
    {
      id: "carbon-dioxide",
      term: { en: "carbon dioxide", vi: "khí carbon dioxide" },
      explanation: {
        en: "A gas made of carbon and oxygen. We breathe it out, and it makes up most of the air on Mars.",
        vi: "Chất khí gồm carbon và oxygen. Ta thở ra khí này, và nó chiếm phần lớn khí quyển Sao Hỏa.",
      },
    },
    {
      id: "terraforming",
      term: { en: "terraforming", vi: "địa khai hóa" },
      explanation: {
        en: "The idea of changing a whole planet until it is like Earth. Nobody can do this today.",
        vi: "Ý tưởng cải tạo cả một hành tinh cho giống Trái Đất. Hiện nay chưa ai làm được.",
      },
    },
    {
      id: "radiation",
      term: { en: "space radiation", vi: "bức xạ vũ trụ" },
      explanation: {
        en: "Invisible, high-energy particles and rays in space that can harm living cells.",
        vi: "Các hạt và tia năng lượng cao vô hình trong vũ trụ, có thể gây hại cho tế bào sống.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "If we melted the ice on Mars, people could walk around without suits.",
      reality: "Turning all the polar ice into gas would only raise the air pressure to about 1.2 percent of Earth's. People would still need suits or sealed homes, and oxygen.",
    },
    vi: {
      myth: "Chỉ cần làm tan băng trên Sao Hỏa là con người đi lại không cần đồ bảo hộ.",
      reality: "Biến toàn bộ băng ở hai cực thành khí cũng chỉ nâng áp suất lên khoảng 1,2% của Trái Đất. Con người vẫn cần đồ bảo hộ hoặc nhà kín, và cần oxygen.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how long is one day on Mars?",
      choices: ["About 24 and a half hours", "About 10 hours", "About one Earth month"],
      correctIndex: 0,
      explanation: "Mars turns once in 24.6 hours, so its day is almost like ours.",
    },
    vi: {
      question: "Đoán trước: một ngày trên Sao Hỏa dài bao lâu?",
      choices: ["Khoảng 24 giờ rưỡi", "Khoảng 10 giờ", "Khoảng một tháng Trái Đất"],
      correctIndex: 0,
      explanation: "Sao Hỏa tự quay một vòng hết 24,6 giờ, nên một ngày ở đó gần giống ở đây.",
    },
  },
  coReadPrompts: {
    en: ["What would you miss most about Earth if you lived on Mars?", "Would you go if the trip took three years? What would you want to find out first?"],
    vi: ["Nếu sống trên Sao Hỏa, con sẽ nhớ điều gì ở Trái Đất nhất?", "Nếu chuyến đi mất ba năm, con có đi không? Con muốn biết điều gì trước khi quyết định?"],
  },
  content: {
    en: {
      kids: {
        title: "Could we live on Mars?",
        dek: "Maybe one day, in a snug home full of air we bring or make.",
        body: "Mars is a cold, dusty desert with a reddish sky. Its day is almost as long as ours. But you could not breathe there. The air is very thin, and it is the wrong kind of air.\n\nSo people on Mars would need a home closed as tightly as a jar. Inside there would be good air, warm rooms and maybe a small garden. To go outside, you would put on a space suit. Robots have explored Mars for us. No person has been there yet!",
        keyTakeaways: ["The air on Mars is too thin to breathe.", "People would live in sealed homes and wear suits outside.", "Only robots have been to Mars so far."],
        didYouKnow: "You would feel light on Mars! If you weigh 30 kilograms on a scale here, that scale would show about 11 there.",
        quiz: {
          question: "Why would you need a suit outside on Mars?",
          choices: ["The wind there is far too loud", "The air is far too thin", "Heavy rain falls there every day"],
          correctIndex: 1,
          explanation: "The thin air barely presses on your body, and you cannot breathe it.",
        },
        previewQuestion: "What would you pack for a home on Mars?",
        tryAtHome: {
          title: "Pack for Mars",
          materials: ["A small box", "Paper and crayons"],
          steps: [
            "Draw everything you need to stay alive for one day: air, water, food, warmth and a safe home.",
            "Now add one thing just for fun.",
            "Try to fit your cards in the box. What can you use again and again? On Mars, nothing is thrown away lightly!",
          ],
        },
      },
      explorer: {
        title: "Four problems for the first Martians",
        dek: "Air, cold, radiation and distance all stand between us and a Mars home.",
        body: "Mars seems friendly at first. A day lasts 24.6 hours, there are seasons, and there is water ice near the poles. Then the problems begin.\n\nThe air is the biggest one. It presses less than one percent as hard as Earth's, and it is mostly carbon dioxide. Without a suit, water in your mouth and eyes would boil away at body temperature. The cold is next. Mars can reach 20 °C, but it can also drop to about −153 °C. Harmful radiation also gets through, because Mars has thin air and no global magnetic field. A home could be covered with soil or ice for protection.\n\nThe last problem is distance. A trip there and back would take about three years, so nobody could rush over to help. Still, there is good news. In a test on the Perseverance rover, a device called MOXIE made oxygen out of Martian air 16 times.",
        keyTakeaways: ["Mars has less than 1 percent of Earth's air pressure.", "Soil or ice over a home could block radiation.", "MOXIE proved that oxygen can be made on Mars."],
        didYouKnow: "At noon on the Martian equator, it could feel like spring at your feet and like winter at your head.",
        quiz: {
          question: "What did MOXIE make on Mars?",
          choices: ["Water", "Soil", "Oxygen"],
          correctIndex: 2,
          explanation: "It split carbon dioxide from the Martian air and collected oxygen.",
        },
        previewQuestion: "Which would hurt you first on Mars: the cold, the hunger or the thin air?",
        tryAtHome: {
          title: "Feel the push of air",
          materials: ["A smooth plastic cup", "Water", "A stiff piece of card", "A sink"],
          steps: [
            "Work over the sink. Fill the cup to the brim and lay the card on top.",
            "Hold the card in place and slowly turn the cup upside down.",
            "Gently let go of the card. It stays! Air pushes up on the card harder than the water pushes down.",
            "On Mars the air pushes over 100 times less. What do you think would happen there?",
          ],
        },
      },
      adult: {
        title: "Living on Mars: what is hard and what is not",
        dek: "Remaking the planet is out of reach. Keeping a small crew alive in a sealed base is hard but imaginable.",
        body: "Two different questions hide in this topic. Could we make Mars like Earth? And could a few people live there in shelters?\n\nThe first has a clear answer for now. The average pressure on Mars is about 0.6 percent of Earth's. In 2018 a NASA-sponsored study added up the carbon dioxide that could be released to thicken the air and warm the planet. Vaporizing the polar caps would only double the pressure, to about 1.2 percent. All the reachable sources together would give about 7 percent. The authors concluded that terraforming is not possible with present-day technology.\n\nThe second question is about engineering and health. A crew needs a pressurized home, power, warmth, water and oxygen. There is water ice, and MOXIE showed on the Perseverance rover that oxygen can be made from the Martian atmosphere. It produced 122 grams in total, so a real system would have to be far larger, mostly to make oxygen for the rocket home.\n\nNASA groups the dangers to people into five hazards: radiation, isolation and confinement, distance from Earth, altered gravity, and closed or hostile environments. A round trip could last about three years. Medical help and spare parts could not arrive quickly. Gravity on Mars is about three-eighths of Earth's, and nobody knows what living in it for years does to bones and muscles. Short stays by small crews look possible in principle. A town of families is a much bigger and more distant step.",
        keyTakeaways: ["Known, reachable gas on Mars could raise its pressure to only about 7 percent of Earth's.", "Oxygen production from Martian air has worked at small scale.", "The long-term effect of Martian gravity on people is unknown."],
        didYouKnow: "The main use for oxygen on Mars would not be breathing. Most of it would go into the rocket that brings the crew home.",
        quiz: {
          question: "What did the 2018 study conclude about terraforming Mars?",
          choices: ["It is not possible with present-day technology", "It would take ten years", "Melting the polar caps would be enough"],
          correctIndex: 0,
          explanation: "The carbon dioxide we could reach would leave the air far too thin and too cold.",
        },
        previewQuestion: "Why is a small base easier to imagine than a new Earth?",
      },
      deep_dive: {
        title: "Pressure, dose and supply: the numbers behind a Mars base",
        dek: "A few figures decide what people could do on Mars, and some of them have not been measured yet.",
        body: "Start with pressure. The mean surface value is about 0.6 percent of Earth's. Water at body temperature boils when the pressure falls below about 6.3 kilopascals, or 6.2 percent of sea level, a threshold known as the Armstrong limit. Mars sits at about a tenth of that. The 2018 inventory by Bruce Jakosky and Christopher Edwards shows how hard it is to close the gap. Polar carbon dioxide could take Mars to about 1.2 percent. Gas clinging to soil grains might supply up to 4 percent, but only by strip-mining the planet. Plausible mineral deposits would yield less than 5 percent. Even the total of about 7 percent barely passes the Armstrong limit, contains no useful oxygen, and falls far short of the roughly one full atmosphere of carbon dioxide needed for stable liquid water. Meanwhile, spacecraft find that the Sun's radiation and wind have stripped away much of the early atmosphere, and that gas is gone for good.\n\nNext comes radiation. The RAD instrument on the Curiosity rover measured the dose during its flight and on the surface. For a reference mission of 180 days out, 500 days on Mars and 180 days back, the estimate is about 1 sievert, split roughly equally between the three stages. Staying put is therefore gentler per day than traveling, because the planet itself blocks half the sky and its thin air helps a little. Burying a base under soil or ice, or using a lava tube, would cut the surface share further.\n\nThen supply. MOXIE split carbon dioxide electrochemically and peaked at 12 grams of oxygen per hour, at 98 percent purity or better. It ran 16 times, across a full Martian year. The next step is not a copy but a full-scale plant that also turns the oxygen into liquid and stores it.\n\nOne number is missing. We have long records of people in weightlessness and at full Earth gravity, and only short visits to the Moon in between. Whether 0.38 g is enough to keep adults healthy, or to let children grow normally, is unknown. Any talk of permanent settlement rests on that gap.",
        keyTakeaways: ["Mars has about a tenth of the pressure at which body-temperature water boils.", "A reference round trip would give a dose of about 1 sievert.", "No one has data on long-term health at 0.38 g."],
        didYouKnow: "RAD took its readings inside the spacecraft on the way to Mars, so scientists could measure the dose behind shielding, much as a crew would receive it.",
        quiz: {
          question: "Which key fact for permanent settlement is still unknown?",
          choices: ["How thin the Martian air really is", "Whether bodies stay healthy there for years", "How long one Martian day lasts, in hours"],
          correctIndex: 1,
          explanation: "Pressure and day length are well measured. But nobody has lived for long in Martian gravity, which is only 0.38 g.",
        },
        previewQuestion: "Which number about Mars matters most and has never been measured?",
        openQuestions: ["Is 38 percent of Earth's gravity enough for lifelong health?", "How much carbon is locked in deep Martian rock?", "How can we explore Mars without carrying Earth microbes to places where life might exist?"],
      },
    },
    vi: {
      kids: {
        title: "Con người sống trên Sao Hỏa được không?",
        dek: "Có thể một ngày nào đó, trong ngôi nhà ấm áp chứa đầy không khí ta mang theo hoặc tự làm ra.",
        body: "Sao Hỏa là một sa mạc lạnh lẽo đầy bụi, bầu trời có màu đỏ nhạt. Một ngày ở đó dài gần bằng ngày của ta. Nhưng bạn không thể thở được. Không khí ở đó rất loãng, lại không phải loại khí ta cần.\n\nVì thế, người sống trên Sao Hỏa phải ở trong ngôi nhà đóng kín như chiếc lọ đậy chặt nắp. Bên trong có không khí tốt, phòng ấm và có thể có cả một khu vườn nhỏ. Muốn ra ngoài, bạn phải mặc đồ phi hành gia. Các robot đã khám phá Sao Hỏa giúp ta. Còn con người thì chưa ai tới đó cả!",
        keyTakeaways: ["Không khí trên Sao Hỏa quá loãng, không thở được.", "Con người phải ở nhà kín và mặc đồ bảo hộ khi ra ngoài.", "Đến nay chỉ có robot từng tới Sao Hỏa."],
        didYouKnow: "Trên Sao Hỏa bạn sẽ thấy mình nhẹ hẳn! Nếu ở đây bạn cân được 30 kg thì ở đó, chiếc cân ấy chỉ hiện khoảng 11 kg.",
        quiz: {
          question: "Vì sao ra ngoài trên Sao Hỏa phải mặc đồ bảo hộ?",
          choices: ["Vì ở đó quá ồn", "Vì không khí quá loãng", "Vì ngày nào cũng mưa"],
          correctIndex: 1,
          explanation: "Không khí loãng hầu như không ép lên cơ thể, và ta cũng không thở được.",
        },
        previewQuestion: "Bạn sẽ mang gì tới ngôi nhà trên Sao Hỏa?",
        tryAtHome: {
          title: "Xếp đồ đi Sao Hỏa",
          materials: ["Một chiếc hộp nhỏ", "Giấy và bút màu"],
          steps: [
            "Vẽ mọi thứ bạn cần để sống qua một ngày: không khí, nước, đồ ăn, hơi ấm và ngôi nhà an toàn.",
            "Vẽ thêm một món chỉ để vui.",
            "Thử xếp hết các tấm thẻ vào hộp. Món nào dùng đi dùng lại được? Trên Sao Hỏa, chẳng ai vứt đồ bừa bãi đâu!",
          ],
        },
      },
      explorer: {
        title: "Bốn thử thách cho cư dân Sao Hỏa đầu tiên",
        dek: "Không khí, cái lạnh, bức xạ và khoảng cách đều ngăn ta có một ngôi nhà trên Sao Hỏa.",
        body: "Thoạt nhìn, Sao Hỏa có vẻ thân thiện. Một ngày dài 24,6 giờ, có các mùa, và gần hai cực có băng nước. Nhưng rồi rắc rối bắt đầu.\n\nLớn nhất là không khí. Sức ép của nó chưa bằng 1% của Trái Đất, và phần lớn là carbon dioxide. Nếu không có đồ bảo hộ, nước trong miệng và trên mắt bạn sẽ sôi và bay hơi ngay ở nhiệt độ cơ thể. Tiếp theo là cái lạnh. Sao Hỏa có lúc lên tới 20 °C, nhưng cũng có khi xuống khoảng −153 °C. Bức xạ có hại cũng lọt xuống được, vì khí quyển mỏng và Sao Hỏa không có từ trường bao quanh cả hành tinh. Có thể phủ đất hoặc băng lên nhà để che chắn.\n\nThử thách cuối cùng là khoảng cách. Cả đi lẫn về mất khoảng ba năm, nên không ai có thể chạy tới giúp ngay. Dù vậy vẫn có tin vui. Trong một thử nghiệm trên xe tự hành Perseverance, thiết bị MOXIE đã 16 lần tạo ra oxygen từ khí quyển Sao Hỏa.",
        keyTakeaways: ["Áp suất khí quyển Sao Hỏa chưa bằng 1% của Trái Đất.", "Phủ đất hoặc băng lên nhà có thể chắn bớt bức xạ.", "MOXIE chứng minh có thể tạo oxygen trên Sao Hỏa."],
        didYouKnow: "Giữa trưa ở xích đạo Sao Hỏa, chân bạn có thể thấy ấm như mùa xuân còn đầu thì lạnh như mùa đông.",
        quiz: {
          question: "MOXIE đã tạo ra gì trên Sao Hỏa?",
          choices: ["Nước", "Đất trồng", "Oxygen"],
          correctIndex: 2,
          explanation: "Nó tách carbon dioxide trong khí quyển Sao Hỏa để lấy oxygen.",
        },
        previewQuestion: "Trên Sao Hỏa, thứ gì gây nguy hiểm trước tiên: cái lạnh, cơn đói hay không khí loãng?",
        tryAtHome: {
          title: "Cảm nhận sức ép của không khí",
          materials: ["Một cốc nhựa miệng phẳng", "Nước", "Một tấm bìa cứng", "Bồn rửa"],
          steps: [
            "Làm ngay trên bồn rửa. Đổ nước đầy tới miệng cốc rồi đặt tấm bìa lên trên.",
            "Giữ tấm bìa và từ từ úp ngược cốc xuống.",
            "Nhẹ nhàng bỏ tay khỏi tấm bìa. Nó không rơi! Không khí đẩy tấm bìa lên mạnh hơn nước ép xuống.",
            "Trên Sao Hỏa, không khí ép yếu hơn trên 100 lần. Theo bạn, chuyện gì sẽ xảy ra ở đó?",
          ],
        },
      },
      adult: {
        title: "Sống trên Sao Hỏa: điều gì khó, điều gì không",
        dek: "Cải tạo cả hành tinh thì ngoài tầm tay. Giữ cho một nhóm nhỏ sống được trong căn cứ kín thì khó nhưng có thể hình dung.",
        body: "Chủ đề này ẩn chứa hai câu hỏi khác nhau. Ta có thể biến Sao Hỏa thành một Trái Đất thứ hai không? Và liệu một vài người có thể sống trong các căn cứ ở đó không?\n\nCâu thứ nhất hiện đã có lời đáp rõ ràng. Áp suất trung bình trên Sao Hỏa bằng khoảng 0,6% của Trái Đất. Năm 2018, một nghiên cứu do NASA tài trợ đã cộng tất cả lượng carbon dioxide có thể giải phóng để làm khí quyển dày và ấm lên. Làm bay hơi băng ở hai cực chỉ tăng áp suất lên gấp đôi, tới khoảng 1,2%. Gộp mọi nguồn có thể tiếp cận cũng chỉ được khoảng 7%. Các tác giả kết luận rằng công nghệ hiện nay không thể cải tạo Sao Hỏa thành nơi giống Trái Đất.\n\nCâu thứ hai thuộc về kỹ thuật và sức khỏe. Phi hành đoàn cần nơi ở có áp suất, điện, hơi ấm, nước và oxygen. Ở đó có băng nước, và MOXIE trên xe tự hành Perseverance đã cho thấy có thể tạo oxygen từ khí quyển Sao Hỏa. Thiết bị này làm ra tổng cộng 122 gam, nên một hệ thống thật phải lớn hơn rất nhiều, chủ yếu để có oxygen cho tên lửa trở về.\n\nNASA xếp các mối nguy với con người vào năm nhóm: bức xạ, sự cô lập và tù túng, khoảng cách tới Trái Đất, trọng lực thay đổi, và môi trường kín hoặc khắc nghiệt. Một chuyến khứ hồi có thể kéo dài khoảng ba năm. Trợ giúp y tế và phụ tùng không thể tới nhanh. Trọng lực trên Sao Hỏa chỉ bằng khoảng ba phần tám của Trái Đất, và chưa ai biết sống nhiều năm như thế sẽ ảnh hưởng ra sao tới xương và cơ. Về nguyên tắc, những chuyến lưu trú ngắn của nhóm nhỏ có vẻ khả thi. Còn một thị trấn có các gia đình sinh sống là bước đi lớn hơn và xa hơn nhiều.",
        keyTakeaways: ["Lượng khí có thể tiếp cận trên Sao Hỏa chỉ nâng áp suất lên khoảng 7% của Trái Đất.", "Việc tạo oxygen từ khí quyển Sao Hỏa đã thành công ở quy mô nhỏ.", "Chưa ai biết trọng lực Sao Hỏa ảnh hưởng lâu dài tới con người thế nào."],
        didYouKnow: "Trên Sao Hỏa, công dụng chính của oxygen không phải là để thở. Phần lớn sẽ dùng cho tên lửa đưa phi hành đoàn về nhà.",
        quiz: {
          question: "Nghiên cứu năm 2018 kết luận gì về việc cải tạo Sao Hỏa?",
          choices: ["Công nghệ hiện nay không làm được", "Sẽ mất mười năm", "Chỉ cần làm tan băng hai cực là đủ"],
          correctIndex: 0,
          explanation: "Lượng carbon dioxide ta tiếp cận được vẫn để lại một bầu khí quyển quá loãng và quá lạnh.",
        },
        previewQuestion: "Vì sao một căn cứ nhỏ dễ hình dung hơn một Trái Đất mới?",
      },
      deep_dive: {
        title: "Áp suất, liều bức xạ và nguồn cung: những con số đằng sau một căn cứ Sao Hỏa",
        dek: "Vài con số quyết định con người có thể làm gì trên Sao Hỏa, và có con số tới nay vẫn chưa ai đo được.",
        body: "Hãy bắt đầu từ áp suất. Giá trị trung bình ở bề mặt bằng khoảng 0,6% của Trái Đất. Nước ở nhiệt độ cơ thể sẽ sôi khi áp suất xuống dưới khoảng 6,3 kilopascal, tức 6,2% áp suất ở mực nước biển. Ngưỡng này gọi là giới hạn Armstrong. Sao Hỏa chỉ đạt chừng một phần mười ngưỡng đó. Bản kiểm kê năm 2018 của Bruce Jakosky và Christopher Edwards cho thấy thu hẹp khoảng cách này khó đến mức nào. Carbon dioxide ở hai cực có thể đưa Sao Hỏa lên khoảng 1,2%. Khí bám trên hạt đất có thể góp tối đa 4%, nhưng phải đào xới cả hành tinh. Các mỏ khoáng vật khả dĩ cho chưa tới 5%. Ngay cả tổng cộng khoảng 7% cũng chỉ vừa vượt giới hạn Armstrong, không chứa lượng oxygen đáng kể nào, và còn thua xa mức xấp xỉ một atmôtphe carbon dioxide cần có để nước lỏng tồn tại ổn định. Trong khi đó, dữ liệu từ các tàu vũ trụ cho thấy bức xạ và gió Mặt Trời đã cuốn đi phần lớn khí quyển thời xưa, và lượng khí ấy đã mất hẳn.\n\nTiếp theo là bức xạ. Thiết bị RAD trên xe tự hành Curiosity đã đo liều bức xạ cả khi bay lẫn trên bề mặt. Với một nhiệm vụ tham chiếu gồm 180 ngày đi, 500 ngày ở Sao Hỏa và 180 ngày về, ước tính tổng liều khoảng 1 sievert, chia gần đều cho ba chặng. Như vậy, tính theo ngày thì ở lại trên bề mặt ít hại hơn đang bay, vì chính hành tinh che mất nửa bầu trời và lớp khí mỏng cũng đỡ được chút ít. Vùi căn cứ dưới đất hoặc băng, hay tận dụng ống dung nham, sẽ giảm thêm phần liều trên bề mặt.\n\nRồi đến nguồn cung. MOXIE tách carbon dioxide bằng phương pháp điện hóa, đạt mức cao nhất 12 gam oxygen mỗi giờ với độ tinh khiết từ 98% trở lên. Nó đã chạy 16 lần, trải suốt một năm Sao Hỏa. Bước kế tiếp không phải là một bản sao, mà là một nhà máy đủ lớn, có thể hóa lỏng và lưu trữ oxygen.\n\nCòn thiếu một con số. Ta có nhiều dữ liệu về con người trong tình trạng không trọng lượng và ở trọng lực Trái Đất, còn ở khoảng giữa chỉ có vài chuyến ghé Mặt Trăng ngắn ngủi. Mức 0,38 g có đủ để người lớn khỏe mạnh, hay để trẻ em lớn lên bình thường hay không, thì chưa ai biết. Mọi bàn luận về định cư lâu dài đều vướng ở khoảng trống ấy.",
        keyTakeaways: ["Áp suất Sao Hỏa chỉ bằng khoảng một phần mười mức làm nước ở nhiệt độ cơ thể sôi.", "Một chuyến khứ hồi tham chiếu gây liều bức xạ khoảng 1 sievert.", "Chưa có dữ liệu về sức khỏe lâu dài ở mức 0,38 g."],
        didYouKnow: "Trên đường tới Sao Hỏa, RAD đo bức xạ ở bên trong tàu. Nhờ vậy các nhà khoa học biết liều phía sau lớp che chắn, gần giống những gì phi hành đoàn sẽ nhận.",
        quiz: {
          question: "Điều quan trọng nào cho việc định cư lâu dài vẫn chưa ai biết?",
          choices: ["Khí quyển Sao Hỏa loãng đến mức nào", "Cơ thể có khỏe mạnh ở đó nhiều năm không", "Một ngày trên Sao Hỏa dài bao nhiêu giờ"],
          correctIndex: 1,
          explanation: "Áp suất và độ dài ngày đã được đo kỹ. Nhưng chưa ai từng sống lâu trong trọng lực Sao Hỏa, chỉ bằng 0,38 g.",
        },
        previewQuestion: "Con số nào về Sao Hỏa quan trọng bậc nhất mà chưa ai từng đo?",
        openQuestions: ["Trọng lực bằng 38% Trái Đất có đủ để khỏe mạnh cả đời không?", "Có bao nhiêu carbon bị khóa trong đá sâu của Sao Hỏa?", "Làm sao khám phá Sao Hỏa mà không mang vi khuẩn Trái Đất tới những nơi có thể có sự sống?"],
      },
    },
  },
});
