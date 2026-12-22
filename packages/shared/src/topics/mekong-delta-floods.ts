import { defineTopic } from "../define.ts";

export const mekongDeltaFloods = defineTopic({
  slug: "mekong-delta-floods",
  category: "nature",
  widgetId: null,
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#8FCBEF\"/><path d=\"M0 80 C80 40 140 110 220 70 C270 50 300 80 320 60 L320 200 L0 200 Z\" fill=\"#2A9D8F\"/><path d=\"M0 120 C90 90 150 150 320 110 L320 200 L0 200 Z\" fill=\"#1B6CA8\"/><rect x=\"40\" y=\"70\" width=\"18\" height=\"40\" fill=\"#E9C46A\"/></svg>",
  relatedSlugs: [
    "why-is-the-ocean-blue",
    "mid-autumn-moon-tides",
    "why-do-earthquakes-happen",
  ],
  vocabulary: [
    {
      id: "monsoon",
      term: {
        en: "monsoon",
        vi: "gió mùa",
      },
      explanation: {
        en: "A seasonal wind that brings the wet season to the Mekong.",
        vi: "Gió theo mùa mang mùa mưa tới Mekong.",
      },
    },
    {
      id: "floodplain",
      term: {
        en: "floodplain",
        vi: "đồng lũ",
      },
      explanation: {
        en: "Low land that a river covers when water is high.",
        vi: "Đất thấp bị sông phủ khi nước lên.",
      },
    },
    {
      id: "sediment",
      term: {
        en: "sediment",
        vi: "phù sa",
      },
      explanation: {
        en: "Mud and silt that floods can spread on fields.",
        vi: "Bùn và bột mà lũ có thể trải lên ruộng.",
      },
    },
    {
      id: "delta",
      term: {
        en: "delta",
        vi: "đồng bằng châu thổ",
      },
      explanation: {
        en: "Land built where a river drops sediment near the sea.",
        vi: "Đất được bồi nơi sông đổ phù sa gần biển.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Mekong floods are only disasters with no useful role.",
      reality: "The yearly flood pulse can bring water, fish, and sediment. Harm grows when homes, lost wetlands, upstream dams, and sea-level rise change that pulse.",
    },
    vi: {
      myth: "Lũ Mekong chỉ là thảm họa, không có vai trò hữu ích.",
      reality: "Nhịp lũ hàng năm có thể mang nước, cá và phù sa. Hại tăng khi nhà cửa, mất đất ngập, đập thượng nguồn và nước biển dâng đổi nhịp ấy.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why does the Mekong Delta flood most years?",
      choices: [
        "The sea freezes",
        "Monsoon rain raises the river onto a flat delta",
        "Earthquakes lift the fields",
      ],
      correctIndex: 1,
      explanation: "Wet-season rain swells the Mekong across a low, flat delta.",
    },
    vi: {
      question: "Đoán trước: vì sao đồng bằng Mekong ngập hầu hết các năm?",
      choices: [
        "Biển đóng băng",
        "Mưa gió mùa làm sông lên trên châu thổ phẳng",
        "Động đất nâng ruộng",
      ],
      correctIndex: 1,
      explanation: "Mưa mùa mưa làm Mekong dâng trên châu thổ thấp và phẳng.",
    },
  },
  coReadPrompts: {
    en: [
      "What happens when you pour water on a flat tray of sand?",
      "Why might fish like a flooded field?",
      "How could a high sea make river floods worse?",
    ],
    vi: [
      "Đổ nước lên khay cát phẳng thì sao?",
      "Vì sao cá có thể thích ruộng ngập?",
      "Biển cao có thể làm lũ sông tệ hơn thế nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does the Mekong Delta flood every year?",
        dek: "Monsoon rain fills a giant river that spills across a flat land.",
        body: "The Mekong is one of Asia's great rivers. In the wet season, monsoon rains fill it. The delta in southern Vietnam is low and flat, so extra water spreads over fields.\n\nThat yearly flood can bring fish and fresh mud that helps rice. People have lived with the flood pulse for generations, building houses on stilts and following the water calendar. Floods become dangerous when water rises too fast, when wetlands that stored water are gone, or when the sea is high and blocks drainage. Hydrologists, including Vietnamese women scientists studying the delta, measure rain, river height, and tides to warn towns.",
        keyTakeaways: [
          "Monsoon rain raises the Mekong.",
          "The delta is low and flat, so water spreads.",
          "The flood pulse can bring fish and mud, and can also be dangerous.",
        ],
        didYouKnow: "The Mekong Delta is sometimes called Vietnam's rice bowl.",
        quiz: {
          question: "Why does the delta flood in the wet season?",
          choices: [
            "The river freezes",
            "Monsoon rain raises a river on flat land",
            "Sand turns into water",
          ],
          correctIndex: 1,
          explanation: "Wet-season rain plus a low delta makes seasonal floods.",
        },
        previewQuestion: "Where does the extra flood water come from?",
        tryAtHome: {
          title: "Sand tray flood",
          materials: [
            "A tray",
            "Sand",
            "A cup of water",
          ],
          steps: [
            "Make a flat sand plain.",
            "Pour water at one end and watch it spread, like a river on a delta.",
          ],
        },
      },
      explorer: {
        title: "Monsoon pulse on a low delta",
        dek: "Rain, river discharge, tides, and a flat landscape.",
        body: "The Mekong's hydrograph has a strong seasonal pulse. Southwest monsoon rain over the basin raises discharge months later at the delta. Because the land is near sea level and slopes gently, high river stages inundate floodplains.\n\nThe flood pulse connects rivers to fields, bringing sediment and fish. Dams upstream can trap sediment and shift the timing of flow. Tides and storm surge from the East Sea can slow drainage. Climate change adds heavier rain bursts and higher seas. Flood management is therefore about living with a pulse, not only building higher walls.",
        keyTakeaways: [
          "The monsoon sets a yearly flood pulse.",
          "A flat, low delta spreads water widely.",
          "Dams, tides, and sea level change the pulse.",
        ],
        didYouKnow: "Tonlé Sap in Cambodia can reverse flow and store Mekong floodwater.",
        quiz: {
          question: "What can trap sediment before it reaches the delta?",
          choices: [
            "Rice plants",
            "Upstream dams",
            "Lanterns",
          ],
          correctIndex: 1,
          explanation: "Reservoirs can hold back sediment that once nourished the delta.",
        },
        previewQuestion: "How do tides change a river flood?",
        tryAtHome: {
          title: "Sponge wetland model",
          materials: [
            "A sponge",
            "A tray",
            "Water",
          ],
          steps: [
            "Pour water on a bare tray.",
            "Add a sponge as a wetland and pour again. The sponge stores some water.",
          ],
        },
      },
      adult: {
        title: "Why the Mekong Delta floods every year",
        dek: "A monsoon hydrograph meeting a low delta, tides, and a changing sediment budget.",
        body: "Seasonal flooding on the Mekong Delta is the landscape's response to a monsoon river. Basin rainfall produces a flood pulse that travels downstream. The delta's low elevation and gentle slope turn high discharge into widespread inundation. For centuries that pulse supported fisheries and deposited sediment that built land.\n\nThe same pulse is now squeezed. Upstream dams alter flow and trap sediment. Sand mining deepens channels. Groundwater pumping and lost mangroves increase subsidence and wave attack. Sea-level rise and high tides impede drainage, so a moderate river flood can last longer. Vietnamese and international hydrologists treat the delta as a coupled river-tide-human system. The scientific question is how to keep the useful parts of the pulse while reducing disaster risk.",
        keyTakeaways: [
          "The flood is a monsoon pulse on a low delta.",
          "Sediment and fisheries historically rode that pulse.",
          "Dams, subsidence, and sea level now reshape flood risk.",
        ],
        didYouKnow: "Parts of the delta are sinking faster than global sea level is rising.",
        quiz: {
          question: "Why can sea-level rise worsen delta floods?",
          choices: [
            "It cools the monsoon",
            "High seas slow river drainage",
            "It stops all rain",
          ],
          correctIndex: 1,
          explanation: "A higher sea reduces the slope that lets floodwater escape.",
        },
        previewQuestion: "Why is flood risk more than rainfall totals?",
      },
      deep_dive: {
        title: "Delta morphodynamics under a changing flood pulse",
        dek: "Sediment budgets, tides, subsidence, and floodplain connectivity.",
        body: "A delta lives on a sediment budget. Overbank floods once delivered silt that offset compaction and sea-level rise. The Mekong's supply was long put at about 160 million tonnes a year. Recent estimates range from 40 to 110 million. Dams hold some of it back. Mining removes sand as well: one estimate is 54 million tonnes of sand a year, mostly in Cambodia and Vietnam. If supply keeps falling, the delta can drown even if flood peaks fall.\n\nThere is little height to lose. Survey heights tied to local sea level put the average delta plain only about 0.8 meters above the sea. A widely used satellite model had suggested 2.6 meters. The local sea rises about 3.3 millimeters a year, while the ground in some heavily pumped areas sinks by more than 25. Young mud also compacts under its own weight.\n\nConnectivity matters too. High dikes let farmers grow a third rice crop, but they keep silt off the fields and send water elsewhere. Model runs of the 2000 and 2011 floods found that the dikes added 9 to 13 centimeters to flood peaks in the central delta. Changes in the tides, helped by rising seas and sinking land, added more: 19 to 32 centimeters.\n\nUpstream, Cambodia's Tonlé Sap works as a natural reservoir. In the wet season the Mekong pushes the lake's outlet river backward, and the lake grows from about 3,000 to 10,000 square kilometers. In the dry season it drains toward the delta, and its fresh water helps hold back the salt.\n\nHydrodynamic models couple river discharge, lake storage, tides, and surge to test how these pieces interact. Many of the hardest unknowns are human: how dams will be run, how much sand is really taken, and whether pumping will slow. One proposal is to let water back onto some high-dike land when a dangerous flood comes. The open problem is to restore parts of the flood pulse without abandoning towns.",
        keyTakeaways: [
          "Delta elevation depends on sediment supply versus subsidence and sea level.",
          "Floodplain connectivity controls sediment and fisheries.",
          "Models must couple river, tide, and human structures.",
        ],
        didYouKnow: "The Mekong ranks among the world's great sediment rivers, but the delivered load has fallen.",
        quiz: {
          question: "What happens if sediment supply falls while the sea rises?",
          choices: [
            "The delta always grows",
            "The delta can lose elevation and flood more easily",
            "Tides stop",
          ],
          correctIndex: 1,
          explanation: "Without sediment, subsidence and sea-level rise win.",
        },
        previewQuestion: "How can a smaller flood peak still drown a starving delta?",
        openQuestions: [
          "How much sediment still reaches the Vietnamese delta after current dams?",
          "Which controlled-flood schemes restore fisheries without destroying harvests?",
          "How should subsidence monitoring change building codes in Cần Thơ and nearby towns?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao đồng bằng Mekong ngập mỗi năm?",
        dek: "Mưa gió mùa đổ đầy sông lớn, nước tràn trên đất phẳng.",
        body: "Mekong là một trong những sông lớn của châu Á. Mùa mưa, mưa gió mùa đổ đầy sông. Đồng bằng miền Nam Việt Nam thấp và phẳng, nên nước dư trải trên ruộng.\n\nLũ hàng năm ấy có thể mang cá và phù sa giúp lúa. Người dân sống với nhịp lũ nhiều đời, làm nhà sàn và theo lịch nước. Lũ thành nguy hiểm khi nước lên quá nhanh, khi đất ngập giữ nước đã mất, hoặc khi biển cao chặn thoát nước. Nhà thủy văn, trong đó có nhà khoa học nữ Việt Nam nghiên cứu đồng bằng, đo mưa, mực sông và thủy triều để báo cho thị trấn.",
        keyTakeaways: [
          "Mưa gió mùa làm Mekong dâng.",
          "Đồng bằng thấp và phẳng nên nước trải rộng.",
          "Nhịp lũ có thể mang cá và phù sa, và cũng có thể nguy hiểm.",
        ],
        didYouKnow: "Đồng bằng Mekong đôi khi được gọi là vựa lúa của Việt Nam.",
        quiz: {
          question: "Vì sao đồng bằng ngập mùa mưa?",
          choices: [
            "Sông đóng băng",
            "Mưa gió mùa làm sông lên trên đất phẳng",
            "Cát biến thành nước",
          ],
          correctIndex: 1,
          explanation: "Mưa mùa mưa cộng châu thổ thấp tạo lũ theo mùa.",
        },
        previewQuestion: "Nước lũ dư đến từ đâu?",
        tryAtHome: {
          title: "Lũ trên khay cát",
          materials: [
            "Một khay",
            "Cát",
            "Một cốc nước",
          ],
          steps: [
            "Làm đồng cát phẳng.",
            "Đổ nước một đầu và xem nước trải, giống sông trên châu thổ.",
          ],
        },
      },
      explorer: {
        title: "Nhịp gió mùa trên châu thổ thấp",
        dek: "Mưa, lưu lượng sông, thủy triều, và địa hình phẳng.",
        body: "Đường quá trình lưu lượng Mekong có nhịp mùa mạnh. Mưa gió mùa tây nam trên lưu vực làm lưu lượng dâng vài tháng sau ở đồng bằng. Vì đất gần mực biển và dốc nhẹ, mực sông cao làm ngập đồng lũ.\n\nNhịp lũ nối sông với ruộng, mang phù sa và cá. Đập thượng nguồn có thể giữ phù sa và đổi thời điểm dòng chảy. Thủy triều và nước dâng bão từ Biển Đông có thể làm chậm thoát nước. Biến đổi khí hậu thêm mưa cực đoan và biển cao hơn. Quản lý lũ vì thế là sống với nhịp nước, không chỉ xây tường cao hơn.",
        keyTakeaways: [
          "Gió mùa đặt nhịp lũ hàng năm.",
          "Châu thổ thấp phẳng trải nước rộng.",
          "Đập, thủy triều và mực biển đổi nhịp ấy.",
        ],
        didYouKnow: "Biển Hồ Tonlé Sap ở Campuchia có thể đảo dòng và chứa nước lũ Mekong.",
        quiz: {
          question: "Cái gì có thể giữ phù sa trước khi tới đồng bằng?",
          choices: [
            "Cây lúa",
            "Đập thượng nguồn",
            "Đèn lồng",
          ],
          correctIndex: 1,
          explanation: "Hồ chứa có thể giữ phù sa từng nuôi đồng bằng.",
        },
        previewQuestion: "Thủy triều đổi lũ sông thế nào?",
        tryAtHome: {
          title: "Mô hình đất ngập bằng bọt biển",
          materials: [
            "Một miếng bọt biển",
            "Một khay",
            "Nước",
          ],
          steps: [
            "Đổ nước lên khay trống.",
            "Thêm bọt biển như đất ngập rồi đổ lại. Bọt biển giữ một phần nước.",
          ],
        },
      },
      adult: {
        title: "Vì sao đồng bằng Mekong ngập mỗi năm",
        dek: "Đường quá trình gió mùa gặp châu thổ thấp, thủy triều, và ngân sách phù sa đang đổi.",
        body: "Lũ mùa trên đồng bằng Mekong là đáp ứng của cảnh quan với một sông gió mùa. Mưa lưu vực tạo nhịp lũ đi xuôi dòng. Độ cao thấp và độ dốc nhẹ biến lưu lượng lớn thành ngập rộng. Hàng thế kỷ, nhịp ấy nuôi nghề cá và bồi phù sa dựng đất.\n\nCùng nhịp ấy nay bị ép. Đập thượng nguồn đổi dòng và giữ phù sa. Khai thác cát làm sâu lòng dẫn. Bơm nước ngầm và mất rừng ngập mặn tăng sụt lún và sóng đánh. Nước biển dâng và triều cao cản thoát nước, nên một trận lũ sông vừa phải có thể kéo dài. Nhà thủy văn Việt Nam và quốc tế coi đồng bằng là hệ sông-triều-con người gắn nhau. Câu hỏi khoa học là giữ phần hữu ích của nhịp lũ trong khi giảm rủi ro thảm họa.",
        keyTakeaways: [
          "Lũ là nhịp gió mùa trên châu thổ thấp.",
          "Phù sa và nghề cá từng đi cùng nhịp ấy.",
          "Đập, sụt lún và mực biển nay định hình lại rủi ro lũ.",
        ],
        didYouKnow: "Một số nơi trên đồng bằng đang lún nhanh hơn mực nước biển toàn cầu dâng.",
        quiz: {
          question: "Vì sao nước biển dâng có thể làm lũ đồng bằng tệ hơn?",
          choices: [
            "Nó làm gió mùa lạnh",
            "Biển cao làm chậm thoát nước sông",
            "Nó dừng mọi cơn mưa",
          ],
          correctIndex: 1,
          explanation: "Biển cao hơn làm giảm độ dốc giúp nước lũ thoát.",
        },
        previewQuestion: "Vì sao rủi ro lũ không chỉ là tổng lượng mưa?",
      },
      deep_dive: {
        title: "Động lực hình thái châu thổ dưới nhịp lũ đang đổi",
        dek: "Ngân sách phù sa, thủy triều, sụt lún, và kết nối đồng lũ.",
        body: "Châu thổ sống nhờ phù sa. Ngày trước, mỗi mùa lũ tràn bờ lại bồi thêm một lớp bùn mịn, bù cho phần đất bị nén và phần nước biển dâng. Lượng phù sa của sông Mekong từng được ước tính khoảng 160 triệu tấn mỗi năm. Các ước tính gần đây chỉ còn từ 40 đến 110 triệu tấn. Đập giữ lại một phần. Việc khai thác cát lấy đi thêm: theo một ước tính, khoảng 54 triệu tấn cát mỗi năm, phần lớn ở Campuchia và Việt Nam. Nếu nguồn cung tiếp tục giảm, châu thổ có thể chìm dần dù đỉnh lũ thấp hơn trước.\n\nVùng đất này vốn chẳng cao bao nhiêu. Số liệu đo đạc, tính theo mực nước biển tại chỗ, cho thấy đồng bằng chỉ cao trung bình khoảng 0,8 mét. Một mô hình vệ tinh được dùng rộng rãi từng cho con số 2,6 mét. Nước biển ở đây dâng khoảng 3,3 milimét mỗi năm, trong khi có nơi bơm nhiều nước ngầm lún hơn 25 milimét. Lớp bùn trẻ còn tự nén xuống dưới sức nặng của chính nó.\n\nSông và ruộng có còn thông nhau hay không cũng rất quan trọng. Đê bao cao giúp nông dân làm thêm vụ lúa thứ ba, nhưng lại ngăn phù sa vào ruộng và dồn nước sang nơi khác. Khi mô phỏng hai trận lũ năm 2000 và 2011, các nhà khoa học thấy đê bao làm đỉnh lũ ở giữa đồng bằng cao thêm 9 đến 13 centimét. Thay đổi của thủy triều, cộng với biển dâng và đất lún, còn góp nhiều hơn: 19 đến 32 centimét.\n\nPhía thượng nguồn, Biển Hồ Tonlé Sap ở Campuchia là một hồ chứa tự nhiên. Mùa mưa, nước Mekong dâng cao đẩy dòng sông nối với hồ chảy ngược, và mặt hồ rộng ra từ khoảng 3.000 lên 10.000 kilômét vuông. Mùa khô, hồ trả nước về phía đồng bằng, và nguồn nước ngọt ấy giúp ngăn mặn.\n\nCác mô hình thủy động lực kết hợp lưu lượng sông, lượng nước trong hồ, thủy triều và nước dâng do bão để xem chúng tác động lẫn nhau ra sao. Nhiều ẩn số khó nhất lại nằm ở con người: đập sẽ vận hành thế nào, thực tế bao nhiêu cát bị lấy đi, việc bơm nước ngầm có giảm hay không. Một đề xuất là cho nước vào lại một số vùng đê bao cao khi có lũ nguy hiểm. Bài toán còn bỏ ngỏ là khôi phục một phần nhịp lũ mà không phải bỏ các thị trấn.",
        keyTakeaways: [
          "Cao độ châu thổ phụ thuộc cung phù sa so với sụt lún và mực biển.",
          "Kết nối đồng lũ điều khiển phù sa và nghề cá.",
          "Mô hình phải ghép sông, triều và công trình người.",
        ],
        didYouKnow: "Mekong thuộc nhóm sông phù sa lớn thế giới, nhưng tải lượng tới nơi đã giảm.",
        quiz: {
          question: "Nếu cung phù sa giảm trong khi biển dâng thì sao?",
          choices: [
            "Châu thổ luôn lớn thêm",
            "Châu thổ có thể mất cao độ và dễ ngập hơn",
            "Thủy triều dừng",
          ],
          correctIndex: 1,
          explanation: "Không có phù sa, sụt lún và nước biển dâng thắng.",
        },
        previewQuestion: "Đỉnh lũ nhỏ hơn vẫn có thể làm châu thổ đói phù sa bị chìm thế nào?",
        openQuestions: [
          "Sau các đập hiện nay, bao nhiêu phù sa còn tới đồng bằng Việt Nam?",
          "Phương án lũ có kiểm soát nào phục hồi nghề cá mà không phá vụ mùa?",
          "Quan trắc sụt lún nên đổi quy chuẩn xây dựng ở Cần Thơ và thị trấn gần đó thế nào?",
        ],
      },
    },
  },
});
