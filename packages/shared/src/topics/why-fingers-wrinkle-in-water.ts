import { defineTopic, svg } from "../define.ts";

export const whyFingersWrinkleInWater = defineTopic({
  slug: "why-fingers-wrinkle-in-water",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 52 L320 52 M0 92 L320 92 M110 0 L110 52 M230 0 L230 52 M170 52 L170 92 M290 52 L290 92" stroke="#F4F1EA" stroke-width="2" opacity="0.8"/>
     <rect x="140" y="64" width="68" height="76" rx="16" fill="#F4A261"/>
     <path d="M148 78 L148 30 M166 76 L166 22 M184 78 L184 28 M200 82 L200 46" stroke="#F4A261" stroke-width="15" stroke-linecap="round"/>
     <path d="M148 108 L122 80" stroke="#F4A261" stroke-width="16" stroke-linecap="round"/>
     <path d="M143 30 Q148 27 153 30 M143 36 Q148 33 153 36 M143 42 Q148 39 153 42 M161 22 Q166 19 171 22 M161 28 Q166 25 171 28 M161 34 Q166 31 171 34 M179 28 Q184 25 189 28 M179 34 Q184 31 189 34 M179 40 Q184 37 189 40 M196 46 Q200 43 204 46 M196 52 Q200 49 204 52 M117 80 Q121 76 125 78" stroke="#C9844A" stroke-width="2" stroke-linecap="round" fill="none"/>
     <path d="M130 40 Q125 48 130 52 Q135 48 130 40 Z M218 62 Q213 70 218 74 Q223 70 218 62 Z" fill="#8FCBEF"/>
     <ellipse cx="262" cy="114" rx="26" ry="14" fill="#F6C453"/>
     <path d="M248 112 Q260 104 272 112" stroke="#E9C46A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <circle cx="278" cy="94" r="12" fill="#F6C453"/>
     <path d="M288 91 L300 95 L288 100 Z" fill="#E76F51"/>
     <circle cx="281" cy="91" r="2.2" fill="#2B2D42"/>
     <path d="M16 128 Q58 118 100 126 Q140 134 180 126 Q220 118 260 126 Q290 131 304 128 L304 134 L16 134 Z" fill="#8FCBEF"/>
     <circle cx="34" cy="126" r="10" fill="#F4F1EA"/>
     <circle cx="60" cy="124" r="12" fill="#F4F1EA"/>
     <circle cx="150" cy="125" r="12" fill="#F4F1EA"/>
     <circle cx="176" cy="122" r="13" fill="#F4F1EA"/>
     <circle cx="202" cy="125" r="12" fill="#F4F1EA"/>
     <circle cx="248" cy="127" r="10" fill="#F4F1EA"/>
     <circle cx="276" cy="125" r="11" fill="#F4F1EA"/>
     <rect x="12" y="130" width="296" height="12" rx="6" fill="#2A9D8F"/>
     <path d="M22 140 L298 140 L288 176 Q284 188 268 188 L52 188 Q36 188 32 176 Z" fill="#F4F1EA"/>
     <path d="M60 186 L60 196 M260 186 L260 196" stroke="#264653" stroke-width="10" stroke-linecap="round"/>
     <circle cx="62" cy="62" r="36" fill="#F4E1C1" stroke="#264653" stroke-width="4"/>
     <path d="M34 46 Q41 39 48 46 Q55 53 62 46 Q69 39 76 46 Q83 53 90 46" stroke="#C9844A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M32 62 L48 62 Q62 70 76 62 L92 62 L92 76 L76 76 Q62 68 48 76 L32 76 Z" fill="#E56B6F"/>
     <path d="M62 50 L62 58 M58 54 L62 58 L66 54 M62 88 L62 80 M58 84 L62 80 L66 84" stroke="#264653" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M97 52 L136 32" stroke="#264653" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>`,
    "#DCEEF7",
  ),
  relatedSlugs: ["why-we-get-goosebumps", "how-cuts-heal", "why-we-yawn"],
  vocabulary: [
    {
      id: "vasoconstriction",
      term: { en: "vasoconstriction", vi: "co mạch" },
      explanation: {
        en: "The narrowing of blood vessels, which lets less blood through. During a long soak, it makes the fingertip pad shrink slightly.",
        vi: "Hiện tượng mạch máu hẹp lại, để ít máu chảy qua hơn. Khi ngâm nước lâu, nó làm búp ngón tay nhỏ đi một chút.",
      },
    },
    {
      id: "sympathetic-nervous-system",
      term: { en: "sympathetic nervous system", vi: "hệ thần kinh giao cảm" },
      explanation: {
        en: "Part of the body's automatic wiring. It controls things like sweating and blood flow without you having to think about them.",
        vi: "Một phần của hệ thần kinh tự chủ. Nó điều khiển những việc như tiết mồ hôi và dòng máu mà mình chẳng cần nghĩ tới.",
      },
    },
    {
      id: "stratum-corneum",
      term: { en: "stratum corneum", vi: "lớp sừng" },
      explanation: {
        en: "The outermost layer of skin, made of flat, dead cells. It is extra thick on the fingertips and soles, and it soaks up some water.",
        vi: "Lớp ngoài cùng của da, gồm những tế bào chết dẹt. Ở đầu ngón tay và lòng bàn chân, lớp này dày hơn hẳn và ngấm được một ít nước.",
      },
    },
    {
      id: "sweat-duct",
      term: { en: "sweat duct", vi: "ống tuyến mồ hôi" },
      explanation: {
        en: "The tiny tube that carries sweat from a sweat gland to an opening on the skin. During a long soak, water may seep in through these openings.",
        vi: "Ống nhỏ xíu dẫn mồ hôi từ tuyến mồ hôi ra một lỗ li ti trên da. Khi ngâm nước lâu, nước có thể thấm ngược vào qua những lỗ này.",
      },
    },
    {
      id: "wrinkle-test",
      term: { en: "wrinkle test", vi: "nghiệm pháp nhăn da" },
      explanation: {
        en: "A medical check in which a hand is soaked in water to see whether the fingers wrinkle. A finger that stays smooth may have a damaged nerve.",
        vi: "Một phép kiểm tra y khoa: ngâm bàn tay vào nước xem các ngón có nhăn không. Ngón nào vẫn phẳng lì có thể đã bị tổn thương dây thần kinh.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Fingers wrinkle in the bath because the skin soaks up water and swells like a sponge.",
      reality:
        "The outer skin does absorb some water, but the wrinkles are made by the nervous system. Nerves tell the blood vessels in the fingertips to narrow, the fingertip pad shrinks slightly, and the skin on top folds. Fingers whose nerve has been cut stay smooth, however long they soak.",
    },
    vi: {
      myth: "Ngón tay nhăn khi tắm lâu là vì da hút nước rồi phồng lên như miếng bọt biển.",
      reality:
        "Lớp da ngoài có ngấm một ít nước thật, nhưng nếp nhăn là do hệ thần kinh tạo ra. Dây thần kinh ra lệnh cho mạch máu ở đầu ngón co lại, búp ngón nhỏ đi một chút và lớp da bên trên gấp thành nếp. Ngón tay bị đứt dây thần kinh thì vẫn phẳng lì, dù ngâm nước bao lâu đi nữa.",
    },
  },
  prediction: {
    en: {
      question:
        "Guess first: an injury has cut the nerve to one of a person's fingers. They soak both hands in a bath. What does that finger do?",
      choices: [
        "It wrinkles faster than the others",
        "It stays smooth while the others wrinkle",
        "It wrinkles just like the others",
      ],
      correctIndex: 1,
      explanation:
        "Wrinkling needs working nerves. Doctors noticed in the 1930s that fingers with a cut nerve stay smooth in water, which showed the wrinkles are not just waterlogged skin.",
    },
    vi: {
      question:
        "Đoán trước: một người bị tai nạn làm đứt dây thần kinh của một ngón tay, rồi ngâm cả hai bàn tay vào bồn tắm. Ngón tay ấy sẽ ra sao?",
      choices: [
        "Nhăn nhanh hơn các ngón khác",
        "Vẫn phẳng lì trong khi các ngón khác nhăn",
        "Nhăn y như các ngón khác",
      ],
      correctIndex: 1,
      explanation:
        "Muốn nhăn thì dây thần kinh phải còn hoạt động. Từ thập niên 1930, các bác sĩ đã thấy ngón tay bị đứt dây thần kinh vẫn phẳng khi ngâm nước, chứng tỏ nếp nhăn không chỉ là chuyện da bị úng nước.",
    },
  },
  coReadPrompts: {
    en: [
      "Which parts of your body went wrinkly the last time you had a long bath or swim?",
      "Why might wrinkly fingers be useful when everything around you is wet?",
      "Scientists disagree about why fingers wrinkle. How could you test one of their ideas at home?",
    ],
    vi: [
      "Lần gần nhất tắm lâu hay đi bơi, những chỗ nào trên người con bị nhăn?",
      "Theo con, ngón tay nhăn có thể giúp ích gì khi mọi thứ xung quanh đều ướt?",
      "Các nhà khoa học vẫn chưa thống nhất vì sao ngón tay nhăn. Con có thể kiểm tra một ý tưởng của họ ở nhà bằng cách nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do fingers go wrinkly in the bath?",
        dek: "After a long soak, your fingertips crinkle up. Your nerves are behind it, not just the water.",
        body: "Splash! You have been in the bath for a long time. Look at your fingertips. They are covered in wrinkly little ridges, like a raisin. Check your toes too. They have gone wrinkly as well. But the skin on your arms and tummy is still smooth. Why only fingers and toes?\n\nMany people think the skin just soaks up water and puffs up, like a sponge. The skin does soak up a little water. But the wrinkles are really your body's own doing. After about five minutes or more in the water, little nerves in your fingers send a message. It tells the tiny tubes that carry blood under your skin to squeeze tighter. With less blood inside, each fingertip gets a tiny bit smaller. The skin on top does not shrink, so it folds into wrinkles.\n\nHow do we know? Long ago, doctors noticed something odd. When a person had hurt the nerve to some of their fingers, those fingers stayed smooth in the bath! Scientists still argue about why we wrinkle. Maybe wrinkly fingers help us hold slippery, wet things. Don't worry: the wrinkles go away a little while after you dry off.",
        keyTakeaways: [
          "Only fingers and toes go wrinkly in water, not the rest of your skin.",
          "Nerves tell tiny blood vessels to squeeze, so the fingertip shrinks a little and the skin folds.",
          "Fingers with a hurt nerve stay smooth, so the wrinkles are not just soaked skin.",
        ],
        didYouKnow:
          "In one small study, people soaked their fingers, then soaked them again the next day. The wrinkles came back in the very same places.",
        quiz: {
          question: "What really makes fingers go wrinkly in the bath?",
          choices: [
            "Water fills the skin like a sponge",
            "Bubbles in the bath push on your skin",
            "Nerves tell tiny blood vessels to squeeze, so the fingertip shrinks",
          ],
          correctIndex: 2,
          explanation:
            "Your nerves send a message to the blood vessels under your skin. They squeeze, the fingertip gets a little smaller, and the skin on top folds into wrinkles.",
        },
        previewQuestion: "Guess: why don't your arms go wrinkly in the bath?",
        tryAtHome: {
          title: "Wrinkly finger watch",
          materials: [
            "A bowl of warm water, checked by a grown-up",
            "A timer",
            "A few pasta shapes or small toys in a cup of water",
            "A towel",
          ],
          steps: [
            "Ask a grown-up to fill a bowl with warm, not hot, water. Put one hand in the water and keep the other hand dry.",
            "Every five minutes, take a quick look at your fingertips. When do the first wrinkles appear? Is the dry hand still smooth?",
            "After 15 to 20 minutes, try picking the pasta shapes out of the cup with your wrinkly fingers, then with your other hand. Which feels less slippery?",
          ],
        },
      },
      explorer: {
        title: "Pruney fingers are a nerve signal, not soggy skin",
        dek: "Fingertip wrinkles appear when nerves tell blood vessels to tighten. Why we evolved them is still an open argument.",
        body: "Spend long enough in a bath or a pool and your fingertips and toes turn pruney. It usually takes about five minutes or more to start, and the wrinkles deepen the longer you stay in. For a long time, people assumed the outer skin simply soaked up water and swelled until it buckled. The outer layer of skin, called the stratum corneum, does absorb some water. That is why soaked fingertips look pale and feel soft. But swelling is not what makes the wrinkles.\n\nThe clue came from people with injured nerves. In the 1930s, doctors noticed that when the median nerve in the arm was cut, the thumb, index and middle fingers stayed smooth in water, while the little finger, which gets its supply from a different nerve, still wrinkled. So wrinkling needs working nerves. The ones involved belong to the sympathetic nervous system, the automatic network that also controls sweating and blood flow. During a soak, these nerves make the small blood vessels in the fingertip tighten, which is called vasoconstriction. The fingertip pad loses a little volume, and the skin on top, which does not shrink with it, gets pulled into folds.\n\nWhat switches the nerves on? One idea is that water seeps in through the tiny openings of sweat ducts, which are crowded into the skin of fingers and toes, and changes the salt balance near the nerve endings.\n\nWhy we wrinkle is a bigger puzzle. In 2011, Mark Changizi and colleagues suggested the wrinkles act like the treads on a car wheel, carrying water away so we can grip in the wet. A 2013 experiment found that people moved wet marbles faster with wrinkled fingers, but a 2014 study could not find the same effect. The case is not closed.",
        keyTakeaways: [
          "Water wrinkling is driven by sympathetic nerves that make fingertip blood vessels tighten.",
          "Fingers with a cut nerve stay smooth, so soaked skin alone cannot explain the wrinkles.",
          "Wrinkles may help us grip wet objects, but experiments disagree.",
        ],
        didYouKnow:
          "Your toes wrinkle for the same reason. If wrinkles really work like treads, they may once have helped our ancestors keep their footing on wet ground.",
        quiz: {
          question: "What did doctors notice about fingers whose nerve had been cut?",
          choices: [
            "They stayed smooth in water",
            "They wrinkled faster than the others",
            "They turned blue in water",
          ],
          correctIndex: 0,
          explanation:
            "Without working nerves, the blood vessels never get the signal to tighten, so the fingertip does not shrink and the skin stays smooth.",
        },
        previewQuestion: "If wrinkles were just soggy skin, would a finger with a cut nerve still wrinkle?",
        tryAtHome: {
          title: "Test the wet-grip idea",
          materials: [
            "20 marbles (keep them away from small children)",
            "Two bowls, one half full of water",
            "A bowl of warm water for soaking, checked by an adult",
            "A towel",
            "A timer and a notebook",
          ],
          steps: [
            "Put the marbles in the bowl of water. Using one dry, smooth hand, move them one at a time into the empty bowl. Time how long it takes.",
            "Dry the marbles and your hand with the towel, then time the same task with dry marbles.",
            "Soak that hand in warm, not hot, water for 20 to 30 minutes, until the fingertips are clearly wrinkled.",
            "Repeat both tasks with your wrinkled hand: wet marbles first, then dry your hand and do the dry marbles. Write down all four times.",
            "Did wrinkles help more with wet marbles than with dry ones? You might also be faster just from practice, so on another day do the wrinkled test first and see whether the result holds.",
          ],
        },
      },
      adult: {
        title: "Pruney fingers: a nerve reflex, not waterlogged skin",
        dek: "Bath wrinkles are made by blood vessels narrowing under nerve control. Doctors use them as a test, and scientists still argue about what they are for.",
        body: "Wrinkled fingertips after a long bath look like simple physics: skin soaks up water, swells and buckles. The outer layer of skin, the stratum corneum, does take up water, which is why soaked fingertips turn pale and soft. But the wrinkles themselves are an active response of the nervous system. Under the skin of the fingertips lies a dense network of small blood vessels controlled by sympathetic nerves, the same automatic wiring that runs sweating and the body's response to cold. After roughly five minutes or more in water, those nerves narrow the vessels, a process called vasoconstriction. The soft pad of the fingertip loses a little volume, and the skin on top, which does not shrink with it, is pulled into folds.\n\nThe best evidence comes from nerve injuries. In the 1930s, doctors noticed that fingers whose median nerve had been severed did not wrinkle in water, while fingers with intact nerves did. Later work confirmed that the response tracks sympathetic nerve function. In 1973 a surgeon named O'Riain proposed water immersion as a simple bedside test of nerve damage in injured hands, and versions of the wrinkle test are still used. Its appeal is that it needs no cooperation, so it works in young children and in people who cannot describe what they feel. Reduced wrinkling has also been reported in conditions that damage small nerves, such as diabetes.\n\nWhat triggers the nerves is less settled. The skin of fingers and toes is packed with sweat glands, and one leading idea is that water entering through the sweat-duct openings dilutes the salt in the surrounding tissue, a change that nearby nerve endings may sense. Consistent with that, fingers are often reported to wrinkle more slowly in very salty water. Anatomy also helps explain why only fingers and toes wrinkle. Their outer skin is unusually thick, crowded with sweat glands and nerve-controlled blood vessels, and firmly attached to the tissue below. Skin on the arm or back is not built that way.\n\nWhy the body bothers is the real puzzle. In 2011, Mark Changizi and colleagues argued that wrinkle patterns resemble drainage channels and may act like rain treads, shedding water so fingers and toes grip better on wet surfaces. In 2013, Kyriacos Kareklas, Daniel Nettle and Tom Smulders at Newcastle University tested this in the journal Biology Letters. Volunteers moved wet glass marbles and fishing weights between containers faster with wrinkled fingers, while wrinkling made no difference for dry objects. In 2014, Haseleu and colleagues in Berlin ran a similar test and found no advantage. So the grip idea is plausible and partly supported, but not proven. The wrinkles may be an adaptation, or simply a side effect of how the body controls blood flow in the fingertips.",
        keyTakeaways: [
          "Water wrinkling is an active response: sympathetic nerves narrow fingertip blood vessels and the skin folds.",
          "Fingers with severed nerves do not wrinkle, which makes the wrinkle test a simple check of nerve function.",
          "Wrinkles may improve grip on wet objects, but studies disagree.",
        ],
        didYouKnow:
          "A numbing cream that also narrows small blood vessels can make dry fingertips wrinkle with no water at all, strong support for the blood-vessel explanation.",
        quiz: {
          question: "Which finding shows that water wrinkling is not just soaked, swollen skin?",
          choices: [
            "Wrinkles appear on the arms as well as the fingers",
            "Soaked fingertips turn pale",
            "Fingers with a severed nerve stay smooth in water",
          ],
          correctIndex: 2,
          explanation:
            "A finger with a cut nerve soaks up as much water as any other, yet it does not wrinkle. That points to a nerve-driven process rather than simple swelling.",
        },
        previewQuestion: "If skin simply soaked up water, why would only your fingers and toes wrinkle?",
      },
      deep_dive: {
        title: "Water-immersion wrinkling: sweat ducts, shrinking pulp, and a disputed grip",
        dek: "The wrinkle reflex runs through sympathetic nerves and fingertip blood vessels. Both its trigger and its purpose are still debated.",
        body: "Water-immersion wrinkling of the hairless skin of the hands and feet was long treated as a passive process: the keratin-rich stratum corneum absorbs water, expands and buckles. That outer layer is many times thicker on the palms and soles than on most of the body, and it does swell in water, which is why soaked fingertips turn white and soft. Swelling alone cannot explain the wrinkles, though. In the 1930s the British physicians Thomas Lewis and George Pickering described patients whose fingers failed to wrinkle in water after injury to the median nerve. Because peripheral nerves carry sympathetic signals as well as sensory and motor ones, the finding pointed to an autonomic mechanism. In 1973 O'Riain proposed immersion wrinkling as an objective bedside test of nerve injury in the hand, and later work by Einar Wilder-Smith and colleagues tied the response to sympathetic vasoconstriction.\n\nThe current model runs roughly like this. The fingertip pulp holds dense capillary beds and arteriovenous anastomoses, shunts that sympathetic nerves can close to conserve heat. During immersion, blood flow in the fingertip falls measurably, the pulp loses volume, and the overlying skin, which is anchored to the tissue beneath, is drawn into ridges and valleys. Other observations fit. A numbing cream containing lidocaine and prilocaine, which also narrows small blood vessels, can wrinkle dry fingertips with no water at all. The toes, which share the same anatomy, behave the same way.\n\nWhat tells the nerves that the hand is wet? The leading hypothesis focuses on eccrine sweat glands, which are packed more densely on the palms and soles than almost anywhere else on the body. Water may diffuse in through the sweat-duct openings and lower the sodium concentration in the tissue around the ducts. That osmotic change could excite nearby nerve endings and set off a sympathetic reflex. The idea fits the observation that fingers are reported to wrinkle more slowly in strongly salty water, where the osmotic gradient is smaller. It also fits a rare clinical sign: in people with cystic fibrosis, whose sweat glands handle salt abnormally, the palms can wrinkle unusually fast and deeply after brief contact with water. The receptor and the full chain of signals have not been identified.\n\nA related question is whether wrinkles form at random, like a crumpled sheet, or follow a fixed template. In a small 2023 study, Guy German and colleagues at Binghamton University in New York soaked volunteers' fingers, photographed the wrinkles, and repeated the soak a day later. The wrinkles reappeared in essentially the same places. The authors suggested that the pattern is set by stable structures under the skin, possibly the layout of the blood vessels. The sample was small, so the finding needs confirming, but it fits the idea that wrinkles are shaped by the pulp beneath rather than by the surface alone.\n\nThe function is where the argument sharpens. In 2011 Mark Changizi and colleagues noted that the wrinkle channels resemble drainage networks and proposed that they work as rain treads, shedding water so fingers and toes grip better on wet surfaces. The delayed onset fits, they argued, because a brief splash does not call for treads. In 2013 Kareklas, Nettle and Smulders reported that volunteers with wrinkled fingers moved wet objects faster, with no difference for dry ones. In 2014 Haseleu and colleagues used a similar task and found no effect on handling wet objects, and no change in touch sensitivity either. Critics also ask why, if wrinkles are so useful, fingers are not wrinkled all the time. One suggested answer is that permanent wrinkles could carry costs, such as blunting touch or snagging on objects, but that remains speculation. For now the grip hypothesis is plausible, partly supported and unresolved, and wrinkling could equally be a side effect of how the body controls blood flow in its extremities.\n\nWhatever its purpose, the reflex is clinically useful. The wrinkle test is a cheap way to check sympathetic nerve function after hand injuries, and it has been studied as a screening aid for nerve damage in diabetes. Reduced or one-sided wrinkling has also been reported in some people with Parkinson's disease. Because it needs no answers from the patient, it suits young children and people who cannot communicate, but it is a crude measure and is used alongside other nerve tests rather than instead of them.",
        keyTakeaways: [
          "Wrinkling needs intact sympathetic nerves that constrict fingertip vessels, so the pulp shrinks and the skin folds.",
          "Water entering the sweat ducts and changing local salt levels is the leading, unproven trigger.",
          "The rain-tread idea has mixed experimental support, and the wrinkle test remains a simple clinical check of nerve function.",
        ],
        didYouKnow:
          "The hairless skin of the fingertips and soles has no oil glands at all, yet it is packed with more sweat glands than almost any other skin on the body.",
        quiz: {
          question: "What did the 2023 Binghamton University study find?",
          choices: [
            "Wrinkles appear only in salty water",
            "When fingers were soaked again, the wrinkles reappeared in essentially the same places",
            "Wrinkled fingers grip dry objects better than smooth ones",
          ],
          correctIndex: 1,
          explanation:
            "The repeat pattern suggests that fixed structures under the skin, possibly the blood vessels, decide where wrinkles form. The study was small and needs confirming.",
        },
        previewQuestion: "If the rain-tread idea is right, why do the wrinkles take minutes to appear?",
        openQuestions: [
          "Which receptors and signals turn water entering the sweat ducts into a sympathetic nerve response?",
          "Do wrinkled fingers and toes really improve grip on wet surfaces in everyday life, and is that why the reflex evolved?",
          "Which structures under the skin fix where each wrinkle forms, and how stable is the pattern over years?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao ngâm nước lâu, ngón tay lại nhăn nheo?",
        dek: "Tắm lâu một chút là đầu ngón tay nhăn lại. Thủ phạm chính là dây thần kinh, chứ không chỉ có nước đâu.",
        body: "Tõm! Con đã nghịch nước trong bồn tắm khá lâu rồi. Thử nhìn đầu ngón tay xem nào. Chúng nhăn nheo như quả nho khô. Nhìn cả ngón chân nữa, cũng nhăn y như vậy. Thế mà da cánh tay, da bụng vẫn phẳng lì. Sao lại chỉ có ngón tay, ngón chân thôi nhỉ?\n\nNhiều người nghĩ da hút nước rồi phồng lên như miếng bọt biển. Da có ngấm một ít nước thật. Nhưng nếp nhăn lại do chính cơ thể con tạo ra. Ngâm nước chừng năm phút hoặc lâu hơn, những dây thần kinh nhỏ xíu ở ngón tay gửi đi một lời nhắn. Lời nhắn bảo các mạch máu li ti dưới da thắt chặt lại. Máu bớt đi, đầu ngón tay nhỏ lại một chút xíu. Lớp da bên ngoài thì không co lại, thế là nó gấp thành nếp nhăn.\n\nLàm sao người ta biết được? Từ rất lâu, các bác sĩ đã để ý một chuyện lạ. Khi dây thần kinh đến một số ngón tay bị tổn thương, những ngón ấy ngâm nước vẫn phẳng lì! Các nhà khoa học vẫn đang tranh luận vì sao chúng ta có nếp nhăn này. Có thể ngón tay nhăn giúp mình cầm đồ trơn ướt chắc hơn. Con đừng lo nhé, lau khô tay một lúc là nếp nhăn biến mất.",
        keyTakeaways: [
          "Ngâm nước lâu, chỉ ngón tay và ngón chân nhăn lại, còn da ở chỗ khác vẫn phẳng.",
          "Dây thần kinh bảo mạch máu li ti thắt lại, đầu ngón nhỏ đi một chút và da gấp thành nếp.",
          "Ngón tay có dây thần kinh bị tổn thương thì không nhăn, nên nếp nhăn không chỉ do da ngấm nước.",
        ],
        didYouKnow:
          "Trong một nghiên cứu nhỏ, mọi người ngâm ngón tay vào nước, hôm sau lại ngâm lần nữa. Nếp nhăn hiện ra đúng y những chỗ cũ.",
        quiz: {
          question: "Điều gì thật sự làm ngón tay nhăn khi ngâm nước lâu?",
          choices: [
            "Nước tràn vào da như vào miếng bọt biển",
            "Bọt xà phòng trong bồn đè lên da",
            "Dây thần kinh bảo mạch máu li ti thắt lại nên đầu ngón nhỏ đi",
          ],
          correctIndex: 2,
          explanation:
            "Dây thần kinh gửi lời nhắn tới các mạch máu dưới da. Mạch máu thắt lại, đầu ngón nhỏ đi một chút, và lớp da bên trên gấp thành nếp nhăn.",
        },
        previewQuestion: "Đoán xem: vì sao cánh tay không nhăn khi con tắm lâu?",
        tryAtHome: {
          title: "Rình xem ngón tay nhăn",
          materials: [
            "Một bát nước ấm, nhờ người lớn kiểm tra độ ấm",
            "Đồng hồ hẹn giờ",
            "Vài cái nui hoặc đồ chơi nhỏ thả trong cốc nước",
            "Một chiếc khăn",
          ],
          steps: [
            "Nhờ người lớn pha một bát nước ấm, không nóng. Nhúng một bàn tay vào nước, tay kia để khô.",
            "Cứ năm phút, con nhấc tay lên ngó nhanh đầu ngón. Khi nào nếp nhăn đầu tiên xuất hiện? Bàn tay khô có còn phẳng không?",
            "Sau chừng 15 đến 20 phút, con thử nhặt nui trong cốc nước bằng những ngón tay đã nhăn, rồi bằng bàn tay kia. Tay nào thấy đỡ trơn hơn?",
          ],
        },
      },
      explorer: {
        title: "Ngón tay nhăn nheo là tín hiệu thần kinh, không phải da bị úng nước",
        dek: "Nếp nhăn ở đầu ngón xuất hiện khi dây thần kinh ra lệnh cho mạch máu thắt lại. Còn vì sao cơ thể lại tiến hóa như thế thì vẫn đang được tranh luận.",
        body: "Ngâm mình đủ lâu trong bồn tắm hay bể bơi, đầu ngón tay và ngón chân của con sẽ nhăn nheo. Thường phải mất chừng năm phút hoặc hơn thì nếp nhăn mới bắt đầu, và càng ngâm lâu chúng càng hằn sâu. Suốt một thời gian dài, người ta cứ nghĩ lớp da ngoài chỉ đơn giản là ngấm nước, trương lên rồi bị dúm lại. Lớp ngoài cùng của da, gọi là lớp sừng, đúng là hút một ít nước. Vì thế đầu ngón ngâm lâu trông trắng bệch và sờ thấy mềm. Nhưng trương nước không phải là thứ tạo ra nếp nhăn.\n\nManh mối đến từ những người bị tổn thương dây thần kinh. Vào thập niên 1930, các bác sĩ để ý rằng khi dây thần kinh giữa ở cánh tay bị đứt, ngón cái, ngón trỏ và ngón giữa ngâm nước vẫn phẳng, trong khi ngón út, do một dây thần kinh khác phụ trách, vẫn nhăn như thường. Vậy là muốn nhăn thì dây thần kinh phải còn hoạt động. Đó là các sợi thuộc hệ thần kinh giao cảm, mạng lưới tự động vẫn lo việc tiết mồ hôi và điều chỉnh dòng máu. Khi ngâm nước, chúng khiến các mạch máu nhỏ ở đầu ngón thắt lại, gọi là co mạch. Búp ngón tay hụt đi một chút thể tích, còn lớp da bên trên không co theo nên bị kéo thành nếp.\n\nVậy cái gì bật công tắc cho dây thần kinh? Một giả thuyết cho rằng nước thấm vào qua miệng những ống tuyến mồ hôi li ti, vốn phân bố dày đặc ở da ngón tay, ngón chân, làm thay đổi độ mặn quanh các đầu dây thần kinh.\n\nCâu hỏi lớn hơn là nếp nhăn để làm gì. Năm 2011, Mark Changizi và cộng sự gợi ý rằng nếp nhăn giống như rãnh trên lốp xe, giúp thoát nước để tay bám chắc hơn khi trời ướt. Một thí nghiệm năm 2013 thấy người ta chuyển những viên bi ướt nhanh hơn khi ngón tay đã nhăn, nhưng một nghiên cứu năm 2014 lại không thấy hiệu ứng ấy. Vụ án này vẫn chưa khép lại.",
        keyTakeaways: [
          "Ngón tay nhăn khi ngâm nước là do dây thần kinh giao cảm làm mạch máu ở đầu ngón co lại.",
          "Ngón tay bị đứt dây thần kinh thì không nhăn, nên riêng chuyện da ngấm nước chưa đủ để giải thích.",
          "Nếp nhăn có thể giúp cầm đồ ướt chắc hơn, nhưng các thí nghiệm cho kết quả trái ngược nhau.",
        ],
        didYouKnow:
          "Ngón chân cũng nhăn vì cùng một lý do. Nếu nếp nhăn thật sự hoạt động như rãnh lốp, có lẽ chúng từng giúp tổ tiên chúng ta đứng vững trên nền đất ướt.",
        quiz: {
          question: "Các bác sĩ nhận thấy gì ở những ngón tay bị đứt dây thần kinh?",
          choices: [
            "Chúng vẫn phẳng khi ngâm nước",
            "Chúng nhăn nhanh hơn các ngón khác",
            "Chúng chuyển sang màu xanh trong nước",
          ],
          correctIndex: 0,
          explanation:
            "Không có dây thần kinh hoạt động, mạch máu chẳng nhận được lệnh thắt lại, nên đầu ngón không nhỏ đi và da vẫn phẳng.",
        },
        previewQuestion: "Nếu nếp nhăn chỉ là da úng nước, thì ngón tay bị đứt dây thần kinh có nhăn không?",
        tryAtHome: {
          title: "Kiểm chứng giả thuyết cầm chắc đồ ướt",
          materials: [
            "20 viên bi (để xa tầm tay các em nhỏ)",
            "Hai cái bát, một bát đựng lưng nước",
            "Một chậu nước ấm để ngâm tay, nhờ người lớn kiểm tra",
            "Một chiếc khăn",
            "Đồng hồ bấm giờ và sổ ghi chép",
          ],
          steps: [
            "Thả bi vào bát nước. Dùng một bàn tay khô, chưa nhăn, nhặt từng viên sang bát không. Bấm giờ xem mất bao lâu.",
            "Lau khô bi và bàn tay bằng khăn, rồi bấm giờ làm lại với bi khô.",
            "Ngâm chính bàn tay đó vào chậu nước ấm, không nóng, chừng 20 đến 30 phút, đến khi đầu ngón nhăn rõ.",
            "Làm lại cả hai lượt bằng bàn tay đã nhăn: bi ướt trước, rồi lau khô tay và làm với bi khô. Ghi cả bốn thời gian vào sổ.",
            "Nếp nhăn giúp ích với bi ướt nhiều hơn bi khô không? Lượt sau có thể nhanh hơn chỉ vì con đã quen tay, nên hôm khác hãy làm lượt tay nhăn trước, xem kết quả có giữ nguyên không.",
          ],
        },
      },
      adult: {
        title: "Ngón tay nhăn khi ngâm nước: phản xạ thần kinh chứ không phải da úng nước",
        dek: "Nếp nhăn khi tắm lâu là do mạch máu co lại dưới sự điều khiển của dây thần kinh. Bác sĩ dùng nó để kiểm tra thần kinh, còn giới khoa học vẫn tranh cãi nó sinh ra để làm gì.",
        body: "Đầu ngón tay nhăn nheo sau khi tắm lâu trông như chuyện vật lý đơn giản: da hút nước, trương lên rồi dúm lại. Lớp ngoài cùng của da, gọi là lớp sừng, đúng là có ngấm nước, nên đầu ngón ngâm lâu mới trắng bệch và mềm nhũn. Nhưng bản thân các nếp nhăn lại là một phản ứng chủ động của hệ thần kinh. Dưới da đầu ngón tay có một mạng lưới mạch máu nhỏ dày đặc, chịu sự điều khiển của dây thần kinh giao cảm, cũng chính là hệ thống tự động lo việc tiết mồ hôi và phản ứng của cơ thể khi gặp lạnh. Sau chừng năm phút hoặc lâu hơn trong nước, các dây thần kinh này làm mạch máu hẹp lại, hiện tượng gọi là co mạch. Phần búp mềm ở đầu ngón hụt đi một chút thể tích, còn lớp da bên trên không co theo, thế là bị kéo thành nếp.\n\nBằng chứng thuyết phục nhất đến từ những ca tổn thương thần kinh. Vào thập niên 1930, các bác sĩ nhận thấy những ngón tay bị đứt dây thần kinh giữa không hề nhăn khi ngâm nước, trong khi các ngón còn nguyên dây thần kinh vẫn nhăn bình thường. Các nghiên cứu sau đó xác nhận phản ứng này phản ánh đúng chức năng thần kinh giao cảm. Năm 1973, một bác sĩ phẫu thuật tên O'Riain đề xuất dùng việc ngâm nước làm phép thử đơn giản ngay tại giường bệnh để kiểm tra dây thần kinh ở bàn tay bị thương, và đến nay nghiệm pháp nhăn da vẫn được dùng dưới nhiều dạng. Ưu điểm của nó là bệnh nhân không cần hợp tác, nên dùng được cho trẻ nhỏ hay người không tự mô tả được cảm giác của mình. Người ta cũng ghi nhận ngón tay nhăn kém hơn ở những bệnh làm tổn thương các dây thần kinh nhỏ, như đái tháo đường.\n\nĐiều gì kích hoạt dây thần kinh thì chưa ngã ngũ. Da ngón tay, ngón chân chứa dày đặc tuyến mồ hôi, và một giả thuyết hàng đầu cho rằng nước thấm vào qua miệng các ống mồ hôi làm loãng lượng muối trong mô xung quanh, một thay đổi mà các đầu dây thần kinh gần đó có thể cảm nhận được. Khớp với ý này, nhiều nghiên cứu ghi nhận ngón tay nhăn chậm hơn trong nước rất mặn. Cấu tạo da cũng góp phần giải thích vì sao chỉ ngón tay và ngón chân nhăn. Lớp da ngoài ở đây dày khác thường, nhiều tuyến mồ hôi và mạch máu chịu sự điều khiển của thần kinh, lại bám chắc vào lớp mô bên dưới. Da ở cánh tay hay lưng không được cấu tạo như vậy.\n\nVì sao cơ thể phải nhọc công như thế mới là câu đố thật sự. Năm 2011, Mark Changizi và cộng sự lập luận rằng các nếp nhăn trông giống mạng lưới rãnh thoát nước, và có thể hoạt động như rãnh lốp xe đi mưa, dẫn nước ra ngoài để ngón tay, ngón chân bám tốt hơn trên bề mặt ướt. Năm 2013, Kyriacos Kareklas, Daniel Nettle và Tom Smulders ở Đại học Newcastle, Anh, kiểm chứng ý này trên tạp chí Biology Letters. Tình nguyện viên chuyển bi thủy tinh và quả chì câu cá ướt từ hộp này sang hộp kia nhanh hơn khi ngón tay đã nhăn, còn với đồ vật khô thì nếp nhăn chẳng tạo ra khác biệt gì. Năm 2014, Haseleu và cộng sự ở Berlin, Đức, làm một thí nghiệm tương tự nhưng không thấy lợi thế nào. Như vậy, giả thuyết bám chắc nghe hợp lý và có một phần bằng chứng, nhưng chưa được chứng minh. Nếp nhăn có thể là một sự thích nghi, cũng có thể chỉ là hệ quả phụ của cách cơ thể điều khiển dòng máu ở đầu ngón.",
        keyTakeaways: [
          "Nhăn da khi ngâm nước là một phản ứng chủ động: dây thần kinh giao cảm làm hẹp mạch máu ở đầu ngón và da gấp thành nếp.",
          "Ngón tay bị đứt dây thần kinh không nhăn, nên nghiệm pháp nhăn da trở thành cách đơn giản để kiểm tra thần kinh.",
          "Nếp nhăn có thể giúp cầm đồ ướt chắc hơn, nhưng các nghiên cứu chưa thống nhất.",
        ],
        didYouKnow:
          "Một loại kem gây tê có tác dụng làm co các mạch máu nhỏ có thể khiến đầu ngón tay khô ráo nhăn lại mà không cần chút nước nào, một bằng chứng mạnh cho lời giải thích về mạch máu.",
        quiz: {
          question: "Phát hiện nào cho thấy nhăn da khi ngâm nước không chỉ là da ngấm nước rồi trương lên?",
          choices: [
            "Nếp nhăn xuất hiện cả ở cánh tay lẫn ngón tay",
            "Đầu ngón ngâm lâu chuyển sang trắng bệch",
            "Ngón tay bị đứt dây thần kinh vẫn phẳng khi ngâm nước",
          ],
          correctIndex: 2,
          explanation:
            "Ngón tay bị đứt dây thần kinh vẫn ngấm nước như mọi ngón khác, vậy mà không nhăn. Điều đó cho thấy đây là một quá trình do thần kinh điều khiển, chứ không đơn thuần là trương nước.",
        },
        previewQuestion: "Nếu da chỉ đơn giản là ngấm nước, sao lại chỉ có ngón tay và ngón chân bị nhăn?",
      },
      deep_dive: {
        title: "Nhăn da khi ngâm nước: ống mồ hôi, búp ngón co lại và cuộc tranh luận về độ bám",
        dek: "Phản xạ nhăn da chạy qua dây thần kinh giao cảm và mạch máu ở đầu ngón. Cả cơ chế khởi phát lẫn mục đích của nó vẫn còn đang được tranh luận.",
        body: "Hiện tượng nhăn da khi ngâm nước ở vùng da không lông của bàn tay, bàn chân từ lâu được coi là một quá trình thụ động: lớp sừng giàu keratin hút nước, nở ra rồi bị dúm lại. Lớp sừng ở lòng bàn tay, lòng bàn chân dày hơn nhiều lần so với phần lớn các vùng da khác, và đúng là nó trương lên trong nước, vì thế đầu ngón ngâm lâu mới trắng bệch và mềm. Thế nhưng chỉ riêng chuyện trương nước không giải thích được nếp nhăn. Vào thập niên 1930, hai bác sĩ người Anh Thomas Lewis và George Pickering mô tả những bệnh nhân có ngón tay không nhăn khi ngâm nước sau khi bị tổn thương dây thần kinh giữa. Vì dây thần kinh ngoại biên mang cả sợi giao cảm bên cạnh sợi cảm giác và sợi vận động, phát hiện này hướng sự chú ý về một cơ chế thần kinh tự chủ. Năm 1973, bác sĩ phẫu thuật O'Riain đề xuất dùng hiện tượng nhăn da khi ngâm nước làm một phép thử khách quan ngay tại giường bệnh để đánh giá tổn thương thần kinh ở bàn tay. Về sau, Einar Wilder-Smith và cộng sự đã gắn phản ứng này với hiện tượng co mạch do thần kinh giao cảm điều khiển.\n\nMô hình hiện nay đại để như sau. Búp ngón tay chứa những mạng mao mạch dày đặc và các nối thông động tĩnh mạch, những đường tắt mà dây thần kinh giao cảm có thể khép lại để giữ nhiệt. Khi ngâm nước, lượng máu chảy qua đầu ngón giảm xuống đến mức đo được, búp ngón hụt thể tích, và lớp da bên trên, vốn được neo vào mô bên dưới, bị kéo thành những gờ và rãnh. Nhiều quan sát khác cũng khớp. Một loại kem gây tê chứa lidocaine và prilocaine, vốn cũng làm co các mạch máu nhỏ, có thể làm đầu ngón tay khô ráo nhăn lại mà không cần một giọt nước. Ngón chân, có cấu tạo tương tự, cũng phản ứng y như vậy.\n\nVậy điều gì báo cho dây thần kinh biết bàn tay đang ướt? Giả thuyết hàng đầu xoay quanh các tuyến mồ hôi eccrine, vốn tập trung ở lòng bàn tay, lòng bàn chân dày đặc hơn gần như mọi nơi khác trên cơ thể. Nước có thể khuếch tán vào qua miệng ống mồ hôi, làm giảm nồng độ natri trong mô quanh ống. Sự thay đổi thẩm thấu ấy có thể kích thích các đầu dây thần kinh gần đó và khởi động một phản xạ giao cảm. Ý tưởng này khớp với ghi nhận rằng ngón tay nhăn chậm hơn trong nước rất mặn, nơi chênh lệch thẩm thấu nhỏ hơn. Nó cũng khớp với một dấu hiệu lâm sàng hiếm gặp: ở người bệnh xơ nang, vốn có tuyến mồ hôi xử lý muối bất thường, lòng bàn tay có thể nhăn nhanh và sâu khác thường chỉ sau một lúc chạm nước. Tuy vậy, thụ thể và toàn bộ chuỗi tín hiệu vẫn chưa được xác định.\n\nMột câu hỏi liên quan là nếp nhăn hình thành ngẫu nhiên như tờ giấy bị vò, hay theo một khuôn cố định. Trong một nghiên cứu nhỏ năm 2023, Guy German và cộng sự ở Đại học Binghamton, bang New York, cho tình nguyện viên ngâm ngón tay, chụp ảnh các nếp nhăn, rồi ngâm lại vào hôm sau. Nếp nhăn hiện ra gần như đúng những vị trí cũ. Các tác giả cho rằng hoa văn này do những cấu trúc ổn định bên dưới da quyết định, có thể là cách bố trí các mạch máu. Vì số người tham gia ít nên kết quả cần được kiểm chứng thêm, nhưng nó phù hợp với ý tưởng rằng nếp nhăn được định hình bởi phần búp ngón bên dưới chứ không chỉ bởi bề mặt da.\n\nChức năng của nếp nhăn mới là chỗ cuộc tranh luận nóng lên. Năm 2011, Mark Changizi và cộng sự nhận xét rằng các rãnh nhăn trông giống mạng lưới thoát nước và đề xuất rằng chúng hoạt động như rãnh lốp xe đi mưa, dẫn nước đi để ngón tay, ngón chân bám tốt hơn trên bề mặt ướt. Theo họ, việc nếp nhăn xuất hiện chậm cũng hợp lý, vì chỉ bị té nước một chút thì chưa cần đến rãnh lốp. Năm 2013, Kareklas, Nettle và Smulders công bố rằng tình nguyện viên có ngón tay nhăn chuyển đồ vật ướt nhanh hơn, còn với đồ vật khô thì không có khác biệt. Năm 2014, Haseleu và cộng sự dùng một bài kiểm tra tương tự và không thấy tác dụng nào lên việc cầm nắm đồ ướt, cũng như lên độ nhạy xúc giác. Những người hoài nghi còn hỏi: nếu nếp nhăn có ích đến thế, sao ngón tay không nhăn sẵn suốt ngày? Một câu trả lời được nêu ra là nếp nhăn thường trực có thể phải trả giá, chẳng hạn làm xúc giác kém nhạy hay dễ vướng vào đồ vật, nhưng đó mới chỉ là phỏng đoán. Hiện tại, giả thuyết bám chắc nghe hợp lý, có một phần bằng chứng nhưng chưa ngã ngũ, và hiện tượng nhăn da cũng hoàn toàn có thể chỉ là hệ quả phụ của cách cơ thể điều tiết dòng máu ở tay chân.\n\nDù mục đích là gì, phản xạ này vẫn có ích trong y khoa. Nghiệm pháp nhăn da là cách rẻ tiền để kiểm tra chức năng thần kinh giao cảm sau chấn thương bàn tay, và đã được nghiên cứu như một công cụ hỗ trợ sàng lọc tổn thương thần kinh ở người đái tháo đường. Hiện tượng nhăn kém, hoặc chỉ nhăn kém ở một bên tay, cũng đã được ghi nhận ở một số người mắc bệnh Parkinson. Vì không cần bệnh nhân trả lời gì, phép thử này phù hợp với trẻ nhỏ và người không giao tiếp được, nhưng nó khá thô sơ, nên thường được dùng cùng các xét nghiệm thần kinh khác chứ không thay thế chúng.",
        keyTakeaways: [
          "Hiện tượng nhăn cần dây thần kinh giao cảm còn nguyên vẹn để làm co mạch ở đầu ngón, khiến búp ngón hụt thể tích và da gấp nếp.",
          "Nước thấm qua ống mồ hôi làm thay đổi nồng độ muối tại chỗ là cơ chế khởi phát hàng đầu, nhưng chưa được chứng minh.",
          "Giả thuyết rãnh lốp đi mưa có bằng chứng thí nghiệm trái chiều, còn nghiệm pháp nhăn da vẫn là một phép kiểm tra thần kinh đơn giản trong lâm sàng.",
        ],
        didYouKnow:
          "Vùng da không lông ở đầu ngón tay và lòng bàn chân hoàn toàn không có tuyến dầu, nhưng lại chứa dày đặc tuyến mồ hôi, nhiều hơn gần như mọi vùng da khác trên cơ thể.",
        quiz: {
          question: "Nghiên cứu năm 2023 ở Đại học Binghamton phát hiện điều gì?",
          choices: [
            "Nếp nhăn chỉ xuất hiện trong nước mặn",
            "Khi ngâm lại, nếp nhăn hiện ra gần như đúng những vị trí cũ",
            "Ngón tay nhăn cầm đồ khô chắc hơn ngón tay phẳng",
          ],
          correctIndex: 1,
          explanation:
            "Việc hoa văn lặp lại gợi ý rằng những cấu trúc cố định dưới da, có thể là mạch máu, quyết định chỗ nếp nhăn hình thành. Nghiên cứu còn nhỏ và cần được kiểm chứng thêm.",
        },
        previewQuestion: "Nếu giả thuyết rãnh lốp đúng, sao nếp nhăn phải mất mấy phút mới xuất hiện?",
        openQuestions: [
          "Thụ thể và tín hiệu nào biến dòng nước thấm vào ống mồ hôi thành một phản ứng của dây thần kinh giao cảm?",
          "Ngón tay, ngón chân nhăn có thật sự giúp bám tốt hơn trên bề mặt ướt trong đời sống thường ngày không, và đó có phải lý do phản xạ này tiến hóa?",
          "Những cấu trúc nào dưới da quyết định vị trí của từng nếp nhăn, và hoa văn ấy ổn định đến mức nào qua nhiều năm?",
        ],
      },
    },
  },
});
