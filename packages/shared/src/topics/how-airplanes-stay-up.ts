import { defineCoreTopic, svg } from "../define.ts";

export const howAirplanesStayUp = defineCoreTopic({
  slug: "how-airplanes-stay-up",
  category: "science",
  illustrationSvg: svg(
    `<ellipse cx="160" cy="150" rx="120" ry="18" fill="#D9E8F5"/>
     <path d="M40 110 L250 95 L270 108 L250 118 L90 128 Z" fill="#F4F1EA"/>
     <path d="M150 100 L175 55 L190 58 L175 102 Z" fill="#E07A5F"/>
     <circle cx="78" cy="118" r="7" fill="#2B2D42"/>
     <path d="M250 100 L290 88 L292 96 L255 112 Z" fill="#3D5A80"/>`,
    "#8ECAE6",
  ),
  content: {
    en: {
      kids: {
        title: "How do airplanes stay in the sky?",
        dek: "Wings push air down, and the air pushes the plane up.",
        body: "An airplane is heavy, but its wings are shaped to grab air. As the plane races forward, the wing shoves air downward. The air shoves back, and that push holds the plane up.\n\nThe engines keep the plane moving fast enough for the wings to keep working. If the plane goes too slowly, the wings cannot push enough air, and the plane starts to sink.",
        keyTakeaways: [
          "Wings push air down.",
          "The air pushes the plane up.",
          "The plane must keep moving fast enough.",
        ],
        didYouKnow: "A paper airplane flies with the same idea: moving air and a wing shape.",
        quiz: {
          question: "What mainly holds a flying airplane up?",
          choices: [
            "The paint on the wings",
            "Wings pushing air down so air pushes back",
            "Magnets in the clouds",
          ],
          correctIndex: 1,
          explanation: "Lift comes from the wing changing the flow of air and pushing it downward.",
        },
      },
      explorer: {
        title: "Lift, wings, and moving air",
        dek: "A wing is a machine for turning forward speed into upward force.",
        body: "Lift is the upward force on a wing. It appears when air flows around a wing that is tilted or curved. The wing deflects air downward. By Newton's third law, the air exerts an equal upward force on the wing.\n\nThe Bernoulli story is also useful. Air often moves faster over the top of a wing than under it, and faster-moving air is at lower pressure. The pressure difference adds to lift. Real wings use both the downward push of air and the pressure pattern around the wing.\n\nPilots change lift with speed and with the angle of attack, the tilt of the wing into the oncoming air. Too steep an angle stalls the wing: the smooth flow breaks away and lift collapses.",
        keyTakeaways: [
          "Lift comes from deflecting air and from pressure differences.",
          "Speed and angle of attack control how much lift a wing makes.",
          "A stall happens when airflow separates from the wing.",
        ],
        didYouKnow: "Winglets at the tips reduce swirling vortices that waste energy.",
        quiz: {
          question: "What is a stall?",
          choices: [
            "The engines running out of paint",
            "Airflow separating so the wing suddenly loses lift",
            "The plane flying faster than sound",
          ],
          correctIndex: 1,
          explanation: "Past a critical angle of attack, smooth flow breaks down and lift drops.",
        },
      },
      adult: {
        title: "Why airplanes stay in the air",
        dek: "Wings generate lift by accelerating air downward and shaping pressure.",
        body: "An airplane stays up when lift balances weight. The wing produces lift by turning the airflow. Air leaves the trailing edge with a downward velocity, so the wing gains upward momentum. Pressure is lower above the wing and higher below it, which is the same physics seen from the force side rather than the momentum side.\n\nPopular tellings that say air must meet again at the trailing edge, or that the longer path over the top forces faster flow, are wrong. Flow speed is set by the wing shape, angle of attack, and circulation, not by a race to rejoin.\n\nEngines provide thrust to overcome drag. Flaps increase camber and lift at low speed for takeoff and landing. Pilots manage the four forces, lift, weight, thrust, and drag, so the airplane climbs, cruises, or descends under control.",
        keyTakeaways: [
          "Lift balances weight in steady flight.",
          "Downwash and pressure differences are two views of the same lift.",
          "The equal-transit-time explanation of lift is false.",
        ],
        didYouKnow: "A wing can fly upside down if the angle of attack is adjusted to keep producing lift.",
        quiz: {
          question: "Which popular explanation of lift is incorrect?",
          choices: [
            "Wings deflect air downward",
            "Air over the top must travel farther and meet air from below at the trailing edge",
            "Pressure is typically lower above a lifting wing",
          ],
          correctIndex: 1,
          explanation: "Equal transit time is a myth. Air parcels do not need to rejoin at the trailing edge.",
        },
      },
      deep_dive: {
        title: "Circulation, Kutta condition, and real wings",
        dek: "How viscosity, starting vortices, and wing geometry set lift.",
        body: "In inviscid theory a wing develops circulation. The Kutta condition requires smooth flow off the sharp trailing edge, which selects the circulation and therefore the lift. For a 2D airfoil, lift per unit span is ρ V Γ, the Kutta-Joukowski result. Real flows need viscosity to establish that circulation through a starting vortex left behind at takeoff.\n\nFinite wings shed tip vortices. Downwash tilts the local flow and creates induced drag, which is why high-aspect-ratio wings are efficient. Boundary layers can be laminar or turbulent. Separation limits maximum lift and sets stall behavior.\n\nComputational fluid dynamics and wind tunnels predict pressure distributions, but the design trade is always among lift, drag, structural weight, and control. Compressibility adds shock waves near transonic cruise, which is why airliners use swept wings.",
        keyTakeaways: [
          "Circulation plus the Kutta condition set airfoil lift in classical theory.",
          "Tip vortices cause downwash and induced drag on finite wings.",
          "Viscous boundary layers decide stall, drag, and maximum lift.",
        ],
        didYouKnow: "The starting vortex that balances a wing's circulation can be made visible with smoke in a wind tunnel.",
        quiz: {
          question: "What does the Kutta condition require?",
          choices: [
            "Equal travel time above and below the wing",
            "Smooth flow leaving a sharp trailing edge",
            "Zero viscosity everywhere around the aircraft",
          ],
          correctIndex: 1,
          explanation: "The Kutta condition selects the circulation by requiring flow to leave the trailing edge smoothly.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao máy bay ở lại trên trời?",
        dek: "Cánh đẩy không khí xuống, và không khí đẩy máy bay lên.",
        body: "Máy bay rất nặng, nhưng đôi cánh có hình để nắm lấy không khí. Khi máy bay lao về phía trước, cánh đẩy không khí xuống dưới. Không khí đẩy ngược lại, và lực đẩy ấy giữ máy bay trên trời.\n\nĐộng cơ giữ máy bay chạy đủ nhanh để cánh tiếp tục làm việc. Nếu máy bay chậm quá, cánh không đẩy đủ không khí, và máy bay bắt đầu hạ xuống.",
        keyTakeaways: [
          "Cánh đẩy không khí xuống.",
          "Không khí đẩy máy bay lên.",
          "Máy bay phải giữ tốc độ đủ lớn.",
        ],
        didYouKnow: "Máy bay giấy cũng bay nhờ cùng ý tưởng: không khí chuyển động và hình cánh.",
        quiz: {
          question: "Điều gì chủ yếu giữ máy bay đang bay ở trên cao?",
          choices: [
            "Lớp sơn trên cánh",
            "Cánh đẩy không khí xuống nên không khí đẩy lại",
            "Nam châm trong mây",
          ],
          correctIndex: 1,
          explanation: "Lực nâng đến từ việc cánh đổi dòng không khí và đẩy nó xuống dưới.",
        },
      },
      explorer: {
        title: "Lực nâng, cánh, và không khí chuyển động",
        dek: "Cánh là cỗ máy biến tốc độ tiến thành lực hướng lên.",
        body: "Lực nâng là lực hướng lên tác dụng lên cánh. Nó xuất hiện khi không khí chảy quanh một cánh nghiêng hoặc cong. Cánh làm lệch không khí xuống dưới. Theo định luật III Newton, không khí tác dụng lực hướng lên bằng độ lớn lên cánh.\n\nCâu chuyện Bernoulli cũng hữu ích. Không khí thường chảy nhanh hơn phía trên cánh so với phía dưới, và không khí chảy nhanh hơn thì áp suất thấp hơn. Chênh áp góp vào lực nâng. Cánh thật dùng cả việc đẩy không khí xuống lẫn mẫu áp suất quanh cánh.\n\nPhi công đổi lực nâng bằng tốc độ và góc tấn, tức độ nghiêng của cánh so với luồng khí tới. Góc quá lớn làm cánh thất tốc: dòng chảy êm bị tách và lực nâng sụp.",
        keyTakeaways: [
          "Lực nâng đến từ việc làm lệch không khí và từ chênh áp.",
          "Tốc độ và góc tấn quyết định cánh tạo bao nhiêu lực nâng.",
          "Thất tốc xảy ra khi dòng khí tách khỏi cánh.",
        ],
        didYouKnow: "Cánh nhỏ ở đầu mút giảm xoáy lãng phí năng lượng.",
        quiz: {
          question: "Thất tốc là gì?",
          choices: [
            "Động cơ hết sơn",
            "Dòng khí tách ra khiến cánh mất lực nâng đột ngột",
            "Máy bay bay nhanh hơn âm thanh",
          ],
          correctIndex: 1,
          explanation: "Quá góc tấn tới hạn, dòng chảy êm vỡ và lực nâng giảm.",
        },
      },
      adult: {
        title: "Vì sao máy bay ở lại trên không",
        dek: "Cánh tạo lực nâng bằng cách gia tốc không khí xuống và định hình áp suất.",
        body: "Máy bay ở lại trên cao khi lực nâng cân bằng trọng lượng. Cánh tạo lực nâng bằng cách bẻ dòng khí. Không khí rời mép sau với vận tốc hướng xuống, nên cánh nhận xung lượng hướng lên. Áp suất thấp hơn phía trên cánh và cao hơn phía dưới, đó cùng một vật lý nhìn từ phía lực thay vì phía xung lượng.\n\nCách kể phổ biến rằng không khí phải gặp lại ở mép sau, hoặc đường dài hơn phía trên buộc chảy nhanh hơn, là sai. Tốc độ dòng do hình cánh, góc tấn và hoàn lưu quyết định, không phải một cuộc đua để gặp lại nhau.\n\nĐộng cơ tạo lực đẩy để thắng lực cản. Cánh tà tăng độ cong và lực nâng ở tốc độ thấp khi cất hạ cánh. Phi công quản bốn lực nâng, trọng lượng, đẩy và cản để máy bay lên, bay bằng, hoặc hạ có kiểm soát.",
        keyTakeaways: [
          "Bay ổn định khi lực nâng cân bằng trọng lượng.",
          "Dòng khí bị đẩy xuống và chênh áp là hai cách nhìn cùng một lực nâng.",
          "Giải thích lực nâng bằng thời gian đi bằng nhau là sai.",
        ],
        didYouKnow: "Cánh vẫn bay được khi lộn ngược nếu chỉnh góc tấn để tiếp tục tạo lực nâng.",
        quiz: {
          question: "Giải thích phổ biến nào về lực nâng là sai?",
          choices: [
            "Cánh làm lệch không khí xuống dưới",
            "Không khí phía trên phải đi xa hơn và gặp không khí phía dưới ở mép sau",
            "Áp suất thường thấp hơn phía trên cánh đang nâng",
          ],
          correctIndex: 1,
          explanation: "Thời gian đi bằng nhau là hiểu lầm. Các phần không khí không cần gặp lại ở mép sau.",
        },
      },
      deep_dive: {
        title: "Hoàn lưu, điều kiện Kutta, và cánh thật",
        dek: "Độ nhớt, xoáy khởi động, và hình học cánh đặt lực nâng thế nào.",
        body: "Trong lý thuyết không nhớt, cánh phát triển hoàn lưu. Điều kiện Kutta đòi dòng chảy êm rời mép sau sắc, từ đó chọn hoàn lưu và lực nâng. Với cánh 2D, lực nâng trên một đơn vị sải là ρ V Γ, kết quả Kutta-Joukowski. Dòng thật cần độ nhớt để thiết lập hoàn lưu ấy qua một xoáy khởi động bỏ lại lúc cất cánh.\n\nCánh hữu hạn thải xoáy đầu mút. Downwash nghiêng dòng địa phương và tạo lực cản cảm ứng, nên cánh sải dài thì hiệu quả. Lớp biên có thể tầng hoặc rối. Tách dòng giới hạn lực nâng cực đại và quyết định hành vi thất tốc.\n\nCFD và ống khí động dự đoán phân bố áp suất, nhưng bài toán thiết kế luôn là đánh đổi giữa lực nâng, lực cản, khối lượng kết cấu và điều khiển. Nén được thêm sóng xung kích gần hành trình cận âm, nên máy bay chở khách dùng cánh xuôi.",
        keyTakeaways: [
          "Hoàn lưu cộng điều kiện Kutta đặt lực nâng cánh trong lý thuyết cổ điển.",
          "Xoáy đầu mút gây downwash và lực cản cảm ứng trên cánh hữu hạn.",
          "Lớp biên nhớt quyết định thất tốc, lực cản và lực nâng cực đại.",
        ],
        didYouKnow: "Xoáy khởi động cân với hoàn lưu của cánh có thể thấy được bằng khói trong ống khí động.",
        quiz: {
          question: "Điều kiện Kutta đòi hỏi điều gì?",
          choices: [
            "Thời gian đi bằng nhau phía trên và dưới cánh",
            "Dòng chảy êm rời mép sau sắc",
            "Độ nhớt bằng không quanh máy bay",
          ],
          correctIndex: 1,
          explanation: "Điều kiện Kutta chọn hoàn lưu bằng cách đòi dòng chảy rời mép sau một cách êm.",
        },
      },
    },
  },
});
