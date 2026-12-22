import { defineTopic } from "../define.ts";

export const whyDoEarthquakesHappen = defineTopic({
  slug: "why-do-earthquakes-happen",
  category: "nature",
  widgetId: "plate-stress",
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#C9844A\"/><path d=\"M20 140 L80 90 L130 130 L190 70 L250 120 L310 80\" stroke=\"#F4E1C1\" stroke-width=\"8\" fill=\"none\"/><rect x=\"0\" y=\"150\" width=\"320\" height=\"50\" fill=\"#6B4F3A\"/></svg>",
  relatedSlugs: [
    "mekong-delta-floods",
    "roman-concrete",
    "great-pyramid",
  ],
  vocabulary: [
    {
      id: "plate",
      term: {
        en: "tectonic plate",
        vi: "mảng kiến tạo",
      },
      explanation: {
        en: "A huge slab of Earth's outer shell that slowly moves.",
        vi: "Một tấm khổng lồ của lớp vỏ Trái Đất, chuyển động chậm.",
      },
    },
    {
      id: "fault",
      term: {
        en: "fault",
        vi: "đứt gãy",
      },
      explanation: {
        en: "A crack where rocks can slip past each other.",
        vi: "Vết nứt nơi đá có thể trượt qua nhau.",
      },
    },
    {
      id: "stress",
      term: {
        en: "stress",
        vi: "ứng suất",
      },
      explanation: {
        en: "Force stored in rock until it suddenly slips.",
        vi: "Lực tích trong đá đến khi bất ngờ trượt.",
      },
    },
    {
      id: "seismic",
      term: {
        en: "seismic wave",
        vi: "sóng địa chấn",
      },
      explanation: {
        en: "A wave of shaking that travels through Earth.",
        vi: "Sóng rung truyền qua Trái Đất.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Earthquakes happen because the ground randomly explodes.",
      reality: "Most earthquakes happen when stress on a fault overcomes friction and the rocks suddenly slip.",
    },
    vi: {
      myth: "Động đất xảy ra vì mặt đất tự nhiên nổ.",
      reality: "Phần lớn động đất xảy ra khi ứng suất trên đứt gãy thắng ma sát và đá bất ngờ trượt.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what causes most earthquakes?",
      choices: [
        "Underground thunder",
        "Sudden slip on a fault",
        "Ocean waves hitting cliffs",
      ],
      correctIndex: 1,
      explanation: "Stored stress is released when a fault slips.",
    },
    vi: {
      question: "Đoán trước: điều gì gây phần lớn động đất?",
      choices: [
        "Sấm dưới đất",
        "Đứt gãy bất ngờ trượt",
        "Sóng biển đập vách",
      ],
      correctIndex: 1,
      explanation: "Ứng suất tích sẵn được giải phóng khi đứt gãy trượt.",
    },
  },
  coReadPrompts: {
    en: [
      "Have you felt a truck rumble the floor? How is that different from an earthquake?",
      "What might happen if two rough blocks are pushed and then slip?",
      "Why do some places shake more often?",
    ],
    vi: [
      "Con đã thấy xe tải làm sàn rung chưa? Khác động đất chỗ nào?",
      "Nếu hai khối nhám bị đẩy rồi trượt thì sao?",
      "Vì sao một số nơi rung thường hơn?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do earthquakes happen?",
        dek: "Earth's outer shell is cracked into plates that sometimes slip.",
        body: "Earth's outer layer is broken into huge pieces called tectonic plates. Those plates move very slowly, about as fast as fingernails grow.\n\nWhere plates meet, rocks can stick. Stress builds. Then the rocks suddenly slip along a fault, and the ground shakes. Most of Vietnam is not on a giant plate edge, but nearby faults can still tremble. Seismologist Inge Lehmann showed that careful listening to earthquake waves can reveal Earth's hidden layers.",
        keyTakeaways: [
          "Earth's shell is made of moving plates.",
          "Stuck rocks store stress.",
          "A sudden slip shakes the ground.",
        ],
        didYouKnow: "The same waves that shake buildings also help scientists map Earth's interior.",
        quiz: {
          question: "What causes most earthquakes?",
          choices: [
            "Clouds colliding",
            "A sudden slip on a fault",
            "The Moon pulling cities",
          ],
          correctIndex: 1,
          explanation: "Fault slip releases stored stress.",
        },
        previewQuestion: "What happens when stuck rocks suddenly slip?",
        tryAtHome: {
          title: "Sandpaper slip",
          materials: [
            "Two pieces of sandpaper",
            "A rubber band",
          ],
          steps: [
            "Press the rough sides together and pull slowly.",
            "Feel them stick, then jump. That stick-slip is a tiny cousin of a fault.",
          ],
        },
      },
      explorer: {
        title: "Plates, faults, and stick-slip",
        dek: "Friction holds a fault until stress wins.",
        body: "Lithospheric plates move because of mantle convection and slab pull. At boundaries they collide, spread apart, or slide past. Faults lock because of friction and irregular surfaces.\n\nElastic strain accumulates in the surrounding rock. When shear stress exceeds frictional strength, the fault slips in seconds. Seismic waves radiate from the rupture. Magnitude scales with the slipped area and the average slip. Aftershocks are smaller slips that adjust leftover stress.",
        keyTakeaways: [
          "Plate motion loads faults.",
          "Friction can lock a fault for years.",
          "Sudden slip radiates seismic waves.",
        ],
        didYouKnow: "GPS stations can measure plates creeping a few centimeters per year.",
        quiz: {
          question: "What is stick-slip?",
          choices: [
            "Plates melting",
            "A fault sticking, then suddenly sliding",
            "Waves freezing underground",
          ],
          correctIndex: 1,
          explanation: "Locked faults store strain and then slip.",
        },
        previewQuestion: "Why can a fault stay quiet and then jump?",
        tryAtHome: {
          title: "Brick and rubber band model",
          materials: [
            "A brick or book",
            "A rubber band",
          ],
          steps: [
            "Loop the band around the brick and pull slowly across a table.",
            "The brick sticks, then jerks forward when the pull beats friction.",
          ],
        },
      },
      adult: {
        title: "Why earthquakes happen",
        dek: "Plate tectonics loads faults; rupture releases elastic strain as seismic waves.",
        body: "Most earthquakes are tectonic. Plates move steadily, but faults often move in jerks. Friction and asperities lock the fault while the crust around it strains like a bent ruler. When stress overcomes strength, rupture propagates and stored elastic energy becomes heat, fracture, and seismic waves.\n\nNot every slip is felt. Slow slip and tiny quakes are common. Hazard depends on magnitude, distance, depth, local soil, and building quality. Vietnam's recorded seismicity is moderate compared with Japan or Chile, yet dams, highlands, and the East Sea margin still need monitoring. Earthquake science advanced through global networks and through researchers such as Inge Lehmann and many Vietnamese geophysicists mapping local faults.",
        keyTakeaways: [
          "Steady plate motion plus locked faults makes sudden slip.",
          "Seismic waves carry the released energy.",
          "Local soil and buildings shape the damage.",
        ],
        didYouKnow: "Deep earthquakes can occur where a plate sinks into the mantle.",
        quiz: {
          question: "What is released when a fault ruptures?",
          choices: [
            "Only sound in air",
            "Stored elastic strain, as waves, heat, and fracture",
            "The Moon's gravity",
          ],
          correctIndex: 1,
          explanation: "Elastic strain around a locked fault is released during rupture.",
        },
        previewQuestion: "Why does steady plate motion produce sudden shaking?",
      },
      deep_dive: {
        title: "Fault friction, rupture, and seismic hazard",
        dek: "Rate-and-state friction and rupture dynamics set how a quake unfolds.",
        body: "Modern fault mechanics uses rate-and-state friction: strength depends on slip rate and contact history. On a velocity-weakening patch, faster sliding makes the fault weaker, so slip can run away into an earthquake. On a velocity-strengthening patch, faster sliding makes it stronger, so the fault tends to creep. Laboratories see both behaviors when a spring pulls a block across rock.\n\nThe simple rule has limits. In 2011 the magnitude 9.1 Tohoku earthquake broke the shallowest part of the fault at the Japan Trench. Seafloor maps made before and after it point to about 62 meters of slip on the 40 kilometers of fault nearest the trench. Recent models also suggest that a normally stable fault can heal over thousands of years, gain strength, and then fail in an earthquake.\n\nRupture speed, direction, and stress drop shape the waves that reach us. Each whole step in magnitude means about 32 times more energy. Some slip is almost silent. In the Pacific Northwest of North America, slow slip takes days rather than seconds, and GPS sensors can record it.\n\nPeople can trigger slip too, because water behind a dam or injected underground changes the stress on faults. Vietnam's Institute of Geophysics links a swarm at Kon Plông, in the Central Highlands, to a hydropower reservoir. A magnitude 5.0 shock there in July 2024 was the largest recorded in the area up to then.\n\nNo scientist has ever predicted a major earthquake. At Parkfield, California, similar shocks had come about every 22 years, so the next was expected between 1988 and 1993. It came in 2004. Hazard models instead give probabilities over years, by combining earthquake catalogs, geodesy, and ground-motion equations. Early warning is different again. It detects a quake that has already begun and may give a few seconds to tens of seconds before strong shaking. Still open are what makes one small slip grow into a great rupture, and how far a rupture will run through a complex network of faults.",
        keyTakeaways: [
          "Friction laws explain locking, creep, and nucleation.",
          "Rupture dynamics shape shaking, not magnitude alone.",
          "Short-term prediction is still not operationally reliable.",
        ],
        didYouKnow: "The 2011 Tohoku rupture showed that even well-studied margins can surprise.",
        quiz: {
          question: "Why is short-term earthquake prediction still unreliable?",
          choices: [
            "Seismometers do not exist",
            "Nucleation depends on hidden fault state and small stress changes",
            "Plates do not move",
          ],
          correctIndex: 1,
          explanation: "We cannot yet read the full stress and friction state of a fault in time to predict the day.",
        },
        previewQuestion: "How does friction decide whether a fault creeps or snaps?",
        openQuestions: [
          "Can machine learning on continuous waveforms improve operational forecasts without false alarms?",
          "How do fluids and slow slip prepare a later large rupture?",
          "What building details most reduce casualties in moderate-seismicity cities?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao có động đất?",
        dek: "Lớp ngoài Trái Đất nứt thành các mảng, đôi khi trượt.",
        body: "Lớp ngoài Trái Đất vỡ thành những mảnh khổng lồ gọi là mảng kiến tạo. Các mảng chuyển động rất chậm, gần bằng tốc độ móng tay mọc.\n\nNơi các mảng gặp nhau, đá có thể bị kẹt. Ứng suất tăng. Rồi đá bất ngờ trượt dọc đứt gãy, mặt đất rung. Phần lớn Việt Nam không nằm trên mép mảng khổng lồ, nhưng đứt gãy gần đó vẫn có thể rung. Nhà địa chấn Inge Lehmann cho thấy lắng nghe kỹ sóng động đất có thể lộ các lớp ẩn của Trái Đất.",
        keyTakeaways: [
          "Vỏ Trái Đất gồm các mảng chuyển động.",
          "Đá bị kẹt tích ứng suất.",
          "Một cú trượt bất ngờ làm đất rung.",
        ],
        didYouKnow: "Cùng những sóng làm rung nhà cũng giúp nhà khoa học vẽ bên trong Trái Đất.",
        quiz: {
          question: "Điều gì gây phần lớn động đất?",
          choices: [
            "Mây va nhau",
            "Đứt gãy bất ngờ trượt",
            "Mặt Trăng kéo thành phố",
          ],
          correctIndex: 1,
          explanation: "Đứt gãy trượt giải phóng ứng suất đã tích.",
        },
        previewQuestion: "Khi đá bị kẹt bất ngờ trượt thì chuyện gì xảy ra?",
        tryAtHome: {
          title: "Giấy nhám trượt",
          materials: [
            "Hai miếng giấy nhám",
            "Một dây thun",
          ],
          steps: [
            "Ép hai mặt nhám và kéo chậm.",
            "Cảm nhận chúng dính rồi nhảy. Dính-trượt đó là họ hàng nhỏ của đứt gãy.",
          ],
        },
      },
      explorer: {
        title: "Mảng, đứt gãy, và dính-trượt",
        dek: "Ma sát giữ đứt gãy đến khi ứng suất thắng.",
        body: "Các mảng thạch quyển chuyển động vì đối lưu mantle và lực kéo tấm hút chìm. Ở ranh giới chúng va, tách, hoặc trượt ngang. Đứt gãy khóa vì ma sát và mặt gồ ghề.\n\nBiến dạng đàn hồi tích trong đá xung quanh. Khi ứng suất cắt vượt sức ma sát, đứt gãy trượt trong vài giây. Sóng địa chấn tỏa từ chỗ vỡ. Độ lớn tỉ lệ với diện tích trượt và độ trượt trung bình. Dư chấn là những cú trượt nhỏ chỉnh ứng suất còn lại.",
        keyTakeaways: [
          "Chuyển động mảng chất tải lên đứt gãy.",
          "Ma sát có thể khóa đứt gãy nhiều năm.",
          "Trượt bất ngờ tỏa sóng địa chấn.",
        ],
        didYouKnow: "Trạm GPS đo được mảng bò vài centimet mỗi năm.",
        quiz: {
          question: "Dính-trượt là gì?",
          choices: [
            "Mảng tan chảy",
            "Đứt gãy dính rồi bất ngờ trượt",
            "Sóng đóng băng dưới đất",
          ],
          correctIndex: 1,
          explanation: "Đứt gãy bị khóa tích biến dạng rồi trượt.",
        },
        previewQuestion: "Vì sao đứt gãy im lặng rồi nhảy?",
        tryAtHome: {
          title: "Mô hình gạch và dây thun",
          materials: [
            "Một viên gạch hoặc cuốn sách",
            "Một dây thun",
          ],
          steps: [
            "Quàng dây quanh gạch và kéo chậm trên bàn.",
            "Gạch dính rồi giật tới khi lực kéo thắng ma sát.",
          ],
        },
      },
      adult: {
        title: "Vì sao động đất xảy ra",
        dek: "Kiến tạo mảng chất tải đứt gãy; vỡ giải phóng biến dạng đàn hồi thành sóng địa chấn.",
        body: "Phần lớn động đất là kiến tạo. Mảng chuyển đều, nhưng đứt gãy thường chuyển theo cú giật. Ma sát và điểm gồ khóa đứt gãy trong khi vỏ xung quanh căng như thước bị uốn. Khi ứng suất thắng sức bền, vết vỡ lan và năng lượng đàn hồi thành nhiệt, nứt, và sóng địa chấn.\n\nKhông phải cú trượt nào cũng cảm thấy. Trượt chậm và động đất nhỏ rất thường. Hiểm họa phụ thuộc độ lớn, khoảng cách, độ sâu, đất nền và chất lượng nhà. Địa chấn ghi nhận ở Việt Nam vừa phải so với Nhật hay Chile, nhưng đập, cao nguyên và rìa Biển Đông vẫn cần theo dõi. Khoa học động đất tiến nhờ mạng lưới toàn cầu và nhờ nhà nghiên cứu như Inge Lehmann cùng nhiều nhà địa vật lý Việt Nam lập bản đồ đứt gãy địa phương.",
        keyTakeaways: [
          "Mảng chuyển đều cộng đứt gãy khóa tạo trượt bất ngờ.",
          "Sóng địa chấn mang năng lượng giải phóng.",
          "Đất nền và nhà cửa định hình thiệt hại.",
        ],
        didYouKnow: "Động đất sâu có thể xảy ra nơi mảng chìm vào mantle.",
        quiz: {
          question: "Khi đứt gãy vỡ, cái gì được giải phóng?",
          choices: [
            "Chỉ âm thanh trong không khí",
            "Biến dạng đàn hồi đã tích, thành sóng, nhiệt và nứt",
            "Hấp dẫn Mặt Trăng",
          ],
          correctIndex: 1,
          explanation: "Biến dạng đàn hồi quanh đứt gãy khóa được giải phóng khi vỡ.",
        },
        previewQuestion: "Vì sao mảng chuyển đều lại tạo rung bất ngờ?",
      },
      deep_dive: {
        title: "Ma sát đứt gãy, động lực vỡ, và hiểm họa địa chấn",
        dek: "Ma sát rate-and-state và động lực vỡ định cách một trận động đất diễn ra.",
        body: "Cơ học đứt gãy hiện đại dựa trên định luật ma sát rate-and-state: sức bền của đứt gãy phụ thuộc vào tốc độ trượt và vào lịch sử tiếp xúc giữa hai mặt đá. Có những mảng càng trượt nhanh càng yếu đi, nên cú trượt dễ bùng lên thành động đất. Có những mảng càng trượt nhanh càng bền hơn, nên đứt gãy thường chỉ bò chậm. Trong phòng thí nghiệm, khi dùng lò xo kéo một khối trượt trên đá, người ta thấy cả hai kiểu này.\n\nQuy tắc đơn giản ấy có giới hạn. Năm 2011, trận động đất Tohoku mạnh 9,1 độ làm vỡ cả phần nông nhất của đứt gãy ở rãnh Nhật Bản. So sánh bản đồ đáy biển trước và sau động đất, các nhà khoa học tính ra khoảng 62 mét trượt trên đoạn đứt gãy dài 40 kilômét sát rãnh. Các mô hình gần đây còn cho thấy một đứt gãy vốn ổn định có thể \"lành\" lại qua hàng nghìn năm, bền dần lên, rồi vỡ thành động đất.\n\nTốc độ vỡ, hướng vỡ và độ sụt ứng suất định hình những đợt sóng truyền tới chúng ta. Mỗi khi độ lớn tăng một đơn vị, năng lượng tăng khoảng 32 lần. Có những cú trượt gần như im lặng. Ở vùng Tây Bắc Thái Bình Dương của Bắc Mỹ, trượt chậm kéo dài nhiều ngày chứ không phải vài giây, và cảm biến GPS ghi lại được.\n\nCon người cũng có thể kích hoạt đứt gãy, vì nước tích sau đập hoặc bơm xuống lòng đất làm thay đổi ứng suất. Ở Việt Nam, Viện Vật lý Địa cầu cho rằng chuỗi động đất ở Kon Plông, Tây Nguyên, có liên quan đến hồ chứa thủy điện. Trận mạnh 5,0 độ tháng 7 năm 2024 là trận lớn nhất từng ghi nhận ở khu vực này tính đến lúc đó.\n\nChưa nhà khoa học nào từng dự báo đúng trước một trận động đất lớn. Ở Parkfield, bang California, những trận giống nhau từng lặp lại khoảng 22 năm một lần, nên người ta chờ trận kế tiếp vào khoảng 1988 đến 1993. Mãi đến năm 2004 nó mới xảy ra. Vì vậy, các mô hình hiểm họa chỉ đưa ra xác suất trong nhiều năm, dựa trên danh mục động đất, số liệu trắc địa và phương trình rung động nền. Cảnh báo sớm lại là chuyện khác. Hệ thống phát hiện trận động đất đã bắt đầu và có thể báo trước vài giây đến vài chục giây, trước khi rung mạnh ập tới. Điều còn bỏ ngỏ là vì sao một cú trượt nhỏ lớn thành vết vỡ khổng lồ, và vết vỡ sẽ chạy bao xa qua một mạng đứt gãy phức tạp.",
        keyTakeaways: [
          "Định luật ma sát giải thích khóa, bò và khởi vỡ.",
          "Động lực vỡ định hình rung, không chỉ độ lớn.",
          "Dự báo ngắn hạn vẫn chưa tin cậy để vận hành.",
        ],
        didYouKnow: "Vết vỡ Tohoku 2011 cho thấy ngay cả rìa được nghiên cứu kỹ vẫn có thể gây bất ngờ.",
        quiz: {
          question: "Vì sao dự báo động đất ngắn hạn vẫn chưa tin cậy?",
          choices: [
            "Không có máy địa chấn",
            "Khởi vỡ phụ thuộc trạng thái đứt gãy ẩn và đổi ứng suất nhỏ",
            "Mảng không chuyển động",
          ],
          correctIndex: 1,
          explanation: "Ta chưa đọc đủ trạng thái ứng suất và ma sát của đứt gãy để báo trước đúng ngày.",
        },
        previewQuestion: "Ma sát quyết định đứt gãy bò hay giật thế nào?",
        openQuestions: [
          "Học máy trên sóng liên tục có cải thiện dự báo vận hành mà không báo động giả không?",
          "Chất lưu và trượt chậm chuẩn bị một cú vỡ lớn sau đó thế nào?",
          "Chi tiết xây dựng nào giảm thương vong nhiều nhất ở thành phố địa chấn vừa?",
        ],
      },
    },
  },
});
