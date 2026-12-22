import { defineTopic, svg } from "../define.ts";

export const whyDoCatsPurr = defineTopic({
  slug: "why-do-cats-purr",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<ellipse cx="160" cy="164" rx="130" ry="22" fill="#81B29A"/>
     <path d="M232 138 C252 178 150 186 114 162" stroke="#F4A261" stroke-width="14" stroke-linecap="round" fill="none"/>
     <circle cx="115" cy="161" r="7" fill="#E07A5F"/>
     <ellipse cx="172" cy="130" rx="70" ry="38" fill="#F4A261"/>
     <path d="M162 94 Q170 110 162 126" stroke="#E07A5F" stroke-width="6" stroke-linecap="round" fill="none"/>
     <path d="M188 94 Q196 110 188 126" stroke="#E07A5F" stroke-width="6" stroke-linecap="round" fill="none"/>
     <path d="M214 102 Q220 116 214 130" stroke="#E07A5F" stroke-width="6" stroke-linecap="round" fill="none"/>
     <path d="M97 114 L98 84 L114 102 Z" fill="#F4A261"/>
     <path d="M126 102 L142 84 L143 114 Z" fill="#F4A261"/>
     <path d="M101 108 L101 93 L110 103 Z" fill="#E56B6F"/>
     <path d="M130 103 L139 93 L139 108 Z" fill="#E56B6F"/>
     <circle cx="120" cy="128" r="27" fill="#F4A261"/>
     <path d="M104 126 Q110 131 116 126" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <path d="M124 126 Q130 131 136 126" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <path d="M116 136 L124 136 L120 141 Z" fill="#E56B6F"/>
     <path d="M102 140 L86 138 M102 144 L86 146 M138 140 L154 138 M138 144 L154 146" stroke="#2B2D42" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
     <path d="M203 70 A62 62 0 0 1 230 103" stroke="#6D597A" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.8"/>
     <path d="M212 55 A80 80 0 0 1 247 97" stroke="#6D597A" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.55"/>
     <path d="M221 39 A98 98 0 0 1 264 91" stroke="#6D597A" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.3"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["octopus-rna-and-color", "glowing-oceans", "why-we-dream"],
  vocabulary: [
    {
      id: "purr",
      term: { en: "purr", vi: "tiếng gừ gừ" },
      explanation: {
        en: "A low, steady rumble a cat makes while breathing in and while breathing out.",
        vi: "Tiếng rù rù trầm và đều mà mèo phát ra cả khi hít vào lẫn khi thở ra.",
      },
    },
    {
      id: "larynx",
      term: { en: "larynx", vi: "thanh quản" },
      explanation: {
        en: "The voice box in the throat. It holds the vocal folds and can open or close the airway.",
        vi: "Bộ phận phát âm trong cổ họng. Nó chứa dây thanh âm và có thể đóng hoặc mở đường thở.",
      },
    },
    {
      id: "vocal-folds",
      term: { en: "vocal folds", vi: "dây thanh âm" },
      explanation: {
        en: "Two bands of tissue inside the larynx. Air rushing past makes them vibrate and produce sound.",
        vi: "Hai dải mô nằm trong thanh quản. Luồng khí đi qua làm chúng rung lên và tạo ra âm thanh.",
      },
    },
    {
      id: "hertz",
      term: { en: "hertz (Hz)", vi: "héc (Hz)" },
      explanation: {
        en: "A unit that counts vibrations per second. A typical house cat purrs at about 25 Hz.",
        vi: "Đơn vị đếm số lần dao động mỗi giây. Mèo nhà thường gừ gừ ở khoảng 25 Hz.",
      },
    },
    {
      id: "solicitation-purr",
      term: { en: "solicitation purr", vi: "tiếng gừ gừ nài xin" },
      explanation: {
        en: "A purr with a higher, cry-like sound mixed in. Cats use it when they want food or attention.",
        vi: "Tiếng gừ gừ có lẫn một âm cao giống tiếng khóc. Mèo dùng nó khi muốn được cho ăn hoặc được để ý.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A purring cat is always a happy cat.",
      reality:
        "Cats purr when relaxed, but they also purr when hurt, sick, frightened, or giving birth. A purr can ask for closeness or help a cat calm itself, so check the ears, eyes, tail, and body posture too.",
    },
    vi: {
      myth: "Mèo gừ gừ nghĩa là mèo đang vui.",
      reality:
        "Mèo gừ gừ khi thư thái, nhưng cũng gừ gừ khi bị đau, bị ốm, hoảng sợ hay lúc sinh con. Tiếng gừ gừ có thể là lời xin được ở gần hoặc giúp mèo tự trấn an, nên hãy để ý cả tai, mắt, đuôi và dáng nằm của mèo.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: when do cats purr?",
      choices: [
        "Only when they are happy",
        "When content, and also when hurt or stressed",
        "Only when they are fast asleep",
      ],
      correctIndex: 1,
      explanation:
        "Cats purr in calm moments and in hard ones, such as illness, injury, or giving birth.",
    },
    vi: {
      question: "Đoán trước: mèo gừ gừ khi nào?",
      choices: [
        "Chỉ khi chúng vui",
        "Khi mãn nguyện, và cả khi bị đau hay căng thẳng",
        "Chỉ khi chúng ngủ say",
      ],
      correctIndex: 1,
      explanation:
        "Mèo gừ gừ cả lúc yên bình lẫn lúc khó khăn, chẳng hạn khi ốm, khi bị thương hay lúc sinh con.",
    },
  },
  coReadPrompts: {
    en: [
      "If a cat you know is purring, rest a hand gently on its side. What do you feel?",
      "Why might a cat that is hurt still purr?",
      "How is a purr different from a meow?",
    ],
    vi: [
      "Nếu một chú mèo quen đang gừ gừ, con thử đặt nhẹ tay lên mình nó. Con cảm thấy gì?",
      "Vì sao một chú mèo bị đau vẫn có thể gừ gừ?",
      "Tiếng gừ gừ khác tiếng meo meo ở chỗ nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do cats purr?",
        dek: "A purr is a soft rumble from a cat's throat, made while breathing in and breathing out.",
        body: "Put your ear near a relaxed cat and you may hear a soft, steady rumble. That sound is a purr. Pet cats often purr when they curl up on a lap, push their paws into a blanket, or get a gentle scratch behind the ears.\n\nA purr comes from the cat's voice box, deep in its throat. Tiny muscles there squeeze and relax very fast, and the voice box flutters about 25 times every second. Air moving through it makes the rumble. A cat can purr while it breathes in and while it breathes out, so the sound hardly stops. Scientists are still finding out exactly how the flutter works.\n\nKittens can purr when they are only a few days old. They purr while they drink their mother's milk, and the mother cat purrs back. Cats also purr when they are hurt or scared. So a purr does not always mean a cat is happy. Sometimes it means please stay close.",
        keyTakeaways: [
          "A purr is a soft rumble made in a cat's voice box.",
          "Cats can purr while breathing in and while breathing out.",
          "Cats purr when calm, and sometimes when hurt or scared.",
        ],
        didYouKnow:
          "Newborn kittens cannot see or hear yet, but a mother cat's purr makes her body buzz, which may help them find her.",
        quiz: {
          question: "Where does a cat's purr come from?",
          choices: [
            "Its tail",
            "Its voice box in the throat",
            "Its tummy rumbling for food",
          ],
          correctIndex: 1,
          explanation:
            "The purr starts in the voice box, also called the larynx, deep in the cat's throat.",
        },
        previewQuestion: "Guess: does a purring cat always feel happy?",
        tryAtHome: {
          title: "Feel a hum like a purr",
          materials: ["Your own voice", "Your hand"],
          steps: [
            "Rest your hand flat on the front of your throat.",
            "Close your mouth and hum a low note. Feel the buzz. A purr buzzes in a cat's throat too, only much lower.",
            "Now try to hum while you breathe in. It is hard! A cat can purr both ways.",
          ],
        },
      },
      explorer: {
        title: "The fast rhythm behind a purr",
        dek: "A rhythm from the brain makes the voice box close and open about 25 times a second, on the in-breath and the out-breath.",
        body: "Most cat sounds, like a meow, happen only when the cat breathes out. A purr is different. It keeps going on the in-breath and the out-breath, with only a tiny gap when the breath turns around. That is why a cat can purr for minutes without a break.\n\nThe classic explanation starts in the brain. A group of nerve cells works as a timer and sends signals about 20 to 30 times each second. The signals reach muscles in the larynx, the voice box. Each twitch pulls the vocal folds together and closes the airway for an instant, then lets it open again. Air comes through in quick pulses, and the pulses make a buzz, usually between about 25 and 150 hertz. That means 25 to 150 vibrations every second, lower than most human voices.\n\nCats purr in many moods. Kittens start purring within days of birth, and a nursing mother purrs to them. Adult cats purr when they relax, but also when they are frightened, injured, or giving birth. Scientists think a purr asks others to stay close and keep caring, and it may help a stressed cat calm itself.",
        keyTakeaways: [
          "A purr keeps going on both the in-breath and the out-breath.",
          "A rhythm from the brain makes the voice box close and open about 20 to 30 times a second.",
          "Cats purr when relaxed, and also when stressed, hurt, or giving birth.",
        ],
        didYouKnow:
          "In 2023, scientists found that a cat's voice box can make a purr-like hum in the lab even with no signals from the brain. Researchers still debate what that means for living cats.",
        quiz: {
          question: "What makes a purr different from a meow?",
          choices: [
            "A purr only happens underwater",
            "A purr can continue while the cat breathes in and out",
            "A purr comes from the cat's nose",
          ],
          correctIndex: 1,
          explanation:
            "A meow uses the out-breath. A purr keeps going through both halves of each breath.",
        },
        previewQuestion: "How can a cat keep purring without stopping to breathe?",
        tryAtHome: {
          title: "Ruler buzz: slow and fast vibrations",
          materials: ["A ruler", "A table edge"],
          steps: [
            "Press one end of the ruler flat on the table and let most of it hang over the edge. Flick the free end and watch the slow wobble.",
            "Slide the ruler in so less of it hangs over the edge, then flick again. The wobble gets faster and the sound gets higher.",
            "A purr vibrates about 25 times a second, close to the lowest pitch people can hear.",
          ],
        },
      },
      adult: {
        title: "What a cat's purr really means",
        dek: "Purring can signal contentment, but cats also purr when hungry, hurt, or giving birth.",
        body: "A purr is a low, continuous vibration, usually around 25 hertz in house cats, and reported purrs span about 25 to 150 hertz. Cats make it on both the inhale and the exhale. The textbook account comes from muscle recordings made in the 1970s. A rhythm generator in the brain fires the muscles of the larynx 20 to 30 times a second. Each burst snaps the glottis shut and then releases it, so the airflow comes out in rapid pulses.\n\nThe meaning of a purr depends on context. Cats purr while being stroked or kneading, but they also purr at the vet, during labor, when injured, and sometimes when dying. Kittens purr within days of birth while nursing, and the mother purrs back. Researchers read purring as a close-contact signal that asks for care or reassurance, and possibly as a way for a cat to soothe itself.\n\nCats can also tune the purr. In 2009 Karen McComb's team at the University of Sussex recorded cats purring for food. Those solicitation purrs carried a higher-pitched, cry-like sound inside the rumble. Listeners, including people who had never owned a cat, rated them as more urgent and less pleasant than ordinary purrs. The embedded cry falls in a pitch range close to a human baby's cry, which may explain why owners find it hard to ignore.\n\nTwo popular claims need care. The first is that purring heals bones. Purr frequencies overlap with vibration frequencies tested for bone repair in other settings, but no study has shown that a purr speeds healing in cats. The second is the mechanism itself. A 2023 study found that a cat's larynx can vibrate at purr frequencies with no nerve input at all. Whether living cats rely on the brain's rhythm, on the tissue of the vocal folds, or on both is still argued.",
        keyTakeaways: [
          "Cats purr on both the inhale and the exhale, usually around 25 hertz.",
          "A purr often asks for closeness or care, so it is not only a sign of contentment.",
          "The bone-healing idea is untested, and the purring mechanism is still debated.",
        ],
        didYouKnow: "Cheetahs and pumas purr, but neither can roar.",
        quiz: {
          question: "Which statement about purring is accurate?",
          choices: [
            "Cats purr only when they are content",
            "Cats also purr when stressed, injured, or giving birth",
            "Purring is proven to heal broken bones",
          ],
          correctIndex: 1,
          explanation:
            "Purring happens in calm moments and in hard ones. The healing idea has not been shown in cats.",
        },
        previewQuestion: "What can a purr tell you about how a cat feels?",
      },
      deep_dive: {
        title: "Purring mechanics: brain-driven rhythm or passive vocal folds?",
        dek: "Muscle recordings point to a neural oscillator, excised larynges point to tissue pads, and the cat family tree adds its own puzzles.",
        body: "Purring is a pulsed vocalization produced on both phases of breathing. In domestic cats the fundamental frequency usually sits between 20 and 30 Hz, and reported purr frequencies across felids span roughly 25 to 150 Hz. In 1972 Remmers and Gautier recorded electrical activity in the intrinsic laryngeal muscles of purring cats. They found bursts at 20 to 30 per second that closed the glottis during both inspiration and expiration. Sound came from the abrupt pressure release each time the glottis reopened. In this model a central neural oscillator sets the rhythm, and every vibration cycle needs its own muscle contraction.\n\nIn 2023 Christian Herbst and colleagues mounted larynges from domestic cats that had been euthanized for medical reasons and blew air through them. With no nerve input and no muscle contraction, the vocal folds still oscillated at about 25 to 30 Hz. Histology showed pads of connective tissue embedded in the vocal folds. The pads add vibrating mass and could lower the frequency, by the same myoelastic-aerodynamic principle that drives human speech. The result does not show that living cats purr passively. The brain still has to start the purr and position the folds, and the rhythmic muscle bursts seen in 1972 need an explanation if tissue alone sets the rate. Both mechanisms may contribute, and recordings in living cats that separate them are still missing.\n\nWhich cats purr is also unsettled. The domestic cat, cheetah, puma, lynx, and ocelot purr continuously. The roaring cats of Panthera, the lion, tiger, leopard, and jaguar, are generally described as unable to purr in that two-phase way, though some make purr-like sounds on the exhale. A century-old explanation tied roaring to an incompletely ossified hyoid, the chain of small bones that suspends the larynx. Later anatomy weakened that link. The snow leopard has the same flexible hyoid yet does not roar, and studies of lion and tiger larynges point instead to large, fleshy vocal folds and a long vocal tract. Purr-like sounds are also reported in a few other carnivores, such as genets, but they are less studied.\n\nFunction is easier to describe than to prove. McComb and colleagues showed in 2009 that cats soliciting food embed a voiced component of a few hundred hertz in the purr, and human listeners rated those purrs as more urgent. That is evidence that cats can adjust a purr in ways that matter to people. The bone-healing hypothesis rests on an overlap. Purr frequencies of about 25 to 50 Hz fall in the range that vibration-therapy studies have tested for bone density and fracture repair. No controlled study has measured whether purring changes healing in cats, so the idea remains a hypothesis.",
        keyTakeaways: [
          "Muscle recordings support a brain-driven rhythm of 20 to 30 glottal closures per second.",
          "Excised larynges vibrate at purr frequencies without nerve input, so the true mechanism is still open.",
          "Whether a cat roars or purrs tracks vocal fold anatomy more than the hyoid alone.",
        ],
        didYouKnow:
          "Purring is one of the few mammal sounds produced continuously on both inhalation and exhalation.",
        quiz: {
          question: "What did the 2023 excised-larynx experiments show?",
          choices: [
            "Purring requires the diaphragm to vibrate",
            "Cat vocal folds can vibrate at purr frequencies without nerve input",
            "Only big cats have tissue pads in their vocal folds",
          ],
          correctIndex: 1,
          explanation:
            "Airflow alone drove the folds at about 25 to 30 Hz, which challenges the idea that every cycle needs a muscle twitch.",
        },
        previewQuestion:
          "Does the brain drive every cycle of a purr, or can the vocal folds do it alone?",
        openQuestions: [
          "How much do the brain's rhythm and passive vocal fold vibration each contribute to purring in living cats?",
          "Why do roaring cats seem unable to purr on both breaths, and is the line between purrers and roarers as sharp as textbooks suggest?",
          "Does purring vibration have any measurable effect on bone or tissue healing in cats?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tại sao mèo gừ gừ?",
        dek: "Tiếng gừ gừ là tiếng rù rù khe khẽ trong cổ họng mèo, phát ra cả khi hít vào lẫn khi thở ra.",
        body: "Ghé tai lại gần một chú mèo đang nằm thư thái, mình có thể nghe thấy tiếng rù rù đều đều. Đó là tiếng gừ gừ. Mèo nhà hay gừ gừ khi cuộn tròn trong lòng người, khi dùng chân đạp đạp lên chăn, hay khi được gãi nhẹ sau tai.\n\nTiếng gừ gừ bắt nguồn từ thanh quản, nằm sâu trong cổ họng mèo. Những cơ nhỏ ở đó co vào rồi thả ra thật nhanh, làm thanh quản rung khoảng 25 lần mỗi giây. Không khí đi qua chỗ rung ấy tạo thành tiếng rù rù. Mèo gừ gừ được cả lúc hít vào lẫn lúc thở ra, nên tiếng gừ gừ gần như không ngắt quãng. Các nhà khoa học vẫn đang tìm hiểu xem chỗ rung ấy hoạt động chính xác ra sao.\n\nMèo con mới vài ngày tuổi đã biết gừ gừ. Chúng gừ gừ khi bú sữa, và mèo mẹ cũng gừ gừ đáp lại. Nhưng mèo còn gừ gừ cả khi bị đau hay đang sợ. Vì vậy, mèo gừ gừ chưa chắc là mèo đang vui. Có khi mèo chỉ muốn nói: ở gần tớ nhé.",
        keyTakeaways: [
          "Tiếng gừ gừ là tiếng rù rù phát ra từ thanh quản của mèo.",
          "Mèo gừ gừ được cả khi hít vào lẫn khi thở ra.",
          "Mèo gừ gừ khi thư thái, và đôi khi cả lúc đau hay sợ.",
        ],
        didYouKnow:
          "Mèo con mới sinh chưa nhìn thấy và chưa nghe được, nhưng tiếng gừ gừ làm người mèo mẹ rung nhẹ, có thể giúp đàn con tìm đến mẹ.",
        quiz: {
          question: "Tiếng gừ gừ của mèo phát ra từ đâu?",
          choices: [
            "Từ cái đuôi",
            "Từ thanh quản trong cổ họng",
            "Từ cái bụng đói kêu ọc ọc",
          ],
          correctIndex: 1,
          explanation: "Tiếng gừ gừ bắt đầu ở thanh quản, nằm sâu trong cổ họng mèo.",
        },
        previewQuestion: "Đoán xem: mèo gừ gừ có phải lúc nào cũng đang vui không?",
        tryAtHome: {
          title: "Cảm nhận tiếng ngân giống tiếng gừ gừ",
          materials: ["Giọng của chính mình", "Bàn tay"],
          steps: [
            "Đặt bàn tay lên phía trước cổ họng.",
            "Ngậm miệng và ngân một nốt thật trầm. Cảm nhận cổ rung lên. Cổ họng mèo cũng rung như vậy khi gừ gừ, chỉ là trầm hơn nhiều.",
            "Giờ thử vừa hít vào vừa ngân. Khó lắm phải không? Mèo thì gừ gừ được cả hai chiều.",
          ],
        },
      },
      explorer: {
        title: "Nhịp rung thần tốc đằng sau tiếng gừ gừ",
        dek: "Một nhịp từ não khiến thanh quản đóng mở khoảng 25 lần mỗi giây, cả khi hít vào lẫn khi thở ra.",
        body: "Phần lớn tiếng kêu của mèo, như tiếng meo meo, chỉ phát ra khi mèo thở ra. Tiếng gừ gừ thì khác. Nó kéo dài suốt cả lúc hít vào lẫn lúc thở ra, chỉ ngắt một chút xíu khi hơi thở đổi chiều. Nhờ vậy mèo có thể gừ gừ liền mấy phút không nghỉ.\n\nCách giải thích quen thuộc bắt đầu từ não. Một nhóm tế bào thần kinh hoạt động như bộ hẹn giờ, phát tín hiệu khoảng 20 đến 30 lần mỗi giây. Tín hiệu truyền đến các cơ của thanh quản. Mỗi lần cơ co, hai dây thanh âm khép lại và đường thở đóng trong tích tắc, rồi mở ra. Luồng khí vì thế đi qua thành từng nhịp rất nhanh, tạo nên tiếng rung thường nằm trong khoảng 25 đến 150 héc, tức là 25 đến 150 dao động mỗi giây. Âm này trầm hơn giọng nói của phần lớn mọi người.\n\nMèo gừ gừ trong nhiều tâm trạng khác nhau. Mèo con biết gừ gừ chỉ vài ngày sau khi chào đời, và mèo mẹ gừ gừ với đàn con lúc cho bú. Mèo trưởng thành gừ gừ khi thư giãn, nhưng cũng gừ gừ khi hoảng sợ, bị thương hay đang sinh con. Các nhà khoa học cho rằng tiếng gừ gừ là cách mèo nhờ người khác ở gần và chăm sóc mình, và có thể còn giúp mèo tự trấn an khi căng thẳng.",
        keyTakeaways: [
          "Tiếng gừ gừ kéo dài suốt cả lúc hít vào lẫn lúc thở ra.",
          "Một nhịp từ não khiến thanh quản đóng mở khoảng 20 đến 30 lần mỗi giây.",
          "Mèo gừ gừ khi thư giãn, và cả khi căng thẳng, bị thương hay sinh con.",
        ],
        didYouKnow:
          "Năm 2023, các nhà khoa học phát hiện thanh quản mèo đặt trong phòng thí nghiệm vẫn rung ra tiếng giống gừ gừ dù không nhận tín hiệu nào từ não. Họ vẫn đang tranh luận điều đó có ý nghĩa gì với mèo còn sống.",
        quiz: {
          question: "Tiếng gừ gừ khác tiếng meo meo ở điểm nào?",
          choices: [
            "Tiếng gừ gừ chỉ phát ra dưới nước",
            "Tiếng gừ gừ có thể kéo dài cả khi mèo hít vào lẫn khi thở ra",
            "Tiếng gừ gừ phát ra từ mũi mèo",
          ],
          correctIndex: 1,
          explanation:
            "Tiếng meo meo dùng hơi thở ra. Tiếng gừ gừ tiếp tục qua cả hai nửa của mỗi nhịp thở.",
        },
        previewQuestion: "Làm sao mèo gừ gừ liên tục mà không phải dừng lại để thở?",
        tryAtHome: {
          title: "Thước kẻ rung: dao động chậm và nhanh",
          materials: ["Một cây thước kẻ", "Mép bàn"],
          steps: [
            "Đè một đầu thước sát mặt bàn, để phần lớn thước chìa ra ngoài mép. Búng đầu còn lại và quan sát thước rung chậm.",
            "Đẩy thước vào để phần chìa ra ngắn hơn rồi búng lại. Thước rung nhanh hơn và tiếng kêu cao hơn.",
            "Tiếng gừ gừ rung khoảng 25 lần mỗi giây, gần mức trầm nhất mà tai người còn nghe được.",
          ],
        },
      },
      adult: {
        title: "Tiếng gừ gừ của mèo thật ra nói lên điều gì?",
        dek: "Mèo gừ gừ khi mãn nguyện, nhưng cũng gừ gừ khi đói, khi đau hay lúc sinh con.",
        body: "Tiếng gừ gừ là một dao động trầm và liên tục, ở mèo nhà thường quanh mức 25 héc, còn các tiếng gừ gừ được ghi nhận trải từ khoảng 25 đến 150 héc. Mèo tạo ra nó cả khi hít vào lẫn khi thở ra. Cách giải thích trong sách giáo khoa dựa trên những phép đo hoạt động cơ từ thập niên 1970. Theo đó, một bộ tạo nhịp trong não kích hoạt các cơ thanh quản 20 đến 30 lần mỗi giây. Mỗi lần như vậy thanh môn đóng sập rồi bật mở, và luồng khí thoát ra thành những nhịp rất nhanh.\n\nÝ nghĩa của tiếng gừ gừ tùy vào hoàn cảnh. Mèo gừ gừ khi được vuốt ve hay khi đạp chân lên chăn, nhưng cũng gừ gừ ở phòng khám thú y, lúc chuyển dạ, khi bị thương, và đôi khi cả lúc hấp hối. Mèo con đã gừ gừ khi bú chỉ vài ngày sau khi sinh, và mèo mẹ gừ gừ đáp lại. Giới nghiên cứu xem tiếng gừ gừ là tín hiệu dùng khi ở gần nhau, để xin được chăm sóc hay trấn an, và có thể còn là cách mèo tự xoa dịu mình.\n\nMèo còn biết điều chỉnh tiếng gừ gừ. Năm 2009, nhóm của Karen McComb tại Đại học Sussex ghi âm mèo gừ gừ khi đòi ăn. Trong những tiếng gừ gừ nài xin ấy có lẫn một âm cao hơn, nghe như tiếng khóc. Người nghe, kể cả những người chưa từng nuôi mèo, thấy chúng gấp gáp và khó chịu hơn tiếng gừ gừ thông thường. Âm cao ấy nằm gần dải cao độ của tiếng khóc trẻ sơ sinh, và đó có thể là lý do chủ nuôi khó làm ngơ.\n\nCó hai điều hay được truyền tai cần xem xét kỹ. Thứ nhất là chuyện tiếng gừ gừ chữa lành xương. Tần số gừ gừ trùng với dải tần rung từng được thử nghiệm để hỗ trợ phục hồi xương, nhưng chưa có nghiên cứu nào cho thấy tiếng gừ gừ giúp xương mèo lành nhanh hơn. Thứ hai là chính cơ chế gừ gừ. Một nghiên cứu năm 2023 cho thấy thanh quản mèo có thể rung ở tần số gừ gừ mà không cần bất kỳ tín hiệu thần kinh nào. Mèo sống dựa vào nhịp từ não, vào mô của dây thanh âm, hay cả hai, đến nay vẫn còn tranh cãi.",
        keyTakeaways: [
          "Mèo gừ gừ cả khi hít vào lẫn khi thở ra, thường quanh mức 25 héc.",
          "Tiếng gừ gừ thường là lời xin được gần gũi hay chăm sóc, chứ không chỉ là dấu hiệu mãn nguyện.",
          "Chuyện gừ gừ chữa lành xương chưa được kiểm chứng, và cơ chế gừ gừ vẫn còn tranh cãi.",
        ],
        didYouKnow: "Báo gêpa và báo sư tử biết gừ gừ, nhưng không loài nào gầm được như sư tử hay hổ.",
        quiz: {
          question: "Câu nào đúng về tiếng gừ gừ?",
          choices: [
            "Mèo chỉ gừ gừ khi mãn nguyện",
            "Mèo cũng gừ gừ khi căng thẳng, bị thương hay sinh con",
            "Tiếng gừ gừ đã được chứng minh làm lành xương gãy",
          ],
          correctIndex: 1,
          explanation:
            "Mèo gừ gừ cả lúc yên bình lẫn lúc khó khăn. Chuyện chữa lành xương chưa được chứng minh ở mèo.",
        },
        previewQuestion: "Tiếng gừ gừ cho ta biết gì về cảm giác của mèo?",
      },
      deep_dive: {
        title: "Cơ chế gừ gừ: nhịp thần kinh hay dây thanh âm tự rung?",
        dek: "Điện cơ đồ chỉ về một bộ dao động thần kinh, thanh quản tách rời chỉ về các đệm mô, còn cây phả hệ họ Mèo đặt thêm những câu đố riêng.",
        body: "Gừ gừ là một kiểu phát âm theo xung, diễn ra ở cả hai pha của hơi thở. Ở mèo nhà, tần số cơ bản thường nằm trong khoảng 20 đến 30 Hz, còn tần số gừ gừ ghi nhận được ở các loài họ Mèo trải từ khoảng 25 đến 150 Hz. Năm 1972, Remmers và Gautier ghi điện cơ các cơ nội thanh quản của mèo đang gừ gừ. Họ thấy những loạt xung 20 đến 30 lần mỗi giây làm thanh môn đóng lại, cả lúc hít vào lẫn lúc thở ra. Âm thanh sinh ra từ sự giải phóng áp suất đột ngột mỗi khi thanh môn mở lại. Theo mô hình này, một bộ dao động thần kinh trung ương đặt nhịp, và mỗi chu kỳ rung cần một lần co cơ riêng.\n\nNăm 2023, Christian Herbst và cộng sự gắn thanh quản lấy từ những con mèo nhà đã được an tử vì bệnh lên giá thí nghiệm rồi thổi khí qua. Không có tín hiệu thần kinh, cũng không có co cơ, dây thanh âm vẫn dao động ở khoảng 25 đến 30 Hz. Quan sát mô học cho thấy những đệm mô liên kết nằm trong dây thanh âm. Các đệm này làm tăng khối lượng dao động và có thể hạ tần số rung, theo đúng nguyên lý khí động học và đàn hồi cơ vốn giúp dây thanh âm của người rung khi nói. Kết quả này chưa chứng minh mèo sống gừ gừ một cách thụ động. Não vẫn phải khởi động tiếng gừ gừ và đặt dây thanh âm vào đúng vị trí, và nếu chỉ riêng mô quyết định nhịp thì những loạt xung cơ ghi được năm 1972 vẫn cần được lý giải. Hai cơ chế có thể cùng góp phần, và vẫn chưa có phép đo nào trên mèo sống đủ để tách bạch chúng.\n\nLoài nào biết gừ gừ cũng chưa ngã ngũ. Mèo nhà, báo gêpa, báo sư tử, linh miêu và mèo gấm ocelot (ở châu Mỹ) gừ gừ liên tục. Các loài biết gầm thuộc chi Panthera như sư tử, hổ, báo hoa mai và báo đốm Mỹ thường được mô tả là không gừ gừ theo kiểu hai pha ấy, dù một số loài phát ra âm giống gừ gừ khi thở ra. Một giả thuyết từ hơn trăm năm trước gắn khả năng gầm với bộ xương móng hóa xương không hoàn toàn, tức chuỗi xương nhỏ treo thanh quản. Giải phẫu học về sau làm mối liên hệ đó lung lay. Báo tuyết cũng có bộ xương móng mềm dẻo như vậy nhưng không gầm, còn các nghiên cứu trên thanh quản sư tử và hổ lại chỉ về dây thanh âm to, dày thịt và ống thanh âm dài. Âm giống gừ gừ cũng được ghi nhận ở vài loài ăn thịt khác như cầy genet, nhưng ít được nghiên cứu hơn.\n\nNói về chức năng của tiếng gừ gừ thì dễ, chứng minh mới khó. Năm 2009, McComb và cộng sự cho thấy mèo đòi ăn lồng vào tiếng gừ gừ một thành phần hữu thanh cao vài trăm héc, và người nghe thấy những tiếng gừ gừ đó gấp gáp hơn. Đó là bằng chứng mèo có thể điều chỉnh tiếng gừ gừ theo cách tác động đến con người. Giả thuyết chữa lành xương thì dựa trên một sự trùng khớp. Tần số gừ gừ khoảng 25 đến 50 Hz nằm trong dải mà các nghiên cứu liệu pháp rung từng thử để cải thiện mật độ xương và giúp xương gãy mau liền. Chưa có nghiên cứu đối chứng nào đo xem tiếng gừ gừ có thay đổi quá trình lành thương ở mèo hay không, nên ý tưởng này vẫn chỉ là giả thuyết.",
        keyTakeaways: [
          "Các phép đo điện cơ ủng hộ một nhịp do não điều khiển, với 20 đến 30 lần đóng thanh môn mỗi giây.",
          "Thanh quản tách rời vẫn rung ở tần số gừ gừ khi không có tín hiệu thần kinh, nên cơ chế thật vẫn còn bỏ ngỏ.",
          "Khả năng gầm hay gừ gừ gắn với giải phẫu dây thanh âm nhiều hơn là chỉ với xương móng.",
        ],
        didYouKnow:
          "Gừ gừ là một trong số ít âm thanh của thú có vú được phát liên tục cả khi hít vào lẫn khi thở ra.",
        quiz: {
          question: "Các thí nghiệm năm 2023 trên thanh quản tách rời cho thấy điều gì?",
          choices: [
            "Gừ gừ cần cơ hoành rung lên",
            "Dây thanh âm của mèo có thể rung ở tần số gừ gừ mà không cần tín hiệu thần kinh",
            "Chỉ các loài mèo lớn mới có đệm mô trong dây thanh âm",
          ],
          correctIndex: 1,
          explanation:
            "Chỉ riêng luồng khí đã làm dây thanh âm rung ở khoảng 25 đến 30 Hz, thách thức ý tưởng rằng mỗi chu kỳ đều cần một lần co cơ.",
        },
        previewQuestion:
          "Não điều khiển từng chu kỳ của tiếng gừ gừ, hay dây thanh âm tự rung được?",
        openQuestions: [
          "Ở mèo sống, nhịp từ não và sự rung thụ động của dây thanh âm mỗi bên góp bao nhiêu phần vào tiếng gừ gừ?",
          "Vì sao các loài mèo biết gầm dường như không gừ gừ được ở cả hai chiều thở, và ranh giới giữa loài gừ gừ với loài gầm có rõ ràng như sách vở vẫn nói không?",
          "Rung động của tiếng gừ gừ có tác động đo được nào lên quá trình lành xương hay lành mô ở mèo không?",
        ],
      },
    },
  },
});
