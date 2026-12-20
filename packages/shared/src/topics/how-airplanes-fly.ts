import { defineTopic } from "../define.ts";

export const howAirplanesFly = defineTopic({
  slug: "how-airplanes-fly",
  category: "science",
  widgetId: null,
  illustrationSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true"><rect width="320" height="200" fill="#8ECAE6"/><ellipse cx="160" cy="158" rx="130" ry="16" fill="#D9E8F5"/><path d="M36 112 L248 92 L278 108 L248 120 L88 132 Z" fill="#F4F1EA"/><path d="M148 98 L176 48 L194 52 L176 102 Z" fill="#E07A5F"/><circle cx="74" cy="120" r="8" fill="#2B2D42"/><path d="M248 100 L298 84 L300 94 L254 114 Z" fill="#3D5A80"/><path d="M40 70 C90 58 130 78 180 64" stroke="#F6F0E6" stroke-width="3" fill="none"/></svg>',
  relatedSlugs: [
    "how-airplanes-stay-up",
    "how-do-rockets-launch",
    "why-the-sky-is-blue",
  ],
  vocabulary: [
    {
      id: "lift",
      term: { en: "lift", vi: "lực nâng" },
      explanation: {
        en: "The upward force that balances an airplane's weight in steady flight.",
        vi: "Lực hướng lên cân với trọng lượng máy bay khi bay ổn định.",
      },
    },
    {
      id: "weight",
      term: { en: "weight", vi: "trọng lượng" },
      explanation: {
        en: "The downward pull of gravity on the airplane, fuel, and passengers.",
        vi: "Lực hút của trọng lực lên máy bay, nhiên liệu và hành khách.",
      },
    },
    {
      id: "bernoulli",
      term: { en: "Bernoulli effect", vi: "hiệu ứng Bernoulli" },
      explanation: {
        en: "Faster-moving air is often at lower pressure, which can help lift a wing.",
        vi: "Không khí chảy nhanh hơn thường có áp suất thấp hơn, góp phần nâng cánh.",
      },
    },
    {
      id: "airfoil",
      term: { en: "airfoil", vi: "biên dạng cánh" },
      explanation: {
        en: "The curved wing shape that turns airflow and creates lift.",
        vi: "Hình cánh cong làm đổi hướng dòng khí và tạo lực nâng.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A plane that weighs hundreds of tons is too heavy for air to hold up.",
      reality:
        "Weight is large, but a fast wing turns a huge mass of air downward. The air pushes back with enough lift to balance that weight.",
    },
    vi: {
      myth: "Máy bay nặng hàng trăm tấn thì không khí không thể giữ nổi.",
      reality:
        "Trọng lượng rất lớn, nhưng cánh chạy nhanh làm lệch một khối không khí khổng lồ xuống dưới. Không khí đẩy lại đủ lực nâng để cân trọng lượng ấy.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how can a heavy airplane stay in the air?",
      choices: [
        "The cabin is filled with helium",
        "Wings turn moving air so lift balances weight",
        "Clouds hold the plane like a cushion",
      ],
      correctIndex: 1,
      explanation: "Lift from the wings balances weight when the plane keeps moving fast enough.",
    },
    vi: {
      question: "Đoán trước: máy bay nặng làm sao ở lại trên không?",
      choices: [
        "Cabin chứa đầy khí heli",
        "Cánh đổi dòng khí để lực nâng cân trọng lượng",
        "Mây đỡ máy bay như một tấm đệm",
      ],
      correctIndex: 1,
      explanation: "Lực nâng từ cánh cân trọng lượng khi máy bay giữ tốc độ đủ lớn.",
    },
  },
  coReadPrompts: {
    en: [
      "If you blow across a paper strip, which way does the paper move?",
      "Why does a plane need a runway before it can climb?",
      "What happens to lift if the plane slows down too much?",
    ],
    vi: [
      "Nếu thổi ngang một dải giấy, giấy chuyển động về phía nào?",
      "Vì sao máy bay cần đường băng trước khi leo lên?",
      "Lực nâng ra sao nếu máy bay chậm quá?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How can a huge plane fly?",
        dek: "The wings keep pushing air, and the air keeps pushing back.",
        body: "A passenger airplane can weigh hundreds of tons. That sounds too heavy to float, but a plane does not float like a balloon. It flies because it keeps moving.\n\nAs the plane races down the runway, air rushes over and under the wings. The wings shove air downward. The air shoves back, and that upward push is lift. When lift grows as large as the plane's weight, the wheels leave the ground. Engines keep the plane fast enough for the wings to keep working.",
        keyTakeaways: [
          "A heavy plane flies by moving fast, not by floating.",
          "Wings push air down, and air pushes the plane up.",
          "Lift must grow large enough to balance the plane's weight.",
        ],
        didYouKnow: "A paper strip can show the same idea: moving air can lift a light wing.",
        quiz: {
          question: "What lets a heavy airplane leave the ground?",
          choices: [
            "Helium in the cabin",
            "Lift from the wings balancing the plane's weight",
            "Magnets hidden in the clouds",
          ],
          correctIndex: 1,
          explanation: "When lift from the moving wings matches weight, the plane can climb.",
        },
        previewQuestion: "Guess: why does a heavy plane need a runway?",
        tryAtHome: {
          title: "Paper-strip lift",
          materials: ["A strip of paper", "Your breath or a small fan"],
          steps: [
            "Hold the paper strip just below your lower lip and blow across the top.",
            "Watch the strip rise. Moving air over the paper creates a pressure pattern that lifts it.",
          ],
        },
      },
      explorer: {
        title: "Weight, speed, and a paper-strip wing",
        dek: "Lift grows with speed and with the way air flows around the wing.",
        body: "Weight pulls the airplane down. Lift must match that weight in level flight. A wing makes lift in two related ways. It deflects air downward, so the air pushes the wing up. Air also often moves faster over the top of the wing than under it. Faster-moving air is at lower pressure, which is the Bernoulli effect, and the pressure difference adds to lift.\n\nA paper-strip test is a simple picture of that pressure pattern. Blow across the top of a hanging strip and the strip rises. Real airplane wings are stronger and more carefully shaped, but they still need speed. If the plane is too slow, the wings cannot turn enough air, lift falls, and the plane sinks.",
        keyTakeaways: [
          "Level flight needs lift to balance weight.",
          "Downward airflow and pressure differences both contribute to lift.",
          "A slow wing cannot make enough lift to hold a heavy plane.",
        ],
        didYouKnow: "Pilots add flaps for takeoff so the wing can make more lift at lower speed.",
        quiz: {
          question: "Why does a paper strip rise when you blow across its top?",
          choices: [
            "The paper becomes lighter",
            "Faster air above the strip is at lower pressure, so the strip lifts",
            "Your breath heats the paper until it floats",
          ],
          correctIndex: 1,
          explanation: "The Bernoulli effect links faster flow with lower pressure, which can lift the strip.",
        },
        previewQuestion: "How do speed and wing shape help lift beat weight?",
        tryAtHome: {
          title: "Compare a flat strip and a curved strip",
          materials: ["Two paper strips", "A fan or your breath"],
          steps: [
            "Blow across a flat hanging strip and note how far it lifts.",
            "Curve the second strip like a wing, blow again, and compare the lift.",
          ],
        },
      },
      adult: {
        title: "How do airplanes stay in the air?",
        dek: "A fast wing turns enough air, and builds enough pressure difference, to balance hundreds of tons.",
        body: "An airliner stays airborne when lift equals weight. The mass is huge, so the required lift is huge too. The wing meets that demand by moving through air at high speed and turning a large mass of air each second. Air leaves the trailing edge with a downward velocity, so the wing gains upward momentum. Pressure is lower above the wing and higher below it, which is the same lift seen from the force side.\n\nBernoulli's principle helps explain the pressure pattern, but it is not a complete story by itself. The popular claim that air must travel farther over the top and rejoin at the trailing edge is false. Flow speed comes from wing shape, angle of attack, and circulation. Engines supply thrust so drag does not steal the speed the wings need. Takeoff is the moment when speed, wing shape, and flap settings finally make lift larger than weight.",
        keyTakeaways: [
          "Steady flight requires lift to balance weight, even for a very heavy airplane.",
          "Downwash and pressure differences are two views of the same lift.",
          "Bernoulli's principle is useful, but equal transit time is not how wings work.",
        ],
        didYouKnow: "A fully loaded wide-body jet can weigh more than 300 tons and still climb because its wings move a vast amount of air.",
        quiz: {
          question: "Which statement about a heavy airplane is accurate?",
          choices: [
            "Air cannot support hundreds of tons, so the plane is secretly lighter in flight",
            "At cruise speed the wings produce lift equal to the airplane's weight",
            "Engines point straight down and carry the whole weight",
          ],
          correctIndex: 1,
          explanation: "In level flight, lift balances weight. The engines mainly overcome drag and keep the needed speed.",
        },
        previewQuestion: "How can lift match the weight of a fully loaded airliner?",
      },
      deep_dive: {
        title: "Lift, mass flow, and the limits of simple wing stories",
        dek: "Momentum change, pressure integrals, and stall margins set whether a heavy airplane stays up.",
        body: "Lift is the vertical part of the aerodynamic force on the airplane. In momentum terms it equals the downward rate of change of air momentum in the wake. In pressure terms it equals the integral of pressure over the wing surface. Those are two accountings of one force, not rival theories. Bernoulli's equation relates speed and pressure along a streamline in steady inviscid flow, which is why faster flow over the upper surface often accompanies lower pressure. It does not require equal travel times.\n\nFor a given wing, lift scales with air density, wing area, the square of speed, and a lift coefficient set by shape and angle of attack. A 300-ton airplane therefore needs either large wings, high speed, or both. High-lift devices raise the lift coefficient for takeoff and landing. If angle of attack grows too far, the boundary layer separates, the lift coefficient collapses, and the airplane stalls. Designers trade wing area, cruise speed, structural weight, and stall margin so the same airplane can leave a runway and still fly efficiently at altitude.",
        keyTakeaways: [
          "Wake momentum and surface pressure are two ways to account for the same lift.",
          "Lift scales with density, area, speed squared, and lift coefficient.",
          "Stall happens when separated flow destroys the lift coefficient a heavy airplane needs.",
        ],
        didYouKnow: "At cruise altitude the air is thinner, so the airplane must fly faster or use a higher lift coefficient than it would near sea level.",
        quiz: {
          question: "Why does lift grow quickly as airspeed increases?",
          choices: [
            "The airplane loses mass as it speeds up",
            "Lift scales with the square of speed for a given wing and air density",
            "Gravity weakens at higher speed",
          ],
          correctIndex: 1,
          explanation: "The lift equation includes V squared, so modest speed gains produce large lift gains.",
        },
        previewQuestion: "How do density, wing area, and speed set the lift of a heavy jet?",
        openQuestions: [
          "How should flight computers share control when a heavy jet approaches stall in turbulence?",
          "How much lift can morphing or flexible wings recover compared with today's flaps?",
          "What wing and propulsion layouts could lift future electric airliners with today's battery mass?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Máy bay khổng lồ bay lên bằng cách nào?",
        dek: "Cánh liên tục đẩy không khí, và không khí đẩy lại.",
        body: "Một máy bay chở khách có thể nặng hàng trăm tấn. Nghe như quá nặng để nổi, nhưng máy bay không nổi như khinh khí cầu. Nó bay vì luôn chuyển động.\n\nKhi máy bay lao trên đường băng, không khí ào qua trên và dưới cánh. Cánh đẩy không khí xuống dưới. Không khí đẩy lại, và lực hướng lên ấy gọi là lực nâng. Khi lực nâng lớn bằng trọng lượng máy bay, bánh xe rời mặt đất. Động cơ giữ máy bay đủ nhanh để cánh tiếp tục làm việc.",
        keyTakeaways: [
          "Máy bay nặng bay nhờ chạy nhanh, không phải nhờ nổi.",
          "Cánh đẩy không khí xuống, không khí đẩy máy bay lên.",
          "Lực nâng phải lớn đủ để cân trọng lượng máy bay.",
        ],
        didYouKnow: "Một dải giấy có thể cho thấy cùng ý tưởng: không khí chuyển động có thể nâng một cánh nhẹ.",
        quiz: {
          question: "Điều gì giúp máy bay nặng rời mặt đất?",
          choices: [
            "Khí heli trong cabin",
            "Lực nâng từ cánh cân với trọng lượng máy bay",
            "Nam châm giấu trong mây",
          ],
          correctIndex: 1,
          explanation: "Khi lực nâng từ cánh đang chuyển động bằng trọng lượng, máy bay có thể leo lên.",
        },
        previewQuestion: "Đoán xem: vì sao máy bay nặng cần đường băng?",
        tryAtHome: {
          title: "Dải giấy được nâng lên",
          materials: ["Một dải giấy", "Hơi thở hoặc quạt nhỏ"],
          steps: [
            "Giữ dải giấy ngay dưới môi dưới và thổi ngang mặt trên.",
            "Nhìn dải giấy nâng lên. Không khí chuyển động phía trên giấy tạo mẫu áp suất nâng nó.",
          ],
        },
      },
      explorer: {
        title: "Trọng lượng, tốc độ, và cánh giấy",
        dek: "Lực nâng tăng theo tốc độ và theo cách không khí chảy quanh cánh.",
        body: "Trọng lượng kéo máy bay xuống. Khi bay bằng, lực nâng phải khớp trọng lượng ấy. Cánh tạo lực nâng theo hai cách liên quan. Nó làm lệch không khí xuống dưới, nên không khí đẩy cánh lên. Không khí cũng thường chảy nhanh hơn phía trên cánh so với phía dưới. Không khí chảy nhanh hơn thì áp suất thấp hơn, đó là hiệu ứng Bernoulli, và chênh áp góp vào lực nâng.\n\nThí nghiệm dải giấy là hình ảnh đơn giản của mẫu áp suất ấy. Thổi ngang mặt trên một dải giấy đang treo thì dải giấy nâng lên. Cánh máy bay thật chắc hơn và được tạo hình kỹ hơn, nhưng vẫn cần tốc độ. Nếu máy bay chậm quá, cánh không đổi hướng đủ không khí, lực nâng giảm, và máy bay hạ xuống.",
        keyTakeaways: [
          "Bay bằng cần lực nâng cân với trọng lượng.",
          "Dòng khí bị đẩy xuống và chênh áp cùng góp vào lực nâng.",
          "Cánh chậm không tạo đủ lực nâng để giữ máy bay nặng.",
        ],
        didYouKnow: "Khi cất cánh, phi công mở cánh tà để cánh tạo nhiều lực nâng hơn ở tốc độ thấp hơn.",
        quiz: {
          question: "Vì sao dải giấy nâng lên khi bạn thổi ngang mặt trên?",
          choices: [
            "Tờ giấy trở nên nhẹ hơn",
            "Không khí nhanh hơn phía trên có áp suất thấp hơn nên giấy được nâng",
            "Hơi thở làm nóng giấy đến khi nó nổi",
          ],
          correctIndex: 1,
          explanation: "Hiệu ứng Bernoulli gắn dòng chảy nhanh hơn với áp suất thấp hơn, có thể nâng dải giấy.",
        },
        previewQuestion: "Tốc độ và hình cánh giúp lực nâng thắng trọng lượng thế nào?",
        tryAtHome: {
          title: "So dải giấy phẳng và dải giấy cong",
          materials: ["Hai dải giấy", "Quạt hoặc hơi thở"],
          steps: [
            "Thổi ngang một dải giấy phẳng đang treo và xem nó nâng bao nhiêu.",
            "Uốn dải thứ hai như cánh, thổi lại, rồi so lực nâng.",
          ],
        },
      },
      adult: {
        title: "Tại sao máy bay nặng hàng trăm tấn vẫn bay được?",
        dek: "Cánh chạy nhanh đổi hướng đủ không khí, và tạo đủ chênh áp, để cân hàng trăm tấn.",
        body: "Máy bay chở khách ở lại trên không khi lực nâng bằng trọng lượng. Khối lượng rất lớn nên lực nâng cần thiết cũng rất lớn. Cánh đáp ứng bằng cách xuyên không khí ở tốc độ cao và đổi hướng một khối không khí lớn mỗi giây. Không khí rời mép sau với vận tốc hướng xuống, nên cánh nhận xung lượng hướng lên. Áp suất thấp hơn phía trên cánh và cao hơn phía dưới, đó cùng một lực nâng nhìn từ phía lực.\n\nNguyên lý Bernoulli giúp giải thích mẫu áp suất, nhưng tự nó chưa đủ. Cách kể phổ biến rằng không khí phải đi xa hơn phía trên rồi gặp lại ở mép sau là sai. Tốc độ dòng do hình cánh, góc tấn và hoàn lưu quyết định. Động cơ tạo lực đẩy để lực cản không lấy mất tốc độ cánh cần. Cất cánh là lúc tốc độ, hình cánh và cánh tà cuối cùng làm lực nâng lớn hơn trọng lượng.",
        keyTakeaways: [
          "Bay ổn định đòi lực nâng cân trọng lượng, kể cả với máy bay rất nặng.",
          "Dòng khí bị đẩy xuống và chênh áp là hai cách nhìn cùng một lực nâng.",
          "Nguyên lý Bernoulli hữu ích, nhưng thời gian đi bằng nhau không phải cách cánh hoạt động.",
        ],
        didYouKnow: "Một máy bay thân rộng đầy tải có thể nặng hơn 300 tấn mà vẫn leo lên vì đôi cánh làm chuyển động một lượng không khí khổng lồ.",
        quiz: {
          question: "Câu nào đúng về máy bay nặng?",
          choices: [
            "Không khí không đỡ nổi hàng trăm tấn, nên máy bay bí mật nhẹ hơn khi bay",
            "Ở tốc độ hành trình, cánh tạo lực nâng bằng trọng lượng máy bay",
            "Động cơ hướng thẳng xuống và gánh toàn bộ trọng lượng",
          ],
          correctIndex: 1,
          explanation: "Khi bay bằng, lực nâng cân trọng lượng. Động cơ chủ yếu thắng lực cản và giữ tốc độ cần thiết.",
        },
        previewQuestion: "Lực nâng làm sao khớp trọng lượng một máy bay đầy tải?",
      },
      deep_dive: {
        title: "Lực nâng, lưu lượng khối, và giới hạn của chuyện cánh đơn giản",
        dek: "Đổi xung lượng, tích phân áp suất, và biên thất tốc quyết định máy bay nặng có ở lại trên không.",
        body: "Lực nâng là phần thẳng đứng của lực khí động lên máy bay. Theo xung lượng, nó bằng tốc độ đổi xung lượng hướng xuống của không khí trong vệt đuôi. Theo áp suất, nó bằng tích phân áp suất trên bề mặt cánh. Đó là hai cách ghi cùng một lực, không phải hai lý thuyết đối địch. Phương trình Bernoulli nối tốc độ và áp suất dọc một đường dòng trong chảy ổn định không nhớt, nên dòng nhanh hơn phía trên cánh thường đi với áp suất thấp hơn. Nó không đòi thời gian đi bằng nhau.\n\nVới một cánh cho trước, lực nâng tỉ lệ với mật độ không khí, diện tích cánh, bình phương tốc độ, và hệ số nâng do hình dạng cùng góc tấn đặt ra. Vì thế máy bay 300 tấn cần cánh lớn, tốc độ cao, hoặc cả hai. Thiết bị tăng lực nâng đẩy hệ số nâng lên khi cất hạ cánh. Nếu góc tấn quá lớn, lớp biên tách, hệ số nâng sụp, và máy bay thất tốc. Người thiết kế đánh đổi diện tích cánh, tốc độ hành trình, khối lượng kết cấu và biên thất tốc để cùng một máy bay rời đường băng rồi vẫn bay hiệu quả trên cao.",
        keyTakeaways: [
          "Xung lượng vệt đuôi và áp suất bề mặt là hai cách ghi cùng một lực nâng.",
          "Lực nâng tỉ lệ với mật độ, diện tích, bình phương tốc độ và hệ số nâng.",
          "Thất tốc xảy ra khi dòng tách phá hệ số nâng mà máy bay nặng cần.",
        ],
        didYouKnow: "Ở độ cao hành trình không khí loãng hơn, nên máy bay phải bay nhanh hơn hoặc dùng hệ số nâng cao hơn so với gần mặt biển.",
        quiz: {
          question: "Vì sao lực nâng tăng nhanh khi tốc độ không khí tăng?",
          choices: [
            "Máy bay mất khối lượng khi tăng tốc",
            "Lực nâng tỉ lệ với bình phương tốc độ khi cánh và mật độ không khí giữ nguyên",
            "Trọng lực yếu đi khi tốc độ cao hơn",
          ],
          correctIndex: 1,
          explanation: "Công thức lực nâng có V bình phương, nên tăng tốc vừa phải cũng làm lực nâng tăng mạnh.",
        },
        previewQuestion: "Mật độ, diện tích cánh và tốc độ đặt lực nâng của máy bay phản lực nặng thế nào?",
        openQuestions: [
          "Máy tính bay nên chia quyền điều khiển thế nào khi máy bay nặng gần thất tốc trong nhiễu động?",
          "Cánh biến hình hoặc cánh mềm lấy lại bao nhiêu lực nâng so với cánh tà hiện nay?",
          "Bố trí cánh và động cơ nào có thể nâng máy bay điện tương lai với khối lượng pin hiện nay?",
        ],
      },
    },
  },
});
