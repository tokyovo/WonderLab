import { defineTopic, svg } from "../../define.ts";

export const howRainbowsForm = defineTopic({
  slug: "how-rainbows-form",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="200" fill="#8FB8DE"/><path d="M206 0 Q168 60 214 104 Q236 150 226 200 H320 V0 Z" fill="#5C7DA6" opacity="0.5"/><path d="M244 0 Q212 64 250 116 Q266 156 258 200 H320 V0 Z" fill="#44638C" opacity="0.4"/>
     <path d="M22 176 A128 128 0 0 1 278 176" stroke="#E63946" stroke-width="6.400" fill="none" opacity="0.9"/>
     <path d="M28 176 A122 122 0 0 1 272 176" stroke="#F77F00" stroke-width="6.400" fill="none" opacity="0.9"/>
     <path d="M34 176 A116 116 0 0 1 266 176" stroke="#FFD60A" stroke-width="6.400" fill="none" opacity="0.9"/>
     <path d="M40 176 A110 110 0 0 1 260 176" stroke="#2DC653" stroke-width="6.400" fill="none" opacity="0.9"/>
     <path d="M46 176 A104 104 0 0 1 254 176" stroke="#3A86FF" stroke-width="6.400" fill="none" opacity="0.9"/>
     <path d="M52 176 A98 98 0 0 1 248 176" stroke="#7B2CBF" stroke-width="6.400" fill="none" opacity="0.9"/>
     <path d="M60 176 A90 90 0 0 1 240 176 Z" fill="#FFFFFF" opacity="0.22"/>
     <g fill="#E9EEF5"><ellipse cx="258" cy="26" rx="44" ry="17"/><ellipse cx="228" cy="20" rx="24" ry="16"/><ellipse cx="288" cy="18" rx="26" ry="15"/></g><ellipse cx="258" cy="34" rx="46" ry="9" fill="#B8C4D6"/>
     <path d="M218 46 l-4 11 M236 50 l-4 11 M254 47 l-4 11 M272 50 l-4 11 M290 46 l-4 11 M226 68 l-4 11 M282 72 l-4 11 M302 66 l-4 11 M296 96 l-4 11 M310 122 l-4 11" stroke="#D6ECFF" stroke-width="2.400" stroke-linecap="round"/>
     <circle cx="20" cy="20" r="26" fill="#FFE08A" opacity="0.45"/><circle cx="20" cy="20" r="16" fill="#FFC300"/>
     <path d="M0 172 Q80 152 170 170 T320 164 V200 H0 Z" fill="#52B788"/><path d="M0 188 Q100 174 200 188 T320 184 V200 H0 Z" fill="#2D6A4F"/>
     <circle cx="150" cy="116" r="33" fill="#CDEFFF" stroke="#F8F9FA" stroke-width="2.500"/><circle cx="150" cy="116" r="33" fill="#90DBF4" opacity="0.45"/>
     <path d="M130 94 Q138 87 148 87" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none"/>
     <path d="M34 91 L127 93" stroke="#FFFDF2" stroke-width="5"/><path d="M104 87.500 L116 92.800 L104 98 Z" fill="#FFFDF2"/>
     <path d="M127 93 L180 115 L126.500 139" stroke="#7B2CBF" stroke-width="2" fill="none"/><path d="M127 93 L181 111 L130 142" stroke="#2DC653" stroke-width="2" fill="none"/><path d="M127 93 L181.500 107 L134 145" stroke="#E63946" stroke-width="2" fill="none"/>
     <path d="M134 145 L82 178" stroke="#E63946" stroke-width="3"/><path d="M130 142 L68 167" stroke="#2DC653" stroke-width="3"/><path d="M126.500 139 L60 154" stroke="#7B2CBF" stroke-width="3"/>
     <g transform="translate(46 166)"><path d="M-9 28 Q-10 7 0 5 Q10 7 9 28 Z" fill="#F72585"/><circle cy="-3" r="9" fill="#F1C27D"/><path d="M-10 -2 Q-11 -14 0 -14 Q10 -13 8 -6 Q0 -10 -10 -2 Z" fill="#2B2D42"/><circle cx="5" cy="-3" r="1.400" fill="#2B2D42"/><path d="M3 2 Q6 3 7 1" stroke="#9C4A3C" stroke-width="1.300" fill="none"/><path d="M-6 28 V33 M6 28 V33" stroke="#FFD60A" stroke-width="5" stroke-linecap="round"/></g>`,
    "#8FB8DE",
  ),
  relatedSlugs: ["why-the-sky-is-blue", "how-your-eyes-see", "why-stars-twinkle"],
  vocabulary: [
    {
      id: "refraction",
      term: { en: "refraction", vi: "khúc xạ ánh sáng" },
      explanation: {
        en: "The bending of light as it passes from one clear material into another, such as from air into water.",
        vi: "Hiện tượng ánh sáng bị bẻ cong khi đi từ chất trong suốt này sang chất trong suốt khác, chẳng hạn từ không khí vào nước.",
      },
    },
    {
      id: "reflection",
      term: { en: "reflection", vi: "phản xạ ánh sáng" },
      explanation: {
        en: "Light bouncing off a surface, as it does from a mirror or the back of a raindrop.",
        vi: "Hiện tượng ánh sáng dội lại khi gặp một bề mặt, như ở tấm gương hay mặt sau giọt mưa.",
      },
    },
    {
      id: "spectrum",
      term: { en: "spectrum", vi: "quang phổ" },
      explanation: {
        en: "All the colors in light, spread out in order from red to violet.",
        vi: "Dải gồm mọi màu có trong ánh sáng, xếp theo thứ tự từ đỏ đến tím.",
      },
    },
    {
      id: "antisolar-point",
      term: { en: "antisolar point", vi: "điểm đối nhật" },
      explanation: {
        en: "The spot exactly opposite the Sun, where the shadow of your head falls. Every rainbow is centered on it.",
        vi: "Điểm nằm đối diện hoàn toàn với Mặt Trời, nơi bóng đầu bạn đổ xuống. Đây là tâm của mọi cầu vồng.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "You could walk to the end of a rainbow.",
      reality: "A rainbow is not an object in one place. It is a pattern of light seen at a fixed angle from the Sun's direction. When you move, it moves with you.",
    },
    vi: {
      myth: "Cứ đi mãi sẽ tới được chân cầu vồng.",
      reality: "Cầu vồng không phải một vật nằm yên ở đâu đó. Nó là ánh sáng nhìn thấy ở một góc nhất định so với hướng nắng. Bạn đi thì cầu vồng cũng đi theo.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how many colors from one raindrop reach your eye at the same moment?",
      choices: ["All of them", "Seven", "Just one"],
      correctIndex: 2,
      explanation: "Each color leaves the drop at a slightly different angle, so only one is aimed at your eye. The other colors come from other drops.",
    },
    vi: {
      question: "Đoán trước: cùng một lúc, mấy màu từ một giọt mưa tới được mắt bạn?",
      choices: ["Tất cả các màu", "Bảy màu", "Chỉ một màu"],
      correctIndex: 2,
      explanation: "Mỗi màu rời giọt mưa theo một góc hơi khác nhau, nên chỉ một màu đi đúng vào mắt bạn. Các màu khác đến từ những giọt khác.",
    },
  },
  coReadPrompts: {
    en: ["Where have you seen rainbow colors indoors?", "If you and I stand side by side, do we see the same rainbow?"],
    vi: ["Con đã thấy màu cầu vồng ở đâu trong nhà chưa?", "Nếu bố mẹ và con đứng cạnh nhau, mình có thấy cùng một cầu vồng không?"],
  },
  content: {
    en: {
      kids: {
        title: "How do rainbows form?",
        dek: "Raindrops spread sunlight into all its colors.",
        body: "Sunlight looks white, but many colors are hiding inside it. Raindrops can set them free!\n\nWhen sunlight goes into a raindrop, it bends. It bounces off the back of the drop, and bends again as it comes out. Red bends a little. Violet bends a little more. So the colors spread out like a fan. Millions of drops do this together, and you see a rainbow. To find one, turn your back to the Sun and look toward the rain.",
        keyTakeaways: ["Sunlight has many colors inside.", "Raindrops bend light and spread the colors.", "The Sun must be behind you."],
        didYouKnow: "A rainbow is really a whole circle! The ground hides the bottom part.",
        quiz: {
          question: "What spreads the colors of sunlight in the sky?",
          choices: ["Raindrops", "Birds", "Paint"],
          correctIndex: 0,
          explanation: "Each drop bends the light, and each color bends by a different amount.",
        },
        previewQuestion: "Where should you stand to find a rainbow?",
        tryAtHome: {
          title: "Catch a rainbow on paper",
          materials: ["A clear plastic cup of water", "White paper", "A sunny window"],
          steps: [
            "With a grown-up, hold the cup of water in the sunlight by the window.",
            "Put the paper on the floor where the light falls through the water.",
            "Tilt the cup slowly until you see small stripes of color. Never look at the Sun itself.",
          ],
        },
      },
      explorer: {
        title: "Bend, bounce, bend",
        dek: "Each raindrop sends every color out at its own angle, and your eye collects one from each.",
        body: "White sunlight is a mix of waves. Red waves are the longest we see, and violet waves the shortest. In empty space they all travel at the same speed. In water they slow down, and violet slows a little more than red. That makes light bend, or refract, and violet bends most.\n\nWhen a ray enters a raindrop it refracts. Some of it reflects off the back, then refracts again on the way out. Red comes back at about 42 degrees from the line of the Sun's rays, and violet at about 40. So the drops high in the bow send red to your eye, and drops a bit lower send violet. All the drops at the right angle form a circle around the shadow of your head. The ground usually cuts it to an arch.\n\nSometimes light reflects twice inside the drops. Then a second, paler bow appears outside the first, with its colors in reverse order.",
        keyTakeaways: ["Violet light bends more than red in water.", "Red appears at about 42 degrees and violet at about 40.", "Two reflections inside the drops make a second bow with reversed colors."],
        didYouKnow: "The Moon can make a rainbow too. A moonbow is so faint that our eyes usually see it as white.",
        quiz: {
          question: "In a double rainbow, what is special about the outer bow?",
          choices: ["It has only one bright color", "It is always the brighter one", "Its colors are the other way round"],
          correctIndex: 2,
          explanation: "Light that bounces twice inside the drops comes out with the order flipped, and it is fainter.",
        },
        previewQuestion: "Why is red always on the outside of the main bow?",
        tryAtHome: {
          title: "Make a garden rainbow",
          materials: ["A garden hose or spray bottle", "Sunshine in the early morning or late afternoon", "A grown-up"],
          steps: [
            "Stand with your back to the Sun and find the shadow of your head. That is the center of your rainbow.",
            "Ask a grown-up to spray a fine mist in front of you, over the shadow.",
            "Look about two hand-widths, with fingers spread at arm's length, away from the shadow of your head. That is close to 42 degrees.",
            "Step left and right. Does the rainbow come with you?",
          ],
        },
      },
      adult: {
        title: "Why rainbows are where they are",
        dek: "A rainbow is a set of directions, not a thing, and geometry fixes where you see it.",
        body: "A rainbow needs two things: sunlight behind you and water drops in front. Light refracts as it enters a drop, partly reflects from the back, and refracts again as it leaves. Water slows violet light slightly more than red. Its refractive index is about 1.34 for violet and 1.33 for red, and that small gap is enough to separate the colors.\n\nThe drop does not send light back in one direction only. Rays that strike it at different points come out over a whole range of angles, from 0 up to about 42 degrees. But near the maximum angle many rays crowd together, and that makes the light bright there. The maximum differs by color, at a bit over 42 degrees for red and between 40 and 41 for violet. So each color has its own bright ring.\n\nThis explains several everyday observations. The sky inside the bow is brighter than the sky outside, because drops there still return some light of all colors. When the Sun is higher than about 42 degrees, the bow lies below the horizon, so you rarely see one around noon in summer from flat ground. Low sun gives the tallest arches.\n\nIt also explains why nobody reaches the end of a rainbow. The ring is centered on the point opposite the Sun, seen from your own eyes. Someone standing beside you receives light from different drops, and strictly speaking sees a different rainbow.",
        keyTakeaways: ["Rays crowd together near a maximum angle of about 42 degrees, which makes the bow bright.", "The sky inside the main bow is brighter than the sky outside it.", "A high Sun pushes the bow below the horizon."],
        didYouKnow: "Sea spray makes a slightly smaller bow than rain, because salty water bends light a bit more than fresh water.",
        quiz: {
          question: "Why are rainbows rarely seen from flat ground when the Sun is very high?",
          choices: ["The Sun is too bright for our eyes", "The bow would be below the horizon", "Warm rain never has any colors"],
          correctIndex: 1,
          explanation: "The bow sits about 42 degrees from the point opposite the Sun. When the Sun is higher than that, the whole ring is below the horizon.",
        },
        previewQuestion: "Why is the sky brighter inside a rainbow than outside?",
      },
      deep_dive: {
        title: "Rainbow rays, dark bands and the limits of ray optics",
        dek: "Descartes and Newton explained the main bow with rays. The faint fringes inside it showed that light is a wave.",
        body: "Treat a raindrop as a sphere. A ray that enters at angle of incidence α and refracts to β is turned by a total of 180° + 2α − 4β after one internal reflection. As α increases from zero, this deviation first falls and then rises again. At the turning point, a wide band of incoming rays leaves in almost the same direction. That concentrated beam, called the rainbow ray, sits about 42° from the antisolar point for red light. Because the refractive index depends on wavelength, the turning point shifts, and violet lands between 40° and 41°. Dispersion supplies the colors. The minimum of the deviation supplies the bow.\n\nTwo internal reflections produce a second turning point and the secondary bow, at a larger angle and with the colors reversed. Between the two bows, neither path can send light to the observer. That darker strip is Alexander's band, named after Alexander of Aphrodisias, who described it. Higher orders exist as well. The third and fourth lie on the same side of the sky as the Sun and were first photographed convincingly in 2011.\n\nThe history is a long relay. Around 1300, Kamal al-Din al-Farisi in Persia and Theodoric of Freiberg in Europe each worked with light paths through drops, and al-Farisi used a water-filled glass sphere. Descartes did a similar experiment, published in 1637, and derived the angles. Newton added the colors, by showing that white light is a mixture and that red is refracted less than blue.\n\nRay optics still leaves something out. Under the main bow you can sometimes see extra pastel bands, called supernumeraries. Two rays that leave a drop in the same direction may have traveled slightly different distances, so they reinforce or cancel each other. Thomas Young recognized this as interference in the early 1800s, and George Airy refined the theory. Drop size matters here. In fog, drops are so small that diffraction smears the colors, giving a broad and almost white fogbow. Modern calculations start from Mie's 1908 theory of scattering by a sphere.",
        keyTakeaways: ["The bow appears where the total deviation of a ray reaches a minimum.", "Alexander's band is dark because neither one nor two reflections send light there.", "Supernumerary bows need the wave theory of light."],
        didYouKnow: "On Saturn's moon Titan, the rain is liquid methane. A rainbow there would be larger than ours, with a radius of about 49 degrees.",
        quiz: {
          question: "What do supernumerary bows show?",
          choices: ["That light waves interfere", "That raindrops are flat", "That there are two suns"],
          correctIndex: 0,
          explanation: "Paths of slightly different length reinforce or cancel, which rays alone cannot explain.",
        },
        previewQuestion: "If refraction spreads colors, why is the light concentrated near 42 degrees?",
        openQuestions: ["How do large, flattened raindrops shape the details of a real rainbow?", "What exactly causes rare twinned rainbows, which split from a single base?", "Could a rainbow be detected on another world, such as Titan?"],
      },
    },
    vi: {
      kids: {
        title: "Cầu vồng hình thành thế nào?",
        dek: "Giọt mưa tách ánh nắng ra thành đủ sắc màu.",
        body: "Ánh nắng trông có vẻ trắng, nhưng bên trong ẩn giấu rất nhiều màu. Giọt mưa có thể thả các màu ấy ra!\n\nKhi ánh nắng chui vào giọt mưa, nó bị bẻ cong. Rồi nó dội lại ở mặt sau giọt nước và bị bẻ cong thêm lần nữa lúc đi ra. Màu đỏ cong ít. Màu tím cong nhiều hơn một chút. Thế là các màu xòe ra như chiếc quạt. Hàng triệu giọt mưa cùng làm như vậy, và bạn thấy cầu vồng. Muốn tìm cầu vồng, hãy quay lưng về phía Mặt Trời và nhìn về phía trời mưa nhé.",
        keyTakeaways: ["Trong ánh nắng có nhiều màu.", "Giọt mưa bẻ cong ánh sáng và tách các màu ra.", "Mặt Trời phải ở sau lưng bạn."],
        didYouKnow: "Cầu vồng thật ra là cả một vòng tròn! Mặt đất che mất phần bên dưới.",
        quiz: {
          question: "Thứ gì tách các màu của ánh nắng trên bầu trời?",
          choices: ["Giọt mưa", "Đàn chim", "Màu vẽ"],
          correctIndex: 0,
          explanation: "Giọt mưa bẻ cong ánh sáng, và mỗi màu cong nhiều ít khác nhau.",
        },
        previewQuestion: "Phải đứng thế nào để tìm thấy cầu vồng?",
        tryAtHome: {
          title: "Bắt cầu vồng trên giấy",
          materials: ["Một cốc nhựa trong đựng nước", "Giấy trắng", "Cửa sổ có nắng"],
          steps: [
            "Cùng người lớn đưa cốc nước ra chỗ nắng bên cửa sổ.",
            "Đặt tờ giấy xuống sàn, nơi ánh nắng xuyên qua nước chiếu tới.",
            "Nghiêng cốc từ từ đến khi thấy những vệt màu nhỏ. Đừng bao giờ nhìn thẳng vào Mặt Trời nhé.",
          ],
        },
      },
      explorer: {
        title: "Bẻ cong, dội lại, bẻ cong",
        dek: "Mỗi giọt mưa hắt từng màu ra theo một góc riêng, còn mắt bạn nhận từ mỗi giọt một màu.",
        body: "Ánh nắng trắng là hỗn hợp của nhiều sóng. Trong các màu ta thấy, sóng đỏ dài nhất còn sóng tím ngắn nhất. Trong chân không, chúng đi nhanh như nhau. Vào nước, chúng chậm lại, và màu tím chậm hơn màu đỏ một chút. Vì thế ánh sáng bị bẻ cong, gọi là khúc xạ, và màu tím bị bẻ cong nhiều nhất.\n\nTia sáng khúc xạ khi đi vào giọt mưa. Một phần phản xạ ở mặt sau, rồi lại khúc xạ khi đi ra. Màu đỏ quay lại ở góc khoảng 42 độ so với hướng tia nắng, còn màu tím khoảng 40 độ. Do đó những giọt ở cao gửi màu đỏ tới mắt bạn, còn những giọt thấp hơn một chút gửi màu tím. Mọi giọt nằm đúng góc hợp thành một vòng tròn quanh bóng đầu của bạn. Mặt đất thường che bớt nên ta chỉ thấy hình vòng cung.\n\nĐôi khi ánh sáng phản xạ hai lần trong giọt nước. Khi ấy có thêm một cầu vồng thứ hai nhạt hơn ở bên ngoài, với thứ tự màu đảo ngược.",
        keyTakeaways: ["Trong nước, ánh sáng tím bị bẻ cong nhiều hơn ánh sáng đỏ.", "Màu đỏ hiện ở khoảng 42 độ, màu tím ở khoảng 40 độ.", "Phản xạ hai lần trong giọt nước tạo cầu vồng thứ hai có màu đảo ngược."],
        didYouKnow: "Mặt Trăng cũng tạo được cầu vồng. Cầu vồng trăng mờ đến mức mắt ta thường chỉ thấy màu trắng.",
        quiz: {
          question: "Khi có cầu vồng đôi, cầu vồng bên ngoài có gì đặc biệt?",
          choices: ["Nó chỉ có đúng một màu", "Nó luôn sáng hơn cái kia", "Thứ tự màu bị đảo ngược"],
          correctIndex: 2,
          explanation: "Ánh sáng phản xạ hai lần trong giọt nước đi ra với thứ tự màu đảo ngược và mờ hơn.",
        },
        previewQuestion: "Vì sao màu đỏ luôn nằm ở mép ngoài cầu vồng chính?",
        tryAtHome: {
          title: "Làm cầu vồng ngoài sân",
          materials: ["Vòi tưới cây hoặc bình xịt nước", "Nắng sáng sớm hoặc chiều muộn", "Một người lớn"],
          steps: [
            "Đứng quay lưng về phía Mặt Trời và tìm bóng đầu của mình. Đó là tâm cầu vồng của bạn.",
            "Nhờ người lớn phun sương mịn ở phía trước mặt bạn, chỗ gần cái bóng.",
            "Duỗi thẳng tay, xòe rộng bàn tay và đo ra khoảng hai gang tay tính từ bóng đầu. Góc đó gần bằng 42 độ.",
            "Bước sang trái rồi sang phải. Cầu vồng có đi theo bạn không?",
          ],
        },
      },
      adult: {
        title: "Vì sao cầu vồng nằm đúng ở chỗ đó",
        dek: "Cầu vồng là tập hợp những hướng nhìn, không phải một vật thể, và hình học quyết định ta thấy nó ở đâu.",
        body: "Cầu vồng cần hai điều kiện: nắng ở sau lưng và những giọt nước ở phía trước. Ánh sáng khúc xạ khi vào giọt nước, phản xạ một phần ở mặt sau, rồi lại khúc xạ khi đi ra. Nước làm ánh sáng tím chậm hơn ánh sáng đỏ đôi chút. Chiết suất của nước khoảng 1,34 với màu tím và 1,33 với màu đỏ, và chênh lệch nhỏ ấy đủ để tách các màu.\n\nGiọt nước không chỉ hắt ánh sáng về một hướng. Các tia chạm vào những điểm khác nhau sẽ đi ra ở nhiều góc, từ 0 tới khoảng 42 độ. Nhưng gần góc lớn nhất, rất nhiều tia dồn lại sát nhau khiến ánh sáng ở đó rực lên. Góc lớn nhất này khác nhau theo màu: hơn 42 độ một chút với màu đỏ, từ 40 đến 41 độ với màu tím. Vì vậy mỗi màu có một vòng sáng riêng.\n\nĐiều này giải thích nhiều quan sát thường ngày. Bầu trời phía trong cầu vồng sáng hơn phía ngoài, vì các giọt nước ở đó vẫn hắt lại một ít ánh sáng đủ màu. Khi Mặt Trời lên cao quá khoảng 42 độ, cầu vồng nằm dưới đường chân trời, nên đứng trên đất bằng vào giữa trưa mùa hè bạn hiếm khi thấy nó. Mặt Trời càng thấp thì vòng cung càng cao.\n\nNó cũng cho biết vì sao không ai tới được chân cầu vồng. Tâm của vòng tròn là điểm đối diện với Mặt Trời, tính từ chính mắt bạn. Người đứng cạnh bạn nhận ánh sáng từ những giọt nước khác, nên nói cho đúng thì họ đang thấy một cầu vồng khác.",
        keyTakeaways: ["Các tia sáng dồn lại gần góc lớn nhất khoảng 42 độ, làm cầu vồng sáng lên.", "Bầu trời phía trong cầu vồng chính sáng hơn phía ngoài.", "Mặt Trời lên cao thì cầu vồng nằm dưới đường chân trời."],
        didYouKnow: "Cầu vồng do bụi nước biển tạo ra nhỏ hơn cầu vồng trời mưa một chút, vì nước mặn bẻ cong ánh sáng nhiều hơn nước ngọt.",
        quiz: {
          question: "Vì sao đứng trên đất bằng, ta hiếm khi thấy cầu vồng lúc Mặt Trời lên rất cao?",
          choices: ["Mặt Trời quá chói so với mắt ta", "Cầu vồng nằm dưới đường chân trời", "Mưa mùa hè ấm nên không có màu"],
          correctIndex: 1,
          explanation: "Cầu vồng cách điểm đối diện Mặt Trời khoảng 42 độ. Khi Mặt Trời cao hơn mức đó, cả vòng tròn nằm dưới đường chân trời.",
        },
        previewQuestion: "Vì sao bầu trời phía trong cầu vồng sáng hơn phía ngoài?",
      },
      deep_dive: {
        title: "Tia cầu vồng, dải tối và giới hạn của quang học tia",
        dek: "Descartes và Newton giải thích cầu vồng chính bằng các tia sáng. Những vân mờ phía trong cho thấy ánh sáng là sóng.",
        body: "Hãy coi giọt mưa là một hình cầu. Một tia sáng đi vào với góc tới α và khúc xạ thành góc β sẽ bị lệch tổng cộng 180° + 2α − 4β sau một lần phản xạ bên trong. Khi α tăng dần từ 0, góc lệch này lúc đầu giảm rồi tăng trở lại. Tại điểm đổi chiều, cả một dải rộng các tia tới đi ra gần như cùng một hướng. Chùm sáng tập trung ấy, gọi là tia cầu vồng, nằm cách điểm đối nhật khoảng 42° với ánh sáng đỏ. Vì chiết suất phụ thuộc bước sóng nên điểm đổi chiều cũng xê dịch, và màu tím rơi vào khoảng 40° đến 41°. Sự tán sắc tạo ra màu. Cực tiểu của góc lệch tạo ra vòng cung.\n\nHai lần phản xạ bên trong tạo ra một điểm đổi chiều thứ hai, tức cầu vồng phụ, ở góc lớn hơn và có thứ tự màu đảo ngược. Ở khoảng giữa hai cầu vồng, cả hai đường đi đều không gửi được ánh sáng tới người quan sát. Dải trời tối hơn ấy là dải Alexander, đặt theo tên Alexander xứ Aphrodisias, người đã mô tả nó. Cũng có những cầu vồng bậc cao hơn. Bậc ba và bậc bốn nằm cùng phía với Mặt Trời, và mãi đến năm 2011 mới có những bức ảnh thuyết phục đầu tiên.\n\nLịch sử lời giải là một cuộc chạy tiếp sức dài. Khoảng năm 1300, Kamal al-Din al-Farisi ở Ba Tư và Theodoric xứ Freiberg ở châu Âu đều nghiên cứu đường đi của ánh sáng qua giọt nước, trong đó al-Farisi dùng một quả cầu thủy tinh chứa đầy nước. Descartes làm thí nghiệm tương tự, công bố năm 1637, và tính ra các góc. Newton bổ sung phần màu sắc khi chứng minh ánh sáng trắng là hỗn hợp và ánh sáng đỏ bị khúc xạ ít hơn ánh sáng lam.\n\nQuang học tia vẫn bỏ sót một điều. Ngay dưới cầu vồng chính, đôi khi ta thấy thêm những dải màu nhạt, gọi là cầu vồng giao thoa. Hai tia rời giọt nước theo cùng một hướng có thể đã đi những quãng đường hơi khác nhau, nên chúng tăng cường hoặc triệt tiêu lẫn nhau. Đầu thế kỷ 19, Thomas Young nhận ra đó là hiện tượng giao thoa, và George Airy hoàn thiện thêm lý thuyết. Ở đây kích thước giọt nước rất quan trọng. Trong sương mù, giọt nước nhỏ đến mức nhiễu xạ làm nhòe các màu, tạo thành cầu vồng sương mù rộng và gần như trắng. Các phép tính hiện đại xuất phát từ lý thuyết tán xạ trên hình cầu của Mie năm 1908.",
        keyTakeaways: ["Cầu vồng xuất hiện ở nơi góc lệch toàn phần của tia sáng đạt cực tiểu.", "Dải Alexander tối vì cả một lần lẫn hai lần phản xạ đều không gửi ánh sáng tới đó.", "Phải dùng lý thuyết sóng ánh sáng mới giải thích được cầu vồng giao thoa."],
        didYouKnow: "Trên Titan, vệ tinh của Sao Thổ, mưa là methane lỏng. Cầu vồng ở đó sẽ lớn hơn của ta, với bán kính khoảng 49 độ.",
        quiz: {
          question: "Cầu vồng giao thoa cho thấy điều gì?",
          choices: ["Ánh sáng có thể giao thoa", "Mọi giọt mưa đều có hình dẹt", "Trên trời có hai Mặt Trời"],
          correctIndex: 0,
          explanation: "Các sóng ánh sáng đi những đường dài ngắn hơi khác nhau nên tăng cường hoặc triệt tiêu nhau. Chỉ dùng tia sáng thì không giải thích được điều này.",
        },
        previewQuestion: "Nếu khúc xạ làm các màu xòe ra, vì sao ánh sáng lại dồn về gần 42 độ?",
        openQuestions: ["Những giọt mưa lớn và dẹt ảnh hưởng thế nào tới chi tiết của cầu vồng thật?", "Nguyên nhân chính xác nào tạo ra cầu vồng sinh đôi hiếm gặp, tách nhánh từ cùng một chân?", "Có thể phát hiện cầu vồng trên một thế giới khác như Titan không?"],
      },
    },
  },
});
