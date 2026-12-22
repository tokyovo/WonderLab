import { defineTopic } from "../define.ts";

export const whyIsTheOceanBlue = defineTopic({
  slug: "why-is-the-ocean-blue",
  category: "nature",
  widgetId: null,
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#8FCBEF\"/><ellipse cx=\"160\" cy=\"130\" rx=\"150\" ry=\"50\" fill=\"#1B6CA8\"/><path d=\"M0 120 C60 100 100 140 160 120 C220 100 260 140 320 118 L320 200 L0 200 Z\" fill=\"#0E4D7A\"/><circle cx=\"250\" cy=\"48\" r=\"22\" fill=\"#F6C453\"/></svg>",
  relatedSlugs: [
    "why-the-sky-is-blue",
    "glowing-oceans",
    "mekong-delta-floods",
  ],
  vocabulary: [
    {
      id: "absorption",
      term: {
        en: "absorption",
        vi: "hấp thụ",
      },
      explanation: {
        en: "Water takes in red light more than blue light.",
        vi: "Nước nhận ánh đỏ nhiều hơn ánh xanh.",
      },
    },
    {
      id: "scatter",
      term: {
        en: "scattering",
        vi: "tán xạ",
      },
      explanation: {
        en: "Water molecules and tiny particles redirect some blue light.",
        vi: "Phân tử nước và hạt nhỏ đổi hướng một phần ánh xanh.",
      },
    },
    {
      id: "depth",
      term: {
        en: "water depth",
        vi: "độ sâu nước",
      },
      explanation: {
        en: "Deep clear water looks bluer because red light is gone.",
        vi: "Nước sâu trong trông xanh hơn vì ánh đỏ đã mất.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The ocean is blue because it reflects the sky.",
      reality: "Reflection adds some blue, but clear water itself absorbs red light and returns more blue. Seen through a tube of pure water 3 meters long, plain light looks faintly blue, with no sky in sight.",
    },
    vi: {
      myth: "Đại dương xanh vì phản chiếu bầu trời.",
      reality: "Phản chiếu thêm một phần xanh, nhưng nước trong tự hấp thụ ánh đỏ và trả lại nhiều xanh hơn. Nhìn ánh sáng qua một ống nước tinh khiết dài 3 mét vẫn thấy hơi xanh, dù chẳng có bầu trời nào.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why is the ocean blue?",
      choices: [
        "It reflects only the sky",
        "Water absorbs red and returns more blue",
        "Salt is blue paint",
      ],
      correctIndex: 1,
      explanation: "Water absorbs red wavelengths more strongly, so more blue light comes back to your eyes.",
    },
    vi: {
      question: "Đoán trước: vì sao biển xanh?",
      choices: [
        "Chỉ phản chiếu trời",
        "Nước hấp thụ đỏ và trả lại nhiều xanh",
        "Muối là sơn xanh",
      ],
      correctIndex: 1,
      explanation: "Nước hấp thụ bước sóng đỏ mạnh hơn, nên nhiều ánh xanh trở lại mắt hơn.",
    },
  },
  coReadPrompts: {
    en: [
      "Is the sea the same blue as the sky today?",
      "What color is a deep swimming pool?",
      "What might make coastal water look green or brown?",
    ],
    vi: [
      "Hôm nay biển có cùng màu xanh với trời không?",
      "Hồ bơi sâu màu gì?",
      "Điều gì làm nước ven bờ xanh lục hoặc nâu?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is the ocean blue?",
        dek: "Water swallows red light and sends more blue back to you.",
        body: "If you look at a deep sea or a deep pool, the water often looks blue. That is not only a mirror of the sky. Water itself soaks up red light more than blue light.\n\nBlue light travels farther and can bounce back to your eyes. Near shore, sand, plants, and mud can turn the water green or brown. Out in clear deep water, blue wins. Scientists even read the sea's color from satellites, because tiny floating plants make the water greener.",
        keyTakeaways: [
          "Water absorbs red light more than blue.",
          "Deep clear water looks blue.",
          "Mud and plants can change coastal color.",
        ],
        didYouKnow: "Look through a tube of pure water 3 meters long, and it looks faintly blue.",
        quiz: {
          question: "Why does deep clear ocean water look blue?",
          choices: [
            "Fish paint it",
            "Water absorbs red and returns more blue",
            "Salt is blue",
          ],
          correctIndex: 1,
          explanation: "Water absorbs red light more strongly than blue light.",
        },
        previewQuestion: "Is ocean blue only a reflection of the sky?",
        tryAtHome: {
          title: "Clear cup, blue sea",
          materials: [
            "A white cup or bowl",
            "Water",
          ],
          steps: [
            "Fill the cup with water.",
            "Look down. The water looks clear, because a cup is too shallow to soak up much red light. The sea is deep enough.",
          ],
        },
      },
      explorer: {
        title: "Water, absorption, and ocean color",
        dek: "Clear water is a selective filter, not just a sky mirror.",
        body: "Pure water absorbs visible light weakly, but not equally. Absorption rises toward the red end of the spectrum. In deep clear water, red photons disappear first, then orange and yellow. Blue light is more likely to scatter back out.\n\nThe sky still matters. On a cloudy day the sea can look gray because less bright light arrives. Near coasts, chlorophyll in plankton greens the water, and sediment browns it. Satellite ocean-color maps use those hues to track blooms. Vietnamese coastal waters of the East Sea change color with monsoon runoff and plankton.",
        keyTakeaways: [
          "Water absorption is stronger in the red.",
          "Sky reflection is real but not the whole story.",
          "Plankton and sediment recolor coastal water.",
        ],
        didYouKnow: "The open ocean is darkest blue where water is clear and deep.",
        quiz: {
          question: "What mainly blues clear deep water?",
          choices: [
            "Blue salt crystals",
            "Preferential absorption of red light",
            "Paint from ships",
          ],
          correctIndex: 1,
          explanation: "Red wavelengths are absorbed first, leaving a blue return.",
        },
        previewQuestion: "What besides the sky colors the sea?",
        tryAtHome: {
          title: "Tea as a color filter",
          materials: [
            "A glass of weak tea",
            "White paper",
          ],
          steps: [
            "Look at white paper through plain water.",
            "Look through tea. The warm color shows a liquid can filter some wavelengths more than others.",
          ],
        },
      },
      adult: {
        title: "Why seawater looks blue",
        dek: "Absorption, scattering, and what is dissolved or suspended in the water.",
        body: "Ask why the ocean is blue and the sky-mirror answer is incomplete. Water molecules absorb red light more than blue. In meters of clear water, the red end of sunlight is removed, so the light that returns is blue-weighted. Rayleigh-like scattering by water molecules adds a smaller blue contribution.\n\nReflection of skylight can tint the surface, especially at glancing angles, but a diver looking down still sees blue because of the water column. Chlorophyll, colored dissolved organic matter, and sediment shift coastal water toward green or brown. Remote-sensing scientists, including many women oceanographers, invert those spectra to estimate plankton. The Mekong plume can stain the southern coast after floods, a reminder that blue is the clear-water baseline, not a universal paint.",
        keyTakeaways: [
          "Water absorption removes red first.",
          "Sky reflection is secondary for the water column.",
          "Biology and sediment control many coastal colors.",
        ],
        didYouKnow: "Pure ice can look blue for a related absorption reason.",
        quiz: {
          question: "Why is sky reflection not the full ocean-blue story?",
          choices: [
            "The sky is never blue",
            "Water still looks blue when you look down through the column",
            "Salt blocks all reflection",
          ],
          correctIndex: 1,
          explanation: "The water column itself filters and returns blue-weighted light.",
        },
        previewQuestion: "How do absorption and reflection share the job?",
      },
      deep_dive: {
        title: "Inherent optical properties of seawater",
        dek: "Absorption and backscatter spectra set ocean color.",
        body: "Ocean color is an inverse problem: from the light that leaves the water, scientists work out what is in it. That light depends on absorption a(λ) and backscattering bb(λ).\n\nPure water already has a strong bias. Laboratory measurements put its lowest absorption near 420 nanometers. There, light could cross about 220 meters of pure water before fading to roughly a third of its strength. At 700 nanometers the distance is only about 1.6 meters. A red sponge seen through five extra meters of clear water looks drained of red. The cause is molecular. Water molecules vibrate in the infrared, and faint overtones of those vibrations reach into the red. Heavy water is the test. Its heavier hydrogen shifts the overtones out of the visible range, and it is colorless.\n\nEverything else in the sea edits that blue. Scattering by water molecules favors shorter waves, while scattering by particles changes less with wavelength. Chlorophyll absorbs near 440 and 675 nanometers. Colored dissolved organic matter and non-living particles absorb most strongly in the blue. Algorithms use these fingerprints to estimate what the water holds from satellite spectra. In the first six years of NASA's SeaWiFS record, the least chlorophyll was found west of Easter Island: about 0.019 milligrams in a cubic meter of seawater.\n\nColor may also be an early climate signal. Over 20 years of data from the Aqua satellite, 40% of the ocean surface shows a significant color trend, and low-latitude oceans have become greener. Chlorophyll alone shows a clear trend in a much smaller area. The cause is not settled. More drifting debris, more zooplankton, or more dissolved matter could each play a part.\n\nUncertainties are larger in optically complex coastal water, including the monsoon-fed shelves off Vietnam. There, mud, plankton, and dissolved matter overlap, and one spectrum can have more than one explanation.",
        keyTakeaways: [
          "Ocean color depends on absorption and backscatter spectra.",
          "Pure water already prefers to return blue.",
          "Coastal retrievals are hard when several absorbers overlap.",
        ],
        didYouKnow: "The deepest blue ocean waters are often biological deserts with little plankton.",
        quiz: {
          question: "What two inherent properties most directly set water-leaving color?",
          choices: [
            "Salinity and tide height",
            "Absorption and backscattering",
            "Wind and boat wakes",
          ],
          correctIndex: 1,
          explanation: "Radiative transfer in water is governed by absorption and backscatter.",
        },
        previewQuestion: "Which spectra make coastal color an inverse problem?",
        openQuestions: [
          "How can satellites separate sediment from colored dissolved matter on the Mekong shelf?",
          "How will warming and stratification change open-ocean blue?",
          "What in situ sensors best close the coastal color budget?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao đại dương màu xanh?",
        dek: "Nước nuốt ánh đỏ và gửi nhiều ánh xanh trở lại.",
        body: "Nếu nhìn biển sâu hoặc hồ sâu, nước thường màu xanh. Đó không chỉ là gương của bầu trời. Bản thân nước hút ánh đỏ nhiều hơn ánh xanh.\n\nÁnh xanh đi xa hơn và có thể nảy về mắt. Gần bờ, cát, cây và bùn có thể làm nước xanh lục hoặc nâu. Ngoài khơi nước trong và sâu, màu xanh thắng. Các nhà khoa học còn đọc màu biển từ vệ tinh, vì những sinh vật phù du tí hon chứa diệp lục làm nước xanh lục hơn.",
        keyTakeaways: [
          "Nước hấp thụ ánh đỏ nhiều hơn ánh xanh.",
          "Nước sâu trong trông xanh.",
          "Bùn và cây có thể đổi màu nước ven bờ.",
        ],
        didYouKnow: "Nhìn qua một ống nước tinh khiết dài 3 mét, ta thấy màu hơi xanh.",
        quiz: {
          question: "Vì sao nước biển sâu trong trông xanh?",
          choices: [
            "Cá sơn màu",
            "Nước hấp thụ đỏ và trả lại nhiều xanh",
            "Muối màu xanh",
          ],
          correctIndex: 1,
          explanation: "Nước hấp thụ ánh đỏ mạnh hơn ánh xanh.",
        },
        previewQuestion: "Màu xanh biển có chỉ là phản chiếu trời không?",
        tryAtHome: {
          title: "Cốc nước trong, biển xanh",
          materials: [
            "Một cốc hoặc bát trắng",
            "Nước",
          ],
          steps: [
            "Đổ đầy nước vào cốc.",
            "Nhìn xuống. Nước trông trong suốt, vì cốc quá nông nên chỉ hút được rất ít ánh đỏ. Biển thì đủ sâu.",
          ],
        },
      },
      explorer: {
        title: "Nước, hấp thụ, và màu đại dương",
        dek: "Nước trong là bộ lọc chọn lọc, không chỉ là gương trời.",
        body: "Nước tinh khiết hấp thụ ánh sáng nhìn thấy yếu, nhưng không đều. Hấp thụ tăng về phía đỏ. Trong nước sâu trong, photon đỏ biến mất trước, rồi cam và vàng. Ánh xanh dễ tán xạ trở ra hơn.\n\nBầu trời vẫn góp phần. Ngày nhiều mây, biển có thể xám vì ít ánh sáng mạnh tới. Gần bờ, diệp lục trong phù du làm nước xanh lục, còn trầm tích làm nâu. Bản đồ màu biển từ vệ tinh dùng các sắc ấy để theo dõi tảo nở. Nước ven bờ Biển Đông của Việt Nam đổi màu theo dòng chảy mùa gió và phù du.",
        keyTakeaways: [
          "Nước hấp thụ mạnh hơn ở phía đỏ.",
          "Phản chiếu trời có thật nhưng chưa đủ.",
          "Phù du và trầm tích đổi màu nước ven bờ.",
        ],
        didYouKnow: "Đại dương mở thường xanh thẫm nhất nơi nước trong và sâu.",
        quiz: {
          question: "Điều gì chủ yếu làm nước sâu trong hóa xanh?",
          choices: [
            "Tinh thể muối xanh",
            "Hấp thụ ưu tiên ánh đỏ",
            "Sơn từ tàu",
          ],
          correctIndex: 1,
          explanation: "Bước sóng đỏ bị hấp thụ trước, còn lại ánh trả về màu xanh.",
        },
        previewQuestion: "Ngoài bầu trời, điều gì nhuộm màu biển?",
        tryAtHome: {
          title: "Trà như bộ lọc màu",
          materials: [
            "Một ly trà loãng",
            "Giấy trắng",
          ],
          steps: [
            "Nhìn giấy trắng qua nước thường.",
            "Nhìn qua trà. Màu ấm cho thấy chất lỏng có thể lọc một số bước sóng hơn bước sóng khác.",
          ],
        },
      },
      adult: {
        title: "Vì sao nước biển trông xanh",
        dek: "Hấp thụ, tán xạ, và những gì hòa tan hoặc lơ lửng trong nước.",
        body: "Hỏi vì sao đại dương xanh thì câu trả lời gương trời là chưa đủ. Phân tử nước hấp thụ ánh đỏ nhiều hơn ánh xanh. Qua vài mét nước trong, phía đỏ của ánh nắng bị lấy đi, nên ánh trở lại nghiêng về xanh. Tán xạ kiểu Rayleigh của phân tử nước thêm một phần xanh nhỏ hơn.\n\nPhản chiếu ánh trời có thể nhuộm mặt nước, nhất là góc nhìn sượt, nhưng người lặn nhìn xuống vẫn thấy xanh vì cột nước. Diệp lục, chất hữu cơ hòa tan có màu, và trầm tích đẩy nước ven bờ sang lục hoặc nâu. Nhà khoa học viễn thám, trong đó nhiều nhà hải dương học nữ, đảo phổ ấy để ước lượng phù du. Lũ Mekong có thể nhuộm bờ nam, nhắc rằng xanh là màu nền của nước trong, không phải lớp sơn phổ quát.",
        keyTakeaways: [
          "Nước hấp thụ lấy ánh đỏ trước.",
          "Phản chiếu trời là phần phụ với cột nước.",
          "Sinh học và trầm tích điều khiển nhiều màu ven bờ.",
        ],
        didYouKnow: "Băng tinh khiết có thể xanh vì lý do hấp thụ liên quan.",
        quiz: {
          question: "Vì sao phản chiếu trời chưa đủ để giải thích biển xanh?",
          choices: [
            "Trời không bao giờ xanh",
            "Nước vẫn xanh khi nhìn xuống cột nước",
            "Muối chặn mọi phản chiếu",
          ],
          correctIndex: 1,
          explanation: "Cột nước tự lọc và trả lại ánh nghiêng về xanh.",
        },
        previewQuestion: "Hấp thụ và phản chiếu chia việc thế nào?",
      },
      deep_dive: {
        title: "Tính chất quang học nội tại của nước biển",
        dek: "Phổ hấp thụ và tán xạ ngược đặt màu đại dương.",
        body: "Màu đại dương là một bài toán ngược: từ ánh sáng đi ra khỏi mặt nước, nhà khoa học suy ra trong nước có gì. Ánh sáng ấy phụ thuộc vào độ hấp thụ a(λ) và độ tán xạ ngược bb(λ).\n\nBản thân nước tinh khiết đã thiên hẳn về màu xanh. Đo trong phòng thí nghiệm, nước hấp thụ ít nhất ở bước sóng gần 420 nanomét. Ở đó, ánh sáng có thể đi khoảng 220 mét trong nước tinh khiết rồi mới yếu còn chừng một phần ba. Ở 700 nanomét, quãng đường ấy chỉ khoảng 1,6 mét. Một miếng bọt biển đỏ nhìn qua thêm năm mét nước trong trông như mất hết sắc đỏ. Nguyên nhân nằm ở phân tử. Phân tử nước dao động ở vùng hồng ngoại, và những họa âm yếu của dao động ấy lan sang vùng đỏ. Nước nặng là phép thử. Hydro nặng hơn đẩy các họa âm ra khỏi vùng nhìn thấy, nên nước nặng không có màu.\n\nMọi thứ khác trong biển đều chỉnh lại màu xanh ấy. Phân tử nước tán xạ mạnh hơn ở sóng ngắn, còn tán xạ của các hạt ít thay đổi theo bước sóng. Diệp lục hấp thụ gần 440 và 675 nanomét. Chất hữu cơ hòa tan có màu và các hạt không sống hấp thụ mạnh nhất ở vùng xanh lam. Thuật toán dựa vào những dấu vết này để ước tính các chất trong nước từ phổ vệ tinh. Trong sáu năm đầu của bộ số liệu SeaWiFS của NASA, nơi ít diệp lục nhất nằm ở phía tây đảo Phục Sinh: khoảng 0,019 miligam trong mỗi mét khối nước biển.\n\nMàu biển còn có thể là tín hiệu sớm của biến đổi khí hậu. Trong 20 năm dữ liệu từ vệ tinh Aqua, 40% mặt đại dương có xu hướng đổi màu rõ rệt, và các vùng biển vĩ độ thấp đã xanh lục hơn. Nếu chỉ xét diệp lục, vùng có xu hướng rõ nhỏ hơn nhiều. Nguyên nhân vẫn chưa ngã ngũ. Có thể do nhiều mảnh vụn trôi nổi hơn, nhiều động vật phù du hơn, hoặc nhiều chất hòa tan hơn.\n\nỞ vùng nước ven bờ phức tạp về quang học, độ bất định lớn hơn, kể cả trên thềm lục địa Việt Nam, nơi nhận nước sông theo mùa mưa. Ở đó, bùn, phù du và chất hòa tan chồng lên nhau, và một phổ có thể có nhiều cách giải thích.",
        keyTakeaways: [
          "Màu biển phụ thuộc phổ hấp thụ và tán xạ ngược.",
          "Nước tinh khiết đã ưu tiên trả lại màu xanh.",
          "Truy hồi ven bờ khó khi nhiều chất hấp thụ chồng nhau.",
        ],
        didYouKnow: "Vùng biển xanh thẫm nhất thường là sa mạc sinh học, ít phù du.",
        quiz: {
          question: "Hai tính chất nội tại nào đặt màu rời mặt nước trực tiếp nhất?",
          choices: [
            "Độ mặn và độ cao thủy triều",
            "Hấp thụ và tán xạ ngược",
            "Gió và sóng tàu",
          ],
          correctIndex: 1,
          explanation: "Truyền bức xạ trong nước do hấp thụ và tán xạ ngược chi phối.",
        },
        previewQuestion: "Phổ nào khiến màu ven bờ thành bài toán ngược?",
        openQuestions: [
          "Vệ tinh tách trầm tích khỏi chất hữu cơ có màu trên thềm Mekong thế nào?",
          "Ấm lên và phân tầng sẽ đổi màu xanh đại dương mở ra sao?",
          "Cảm biến tại chỗ nào khép ngân sách màu ven bờ tốt nhất?",
        ],
      },
    },
  },
});
