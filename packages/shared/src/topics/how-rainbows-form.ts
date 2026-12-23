import { defineTopic, svg } from "../define.ts";

export const howRainbowsForm = defineTopic({
  slug: "how-rainbows-form",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<ellipse cx="252" cy="36" rx="26" ry="14" fill="#3D5A80" opacity="0.8"/>
     <ellipse cx="278" cy="30" rx="24" ry="17" fill="#3D5A80" opacity="0.8"/>
     <ellipse cx="300" cy="40" rx="20" ry="12" fill="#3D5A80" opacity="0.8"/>
     <path d="M236 56 L230 72 M252 54 L246 70 M268 56 L262 72 M284 54 L278 70 M300 52 L294 68 M244 80 L238 96 M260 78 L254 94 M276 80 L270 96 M292 78 L286 94" stroke="#3D5A80" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
     <path d="M92 200 A68 68 0 0 1 228 200 Z" fill="#F4F1EA" opacity="0.7"/>
     <path d="M35 200 A125 125 0 0 1 285 200" stroke="#3D5A80" stroke-width="18" fill="none" opacity="0.12"/>
     <path d="M24 200 A136 136 0 0 1 296 200" stroke="#E56B6F" stroke-width="4.5" fill="none" opacity="0.45"/>
     <path d="M20 200 A140 140 0 0 1 300 200" stroke="#F4A261" stroke-width="4.5" fill="none" opacity="0.45"/>
     <path d="M16 200 A144 144 0 0 1 304 200" stroke="#F6C453" stroke-width="4.5" fill="none" opacity="0.45"/>
     <path d="M12 200 A148 148 0 0 1 308 200" stroke="#2A9D8F" stroke-width="4.5" fill="none" opacity="0.45"/>
     <path d="M8 200 A152 152 0 0 1 312 200" stroke="#3D5A80" stroke-width="4.5" fill="none" opacity="0.45"/>
     <path d="M4 200 A156 156 0 0 1 316 200" stroke="#6D597A" stroke-width="4.5" fill="none" opacity="0.45"/>
     <path d="M48 200 A112 112 0 0 1 272 200" stroke="#E56B6F" stroke-width="8.5" fill="none"/>
     <path d="M56 200 A104 104 0 0 1 264 200" stroke="#F4A261" stroke-width="8.5" fill="none"/>
     <path d="M64 200 A96 96 0 0 1 256 200" stroke="#F6C453" stroke-width="8.5" fill="none"/>
     <path d="M72 200 A88 88 0 0 1 248 200" stroke="#2A9D8F" stroke-width="8.5" fill="none"/>
     <path d="M80 200 A80 80 0 0 1 240 200" stroke="#3D5A80" stroke-width="8.5" fill="none"/>
     <path d="M88 200 A72 72 0 0 1 232 200" stroke="#6D597A" stroke-width="8.5" fill="none"/>
     <path d="M0 178 Q80 166 160 172 Q240 178 320 166 L320 200 L0 200 Z" fill="#81B29A"/>
     <path d="M150 200 L152 182 Q160 175 168 182 L170 200 Z" fill="#E76F51"/>
     <circle cx="160" cy="168" r="8" fill="#2B2D42"/>
     <circle cx="48" cy="46" r="24" fill="#8FCBEF" stroke="#3D5A80" stroke-width="2"/>
     <line x1="2" y1="25" x2="36" y2="25" stroke="#F6C453" stroke-width="3" stroke-linecap="round"/>
     <path d="M36 25 L70 37 L53 70" stroke="#F4F1EA" stroke-width="2" stroke-linejoin="round" fill="none"/>
     <line x1="53" y1="70" x2="40" y2="90" stroke="#E56B6F" stroke-width="2.5" stroke-linecap="round"/>
     <line x1="53" y1="70" x2="32" y2="80" stroke="#6D597A" stroke-width="2.5" stroke-linecap="round"/>`,
    "#DCEEF7",
  ),
  relatedSlugs: ["why-the-sky-is-blue", "how-eyes-see-color", "how-lightning-forms"],
  vocabulary: [
    {
      id: "refraction",
      term: { en: "refraction", vi: "khúc xạ" },
      explanation: {
        en: "The bending of light as it passes from one material into another, such as from air into water.",
        vi: "Hiện tượng ánh sáng bị bẻ cong khi đi từ môi trường này sang môi trường khác, chẳng hạn từ không khí vào nước.",
      },
    },
    {
      id: "dispersion",
      term: { en: "dispersion", vi: "tán sắc" },
      explanation: {
        en: "The spreading of white light into its colours, because each colour bends by a slightly different amount.",
        vi: "Hiện tượng ánh sáng trắng tách ra thành nhiều màu, vì mỗi màu bị bẻ cong một lượng hơi khác nhau.",
      },
    },
    {
      id: "internal-reflection",
      term: { en: "internal reflection", vi: "phản xạ bên trong" },
      explanation: {
        en: "Light bouncing off the inside of a raindrop's back surface before it comes out again.",
        vi: "Ánh sáng dội lại từ mặt trong phía sau của giọt mưa trước khi đi ra ngoài.",
      },
    },
    {
      id: "antisolar-point",
      term: { en: "antisolar point", vi: "điểm đối nhật" },
      explanation: {
        en: "The point directly opposite the Sun, where the shadow of your head points. A rainbow is a circle centred on it.",
        vi: "Điểm nằm đối diện hẳn với Mặt Trời, chính là chỗ bóng đầu bạn chỉ tới. Cầu vồng là một vòng tròn có tâm ở điểm này.",
      },
    },
    {
      id: "alexanders-dark-band",
      term: { en: "Alexander's dark band", vi: "dải tối Alexander" },
      explanation: {
        en: "The darker strip of sky between a main rainbow and a second, fainter one. Raindrops send almost no light to you from those directions.",
        vi: "Dải trời tối hơn nằm giữa cầu vồng chính và cầu vồng thứ hai mờ hơn. Các giọt mưa gần như không gửi ánh sáng nào về mắt ta từ những hướng ấy.",
      },
    },
    {
      id: "supernumerary-bows",
      term: { en: "supernumerary bows", vi: "dải màu phụ" },
      explanation: {
        en: "Faint pink and green bands just inside a bright rainbow. They come from light waves interfering, so simple ray drawings cannot explain them.",
        vi: "Những dải hồng và xanh lục nhạt nằm sát mép trong của một cầu vồng sáng. Chúng sinh ra do sóng ánh sáng giao thoa, nên hình vẽ tia sáng đơn giản không giải thích được.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A rainbow has exactly seven colours.",
      reality:
        "A rainbow is a smooth blend of colours that fade into one another with no sharp borders. Isaac Newton chose to name seven, partly to match the seven notes of a musical scale. Other languages and cultures divide the same band into more or fewer colours.",
    },
    vi: {
      myth: "Cầu vồng có đúng bảy màu.",
      reality:
        "Cầu vồng là một dải màu chuyển dần liên tục, không có ranh giới rõ ràng giữa các màu. Chính Isaac Newton đã chọn gọi tên bảy màu, một phần để ứng với bảy nốt nhạc. Câu \"đỏ, cam, vàng, lục, lam, chàm, tím\" mà học trò Việt Nam thuộc lòng là một cách chia, còn những ngôn ngữ khác có thể chia dải màu ấy thành nhiều hoặc ít màu hơn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where is the Sun when you see a rainbow?",
      choices: [
        "In front of you, behind the rain",
        "Straight above your head",
        "Behind you, shining over your shoulders",
      ],
      correctIndex: 2,
      explanation:
        "A rainbow always appears on the opposite side of the sky from the Sun. Sunlight passes you, enters the raindrops ahead, and is sent back toward your eyes.",
    },
    vi: {
      question: "Đoán trước: lúc cầu vồng hiện ra, Mặt Trời nằm ở đâu so với người ngắm?",
      choices: [
        "Trước mặt người ngắm, phía sau màn mưa",
        "Ngay trên đỉnh đầu",
        "Sau lưng người ngắm, chiếu qua vai",
      ],
      correctIndex: 2,
      explanation:
        "Cầu vồng luôn hiện ra ở phía bầu trời đối diện với Mặt Trời. Ánh nắng đi qua người ngắm, chiếu vào những giọt mưa phía trước rồi bị hắt ngược về mắt.",
    },
  },
  coReadPrompts: {
    en: [
      "When did you last see a rainbow, and where was the Sun?",
      "If we both look at the same rainbow, are we really seeing the same one?",
      "Why do you think nobody ever reaches the end of a rainbow?",
    ],
    vi: [
      "Lần gần nhất con thấy cầu vồng là khi nào, và lúc đó Mặt Trời ở đâu?",
      "Nếu cả nhà cùng ngắm một cầu vồng, mỗi người có thật sự thấy cùng một cái không?",
      "Theo con, vì sao chẳng ai đi được tới chân cầu vồng?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do rainbows form?",
        dek: "A rainbow appears when sunshine goes into raindrops, bends, bounces, and comes back out split into colours.",
        body: "Have you ever seen a rainbow after a shower of rain? To see one, you need two things at the same time: sunshine and raindrops. The Sun must be behind you and low in the sky, and the rain must be in front of you. That is why rainbows often show up in the early morning or late afternoon.\n\nSunlight looks white, but it is really a mix of many colours. When a ray of sunlight goes into a round raindrop, it bends. It bounces off the back of the drop, then bends again as it comes out. Each colour bends a little differently, so the colours fan out. Red ends up on the outside of the bow and violet on the inside. Millions of drops do this at once, and together they paint the whole arc.\n\nSometimes you can spot a second, paler rainbow above the first. Its colours are upside down! Here is a secret: nobody else sees exactly your rainbow. A friend standing next to you sees light from different raindrops. And from a plane, a rainbow can be a whole circle.",
        keyTakeaways: [
          "To see a rainbow, the Sun must be behind you and the rain in front of you.",
          "Raindrops bend and bounce sunlight, and each colour bends a different amount.",
          "Every person sees their very own rainbow, made by different raindrops.",
        ],
        didYouKnow:
          "A rainbow is really a circle. From the ground, the land hides the bottom part, but pilots sometimes see a complete ring.",
        quiz: {
          question: "Which colour is on the outside of a main rainbow?",
          choices: ["Red", "Violet", "Green"],
          correctIndex: 0,
          explanation:
            "In the main rainbow, red is always on the outside edge and violet is on the inside edge.",
        },
        previewQuestion: "Guess: can two friends standing side by side see the same rainbow?",
        tryAtHome: {
          title: "Catch a rainbow in a glass of water",
          materials: ["A clear glass filled with water", "A sheet of white paper", "A sunny window"],
          steps: [
            "Stand the glass of water on a sunny windowsill or table edge. Ask a grown-up to help you pick a safe, steady spot.",
            "Lay the white paper where the sunlight lands after it passes through the glass.",
            "Slowly move the glass or the paper until a little rainbow appears. The water is bending the sunlight and splitting it into colours, just like a raindrop. Never look straight at the Sun.",
          ],
        },
      },
      explorer: {
        title: "Bend, bounce, bend: the raindrop recipe for a rainbow",
        dek: "Each raindrop bends and reflects sunlight, and the colours leave it at slightly different angles, close to 42 degrees.",
        body: "A rainbow is not an object hanging in the sky. It is a pattern of light made by millions of falling raindrops, and it appears in only one direction. When sunlight hits a round drop, it refracts, which means it bends as it slows down entering the water. It travels to the back of the drop, where part of it reflects off the inside surface. Then it refracts again as it leaves. White sunlight is a mix of colours, and each colour bends by a slightly different amount. This splitting is called dispersion. Red is bent a little less than violet, so the colours fan apart.\n\nLight leaves a drop in many directions, but it piles up most strongly at about 42 degrees from the point directly opposite the Sun. That point, called the antisolar point, is where the shadow of your head falls. Every drop sitting 42 degrees from it sends you bright colour, and together those drops form a circle. Red appears at about 42 degrees and violet at about 40, so red is on the outside. If the Sun is higher than 42 degrees, the whole circle sinks below the horizon, which is why rainbows are rare around midday in summer.\n\nSome light bounces twice inside the drops. That makes a fainter second bow at about 51 degrees, with its colours reversed. The sky between the two bows looks darker, a strip called Alexander's dark band, because no drop sends light to you from there. Since a rainbow is a direction, not a place, every viewer sees their own rainbow from their own set of drops. From a plane, with no ground in the way, you may even see a full circle.\n\nThis is a different trick from the blue sky, which comes from tiny air molecules scattering sunlight.",
        keyTakeaways: [
          "Sunlight refracts into a drop, reflects off its back, and refracts again on the way out.",
          "Bright colour gathers about 42 degrees from the antisolar point, where the shadow of your head points.",
          "A second bow at about 51 degrees has reversed colours, with Alexander's dark band between the two.",
        ],
        didYouKnow:
          "Each of your eyes sees a slightly different rainbow, because each eye catches light from a different set of raindrops.",
        quiz: {
          question: "Why are rainbows rare around midday in summer?",
          choices: [
            "Raindrops dry up at noon",
            "The Sun is so high that the bow sits below the horizon",
            "Sunlight has fewer colours at midday",
          ],
          correctIndex: 1,
          explanation:
            "The bow is centred on the antisolar point, which lies as far below the horizon as the Sun is above it. When the Sun is higher than about 42 degrees, the whole bow is hidden.",
        },
        previewQuestion: "Why does a rainbow always appear opposite the Sun?",
        tryAtHome: {
          title: "Make a garden-hose rainbow and find its centre",
          materials: [
            "A garden hose with a mist nozzle, or a spray bottle",
            "A sunny early morning or late afternoon",
            "A friend",
          ],
          steps: [
            "Go outside when the Sun is fairly low. Stand with the Sun at your back and look at your shadow. The shadow of your head marks the antisolar point.",
            "Spray a fine mist into the air in front of you and move the spray around until a rainbow appears. Notice how it curves around the shadow of your head.",
            "Check the order of the colours. Is red on the outside? Look just beyond the bow for a fainter second bow with its colours reversed.",
            "Keep spraying and take a few steps sideways. The rainbow moves with you, because it is a direction, not a place.",
            "Ask your friend to stand beside you and point to where they see the bow. They are seeing light from different drops.",
          ],
        },
      },
      adult: {
        title: "Why every rainbow sits 42 degrees from your shadow",
        dek: "A rainbow is a cone of light with your eye at its tip. That geometry tells you when to look, where to look, and why no two people share one.",
        body: "A rainbow forms when sunlight meets falling drops that are close to spherical. At each drop, light refracts as it enters, reflects once from the inside of the far surface, and refracts again as it leaves. Water bends violet light slightly more than red, so the colours separate. Rays leave a drop over a wide range of angles, but many of them bunch up near one particular angle. Measured from the antisolar point, the spot directly opposite the Sun and marked by the shadow of your head, that angle is about 42 degrees. Every drop lying on that 42-degree cone sends you concentrated light, so you see a circle. Red sits on the outside at about 42 degrees and violet on the inside at about 40, which makes the bow roughly 2 degrees wide.\n\nThe geometry explains when and where to look. The antisolar point lies as far below the horizon as the Sun is above it, so once the Sun climbs higher than about 42 degrees, the primary bow is entirely below the horizon for anyone on flat ground. Rainbows therefore belong to mornings and late afternoons, with the Sun behind you and rain ahead. Across Vietnam, the noon Sun is higher than 42 degrees on every day of the year, so a familiar setting is a late-afternoon shower in the rainy season, with the Sun low in the west and the bow standing in the east. Distance does not matter. Drops a few metres away in a garden sprinkler and drops kilometres away in a storm can add to the same bow.\n\nLook closely at a bright display. The sky inside the primary bow is noticeably brighter than the sky just outside it, because drops send light to every angle inside 42 degrees but none just beyond. Light that reflects twice inside the drops forms a secondary bow at about 51 degrees, wider and fainter, with red on the inside. Between the two lies a darker strip, Alexander's dark band, named after Alexander of Aphrodisias, who described it around the year 200. Rainbow light is also strongly polarised, so tilting your head while wearing polarised sunglasses can make parts of the arc fade.\n\nBecause a rainbow is a set of directions rather than a thing, it is personal. The person beside you sees light from a different set of drops, and even your two eyes see slightly different bows. Walk toward it and it moves with you, which is why no one reaches its end. The ground normally cuts the circle off, but from an aircraft, a mountaintop, or a cliff above a waterfall, with drops below you, you can sometimes see the whole ring. The seven named colours are a convention. The spectrum changes smoothly, and it is the three types of cone cells in your eyes, working with your brain, that carve it into the bands we name.",
        keyTakeaways: [
          "A rainbow is a 42-degree cone of concentrated light centred on the antisolar point, so the Sun must be behind you and fairly low.",
          "Twice-reflected light makes a fainter secondary bow near 51 degrees, with reversed colours and Alexander's dark band in between.",
          "Each viewer sees light from different drops, so every rainbow is personal, and from above it can be a full circle.",
        ],
        didYouKnow:
          "Bright moonlight can make a moonbow. It usually looks white to the eye, because colour vision fades in dim light, but a long-exposure photo reveals its colours.",
        quiz: {
          question: "The Sun is 55 degrees above the horizon. Can someone on flat ground see a primary rainbow?",
          choices: [
            "Yes, a full half-circle",
            "Yes, but only a thin arc near the Sun",
            "No, the whole bow lies below the horizon",
          ],
          correctIndex: 2,
          explanation:
            "The antisolar point is 55 degrees below the horizon, so a 42-degree circle around it never rises above the ground. From a plane or a tall tower, though, it might still be visible.",
        },
        previewQuestion: "Why is it so hard to see a rainbow at noon in summer?",
      },
      deep_dive: {
        title: "From Descartes' glass globe to Airy's waves: the long physics of the rainbow",
        dek: "Ray optics explains the bow's angle and its colours. The finer details, from supernumerary bands to white fogbows, needed the wave theory of light.",
        body: "People asked why rainbows form long before anyone could answer. Aristotle treated the rainbow as a kind of reflection of sunlight from the cloud. Around the year 200, Alexander of Aphrodisias described the darker sky between the two bows that now carries his name. The decisive step came around 1300, when Theodoric of Freiberg in Germany and Kamal al-Din al-Farisi in Persia, working independently, used water-filled glass spheres as giant model raindrops. Both concluded that each bow is made inside individual drops: two refractions and one internal reflection for the primary, and two refractions and two reflections for the secondary.\n\nRené Descartes made the geometry quantitative. In Les Météores, published in 1637, he traced many parallel rays through a sphere of water, calculating each path with the law of refraction. Rays leave the drop over a range of angles, but near one angle the exit direction barely changes as the entry point shifts, so rays pile up there. For water, this angle of minimum deviation sends light back about 42 degrees from the antisolar direction, and with two reflections, about 51 degrees. That concentration of rays, a caustic in modern language, is the bow. Descartes could not fully explain the colours. Isaac Newton supplied that piece. His prism experiments from the 1660s showed that white light is a mixture and that each colour has its own refractive index. Applying this to Descartes' construction, Newton explained why red lies outside violet in the primary bow but inside it in the secondary, and calculated the widths of both bows. He published the full account in Opticks in 1704.\n\nTwo details show what ray optics leaves out. First, the reflection inside a drop is not total internal reflection. Most light escapes through the back of the drop, and only around 5 percent of the light reaching that surface is reflected. Because the angle inside the drop is close to Brewster's angle, that reflected light is strongly polarised. Second, bright bows often show faint pink and green bands just inside the violet edge. These supernumerary bows cannot come from rays alone. In the early 1800s, Thomas Young explained them by interference. For each exit angle on the bright side of the bow, two different rays leave the drop in the same direction after travelling paths of slightly different length. Where their waves arrive in step they reinforce, and where they are out of step they cancel, producing a series of fringes. The path difference depends on drop size, so the spacing of the bands does too, and the bands show clearly only when drops are small and similar in size. A shower of mixed sizes smears them out.\n\nIn 1838, George Biddell Airy turned this into a proper wave theory of the rainbow. Ray optics predicts infinite brightness at the bow's edge and total darkness just outside it. Airy showed that the light there follows a smooth curve, now called the Airy function. The main bright band sits slightly inside the geometric 42-degree angle, the light fades gradually into the dark band instead of stopping, and the supernumeraries are the curve's weaker ripples. Airy's approximation works best for large drops near the bow. The exact solution for light scattered by a sphere, worked out by Ludvig Lorenz and Gustav Mie between 1890 and 1908, now lets computers model the full pattern for any drop size. Real raindrops complicate things further: large ones flatten as they fall, looking more like a hamburger bun than a teardrop. A 2012 simulation study suggested that rare twinned rainbows, where one bow seems to split in two, come from mixtures of flattened drops of different sizes.\n\nFogbows show what happens when drops get very small. Fog and cloud droplets are typically a few hundredths of a millimetre across or smaller, and diffraction then spreads each colour over several degrees. The bands overlap until the bow is almost white, sometimes with a faint reddish outer edge and a bluish inner edge. Fogbows are broader than rainbows and usually sit at a slightly smaller radius, as Airy's theory predicts. You need the Sun behind you and fog or low cloud ahead, so they are often seen from ships, coasts and mountaintops. Pilots sometimes see a glory, a small set of coloured rings around the plane's shadow on a cloud, but that is a different effect, produced by tiny droplets scattering light straight back.\n\nLight can also leave a drop after three or four internal reflections. Those higher-order bows lie on the Sun's side of the sky, lost in glare, and the first convincing photographs of third- and fourth-order bows in nature were published in 2011. Even naming the colours raises questions. Vietnamese, for example, uses one everyday word, xanh, for both the green of leaves and the blue of the sky, while school textbooks still separate lục and lam among the rainbow's seven colours.",
        keyTakeaways: [
          "Theodoric of Freiberg and al-Farisi placed the bow inside single drops, Descartes found the 42- and 51-degree angles, and Newton explained the colours.",
          "Supernumerary bands come from interference between rays with different path lengths, explained by Young and then by Airy's wave theory.",
          "Drop size shapes the bow, and tiny fog droplets blur the colours into a broad, nearly white fogbow.",
        ],
        didYouKnow:
          "Laboratories use rainbow refractometry, shining a laser through a single droplet and reading its size and temperature from the bow it makes, to study sprays and fuel droplets.",
        quiz: {
          question: "What did Thomas Young's interference idea explain that ray optics could not?",
          choices: [
            "Why the bow sits near 42 degrees",
            "The faint supernumerary bands just inside the primary bow",
            "Why red lies outside violet in the primary bow",
          ],
          correctIndex: 1,
          explanation:
            "Ray tracing explains the angle and the order of colours. The supernumerary bands need light to behave as waves, with rays of different path lengths interfering.",
        },
        previewQuestion: "If rays alone explain the 42-degree angle, why did the rainbow need the wave theory of light?",
        openQuestions: [
          "How do mixtures of flattened, wobbling raindrops of different sizes produce split, twinned and distorted bows, and can models predict them reliably?",
          "Can photographs of natural rainbows be turned into accurate measurements of raindrop sizes in real showers?",
          "How much do a language's colour words shape how many bands people see in a rainbow?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Cầu vồng từ đâu mà có?",
        dek: "Cầu vồng hiện ra khi ánh nắng chui vào những giọt mưa, bị bẻ cong, dội lại rồi đi ra, tách thành nhiều màu.",
        body: "Con đã bao giờ thấy cầu vồng sau một cơn mưa rào chưa? Muốn thấy cầu vồng, cần có hai thứ cùng lúc: nắng và mưa. Mặt Trời phải ở sau lưng con và nằm thấp trên bầu trời, còn màn mưa thì ở trước mặt. Vì thế cầu vồng hay hiện ra vào sáng sớm hoặc chiều muộn, nhất là sau những cơn mưa rào mùa hè.\n\nÁnh nắng trông trắng, nhưng thật ra là hỗn hợp của rất nhiều màu. Khi một tia nắng chui vào giọt mưa tròn, nó bị bẻ cong. Nó dội vào mặt sau của giọt nước, rồi lại bị bẻ cong lần nữa khi đi ra. Mỗi màu bị bẻ cong một chút khác nhau, nên các màu xòe ra như chiếc quạt. Màu đỏ nằm ở mép ngoài, màu tím nằm ở mép trong. Hàng triệu giọt mưa cùng làm như thế, và chúng cùng nhau vẽ nên cả vòng cung rực rỡ.\n\nThỉnh thoảng con còn thấy một cầu vồng thứ hai, nhạt hơn, nằm phía trên. Các màu của nó xếp ngược lại! Còn đây là một bí mật nhé: không ai nhìn thấy đúng chiếc cầu vồng của con. Bạn đứng ngay cạnh con nhìn thấy ánh sáng từ những giọt mưa khác. Và khi ngồi trên máy bay, có lúc người ta thấy cầu vồng là một vòng tròn trọn vẹn.",
        keyTakeaways: [
          "Muốn thấy cầu vồng, Mặt Trời phải ở sau lưng và màn mưa ở trước mặt.",
          "Giọt mưa bẻ cong và dội lại ánh nắng, mỗi màu bị bẻ cong một kiểu.",
          "Mỗi người nhìn thấy một chiếc cầu vồng của riêng mình, do những giọt mưa khác nhau tạo nên.",
        ],
        didYouKnow:
          "Cầu vồng thật ra là một vòng tròn. Đứng dưới đất, mặt đất che mất phần dưới, nhưng phi công đôi khi được ngắm trọn cả vòng.",
        quiz: {
          question: "Ở cầu vồng chính, màu nào nằm ở mép ngoài cùng?",
          choices: ["Màu đỏ", "Màu tím", "Màu xanh lục"],
          correctIndex: 0,
          explanation:
            "Ở cầu vồng chính, màu đỏ luôn nằm ở mép ngoài, còn màu tím nằm ở mép trong.",
        },
        previewQuestion: "Đoán xem: hai bạn đứng cạnh nhau có nhìn thấy cùng một chiếc cầu vồng không?",
        tryAtHome: {
          title: "Bắt cầu vồng bằng cốc nước",
          materials: ["Một cốc thủy tinh trong đựng đầy nước", "Một tờ giấy trắng", "Một ô cửa sổ có nắng chiếu vào"],
          steps: [
            "Đặt cốc nước lên bậu cửa sổ hoặc mép bàn có nắng. Nhờ người lớn chọn giúp một chỗ đặt cốc chắc chắn, an toàn.",
            "Trải tờ giấy trắng đúng chỗ ánh nắng rọi xuống sau khi đi qua cốc nước.",
            "Xê dịch cốc hoặc tờ giấy thật chậm cho đến khi thấy một cầu vồng nhỏ xíu. Nước đang bẻ cong ánh nắng và tách nó ra thành nhiều màu, giống hệt một giọt mưa. Nhớ là không bao giờ nhìn thẳng vào Mặt Trời nhé.",
          ],
        },
      },
      explorer: {
        title: "Bẻ cong, dội lại, bẻ cong: công thức cầu vồng trong từng giọt mưa",
        dek: "Mỗi giọt mưa bẻ cong và phản xạ ánh nắng, và các màu rời giọt nước ở những góc hơi khác nhau, quanh 42 độ.",
        body: "Cầu vồng không phải một vật treo lơ lửng trên trời. Nó là một hình ảnh ánh sáng do hàng triệu giọt mưa đang rơi tạo ra, và chỉ hiện ra theo một hướng nhất định. Khi tia nắng gặp một giọt mưa tròn, nó bị khúc xạ, tức là bị bẻ cong vì đi chậm lại khi vào nước. Tia sáng đi tới mặt sau của giọt, ở đó một phần ánh sáng phản xạ trở lại. Rồi nó khúc xạ thêm lần nữa khi đi ra. Ánh nắng trắng là hỗn hợp nhiều màu, và mỗi màu bị bẻ cong một lượng hơi khác nhau. Sự tách màu này gọi là tán sắc. Ánh sáng đỏ bị bẻ cong ít hơn ánh sáng tím một chút, nên các màu xòe ra.\n\nÁnh sáng rời giọt mưa theo nhiều hướng, nhưng dồn lại mạnh nhất ở góc khoảng 42 độ tính từ điểm nằm đối diện hẳn với Mặt Trời. Điểm ấy gọi là điểm đối nhật, chính là chỗ bóng đầu con in xuống. Mọi giọt mưa nằm cách điểm này 42 độ đều gửi tới mắt con một chút màu rực rỡ, và tất cả hợp lại thành một vòng tròn. Màu đỏ ở khoảng 42 độ, màu tím ở khoảng 40 độ, nên đỏ nằm ngoài. Nếu Mặt Trời lên cao hơn 42 độ, cả vòng tròn chìm xuống dưới đường chân trời. Vì vậy trưa hè rất hiếm khi thấy cầu vồng.\n\nMột phần ánh sáng dội hai lần bên trong giọt mưa. Nó tạo ra cầu vồng thứ hai mờ hơn, ở khoảng 51 độ, với thứ tự màu đảo ngược. Khoảng trời giữa hai cầu vồng trông tối hơn, gọi là dải tối Alexander, vì không giọt mưa nào gửi ánh sáng về mắt con từ đó. Cầu vồng là một hướng nhìn chứ không phải một địa điểm, nên mỗi người ngắm thấy cầu vồng của riêng mình, do một nhóm giọt mưa riêng tạo ra. Trên máy bay, khi không có mặt đất che, con thậm chí có thể thấy trọn một vòng tròn.\n\nĐây là chuyện khác hẳn với màu xanh của bầu trời, vốn do các phân tử không khí tí hon tán xạ ánh nắng mà thành.",
        keyTakeaways: [
          "Ánh nắng khúc xạ khi vào giọt mưa, phản xạ ở mặt sau, rồi khúc xạ lần nữa khi đi ra.",
          "Màu sắc rực rỡ dồn lại ở khoảng 42 độ quanh điểm đối nhật, nơi bóng đầu con chỉ tới.",
          "Cầu vồng thứ hai ở khoảng 51 độ có màu đảo ngược, và giữa hai cầu vồng là dải tối Alexander.",
        ],
        didYouKnow:
          "Hai mắt con nhìn thấy hai cầu vồng hơi khác nhau, vì mỗi mắt nhận ánh sáng từ một nhóm giọt mưa khác.",
        quiz: {
          question: "Vì sao trưa hè rất hiếm khi thấy cầu vồng?",
          choices: [
            "Giọt mưa khô hết vào buổi trưa",
            "Mặt Trời quá cao nên cầu vồng nằm dưới đường chân trời",
            "Ánh nắng buổi trưa có ít màu hơn",
          ],
          correctIndex: 1,
          explanation:
            "Cầu vồng có tâm ở điểm đối nhật, mà điểm này nằm dưới đường chân trời đúng bằng độ cao của Mặt Trời phía trên. Khi Mặt Trời cao hơn khoảng 42 độ, cả cầu vồng bị khuất.",
        },
        previewQuestion: "Vì sao cầu vồng luôn hiện ra ở phía đối diện Mặt Trời?",
        tryAtHome: {
          title: "Tự làm cầu vồng bằng vòi tưới và tìm tâm của nó",
          materials: [
            "Vòi tưới cây có đầu phun sương, hoặc một bình xịt nước",
            "Một buổi sáng sớm hoặc chiều muộn có nắng",
            "Một người bạn",
          ],
          steps: [
            "Ra ngoài lúc Mặt Trời còn khá thấp. Đứng quay lưng về phía Mặt Trời và nhìn bóng của mình. Bóng đầu con đánh dấu điểm đối nhật.",
            "Phun sương lên không trung phía trước mặt, xê dịch tia nước cho đến khi cầu vồng hiện ra. Để ý xem nó uốn cong quanh bóng đầu con ra sao.",
            "Kiểm tra thứ tự màu: màu đỏ có nằm ở mép ngoài không? Nhìn ra phía ngoài xem có cầu vồng thứ hai mờ hơn với màu đảo ngược không.",
            "Vừa phun vừa bước sang ngang vài bước. Cầu vồng đi theo con, vì nó là một hướng nhìn chứ không phải một chỗ cố định.",
            "Nhờ bạn đứng cạnh chỉ xem bạn ấy thấy cầu vồng ở đâu. Bạn ấy đang nhìn ánh sáng từ những giọt nước khác.",
          ],
        },
      },
      adult: {
        title: "Vì sao cầu vồng luôn cách bóng đầu bạn 42 độ",
        dek: "Cầu vồng là một hình nón ánh sáng có đỉnh ở chính mắt bạn. Hiểu hình học ấy, bạn sẽ biết khi nào nên ngắm, nhìn về hướng nào, và vì sao không ai thấy chung một cầu vồng.",
        body: "Cầu vồng hình thành khi ánh nắng gặp những giọt mưa gần như hình cầu. Ở mỗi giọt, ánh sáng khúc xạ khi đi vào, phản xạ một lần ở mặt trong phía sau, rồi khúc xạ lần nữa khi đi ra. Nước bẻ cong ánh sáng tím mạnh hơn ánh sáng đỏ một chút, nên các màu tách ra. Tia sáng rời giọt nước theo đủ mọi góc, nhưng rất nhiều tia dồn lại gần một góc đặc biệt. Đo từ điểm đối nhật, tức điểm nằm đối diện hẳn với Mặt Trời mà bóng đầu bạn chỉ tới, góc ấy vào khoảng 42 độ. Mọi giọt mưa nằm trên mặt nón 42 độ này đều gửi về mắt bạn một luồng sáng đậm đặc, nên bạn thấy một vòng tròn. Màu đỏ ở mép ngoài, khoảng 42 độ, màu tím ở mép trong, khoảng 40 độ, nên dải cầu vồng rộng chừng 2 độ.\n\nHình học ấy cho biết khi nào và ở đâu nên tìm cầu vồng. Điểm đối nhật nằm dưới đường chân trời đúng bằng độ cao của Mặt Trời phía trên, nên khi Mặt Trời lên cao quá khoảng 42 độ, người đứng trên mặt đất bằng phẳng không còn thấy cầu vồng chính. Cầu vồng vì thế thuộc về buổi sáng và buổi chiều, khi nắng chiếu từ sau lưng và mưa ở phía trước. Ở khắp Việt Nam, Mặt Trời giữa trưa ngày nào trong năm cũng cao hơn 42 độ, nên khung cảnh quen thuộc là một cơn mưa rào chiều mùa mưa, Mặt Trời đã xuống thấp ở phía tây và cầu vồng đứng ở phía đông. Ông bà ta có câu \"Mống đông vồng tây, chẳng mưa dây cũng bão giật\". Câu ấy đúng đến đâu còn tùy nơi, tùy mùa, nhưng nó dựa trên một điều có thật: cầu vồng luôn hiện ra ở phía có mưa, đối diện với Mặt Trời. Khoảng cách tới màn mưa không quan trọng. Giọt nước từ vòi tưới cách vài mét hay giọt mưa cách hàng kilômét đều có thể góp vào cùng một cầu vồng.\n\nHãy nhìn kỹ một cầu vồng thật rực rỡ. Bầu trời bên trong cầu vồng chính sáng hơn hẳn phía ngay bên ngoài, vì giọt mưa gửi ánh sáng tới mọi góc nhỏ hơn 42 độ nhưng không gửi tới góc ngay phía ngoài. Ánh sáng phản xạ hai lần trong giọt nước tạo ra cầu vồng thứ hai ở khoảng 51 độ, rộng hơn, mờ hơn, với màu đỏ nằm bên trong. Giữa hai cầu vồng là một dải trời tối hơn, gọi là dải tối Alexander, theo tên Alexander xứ Aphrodisias, người đã mô tả nó vào khoảng năm 200. Ánh sáng cầu vồng còn bị phân cực mạnh, nên khi đeo kính râm phân cực và nghiêng đầu, bạn có thể thấy từng đoạn cầu vồng mờ hẳn đi.\n\nVì cầu vồng là một tập hợp các hướng nhìn chứ không phải một vật, nó mang tính cá nhân. Người đứng cạnh bạn nhận ánh sáng từ một nhóm giọt mưa khác, thậm chí hai mắt bạn cũng thấy hai cầu vồng hơi lệch nhau. Bạn bước tới, cầu vồng lùi theo, nên chẳng ai chạm được tới chân cầu vồng. Bình thường mặt đất cắt mất phần dưới của vòng tròn, nhưng từ máy bay, từ đỉnh núi hay từ vách đá phía trên một thác nước, khi có giọt nước ở bên dưới, đôi khi bạn được thấy trọn cả vòng. Bảy màu \"đỏ, cam, vàng, lục, lam, chàm, tím\" chỉ là một cách gọi tên. Dải màu thật chuyển dần liên tục, và chính ba loại tế bào hình nón trong mắt cùng bộ não đã chia nó thành những dải mà ta đặt tên.",
        keyTakeaways: [
          "Cầu vồng là một hình nón ánh sáng 42 độ có tâm ở điểm đối nhật, nên Mặt Trời phải ở sau lưng và khá thấp.",
          "Ánh sáng phản xạ hai lần tạo nên cầu vồng thứ hai mờ hơn ở khoảng 51 độ, màu đảo ngược, xen giữa là dải tối Alexander.",
          "Mỗi người nhận ánh sáng từ những giọt mưa khác nhau, nên cầu vồng là của riêng từng người, và nhìn từ trên cao có thể thấy trọn vòng tròn.",
        ],
        didYouKnow:
          "Ánh trăng sáng cũng có thể tạo ra cầu vồng đêm. Với mắt thường, nó hay trông trắng nhờ nhờ vì khả năng nhìn màu của ta kém đi trong bóng tối, nhưng ảnh chụp phơi sáng lâu sẽ làm lộ ra đủ các màu.",
        quiz: {
          question: "Mặt Trời đang ở độ cao 55 độ. Người đứng trên mặt đất bằng phẳng có thấy cầu vồng chính không?",
          choices: [
            "Có, trọn một nửa vòng tròn",
            "Có, nhưng chỉ là một vệt cung mảnh gần Mặt Trời",
            "Không, cả cầu vồng nằm dưới đường chân trời",
          ],
          correctIndex: 2,
          explanation:
            "Điểm đối nhật nằm 55 độ dưới đường chân trời, nên vòng tròn 42 độ quanh nó không nhô lên khỏi mặt đất. Từ máy bay hay một tòa tháp cao thì vẫn có thể thấy.",
        },
        previewQuestion: "Vì sao trưa hè gần như không bao giờ thấy cầu vồng?",
      },
      deep_dive: {
        title: "Từ quả cầu nước của Descartes đến sóng ánh sáng của Airy: hành trình giải mã cầu vồng",
        dek: "Quang học tia sáng giải thích được góc và màu của cầu vồng. Còn những chi tiết tinh tế hơn, từ các dải màu phụ đến cầu vồng sương mù trắng đục, phải chờ đến lý thuyết sóng ánh sáng.",
        body: "Con người đã thắc mắc về cầu vồng từ rất lâu trước khi có câu trả lời. Aristotle coi cầu vồng là một kiểu phản xạ ánh nắng từ đám mây. Khoảng năm 200, Alexander xứ Aphrodisias mô tả dải trời tối giữa hai cầu vồng, dải tối nay mang tên ông. Bước ngoặt đến vào khoảng năm 1300, khi Theodoric xứ Freiberg ở Đức và Kamal al-Din al-Farisi ở Ba Tư, làm việc độc lập với nhau, dùng những quả cầu thủy tinh chứa đầy nước làm mô hình giọt mưa khổng lồ. Cả hai đều kết luận rằng cầu vồng sinh ra bên trong từng giọt nước riêng lẻ: hai lần khúc xạ và một lần phản xạ bên trong cho cầu vồng chính, hai lần khúc xạ và hai lần phản xạ cho cầu vồng thứ hai.\n\nRené Descartes biến hình học ấy thành con số. Trong cuốn Les Météores xuất bản năm 1637, ông lần theo đường đi của rất nhiều tia sáng song song qua một khối cầu nước, tính từng đường bằng định luật khúc xạ. Các tia rời giọt nước theo cả một dải góc, nhưng ở gần một góc nhất định, hướng đi ra gần như không đổi dù điểm vào xê dịch, nên các tia dồn cục lại ở đó. Với nước, góc lệch cực tiểu này đưa ánh sáng về cách hướng đối nhật khoảng 42 độ, còn với hai lần phản xạ là khoảng 51 độ. Vùng tia sáng dồn tụ ấy, mà ngày nay gọi là caustic, chính là cầu vồng. Descartes chưa giải thích trọn vẹn được màu sắc, và Isaac Newton đã bổ sung mảnh ghép đó. Các thí nghiệm lăng kính của ông từ thập niên 1660 cho thấy ánh sáng trắng là hỗn hợp nhiều màu, và mỗi màu có chiết suất riêng. Áp dụng điều này vào cách dựng hình của Descartes, Newton giải thích vì sao ở cầu vồng chính màu đỏ nằm ngoài màu tím còn ở cầu vồng thứ hai thì ngược lại, và tính được bề rộng của cả hai. Ông công bố toàn bộ lời giải trong cuốn Opticks năm 1704.\n\nCó hai chi tiết cho thấy quang học tia sáng còn bỏ sót điều gì. Thứ nhất, sự phản xạ bên trong giọt mưa không phải phản xạ toàn phần. Phần lớn ánh sáng lọt ra ngoài qua mặt sau giọt nước, chỉ khoảng 5 phần trăm ánh sáng tới mặt ấy bị dội lại. Vì góc bên trong giọt nước gần với góc Brewster, phần ánh sáng dội lại ấy bị phân cực mạnh. Thứ hai, những cầu vồng rực rỡ thường có vài dải hồng và xanh lục nhạt nằm sát mép trong màu tím. Các dải màu phụ này không thể sinh ra từ tia sáng đơn thuần. Đầu thế kỷ 19, Thomas Young giải thích chúng bằng hiện tượng giao thoa. Ở mỗi góc phía bên sáng của cầu vồng, có hai tia sáng khác nhau cùng rời giọt nước theo một hướng sau khi đi những quãng đường dài ngắn hơi khác nhau. Nơi sóng của chúng tới cùng nhịp thì tăng cường nhau, nơi lệch nhịp thì triệt tiêu, tạo nên một loạt vân sáng tối. Hiệu quãng đường phụ thuộc vào kích thước giọt, nên khoảng cách giữa các dải phụ cũng thay đổi theo cỡ giọt mưa, và chúng chỉ hiện rõ khi các giọt nhỏ và đều nhau. Một cơn mưa lẫn đủ cỡ giọt sẽ làm chúng nhòe mất.\n\nNăm 1838, George Biddell Airy xây dựng một lý thuyết sóng thực thụ cho cầu vồng. Quang học tia sáng dự đoán độ sáng vô hạn ngay tại mép cầu vồng và bóng tối tuyệt đối ngay bên ngoài. Airy chỉ ra rằng ánh sáng ở đó biến thiên êm theo một đường cong, nay gọi là hàm Airy. Dải sáng chính nằm hơi lùi vào trong so với góc hình học 42 độ, ánh sáng mờ dần vào dải tối chứ không tắt phụt, và các dải màu phụ chính là những gợn sóng yếu hơn của đường cong ấy. Phép gần đúng của Airy hợp nhất với giọt lớn và ở gần góc cầu vồng. Lời giải chính xác cho sự tán xạ ánh sáng trên một quả cầu, do Ludvig Lorenz và Gustav Mie tìm ra trong khoảng từ năm 1890 đến 1908, nay cho phép máy tính mô phỏng toàn bộ hình ảnh với giọt cỡ nào cũng được. Giọt mưa thật còn không tròn hẳn: giọt lớn bẹt ra khi rơi, trông giống chiếc bánh hamburger hơn là giọt nước mắt. Một nghiên cứu mô phỏng năm 2012 cho rằng những cầu vồng hiếm hoi như tách làm đôi bắt nguồn từ hỗn hợp các giọt bẹt có kích cỡ khác nhau.\n\nCầu vồng sương mù cho thấy điều gì xảy ra khi giọt nước rất nhỏ. Giọt sương mù và giọt mây thường chỉ cỡ vài phần trăm milimét hoặc nhỏ hơn, và khi đó nhiễu xạ trải mỗi màu ra trên vài độ. Các dải màu chồng lên nhau cho đến khi cầu vồng gần như trắng hẳn, đôi khi viền ngoài hơi đỏ, viền trong hơi xanh. Cầu vồng sương mù rộng hơn cầu vồng thường và thường có bán kính hơi nhỏ hơn, đúng như lý thuyết của Airy dự đoán. Muốn thấy nó, cần có Mặt Trời sau lưng và sương mù hoặc mây thấp phía trước, như khi đứng trên boong tàu, ven biển hay trên đỉnh núi. Phi công đôi khi còn thấy quầng glory, những vòng màu nhỏ bao quanh bóng máy bay in trên mây, nhưng đó là một hiệu ứng khác, do các giọt nước li ti hắt ánh sáng ngược trở lại.\n\nÁnh sáng còn có thể rời giọt mưa sau ba hay bốn lần phản xạ bên trong. Những cầu vồng bậc cao này nằm ở phía bầu trời có Mặt Trời, lẫn trong vùng chói lóa, và phải đến năm 2011 mới có những bức ảnh thuyết phục đầu tiên về cầu vồng bậc ba và bậc bốn ngoài tự nhiên. Ngay cả cách ta gọi tên màu cũng đặt ra câu hỏi. Tiếng Việt chẳng hạn, dùng chung chữ \"xanh\" cho cả màu lá lẫn màu trời, dù sách giáo khoa vẫn tách \"lục\" và \"lam\" trong bảy sắc cầu vồng.",
        keyTakeaways: [
          "Theodoric xứ Freiberg và al-Farisi đặt cầu vồng vào bên trong từng giọt mưa, Descartes tìm ra các góc 42 và 51 độ, còn Newton giải thích màu sắc.",
          "Các dải màu phụ sinh ra do giao thoa giữa những tia sáng đi quãng đường khác nhau, được Young rồi lý thuyết sóng của Airy giải thích.",
          "Kích thước giọt định hình cầu vồng, và giọt sương li ti làm các màu nhòe thành một cầu vồng sương mù rộng, gần như trắng.",
        ],
        didYouKnow:
          "Các phòng thí nghiệm dùng kỹ thuật đo khúc xạ cầu vồng: chiếu tia laser qua một giọt nước duy nhất rồi đọc kích thước và nhiệt độ của giọt từ chiếc cầu vồng nó tạo ra, để nghiên cứu tia phun và giọt nhiên liệu.",
        quiz: {
          question: "Ý tưởng giao thoa của Thomas Young giải thích được điều gì mà quang học tia sáng chịu thua?",
          choices: [
            "Vì sao cầu vồng nằm gần góc 42 độ",
            "Những dải màu phụ nhạt nằm sát mép trong cầu vồng chính",
            "Vì sao màu đỏ nằm ngoài màu tím ở cầu vồng chính",
          ],
          correctIndex: 1,
          explanation:
            "Vẽ đường đi tia sáng đã giải thích được góc và thứ tự màu. Các dải màu phụ đòi hỏi ánh sáng phải được coi là sóng, với những tia đi quãng đường khác nhau giao thoa với nhau.",
        },
        previewQuestion: "Nếu tia sáng thôi đã giải thích được góc 42 độ, vì sao cầu vồng vẫn cần đến lý thuyết sóng ánh sáng?",
        openQuestions: [
          "Hỗn hợp những giọt mưa bẹt, rung lắc, đủ mọi kích cỡ tạo nên các cầu vồng tách đôi, sinh đôi hay méo mó ra sao, và mô hình có dự đoán được chúng một cách đáng tin không?",
          "Liệu có thể biến ảnh chụp cầu vồng tự nhiên thành phép đo chính xác kích thước giọt mưa trong những cơn mưa thật?",
          "Vốn từ chỉ màu của một ngôn ngữ ảnh hưởng tới mức nào đến số dải màu mà người ta nhìn thấy trên cầu vồng?",
        ],
      },
    },
  },
});
