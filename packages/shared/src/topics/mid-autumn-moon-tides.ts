import { defineTopic } from "../define.ts";

export const midAutumnMoonTides = defineTopic({
  slug: "mid-autumn-moon-tides",
  category: "space",
  widgetId: "moon-tides",
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#1D3557\"/><circle cx=\"160\" cy=\"78\" r=\"46\" fill=\"#F4E1C1\"/><circle cx=\"148\" cy=\"70\" r=\"8\" fill=\"#E0D3B8\"/><path d=\"M0 150 C80 130 140 170 320 140 L320 200 L0 200 Z\" fill=\"#1B6CA8\"/></svg>",
  relatedSlugs: [
    "the-moon-keeps-one-face",
    "tet-lunar-calendar",
    "why-is-the-ocean-blue",
  ],
  vocabulary: [
    {
      id: "tide",
      term: {
        en: "tide",
        vi: "thủy triều",
      },
      explanation: {
        en: "The regular rise and fall of the sea, driven mainly by the Moon.",
        vi: "Sự lên xuống đều của biển, chủ yếu do Mặt Trăng.",
      },
    },
    {
      id: "gravity",
      term: {
        en: "gravity",
        vi: "trọng lực",
      },
      explanation: {
        en: "The pull between Earth and Moon that stretches the oceans.",
        vi: "Lực hút giữa Trái Đất và Mặt Trăng làm kéo giãn đại dương.",
      },
    },
    {
      id: "full-moon",
      term: {
        en: "full moon",
        vi: "trăng rằm",
      },
      explanation: {
        en: "The Moon fully lit, as on Mid-Autumn night.",
        vi: "Mặt Trăng được chiếu sáng đầy, như đêm Trung thu.",
      },
    },
    {
      id: "spring-tide",
      term: {
        en: "spring tide",
        vi: "triều cường sóc vọng",
      },
      explanation: {
        en: "A stronger tide near new and full moon, not a season name.",
        vi: "Triều mạnh gần sóc và rằm, không phải tên mùa xuân.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The Mid-Autumn Moon is huge because it is closer, and tides are only the Moon pulling water up.",
      reality: "The harvest Moon looks huge near the horizon mainly because of illusion and comparison with trees and roofs. Tides are a stretch of the oceans from differences in gravity across Earth, plus the Sun.",
    },
    vi: {
      myth: "Trăng Trung thu to vì gần hơn, và thủy triều chỉ là Mặt Trăng kéo nước lên.",
      reality: "Trăng mùa gặt trông to gần chân trời chủ yếu vì ảo giác và so với cây nhà. Thủy triều là đại dương bị kéo giãn vì chênh hấp dẫn trên Trái Đất, cộng thêm Mặt Trời.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why are tides stronger at full moon?",
      choices: [
        "The Moon is hotter",
        "Sun and Moon line up and add their tide stretches",
        "Fish jump more",
      ],
      correctIndex: 1,
      explanation: "At full and new moon the solar and lunar tides add.",
    },
    vi: {
      question: "Đoán trước: vì sao triều mạnh hơn lúc rằm?",
      choices: [
        "Mặt Trăng nóng hơn",
        "Mặt Trời và Mặt Trăng thẳng hàng, cộng độ kéo triều",
        "Cá nhảy nhiều hơn",
      ],
      correctIndex: 1,
      explanation: "Lúc rằm và sóc, triều mặt trời và triều trăng cộng lại.",
    },
  },
  coReadPrompts: {
    en: [
      "Does the Moon look bigger near the roof than high in the sky?",
      "Where have you seen the sea rise and fall?",
      "How is Mid-Autumn tied to a full moon?",
    ],
    vi: [
      "Trăng gần mái nhà có to hơn lúc trên cao không?",
      "Con đã thấy biển lên xuống ở đâu?",
      "Trung thu gắn với trăng rằm thế nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does the Mid-Autumn Moon look huge and pull the tides?",
        dek: "The harvest Moon looks big near the horizon, and its gravity tugs the sea.",
        body: "On Mid-Autumn night the full moon can look huge as it rises over roofs and trees. High in the sky it looks smaller. The Moon has not suddenly grown. Your brain compares it with houses and trees near the horizon.\n\nThe Moon also pulls on Earth. Oceans stretch into two tidal bulges, so many coasts see two high tides a day. At full moon, Sun and Moon line up, and tides can run stronger. Children carrying lanterns are walking under the same Moon that moves the sea.",
        keyTakeaways: [
          "The harvest Moon looks bigger near the horizon.",
          "The Moon's gravity helps make tides.",
          "Full moon can bring stronger tides.",
        ],
        didYouKnow: "There is a tidal bulge on the side toward the Moon and another on the far side.",
        quiz: {
          question: "Why can the rising Mid-Autumn Moon look huge?",
          choices: [
            "It moves closer for one night",
            "Horizon illusion and comparison with objects",
            "Lanterns magnify it",
          ],
          correctIndex: 1,
          explanation: "The Moon illusion makes the horizon Moon look larger.",
        },
        previewQuestion: "Did the Moon grow, or does it only look bigger near the horizon?",
        tryAtHome: {
          title: "Moon illusion photo",
          materials: [
            "A phone camera",
          ],
          steps: [
            "Photograph the Moon near a roof, then later high up, without zooming.",
            "The photos look similar in size. Your eyes added the huge look.",
          ],
        },
      },
      explorer: {
        title: "Moon illusion and tidal bulges",
        dek: "Apparent size is not distance; tides are differential gravity.",
        body: "The Moon illusion is a perception effect. Angular size changes only slightly with distance and with the Moon's altitude. Near the horizon, foreground objects and the perceived sky shape make the Moon look larger.\n\nTides come from the difference in the Moon's gravity across Earth. Water on the near side is pulled a bit more than Earth's center; water on the far side is left behind, forming a second bulge. Earth rotates through the bulges. At full and new moon, solar tides add, making spring tides. Mid-Autumn is a full moon, so many coasts see stronger tides then. The Gulf of Tonkin is an exception: its once-a-day tide keeps a different rhythm.",
        keyTakeaways: [
          "The Moon's angular size barely changes in one night.",
          "Tides are differential gravity, not a single upward pull.",
          "Spring tides occur near full and new moon.",
        ],
        didYouKnow: "The Bay of Fundy has extreme tides because of basin shape, not because the Moon is closer there.",
        quiz: {
          question: "What is a spring tide?",
          choices: [
            "A tide that happens only in spring",
            "A stronger tide near full or new moon",
            "A tide caused by rain",
          ],
          correctIndex: 1,
          explanation: "Spring tides occur when solar and lunar tides add.",
        },
        previewQuestion: "Why are there two tidal bulges?",
        tryAtHome: {
          title: "Two-bulge stretch with a rubber band",
          materials: [
            "A rubber band",
          ],
          steps: [
            "Hold the band as a circle.",
            "Pull opposite sides. The circle stretches into an oval, a toy picture of two bulges.",
          ],
        },
      },
      adult: {
        title: "Harvest Moon, illusion, and tides",
        dek: "Separate the Moon illusion from the real gravitational tide.",
        body: "The Mid-Autumn Moon is a full moon near the September equinox, often called a harvest moon in other cultures. Its large look at moonrise is the Moon illusion. Photographs show nearly constant angular diameter. Distance does change slightly because the orbit is elliptical, but that is not the nightly horizon effect.\n\nTides are the ocean's response to the gradient of lunar and solar gravity, Earth's rotation, and basin geometry. The equilibrium tide has two bulges. Real coasts see delays, amphidromic points, and local amplification. Spring tides near full moon are why a Mid-Autumn night can coincide with a higher tidal range, which matters for flooding in the Mekong Delta. Oceanographer Walter Munk studied tidal energy in the deep ocean, far from the simple picture of the Moon lifting water.",
        keyTakeaways: [
          "The harvest Moon's huge look is mostly illusion.",
          "Tides follow gravity gradients and coastal geometry.",
          "Full moon can coincide with spring tides.",
        ],
        didYouKnow: "The Sun raises tides too, about half as strongly as the Moon.",
        quiz: {
          question: "What mainly causes ocean tides?",
          choices: [
            "Wind only",
            "Differential gravity of Moon and Sun",
            "The Moon illusion",
          ],
          correctIndex: 1,
          explanation: "Tides are driven by gravity gradients, then shaped by coasts.",
        },
        previewQuestion: "How should we separate illusion from gravitational tides?",
      },
      deep_dive: {
        title: "Tidal potential, dissipation, and the Moon illusion",
        dek: "Laplace's tide equations meet a stubborn perceptual puzzle.",
        body: "The tide-generating potential is what remains of lunar gravity after subtracting the orbital acceleration of Earth's center. The pull is slightly stronger on the near side and slightly weaker on the far side, so the pattern has two bulges. The Sun adds its own, about half as large.\n\nA real harbor does not simply follow that picture. Continents block the bulges, so Laplace's tidal equations, friction, and resonance set local heights and times. The Gulf of Tonkin is a striking case. Its shape amplifies the once-a-day tides, so near the Red River Delta there is mostly one high tide a day. A daily tide depends on how far the Moon stands north or south of the equator. A full moon near the September equinox stands close to the equator, so Mid-Autumn is not when these daily tides should peak. Where twice-a-day tides rule, the same full moon brings a spring tide.\n\nTides also spend energy. Satellites that measure sea height showed that about one terawatt, 25 to 30% of the total loss, disappears in the deep ocean, mostly over rough seafloor. The rest is lost in shallow seas. This drag lengthens the day by about 2.3 milliseconds per century and pushes the Moon outward by about 3.8 centimeters a year. We can check the second number directly. Apollo astronauts left reflectors on the Moon, and telescopes time laser pulses that bounce back. That gives the distance to within a few millimeters.\n\nThe Moon illusion remains unsettled. Photographs show the same width at the horizon and overhead, so the change happens in the brain. Perhaps we judge the horizon to be farther away and so see the Moon there as larger. Trees and roofs may add to the effect. Yet astronauts in orbit see the illusion too, with nothing in the foreground. Mid-Autumn is a cultural full-moon festival sitting on top of two different sciences: perception, and the motion of oceans on a turning planet.",
        keyTakeaways: [
          "Tides come from the residual gravity gradient.",
          "Ocean dynamics, not equilibrium bulges alone, set local tides.",
          "The Moon illusion still has competing perceptual explanations.",
        ],
        didYouKnow: "Lunar laser ranging measures the Moon receding by about 3.8 cm per year.",
        quiz: {
          question: "What does tidal dissipation slowly do?",
          choices: [
            "Shrinks the Moon",
            "Lengthens the day and pushes the Moon outward",
            "Stops Earth's rotation at once",
          ],
          correctIndex: 1,
          explanation: "Friction transfers angular momentum from Earth to the Moon's orbit.",
        },
        previewQuestion: "Why is the equilibrium two-bulge picture not enough for a real harbor?",
        openQuestions: [
          "Which perceptual cue dominates the Moon illusion for most observers?",
          "How will sea-level rise change tidal flooding in Mekong towns?",
          "Can better coastal models separate storm surge from spring tides in real time?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao trăng Trung thu trông to và kéo thủy triều?",
        dek: "Trăng mùa gặt trông lớn gần chân trời, và hấp dẫn của nó kéo biển.",
        body: "Đêm Trung thu, trăng rằm có thể trông rất to khi lên trên mái nhà và cây. Lên cao giữa trời, trăng trông nhỏ hơn. Mặt Trăng không đột ngột lớn ra. Não so nó với nhà cửa và cây gần chân trời.\n\nMặt Trăng cũng kéo Trái Đất. Đại dương giãn thành hai khối triều, nên nhiều bờ biển thấy hai lần nước lớn mỗi ngày. Lúc rằm, Mặt Trời và Mặt Trăng thẳng hàng, triều có thể mạnh hơn. Trẻ em cầm đèn lồng đang đi dưới cùng Mặt Trăng đang chuyển biển.",
        keyTakeaways: [
          "Trăng mùa gặt trông lớn hơn gần chân trời.",
          "Hấp dẫn Mặt Trăng góp phần tạo thủy triều.",
          "Trăng rằm có thể mang triều mạnh hơn.",
        ],
        didYouKnow: "Có một khối triều phía hướng Mặt Trăng và một khối nữa phía đối diện.",
        quiz: {
          question: "Vì sao trăng Trung thu lúc mọc có thể trông to?",
          choices: [
            "Nó lại gần trong một đêm",
            "Ảo giác chân trời và so với đồ vật",
            "Đèn lồng phóng to",
          ],
          correctIndex: 1,
          explanation: "Ảo giác Mặt Trăng làm trăng chân trời trông lớn hơn.",
        },
        previewQuestion: "Trăng lớn ra, hay chỉ trông to hơn gần chân trời?",
        tryAtHome: {
          title: "Chụp ảo giác trăng",
          materials: [
            "Máy ảnh điện thoại",
          ],
          steps: [
            "Chụp trăng gần mái nhà, rồi sau đó lúc trên cao, không phóng to.",
            "Ảnh gần như cùng cỡ. Mắt đã thêm vẻ to lớn.",
          ],
        },
      },
      explorer: {
        title: "Ảo giác trăng và khối triều",
        dek: "Cỡ biểu kiến không phải khoảng cách; thủy triều là chênh hấp dẫn.",
        body: "Ảo giác Mặt Trăng là hiệu ứng tri giác. Cỡ góc chỉ đổi nhẹ theo khoảng cách và độ cao trăng. Gần chân trời, vật phía trước và hình bầu trời cảm nhận làm trăng trông lớn hơn.\n\nThủy triều đến từ chênh hấp dẫn Mặt Trăng trên Trái Đất. Nước phía gần bị kéo hơn một chút so với tâm Trái Đất; nước phía xa bị bỏ lại, tạo khối thứ hai. Trái Đất quay qua các khối ấy. Lúc rằm và sóc, triều mặt trời cộng vào, thành triều cường sóc vọng. Trung thu là rằm, nên nhiều bờ biển có triều mạnh hơn. Vịnh Bắc Bộ là ngoại lệ: triều ở đây mỗi ngày lên một lần và theo nhịp khác.",
        keyTakeaways: [
          "Cỡ góc Mặt Trăng hầu như không đổi trong một đêm.",
          "Thủy triều là chênh hấp dẫn, không phải một lực kéo lên duy nhất.",
          "Triều cường sóc vọng xảy ra gần rằm và sóc.",
        ],
        didYouKnow: "Vịnh Fundy có triều cực đoan vì hình lòng chảo, không phải vì Mặt Trăng gần hơn ở đó.",
        quiz: {
          question: "Triều cường sóc vọng là gì?",
          choices: [
            "Triều chỉ có vào mùa xuân",
            "Triều mạnh hơn gần rằm hoặc sóc",
            "Triều do mưa",
          ],
          correctIndex: 1,
          explanation: "Triều cường sóc vọng xảy ra khi triều mặt trời và triều trăng cộng lại.",
        },
        previewQuestion: "Vì sao có hai khối triều?",
        tryAtHome: {
          title: "Kéo hai khối bằng dây thun",
          materials: [
            "Một dây thun",
          ],
          steps: [
            "Giữ dây thành vòng.",
            "Kéo hai phía đối diện. Vòng giãn thành bầu dục, hình đồ chơi của hai khối triều.",
          ],
        },
      },
      adult: {
        title: "Trăng mùa gặt, ảo giác, và thủy triều",
        dek: "Tách ảo giác Mặt Trăng khỏi thủy triều hấp dẫn thật.",
        body: "Trăng Trung thu là trăng rằm gần phân điểm tháng 9, nhiều nền văn hóa gọi là trăng mùa gặt. Vẻ lớn lúc trăng mọc là ảo giác Mặt Trăng. Ảnh cho thấy đường kính góc gần như không đổi. Khoảng cách có đổi nhẹ vì quỹ đạo elip, nhưng đó không phải hiệu ứng chân trời mỗi đêm.\n\nThủy triều là đáp ứng của đại dương với gradient hấp dẫn Mặt Trăng và Mặt Trời, vòng quay Trái Đất, và hình lòng chảo. Triều cân bằng có hai khối. Bờ thật thấy độ trễ, điểm vô triều, và khuếch đại địa phương. Triều cường gần rằm là lý do đêm Trung thu có thể trùng biên độ triều cao hơn, điều quan trọng với việc ngập lụt ở Đồng bằng sông Cửu Long. Nhà hải dương học Walter Munk nghiên cứu năng lượng thủy triều ở đại dương sâu, vượt xa hình dung đơn giản rằng Mặt Trăng nhấc nước lên.",
        keyTakeaways: [
          "Vẻ to của trăng mùa gặt chủ yếu là ảo giác.",
          "Thủy triều theo gradient hấp dẫn và hình bờ.",
          "Rằm có thể trùng triều cường sóc vọng.",
        ],
        didYouKnow: "Mặt Trời cũng tạo triều, khoảng một nửa độ mạnh của Mặt Trăng.",
        quiz: {
          question: "Điều gì chủ yếu gây thủy triều đại dương?",
          choices: [
            "Chỉ gió",
            "Chênh hấp dẫn của Mặt Trăng và Mặt Trời",
            "Ảo giác Mặt Trăng",
          ],
          correctIndex: 1,
          explanation: "Thủy triều do gradient hấp dẫn, rồi bị bờ biển định hình.",
        },
        previewQuestion: "Tách ảo giác khỏi thủy triều hấp dẫn thế nào?",
      },
      deep_dive: {
        title: "Thế triều, tiêu tán, và ảo giác Mặt Trăng",
        dek: "Phương trình triều Laplace gặp một câu đố tri giác cứng đầu.",
        body: "Thế sinh triều là phần còn lại của lực hấp dẫn Mặt Trăng sau khi trừ đi gia tốc quỹ đạo của tâm Trái Đất. Phía gần Mặt Trăng bị hút mạnh hơn một chút, phía xa yếu hơn một chút, nên nước dồn thành hai khối. Mặt Trời cũng tạo ra triều riêng, lớn bằng khoảng một nửa.\n\nMột bến cảng thật không đơn giản đi theo hình vẽ ấy. Các lục địa chặn đường hai khối nước, nên phương trình triều Laplace, ma sát và cộng hưởng mới quyết định độ cao và giờ nước lớn ở từng nơi. Vịnh Bắc Bộ là một ví dụ đặc biệt. Hình dạng của vịnh khuếch đại loại triều mỗi ngày một lần, nên vùng gần châu thổ sông Hồng chủ yếu chỉ có một lần nước lớn trong ngày. Loại triều này phụ thuộc vào việc Mặt Trăng lệch về phía bắc hay phía nam xích đạo bao nhiêu. Trăng rằm gần thu phân lại nằm gần xích đạo, nên Trung thu không phải lúc nhật triều ở đây lên mạnh nhất. Còn ở những nơi mỗi ngày có hai lần nước lớn, chính trăng rằm ấy mang tới triều cường.\n\nThủy triều cũng tiêu tốn năng lượng. Vệ tinh đo độ cao mặt biển cho thấy khoảng một terawatt, tức 25 đến 30% tổng năng lượng mất đi, tiêu tán ở đại dương sâu, chủ yếu trên những vùng đáy gồ ghề. Phần còn lại mất ở các biển nông. Sự cản trở này làm ngày dài thêm khoảng 2,3 mili giây mỗi thế kỷ và đẩy Mặt Trăng ra xa khoảng 3,8 centimét mỗi năm. Con số thứ hai có thể kiểm tra trực tiếp. Các phi hành gia Apollo để lại gương phản xạ trên Mặt Trăng, và kính thiên văn đo thời gian tia laser đi rồi dội về. Nhờ vậy, khoảng cách được đo chính xác tới vài milimét.\n\nẢo giác Mặt Trăng thì vẫn chưa ngã ngũ. Ảnh chụp cho thấy bề ngang của trăng ở chân trời và trên cao bằng nhau, vậy sự thay đổi nằm trong não. Có thể ta cho rằng chân trời ở xa hơn, nên thấy trăng ở đó to hơn. Cây cối và mái nhà có lẽ góp thêm phần. Thế nhưng phi hành gia trên quỹ đạo vẫn thấy ảo giác này, dù trước mắt họ chẳng có cảnh vật nào. Trung thu là lễ hội trăng rằm, và phía sau nó là hai ngành khoa học khác nhau: tri giác của con người, và chuyển động của đại dương trên một hành tinh đang quay.",
        keyTakeaways: [
          "Thủy triều đến từ gradient hấp dẫn dư.",
          "Động lực đại dương, không chỉ khối cân bằng, đặt triều địa phương.",
          "Ảo giác Mặt Trăng vẫn còn các giải thích tri giác cạnh tranh.",
        ],
        didYouKnow: "Đo laser Mặt Trăng cho thấy trăng lùi khoảng 3,8 cm mỗi năm.",
        quiz: {
          question: "Tiêu tán triều chậm làm gì?",
          choices: [
            "Làm Mặt Trăng nhỏ lại",
            "Làm ngày dài ra và đẩy Mặt Trăng ra xa",
            "Dừng quay Trái Đất ngay",
          ],
          correctIndex: 1,
          explanation: "Ma sát chuyển động lượng góc từ Trái Đất sang quỹ đạo Mặt Trăng.",
        },
        previewQuestion: "Vì sao hình hai khối cân bằng chưa đủ cho một cảng thật?",
        openQuestions: [
          "Tín hiệu tri giác nào chi phối ảo giác Mặt Trăng với hầu hết người xem?",
          "Nước biển dâng sẽ đổi ngập triều ở thị trấn Mekong thế nào?",
          "Mô hình ven bờ tốt hơn có tách nước dâng bão khỏi triều cường theo thời gian thực không?",
        ],
      },
    },
  },
});
