import { defineTopic } from "../define.ts";

export const whyIsTheSkyBlue = defineTopic({
  slug: "why-is-the-sky-blue",
  category: "science",
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#6EB0E6\"/><circle cx=\"250\" cy=\"46\" r=\"26\" fill=\"#F6C453\"/><path d=\"M0 148 C90 118 170 168 320 128 L320 200 L0 200 Z\" fill=\"#24527A\"/><circle cx=\"86\" cy=\"62\" r=\"3\" fill=\"#fff\"/><circle cx=\"128\" cy=\"88\" r=\"2\" fill=\"#fff\"/></svg>",
  widgetId: "sky-scattering",
  relatedSlugs: [
    "why-the-sky-is-blue",
    "why-is-the-ocean-blue",
    "aurora-lights",
  ],
  vocabulary: [
    {
      id: "rayleigh",
      term: {
        en: "Rayleigh scattering",
        vi: "tán xạ Rayleigh",
      },
      explanation: {
        en: "Air molecules scatter short blue wavelengths more than long red ones.",
        vi: "Phân tử không khí tán xạ bước sóng xanh ngắn mạnh hơn bước sóng đỏ dài.",
      },
    },
    {
      id: "scatter",
      term: {
        en: "scattering",
        vi: "tán xạ",
      },
      explanation: {
        en: "Light changing direction when it meets tiny particles or molecules.",
        vi: "Ánh sáng đổi hướng khi gặp hạt hoặc phân tử nhỏ.",
      },
    },
    {
      id: "sunset",
      term: {
        en: "sunset path",
        vi: "đường đi hoàng hôn",
      },
      explanation: {
        en: "The long route sunlight takes through air when the sun is low.",
        vi: "Đường dài ánh nắng xuyên không khí khi mặt trời thấp.",
      },
    },
    {
      id: "wavelength",
      term: {
        en: "wavelength",
        vi: "bước sóng",
      },
      explanation: {
        en: "Blue light has a shorter wavelength than red light.",
        vi: "Ánh xanh có bước sóng ngắn hơn ánh đỏ.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The sky is blue because it mirrors the ocean.",
      reality: "Air scatters blue sunlight. The ocean looks blue mostly because water absorbs red light and scatters blue, not because the sky paints it.",
    },
    vi: {
      myth: "Trời xanh vì soi gương đại dương.",
      reality: "Không khí tán xạ ánh nắng xanh. Biển xanh chủ yếu vì nước hấp thụ ánh đỏ và tán xạ ánh xanh, không phải vì trời sơn màu lên biển.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why is the sky blue?",
      choices: [
        "Clouds dye the air",
        "Air scatters blue light",
        "The sun is blue",
      ],
      correctIndex: 1,
      explanation: "Air molecules scatter short blue wavelengths toward your eyes.",
    },
    vi: {
      question: "Đoán trước: vì sao trời xanh?",
      choices: [
        "Mây nhuộm không khí",
        "Không khí tán xạ ánh xanh",
        "Mặt trời màu xanh",
      ],
      correctIndex: 1,
      explanation: "Phân tử không khí tán xạ bước sóng xanh ngắn về phía mắt.",
    },
  },
  coReadPrompts: {
    en: [
      "Look up. What colors do you see besides blue?",
      "Where is the sun, and does the sky change near it?",
      "What do you think happens to blue light at sunset?",
    ],
    vi: [
      "Nhìn lên. Ngoài màu xanh, con thấy màu gì nữa?",
      "Mặt trời ở đâu, và trời gần đó có đổi không?",
      "Con nghĩ ánh xanh đi đâu lúc hoàng hôn?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is the sky blue?",
        dek: "Sunlight meets air, and blue light bounces to your eyes.",
        body: "Sunlight looks white, but it holds many colors. When sunlight hits the air, blue light bounces around more than red light.\n\nYour eyes catch that bounced blue from all over the sky. Near sunset the light travels through more air. Much of the blue scatters away, so leftover oranges and reds paint the horizon. Nguyễn Thị Thanh Vân and other Vietnamese physicists who study light remind students that color is a story of waves, not paint.",
        keyTakeaways: [
          "Sunlight is many colors mixed.",
          "Air scatters blue light more than red.",
          "Sunsets look warm because blue has scattered away.",
        ],
        didYouKnow: "Violet scatters even more than blue, but human eyes notice blue more.",
        quiz: {
          question: "Why is the sky blue?",
          choices: [
            "The ocean reflects upward",
            "Air scatters blue light",
            "The sun is painted blue",
          ],
          correctIndex: 1,
          explanation: "Air scatters short blue wavelengths toward you.",
        },
        previewQuestion: "Guess: what happens to blue light in air?",
        tryAtHome: {
          title: "Milky sky glass",
          materials: [
            "Clear glass of water",
            "Flashlight",
            "Drop of milk",
          ],
          steps: [
            "Shine the flashlight through plain water.",
            "Add a drop of milk and look from the side. The glass can look bluish while the far beam warms.",
          ],
        },
      },
      explorer: {
        title: "Sky color and Rayleigh scattering",
        dek: "Shorter wavelengths scatter more strongly from air molecules.",
        body: "Nitrogen and oxygen molecules are much smaller than visible wavelengths. They scatter light in a pattern called Rayleigh scattering. Scattering strength rises quickly as wavelength shrinks, roughly with the inverse fourth power.\n\nBlue light therefore leaves the direct sunbeam and arrives from the whole sky. Violet scatters even more, yet sunlight carries less violet and eyes are less sensitive to it, so the sky reads as blue. At sunset the path through air is long, blue is stripped out, and the remaining direct light looks orange or red.",
        keyTakeaways: [
          "Rayleigh scattering favors short wavelengths.",
          "The sky is lit by scattered sunlight.",
          "A long sunset path removes blue from the direct beam.",
        ],
        didYouKnow: "Without an atmosphere, the daytime sky would look black, as it does from the Moon.",
        quiz: {
          question: "What is true of Rayleigh scattering?",
          choices: [
            "Red scatters more than blue",
            "Scattering rises as wavelength shrinks",
            "Only clouds scatter light",
          ],
          correctIndex: 1,
          explanation: "Rayleigh scattering scales roughly with 1/λ^4.",
        },
        previewQuestion: "Which color scatters more: blue or red?",
        tryAtHome: {
          title: "Long path through milky water",
          materials: [
            "Flashlight",
            "Glass of water with a drop of milk",
          ],
          steps: [
            "Shine through a short path and note the color.",
            "Shine along a longer path and watch the transmitted light warm.",
          ],
        },
      },
      adult: {
        title: "Why the sky is blue from noon to sunset",
        dek: "Molecules redirect short wavelengths; a long air path reddens the remaining beam.",
        body: "Daytime sky blue is redirected sunlight, not a blue gas. Atmospheric molecules scatter short wavelengths much more efficiently than long ones, so blue light reaches you from every patch of sky.\n\nVision and the solar spectrum both matter. Violet is scattered strongly, but less violet arrives from the sun and cone cells respond more to blue. At sunrise and sunset the slant path is long, short wavelengths leave the direct beam, and the sun looks yellow, orange, or red. Dust can deepen those colors, yet the core effect is wavelength-dependent scattering. Physicists such as Lord Rayleigh explained the law; later atmospheric scientists, including women researchers in optics, mapped how real skies depart from the ideal curve.",
        keyTakeaways: [
          "Sky blue is scattered sunlight.",
          "Eyes and the solar spectrum shift violet toward blue.",
          "Sunsets redden because short wavelengths leave the direct beam.",
        ],
        didYouKnow: "Scattered skylight is polarized, and some animals use that pattern to navigate.",
        quiz: {
          question: "Why can sunset look red?",
          choices: [
            "The sun cools to red",
            "A long air path scatters blue out of the direct beam",
            "Clouds absorb every color except red",
          ],
          correctIndex: 1,
          explanation: "At low sun angles, short wavelengths scatter away before the light reaches you.",
        },
        previewQuestion: "Why can noon be blue and sunset red on the same day?",
      },
      deep_dive: {
        title: "Optical depth, spectra, and the scattering angle",
        dek: "Rayleigh theory plus aerosols, ozone, and path length set the colors you see.",
        body: "Rayleigh scattering applies when scatterers are much smaller than the wavelength. The molecular cross section scales approximately as λ^-4, so 450 nm light is scattered several times more strongly than 650 nm light. Multiple scattering and ozone's Chappuis band also tint the zenith, especially at twilight.\n\nThe observed spectrum is not a pure inverse-fourth curve. Solar irradiance, ozone absorption, Mie scattering by aerosols, and the eye's spectral sensitivity reshape it. Optical depth grows with path length. At sunset the slant path can be tens of times the zenith path, extinguishing short wavelengths from the direct beam. A noon-to-sunset slider is a way to watch that path length change.",
        keyTakeaways: [
          "Molecular scattering scales roughly with λ^-4.",
          "Aerosols, ozone, and vision reshape the real sky spectrum.",
          "Sunset color is an optical-depth effect of a long slant path.",
        ],
        didYouKnow: "On Mars, fine dust makes forward scattering important, so sunsets can look bluish near the sun.",
        quiz: {
          question: "Why does a longer atmospheric path redden sunlight?",
          choices: [
            "The sun emits only red at dusk",
            "Short wavelengths are scattered out over the long path",
            "The Moon filters blue light",
          ],
          correctIndex: 1,
          explanation: "Optical depth grows with path length, removing blue from the direct beam.",
        },
        previewQuestion: "How does scattering angle change from noon to sunset?",
        openQuestions: [
          "How do mixed urban aerosols shift sky spectra hour by hour?",
          "How much twilight blue is ozone versus scattering?",
          "How would a thicker or thinner atmosphere recolor a noon sky?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao bầu trời màu xanh?",
        dek: "Ánh nắng gặp không khí, ánh xanh nảy tới mắt mình.",
        body: "Ánh mặt trời trông trắng, nhưng chứa nhiều màu. Khi ánh nắng gặp không khí, ánh xanh bị hắt đi nhiều hơn ánh đỏ.\n\nMắt mình nhận ánh xanh ấy từ khắp bầu trời. Gần hoàng hôn, ánh sáng đi xuyên nhiều không khí hơn. Phần lớn ánh xanh đã tán xạ mất, nên sắc cam và đỏ còn lại nhuộm chân trời. Các nhà vật lý Việt Nam nghiên cứu ánh sáng, trong đó có những nhà khoa học nữ, nhắc học sinh rằng màu là câu chuyện của sóng, không phải sơn.",
        keyTakeaways: [
          "Ánh nắng là nhiều màu trộn lại.",
          "Không khí tán xạ ánh xanh mạnh hơn ánh đỏ.",
          "Hoàng hôn ấm màu vì ánh xanh đã tán xạ mất.",
        ],
        didYouKnow: "Ánh tím còn bị tán xạ mạnh hơn ánh xanh, nhưng mắt người nhận ra xanh rõ hơn.",
        quiz: {
          question: "Vì sao trời xanh?",
          choices: [
            "Đại dương phản chiếu lên",
            "Không khí tán xạ ánh xanh",
            "Mặt trời bị sơn xanh",
          ],
          correctIndex: 1,
          explanation: "Không khí tán xạ bước sóng xanh ngắn về phía bạn.",
        },
        previewQuestion: "Đoán xem: ánh xanh gặp không khí thì sao?",
        tryAtHome: {
          title: "Ly trời màu sữa",
          materials: [
            "Ly nước trong",
            "Đèn pin",
            "Một giọt sữa",
          ],
          steps: [
            "Chiếu đèn xuyên nước trong.",
            "Nhỏ một giọt sữa và nhìn từ bên. Ly có thể hơi xanh còn chùm sáng phía xa ấm hơn.",
          ],
        },
      },
      explorer: {
        title: "Màu trời và tán xạ Rayleigh",
        dek: "Bước sóng càng ngắn càng bị phân tử không khí tán xạ mạnh.",
        body: "Phân tử nitơ và oxy nhỏ hơn nhiều so với bước sóng nhìn thấy. Chúng tán xạ ánh sáng theo kiểu gọi là tán xạ Rayleigh. Độ tán xạ tăng nhanh khi bước sóng ngắn lại, gần như theo nghịch đảo lũy thừa bốn.\n\nVì thế ánh xanh rời chùm nắng thẳng và đến từ cả bầu trời. Ánh tím tán xạ còn mạnh hơn, nhưng nắng có ít tím và mắt kém nhạy với tím, nên trời đọc thành màu xanh. Lúc hoàng hôn đường đi trong không khí dài, ánh xanh bị lấy mất, ánh thẳng còn lại ngả cam hoặc đỏ.",
        keyTakeaways: [
          "Tán xạ Rayleigh ưu tiên bước sóng ngắn.",
          "Trời sáng nhờ ánh nắng bị tán xạ.",
          "Đường hoàng hôn dài lấy ánh xanh khỏi chùm thẳng.",
        ],
        didYouKnow: "Không có khí quyển, trời ban ngày sẽ đen như nhìn từ Mặt Trăng.",
        quiz: {
          question: "Câu nào đúng về tán xạ Rayleigh?",
          choices: [
            "Đỏ tán xạ hơn xanh",
            "Tán xạ tăng khi bước sóng ngắn lại",
            "Chỉ mây mới tán xạ",
          ],
          correctIndex: 1,
          explanation: "Tán xạ Rayleigh gần như tỉ lệ với 1/λ^4.",
        },
        previewQuestion: "Màu nào bị tán xạ nhiều hơn: xanh hay đỏ?",
        tryAtHome: {
          title: "Đường dài qua nước sữa",
          materials: [
            "Đèn pin",
            "Ly nước có một giọt sữa",
          ],
          steps: [
            "Chiếu qua đoạn ngắn và ghi màu.",
            "Chiếu dọc đoạn dài hơn và xem ánh truyền qua ấm dần.",
          ],
        },
      },
      adult: {
        title: "Vì sao trời xanh từ trưa đến hoàng hôn",
        dek: "Phân tử đổi hướng bước sóng ngắn; đường không khí dài làm đỏ chùm sáng còn lại.",
        body: "Màu xanh ban ngày là ánh nắng bị đổi hướng, không phải khí màu xanh. Phân tử khí quyển tán xạ bước sóng ngắn hiệu quả hơn hẳn bước sóng dài, nên ánh xanh tới mắt từ mọi phía trời.\n\nThị giác và phổ mặt trời đều góp phần. Tím bị tán xạ mạnh, nhưng nắng mang ít tím hơn và tế bào nón đáp ứng với xanh nhiều hơn. Lúc bình minh hay hoàng hôn, đường xiên dài, bước sóng ngắn rời chùm thẳng, mặt trời ngả vàng, cam hoặc đỏ. Bụi có thể làm màu đậm hơn, nhưng gốc vẫn là tán xạ phụ thuộc bước sóng. Lord Rayleigh nêu định luật; các nhà khoa học khí quyển sau này, kể cả nhà nghiên cứu quang học nữ, đo bầu trời thật lệch khỏi đường cong lý tưởng ra sao.",
        keyTakeaways: [
          "Xanh da trời là ánh nắng bị tán xạ.",
          "Mắt và phổ mặt trời kéo tím về phía xanh.",
          "Hoàng hôn đỏ vì bước sóng ngắn rời chùm thẳng.",
        ],
        didYouKnow: "Ánh trời tán xạ bị phân cực, một số loài dùng mẫu đó để định hướng.",
        quiz: {
          question: "Vì sao hoàng hôn có thể đỏ?",
          choices: [
            "Mặt trời nguội thành đỏ",
            "Đường không khí dài tán xạ ánh xanh khỏi chùm thẳng",
            "Mây hút mọi màu trừ đỏ",
          ],
          correctIndex: 1,
          explanation: "Khi mặt trời thấp, bước sóng ngắn bị tán xạ trước khi ánh sáng tới mắt.",
        },
        previewQuestion: "Vì sao cùng một ngày, trưa xanh mà hoàng hôn đỏ?",
      },
      deep_dive: {
        title: "Độ sâu quang học, phổ trời, và góc tán xạ",
        dek: "Lý thuyết Rayleigh cùng sol khí, ozone và độ dài đường đi đặt màu bạn thấy.",
        body: "Tán xạ Rayleigh áp dụng khi hạt nhỏ hơn nhiều so với bước sóng. Tiết diện phân tử gần như tỉ lệ λ^-4, nên ánh 450 nm bị tán xạ mạnh hơn vài lần so với 650 nm. Tán xạ nhiều lần và dải Chappuis của ozone cũng nhuộm thiên đỉnh, nhất là lúc chạng vạng.\n\nPhổ quan sát không phải đường nghịch đảo bậc bốn thuần túy. Bức xạ mặt trời, hấp thụ ozone, tán xạ Mie của sol khí, và độ nhạy phổ của mắt đều làm méo phổ. Độ sâu quang học tăng theo đường đi. Lúc hoàng hôn đường xiên có thể dài gấp hàng chục lần đường thiên đỉnh, dập bước sóng ngắn khỏi chùm thẳng. Thanh trượt từ trưa đến hoàng hôn là cách xem độ dài đường đi đổi.",
        keyTakeaways: [
          "Tán xạ phân tử gần như tỉ lệ λ^-4.",
          "Sol khí, ozone và thị giác làm méo phổ trời thật.",
          "Màu hoàng hôn là hiệu ứng độ sâu quang học của đường xiên dài.",
        ],
        didYouKnow: "Trên Sao Hỏa, bụi mịn làm tán xạ phía trước quan trọng, nên hoàng hôn có thể xanh gần mặt trời.",
        quiz: {
          question: "Vì sao đường khí quyển dài làm đỏ ánh nắng?",
          choices: [
            "Mặt trời chỉ phát đỏ lúc chạng vạng",
            "Bước sóng ngắn bị tán xạ hết trên đường dài",
            "Mặt Trăng lọc ánh xanh",
          ],
          correctIndex: 1,
          explanation: "Độ sâu quang học tăng theo đường đi, lấy ánh xanh khỏi chùm thẳng.",
        },
        previewQuestion: "Góc tán xạ đổi từ trưa đến hoàng hôn thế nào?",
        openQuestions: [
          "Sol khí đô thị hỗn hợp đổi phổ trời theo giờ thế nào?",
          "Bao nhiêu phần xanh chạng vạng là ozone, bao nhiêu là tán xạ?",
          "Khí quyển dày hơn hoặc mỏng hơn sẽ nhuộm trời trưa ra sao?",
        ],
      },
    },
  },
});
