import { defineTopic, svg } from "../define.ts";

export const howEyesSeeColor = defineTopic({
  slug: "how-eyes-see-color",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 168 Q160 150 320 168 L320 200 L0 200 Z" fill="#E9C46A" opacity="0.5"/>
     <path d="M270 136 Q272 152 266 160" stroke="#F4A261" stroke-width="8" stroke-linecap="round" fill="none"/>
     <circle cx="46" cy="122" r="26" fill="#E56B6F"/>
     <circle cx="38" cy="112" r="6" fill="#F4F1EA" opacity="0.5"/>
     <path d="M46 98 Q48 88 52 84" stroke="#6B4F3A" stroke-width="4" stroke-linecap="round" fill="none"/>
     <path d="M52 92 Q66 78 76 90 Q62 98 52 92 Z" fill="#81B29A"/>
     <line x1="76" y1="112" x2="112" y2="104" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>
     <line x1="76" y1="126" x2="112" y2="116" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>
     <path d="M104 110 Q150 62 196 110 Q150 158 104 110 Z" fill="#F4F1EA" stroke="#2B2D42" stroke-width="4" stroke-linejoin="round"/>
     <circle cx="150" cy="110" r="24" fill="#277DA1"/>
     <circle cx="150" cy="110" r="11" fill="#2B2D42"/>
     <circle cx="157" cy="103" r="4" fill="#F4F1EA"/>
     <path d="M118 88 L112 78 M134 78 L131 67 M150 75 L150 63 M166 78 L169 67 M182 88 L188 78" stroke="#2B2D42" stroke-width="3" stroke-linecap="round"/>
     <polygon points="208,90 230,82 230,98" fill="#E56B6F"/>
     <polygon points="208,110 230,102 230,118" fill="#81B29A"/>
     <polygon points="208,130 230,122 230,138" fill="#3D5A80"/>
     <path d="M232 90 Q240 90 244 104 M232 110 L244 108 M232 130 Q240 130 244 112" stroke="#C45C4A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <ellipse cx="278" cy="110" rx="34" ry="28" fill="#F4A261"/>
     <path d="M258 98 Q266 92 272 100 Q280 92 288 100 Q296 94 300 104" stroke="#C9844A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M254 116 Q262 110 270 118 Q278 110 286 118 Q294 112 302 120" stroke="#C9844A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M278 84 Q274 98 280 110" stroke="#C9844A" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <circle cx="268" cy="44" r="18" fill="#E56B6F" opacity="0.75"/>
     <circle cx="288" cy="44" r="18" fill="#81B29A" opacity="0.75"/>
     <circle cx="278" cy="60" r="18" fill="#277DA1" opacity="0.65"/>
     <path d="M278 86 L278 80" stroke="#F6C453" stroke-width="3" stroke-linecap="round"/>
     <circle cx="96" cy="40" r="4" fill="#F6C453"/>
     <circle cx="210" cy="30" r="3" fill="#E07A5F"/>
     <circle cx="30" cy="40" r="3" fill="#81B29A"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["why-the-sky-is-blue", "octopus-rna-and-color", "why-we-hiccup"],
  vocabulary: [
    {
      id: "retina",
      term: { en: "retina", vi: "võng mạc" },
      explanation: {
        en: "The thin layer at the back of the eye that is packed with light-sensing cells.",
        vi: "Lớp mỏng ở đáy mắt, chứa dày đặc các tế bào cảm nhận ánh sáng.",
      },
    },
    {
      id: "rod-cell",
      term: { en: "rod cell", vi: "tế bào hình que" },
      explanation: {
        en: "A light-sensing cell that works well in dim light but cannot tell colours apart.",
        vi: "Tế bào cảm quang hoạt động tốt khi trời tối nhưng không phân biệt được màu sắc.",
      },
    },
    {
      id: "cone-cell",
      term: { en: "cone cell", vi: "tế bào hình nón" },
      explanation: {
        en: "A light-sensing cell that needs brighter light. People usually have three kinds, tuned to short, medium and long wavelengths.",
        vi: "Tế bào cảm quang cần ánh sáng mạnh hơn. Người thường có ba loại, nhạy nhất với bước sóng ngắn, trung bình và dài.",
      },
    },
    {
      id: "opponent-process",
      term: { en: "opponent process", vi: "cơ chế đối màu" },
      explanation: {
        en: "The way the visual system compares cone signals in pairs, red against green and blue against yellow, to work out colour.",
        vi: "Cách hệ thị giác so sánh tín hiệu từ các tế bào nón theo từng cặp, đỏ với lục và lam với vàng, để tính ra màu sắc.",
      },
    },
    {
      id: "afterimage",
      term: { en: "afterimage", vi: "dư ảnh" },
      explanation: {
        en: "A ghost image in the opposite colour that you see after staring at something bright or colourful.",
        vi: "Hình ảnh mờ mang màu đối lập mà ta thấy sau khi nhìn chằm chằm vào một vật sáng hoặc nhiều màu.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Colour-blind people see the world in black and white.",
      reality:
        "Most people with colour vision deficiency see plenty of colours but mix up certain ones, most often reds and greens. Seeing no colour at all is very rare.",
    },
    vi: {
      myth: "Người mù màu nhìn thế giới chỉ toàn đen trắng.",
      reality:
        "Phần lớn người bị rối loạn sắc giác vẫn thấy nhiều màu, chỉ là hay nhầm một số màu, thường nhất là đỏ và xanh lục. Hoàn toàn không thấy màu nào là trường hợp rất hiếm.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where is the colour you see actually made?",
      choices: [
        "Inside objects, which glow with their own colour",
        "In your brain, which compares signals from your eyes",
        "In the lens of your eye, which paints the light",
      ],
      correctIndex: 1,
      explanation:
        "Objects reflect a mix of light. Cells in your eye respond to it, and your brain compares their signals to build the colour you experience.",
    },
    vi: {
      question: "Đoán trước: màu sắc ta nhìn thấy thật ra được tạo ra ở đâu?",
      choices: [
        "Bên trong đồ vật, vì chúng tự phát ra màu",
        "Trong não, nơi so sánh tín hiệu gửi lên từ mắt",
        "Trong thủy tinh thể của mắt, nơi tô màu cho ánh sáng",
      ],
      correctIndex: 1,
      explanation:
        "Đồ vật phản chiếu một hỗn hợp ánh sáng. Các tế bào trong mắt đáp lại ánh sáng ấy, rồi não so sánh tín hiệu của chúng để dựng nên màu mà ta cảm nhận.",
    },
  },
  coReadPrompts: {
    en: [
      "What is your favourite colour, and do you think everyone sees it the same way you do?",
      "Why do colours seem to fade when the lights go down at night?",
      "If you could see like a bee, what might a flower garden look like?",
    ],
    vi: [
      "Con thích màu gì nhất, và con có nghĩ ai cũng thấy màu đó giống hệt con không?",
      "Vì sao khi trời tối dần, màu sắc quanh mình như nhạt đi?",
      "Nếu nhìn được như một chú ong, con nghĩ vườn hoa sẽ trông thế nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do our eyes see colours?",
        dek: "Your eyes catch light, and your brain turns it into every colour you see.",
        body: "Look around you. A red apple, green leaves, a yellow pencil. How do your eyes know which colour is which? It starts with light. Light bounces off things and flies into your eyes through the clear front part and a little lens behind it.\n\nAt the back of each eye is a thin layer called the retina. It is full of tiny cells that catch light. Some cells, called rods, help you see when it is dark, but they cannot see colours. Other cells, called cones, work in bright light. You have three kinds of cones. Each kind likes a different part of the light best. Your brain compares what the three kinds are saying, and that is how it makes colour. So colour is really made inside your head!\n\nThat is also why everything looks grey at night. Only the rods are working. Some people's cones work a little differently, so a few colours, like red and green, can look alike to them.",
        keyTakeaways: [
          "Light bounces off things and goes into your eyes.",
          "Cone cells see colour in bright light, and rod cells help you see in the dark.",
          "Your brain compares signals from three kinds of cones to make colour.",
        ],
        didYouKnow:
          "Bees can see a kind of light called ultraviolet that we cannot see. Many flowers have secret ultraviolet patterns that show bees where the sweet nectar is.",
        quiz: {
          question: "Which cells in your eyes help you see colours?",
          choices: ["Rod cells", "Cone cells", "Hair cells"],
          correctIndex: 1,
          explanation:
            "Cone cells work in bright light and come in three kinds. Your brain compares them to make colour.",
        },
        previewQuestion: "Guess: why does everything look grey when it is nearly dark?",
        tryAtHome: {
          title: "Ghost colours",
          materials: ["A sheet of white paper", "A brightly coloured paper shape, such as a red circle", "A clock or timer"],
          steps: [
            "Put the coloured shape on a table in good light.",
            "Stare at the middle of the shape for 30 seconds. Try not to move your eyes.",
            "Quickly look at the white paper. What colour is the ghost shape you see? Try again with a different colour.",
          ],
        },
      },
      explorer: {
        title: "Three cones and a comparing brain",
        dek: "Your eyes measure light with three kinds of cones, and your brain turns their differences into colour.",
        body: "Light enters your eye through the cornea, the clear dome at the front, then passes the pupil and is focused by the lens onto the retina at the back. The retina holds two kinds of light-sensing cells. Rods, around 120 million of them in each eye, are very sensitive and handle dim light, but all rods respond the same way, so they cannot tell colours apart. Cones, about 6 million per eye, need brighter light and are packed most tightly in a small central spot called the fovea.\n\nMost people have three types of cones. They are often called blue, green and red cones, but a better description is short, medium and long wavelength cones. Each type responds to a wide range of light, and the medium and long ranges overlap a lot. One cone on its own cannot tell you the colour. The trick is comparison.\n\nNerve cells in the retina and brain compare the cones in pairs. One channel weighs red against green. Another weighs blue against yellow. A third measures light against dark. This idea is called opponent processing, and you can test it with afterimages. Stare at a red shape and the red-detecting side of the channel gets tired. Look at white paper and the balance tips the other way, so you see a greenish ghost.\n\nAbout 1 in 12 boys and 1 in 200 girls of Northern European ancestry have red–green colour vision deficiency, though rates vary between populations. Their medium and long cones respond more alike, so some colour pairs blur together.",
        keyTakeaways: [
          "Rods handle dim light without colour, and cones handle bright light and colour.",
          "Three cone types with overlapping ranges send signals that the brain compares.",
          "Afterimages reveal opponent channels: red against green, blue against yellow.",
        ],
        didYouKnow:
          "Red–green colour vision deficiency is much more common in boys because the genes for the medium and long cones sit on the X chromosome, and boys have only one X.",
        quiz: {
          question: "After staring at a red shape, what colour is the afterimage on white paper?",
          choices: ["Greenish", "Bright red", "Black"],
          correctIndex: 0,
          explanation:
            "The red side of the red–green channel tires, so the balance tips toward green when you look at white.",
        },
        previewQuestion: "If each cone sees a broad range of light, how does your brain pick out one colour?",
        tryAtHome: {
          title: "Make a Newton colour-mixing top",
          materials: [
            "A circle of white card about 10 centimetres across",
            "Coloured pens or pencils",
            "A short pencil",
            "An adult to make the hole",
          ],
          steps: [
            "Divide the card circle into seven slices like a pizza. Colour them red, orange, yellow, green, blue, indigo and violet.",
            "Ask an adult to poke a small hole in the exact centre, then push the pencil through so the point sticks out a little underneath.",
            "Spin the top on a table and watch. The colours blur into a pale, greyish white.",
            "Try a top with only two colours, such as half blue and half yellow. What colour appears when it spins?",
          ],
        },
      },
      adult: {
        title: "Your brain, not your eyes, decides what colour things are",
        dek: "Cones measure light, but colour is the brain's best guess, shaped by context, lighting, and your own genes.",
        body: "Colour vision begins with a measurement. Light reflected from a surface reaches the retina, where three classes of cone cells absorb it. Short-wavelength cones respond most to violet-blue light, medium-wavelength cones to green, and long-wavelength cones to yellow-green, despite their popular name of red cones. Their sensitivities overlap heavily, so each cone only reports how much light it caught. It cannot tell the difference between a little light at its favourite wavelength and a lot of light at a less favoured one. Colour exists only after the signals are compared.\n\nThat comparison starts in the retina. Neural circuits subtract one cone signal from another, producing opponent channels: red versus green, blue versus yellow, and light versus dark. Opponency explains why nobody sees a reddish green or a bluish yellow, and why staring at a colour leaves an afterimage in its opposite. At night, cones fall silent and rods take over. Rods come in a single type, so they report brightness only, which is why a moonlit garden looks grey and why red flowers turn dark before blue ones as dusk falls.\n\nBecause the genes for the medium and long cone pigments sit on the X chromosome, red–green colour vision deficiency is common in men, about 1 in 12 among people of Northern European ancestry, against roughly 1 in 200 women. Reported rates are lower in many other populations. Most affected people see a rich range of colours but confuse particular pairs. Simple tests and phone settings can flag it, which helps with things like reading maps, charts, or cooked meat.\n\nThe brain also corrects for lighting. A white shirt looks white under orange lamps and in blue shade, because the visual system estimates the light source and discounts it. This colour constancy usually works without our noticing. In February 2015 a photo of a dress broke it in public. The dress was actually blue and black, yet many people saw white and gold. One leading explanation is that viewers who assumed the dress stood in bluish shade subtracted the blue and saw white, while those who assumed warm artificial light saw it as it was. Your colour world is an interpretation, built fast and usually well.",
        keyTakeaways: [
          "Three overlapping cone types measure light, and the brain compares their signals to create colour.",
          "Opponent channels explain afterimages, and rods explain colourless night vision.",
          "The brain adjusts colour for assumed lighting, which is why the 2015 dress split viewers.",
        ],
        didYouKnow:
          "Some people may carry four kinds of cone pigment, and a 2010 study found one woman who could tell apart colour mixtures that looked identical to others. True four-colour vision appears to be extremely rare.",
        quiz: {
          question: "Why did people disagree about the colours of the 2015 dress photo?",
          choices: [
            "Some phone screens showed different pixels",
            "Some viewers were colour-blind without knowing it",
            "Viewers' brains assumed different lighting and corrected for it differently",
          ],
          correctIndex: 2,
          explanation:
            "Colour constancy subtracts the light you assume is falling on a scene. Different assumptions about the lighting led to different colours.",
        },
        previewQuestion: "Why can the same photo look blue and black to one person and white and gold to another?",
      },
      deep_dive: {
        title: "Trichromacy, opponency, and the mantis shrimp puzzle",
        dek: "Colour is computed in stages, from cone absorption to cortical interpretation, and comparisons across species show there is more than one way to do it.",
        body: "Two nineteenth-century theories turned out to describe different stages of the same system. Thomas Young and Hermann von Helmholtz argued that three receptor types could account for colour matching, and Ewald Hering argued that colour appearance is organised in opposing pairs. Both were right. In humans the S, M and L cone opsins peak at roughly 420, 530 and 560 nanometres. The M and L curves overlap so much that their peaks are only about 30 nanometres apart. By the principle of univariance, a single cone's output confounds wavelength with intensity. Colour can only be recovered by comparing cones, which is why any light can be matched by a suitable mix of three primaries, and why physically different spectra, called metamers, can look identical.\n\nComparison begins in the retina. Midget ganglion cells, fed largely by the fovea, carry signals that contrast L and M cones, and small bistratified cells carry a signal that sets S cones against a combination of L and M. These pathways project through the lateral geniculate nucleus to the visual cortex, where colour is combined with shape, context and memory. The cardinal axes measured in the retina do not map neatly onto Hering's perceptual red–green and blue–yellow pairs, and how the brain gets from one to the other is still worked on. Afterimages show the adaptation at work. Prolonged stimulation lowers the gain of one side of an opponent channel, so a neutral surface afterwards reads as its opposite.\n\nColour constancy is the system's most impressive trick and its most fallible. The brain estimates the illuminant and discounts it, using cues such as the brightest surfaces, the average colour of a scene, and shadows. The 2015 dress photograph was ambiguous between a blue-black dress in warm light and a white-gold dress in bluish shade. Surveys found a stable split between viewers, and several studies suggested that individual assumptions about lighting predict which version a person sees. One proposal linked that to habitual exposure to daylight versus artificial light, but the evidence is modest.\n\nThe genetics add variation. The L and M opsin genes sit side by side on the X chromosome and recombine easily, producing hybrid genes and deficiencies. Red–green deficiency affects about 8 per cent of men and 0.5 per cent of women of Northern European ancestry, with lower figures reported in many other groups. Women who carry two different L variants could in principle have four cone types, and a 2010 study by Gabriele Jordan and colleagues identified one woman who behaved as a functional tetrachromat. How common that is remains uncertain.\n\nOther animals show that more receptors do not simply mean better colour vision. Honeybees are trichromats shifted toward ultraviolet, blue and green, so many flowers carry ultraviolet patterns invisible to us. Mantis shrimps have around a dozen photoreceptor types for colour, yet a 2014 study by Hanne Thoen and colleagues found they were poor at telling apart closely spaced wavelengths, worse than humans and bees. The authors proposed that mantis shrimps may recognise colours quickly by which receptor fires, rather than by fine comparison. That interpretation fits the data but is still debated.",
        keyTakeaways: [
          "Three overlapping cone types start colour vision, and opponent circuits in the retina and brain turn their outputs into colour.",
          "Colour constancy estimates the lighting and discounts it, which makes ambiguous images like the dress split viewers.",
          "Genes, sex and species change colour vision, and more photoreceptor types do not guarantee finer discrimination.",
        ],
        didYouKnow:
          "Two lights with completely different spectra can look identical to you. Such pairs are called metamers, and screens rely on them to fake every colour with just red, green and blue pixels.",
        quiz: {
          question: "What did the 2014 mantis shrimp experiments suggest?",
          choices: [
            "Mantis shrimps see fine colour differences far better than humans",
            "Despite many photoreceptor types, mantis shrimps are poor at telling close colours apart",
            "Mantis shrimps cannot see colour at all",
          ],
          correctIndex: 1,
          explanation:
            "In tests they struggled with wavelengths that humans can easily separate, which hints they may use their receptors in a different way.",
        },
        previewQuestion: "If each cone only counts light, where does the experience of red come from?",
        openQuestions: [
          "How exactly does the brain turn retinal cone-opponent signals into the red–green and blue–yellow colours we perceive?",
          "How common is functional four-colour vision in women who carry four cone pigments?",
          "Do mantis shrimps really recognise colours by receptor pattern rather than by comparison, and what do they gain from it?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Mắt chúng ta nhìn thấy màu sắc như thế nào?",
        dek: "Đôi mắt đón lấy ánh sáng, còn bộ não biến ánh sáng ấy thành mọi màu sắc mình thấy.",
        body: "Con nhìn quanh xem nào. Quả táo đỏ, chiếc lá xanh, cây bút chì vàng. Làm sao mắt mình biết màu nào là màu nào? Mọi chuyện bắt đầu từ ánh sáng. Ánh sáng chiếu vào đồ vật, nảy ra rồi bay vào mắt mình, đi qua lớp trong suốt phía trước và một thấu kính nhỏ phía sau.\n\nỞ đáy mỗi con mắt có một lớp mỏng gọi là võng mạc. Lớp này chứa rất nhiều tế bào tí hon chuyên bắt ánh sáng. Có những tế bào tên là tế bào hình que, giúp mình nhìn khi trời tối, nhưng chúng không thấy được màu. Còn tế bào hình nón thì làm việc khi trời sáng. Mình có ba loại tế bào hình nón, mỗi loại thích một phần khác nhau của ánh sáng. Bộ não so sánh xem ba loại ấy báo về những gì, và thế là màu sắc ra đời. Vậy là màu sắc thật ra được tạo ra ngay trong đầu mình đấy!\n\nCũng vì vậy mà ban đêm mọi thứ trông xám xịt. Lúc đó chỉ còn tế bào hình que làm việc. Có những người mà tế bào hình nón hoạt động hơi khác, nên vài màu như đỏ và xanh lá trông gần giống nhau.",
        keyTakeaways: [
          "Ánh sáng nảy ra từ đồ vật rồi đi vào mắt mình.",
          "Tế bào hình nón thấy màu khi trời sáng, tế bào hình que giúp mình nhìn trong bóng tối.",
          "Bộ não so sánh tín hiệu từ ba loại tế bào hình nón để tạo ra màu sắc.",
        ],
        didYouKnow:
          "Ong nhìn thấy được một loại ánh sáng gọi là tia cực tím mà mình không thấy. Nhiều bông hoa có những hoa văn cực tím bí mật, chỉ cho ong biết mật ngọt nằm ở đâu.",
        quiz: {
          question: "Tế bào nào trong mắt giúp mình thấy màu sắc?",
          choices: ["Tế bào hình que", "Tế bào hình nón", "Tế bào lông"],
          correctIndex: 1,
          explanation:
            "Tế bào hình nón làm việc khi trời sáng và có ba loại. Bộ não so sánh chúng để tạo ra màu sắc.",
        },
        previewQuestion: "Đoán xem: vì sao lúc trời nhá nhem mọi thứ trông xám xịt?",
        tryAtHome: {
          title: "Bóng ma màu sắc",
          materials: ["Một tờ giấy trắng", "Một hình cắt bằng giấy màu thật tươi, ví dụ hình tròn màu đỏ", "Đồng hồ hoặc điện thoại để bấm giờ"],
          steps: [
            "Đặt hình giấy màu lên bàn, ở chỗ có đủ ánh sáng.",
            "Nhìn chằm chằm vào giữa hình trong 30 giây. Cố gắng đừng đảo mắt nhé.",
            "Nhanh chóng nhìn sang tờ giấy trắng. Con thấy cái bóng ma có màu gì? Thử lại với một màu khác xem sao.",
          ],
        },
      },
      explorer: {
        title: "Ba loại tế bào nón và một bộ não biết so sánh",
        dek: "Mắt đo ánh sáng bằng ba loại tế bào hình nón, còn não biến sự khác biệt giữa chúng thành màu sắc.",
        body: "Ánh sáng đi vào mắt qua giác mạc, lớp vòm trong suốt ở phía trước, rồi qua con ngươi và được thủy tinh thể hội tụ lên võng mạc ở đáy mắt. Võng mạc có hai loại tế bào cảm quang. Tế bào hình que, khoảng 120 triệu tế bào ở mỗi mắt, rất nhạy và lo phần ánh sáng yếu, nhưng tế bào que nào cũng phản ứng giống nhau nên không phân biệt được màu. Tế bào hình nón, khoảng 6 triệu ở mỗi mắt, cần ánh sáng mạnh hơn và tập trung dày nhất ở một điểm nhỏ chính giữa gọi là hố trung tâm.\n\nPhần lớn mọi người có ba loại tế bào nón. Người ta hay gọi chúng là nón xanh lam, nón xanh lục và nón đỏ, nhưng gọi chính xác hơn là nón bước sóng ngắn, trung bình và dài. Mỗi loại đáp ứng với cả một dải ánh sáng rộng, và dải của nón trung bình với nón dài chồng lên nhau rất nhiều. Một tế bào nón đứng riêng thì không thể cho biết màu. Bí quyết nằm ở sự so sánh.\n\nCác tế bào thần kinh ở võng mạc và não so sánh tín hiệu của các tế bào nón theo từng cặp. Một kênh cân đỏ với lục. Một kênh khác cân lam với vàng. Kênh thứ ba đo sáng với tối. Ý tưởng này gọi là cơ chế đối màu, và con có thể tự kiểm chứng bằng dư ảnh. Nhìn chằm chằm vào một hình màu đỏ, phía nhận màu đỏ của kênh sẽ mỏi. Nhìn sang tờ giấy trắng, cán cân lệch về phía bên kia, và con thấy một bóng ma màu xanh lục.\n\nKhoảng 1 trên 12 bạn nam và 1 trên 200 bạn nữ gốc Bắc Âu bị rối loạn sắc giác đỏ – lục, dù tỷ lệ này khác nhau giữa các cộng đồng. Ở họ, nón trung bình và nón dài phản ứng giống nhau hơn, nên một số cặp màu trông lẫn vào nhau.",
        keyTakeaways: [
          "Tế bào hình que lo ánh sáng yếu và không thấy màu, còn tế bào hình nón lo ánh sáng mạnh và màu sắc.",
          "Ba loại tế bào nón có dải nhạy chồng lấn nhau gửi tín hiệu để não so sánh.",
          "Dư ảnh cho thấy các kênh đối màu: đỏ với lục, lam với vàng.",
        ],
        didYouKnow:
          "Rối loạn sắc giác đỏ – lục gặp ở con trai nhiều hơn hẳn, vì gen của nón trung bình và nón dài nằm trên nhiễm sắc thể X, mà con trai chỉ có một nhiễm sắc thể X.",
        quiz: {
          question: "Sau khi nhìn chằm chằm vào một hình màu đỏ, dư ảnh trên giấy trắng có màu gì?",
          choices: ["Hơi xanh lục", "Đỏ tươi", "Đen"],
          correctIndex: 0,
          explanation:
            "Phía màu đỏ của kênh đỏ – lục bị mỏi, nên khi nhìn sang nền trắng, cán cân nghiêng về màu lục.",
        },
        previewQuestion: "Nếu mỗi tế bào nón nhận cả một dải ánh sáng rộng, làm sao não chọn ra được một màu?",
        tryAtHome: {
          title: "Làm con quay trộn màu của Newton",
          materials: [
            "Một hình tròn bằng bìa trắng, đường kính khoảng 10 xăng-ti-mét",
            "Bút màu hoặc bút chì màu",
            "Một cây bút chì ngắn",
            "Một người lớn giúp đục lỗ",
          ],
          steps: [
            "Chia hình tròn thành bảy phần như cắt bánh pizza. Tô lần lượt đỏ, cam, vàng, lục, lam, chàm, tím.",
            "Nhờ người lớn đục một lỗ nhỏ đúng tâm hình tròn, rồi xỏ bút chì qua sao cho đầu bút nhô ra một chút ở mặt dưới.",
            "Xoay con quay trên mặt bàn và quan sát. Các màu hòa vào nhau thành một màu trắng nhạt ngả xám.",
            "Thử làm một con quay chỉ có hai màu, nửa xanh lam nửa vàng. Khi quay, con thấy màu gì?",
          ],
        },
      },
      adult: {
        title: "Não chứ không phải mắt quyết định đồ vật có màu gì",
        dek: "Tế bào nón đo ánh sáng, nhưng màu sắc là phỏng đoán tốt nhất của não, chịu ảnh hưởng của bối cảnh, ánh sáng và cả gen của mỗi người.",
        body: "Thị giác màu bắt đầu bằng một phép đo. Ánh sáng phản chiếu từ bề mặt đồ vật đến võng mạc, nơi ba loại tế bào nón hấp thụ nó. Nón bước sóng ngắn nhạy nhất với ánh sáng tím lam, nón bước sóng trung bình với ánh sáng lục, còn nón bước sóng dài nhạy nhất với vàng lục, dù hay được gọi là nón đỏ. Độ nhạy của chúng chồng lấn nhau rất nhiều, nên mỗi tế bào nón chỉ báo được nó bắt được bao nhiêu ánh sáng. Nó không phân biệt được một chút ánh sáng ở bước sóng nó ưa nhất với thật nhiều ánh sáng ở bước sóng nó kém ưa hơn. Màu sắc chỉ xuất hiện sau khi các tín hiệu được đem ra so sánh.\n\nPhép so sánh ấy bắt đầu ngay trong võng mạc. Các mạch thần kinh lấy tín hiệu của loại nón này trừ đi tín hiệu của loại nón kia, tạo ra các kênh đối màu: đỏ với lục, lam với vàng, sáng với tối. Cơ chế đối màu giải thích vì sao không ai thấy được một màu \"đỏ pha lục\" hay \"lam pha vàng\", và vì sao nhìn lâu một màu sẽ để lại dư ảnh mang màu đối lập. Về đêm, tế bào nón im lặng và tế bào que tiếp quản. Tế bào que chỉ có một loại, nên chúng chỉ báo được độ sáng tối. Vì thế khu vườn dưới trăng trông xám bạc, và lúc chạng vạng hoa đỏ sẫm lại trước hoa xanh.\n\nVì gen của sắc tố nón trung bình và nón dài nằm trên nhiễm sắc thể X, rối loạn sắc giác đỏ – lục khá phổ biến ở nam giới, khoảng 1 trên 12 người ở các cộng đồng gốc Bắc Âu, so với chừng 1 trên 200 ở nữ giới. Nhiều cộng đồng khác ghi nhận tỷ lệ thấp hơn. Phần lớn người bị rối loạn sắc giác vẫn thấy rất nhiều màu, chỉ nhầm lẫn một số cặp màu nhất định. Các bài kiểm tra đơn giản và cài đặt trên điện thoại có thể giúp phát hiện, rất có ích khi đọc bản đồ, biểu đồ hay xem thịt đã chín chưa.\n\nNão còn hiệu chỉnh theo ánh sáng. Chiếc áo sơ mi trắng vẫn trông trắng dưới đèn vàng lẫn trong bóng râm ngả xanh, vì hệ thị giác ước lượng nguồn sáng rồi trừ nó đi. Khả năng hằng định màu này thường diễn ra mà ta không hề hay biết. Tháng 2 năm 2015, bức ảnh một chiếc váy đã làm nó lộ ra trước công chúng. Chiếc váy thật ra màu xanh đen, vậy mà rất nhiều người lại thấy trắng vàng. Một cách giải thích được nhiều người ủng hộ là: ai ngầm cho rằng chiếc váy đứng trong bóng râm xanh sẽ trừ bớt màu xanh và thấy trắng, còn ai cho rằng nó đang dưới đèn vàng ấm thì thấy đúng màu thật. Thế giới màu sắc của mỗi người là một bản diễn giải, được dựng lên rất nhanh và thường là rất khéo.",
        keyTakeaways: [
          "Ba loại tế bào nón có độ nhạy chồng lấn đo ánh sáng, rồi não so sánh tín hiệu của chúng để tạo ra màu.",
          "Cơ chế đối màu giải thích dư ảnh, còn tế bào que giải thích vì sao ban đêm ta không thấy màu.",
          "Não hiệu chỉnh màu theo nguồn sáng mà nó phỏng đoán, nên chiếc váy năm 2015 khiến người xem chia làm hai phe.",
        ],
        didYouKnow:
          "Một số người có thể mang tới bốn loại sắc tố nón. Một nghiên cứu năm 2010 đã tìm ra một phụ nữ phân biệt được những hỗn hợp màu mà người khác thấy giống hệt nhau. Thị giác bốn màu thực thụ có vẻ cực kỳ hiếm.",
        quiz: {
          question: "Vì sao mọi người bất đồng về màu chiếc váy trong bức ảnh năm 2015?",
          choices: [
            "Màn hình điện thoại của mỗi người hiển thị điểm ảnh khác nhau",
            "Một số người xem bị mù màu mà không biết",
            "Não của mỗi người phỏng đoán nguồn sáng khác nhau nên hiệu chỉnh màu khác nhau",
          ],
          correctIndex: 2,
          explanation:
            "Khả năng hằng định màu trừ đi thứ ánh sáng mà ta cho là đang chiếu lên cảnh vật. Phỏng đoán khác nhau về ánh sáng dẫn tới màu sắc khác nhau.",
        },
        previewQuestion: "Vì sao cùng một bức ảnh mà người này thấy xanh đen, người kia lại thấy trắng vàng?",
      },
      deep_dive: {
        title: "Thị giác ba màu, cơ chế đối màu và câu đố tôm tít",
        dek: "Màu sắc được tính toán qua nhiều tầng, từ lúc tế bào nón hấp thụ ánh sáng đến lúc vỏ não diễn giải, và so sánh giữa các loài cho thấy có nhiều cách để làm điều đó.",
        body: "Hai lý thuyết từ thế kỷ 19 hóa ra mô tả hai tầng khác nhau của cùng một hệ thống. Thomas Young và Hermann von Helmholtz cho rằng ba loại thụ thể là đủ để giải thích việc pha khớp màu, còn Ewald Hering cho rằng cảm nhận màu được tổ chức thành những cặp đối lập. Cả hai đều đúng. Ở người, sắc tố opsin của nón S, M và L hấp thụ mạnh nhất ở khoảng 420, 530 và 560 nanômét. Đường cong của M và L chồng lấn nhiều đến mức đỉnh của chúng chỉ cách nhau chừng 30 nanômét. Theo nguyên lý đơn biến, tín hiệu ra của một tế bào nón đơn lẻ trộn lẫn bước sóng với cường độ. Màu sắc chỉ có thể được khôi phục bằng cách so sánh các tế bào nón. Đó là lý do mọi ánh sáng đều có thể được pha khớp bằng một hỗn hợp phù hợp của ba màu cơ bản, và vì sao những phổ ánh sáng khác hẳn nhau về vật lý, gọi là cặp đồng sắc dị phổ, lại có thể trông giống hệt nhau.\n\nViệc so sánh bắt đầu ngay ở võng mạc. Các tế bào hạch tí hon, nhận tín hiệu phần lớn từ hố trung tâm, mang tín hiệu đối chọi nón L với nón M, còn các tế bào hạch nhỏ hai tầng mang tín hiệu đặt nón S đối lại với tổ hợp của L và M. Các đường dẫn này đi qua thể gối ngoài lên vỏ não thị giác, nơi màu sắc được kết hợp với hình dạng, bối cảnh và trí nhớ. Các trục cơ bản đo được ở võng mạc không khớp gọn gàng với cặp đỏ – lục và lam – vàng trong cảm nhận theo kiểu Hering, và não đi từ cái này sang cái kia ra sao thì vẫn đang được nghiên cứu. Dư ảnh cho thấy quá trình thích nghi đang diễn ra. Kích thích kéo dài làm giảm độ khuếch đại ở một phía của kênh đối màu, nên một bề mặt trung tính nhìn ngay sau đó sẽ mang màu đối lập.\n\nHằng định màu là ngón nghề ấn tượng nhất của hệ thống, nhưng cũng dễ bị đánh lừa nhất. Não ước lượng nguồn sáng rồi trừ nó đi, dựa vào những manh mối như các bề mặt sáng nhất, màu trung bình của khung cảnh và bóng đổ. Bức ảnh chiếc váy năm 2015 mập mờ giữa một chiếc váy xanh đen dưới ánh sáng ấm và một chiếc váy trắng vàng trong bóng râm xanh. Các khảo sát cho thấy người xem chia thành hai phe khá ổn định, và một số nghiên cứu gợi ý rằng phỏng đoán riêng của mỗi người về ánh sáng dự báo được họ sẽ thấy phiên bản nào. Có ý kiến gắn điều này với thói quen tiếp xúc nhiều với ánh sáng ban ngày hay ánh đèn, nhưng bằng chứng còn khiêm tốn.\n\nDi truyền tạo thêm sự đa dạng. Gen opsin L và M nằm cạnh nhau trên nhiễm sắc thể X và dễ tái tổ hợp, sinh ra các gen lai và các dạng rối loạn sắc giác. Rối loạn sắc giác đỏ – lục gặp ở khoảng 8 phần trăm nam giới và 0,5 phần trăm nữ giới gốc Bắc Âu, với tỷ lệ thấp hơn ở nhiều nhóm dân cư khác. Về lý thuyết, những phụ nữ mang hai biến thể L khác nhau có thể có bốn loại tế bào nón, và năm 2010 nhóm của Gabriele Jordan đã xác định được một phụ nữ hành xử như người nhìn bốn màu thực thụ. Trường hợp này phổ biến đến đâu thì vẫn chưa rõ.\n\nCác loài vật khác cho thấy có nhiều thụ thể hơn không đồng nghĩa với nhìn màu giỏi hơn. Ong mật nhìn ba màu nhưng lệch về phía cực tím, lam và lục, nên nhiều bông hoa mang hoa văn cực tím mà ta không thấy. Tôm tít có khoảng một chục loại tế bào cảm quang dành cho màu, vậy mà một nghiên cứu năm 2014 của Hanne Thoen và cộng sự lại thấy chúng phân biệt kém những bước sóng nằm sát nhau, kém hơn cả người và ong. Nhóm tác giả cho rằng tôm tít có thể nhận ra màu thật nhanh dựa vào việc loại thụ thể nào phát tín hiệu, thay vì so sánh tinh tế. Cách giải thích này khớp với dữ liệu nhưng vẫn còn tranh luận.",
        keyTakeaways: [
          "Ba loại tế bào nón có độ nhạy chồng lấn khởi đầu thị giác màu, rồi các mạch đối màu ở võng mạc và não biến tín hiệu của chúng thành màu sắc.",
          "Hằng định màu ước lượng nguồn sáng rồi trừ nó đi, nên những bức ảnh mập mờ như chiếc váy khiến người xem chia phe.",
          "Gen, giới tính và loài làm thị giác màu khác nhau, và có nhiều loại thụ thể hơn chưa chắc đã phân biệt màu tinh hơn.",
        ],
        didYouKnow:
          "Hai nguồn sáng có phổ khác hẳn nhau vẫn có thể trông giống hệt nhau trong mắt ta. Chúng được gọi là cặp đồng sắc dị phổ, và màn hình dựa vào chúng để giả lập mọi màu chỉ bằng các điểm ảnh đỏ, lục và lam.",
        quiz: {
          question: "Các thí nghiệm năm 2014 trên tôm tít gợi ý điều gì?",
          choices: [
            "Tôm tít phân biệt những khác biệt màu nhỏ giỏi hơn người rất nhiều",
            "Dù có nhiều loại tế bào cảm quang, tôm tít lại kém trong việc phân biệt các màu gần nhau",
            "Tôm tít hoàn toàn không nhìn thấy màu",
          ],
          correctIndex: 1,
          explanation:
            "Trong thí nghiệm, chúng gặp khó với những bước sóng mà người dễ dàng tách bạch, gợi ý rằng chúng dùng thụ thể theo một cách khác.",
        },
        previewQuestion: "Nếu mỗi tế bào nón chỉ đếm ánh sáng, thì cảm giác về màu đỏ từ đâu mà có?",
        openQuestions: [
          "Chính xác thì não biến tín hiệu đối màu của tế bào nón ở võng mạc thành những màu đỏ – lục và lam – vàng mà ta cảm nhận như thế nào?",
          "Thị giác bốn màu thực thụ phổ biến đến đâu ở những phụ nữ mang bốn loại sắc tố nón?",
          "Tôm tít có thật sự nhận ra màu dựa vào kiểu thụ thể phát tín hiệu thay vì so sánh không, và chúng được lợi gì từ cách đó?",
        ],
      },
    },
  },
});
