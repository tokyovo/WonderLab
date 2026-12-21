import { defineTopic, svg } from "../define.ts";

export const whyDoKnucklesCrack = defineTopic({
  slug: "why-do-knuckles-crack",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<rect x="52" y="162" width="52" height="38" rx="6" fill="#E07A5F"/>
     <rect x="30" y="104" width="96" height="70" rx="22" fill="#F4A261"/>
     <rect x="30" y="80" width="25" height="44" rx="12" fill="#F4A261" stroke="#E07A5F" stroke-width="2.5"/>
     <rect x="54" y="76" width="25" height="48" rx="12" fill="#F4A261" stroke="#E07A5F" stroke-width="2.5"/>
     <rect x="78" y="78" width="25" height="46" rx="12" fill="#F4A261" stroke="#E07A5F" stroke-width="2.5"/>
     <rect x="102" y="84" width="24" height="40" rx="12" fill="#F4A261" stroke="#E07A5F" stroke-width="2.5"/>
     <path d="M36 140 Q62 128 96 136" stroke="#E07A5F" stroke-width="12" stroke-linecap="round" fill="none"/>
     <circle cx="66" cy="84" r="11" fill="none" stroke="#F6C453" stroke-width="3.5"/>
     <line x1="66" y1="73" x2="200" y2="29" stroke="#2B2D42" stroke-width="2" opacity="0.35"/>
     <line x1="66" y1="95" x2="200" y2="171" stroke="#2B2D42" stroke-width="2" opacity="0.35"/>
     <circle cx="220" cy="100" r="72" fill="#F4F1EA" stroke="#2B2D42" stroke-width="5"/>
     <ellipse cx="232" cy="100" rx="44" ry="34" fill="#8FCBEF" opacity="0.7" stroke="#277DA1" stroke-width="3"/>
     <path d="M156 86 L190 86 C214 74 230 88 228 100 C230 112 214 126 190 114 L156 114 Z" fill="#F4E1C1" stroke="#C9844A" stroke-width="2.5" stroke-linejoin="round"/>
     <path d="M286 84 L242 82 Q254 100 242 118 L286 116 Z" fill="#F4E1C1" stroke="#C9844A" stroke-width="2.5" stroke-linejoin="round"/>
     <path d="M214 82 C226 88 228 112 214 118" stroke="#81B29A" stroke-width="4" stroke-linecap="round" fill="none"/>
     <path d="M246 84 Q256 100 246 116" stroke="#81B29A" stroke-width="4" stroke-linecap="round" fill="none"/>
     <circle cx="237" cy="100" r="8" fill="#F4F1EA" stroke="#1B6CA8" stroke-width="2"/>
     <circle cx="234.5" cy="97.5" r="2.2" fill="#1B6CA8" opacity="0.35"/>
     <circle cx="236" cy="76" r="3" fill="#F4F1EA" stroke="#1B6CA8" stroke-width="1.5"/>
     <circle cx="230" cy="124" r="2.5" fill="#F4F1EA" stroke="#1B6CA8" stroke-width="1.5"/>
     <path d="M232 54 L232 44 M258 60 L265 52 M206 60 L199 52 M232 146 L232 156 M258 140 L265 148 M206 140 L199 148" stroke="#E56B6F" stroke-width="4" stroke-linecap="round"/>
     <path d="M276 18 L282 30 L294 24 L290 36 L302 40 L290 44 L294 56 L282 50 L276 62 L270 50 L258 56 L262 44 L250 40 L262 36 L258 24 L270 30 Z" fill="#F6C453"/>`,
    "#3D5A80",
  ),
  relatedSlugs: ["why-popcorn-pops", "why-did-lake-nyos-explode", "why-we-get-goosebumps"],
  vocabulary: [
    {
      id: "synovial-joint",
      term: { en: "synovial joint", vi: "khớp hoạt dịch" },
      explanation: {
        en: "A movable joint, like a knuckle, where two bone ends sit inside a sealed capsule filled with slippery fluid.",
        vi: "Loại khớp cử động được, như khớp ngón tay, nơi hai đầu xương nằm trong một bao kín chứa đầy chất dịch trơn.",
      },
    },
    {
      id: "synovial-fluid",
      term: { en: "synovial fluid", vi: "dịch khớp" },
      explanation: {
        en: "The thick, slippery liquid inside a joint. It lets cartilage glide and carries dissolved gases.",
        vi: "Chất lỏng sánh và trơn bên trong khớp. Nó giúp sụn trượt êm và có hòa tan sẵn một ít khí.",
      },
    },
    {
      id: "joint-capsule",
      term: { en: "joint capsule", vi: "bao khớp" },
      explanation: {
        en: "A tough sleeve of tissue that wraps a joint and seals the fluid inside.",
        vi: "Lớp mô dai bọc quanh khớp như một chiếc túi, giữ kín dịch khớp bên trong.",
      },
    },
    {
      id: "cavitation",
      term: { en: "cavitation", vi: "hiện tượng tạo hốc khí" },
      explanation: {
        en: "The sudden formation of a gas or vapour pocket in a liquid when its pressure drops low enough.",
        vi: "Sự hình thành đột ngột một túi khí hay hơi bên trong chất lỏng khi áp suất của nó tụt xuống đủ thấp.",
      },
    },
    {
      id: "refractory-period",
      term: { en: "refractory period", vi: "thời gian trơ" },
      explanation: {
        en: "The wait before a joint can crack again. For a knuckle it is commonly cited as around 20 minutes.",
        vi: "Khoảng thời gian phải chờ trước khi khớp kêu lại được. Với khớp ngón tay, con số hay được nhắc là khoảng 20 phút.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Cracking your knuckles gives you arthritis.",
      reality:
        "Studies comparing people who crack their knuckles with people who do not have found no link with arthritis in the hands. One doctor cracked the knuckles of only one hand for about 60 years and found no difference. Pain or swelling in a joint is a different matter and is worth a doctor's visit.",
    },
    vi: {
      myth: "Bẻ khớp ngón tay sẽ gây viêm khớp.",
      reality:
        "Các nghiên cứu so sánh người hay bẻ khớp với người không bẻ đều chưa thấy mối liên hệ nào với viêm khớp bàn tay. Một bác sĩ đã bẻ khớp chỉ một bên tay suốt khoảng 60 năm và không thấy hai tay khác gì nhau. Còn khớp đau hay sưng thì lại là chuyện khác, nên đi khám.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what makes the pop when a knuckle cracks?",
      choices: [
        "Two bones knocking together",
        "A gas bubble in the fluid inside the joint",
        "A tiny bit of bone breaking",
      ],
      correctIndex: 1,
      explanation:
        "Pulling the joint apart drops the pressure in its fluid and a gas cavity appears. Scientists still debate whether the sound comes from the cavity forming or partly collapsing.",
    },
    vi: {
      question: "Đoán trước: tiếng rắc khi bẻ khớp ngón tay từ đâu mà ra?",
      choices: [
        "Hai đầu xương va vào nhau",
        "Một bọt khí trong chất dịch bên trong khớp",
        "Một mẩu xương nhỏ bị gãy",
      ],
      correctIndex: 1,
      explanation:
        "Khi khớp bị kéo giãn, áp suất trong dịch khớp tụt xuống và một hốc khí xuất hiện. Các nhà khoa học vẫn tranh luận tiếng kêu sinh ra lúc hốc khí hình thành hay lúc nó xẹp đi một phần.",
    },
  },
  coReadPrompts: {
    en: [
      "Have you ever heard a joint pop on its own when you stretched? Where was it?",
      "Why do you think the same knuckle cannot crack again straight away?",
      "How could someone test whether knuckle cracking causes arthritis?",
    ],
    vi: [
      "Con đã bao giờ nghe khớp mình tự kêu “rắc” khi vươn vai chưa? Ở chỗ nào?",
      "Theo con, vì sao cùng một khớp ngón tay lại không kêu lại được ngay?",
      "Làm thế nào để kiểm tra xem bẻ khớp tay có gây viêm khớp hay không?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do knuckles crack?",
        dek: "The pop comes from a gas bubble appearing in the slippery liquid inside a finger joint.",
        body: "Some people bend or pull their fingers and, pop, their knuckles crack. What is going on in there?\n\nYour knuckles are joints, the places where two bones meet so your fingers can bend. Each knuckle is wrapped in a little bag called a capsule. Inside the bag is a slippery liquid that helps the bones glide, a bit like oil in a bike chain. That liquid has gas hidden in it, the way fizzy water hides its bubbles until you open the bottle.\n\nWhen a finger is pulled or bent hard, the bag stretches and there is suddenly more room inside. A gas bubble appears very fast, and you hear a pop. Scientists are still arguing about whether the sound comes from the bubble forming or from part of it collapsing. After a crack, the same knuckle usually cannot pop again for around 20 minutes.\n\nMany people think cracking knuckles makes joints sore when you grow old. Studies have not found that. Still, never pull on someone else's fingers, and if a joint hurts or swells, tell a grown-up.",
        keyTakeaways: [
          "Each knuckle is a joint wrapped in a bag of slippery liquid.",
          "Pulling the joint makes a gas bubble appear in the liquid, and that makes the pop.",
          "Cracking knuckles has not been shown to cause sore joints, but a joint that hurts needs a grown-up's help.",
        ],
        didYouKnow:
          "Each of your hands has 14 finger joints. That is 28 places on two hands that let your fingers bend and wiggle.",
        quiz: {
          question: "What makes the popping sound in a knuckle?",
          choices: [
            "A gas bubble in the joint's slippery liquid",
            "Two bones breaking a tiny bit",
            "Air sneaking in through your skin",
          ],
          correctIndex: 0,
          explanation:
            "The liquid inside the joint holds gas. When the joint is pulled, a bubble appears quickly and makes the pop.",
        },
        previewQuestion: "Guess: is the crack coming from your bones or from something in between them?",
        tryAtHome: {
          title: "The suction cup pop",
          materials: [
            "A suction cup, like the ones on bath toys or soap holders",
            "A smooth window, tile, or mirror",
            "A few drops of water",
          ],
          steps: [
            "Wet the suction cup with a little water and press it flat onto the smooth surface.",
            "Pull it straight back, slowly. Feel how hard it holds on. The water and low pressure under the cup are fighting you.",
            "Keep pulling until it lets go. Pop! Your knuckle joint is a bit like this: two smooth surfaces with liquid between them, held tight until they suddenly separate. This is only a model, so never pull on anyone's fingers.",
          ],
        },
      },
      explorer: {
        title: "The bubble inside your knuckle",
        dek: "Pulling a finger joint drops the pressure inside it, and dissolved gas forms a pocket with a sudden pop.",
        body: "A knuckle is a synovial joint. The rounded end of one bone meets the slightly cupped end of the next, and both are coated in smooth cartilage. A tough sleeve called the joint capsule wraps around them and seals in synovial fluid, a slippery liquid that keeps the cartilage gliding. Like fizzy water, the fluid holds gases dissolved in it.\n\nWhen you pull or bend a knuckle, the capsule stretches and the space inside gets bigger. The fluid cannot expand to fill it, so the pressure inside drops. At first the two wet surfaces cling together. Then they snap apart, and a gas-filled pocket forms in the fluid in a fraction of a second. Scientists call this cavitation. In 2015 a team in Canada filmed a knuckle inside an MRI scanner while it was pulled, and they saw the dark gas pocket appear at the exact moment of the crack. In 2018 two researchers built a mathematical model and argued that the sound fits a bubble partly collapsing instead. Both ideas involve the same bubble, and the debate is not settled.\n\nAfter a crack, you usually have to wait around 20 minutes before that knuckle will pop again. The gas seems to need time to dissolve back into the fluid. And the big worry, arthritis? Studies have not found a link. If a joint hurts, swells, or gets stuck, that is a reason to see a doctor.",
        keyTakeaways: [
          "Knuckles are sealed joints filled with synovial fluid that holds dissolved gas.",
          "Pulling the joint drops the pressure, and a gas cavity forms with a pop.",
          "Scientists still debate whether the sound comes from the cavity forming or partly collapsing.",
        ],
        didYouKnow:
          "Scientists first X-rayed cracking knuckles back in 1947, and they could already see a gas space in the joint after the crack.",
        quiz: {
          question: "Why can't the same knuckle crack again right away?",
          choices: [
            "The bone has to grow back",
            "The skin has to stretch out first",
            "The gas needs time to dissolve back into the joint fluid",
          ],
          correctIndex: 2,
          explanation:
            "After a crack the gas pocket lingers. It takes around 20 minutes for the joint to reset so it can pop again.",
        },
        previewQuestion: "What did scientists see when they watched a knuckle crack inside an MRI scanner?",
        tryAtHome: {
          title: "Make bubbles by lowering pressure",
          materials: [
            "A plastic medicine syringe with no needle, the kind used for children's medicine",
            "A glass of water (fizzy water works even better)",
          ],
          steps: [
            "Suck up a little water so the syringe is about one-third full, then press your fingertip firmly over the tip.",
            "Keep the tip sealed and pull the plunger back hard. Watch tiny bubbles appear in the water as the pressure drops. That is gas coming out of the liquid, like in a pulled knuckle.",
            "Let go of the plunger. It snaps back and the bubbles shrink. Squirt the water into a sink when you are done.",
          ],
        },
      },
      adult: {
        title: "Knuckle cracking: what the pop is and what it is not",
        dek: "The crack comes from a gas cavity in the joint fluid, the exact source of the sound is debated, and the arthritis fear has not held up.",
        body: "The joints at the base of your fingers, the metacarpophalangeal joints, are synovial joints. Two cartilage-covered bone ends sit inside a sealed capsule filled with synovial fluid, which carries dissolved gases. When you pull a finger or bend it backwards, the capsule stretches and the joint space widens. The fluid cannot stretch with it, so its pressure falls. Up to a point the surfaces hold together, then they separate suddenly and a gas cavity appears in the fluid. Physicists call bubbles that form this way, when wet surfaces are pulled apart, tribonucleation.\n\nThe gas pocket has been known for a long time. X-ray studies in 1947 showed a dark space in the joint after a crack. In 1971 a British team proposed that the noise came from bubbles collapsing, and that became the textbook account for decades. In 2015 Greg Kawchuk and colleagues filmed finger joints being pulled inside an MRI scanner. The cavity appeared at the moment of the crack and was still there afterwards, which supported cavity formation rather than collapse as the source of the sound. Then in 2018 Vineeth Chandran Suja and Abdul Barakat published a mathematical model suggesting that a partial collapse of the bubble could produce sound matching real recordings. The two accounts are not entirely opposed, and the question remains open.\n\nThe familiar wait before a knuckle cracks again, commonly put at around 20 minutes, likely reflects the time the gas takes to dissolve back and for the joint to return to its resting state.\n\nThe arthritis worry has been tested. Physician Donald Unger cracked the knuckles of his left hand at least twice a day for about 60 years and left the right hand alone. He found no arthritis in either hand and no difference between them, a self-experiment that won him an Ig Nobel Prize in 2009. One person proves little, but larger studies, including a 1990 survey of about 300 people and a 2011 study of more than 200 adults, also found no link with hand arthritis. The 1990 study did report more hand swelling and weaker grip among habitual crackers, a finding that has not been firmly confirmed. Painless cracking appears harmless. Pain, swelling, locking, or cracking after an injury is worth a doctor's look.",
        keyTakeaways: [
          "Pulling a finger joint lowers the fluid pressure and a gas cavity forms with a crack.",
          "MRI evidence favours cavity formation as the sound source, while a 2018 model points to partial collapse.",
          "Studies, including a 60-year one-hand self-experiment, have found no link between knuckle cracking and arthritis.",
        ],
        didYouKnow:
          "The same gas-cavity pop can happen in other joints, including the spine during chiropractic or physiotherapy manipulation.",
        quiz: {
          question: "What did Donald Unger's 60-year self-experiment suggest?",
          choices: [
            "Cracking did not lead to more arthritis in the cracked hand",
            "The cracked hand developed arthritis first",
            "Cracking made the finger bones stronger",
          ],
          correctIndex: 0,
          explanation:
            "Neither hand had arthritis. Larger studies since then have also found no link between cracking and hand arthritis.",
        },
        previewQuestion: "Is the sound of a cracking knuckle a bubble forming or a bubble collapsing?",
      },
      deep_dive: {
        title: "Tribonucleation, MRI, and the long argument over the knuckle crack",
        dek: "Imaging shows a cavity appearing at the crack, a bubble-dynamics model blames partial collapse, and the arthritis question has an unusually clear answer.",
        body: "A metacarpophalangeal joint is a small synovial joint: a convex metacarpal head, a shallow concave base of the proximal phalanx, a thin film of synovial fluid between cartilage surfaces, and a capsule that seals the whole space. Synovial fluid holds dissolved gases. When the joint is distracted, by pulling on the finger, the capsule's volume increases while the nearly incompressible fluid cannot follow, so intra-articular pressure falls well below its resting level. The thin fluid film still bonds the opposing surfaces. When the pulling force exceeds that bond, the surfaces separate abruptly and a cavity nucleates in the fluid. This route to bubble formation, in which surfaces in close contact within a liquid are pulled apart quickly, is called tribonucleation.\n\nThe history of the explanation swings back and forth. In 1947 Roston and Haines X-rayed cracking joints and saw a radiolucent space appear after the crack, and they attributed the sound to the sudden separation itself. In 1971 Unsworth, Dowson, and Wright measured forces and sounds during cracking and proposed that the noise came from the collapse of vapour and gas bubbles. Their work also described a refractory period of roughly 20 minutes before the joint could crack again, the figure still quoted today, though it varies between people and joints. Collapse became the standard textbook account.\n\nIn 2015 Greg Kawchuk and colleagues, writing in PLOS ONE, imaged finger joints with real-time cine MRI while a cable pulled on each finger. The cavity appeared at the moment of the crack and persisted after it. They argued that the sound comes from cavity inception, not collapse, since the bubble was still visibly there. The imaging ran at only a few frames per second, far too slow to resolve an event lasting milliseconds, so it could not show exactly what happened at the moment of sound. In 2018 Vineeth Chandran Suja and Abdul Barakat, in Scientific Reports, modelled the pressure changes and bubble dynamics in the joint. Their model reproduced the amplitude and frequency of recorded cracks if the bubble collapsed only partly, which would leave a remaining bubble consistent with the MRI images. The model also hinted that joint geometry may help explain why some people cannot crack their knuckles at all. Direct measurement inside a living knuckle during the millisecond of the crack has not yet been done, so neither account has won.\n\nThe arthritis question has better data. Physician Donald Unger cracked the knuckles of his left hand at least twice daily for about six decades and spared the right as a control. He reported no arthritis in either hand and won the 2009 Ig Nobel Prize in Medicine for the study. With one participant it is an anecdote, but larger cross-sectional studies agree. Castellanos and Axelrod surveyed about 300 people in 1990 and found no association with hand osteoarthritis, though they reported more hand swelling and lower grip strength among habitual crackers, findings that later work has not firmly confirmed. A 2011 study by deWeber and colleagues of more than 200 adults, using X-rays, found no link between cracking, however frequent or long-term, and hand osteoarthritis. Painless cracking appears benign. Pain, swelling, locking, or noises that begin after an injury are a different matter and deserve medical assessment.",
        keyTakeaways: [
          "Distracting the joint lowers intra-articular pressure until the surfaces separate and a cavity nucleates by tribonucleation.",
          "Real-time MRI supports cavity formation at the crack, while a 2018 model attributes the sound to partial bubble collapse.",
          "Across a decades-long self-experiment and larger cross-sectional studies, no link with hand osteoarthritis has been found.",
        ],
        didYouKnow:
          "The term tribonucleation comes from physics and engineering, where it describes bubbles that form when submerged surfaces in contact are pulled apart quickly.",
        quiz: {
          question: "What did the 2015 real-time MRI study see at the moment of the crack?",
          choices: [
            "A bubble collapsing completely",
            "A gas cavity forming in the joint",
            "Cartilage tearing away from the bone",
          ],
          correctIndex: 1,
          explanation:
            "The cavity appeared as the joint cracked and remained afterwards, which the authors read as evidence for cavity formation.",
        },
        previewQuestion:
          "Can a slow MRI movie and a bubble-physics model both be right about the knuckle crack?",
        openQuestions: [
          "Is the sound produced when the cavity forms, when it partly collapses, or by both events together?",
          "Why can some people crack their knuckles easily while others never can?",
          "Does the audible pop during joint or spinal manipulation matter for the treatment's effects, or is it only noise?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tại sao bẻ ngón tay lại kêu rắc rắc?",
        dek: "Tiếng rắc đến từ một bọt khí xuất hiện trong chất lỏng trơn bên trong khớp ngón tay.",
        body: "Có người gập hay kéo ngón tay một cái là nghe “rắc”. Bên trong ngón tay đã xảy ra chuyện gì nhỉ?\n\nĐốt ngón tay của con có các khớp, là chỗ hai xương gặp nhau để ngón tay co duỗi được. Mỗi khớp được bọc trong một chiếc túi nhỏ gọi là bao khớp. Trong túi có một thứ chất lỏng trơn giúp xương trượt êm, giống như dầu tra xích xe đạp. Chất lỏng ấy giấu sẵn khí bên trong, y như chai nước có ga giấu bọt cho đến lúc mở nắp.\n\nKhi ngón tay bị kéo hay gập mạnh, chiếc túi giãn ra và bên trong bỗng rộng hơn. Một bọt khí hiện ra thật nhanh, và mình nghe tiếng rắc. Các nhà khoa học vẫn còn tranh luận xem tiếng kêu đến từ lúc bọt khí hình thành hay lúc nó xẹp đi một phần. Bẻ xong rồi, phải đợi chừng 20 phút thì khớp ấy mới kêu lại được.\n\nNhiều người nghĩ bẻ tay nhiều thì về già sẽ đau khớp. Các nghiên cứu chưa thấy điều đó. Nhưng con đừng bao giờ kéo ngón tay của người khác nhé, và nếu khớp nào bị đau hay sưng thì hãy nói ngay với người lớn.",
        keyTakeaways: [
          "Mỗi khớp ngón tay được bọc trong một túi chứa chất lỏng trơn.",
          "Kéo khớp làm một bọt khí hiện ra trong chất lỏng, và thế là có tiếng rắc.",
          "Bẻ tay chưa được chứng minh là gây đau khớp, nhưng khớp bị đau thì cần người lớn giúp.",
        ],
        didYouKnow:
          "Mỗi bàn tay của con có 14 khớp ngón. Hai bàn tay là 28 chỗ giúp ngón tay co duỗi, ngọ nguậy.",
        quiz: {
          question: "Tiếng rắc ở khớp ngón tay từ đâu mà có?",
          choices: [
            "Từ một bọt khí trong chất lỏng trơn của khớp",
            "Từ hai đầu xương bị gãy một chút xíu",
            "Từ không khí lọt qua da vào trong",
          ],
          correctIndex: 0,
          explanation:
            "Chất lỏng trong khớp có chứa khí. Khi khớp bị kéo, một bọt khí hiện ra rất nhanh và tạo ra tiếng rắc.",
        },
        previewQuestion: "Đoán xem: tiếng rắc phát ra từ xương, hay từ thứ gì nằm giữa hai đầu xương?",
        tryAtHome: {
          title: "Núm hút kêu “bốp”",
          materials: [
            "Một núm hút cao su, như loại gắn trên đồ chơi nhà tắm hay giá để xà phòng",
            "Một ô cửa kính, viên gạch men hoặc tấm gương nhẵn",
            "Vài giọt nước",
          ],
          steps: [
            "Nhúng ướt núm hút một chút rồi ấn thật phẳng lên mặt nhẵn.",
            "Từ từ kéo thẳng ra. Con thấy nó bám chặt chưa? Lớp nước và áp suất thấp dưới núm hút đang níu lại.",
            "Cứ kéo tiếp cho đến khi nó bật ra. Bốp! Khớp ngón tay cũng hơi giống vậy: hai mặt nhẵn có chất lỏng ở giữa, bám chặt cho tới khi đột ngột tách rời. Đây chỉ là mô hình thôi, nên con đừng kéo ngón tay của ai cả nhé.",
          ],
        },
      },
      explorer: {
        title: "Bọt khí bí ẩn trong khớp ngón tay",
        dek: "Kéo khớp ngón tay làm áp suất bên trong tụt xuống, và khí hòa tan gom lại thành một túi khí kèm tiếng rắc.",
        body: "Khớp ngón tay là một khớp hoạt dịch. Đầu tròn của xương này áp vào đầu hơi lõm của xương kế bên, cả hai đều được phủ một lớp sụn nhẵn. Bao khớp, một lớp mô dai như ống tay áo, bọc quanh và giữ kín dịch khớp, thứ chất lỏng trơn giúp sụn trượt êm. Giống nước có ga, dịch khớp có khí hòa tan bên trong.\n\nKhi ta kéo hay gập khớp ngón tay, bao khớp căng ra và khoảng trống bên trong rộng hơn. Dịch khớp không nở ra theo được, nên áp suất bên trong tụt xuống. Lúc đầu hai mặt ướt còn bám lấy nhau. Rồi chúng bật tách ra, và chỉ trong tích tắc một túi khí hình thành trong dịch. Các nhà khoa học gọi đó là hiện tượng tạo hốc khí. Năm 2015, một nhóm nghiên cứu ở Canada quay phim khớp ngón tay đang bị kéo trong máy chụp cộng hưởng từ (MRI), và thấy túi khí sẫm màu hiện ra đúng lúc có tiếng rắc. Năm 2018, hai nhà nghiên cứu lập một mô hình toán học và cho rằng tiếng kêu khớp hơn với cảnh bọt khí xẹp đi một phần. Cả hai ý tưởng đều nói về cùng một bọt khí, và cuộc tranh luận vẫn chưa ngã ngũ.\n\nBẻ xong, thường phải đợi khoảng 20 phút thì khớp đó mới kêu lại được. Có vẻ khí cần thời gian để hòa tan trở lại vào dịch khớp. Còn nỗi lo viêm khớp thì sao? Các nghiên cứu chưa tìm thấy mối liên hệ nào. Nếu khớp bị đau, sưng hay bị kẹt, đó mới là lúc nên đi khám bác sĩ.",
        keyTakeaways: [
          "Khớp ngón tay là khớp kín chứa dịch khớp, trong dịch có khí hòa tan.",
          "Kéo khớp làm áp suất tụt xuống, và một hốc khí hình thành kèm tiếng rắc.",
          "Các nhà khoa học vẫn tranh luận tiếng kêu đến từ lúc hốc khí hình thành hay lúc nó xẹp một phần.",
        ],
        didYouKnow:
          "Ngay từ năm 1947, các nhà khoa học đã chụp X-quang khớp ngón tay lúc bẻ và thấy một khoảng khí trong khớp sau tiếng rắc.",
        quiz: {
          question: "Vì sao cùng một khớp ngón tay không kêu lại được ngay?",
          choices: [
            "Vì xương cần thời gian mọc lại",
            "Vì da phải giãn ra trước đã",
            "Vì khí cần thời gian hòa tan trở lại vào dịch khớp",
          ],
          correctIndex: 2,
          explanation:
            "Sau tiếng rắc, túi khí vẫn còn lưu lại. Phải mất khoảng 20 phút khớp mới trở lại trạng thái cũ để kêu được lần nữa.",
        },
        previewQuestion: "Các nhà khoa học đã thấy gì khi quan sát khớp ngón tay kêu rắc trong máy MRI?",
        tryAtHome: {
          title: "Tạo bọt khí bằng cách hạ áp suất",
          materials: [
            "Một ống xi lanh nhựa không có kim, loại dùng để cho trẻ uống thuốc",
            "Một cốc nước (nước có ga thì càng rõ)",
          ],
          steps: [
            "Hút một ít nước cho xi lanh đầy khoảng một phần ba, rồi dùng đầu ngón tay bịt chặt đầu xi lanh.",
            "Giữ đầu xi lanh thật kín và kéo mạnh pít-tông ra. Quan sát những bọt khí li ti hiện ra trong nước khi áp suất tụt xuống. Đó là khí thoát ra khỏi chất lỏng, giống như trong khớp ngón tay bị kéo.",
            "Thả tay khỏi pít-tông. Nó bật trở lại và bọt khí co nhỏ đi. Làm xong thì bơm nước vào bồn rửa.",
          ],
        },
      },
      adult: {
        title: "Bẻ khớp ngón tay: tiếng rắc là gì và không phải là gì",
        dek: "Tiếng rắc đến từ một hốc khí trong dịch khớp, nguồn gốc chính xác của âm thanh vẫn còn tranh cãi, còn nỗi lo viêm khớp thì không đứng vững.",
        body: "Các khớp ở gốc ngón tay, tức khớp bàn đốt, là khớp hoạt dịch. Hai đầu xương phủ sụn nằm trong một bao khớp kín chứa dịch khớp, và trong dịch có khí hòa tan. Khi ta kéo ngón tay hay bẻ ngửa nó ra sau, bao khớp căng ra và khe khớp rộng thêm. Dịch khớp không giãn theo được, nên áp suất của nó giảm. Đến một mức nào đó hai mặt khớp vẫn bám nhau, rồi đột ngột tách ra và một hốc khí xuất hiện trong dịch. Giới vật lý gọi kiểu tạo bọt này, khi hai mặt ướt bị kéo rời nhau, là hiện tượng tạo mầm do ma sát (tribonucleation).\n\nTúi khí này được biết đến từ lâu. Các phim X-quang năm 1947 đã cho thấy một khoảng tối trong khớp sau khi bẻ. Năm 1971, một nhóm nghiên cứu ở Anh cho rằng tiếng kêu sinh ra khi bọt khí vỡ, và cách giải thích đó nằm trong sách giáo khoa suốt nhiều thập niên. Năm 2015, Greg Kawchuk và cộng sự quay phim khớp ngón tay bị kéo trong máy chụp cộng hưởng từ. Hốc khí xuất hiện đúng lúc có tiếng rắc và vẫn còn đó sau tiếng kêu, ủng hộ ý cho rằng âm thanh đến từ lúc hốc khí hình thành chứ không phải lúc nó vỡ. Rồi năm 2018, Vineeth Chandran Suja và Abdul Barakat công bố một mô hình toán học, gợi ý rằng bọt khí xẹp đi một phần có thể tạo ra âm thanh khớp với các bản ghi thật. Hai cách giải thích không hoàn toàn loại trừ nhau, và câu hỏi vẫn còn để ngỏ.\n\nKhoảng chờ quen thuộc trước khi khớp kêu lại được, thường được nói là chừng 20 phút, nhiều khả năng là thời gian để khí hòa tan trở lại và khớp về trạng thái nghỉ.\n\nNỗi lo viêm khớp thì đã được kiểm chứng. Bác sĩ Donald Unger bẻ khớp tay trái ít nhất hai lần mỗi ngày trong khoảng 60 năm, còn tay phải thì để yên. Ông không thấy viêm khớp ở tay nào và hai tay không khác gì nhau, một thí nghiệm trên chính mình đã mang về cho ông giải Ig Nobel năm 2009. Một người thì chưa chứng minh được bao nhiêu, nhưng các nghiên cứu lớn hơn, gồm một khảo sát năm 1990 với khoảng 300 người và một nghiên cứu năm 2011 với hơn 200 người trưởng thành, cũng không thấy liên hệ nào với viêm khớp bàn tay. Nghiên cứu năm 1990 có ghi nhận người hay bẻ tay bị sưng tay nhiều hơn và nắm tay yếu hơn, nhưng phát hiện này chưa được xác nhận chắc chắn. Bẻ khớp không đau có vẻ vô hại. Còn đau, sưng, khớp bị kẹt, hay khớp bắt đầu kêu sau một chấn thương thì nên để bác sĩ xem.",
        keyTakeaways: [
          "Kéo khớp ngón tay làm áp suất dịch khớp giảm, và một hốc khí hình thành kèm tiếng rắc.",
          "Bằng chứng MRI nghiêng về việc âm thanh đến từ lúc hốc khí hình thành, còn mô hình năm 2018 lại chỉ về sự xẹp một phần.",
          "Các nghiên cứu, kể cả thí nghiệm bẻ một tay suốt 60 năm, chưa thấy liên hệ giữa bẻ khớp và viêm khớp.",
        ],
        didYouKnow:
          "Tiếng rắc do hốc khí cũng có thể xảy ra ở các khớp khác, kể cả cột sống khi được nắn chỉnh trong vật lý trị liệu hay trị liệu thần kinh cột sống.",
        quiz: {
          question: "Thí nghiệm 60 năm trên chính mình của Donald Unger gợi ý điều gì?",
          choices: [
            "Bẻ khớp không làm tay được bẻ bị viêm khớp nhiều hơn",
            "Tay được bẻ bị viêm khớp trước",
            "Bẻ khớp làm xương ngón tay chắc hơn",
          ],
          correctIndex: 0,
          explanation:
            "Không tay nào bị viêm khớp. Các nghiên cứu lớn hơn sau này cũng không thấy liên hệ giữa bẻ khớp và viêm khớp bàn tay.",
        },
        previewQuestion: "Tiếng rắc ở khớp ngón tay là lúc bọt khí hình thành hay lúc bọt khí vỡ?",
      },
      deep_dive: {
        title: "Tạo mầm do ma sát, MRI và cuộc tranh luận dài về tiếng rắc ở khớp",
        dek: "Hình ảnh cho thấy hốc khí xuất hiện đúng lúc có tiếng rắc, mô hình động lực học bọt khí lại quy cho sự xẹp một phần, còn câu hỏi về viêm khớp có lời đáp rõ ràng hiếm thấy.",
        body: "Khớp bàn đốt là một khớp hoạt dịch nhỏ: chỏm lồi của xương bàn tay, mặt lõm nông ở nền đốt gần, một màng dịch khớp mỏng giữa hai mặt sụn, và bao khớp bọc kín toàn bộ khoang. Dịch khớp có khí hòa tan. Khi khớp bị kéo giãn, thể tích bao khớp tăng trong khi dịch khớp gần như không nén được nên không thể theo kịp, và áp suất trong khớp tụt xuống thấp hơn hẳn mức lúc nghỉ. Màng dịch mỏng vẫn giữ hai mặt khớp dính nhau. Khi lực kéo vượt quá lực bám ấy, hai mặt tách ra đột ngột và một hốc khí hình thành trong dịch. Con đường tạo bọt này, khi hai bề mặt sát nhau trong chất lỏng bị kéo rời thật nhanh, được gọi là tạo mầm do ma sát (tribonucleation).\n\nLịch sử lời giải thích cứ đảo qua đảo lại. Năm 1947, Roston và Haines chụp X-quang khớp lúc bẻ và thấy một khoảng thấu quang xuất hiện sau tiếng rắc, và họ cho rằng chính sự tách rời đột ngột tạo ra âm thanh. Năm 1971, Unsworth, Dowson và Wright đo lực và âm thanh khi bẻ khớp, rồi đề xuất tiếng kêu đến từ sự vỡ của các bọt hơi và khí. Công trình này cũng mô tả một thời gian trơ khoảng 20 phút trước khi khớp kêu lại được, con số đến nay vẫn được trích dẫn, dù nó khác nhau giữa người này với người kia và giữa các khớp. Giả thuyết bọt vỡ trở thành cách giải thích chuẩn trong sách giáo khoa.\n\nNăm 2015, Greg Kawchuk và cộng sự công bố trên PLOS ONE kết quả chụp cộng hưởng từ động theo thời gian thực các khớp ngón tay trong lúc một sợi cáp kéo từng ngón. Hốc khí xuất hiện đúng lúc có tiếng rắc và vẫn còn sau đó. Họ lập luận âm thanh đến từ sự khởi phát hốc khí chứ không phải từ sự vỡ, vì bọt khí vẫn hiện rõ. Nhưng máy chỉ chụp được vài khung hình mỗi giây, quá chậm để bắt một sự kiện kéo dài vài mili giây, nên không thể cho thấy chính xác điều gì xảy ra đúng lúc phát ra âm thanh. Năm 2018, Vineeth Chandran Suja và Abdul Barakat, trên tạp chí Scientific Reports, mô hình hóa biến đổi áp suất và động lực học bọt khí trong khớp. Mô hình của họ tái tạo được biên độ và tần số của những tiếng rắc ghi âm thật nếu bọt khí chỉ xẹp một phần, nghĩa là vẫn còn một bọt khí sót lại, khớp với hình ảnh MRI. Mô hình còn gợi ý rằng hình dạng khớp có thể góp phần giải thích vì sao có người không bẻ khớp được. Chưa ai đo trực tiếp được bên trong một khớp ngón tay sống trong đúng mili giây có tiếng rắc, nên chưa bên nào thắng.\n\nCâu hỏi về viêm khớp có dữ liệu tốt hơn. Bác sĩ Donald Unger bẻ khớp tay trái ít nhất hai lần mỗi ngày trong khoảng sáu thập niên và để tay phải làm đối chứng. Ông không thấy viêm khớp ở tay nào và nhận giải Ig Nobel Y học năm 2009 cho nghiên cứu này. Với một người tham gia, đó chỉ là một giai thoại, nhưng các nghiên cứu cắt ngang lớn hơn cũng cho kết quả tương tự. Castellanos và Axelrod khảo sát khoảng 300 người năm 1990 và không thấy liên hệ với thoái hóa khớp bàn tay, dù họ ghi nhận người hay bẻ tay bị sưng tay nhiều hơn và lực nắm yếu hơn, những phát hiện mà các nghiên cứu sau chưa xác nhận chắc chắn. Nghiên cứu năm 2011 của deWeber và cộng sự trên hơn 200 người trưởng thành, có chụp X-quang, không thấy liên hệ nào giữa việc bẻ khớp, dù thường xuyên hay lâu năm đến đâu, với thoái hóa khớp bàn tay. Bẻ khớp không đau có vẻ lành tính. Còn đau, sưng, khớp bị kẹt, hay tiếng kêu bắt đầu sau một chấn thương lại là chuyện khác và cần được thăm khám.",
        keyTakeaways: [
          "Kéo giãn khớp làm áp suất trong khớp giảm cho đến khi hai mặt khớp tách ra và hốc khí hình thành do tạo mầm ma sát.",
          "MRI thời gian thực ủng hộ việc hốc khí hình thành lúc có tiếng rắc, còn mô hình năm 2018 quy âm thanh cho sự xẹp một phần.",
          "Từ thí nghiệm kéo dài hàng chục năm trên chính mình đến các nghiên cứu cắt ngang lớn hơn, chưa thấy liên hệ với thoái hóa khớp bàn tay.",
        ],
        didYouKnow:
          "Thuật ngữ tribonucleation đến từ vật lý và kỹ thuật, dùng để chỉ những bọt khí hình thành khi hai bề mặt tiếp xúc nhau trong chất lỏng bị kéo rời thật nhanh.",
        quiz: {
          question: "Nghiên cứu MRI thời gian thực năm 2015 thấy gì đúng lúc khớp kêu rắc?",
          choices: [
            "Một bọt khí vỡ hoàn toàn",
            "Một hốc khí hình thành trong khớp",
            "Sụn bị rách khỏi xương",
          ],
          correctIndex: 1,
          explanation:
            "Hốc khí xuất hiện khi khớp kêu và vẫn còn sau đó, điều mà các tác giả coi là bằng chứng cho sự hình thành hốc khí.",
        },
        previewQuestion:
          "Một đoạn phim MRI chậm và một mô hình vật lý bọt khí có thể cùng đúng về tiếng rắc ở khớp không?",
        openQuestions: [
          "Âm thanh sinh ra khi hốc khí hình thành, khi nó xẹp một phần, hay do cả hai cùng góp phần?",
          "Vì sao có người bẻ khớp ngón tay rất dễ, còn có người không bao giờ bẻ được?",
          "Tiếng rắc khi nắn chỉnh khớp hay cột sống có ý nghĩa gì với hiệu quả điều trị, hay chỉ là tiếng động?",
        ],
      },
    },
  },
});
