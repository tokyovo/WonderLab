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
      reality: "Reflection adds some blue, but clear water itself absorbs red light and returns more blue. A white cup of deep water still looks bluish indoors.",
    },
    vi: {
      myth: "Đại dương xanh vì phản chiếu bầu trời.",
      reality: "Phản chiếu thêm một phần xanh, nhưng nước trong tự hấp thụ ánh đỏ và trả lại nhiều xanh hơn. Một cốc nước sâu vẫn hơi xanh trong nhà.",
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
        didYouKnow: "A white cup of water can look slightly blue if the water is deep enough.",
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
          title: "White cup, deep water",
          materials: [
            "A white cup or bowl",
            "Water",
          ],
          steps: [
            "Fill the cup with water.",
            "Look down. Deep water over white can look faintly blue even indoors.",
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
          title: "Tea as a red-light filter",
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
        body: "Ocean color is an inverse problem. The water-leaving radiance depends on absorption a(λ) and backscattering bb(λ). Pure seawater absorption is lowest in the blue and rises into the red, with vibrational overtones shaping the near infrared. Particle backscattering is often weakly wavelength dependent, while molecular scattering favors shorter waves.\n\nChlorophyll absorption near 440 and 675 nm, colored dissolved organic matter with an exponential blue-UV rise, and mineral sediment each leave fingerprints. Algorithms retrieve those constituents from satellite spectra. Uncertainties remain in optically complex coastal water, including monsoon-fed shelves off Vietnam, where several absorbers overlap.",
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
        didYouKnow: "Một cốc nước trắng có thể hơi xanh nếu nước đủ sâu.",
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
          title: "Cốc trắng, nước sâu",
          materials: [
            "Một cốc hoặc bát trắng",
            "Nước",
          ],
          steps: [
            "Đổ đầy nước vào cốc.",
            "Nhìn xuống. Nước sâu trên nền trắng có thể hơi xanh ngay trong nhà.",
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
          title: "Trà như bộ lọc ánh đỏ",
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
        body: "Màu đại dương là bài toán ngược. Bức xạ rời mặt nước phụ thuộc hấp thụ a(λ) và tán xạ ngược bb(λ). Hấp thụ nước biển tinh khiết thấp nhất ở xanh và tăng về đỏ, với các họa âm dao động định hình cận hồng ngoại. Tán xạ ngược của hạt thường phụ thuộc bước sóng yếu, còn tán xạ phân tử ưu tiên sóng ngắn.\n\nHấp thụ diệp lục gần 440 và 675 nm, chất hữu cơ hòa tan có màu tăng theo hàm mũ về xanh-UV, và trầm tích khoáng mỗi thứ để lại dấu. Thuật toán lấy các thành phần ấy từ phổ vệ tinh. Bất định còn lớn ở nước ven bờ phức tạp quang học, kể cả thềm lục địa Việt Nam nhận nước mùa gió, nơi nhiều chất hấp thụ chồng lên nhau.",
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
