import { defineCoreTopic, svg } from "../define.ts";

export const howAirplanesStayUp = defineCoreTopic({
  slug: "how-airplanes-stay-up",
  category: "science",
  illustrationSvg: svg(
    `<defs><linearGradient id="how-airplanes-stay-up-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FA3DB"/><stop offset="1" stop-color="#D3EDFA"/></linearGradient></defs>
     <rect width="320" height="200" fill="url(#how-airplanes-stay-up-sky)"/><circle cx="276" cy="30" r="24" fill="#FFE9A8" opacity=".5"/><circle cx="276" cy="30" r="15" fill="#FFD43B"/><path transform="translate(52 34) scale(0.8)" d="M-30 8 Q-40 -4 -24 -8 Q-20 -22 -4 -18 Q8 -28 20 -14 Q36 -12 32 8 Z" fill="#fff" opacity="0.8"/><path transform="translate(228 160) scale(0.9)" d="M-30 8 Q-40 -4 -24 -8 Q-20 -22 -4 -18 Q8 -28 20 -14 Q36 -12 32 8 Z" fill="#fff" opacity="0.75"/>
     <path d="M0 172 Q70 146 150 170 T320 162 V200 H0 Z" fill="#6DB36A"/><path d="M0 186 Q90 164 180 186 T320 182 V200 H0 Z" fill="#4E9A4B"/>
     <g transform="rotate(-7 160 92)">
     <path d="M236 82 L268 40 H286 L272 84 Z" fill="#E07A5F"/><path d="M258 52 L264 44 H284 L281 52 Z" fill="#F6C453"/>
     <path d="M150 80 L186 52 H198 L184 82 Z" fill="#B9CBD9"/>
     <path d="M34 92 Q40 70 82 68 H240 Q276 70 290 78 Q270 96 220 108 H84 Q42 110 34 92 Z" fill="#F9F7F3"/><path d="M36 97 Q120 104 262 92 Q240 104 220 108 H84 Q46 110 36 97 Z" fill="#E07A5F"/>
     <path d="M44 82 Q50 72 66 71 L68 82 Z" fill="#355070"/><path d="M47 80 L52 75" stroke="#BDE8F2" stroke-width="2" stroke-linecap="round"/>
     <g fill="#4FA3DB"><rect x="84" y="76" width="8" height="10" rx="3.500"/><rect x="99" y="76" width="8" height="10" rx="3.500"/><rect x="114" y="76" width="8" height="10" rx="3.500"/><rect x="129" y="76" width="8" height="10" rx="3.500"/><rect x="144" y="76" width="8" height="10" rx="3.500"/><rect x="159" y="76" width="8" height="10" rx="3.500"/><rect x="174" y="76" width="8" height="10" rx="3.500"/><rect x="189" y="76" width="8" height="10" rx="3.500"/><rect x="204" y="76" width="8" height="10" rx="3.500"/><rect x="219" y="76" width="8" height="10" rx="3.500"/></g><g fill="#E8B58C"><circle cx="103" cy="82" r="3"/><circle cx="163" cy="82" r="3"/><circle cx="208" cy="82" r="3"/></g><g fill="#2B1B17"><path d="M100 81 a3 3 0 0 1 6 0 Z M160 81 a3 3 0 0 1 6 0 Z M205 81 a3 3 0 0 1 6 0 Z"/></g>
     <path d="M248 84 L296 74 L302 80 L262 92 Z" fill="#B9CBD9"/>
     <path d="M122 96 Q126 90 140 92 L222 134 Q226 140 214 140 Q172 128 122 100 Z" fill="#8FA9BC"/><path d="M122 96 Q126 90 140 92 L222 134 Q174 120 122 96 Z" fill="#DCE7EE"/>
     <path d="M130 112 h26 q8 6 0 13 h-26 Z" fill="#355070"/><ellipse cx="130" cy="118.500" rx="4.500" ry="7.500" fill="#F6C453"/></g>
     <g stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round"><path d="M14 134 Q80 128 122 136 Q178 146 226 184" stroke-dasharray="14 7"/><path d="M22 148 Q80 142 112 148 Q160 156 198 188" stroke-dasharray="14 7"/><path d="M30 60 Q90 34 154 52 T250 58" stroke-dasharray="14 7"/></g>
     <path d="M238.9 194.8 L223 189.4 L230.8 180.1ZM210.7 199 L195 193.1 L203.1 184Z" fill="#fff"/>
     <path d="M166 62 V32 H156 L173 10 L190 32 H180 V62 Z" fill="#FFD43B" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>
     <g transform="translate(74 190) scale(1.1)"><path d="M-3 -8 V0 M3 -8 V0" stroke="#355070" stroke-width="4" stroke-linecap="round"/><path d="M-7 -6 Q-8 -23 0 -23 Q8 -23 7 -6 Z" fill="#EF476F"/><path d="M5 -18 L15 -27 M-5 -18 L-11 -10" stroke="#E8B58C" stroke-width="3.600" stroke-linecap="round" fill="none"/><circle cy="-30" r="7.500" fill="#E8B58C"/><path d="M-7.500 -28 Q-10 -39 0 -39 Q10 -39 7.500 -28 Q4 -35 -2 -34 Q-6 -34 -7.500 -28 Z" fill="#2B1B17"/><circle cx="-2.5" cy="-29" r="1.200" fill="#1D2338"/><circle cx="2.5" cy="-29" r="1.200" fill="#1D2338"/><path d="M-2 -25.500 q2 2.500 4 0" stroke="#1D2338" stroke-width="1.200" fill="none" stroke-linecap="round"/></g><path d="M88 160 L108 148 L99 163 L96 159 Z" fill="#fff"/><path d="M96 159 L108 148 L97 165 Z" fill="#C9D9E4"/>`,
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
        body: "In inviscid theory a wing develops circulation, a net swirl added to the straight flow past it. The Kutta condition requires smooth flow off the sharp trailing edge, which selects the circulation and therefore the lift. For a 2D airfoil, lift per unit span is ρVΓ, the Kutta-Joukowski result: air density times speed times circulation. Real flows need viscosity to establish that circulation, through a starting vortex left behind at takeoff.\n\nThis does not replace the everyday accounts. NASA points out that both the pressure difference and the turning of the air are correct ways to find the same force. What fails is the claim that air must hurry over a longer top surface to rejoin the air below. A flat paper airplane has equal surfaces, and it flies.\n\nFinite wings shed tip vortices, as high-pressure air below slips around the ends. Downwash tilts the local flow and creates induced drag. That drag grows with the square of the lift coefficient and falls as wings get longer and narrower: double the aspect ratio, and its coefficient halves. Winglets weaken the tip vortex. In NASA flight tests on a Boeing 707-type airliner, they cut fuel use by 6.5%.\n\nThe boundary layer, the thin film of slowed air on the skin, sets the limits. It can be laminar or turbulent. Its air has little energy, so changes in pressure can push it off the wing. That separation limits maximum lift and causes stall. Near the speed of sound, shock waves add drag, and swept wings delay them to higher speeds.\n\nDesigners trade lift, drag, structural weight, and control, using wind tunnels and computational fluid dynamics. Computers still struggle in one place. A 2014 study for NASA found that their use was severely limited by poor predictions of turbulent flow with large regions of separation. More detailed simulation of the eddies would help, but it was expected to stay impractical for many important cases. So the edge of stall, where safety matters most, is also where the theory is hardest to compute.",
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
        title: "Vì sao máy bay bay được trên trời?",
        dek: "Cánh đẩy không khí xuống, và không khí đẩy máy bay lên.",
        body: "Máy bay rất nặng, nhưng đôi cánh có hình dáng rất hợp để đẩy không khí. Khi máy bay lao về phía trước, cánh đẩy không khí xuống dưới. Không khí đẩy ngược lại, và lực đẩy ấy giữ máy bay trên trời.\n\nĐộng cơ giữ máy bay chạy đủ nhanh để cánh tiếp tục làm việc. Nếu máy bay chậm quá, cánh không đẩy đủ không khí, và máy bay bắt đầu hạ xuống.",
        keyTakeaways: [
          "Cánh đẩy không khí xuống.",
          "Không khí đẩy máy bay lên.",
          "Máy bay phải giữ tốc độ đủ lớn.",
        ],
        didYouKnow: "Máy bay giấy cũng bay theo cách ấy: nhờ không khí chuyển động và nhờ hình dáng đôi cánh.",
        quiz: {
          question: "Điều gì chủ yếu giữ cho máy bay ở trên cao?",
          choices: [
            "Lớp sơn trên cánh",
            "Cánh đẩy không khí xuống nên không khí đẩy ngược lên",
            "Nam châm trong mây",
          ],
          correctIndex: 1,
          explanation: "Cánh đổi hướng dòng không khí và đẩy nó xuống dưới. Nhờ vậy mới có lực nâng.",
        },
      },
      explorer: {
        title: "Lực nâng, cánh và không khí chuyển động",
        dek: "Cánh là cỗ máy biến tốc độ lao tới thành lực hướng lên.",
        body: "Lực nâng là lực hướng lên tác dụng lên cánh. Nó xuất hiện khi không khí chảy quanh một cánh nghiêng hoặc cong. Cánh làm lệch không khí xuống dưới. Theo định luật III Newton, không khí tác dụng lên cánh một lực hướng lên có cùng độ lớn.\n\nCách giải thích theo Bernoulli cũng hữu ích. Không khí phía trên cánh thường chảy nhanh hơn phía dưới, mà nơi nào khí chảy nhanh hơn thì áp suất thấp hơn. Chênh lệch áp suất ấy góp thêm vào lực nâng. Cánh thật vừa đẩy không khí xuống, vừa nhờ áp suất khác nhau quanh cánh.\n\nPhi công tăng giảm lực nâng bằng tốc độ và góc tấn, tức độ nghiêng của cánh so với luồng khí tới. Góc quá lớn làm cánh thất tốc: dòng khí êm tách khỏi cánh và lực nâng sụt hẳn.",
        keyTakeaways: [
          "Lực nâng sinh ra khi cánh làm lệch không khí và khi áp suất hai mặt cánh chênh lệch.",
          "Tốc độ và góc tấn quyết định cánh tạo bao nhiêu lực nâng.",
          "Thất tốc xảy ra khi dòng khí tách khỏi cánh.",
        ],
        didYouKnow: "Cánh nhỏ dựng ở đầu mút làm giảm các xoáy khí gây lãng phí năng lượng.",
        quiz: {
          question: "Thất tốc là gì?",
          choices: [
            "Động cơ hết sơn",
            "Dòng khí tách ra khiến cánh mất lực nâng đột ngột",
            "Máy bay bay nhanh hơn âm thanh",
          ],
          correctIndex: 1,
          explanation: "Khi vượt quá góc tấn tới hạn, dòng khí êm bị phá vỡ và lực nâng giảm.",
        },
      },
      adult: {
        title: "Vì sao máy bay bay được trên không",
        dek: "Cánh tạo lực nâng bằng cách đẩy không khí xuống và làm áp suất quanh cánh thay đổi.",
        body: "Máy bay giữ được độ cao khi lực nâng cân bằng trọng lượng. Cánh tạo lực nâng bằng cách bẻ dòng khí. Không khí rời mép sau với vận tốc hướng xuống, nên cánh nhận động lượng hướng lên. Áp suất phía trên cánh thấp hơn, phía dưới cao hơn. Đó vẫn là cùng một hiện tượng vật lý, chỉ là nhìn từ phía lực thay vì phía động lượng.\n\nNhiều người kể rằng hai luồng khí phải gặp lại nhau ở mép sau, hoặc đường phía trên dài hơn nên khí buộc phải chảy nhanh hơn. Cách kể ấy sai. Hình cánh, góc tấn và hoàn lưu mới quyết định tốc độ dòng khí, chứ không có cuộc đua nào để gặp lại nhau.\n\nĐộng cơ tạo lực đẩy để thắng lực cản. Cánh tà tăng độ cong và lực nâng ở tốc độ thấp khi cất hạ cánh. Phi công điều khiển bốn lực, gồm lực nâng, trọng lượng, lực đẩy và lực cản, để máy bay lên cao, bay bằng hoặc hạ xuống an toàn.",
        keyTakeaways: [
          "Bay ổn định khi lực nâng cân bằng trọng lượng.",
          "Dòng khí bị đẩy xuống và chênh lệch áp suất là hai cách nhìn cùng một lực nâng.",
          "Nói rằng hai luồng khí phải tới mép sau cùng lúc là sai.",
        ],
        didYouKnow: "Cánh vẫn bay được khi lộn ngược nếu chỉnh góc tấn để tiếp tục tạo lực nâng.",
        quiz: {
          question: "Cách giải thích phổ biến nào về lực nâng là sai?",
          choices: [
            "Cánh làm lệch không khí xuống dưới",
            "Không khí phía trên phải đi xa hơn và gặp không khí phía dưới ở mép sau",
            "Áp suất thường thấp hơn phía trên cánh đang nâng",
          ],
          correctIndex: 1,
          explanation: "Chuyện hai luồng khí tới nơi cùng lúc là hiểu lầm. Chúng không cần gặp lại nhau ở mép sau.",
        },
      },
      deep_dive: {
        title: "Hoàn lưu, điều kiện Kutta và cánh thật",
        dek: "Độ nhớt, xoáy khởi động và hình dạng cánh quyết định lực nâng thế nào.",
        body: "Trong lý thuyết bỏ qua độ nhớt, quanh cánh hình thành hoàn lưu, tức một dòng xoáy cộng thêm vào dòng khí thổi thẳng qua cánh. Điều kiện Kutta đòi hỏi dòng khí rời mép sau sắc một cách êm, từ đó xác định hoàn lưu và lực nâng. Với cánh hai chiều, lực nâng trên mỗi đơn vị sải cánh là ρVΓ, tức mật độ không khí nhân tốc độ nhân hoàn lưu. Đó là kết quả Kutta-Joukowski. Trong không khí thật, phải có độ nhớt thì hoàn lưu mới hình thành, và một xoáy khởi động bị bỏ lại lúc cất cánh.\n\nLý thuyết này không phủ nhận những cách giải thích quen thuộc. NASA chỉ ra rằng tính theo chênh lệch áp suất hay theo việc dòng khí bị bẻ hướng đều đúng, vì cùng cho ra một lực. Cái sai là chuyện không khí phải chạy vội qua mặt trên dài hơn để kịp gặp phần không khí bên dưới. Máy bay giấy có hai mặt cánh phẳng dài bằng nhau mà vẫn bay.\n\nCánh thật có hai đầu mút, và ở đó khí áp suất cao bên dưới luồn lên trên, tạo thành xoáy đầu cánh. Dòng khí dạt xuống làm nghiêng luồng khí quanh cánh và sinh ra lực cản cảm ứng. Lực cản này tăng theo bình phương hệ số lực nâng và giảm khi cánh dài và hẹp hơn: độ dãn dài của cánh tăng gấp đôi thì hệ số lực cản này giảm một nửa. Cánh nhỏ dựng ở đầu mút làm yếu xoáy. Khi NASA bay thử trên một máy bay cỡ Boeing 707, chúng giúp giảm 6,5% nhiên liệu.\n\nLớp biên, lớp không khí mỏng bị chậm lại sát mặt cánh, đặt ra các giới hạn. Nó có thể chảy tầng hoặc chảy rối. Không khí trong lớp này ít năng lượng, nên áp suất thay đổi có thể đẩy nó rời khỏi cánh. Khi dòng khí tách ra như vậy, lực nâng không tăng thêm được nữa và cánh thất tốc. Gần tốc độ âm thanh, sóng xung kích làm tăng lực cản, và cánh cụp về phía sau giúp đẩy lùi hiện tượng này đến tốc độ cao hơn.\n\nNgười thiết kế phải cân nhắc giữa lực nâng, lực cản, khối lượng kết cấu và khả năng điều khiển, nhờ ống khí động và mô phỏng dòng khí trên máy tính. Máy tính vẫn vướng ở một chỗ. Một nghiên cứu làm cho NASA năm 2014 nhận định rằng việc sử dụng mô phỏng bị hạn chế nhiều, vì nó dự đoán kém dòng chảy rối có những vùng tách lớn. Mô phỏng chi tiết hơn từng xoáy sẽ có ích, nhưng được cho là còn lâu mới dùng được trong nhiều trường hợp quan trọng. Vì vậy, sát ngưỡng thất tốc, nơi an toàn quan trọng nhất, cũng là nơi khó tính toán nhất.",
        keyTakeaways: [
          "Trong lý thuyết cổ điển, hoàn lưu cùng điều kiện Kutta quyết định lực nâng của cánh.",
          "Xoáy đầu mút làm dòng khí dạt xuống và gây lực cản cảm ứng trên cánh hữu hạn.",
          "Lớp biên nhớt quyết định thất tốc, lực cản và lực nâng cực đại.",
        ],
        didYouKnow: "Trong ống khí động, có thể dùng khói để nhìn thấy xoáy khởi động, xoáy cân bằng với hoàn lưu quanh cánh.",
        quiz: {
          question: "Điều kiện Kutta đòi hỏi điều gì?",
          choices: [
            "Khí phía trên và phía dưới cánh tới mép sau cùng lúc",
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
