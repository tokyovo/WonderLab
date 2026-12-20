import { defineTopic } from "../define.ts";

export const howDoRocketsLaunch = defineTopic({
  slug: "how-do-rockets-launch",
  category: "space",
  widgetId: "rocket-thrust",
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#0E1A2B\"/><polygon points=\"160,20 190,120 130,120\" fill=\"#F4F1EA\"/><rect x=\"142\" y=\"120\" width=\"36\" height=\"28\" fill=\"#E07A5F\"/><path d=\"M150 148 L160 190 L170 148\" fill=\"#F6C453\"/><circle cx=\"70\" cy=\"50\" r=\"2\" fill=\"#fff\"/><circle cx=\"250\" cy=\"40\" r=\"2\" fill=\"#fff\"/></svg>",
  relatedSlugs: [
    "how-airplanes-stay-up",
    "time-near-black-holes",
    "tardigrades-in-space",
  ],
  vocabulary: [
    {
      id: "thrust",
      term: {
        en: "thrust",
        vi: "lực đẩy",
      },
      explanation: {
        en: "The forward force from throwing mass backward.",
        vi: "Lực tới trước nhờ ném khối lượng ra phía sau.",
      },
    },
    {
      id: "mass",
      term: {
        en: "mass",
        vi: "khối lượng",
      },
      explanation: {
        en: "How much matter the rocket has. More mass needs more thrust to accelerate.",
        vi: "Lượng vật chất của tên lửa. Khối lượng lớn cần lực đẩy lớn hơn để tăng tốc.",
      },
    },
    {
      id: "gravity",
      term: {
        en: "gravity",
        vi: "trọng lực",
      },
      explanation: {
        en: "Earth's pull that a rocket must overcome to climb.",
        vi: "Lực hút của Trái Đất mà tên lửa phải thắng để leo lên.",
      },
    },
    {
      id: "orbit",
      term: {
        en: "orbit",
        vi: "quỹ đạo",
      },
      explanation: {
        en: "A falling path that keeps missing Earth because of sideways speed.",
        vi: "Đường rơi cứ trượt khỏi Trái Đất nhờ tốc độ ngang.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A rocket needs air to push against.",
      reality: "A rocket pushes on its own exhaust. It works in vacuum because action and reaction do not need outside air.",
    },
    vi: {
      myth: "Tên lửa cần không khí để đẩy vào.",
      reality: "Tên lửa đẩy vào chính khí xả của nó. Trong chân không vẫn chạy vì phản lực không cần không khí bên ngoài.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how does a rocket climb?",
      choices: [
        "Wings lift it like a plane",
        "It throws mass backward and is pushed forward",
        "It floats on helium",
      ],
      correctIndex: 1,
      explanation: "Thrust comes from accelerating exhaust backward.",
    },
    vi: {
      question: "Đoán trước: tên lửa leo lên thế nào?",
      choices: [
        "Cánh nâng như máy bay",
        "Ném khối lượng ra sau và bị đẩy tới",
        "Nổi nhờ helium",
      ],
      correctIndex: 1,
      explanation: "Lực đẩy đến từ việc gia tốc khí xả ra phía sau.",
    },
  },
  coReadPrompts: {
    en: [
      "If you jump off a skateboard, what happens to the board?",
      "Why does a rocket get lighter as it burns fuel?",
      "What is different about flying in air and flying in space?",
    ],
    vi: [
      "Nếu nhảy khỏi ván trượt, ván sẽ sao?",
      "Vì sao tên lửa nhẹ dần khi đốt nhiên liệu?",
      "Bay trong không khí khác bay trong vũ trụ chỗ nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do rockets launch into space?",
        dek: "They throw hot gas down, so the rocket is pushed up.",
        body: "A rocket launch is a giant push. The engines throw hot gas downward very fast. The rocket is pushed the other way, upward.\n\nThis works even in space, where there is almost no air. The rocket does not need to push on the sky. It needs enough thrust to beat its weight. As fuel burns, the rocket gets lighter and can speed up. Engineers such as Katherine Johnson calculated paths that helped people reach orbit and the Moon.",
        keyTakeaways: [
          "Rockets throw gas one way and move the other way.",
          "They work in space without pushing on air.",
          "Burning fuel makes the rocket lighter.",
        ],
        didYouKnow: "A balloon that zooms when you let go is a toy rocket.",
        quiz: {
          question: "What pushes a rocket upward?",
          choices: [
            "Air holding it like a kite",
            "Hot gas thrown downward",
            "The Moon's light",
          ],
          correctIndex: 1,
          explanation: "Exhaust going down means the rocket is pushed up.",
        },
        previewQuestion: "If gas shoots down, which way does the rocket go?",
        tryAtHome: {
          title: "Balloon rocket",
          materials: [
            "A balloon",
            "A straw",
            "Tape",
            "String",
          ],
          steps: [
            "Thread string through a straw and tape the straw to an inflated balloon.",
            "Let go. Air rushing one way sends the balloon the other way.",
          ],
        },
      },
      explorer: {
        title: "Thrust, mass, and getting to orbit",
        dek: "Newton's third law plus the rocket equation.",
        body: "Rocket engines accelerate propellant backward. By momentum conservation, the vehicle gains forward momentum. Thrust is roughly exhaust speed times mass flow. Weight is mass times g. If thrust exceeds weight, the rocket can climb.\n\nAs propellant leaves, mass drops, so the same thrust gives more acceleration. Reaching orbit is not only going up. The rocket must also gain sideways speed so it keeps falling around Earth. Staging drops empty tanks to shed dead mass.",
        keyTakeaways: [
          "Thrust comes from momentum of exhaust.",
          "Thrust must beat weight to climb.",
          "Orbit needs high sideways speed, not only altitude.",
        ],
        didYouKnow: "Most of a launch vehicle's mass at liftoff is propellant.",
        quiz: {
          question: "Why do rockets drop empty stages?",
          choices: [
            "To look smaller",
            "To shed mass that no longer helps",
            "To cool the engines",
          ],
          correctIndex: 1,
          explanation: "Empty tanks are dead mass; dropping them improves acceleration.",
        },
        previewQuestion: "Why must thrust be larger than weight at liftoff?",
        tryAtHome: {
          title: "Mass and push with a toy car",
          materials: [
            "A toy car",
            "Coins as payload",
          ],
          steps: [
            "Push the empty car and note how it rolls.",
            "Add coins and push with the same effort. More mass, less acceleration.",
          ],
        },
      },
      adult: {
        title: "How rockets reach space",
        dek: "Thrust-to-weight, the rocket equation, and orbital velocity.",
        body: "A launch is a fight between thrust, weight, drag, and gravity losses. Engines produce thrust by expanding hot gas through a nozzle. In vacuum the same momentum principle holds; there is no need to push on air.\n\nThe Tsiolkovsky rocket equation shows why mass ratio matters: each extra kilogram of payload or structure demands more propellant. Gravity losses punish a slow climb, while drag punishes a fast climb in thick air, so trajectories pitch over. Orbital flight needs about 7.8 km/s sideways in low Earth orbit, plus losses. Guidance work by Katherine Johnson and later mixed teams of women and men made those burns precise.",
        keyTakeaways: [
          "Rockets work by momentum, including in vacuum.",
          "Mass ratio dominates the rocket equation.",
          "Orbit is a high-speed fall around Earth.",
        ],
        didYouKnow: "A rocket can throttle, gimbal engines, and stage to steer and shed mass.",
        quiz: {
          question: "What extra speed does low Earth orbit need besides climbing?",
          choices: [
            "No extra speed",
            "About 7.8 km/s sideways",
            "Only the speed of sound",
          ],
          correctIndex: 1,
          explanation: "Orbital velocity in LEO is about 7.8 km/s.",
        },
        previewQuestion: "Why is orbit more than just going high?",
      },
      deep_dive: {
        title: "Propulsion, losses, and launch windows",
        dek: "Specific impulse, delta-v budgets, and why rockets stage.",
        body: "Specific impulse measures how efficiently propellant becomes momentum. Chemical engines sit near a few hundred seconds; higher exhaust speed helps, but chamber temperature and materials limit it. The delta-v budget adds orbital speed, gravity losses, drag losses, and steering.\n\nStaging is a discrete way to improve mass ratio. Reuse trades some performance for cost. Launch windows for interplanetary shots depend on orbital geometry, not weather alone. Open engineering problems include methane engines, densified propellants, and safe high-rate launch without untenable debris risk.",
        keyTakeaways: [
          "Specific impulse and mass ratio set chemical rocket performance.",
          "Delta-v budgets include losses, not just orbital speed.",
          "Staging and reuse are mass and cost trades.",
        ],
        didYouKnow: "The rocket equation is exponential: small efficiency gains can save a lot of propellant.",
        quiz: {
          question: "What does specific impulse measure?",
          choices: [
            "Paint quality",
            "How efficiently propellant produces impulse",
            "Only engine noise",
          ],
          correctIndex: 1,
          explanation: "Isp is impulse per unit propellant weight, a proxy for exhaust speed.",
        },
        previewQuestion: "Why does the rocket equation punish extra dry mass so harshly?",
        openQuestions: [
          "How far can full reuse go before refurbishment costs erase the gain?",
          "What debris rules keep high launch rates sustainable?",
          "Can nuclear thermal or other advanced propulsion beat chemical Isp for crew Mars trips?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tên lửa phóng vào vũ trụ thế nào?",
        dek: "Chúng ném khí nóng xuống, nên tên lửa bị đẩy lên.",
        body: "Phóng tên lửa là một cú đẩy khổng lồ. Động cơ ném khí nóng xuống rất nhanh. Tên lửa bị đẩy theo chiều ngược lại, tức là lên.\n\nĐiều này vẫn đúng trong vũ trụ, nơi gần như không có không khí. Tên lửa không cần đẩy vào bầu trời. Nó cần đủ lực đẩy để thắng trọng lượng. Khi nhiên liệu cháy, tên lửa nhẹ dần và có thể tăng tốc. Các kỹ sư như Katherine Johnson tính đường bay giúp con người tới quỹ đạo và Mặt Trăng.",
        keyTakeaways: [
          "Tên lửa ném khí một phía và chuyển động phía kia.",
          "Chúng chạy trong vũ trụ mà không cần đẩy vào không khí.",
          "Đốt nhiên liệu làm tên lửa nhẹ hơn.",
        ],
        didYouKnow: "Quả bóng bay vụt đi khi buông tay là một tên lửa đồ chơi.",
        quiz: {
          question: "Cái gì đẩy tên lửa lên?",
          choices: [
            "Không khí giữ như diều",
            "Khí nóng bị ném xuống",
            "Ánh sáng Mặt Trăng",
          ],
          correctIndex: 1,
          explanation: "Khí xả đi xuống nghĩa là tên lửa bị đẩy lên.",
        },
        previewQuestion: "Nếu khí phụt xuống, tên lửa đi hướng nào?",
        tryAtHome: {
          title: "Tên lửa bóng bay",
          materials: [
            "Một quả bóng bay",
            "Một ống hút",
            "Băng dính",
            "Dây",
          ],
          steps: [
            "Xỏ dây qua ống hút và dán ống vào bóng đã thổi.",
            "Buông tay. Khí phụt một phía làm bóng đi phía kia.",
          ],
        },
      },
      explorer: {
        title: "Lực đẩy, khối lượng, và lên quỹ đạo",
        dek: "Định luật ba Newton cộng phương trình tên lửa.",
        body: "Động cơ tên lửa gia tốc chất đẩy ra sau. Theo bảo toàn động lượng, tàu nhận động lượng tới. Lực đẩy gần bằng tốc độ xả nhân lưu lượng khối. Trọng lượng bằng khối lượng nhân g. Nếu lực đẩy vượt trọng lượng, tên lửa leo được.\n\nKhi chất đẩy rời đi, khối lượng giảm, nên cùng lực đẩy cho gia tốc lớn hơn. Lên quỹ đạo không chỉ là đi lên. Tên lửa còn phải đạt tốc độ ngang để cứ rơi vòng quanh Trái Đất. Tách tầng bỏ thùng rỗng để vứt khối lượng chết.",
        keyTakeaways: [
          "Lực đẩy đến từ động lượng khí xả.",
          "Lực đẩy phải thắng trọng lượng để leo.",
          "Quỹ đạo cần tốc độ ngang lớn, không chỉ độ cao.",
        ],
        didYouKnow: "Phần lớn khối lượng tên lửa lúc phóng là chất đẩy.",
        quiz: {
          question: "Vì sao tên lửa bỏ tầng rỗng?",
          choices: [
            "Để trông nhỏ hơn",
            "Để vứt khối lượng không còn giúp ích",
            "Để làm mát động cơ",
          ],
          correctIndex: 1,
          explanation: "Thùng rỗng là khối lượng chết; bỏ đi thì gia tốc tốt hơn.",
        },
        previewQuestion: "Vì sao lúc phóng lực đẩy phải lớn hơn trọng lượng?",
        tryAtHome: {
          title: "Khối lượng và lực đẩy với xe đồ chơi",
          materials: [
            "Một xe đồ chơi",
            "Đồng xu làm hàng",
          ],
          steps: [
            "Đẩy xe rỗng và xem nó lăn.",
            "Thêm xu rồi đẩy cùng sức. Khối lượng lớn hơn, gia tốc nhỏ hơn.",
          ],
        },
      },
      adult: {
        title: "Tên lửa lên vũ trụ thế nào",
        dek: "Tỉ số lực đẩy trên trọng lượng, phương trình tên lửa, và vận tốc quỹ đạo.",
        body: "Một lần phóng là cuộc đấu giữa lực đẩy, trọng lượng, lực cản và tổn hao hấp dẫn. Động cơ tạo lực đẩy bằng cách giãn khí nóng qua loa phụt. Trong chân không cùng nguyên lý động lượng vẫn đúng; không cần đẩy vào không khí.\n\nPhương trình Tsiolkovsky cho thấy tỉ số khối lượng quan trọng: mỗi kilogram hàng hoặc kết cấu thêm đòi hỏi thêm chất đẩy. Tổn hao hấp dẫn phạt cú leo chậm, còn lực cản phạt cú leo nhanh trong không khí dày, nên quỹ đạo nghiêng dần. Bay quỹ đạo cần khoảng 7,8 km/s theo phương ngang ở quỹ đạo thấp, cộng tổn hao. Công việc dẫn đường của Katherine Johnson và các nhóm nam nữ sau này làm những lần đốt máy chính xác.",
        keyTakeaways: [
          "Tên lửa chạy nhờ động lượng, kể cả trong chân không.",
          "Tỉ số khối lượng chi phối phương trình tên lửa.",
          "Quỹ đạo là cú rơi tốc độ cao quanh Trái Đất.",
        ],
        didYouKnow: "Tên lửa có thể chỉnh lực, xoay động cơ và tách tầng để lái và vứt khối lượng.",
        quiz: {
          question: "Quỹ đạo thấp cần thêm tốc độ gì ngoài việc leo cao?",
          choices: [
            "Không cần thêm",
            "Khoảng 7,8 km/s theo phương ngang",
            "Chỉ tốc độ âm thanh",
          ],
          correctIndex: 1,
          explanation: "Vận tốc quỹ đạo thấp khoảng 7,8 km/s.",
        },
        previewQuestion: "Vì sao lên quỹ đạo không chỉ là bay cao?",
      },
      deep_dive: {
        title: "Động cơ đẩy, tổn hao, và cửa sổ phóng",
        dek: "Xung riêng, ngân sách delta-v, và vì sao tên lửa tách tầng.",
        body: "Xung riêng đo hiệu quả biến chất đẩy thành động lượng. Động cơ hóa học nằm quanh vài trăm giây; tốc độ xả cao hơn thì tốt, nhưng nhiệt buồng và vật liệu giới hạn. Ngân sách delta-v cộng vận tốc quỹ đạo, tổn hao hấp dẫn, tổn hao cản và lái.\n\nTách tầng là cách rời rạc để cải thiện tỉ số khối lượng. Tái sử dụng đổi một phần hiệu năng lấy chi phí. Cửa sổ phóng liên hành tinh phụ thuộc hình học quỹ đạo, không chỉ thời tiết. Bài toán kỹ thuật mở gồm động cơ methane, chất đẩy làm đặc, và phóng tần suất cao an toàn mà không để rác vũ trụ vượt mức chịu được.",
        keyTakeaways: [
          "Xung riêng và tỉ số khối lượng đặt hiệu năng tên lửa hóa học.",
          "Ngân sách delta-v gồm tổn hao, không chỉ vận tốc quỹ đạo.",
          "Tách tầng và tái sử dụng là đánh đổi khối lượng và chi phí.",
        ],
        didYouKnow: "Phương trình tên lửa là hàm mũ: tăng hiệu suất nhỏ có thể tiết kiệm nhiều chất đẩy.",
        quiz: {
          question: "Xung riêng đo gì?",
          choices: [
            "Chất lượng sơn",
            "Hiệu quả chất đẩy tạo xung",
            "Chỉ tiếng ồn động cơ",
          ],
          correctIndex: 1,
          explanation: "Isp là xung trên đơn vị trọng lượng chất đẩy, gần với tốc độ xả.",
        },
        previewQuestion: "Vì sao phương trình tên lửa phạt khối lượng khô thêm rất nặng?",
        openQuestions: [
          "Tái sử dụng toàn phần đi được bao xa trước khi chi phí tân trang xóa lợi ích?",
          "Luật rác nào giữ tần suất phóng cao bền vững?",
          "Đẩy nhiệt hạt nhân hoặc động cơ tiên tiến khác có vượt Isp hóa học cho chuyến sao Hỏa có người không?",
        ],
      },
    },
  },
});
