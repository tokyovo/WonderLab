import { defineCoreTopic, svg } from "../define.ts";

export const tardigradesInSpace = defineCoreTopic({
  slug: "tardigrades-in-space",
  category: "nature",
  illustrationSvg: svg(
    `<ellipse cx="160" cy="108" rx="70" ry="38" fill="#E9C46A"/>
     <circle cx="118" cy="100" r="8" fill="#264653"/>
     <ellipse cx="100" cy="128" rx="16" ry="10" fill="#F4A261"/>
     <ellipse cx="140" cy="140" rx="16" ry="10" fill="#F4A261"/>
     <ellipse cx="180" cy="140" rx="16" ry="10" fill="#F4A261"/>
     <ellipse cx="220" cy="128" rx="16" ry="10" fill="#F4A261"/>
     <circle cx="250" cy="50" r="18" fill="#E9F5FF" opacity="0.35"/>
     <circle cx="60" cy="40" r="2" fill="#fff"/>
     <circle cx="90" cy="30" r="1.5" fill="#fff"/>
     <circle cx="280" cy="70" r="2" fill="#fff"/>`,
    "#1D3557",
  ),
  content: {
    en: {
      kids: {
        title: "How can tardigrades survive space?",
        dek: "Water bears dry out into a tiny tun and wait.",
        body: "Tardigrades are microscopic animals, sometimes called water bears. When their moss dries up, they pull in their legs and squeeze out almost all their water. They become a shriveled speck called a tun.\n\nIn that still state they can survive freezing, boiling heat, huge pressure, and even the vacuum of space for a while. When water returns, many of them plump up and walk away.",
        keyTakeaways: [
          "Tardigrades are tiny animals that live in water films.",
          "They survive drying by becoming a tun.",
          "A tun can endure extremes that would kill an active tardigrade.",
        ],
        didYouKnow: "Tardigrades were sent to space and some survived outside a spacecraft.",
        quiz: {
          question: "What is a tun?",
          choices: [
            "A tardigrade egg",
            "A dried, shriveled tardigrade waiting for water",
            "A type of moss",
          ],
          correctIndex: 1,
          explanation: "A tun is the dehydrated survival form of a tardigrade.",
        },
      },
      explorer: {
        title: "Tardigrades, tuns, and extreme survival",
        dek: "Cryptobiosis lets a water bear pause life until conditions improve.",
        body: "Tardigrades live in films of water on moss, soil, and lichen. If the water vanishes, many species enter cryptobiosis. Metabolism drops toward zero. The body contracts into a tun, and protective molecules replace water.\n\nIn 2007 the FOTON-M3 mission exposed dried tardigrades to space vacuum and solar radiation. Some survived vacuum alone. Survival fell when they also received unfiltered ultraviolet light. The tun is tough, but it is not magic armor.\n\nScientists study tardigrade proteins that protect DNA and other cell parts during drying. Understanding those tricks may help preserve vaccines or cells without a freezer.",
        keyTakeaways: [
          "Cryptobiosis is a reversible shutdown of active life.",
          "Space experiments showed vacuum survival, with UV as a major killer.",
          "Tardigrade protectants are a model for dry preservation.",
        ],
        didYouKnow: "There are more than a thousand known tardigrade species.",
        quiz: {
          question: "What did space experiments show about tardigrades?",
          choices: [
            "They can live forever in full sunlight in vacuum",
            "Some dried tardigrades survived vacuum, but UV sharply reduced survival",
            "They grew larger in orbit",
          ],
          correctIndex: 1,
          explanation: "Vacuum alone was survivable for some tuns. Combined solar UV was much deadlier.",
        },
      },
      adult: {
        title: "How tardigrades survive space",
        dek: "Anhydrobiosis, molecular shields, and the limits shown in orbit.",
        body: "The headline is real but easy to oversell. Active tardigrades need water. Their famous toughness belongs mostly to the tun, a cryptobiotic state entered during drying. In anhydrobiosis they lose nearly all free water and stabilize proteins and membranes with sugars, intrinsically disordered proteins, and other protectants.\n\nLow Earth orbit tests found that vacuum, cold, and cosmic radiation are survivable for some dried animals. Solar ultraviolet is the hard filter. Shielded tuns did better than exposed ones. Rehydration is not guaranteed. DNA damage still accumulates, and repair pathways matter after water returns.\n\nTardigrades are therefore not invincible astronauts. They are champions of suspended animation. That distinction is the scientifically interesting one.",
        keyTakeaways: [
          "Extreme survival is mainly a property of the dried tun.",
          "UV, not vacuum alone, is a dominant space hazard for exposed tardigrades.",
          "Damage repair after rehydration is part of the survival story.",
        ],
        didYouKnow: "Tardigrade Dsup protein can reduce DNA damage from radiation in human cultured cells.",
        quiz: {
          question: "Which statement is most accurate?",
          choices: [
            "Active tardigrades thrive unprotected in space",
            "Dried tuns can survive some space stresses, with limits such as UV damage",
            "Tardigrades do not need water at any life stage",
          ],
          correctIndex: 1,
          explanation: "Survival in space is limited and mostly applies to the cryptobiotic tun.",
        },
      },
      deep_dive: {
        title: "Anhydrobiosis, Dsup, and orbital exposure",
        dek: "Vitrification, damage tolerance, and what FOTON and later flights actually measured.",
        body: "During anhydrobiosis, tardigrades replace water's structural role. Trehalose contributes in some species, but many tardigrades rely more on intrinsically disordered proteins such as CAHS and SAHS that form protective matrices, sometimes described as bioglass or gels. Membranes, mitochondria, and chromatin must survive the dry interval and the violent rehydration transition.\n\nRadiation tolerance involves both protection and repair. The tardigrade protein Dsup binds nucleosomes and shields DNA from hydroxyl radicals. Efficient DNA repair after reawakening clears lesions accumulated while dry. These mechanisms help explain survival of ionizing radiation far above mammalian limits, yet they do not make the animal immortal.\n\nOrbital experiments, including FOTON-M3, separated vacuum, cosmic radiation, and solar UV. Vacuum plus cosmic rays allowed revival in some samples. Full solar spectrum exposure collapsed survival. Later biosatellite work continues to test gene expression after spaceflight. The rigorous claim is narrow: cryptobiotic tardigrades tolerate a subset of space stressors for limited durations.",
        keyTakeaways: [
          "Disordered proteins and sugars stabilize dry cells.",
          "Dsup and post-cryptobiotic repair limit DNA damage.",
          "Space survival depends on shielding, dose, and life stage.",
        ],
        didYouKnow: "Some tardigrades can remain in cryptobiosis for years, then revive when wet.",
        quiz: {
          question: "What is Dsup?",
          choices: [
            "A tardigrade pigment used for camouflage",
            "A DNA-binding protein that helps protect against radiation damage",
            "The vacuum of space",
          ],
          correctIndex: 1,
          explanation: "Dsup binds chromatin and reduces some forms of radiation-induced DNA damage.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao gấu nước sống sót được trong vũ trụ?",
        dek: "Gấu nước khô lại thành một hạt nhỏ gọi là tun rồi chờ.",
        body: "Tardigrade là động vật cực nhỏ, đôi khi gọi là gấu nước. Khi đám rêu khô đi, chúng rút chân và ép gần hết nước ra khỏi cơ thể. Chúng co lại thành một hạt nhỏ nhăn nheo gọi là tun.\n\nỞ trạng thái đứng yên ấy, chúng chịu được đóng băng, nóng như nước sôi, áp suất khổng lồ, và cả chân không vũ trụ trong một thời gian. Khi nước trở lại, nhiều con phồng lên và bước đi.",
        keyTakeaways: [
          "Gấu nước là động vật tí hon sống trong màng nước.",
          "Chúng sống sót khi khô bằng cách thành tun.",
          "Tun chịu được cực hạn mà gấu nước đang hoạt động không chịu nổi.",
        ],
        didYouKnow: "Gấu nước từng được đưa lên vũ trụ và một số sống sót bên ngoài tàu.",
        quiz: {
          question: "Tun là gì?",
          choices: [
            "Trứng gấu nước",
            "Gấu nước khô teo đang chờ nước",
            "Một loại rêu",
          ],
          correctIndex: 1,
          explanation: "Tun là dạng sống sót đã mất nước của gấu nước.",
        },
      },
      explorer: {
        title: "Gấu nước, tun, và sống sót cực hạn",
        dek: "Trạng thái tiềm sinh cho gấu nước tạm dừng sự sống đến khi điều kiện khá hơn.",
        body: "Gấu nước sống trong màng nước trên rêu, đất và địa y. Nếu nước biến mất, nhiều loài chuyển sang trạng thái tiềm sinh (cryptobiosis). Trao đổi chất giảm gần về không. Cơ thể co thành tun, và phân tử bảo vệ thay chỗ nước.\n\nNăm 2007 sứ mệnh FOTON-M3 đưa gấu nước khô ra chân không vũ trụ và bức xạ mặt trời. Một số sống sót với chân không đơn thuần. Tỉ lệ sống giảm khi chúng còn nhận tia tử ngoại không lọc. Tun rất bền, nhưng không phải áo giáp phép thuật.\n\nNhà khoa học nghiên cứu protein của gấu nước bảo vệ DNA và phần khác của tế bào khi khô. Hiểu các mẹo ấy có thể giúp giữ vaccine hoặc tế bào mà không cần tủ đông.",
        keyTakeaways: [
          "Tiềm sinh là trạng thái sự sống tạm ngừng rồi có thể hoạt động trở lại.",
          "Thí nghiệm vũ trụ cho thấy sống sót trong chân không, còn UV là sát thủ lớn.",
          "Chất bảo vệ của gấu nước là mô hình cho bảo quản khô.",
        ],
        didYouKnow: "Có hơn một nghìn loài gấu nước đã biết.",
        quiz: {
          question: "Thí nghiệm vũ trụ cho thấy gì về gấu nước?",
          choices: [
            "Chúng sống mãi dưới nắng đầy đủ trong chân không",
            "Một số gấu nước khô sống sót trong chân không, nhưng UV làm giảm mạnh tỉ lệ sống",
            "Chúng lớn hơn khi ở quỹ đạo",
          ],
          correctIndex: 1,
          explanation: "Chân không đơn thuần một số tun chịu được. UV mặt trời kết hợp nguy hiểm hơn nhiều.",
        },
      },
      adult: {
        title: "Vì sao gấu nước sống sót trong vũ trụ",
        dek: "Anhydrobiosis, lá chắn phân tử, và giới hạn mà quỹ đạo đã chỉ ra.",
        body: "Tiêu đề là thật nhưng dễ bị thổi phồng. Gấu nước đang hoạt động cần nước. Sự bền nổi tiếng chủ yếu thuộc về tun, trạng thái cryptobiosis khi khô. Trong anhydrobiosis chúng mất gần hết nước tự do và ổn định protein cùng màng bằng đường, protein mất trật tự nội tại, và chất bảo vệ khác.\n\nThử nghiệm quỹ đạo thấp cho thấy chân không, lạnh và bức xạ vũ trụ một số con khô chịu được. Tử ngoại mặt trời là bộ lọc khắc nghiệt. Tun được che chắn sống tốt hơn tun bị phơi. Hồi nước không được bảo đảm. Tổn thương DNA vẫn tích lũy, và đường sửa chữa quan trọng sau khi nước trở lại.\n\nGấu nước vì thế không phải phi hành gia bất tử. Chúng là nhà vô địch của trạng thái tạm dừng sự sống. Phân biệt ấy mới là điều khoa học thú vị.",
        keyTakeaways: [
          "Sống sót cực hạn chủ yếu là đặc tính của tun khô.",
          "UV, không phải chân không đơn thuần, là hiểm họa vũ trụ chính với gấu nước bị phơi.",
          "Sửa tổn thương sau hồi nước là một phần câu chuyện sống sót.",
        ],
        didYouKnow: "Protein Dsup của gấu nước có thể giảm tổn thương DNA do bức xạ trong tế bào người nuôi cấy.",
        quiz: {
          question: "Câu nào chính xác nhất?",
          choices: [
            "Gấu nước đang hoạt động sống khỏe khi không được bảo vệ trong vũ trụ",
            "Tun khô chịu được một số stress vũ trụ, với giới hạn như tổn thương UV",
            "Gấu nước không cần nước ở bất kỳ giai đoạn nào",
          ],
          correctIndex: 1,
          explanation: "Sống sót trong vũ trụ có giới hạn và chủ yếu áp dụng cho tun cryptobiotic.",
        },
      },
      deep_dive: {
        title: "Anhydrobiosis, Dsup, và phơi nhiễm quỹ đạo",
        dek: "Thủy tinh hóa, chịu tổn thương, và FOTON cùng các chuyến bay sau thật sự đo gì.",
        body: "Trong anhydrobiosis, gấu nước thay vai trò cấu trúc của nước. Trehalose góp phần ở một số loài, nhưng nhiều gấu nước dựa hơn vào protein mất trật tự nội tại như CAHS và SAHS, tạo mạng bảo vệ, đôi khi mô tả như thủy tinh sinh học hoặc gel. Màng, ty thể và chromatin phải sống qua khoảng khô và bước hồi nước dữ dội.\n\nChịu bức xạ gồm cả bảo vệ lẫn sửa chữa. Protein Dsup gắn nucleosome và che DNA khỏi gốc hydroxyl. Sửa DNA hiệu quả sau khi tỉnh lại dọn tổn thương tích trong lúc khô. Các cơ chế ấy giúp giải thích chịu bức xạ ion hóa cao hơn nhiều so với thú, nhưng không làm con vật bất tử.\n\nThí nghiệm quỹ đạo, gồm FOTON-M3, tách chân không, bức xạ vũ trụ và UV mặt trời. Chân không cộng tia vũ trụ cho phép hồi sinh ở một số mẫu. Phơi phổ mặt trời đầy đủ làm sụp tỉ lệ sống. Các biosatellite sau tiếp tục đo biểu hiện gen sau chuyến bay. Khẳng định chặt là hẹp: gấu nước cryptobiotic chịu một tập con stress vũ trụ trong thời gian giới hạn.",
        keyTakeaways: [
          "Protein mất trật tự và đường ổn định tế bào khô.",
          "Dsup và sửa chữa sau cryptobiosis giới hạn tổn thương DNA.",
          "Sống sót vũ trụ phụ thuộc che chắn, liều, và giai đoạn sống.",
        ],
        didYouKnow: "Một số gấu nước ở cryptobiosis nhiều năm rồi hồi sinh khi gặp nước.",
        quiz: {
          question: "Dsup là gì?",
          choices: [
            "Sắc tố ngụy trang của gấu nước",
            "Protein gắn DNA giúp bảo vệ trước tổn thương bức xạ",
            "Chân không vũ trụ",
          ],
          correctIndex: 1,
          explanation: "Dsup gắn chromatin và giảm một số dạng tổn thương DNA do bức xạ.",
        },
      },
    },
  },
});
