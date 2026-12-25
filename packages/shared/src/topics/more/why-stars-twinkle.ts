import { defineTopic, svg } from "../../define.ts";

export const whyStarsTwinkle = defineTopic({
  slug: "why-stars-twinkle",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<rect y="56" width="320" height="144" fill="#1B3A6B"/><rect y="104" width="320" height="96" fill="#2A5A8F" opacity="0.7"/>
     <g fill="#F4F1EA"><circle cx="20" cy="18" r="1.200"/><circle cx="48" cy="38" r="1"/><circle cx="116" cy="12" r="1.300"/><circle cx="150" cy="36" r="1"/><circle cx="196" cy="16" r="1.200"/><circle cx="300" cy="40" r="1.300"/><circle cx="272" cy="12" r="1"/></g>
     <path d="M0 58 Q40 50 80 58 T160 58 T240 58 T320 58" stroke="#7FC8F8" stroke-width="2" fill="none" opacity="0.7"/>
     <g fill="none" stroke-linecap="round" stroke-width="5" opacity="0.5"><path d="M10 82 Q34 68 58 82 T106 82" stroke="#F4A261"/><path d="M118 92 Q142 78 166 92 T214 92" stroke="#7FC8F8"/><path d="M222 76 Q246 62 270 76 T318 76" stroke="#F4A261"/><path d="M34 122 Q58 108 82 122 T130 122" stroke="#7FC8F8"/><path d="M150 128 Q174 114 198 128 T246 128" stroke="#F4A261"/><path d="M250 112 Q270 100 290 112 T330 112" stroke="#7FC8F8"/><path d="M-6 148 Q14 136 34 148 T74 148" stroke="#F4A261"/></g>
     <path d="M84 30 L84 58 L78 82 L92 104 L82 126 L94 150" stroke="#FFF3B0" stroke-width="2.600" fill="none" stroke-linejoin="round"/>
     <path d="M84 58 L94 80 L80 100 L98 122 L104 146" stroke="#FF6B6B" stroke-width="1.500" fill="none" opacity="0.9"/><path d="M84 58 L70 82 L84 106 L66 128 L74 150" stroke="#4CC9F0" stroke-width="1.500" fill="none" opacity="0.9"/>
     <path d="M84 4 L88 20 L104 24 L88 28 L84 46 L80 28 L64 24 L80 20 Z" fill="#FFE66D"/><circle cx="84" cy="24" r="5" fill="#FFFFFF"/><path d="M68 8 L73 13 M100 8 L95 13 M68 40 L73 35 M100 40 L95 35" stroke="#FFE66D" stroke-width="2" stroke-linecap="round"/>
     <path d="M222 28 L214 150 L252 150 L250 28 Z" fill="#FFE8C2" opacity="0.22"/>
     <circle cx="236" cy="26" r="16" fill="#E9B872"/><path d="M221 20 H251 M220 27 H252 M223 34 H249" stroke="#B5703A" stroke-width="3" opacity="0.75"/><ellipse cx="242" cy="30" rx="4" ry="2.200" fill="#D62828"/>
     <path d="M0 168 Q70 146 150 162 T320 156 V200 H0 Z" fill="#14342B"/><path d="M0 184 Q100 168 200 180 T320 176 V200 H0 Z" fill="#0B211B"/>
     <path d="M284 158 V134 M284 134 l-13 12 h26 Z M284 124 l-10 12 h20 Z" stroke="#0B211B" stroke-width="3" fill="#0B211B"/>
     <g transform="translate(92 158)"><path d="M-9 28 Q-10 7 0 5 Q10 7 9 28 Z" fill="#F72585"/><circle cy="-3" r="8.500" fill="#F1C27D"/><path d="M-9 0 Q-11 -12 -1 -12 Q9 -12 8 -6 Q0 -4 -9 0 Z" fill="#2B2D42"/><circle cx="1" cy="-2.500" r="1.300" fill="#2B2D42"/><circle cx="6" cy="-3" r="1.300" fill="#2B2D42"/></g>
     <g transform="translate(232 160)"><path d="M-9 27 Q-10 7 0 5 Q10 7 9 27 Z" fill="#FFD166"/><circle cy="-3" r="8.500" fill="#C68642"/><path d="M-8.500 -4 Q-8 -13 0 -13 Q8 -13 8.500 -4 Q0 -8 -8.500 -4 Z" fill="#1B1B1E"/><circle cx="-2" cy="-2" r="1.300" fill="#1B1B1E"/><circle cx="4" cy="-2" r="1.300" fill="#1B1B1E"/><path d="M-2 2 Q1 4 4 2" stroke="#1B1B1E" stroke-width="1.200" fill="none"/></g>`,
    "#0B1033",
  ),
  relatedSlugs: ["how-telescopes-see-the-past", "how-rainbows-form", "why-the-sky-is-blue"],
  vocabulary: [
    {
      id: "atmosphere",
      term: { en: "atmosphere", vi: "khí quyển" },
      explanation: {
        en: "The layer of air wrapped around Earth.",
        vi: "Lớp không khí bao quanh Trái Đất.",
      },
    },
    {
      id: "turbulence",
      term: { en: "turbulence", vi: "sự nhiễu loạn không khí" },
      explanation: {
        en: "Messy, swirling movement of air. It mixes warm and cool pockets, and each bends light a little differently.",
        vi: "Chuyển động cuộn xoáy lộn xộn của không khí. Nó trộn các khối ấm và lạnh, và mỗi khối bẻ cong ánh sáng hơi khác nhau.",
      },
    },
    {
      id: "scintillation",
      term: { en: "scintillation", vi: "sự nhấp nháy của sao" },
      explanation: {
        en: "The scientific word for twinkling: quick changes in the brightness and color of a star.",
        vi: "Hiện tượng độ sáng và màu sắc của ngôi sao thay đổi rất nhanh khi ta nhìn từ mặt đất.",
      },
    },
    {
      id: "adaptive-optics",
      term: { en: "adaptive optics", vi: "quang học thích nghi" },
      explanation: {
        en: "A system that bends a telescope's mirror many times to cancel the blur caused by air.",
        vi: "Hệ thống liên tục uốn gương của kính thiên văn để khử độ nhòe do không khí gây ra.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Stars twinkle because they switch between bright and dim.",
      reality: "Most stars shine with a steady light. The flicker is added in the last moments of the trip, when the light passes through Earth's moving air.",
    },
    vi: {
      myth: "Sao nhấp nháy vì chính nó lúc sáng lúc tối.",
      reality: "Hầu hết các ngôi sao tỏa sáng đều đặn. Sự nhấp nháy chỉ xuất hiện ở đoạn cuối hành trình, khi ánh sáng xuyên qua lớp không khí luôn chuyển động của Trái Đất.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how do stars look to an astronaut in space?",
      choices: ["They flash like fireworks", "They shine steadily", "They are invisible"],
      correctIndex: 1,
      explanation: "There is no air between the astronaut and the star, so nothing makes the light wobble.",
    },
    vi: {
      question: "Đoán trước: từ vũ trụ, phi hành gia thấy các vì sao thế nào?",
      choices: ["Chớp như pháo hoa", "Sáng đều", "Không nhìn thấy"],
      correctIndex: 1,
      explanation: "Giữa phi hành gia và ngôi sao không có không khí, nên không gì làm ánh sáng rung rinh.",
    },
  },
  coReadPrompts: {
    en: ["Look at the bottom of a sunny pool. How is that dancing light like a twinkling star?", "Where would you build a telescope to get the calmest view?"],
    vi: ["Nhìn đáy hồ bơi khi trời nắng. Những vệt sáng nhảy múa ấy giống sao nhấp nháy ở điểm nào?", "Con sẽ đặt kính thiên văn ở đâu để nhìn được rõ nhất?"],
  },
  content: {
    en: {
      kids: {
        title: "Why do stars twinkle?",
        dek: "The stars are steady. Our air makes their light dance.",
        body: "Twinkle, twinkle, little star! But a star does not really twinkle. It shines and shines.\n\nThe twinkle happens in our air. Air is always moving, and it has warm and cool parts. Each part bends starlight a tiny bit. For a moment more light hits your eye, and the star looks bright. Then some light misses your eye, and the star looks dim. This happens very fast.\n\nPlanets hardly twinkle, because they are closer and look like tiny disks. So look for the dot that stays calm. It may be a planet!",
        keyTakeaways: ["Most stars shine steadily.", "Moving air bends their light and makes it twinkle.", "Planets hardly twinkle."],
        didYouKnow: "In space, stars do not twinkle at all.",
        quiz: {
          question: "What makes a star twinkle?",
          choices: ["The star turning on and off", "Clouds of dust on the Moon", "Moving air around Earth"],
          correctIndex: 2,
          explanation: "The air bends the star's light this way and that before it reaches you.",
        },
        previewQuestion: "Is it the star that dances, or something else?",
        tryAtHome: {
          title: "Make a coin twinkle",
          materials: ["A clear bowl of water", "A shiny coin", "A flashlight"],
          steps: [
            "Put the coin in the bowl of water. Shine the flashlight on it from above, and keep the flashlight dry. Let the water get calm and look at the coin.",
            "Tap the side of the bowl gently. The coin seems to wobble and flash!",
            "The coin did not move. The moving water bent its light, just as air bends starlight.",
          ],
        },
      },
      explorer: {
        title: "Starlight's bumpy last stretch",
        dek: "Light crosses space for years in a straight line, then gets jostled in the last moment of the trip.",
        body: "Light bends when it passes between materials of different density. That's why a spoon in a glass of water looks broken. The air above you is a patchwork of warm and cool pockets, and each has a slightly different density. Wind keeps mixing them, so starlight zigzags on its way down.\n\nA star is so far away that it looks like a single point, even in large telescopes. Bend that thin beam a little, and the star seems to jump, fade or brighten. It happens many times a second. Scientists call it scintillation.\n\nA planet is much closer, so it appears as a tiny disk. Light from each part of the disk twinkles on its own, and the flickers even out.\n\nStars low in the sky twinkle most. Overhead you look through about 100 kilometers of air, but toward the horizon it is more than 1,000. That air can even split the colors, so a low star like Sirius may flash red and blue.",
        keyTakeaways: ["Air pockets of different density bend starlight.", "Stars look like points, and planets look like small disks.", "Low stars twinkle more because their light crosses more air."],
        didYouKnow: "Sirius flashes so many colors near the horizon that people sometimes report it as a UFO.",
        quiz: {
          question: "Why do planets twinkle less than stars?",
          choices: ["They look like small disks", "They are much hotter than stars", "Their light never crosses our air"],
          correctIndex: 0,
          explanation: "A star is just a point. On a planet's small disk, while one part dims, another brightens, so the total stays steady.",
        },
        previewQuestion: "Why would a star flash red one moment and blue the next?",
        tryAtHome: {
          title: "Twinkle survey",
          materials: ["A clear night", "Paper and a pencil", "A grown-up to come along"],
          steps: [
            "Pick three bright stars: one high, one in the middle and one low.",
            "Give each a twinkle score from 0 to 5. Note any colors you see.",
            "Search for a bright dot that hardly twinkles. Use a star app to check whether it is a planet.",
            "Repeat on a windy night and compare your scores.",
          ],
        },
      },
      adult: {
        title: "Twinkling, and why astronomers fight it",
        dek: "The same moving air that charms us smears the finest details in telescope images.",
        body: "Starlight reaches Earth after years or centuries of nearly undisturbed travel. Then it meets the atmosphere. Air at different temperatures has different densities, and light bends a little at each change. Winds stir these pockets constantly. The result is a star that seems to shift, brighten and fade several times a second.\n\nApparent size makes the difference between stars and planets. A star spans far less than one arcsecond, so it behaves like a point, and one deflection affects all its light. Jupiter is usually several dozen arcseconds wide. Rays from different parts of that disk take different paths, and their fluctuations average out. Low in the sky, where the path through air is more than ten times longer, even a planet may flicker.\n\nColor joins in because blue light bends slightly more than red. For a bright white star near the horizon, such as Sirius, one instant may send you more red and the next more blue.\n\nFor astronomers all this is a nuisance. During a long exposure the dancing point smears into a blob, and faint detail disappears. One answer is to leave the air behind, which is why the Hubble telescope orbits above it. The other is adaptive optics. A sensor watches a reference star, a computer works out the distortion, and a flexible mirror changes shape to cancel it. If no bright star is nearby, a laser can create an artificial one high in the atmosphere.",
        keyTakeaways: ["Twinkling comes from density differences in moving air.", "A disk averages out the flicker that a point cannot hide.", "Space telescopes and adaptive optics are two ways round the blur."],
        didYouKnow: "Aristotle blamed twinkling on human eyesight. He thought eyes sent out beams that grew unsteady over great distances.",
        quiz: {
          question: "What does adaptive optics do?",
          choices: ["It heats the air above the telescope", "It bends a mirror to undo the blur", "It takes only very, very short photographs"],
          correctIndex: 1,
          explanation: "The mirror takes on a shape that offsets the distortion measured with a reference star.",
        },
        previewQuestion: "How can a telescope on the ground undo the damage done by the air?",
      },
      deep_dive: {
        title: "Seeing, scintillation and the size of a calm patch of air",
        dek: "Twinkling to the eye and blurring in a telescope share one cause, but they are different effects.",
        body: "A flat wavefront from a distant star arrives at the top of the atmosphere almost perfectly smooth. Turbulence mixes air of different temperatures, and small changes in density mean small changes in refractive index. Parts of the wavefront are delayed relative to others, and it arrives wrinkled. The usual description builds on Andrey Kolmogorov's model of turbulence, in which large eddies pass their energy down to smaller and smaller ones.\n\nTwo consequences follow. Wrinkles act as weak lenses that focus and defocus the light, so a shifting pattern of bright and dark patches sweeps over the ground, much like the pattern on the floor of a swimming pool. An eye inside that pattern sees the star flicker. That is scintillation. A telescope with a wide mirror gathers many patches at once and averages them, so the brightness changes shrink. The image still suffers, because the tilts and wrinkles across the mirror spread the light into a fuzzy disk. Astronomers call the quality of the image \"seeing\".\n\nSeeing is often described by the Fried parameter, r₀, roughly the width of a patch over which the wavefront is still smooth. At good observatories it is about 10 to 20 centimeters in visible light. A long-exposure image from an ordinary telescope much wider than r₀ is no sharper than one from a telescope of width r₀, although it collects more light. Excellent sites reach a blur of about 0.4 arcseconds.\n\nAdaptive optics fights this in real time. It must sense and correct the wavefront faster than the turbulence changes. It also needs a bright reference close to the target, because light from another direction crosses different air. Laser guide stars supply one almost anywhere in the sky.\n\nThe effect can also be useful. Radio waves from pulsars scintillate as they cross ionized gas between the stars. By watching that flicker, astronomers can map structures in the gas that they cannot see directly.",
        keyTakeaways: ["Scintillation is a change in brightness. Seeing describes the blur of an image.", "The Fried parameter is about 10 to 20 cm in visible light at good sites.", "Pulsar scintillation maps gas between the stars."],
        didYouKnow: "In a very short exposure, a star seen through a large telescope is not one blob but a cluster of tiny speckles that change constantly.",
        quiz: {
          question: "Without correction, what does making a telescope much wider than r₀ mainly improve?",
          choices: ["The sharpness of long exposures", "The calmness of the air", "The amount of light collected"],
          correctIndex: 2,
          explanation: "Turbulence sets the sharpness beyond r₀, but a wider mirror still gathers more light.",
        },
        previewQuestion: "Why doesn't a bigger mirror alone give a sharper picture from the ground?",
        openQuestions: ["How sharp can images become over a wide field, not just around one star?", "How well can observatories forecast turbulence hours ahead?", "What creates the thin sheets of ionized gas that make pulsars flicker?"],
      },
    },
    vi: {
      kids: {
        title: "Vì sao sao trời lấp lánh?",
        dek: "Ngôi sao vẫn sáng đều. Chính không khí làm ánh sáng của nó nhảy múa.",
        body: "Đêm hè, sao trên trời lấp la lấp lánh. Nhưng thật ra ngôi sao không hề nhấp nháy. Nó cứ sáng đều đều thôi.\n\nSự lấp lánh xảy ra trong lớp không khí của ta. Không khí luôn chuyển động, chỗ ấm chỗ lạnh. Mỗi chỗ bẻ cong ánh sao một chút xíu. Có lúc nhiều ánh sáng lọt vào mắt bạn, và ngôi sao sáng lên. Có lúc một phần ánh sáng đi lệch, và ngôi sao mờ đi. Chuyện đó diễn ra rất nhanh.\n\nHành tinh thì hầu như không nhấp nháy, vì chúng ở gần hơn và trông như chiếc đĩa tí hon. Vậy hãy tìm đốm sáng nào đứng yên lặng lẽ. Có thể đó là một hành tinh đấy!",
        keyTakeaways: ["Hầu hết các ngôi sao sáng đều.", "Không khí chuyển động bẻ cong ánh sáng, làm sao lấp lánh.", "Hành tinh hầu như không nhấp nháy."],
        didYouKnow: "Ngoài vũ trụ, các vì sao không nhấp nháy chút nào.",
        quiz: {
          question: "Điều gì làm ngôi sao nhấp nháy?",
          choices: ["Ngôi sao tự bật rồi lại tắt", "Bụi bay trên Mặt Trăng", "Không khí quanh Trái Đất"],
          correctIndex: 2,
          explanation: "Không khí luôn chuyển động. Nó bẻ ánh sao lệch bên này, lệch bên kia trước khi tới mắt bạn.",
        },
        previewQuestion: "Ngôi sao đang nhảy múa, hay là thứ gì khác?",
        tryAtHome: {
          title: "Làm đồng xu lấp lánh",
          materials: ["Một bát nước trong suốt", "Một đồng xu sáng bóng", "Một chiếc đèn pin"],
          steps: [
            "Đặt đồng xu vào bát nước. Soi đèn pin từ trên xuống, đừng để đèn dính nước. Chờ mặt nước phẳng lặng rồi nhìn đồng xu.",
            "Gõ nhẹ vào thành bát. Đồng xu như rung rinh và lóe sáng!",
            "Đồng xu có động đậy đâu. Nước chuyển động đã bẻ cong ánh sáng, giống như không khí bẻ cong ánh sao.",
          ],
        },
      },
      explorer: {
        title: "Đoạn đường cuối gập ghềnh của ánh sao",
        dek: "Ánh sáng đi thẳng nhiều năm trong vũ trụ, rồi bị xô đẩy ở ngay khoảnh khắc cuối hành trình.",
        body: "Ánh sáng bị bẻ cong khi đi qua những chất có khối lượng riêng khác nhau. Vì vậy chiếc thìa cắm trong cốc nước trông như bị gãy. Không khí trên đầu bạn gồm nhiều khối ấm và lạnh chen nhau, mỗi khối đặc loãng hơi khác nhau. Gió liên tục trộn chúng lại, nên ánh sao phải đi theo đường gấp khúc.\n\nNgôi sao ở xa đến mức chỉ là một điểm sáng, dù nhìn qua kính thiên văn lớn. Chỉ cần tia sáng mảnh ấy lệch đi một chút, ngôi sao dường như nhảy sang bên, mờ đi hoặc sáng lên. Việc này xảy ra nhiều lần mỗi giây.\n\nHành tinh gần hơn nhiều nên trông như một chiếc đĩa nhỏ. Ánh sáng từ mỗi phần của chiếc đĩa nhấp nháy riêng, và chúng bù trừ cho nhau.\n\nSao ở thấp nhấp nháy mạnh nhất. Nhìn thẳng lên, bạn nhìn qua khoảng 100 km không khí, còn nhìn về phía chân trời thì hơn 1.000 km. Lớp không khí dày ấy còn tách được các màu, nên một ngôi sao ở thấp như sao Thiên Lang có thể lóe đỏ rồi lóe xanh.",
        keyTakeaways: ["Những khối không khí đặc loãng khác nhau bẻ cong ánh sao.", "Sao trông như một điểm, còn hành tinh như chiếc đĩa nhỏ.", "Sao ở thấp nhấp nháy nhiều hơn vì ánh sáng xuyên qua nhiều không khí hơn."],
        didYouKnow: "Ở gần chân trời, sao Thiên Lang đổi màu liên tục đến nỗi có người tưởng nhầm là đĩa bay.",
        quiz: {
          question: "Vì sao hành tinh ít nhấp nháy hơn sao?",
          choices: ["Ánh sáng từ các phần của chiếc đĩa nhỏ bù trừ cho nhau", "Hành tinh nóng hơn sao", "Ánh sáng của hành tinh không đi qua không khí"],
          correctIndex: 0,
          explanation: "Khi phần này của đĩa mờ đi thì phần khác sáng lên, nên tổng cộng vẫn đều.",
        },
        previewQuestion: "Vì sao một ngôi sao có thể vừa lóe đỏ đã chuyển sang xanh?",
        tryAtHome: {
          title: "Chấm điểm nhấp nháy",
          materials: ["Một đêm trời quang", "Giấy và bút chì", "Một người lớn đi cùng"],
          steps: [
            "Chọn ba ngôi sao sáng: một ở cao, một ở lưng chừng và một ở thấp.",
            "Chấm điểm nhấp nháy cho mỗi ngôi từ 0 đến 5. Ghi lại màu bạn thấy.",
            "Tìm một đốm sáng hầu như không nhấp nháy. Dùng ứng dụng ngắm sao để xem đó có phải hành tinh không.",
            "Làm lại vào một đêm có gió rồi so sánh điểm.",
          ],
        },
      },
      adult: {
        title: "Sao nhấp nháy, và vì sao giới thiên văn phải chống lại nó",
        dek: "Chính lớp không khí tạo nên vẻ lung linh ấy lại làm nhòe những chi tiết tinh tế nhất trong ảnh thiên văn.",
        body: "Ánh sao tới Trái Đất sau nhiều năm hoặc nhiều thế kỷ gần như không bị quấy rầy. Rồi nó gặp khí quyển. Không khí ở các nhiệt độ khác nhau có khối lượng riêng khác nhau, và ánh sáng lệch đi một chút ở mỗi chỗ thay đổi. Gió không ngừng khuấy đảo những khối khí này. Kết quả là ngôi sao dường như xê dịch, sáng lên rồi mờ đi vài lần mỗi giây.\n\nSao và hành tinh khác nhau ở kích thước biểu kiến. Một ngôi sao chỉ rộng bằng một phần rất nhỏ của một giây góc nên giống như một điểm, và mỗi lần lệch là toàn bộ ánh sáng của nó bị ảnh hưởng. Sao Mộc thường rộng vài chục giây góc. Các tia từ những phần khác nhau của chiếc đĩa ấy đi theo những đường khác nhau, và dao động của chúng bù trừ lẫn nhau. Ở gần chân trời, nơi quãng đường qua không khí dài hơn gấp mười lần, ngay cả hành tinh cũng có thể nhấp nháy.\n\nMàu sắc cũng góp phần, vì ánh sáng lam bị lệch nhiều hơn ánh sáng đỏ một chút. Với một ngôi sao trắng rực ở gần chân trời như sao Thiên Lang, khoảnh khắc này mắt bạn nhận nhiều ánh đỏ, khoảnh khắc sau lại nhiều ánh lam.\n\nVới giới thiên văn, đây là một phiền toái. Khi phơi sáng lâu, điểm sáng nhảy nhót nhòe ra thành một đốm, và các chi tiết mờ biến mất. Cách thứ nhất là rời khỏi không khí, vì thế kính Hubble bay trên quỹ đạo ở phía trên nó. Cách thứ hai là quang học thích nghi. Cảm biến theo dõi một ngôi sao mốc, máy tính tính ra độ méo, và một tấm gương mềm đổi hình dạng để khử nó. Nếu gần đó không có sao sáng, người ta dùng laser tạo một ngôi sao nhân tạo trên tầng khí quyển cao.",
        keyTakeaways: ["Sao nhấp nháy do chênh lệch khối lượng riêng trong không khí chuyển động.", "Chiếc đĩa làm dao động bù trừ nhau, còn một điểm thì không.", "Kính đặt ngoài không gian và quang học thích nghi là hai cách tránh ảnh nhòe."],
        didYouKnow: "Aristotle cho rằng sao nhấp nháy là do mắt người. Ông nghĩ mắt phát ra những tia sáng, và tia càng đi xa càng run rẩy.",
        quiz: {
          question: "Quang học thích nghi làm gì?",
          choices: ["Hâm nóng lớp không khí phía trên kính", "Uốn gương để khử độ nhòe", "Chỉ chụp những bức ảnh cực nhanh"],
          correctIndex: 1,
          explanation: "Không khí làm hình ảnh bị nhòe. Tấm gương uốn thành hình dạng bù lại độ méo đo được từ ngôi sao mốc.",
        },
        previewQuestion: "Kính thiên văn trên mặt đất làm thế nào để xóa đi ảnh hưởng của không khí?",
      },
      deep_dive: {
        title: "Độ nhòe, sự nhấp nháy và kích thước của một mảng không khí yên",
        dek: "Sao nhấp nháy trước mắt ta và ảnh nhòe trong kính thiên văn có chung nguyên nhân, nhưng là hai hiệu ứng khác nhau.",
        body: "Mặt sóng phẳng từ một ngôi sao xa tới đỉnh khí quyển gần như nhẵn hoàn toàn. Sự nhiễu loạn trộn lẫn không khí ở các nhiệt độ khác nhau, và những thay đổi nhỏ về khối lượng riêng kéo theo những thay đổi nhỏ về chiết suất. Một số phần của mặt sóng đi chậm hơn phần khác, nên khi tới nơi nó đã nhăn nheo. Cách mô tả thường dùng dựa trên mô hình nhiễu loạn của Andrey Kolmogorov, trong đó các xoáy lớn truyền năng lượng xuống những xoáy ngày càng nhỏ.\n\nTừ đó sinh ra hai hệ quả. Các nếp nhăn hoạt động như những thấu kính yếu, lúc hội tụ lúc phân kỳ ánh sáng, nên một mạng vệt sáng tối liên tục quét qua mặt đất, rất giống những vệt sáng dưới đáy hồ bơi. Con mắt nằm trong mạng ấy thấy ngôi sao chập chờn. Đó là sự nhấp nháy. Một kính thiên văn có gương rộng gom nhiều vệt cùng lúc và lấy trung bình, nên độ sáng ít dao động hơn. Nhưng hình ảnh vẫn bị ảnh hưởng, vì các chỗ nghiêng và nếp nhăn trên bề mặt gương làm ánh sáng loang thành một đĩa mờ. Giới thiên văn gọi chất lượng hình ảnh này là “seeing”, tức độ nét do khí quyển quyết định.\n\nĐộ nét ấy thường được mô tả bằng tham số Fried, r₀, xấp xỉ bề rộng của một mảng mà trên đó mặt sóng vẫn còn nhẵn. Ở các đài thiên văn tốt, r₀ khoảng 10 đến 20 cm với ánh sáng khả kiến. Khi phơi sáng lâu, một kính thông thường rộng hơn r₀ rất nhiều vẫn không cho ảnh nét hơn kính có bề rộng đúng bằng r₀, dù nó thu được nhiều ánh sáng hơn. Những địa điểm tuyệt vời đạt độ nhòe khoảng 0,4 giây góc.\n\nQuang học thích nghi chống lại điều này theo thời gian thực. Nó phải đo và sửa mặt sóng nhanh hơn tốc độ thay đổi của nhiễu loạn. Nó cũng cần một nguồn mốc sáng nằm sát mục tiêu, vì ánh sáng từ hướng khác đi qua vùng không khí khác. Sao dẫn đường bằng laser cung cấp nguồn mốc ấy ở gần như khắp bầu trời.\n\nHiệu ứng này cũng có lúc hữu ích. Sóng vô tuyến từ các sao xung nhấp nháy khi đi qua khí ion hóa giữa các vì sao. Nhờ theo dõi sự chập chờn đó, giới thiên văn vẽ được bản đồ những cấu trúc khí mà họ không thể nhìn thấy trực tiếp.",
        keyTakeaways: ["Nhấp nháy là thay đổi về độ sáng, còn “seeing” nói về độ nhòe của ảnh.", "Tham số Fried khoảng 10 đến 20 cm với ánh sáng khả kiến ở những địa điểm tốt.", "Sự nhấp nháy của sao xung giúp vẽ bản đồ khí giữa các vì sao."],
        didYouKnow: "Trong một bức ảnh phơi sáng cực ngắn, ngôi sao nhìn qua kính lớn không phải là một đốm mà là một chùm chấm li ti thay đổi liên tục.",
        quiz: {
          question: "Nếu không có hệ thống hiệu chỉnh, làm kính rộng hơn r₀ rất nhiều chủ yếu cải thiện điều gì?",
          choices: ["Độ nét của ảnh phơi sáng lâu", "Độ yên của không khí", "Lượng ánh sáng thu được"],
          correctIndex: 2,
          explanation: "Khi kính rộng hơn r₀, độ nét do nhiễu loạn quyết định, nhưng gương rộng hơn vẫn thu được nhiều ánh sáng hơn.",
        },
        previewQuestion: "Vì sao ở mặt đất, chỉ làm gương to hơn thì ảnh vẫn không nét hơn?",
        openQuestions: ["Có thể có ảnh sắc nét trên một vùng trời rộng, chứ không chỉ quanh một ngôi sao, đến mức nào?", "Các đài thiên văn dự báo nhiễu loạn trước nhiều giờ chính xác tới đâu?", "Điều gì tạo ra những lớp khí ion hóa mỏng làm sao xung nhấp nháy?"],
      },
    },
  },
});
