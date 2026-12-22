import { defineCoreTopic, svg } from "../define.ts";

export const romanConcrete = defineCoreTopic({
  slug: "roman-concrete",
  category: "history",
  illustrationSvg: svg(
    `<rect x="40" y="70" width="240" height="100" fill="#C9B8A0"/>
     <path d="M40 70 Q160 20 280 70" fill="#A89078"/>
     <rect x="70" y="100" width="40" height="70" fill="#8C7A66"/>
     <rect x="140" y="100" width="40" height="70" fill="#8C7A66"/>
     <rect x="210" y="100" width="40" height="70" fill="#8C7A66"/>
     <circle cx="90" cy="88" r="6" fill="#E8D7C3"/>
     <circle cx="200" cy="92" r="5" fill="#E8D7C3"/>`,
    "#EFE6D6",
  ),
  content: {
    en: {
      kids: {
        title: "Why does Roman concrete last so long?",
        dek: "Roman builders mixed ash, lime, and rock into a stone that heals.",
        body: "The Romans built harbors, domes, and walls that still stand after 2,000 years. Their concrete used volcanic ash, lime, water, and chunks of rock.\n\nWhen cracks let in water, the mix can grow new minerals that fill the gaps. Many modern walls hide steel bars inside. Near the sea the bars can rust, swell, and crack the concrete. Roman recipes were different, and that difference is why some ruins refuse to fall down.",
        keyTakeaways: [
          "Roman concrete used volcanic ash and lime.",
          "Water can help some Roman mixes heal cracks.",
          "Harbors and buildings made this way still survive.",
        ],
        didYouKnow: "The Pantheon's concrete dome in Rome is still the world's largest unreinforced concrete dome.",
        quiz: {
          question: "What special ingredient helped Roman concrete?",
          choices: ["Plastic bags", "Volcanic ash", "Iron nails only"],
          correctIndex: 1,
          explanation: "Volcanic ash, especially pozzolana, gave Roman concrete its lasting chemistry.",
        },
      },
      explorer: {
        title: "The secret life of Roman concrete",
        dek: "Pozzolanic reactions and lime clasts that keep repairing the stone.",
        body: "Roman marine concrete mixed lime with volcanic ash called pozzolana, then packed in volcanic rock. Seawater triggered reactions that grew aluminous tobermorite and phillipsite, minerals that strengthen the material over time.\n\nResearchers also found white chunks called lime clasts. For years people thought they were mixing mistakes. New work suggests the Romans used hot mixing with quicklime. The leftover lime clasts can dissolve later and recrystallize in cracks, a self-healing trick.\n\nModern Portland cement is strong and fast, but steel reinforcement can rust. Roman harbors had no steel. Their chemistry and the sea itself helped them endure.",
        keyTakeaways: [
          "Pozzolana plus lime creates durable binding minerals.",
          "Seawater helped marine concrete gain strength.",
          "Lime clasts may give Roman concrete a self-healing path.",
        ],
        didYouKnow: "Roman harbor concrete can keep getting stronger for centuries underwater.",
        quiz: {
          question: "What are lime clasts in Roman concrete?",
          choices: [
            "Decorative glass beads",
            "White lime chunks that may help heal cracks",
            "Fossil shells used as writing tablets",
          ],
          correctIndex: 1,
          explanation: "Lime clasts are leftover lime pieces that can dissolve and fill cracks later.",
        },
      },
      adult: {
        title: "Why Roman concrete endures",
        dek: "Pozzolanic chemistry, seawater minerals, and hot-mixed lime that repairs cracks.",
        body: "Roman builders did not have Portland cement. They used a lime-pozzolan binder. In seawater, lime and volcanic ash react to form C-A-S-H gel and crystalline phases such as Al-tobermorite. Those minerals grow in pores and lock the aggregate together. The result is a rock-like mass that resists wave attack.\n\nA 2023 study argued that hot mixing with quicklime left reactive lime clasts. When a crack admits water, those clasts can dissolve and precipitate calcium carbonate, sealing the damage. That mechanism helps explain why some walls survive despite cracking.\n\nThe lesson is not that Roman concrete is universally stronger than modern concrete. It is that durability depends on chemistry, exposure, and design life. Romans optimized for centuries in aggressive environments. Modern mixes often optimize for early strength and speed.",
        keyTakeaways: [
          "Marine Roman concrete grows strength-giving minerals in seawater.",
          "Hot mixing may create lime clasts that enable self-healing.",
          "Durability and early strength are different engineering goals.",
        ],
        didYouKnow: "Vitruvius described pozzolana concrete in De architectura more than 2,000 years ago.",
        quiz: {
          question: "What did the 2023 hot-mixing study emphasize?",
          choices: [
            "Romans used steel rebar",
            "Quicklime hot mixing left clasts that can help heal cracks",
            "Roman concrete never cracks",
          ],
          correctIndex: 1,
          explanation: "Hot-mixed quicklime can leave reactive clasts that later fill cracks with new mineral.",
        },
      },
      deep_dive: {
        title: "Roman cementitious systems at the mineral scale",
        dek: "From pozzolanic gels to Al-tobermorite, phillipsite, and lime-clast healing.",
        body: "The Roman marine mix is a long-lived geochemical reactor. Quicklime or slaked lime meets alkali-rich volcanic ash. Dissolved silica and alumina form amorphous C-A-S-H. Over years to centuries, interfacial zones grow Al-tobermorite plates and phillipsite, especially in seawater-facing mortars. Those crystals reduce permeability and add toughness.\n\nLime clasts, once dismissed as poor mixing, show rims and internal fabrics consistent with high-temperature processing of quicklime. Their high surface area makes them reservoirs of calcium. Fracture plus water can mobilize that calcium and precipitate calcite along cracks. Laboratory reproductions of hot mixing recreate similar clasts and healing behavior.\n\nNot every Roman structure used the marine recipe. Inland walls used different aggregates and curing. Survival bias also matters: we study the successes. Still, the mineral evidence overturns the idea that Roman concrete endured only because it was massive. Chemistry did real work, and modern researchers now mine that chemistry for lower-carbon, longer-lived binders.",
        keyTakeaways: [
          "Seawater drives long-term growth of Al-tobermorite and related phases.",
          "Lime clasts are evidence of hot mixing and a healing reservoir.",
          "Roman durability is chemical and environmental, not only a matter of thickness.",
        ],
        didYouKnow: "Drill cores from Roman harbors show minerals that grew after the concrete was placed.",
        quiz: {
          question: "Which mineral pair is characteristic of long-cured Roman marine concrete?",
          choices: [
            "Halite and quartz sand only",
            "Al-tobermorite and phillipsite",
            "Diamond and graphite",
          ],
          correctIndex: 1,
          explanation: "Al-tobermorite and phillipsite commonly grow in Roman seawater concrete over time.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao bê tông La Mã bền lâu đến vậy?",
        dek: "Thợ La Mã trộn tro, vôi và đá thành một loại đá biết tự lành.",
        body: "Người La Mã xây cảng, mái vòm và tường vẫn đứng sau 2.000 năm. Bê tông của họ dùng tro núi lửa, vôi, nước và những cục đá.\n\nKhi vết nứt để nước vào, hỗn hợp có thể mọc khoáng mới lấp khe. Nhiều bức tường ngày nay có cốt thép bên trong. Gần biển, thép dễ gỉ, phồng lên và làm nứt bê tông. Công thức La Mã khác, và khác biệt ấy khiến một số tàn tích không chịu đổ.",
        keyTakeaways: [
          "Bê tông La Mã dùng tro núi lửa và vôi.",
          "Nước có thể giúp một số hỗn hợp La Mã lành vết nứt.",
          "Cảng và công trình làm theo cách này vẫn còn.",
        ],
        didYouKnow: "Mái vòm bê tông Pantheon ở Rome vẫn là mái vòm bê tông không cốt thép lớn nhất thế giới.",
        quiz: {
          question: "Thành phần đặc biệt nào giúp bê tông La Mã?",
          choices: ["Túi nhựa", "Tro núi lửa", "Chỉ đinh sắt"],
          correctIndex: 1,
          explanation: "Tro núi lửa, nhất là pozzolana, cho bê tông La Mã hóa học bền lâu.",
        },
      },
      explorer: {
        title: "Đời sống bí mật của bê tông La Mã",
        dek: "Phản ứng pozzolan và cục vôi tiếp tục sửa chữa khối đá.",
        body: "Bê tông biển La Mã trộn vôi với tro núi lửa gọi là pozzolana, rồi nhồi thêm đá núi lửa. Nước biển kích hoạt phản ứng tạo ra tobermorite chứa nhôm và phillipsite, những khoáng làm vật liệu chắc dần theo thời gian.\n\nNhà nghiên cứu cũng thấy các cục trắng gọi là hạt vôi sót (lime clast). Nhiều năm người ta nghĩ đó là lỗi trộn. Công trình mới gợi ý người La Mã trộn nóng với vôi sống. Các cục vôi còn lại có thể tan sau này và kết tinh lại trong vết nứt, một mẹo tự lành.\n\nXi măng Portland hiện đại chắc và đông cứng nhanh, nhưng cốt thép có thể gỉ. Cảng La Mã không có thép. Thành phần hóa học và chính nước biển giúp chúng bền lâu.",
        keyTakeaways: [
          "Pozzolana cộng vôi tạo khoáng kết dính bền.",
          "Nước biển giúp bê tông biển chắc thêm.",
          "Cục vôi có thể cho bê tông La Mã một lối tự lành.",
        ],
        didYouKnow: "Bê tông cảng La Mã có thể tiếp tục chắc thêm suốt hàng thế kỷ dưới nước.",
        quiz: {
          question: "Hạt vôi sót (lime clast) trong bê tông La Mã là gì?",
          choices: [
            "Hạt thủy tinh trang trí",
            "Cục vôi trắng có thể giúp lành vết nứt",
            "Vỏ hóa thạch dùng làm bảng viết",
          ],
          correctIndex: 1,
          explanation: "Đó là những mảnh vôi còn lại, có thể tan và lấp vết nứt sau này.",
        },
      },
      adult: {
        title: "Vì sao bê tông La Mã bền",
        dek: "Hóa học pozzolan, khoáng nước biển, và vôi trộn nóng sửa vết nứt.",
        body: "Thợ La Mã không có xi măng Portland. Họ dùng chất kết dính vôi-pozzolan. Trong nước biển, vôi và tro núi lửa phản ứng tạo gel C-A-S-H và pha tinh thể như Al-tobermorite. Các khoáng ấy mọc trong lỗ rỗng và khóa cốt liệu. Kết quả là khối như đá chống sóng.\n\nMột nghiên cứu năm 2023 lập luận rằng trộn nóng với vôi sống để lại cục vôi phản ứng. Khi vết nứt cho nước vào, các cục ấy có thể tan và kết tủa canxi cacbonat, bịt chỗ hỏng. Cơ chế ấy giúp giải thích vì sao một số tường vẫn đứng dù đã nứt.\n\nBài học không phải bê tông La Mã luôn chắc hơn bê tông hiện đại. Độ bền phụ thuộc hóa học, môi trường và tuổi thọ thiết kế. Người La Mã tối ưu cho hàng thế kỷ trong môi trường khắc nghiệt. Hỗn hợp hiện đại thường tối ưu cường độ sớm và tốc độ.",
        keyTakeaways: [
          "Bê tông biển La Mã mọc khoáng tăng bền trong nước biển.",
          "Trộn nóng có thể tạo cục vôi cho phép tự lành.",
          "Độ bền và cường độ sớm là hai mục tiêu kỹ thuật khác nhau.",
        ],
        didYouKnow: "Vitruvius mô tả bê tông pozzolana trong De architectura hơn 2.000 năm trước.",
        quiz: {
          question: "Nghiên cứu trộn nóng năm 2023 nhấn mạnh điều gì?",
          choices: [
            "Người La Mã dùng cốt thép",
            "Trộn nóng vôi sống để lại cục có thể giúp lành vết nứt",
            "Bê tông La Mã không bao giờ nứt",
          ],
          correctIndex: 1,
          explanation: "Vôi sống trộn nóng có thể để lại cục phản ứng, sau này lấp vết nứt bằng khoáng mới.",
        },
      },
      deep_dive: {
        title: "Hệ xi măng La Mã ở thang khoáng",
        dek: "Từ gel pozzolan đến Al-tobermorite, phillipsite, và tự lành nhờ cục vôi.",
        body: "Hỗn hợp biển La Mã là một lò phản ứng địa hóa sống lâu. Vôi sống hoặc vôi tôi gặp tro núi lửa giàu kiềm. Silica và alumina hòa tan tạo C-A-S-H vô định hình. Qua năm đến thế kỷ, vùng tiếp xúc mọc tấm Al-tobermorite và phillipsite, nhất là vữa hướng biển. Các tinh thể ấy giảm thấm và thêm độ dai.\n\nCục vôi, từng bị coi là trộn kém, cho thấy vành và cấu trúc trong khớp với xử lý nhiệt cao của vôi sống. Diện tích bề mặt lớn khiến chúng thành kho canxi. Nứt cộng nước có thể huy động canxi ấy và kết tủa calcite dọc vết nứt. Khi phòng thí nghiệm trộn nóng theo cách này, những cục vôi tương tự và khả năng tự lành cũng xuất hiện.\n\nKhông phải mọi công trình La Mã dùng công thức biển. Tường nội địa dùng cốt liệu và bảo dưỡng khác. Thiên lệch sống sót cũng quan trọng: ta nghiên cứu những cái thành công. Dù vậy, bằng chứng từ khoáng vật bác bỏ ý kiến cho rằng bê tông La Mã bền chỉ vì khối lớn. Phản ứng hóa học thật sự góp công, và các nhà nghiên cứu nay học theo nó để tạo ra chất kết dính ít carbon hơn, sống lâu hơn.",
        keyTakeaways: [
          "Nước biển thúc đẩy mọc dài hạn Al-tobermorite và pha liên quan.",
          "Cục vôi là bằng chứng trộn nóng và kho tự lành.",
          "Độ bền La Mã thuộc hóa học và môi trường, không chỉ độ dày.",
        ],
        didYouKnow: "Lõi khoan từ cảng La Mã cho thấy khoáng mọc sau khi bê tông đã được đổ.",
        quiz: {
          question: "Cặp khoáng nào đặc trưng cho bê tông biển La Mã bảo dưỡng lâu?",
          choices: [
            "Chỉ halit và cát thạch anh",
            "Al-tobermorite và phillipsite",
            "Kim cương và than chì",
          ],
          correctIndex: 1,
          explanation: "Al-tobermorite và phillipsite thường mọc trong bê tông nước biển La Mã theo thời gian.",
        },
      },
    },
  },
});
