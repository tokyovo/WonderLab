import { defineTopic, svg } from "../define.ts";

export const whyCoffeeWakesYouUp = defineTopic({
  slug: "why-coffee-wakes-you-up",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="256" cy="74" r="34" fill="#F6C453"/>
     <path d="M256 26 L256 14 M292 38 L301 29 M304 74 L314 74 M220 38 L211 29 M290 110 L299 119" stroke="#F6C453" stroke-width="4" stroke-linecap="round"/>
     <path d="M40 40 L56 40 L40 58 L56 58" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.7"/>
     <path d="M70 24 L80 24 L70 36 L80 36" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.45"/>
     <path d="M90 10 L96 10 L90 18 L96 18" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.25"/>
     <rect x="0" y="164" width="320" height="36" fill="#C9844A"/>
     <rect x="0" y="160" width="320" height="8" fill="#6B4F3A"/>
     <ellipse cx="160" cy="166" rx="46" ry="5" fill="#2B2D42" opacity="0.3"/>
     <polygon points="122,92 198,92 190,164 130,164" fill="#F4F1EA" opacity="0.3"/>
     <polygon points="125,116 195,116 191,150 129,150" fill="#6B4F3A"/>
     <polygon points="129,150 191,150 190,162 130,162" fill="#F4E1C1"/>
     <polygon points="140,112 152,104 162,114 150,122" fill="#F4F1EA" opacity="0.75"/>
     <polygon points="160,120 174,114 182,126 168,132" fill="#F4F1EA" opacity="0.6"/>
     <path d="M122 92 L130 164 L190 164 L198 92" stroke="#F4F1EA" stroke-width="3" stroke-linejoin="round" fill="none"/>
     <rect x="176" y="98" width="5" height="54" rx="2" fill="#F4F1EA" opacity="0.5"/>
     <ellipse cx="160" cy="90" rx="44" ry="6" fill="#8C7A66"/>
     <rect x="138" y="58" width="44" height="32" rx="3" fill="#8C7A66"/>
     <rect x="138" y="58" width="10" height="32" fill="#F4F1EA" opacity="0.25"/>
     <ellipse cx="160" cy="58" rx="25" ry="6" fill="#F4F1EA" opacity="0.9"/>
     <rect x="154" y="46" width="12" height="10" rx="3" fill="#8C7A66"/>
     <circle cx="160" cy="102" r="3" fill="#6B4F3A"/>
     <ellipse cx="66" cy="176" rx="10" ry="7" fill="#6B4F3A"/>
     <path d="M58 176 Q66 172 74 176" stroke="#C9844A" stroke-width="2" fill="none"/>
     <ellipse cx="90" cy="182" rx="10" ry="7" fill="#6B4F3A"/>
     <path d="M82 182 Q90 178 98 182" stroke="#C9844A" stroke-width="2" fill="none"/>
     <ellipse cx="252" cy="180" rx="10" ry="7" fill="#6B4F3A"/>
     <path d="M244 180 Q252 176 260 180" stroke="#C9844A" stroke-width="2" fill="none"/>`,
    "#355070",
  ),
  relatedSlugs: ["why-we-dream", "pho-broth-chemistry", "why-we-get-deja-vu"],
  vocabulary: [
    {
      id: "adenosine",
      term: { en: "adenosine", vi: "adenosine" },
      explanation: {
        en: "A small molecule that builds up in the brain while you are awake and helps make you feel sleepy.",
        vi: "Một phân tử nhỏ tích tụ dần trong não khi ta thức và góp phần làm ta thấy buồn ngủ.",
      },
    },
    {
      id: "sleep-pressure",
      term: { en: "sleep pressure", vi: "áp lực giấc ngủ" },
      explanation: {
        en: "The growing need for sleep that builds the longer you stay awake. Sleep is what clears it.",
        vi: "Nhu cầu ngủ tăng dần theo thời gian ta thức. Chỉ có giấc ngủ mới xóa được nó.",
      },
    },
    {
      id: "receptor",
      term: { en: "receptor", vi: "thụ thể" },
      explanation: {
        en: "A docking site on a cell. When the right molecule fits in, the cell gets a message.",
        vi: "Một chỗ gắn trên bề mặt tế bào. Khi đúng phân tử gắn vào, tế bào nhận được một thông điệp.",
      },
    },
    {
      id: "half-life",
      term: { en: "half-life", vi: "thời gian bán thải" },
      explanation: {
        en: "How long the body takes to clear half of a substance. For caffeine in adults it is often around 3 to 7 hours.",
        vi: "Khoảng thời gian cơ thể cần để đào thải một nửa lượng chất. Với caffeine ở người lớn, con số này thường vào khoảng 3 đến 7 giờ.",
      },
    },
    {
      id: "robusta",
      term: { en: "robusta", vi: "cà phê vối (robusta)" },
      explanation: {
        en: "A hardy coffee species grown widely in Vietnam's Central Highlands. Its beans hold roughly twice the caffeine of arabica beans.",
        vi: "Loài cà phê khỏe, dễ trồng, phủ khắp Tây Nguyên. Hạt robusta chứa lượng caffeine gần gấp đôi hạt arabica.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Coffee gives your body extra energy.",
      reality:
        "Black coffee has almost no calories, so it adds no real energy. Caffeine blocks the brain's tiredness signal, adenosine, so you feel more alert while your need for sleep keeps building in the background.",
    },
    vi: {
      myth: "Cà phê nạp thêm năng lượng cho cơ thể.",
      reality:
        "Cà phê đen gần như không có calo, nên không thêm chút năng lượng thật nào. Caffeine chặn tín hiệu mệt mỏi của não là adenosine, khiến ta thấy tỉnh táo hơn, trong khi nhu cầu ngủ vẫn âm thầm tăng lên.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what happens to your tiredness while caffeine is working?",
      choices: [
        "It disappears for good",
        "It is hidden, but keeps building up",
        "It turns into extra muscle power",
      ],
      correctIndex: 1,
      explanation:
        "Caffeine blocks the sleepy signal without removing it. When the caffeine wears off, the built-up tiredness is still there.",
    },
    vi: {
      question: "Đoán trước: khi caffeine đang có tác dụng, cơn mệt của mình đi đâu?",
      choices: [
        "Biến mất hẳn",
        "Bị che đi, nhưng vẫn tiếp tục dồn lại",
        "Biến thành sức mạnh cho cơ bắp",
      ],
      correctIndex: 1,
      explanation:
        "Caffeine chặn tín hiệu buồn ngủ chứ không xóa nó đi. Khi caffeine hết tác dụng, cơn mệt dồn lại vẫn còn nguyên.",
    },
  },
  coReadPrompts: {
    en: [
      "What helps you feel wide awake in the morning, without any coffee?",
      "Why do you think doctors say kids should skip caffeine?",
      "If caffeine hides tiredness instead of removing it, what happens when it wears off?",
    ],
    vi: [
      "Buổi sáng, điều gì giúp con thấy tỉnh táo mà không cần cà phê?",
      "Theo con, vì sao bác sĩ khuyên trẻ em không nên dùng caffeine?",
      "Nếu caffeine chỉ che cơn mệt chứ không xóa nó, thì khi caffeine hết tác dụng chuyện gì sẽ xảy ra?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does coffee wake you up?",
        dek: "Coffee does not make new energy. It hides the brain's sleepy signal for a while, and that is why it is a grown-up drink.",
        body: "Many grown-ups start the morning with a cup of coffee. They say it helps them feel awake. Here is the secret. While you are awake, your brain makes a tiny chemical called adenosine. The longer you stay up, the more of it piles up, like sand filling the bottom of a sand timer. When there is a lot of it, you feel sleepy. Scientists call this sleep pressure.\n\nCoffee has caffeine in it, and caffeine is shaped a lot like adenosine. It slips into the little parking spots in the brain where adenosine usually lands, but it does not pass on the sleepy message. So the grown-up feels less sleepy for a few hours. The adenosine is still there, though. Only sleep clears it away.\n\nCaffeine is not good for kids. Your body is smaller, so even a little caffeine acts strongly. It can make it hard to fall asleep, make your heart race, or upset your tummy. Kids need plenty of real sleep to grow, so doctors say children should skip coffee and energy drinks.",
        keyTakeaways: [
          "A sleepy chemical called adenosine piles up in your brain while you are awake.",
          "Caffeine sits in adenosine's spots, so the sleepy message gets quieter for a while.",
          "Caffeine is not for kids. Real sleep is what clears the sleepiness away.",
        ],
        didYouKnow:
          "Coffee beans are the seeds of a small red fruit called a coffee cherry. Vietnam grows more coffee than almost any other country in the world.",
        quiz: {
          question: "What does caffeine do in a grown-up's brain?",
          choices: [
            "It makes brand-new sleep",
            "It fills up the tummy so you are not tired",
            "It sits in the sleepy chemical's spots so the sleepy message is quieter",
          ],
          correctIndex: 2,
          explanation:
            "Caffeine looks a lot like adenosine, so it takes adenosine's spots without passing on the sleepy message.",
        },
        previewQuestion: "Guess: does coffee give your body new energy, or does it hide tiredness?",
        tryAtHome: {
          title: "The sleepy beans jar",
          materials: [
            "A clear jar or cup",
            "A handful of dried beans or buttons",
            "A scarf or small towel",
            "A grown-up helper",
          ],
          steps: [
            "Pretend the jar is your brain. Drop in one bean for every hour you have been awake today. That pile is your sleep pressure.",
            "Now cover the jar with the scarf. You cannot see the beans anymore. That is what caffeine does: it hides the sleepy feeling.",
            "Lift the scarf. The beans are all still there! Only sleep empties the jar, so tip them out at bedtime. Keep the beans away from babies, who might put them in their mouths.",
          ],
        },
      },
      explorer: {
        title: "Caffeine, the look-alike key",
        dek: "Caffeine fits into the brain's adenosine receptors like a fake key in a lock, blocking the signal that says it is time to rest.",
        body: "Your brain cells use energy all day long. One leftover from that work is a molecule called adenosine, and it builds up the longer you stay awake. Adenosine fits into receptors, tiny docking sites on brain cells, and when it does, it calms those cells down. That steady build-up is called sleep pressure, and it is a big part of why your eyelids feel heavy at night. While you sleep, adenosine levels fall again, so you wake up refreshed.\n\nCaffeine has a shape very close to adenosine. It slides into the same receptors, mainly two kinds called A1 and A2A, but it does not switch them on. Picture a key that fits a lock but will not turn. While caffeine sits in the lock, the real key cannot get in, so the slow-down message is muffled. A cup of coffee usually starts working within about 15 to 45 minutes. In adults, half of the caffeine is often still in the body around 3 to 7 hours later, and that time varies a lot from person to person.\n\nThere is a catch. Caffeine does not remove adenosine. When it wears off, the sleep pressure is still waiting. Caffeine is also not meant for growing bodies. Doctors advise children and teens to avoid energy drinks and keep caffeine low or skip it, because sleep is when your brain sorts what you learned and your body does much of its growing.",
        keyTakeaways: [
          "Adenosine builds up while you are awake and creates sleep pressure.",
          "Caffeine blocks adenosine receptors without switching them on, like a key that fits but will not turn.",
          "Caffeine hides sleep pressure but does not clear it, and it is not recommended for kids and teens.",
        ],
        didYouKnow:
          "Coffee plants are not the only ones that make caffeine. Tea leaves, cacao beans, and guarana seeds have it too, and scientists think it may help protect some plants from insects that nibble them.",
        quiz: {
          question: "Why can caffeine block adenosine's message?",
          choices: [
            "Its shape fits the same receptors without switching them on",
            "It makes the heart pump all the adenosine out of the brain",
            "It stops the brain from making adenosine at all",
          ],
          correctIndex: 0,
          explanation:
            "Caffeine looks enough like adenosine to sit in its receptors, but it does not trigger them, so the calming signal is blocked.",
        },
        previewQuestion: "If caffeine does not give you energy, how does it make you feel more awake?",
        tryAtHome: {
          title: "A key that fits but will not turn",
          materials: [
            "A padlock with its key",
            "A similar key that slides in but does not turn (ask an adult to find one)",
          ],
          steps: [
            "With an adult, put the right key in the lock and turn it. That is adenosine passing on its calm-down message.",
            "Take it out and slide in the look-alike key. It fits, but it will not turn. That is caffeine sitting in the receptor.",
            "Leave the look-alike key in place and try to put the real key in. There is no room! This is how caffeine keeps adenosine from passing on its message.",
          ],
        },
      },
      adult: {
        title: "How caffeine borrows time from sleep",
        dek: "Caffeine hides the brain's tiredness signal instead of removing it, and that trade brings tolerance, withdrawal, and lighter sleep.",
        body: "Tiredness has a chemical side. As brain cells use energy through the day, adenosine accumulates outside them, including in regions that help regulate sleep and wakefulness. Adenosine binds to receptors that dampen the activity of wake-promoting neurons. The longer you stay awake, the stronger this pull becomes, and sleep researchers call it sleep pressure. Sleep clears it, which is one reason a full night leaves you sharp.\n\nCaffeine is an adenosine receptor antagonist. Its structure resembles adenosine closely enough to occupy the A1 and A2A receptors without activating them. With the brake released, arousal systems run more freely and you feel alert and focused. Caffeine is absorbed quickly, and many people notice it within 15 to 45 minutes. Its half-life in healthy adults is often quoted at roughly 3 to 7 hours, but the range is wide. The liver enzyme CYP1A2 does most of the clearing, and genetics, smoking (which speeds clearance), pregnancy, and some medications (which slow it) all shift the number.\n\nRegular drinkers adapt. Part of the adaptation appears to involve the brain adding adenosine receptors, so the same cup does less and skipping it feels worse. Withdrawal often brings headache, fatigue, and low mood, usually starting 12 to 24 hours after the last dose and fading over a few days to about a week.\n\nCaffeine postpones the bill rather than paying it. In one sleep-lab study, a large dose taken six hours before bed still cut total sleep by about an hour, and many people did not notice the loss. Health agencies such as the US FDA and the European Food Safety Authority suggest that up to about 400 mg a day is generally not linked to harm for most healthy adults, with lower limits during pregnancy, and they advise caution or avoidance for children. A cup of brewed coffee often holds roughly 80 to 100 mg, though strength varies a great deal.\n\nIn Vietnam the topic is personal. The country is one of the world's largest coffee producers, and most of its crop is robusta grown in the Central Highlands around Buôn Ma Thuột. Robusta beans carry roughly twice the caffeine of arabica, so a small glass of cà phê sữa đá, slow-dripped through a metal phin over condensed milk and ice, can pack more of a punch than its size suggests. Hanoi's whipped-egg cà phê trứng is gentler on the eye but still built on strong coffee.",
        keyTakeaways: [
          "Caffeine blocks A1 and A2A adenosine receptors, masking sleep pressure rather than clearing it.",
          "Half-life is roughly 3 to 7 hours in adults and varies with genes, smoking, pregnancy, and medications.",
          "Late caffeine can shorten sleep without you noticing, and regular use brings tolerance and withdrawal.",
        ],
        didYouKnow:
          "Vietnam is usually ranked the world's second-largest coffee producer, after Brazil, and the largest grower of robusta.",
        quiz: {
          question: "What happens to adenosine while caffeine is working?",
          choices: [
            "Caffeine destroys it",
            "It keeps accumulating, but its signal is blocked",
            "It is converted into usable energy",
          ],
          correctIndex: 1,
          explanation:
            "Caffeine occupies the receptors, not the adenosine. Sleep pressure keeps rising and returns when the caffeine wears off.",
        },
        previewQuestion: "Why can an afternoon coffee still cost you sleep at night?",
      },
      deep_dive: {
        title: "Adenosine, receptors, and the pharmacology of a morning cup",
        dek: "From A2A receptors in arousal circuits to liver enzymes and receptor upregulation, caffeine's effects rest on biology that differs from person to person.",
        body: "Sleep is regulated by two interacting processes: a circadian clock that times alertness across the day, and a homeostatic drive that grows with time awake. Adenosine is a leading candidate signal for the homeostatic side. In the 1990s Tarja Porkka-Heiskanen and colleagues measured extracellular adenosine in the basal forebrain of cats and found that it rose during prolonged wakefulness and fell during recovery sleep. Adenosine is tied to energy metabolism, since it is a breakdown product of ATP, and glial cells release it too. It is probably not the only sleep-pressure signal, and other molecules and changes at synapses are under active study.\n\nOf the four adenosine receptor subtypes, A1 and A2A matter most for wakefulness. A1 receptors are widespread and generally inhibit neurons, including wake-promoting cells in the basal forebrain. A2A receptors are concentrated in the striatum and nucleus accumbens, where they sit beside dopamine D2 receptors and oppose their signalling. Caffeine, a methylxanthine, is a nonselective antagonist at both. In 2005 Zhi-Li Huang and colleagues reported that mice lacking A2A receptors showed no wake-promoting response to caffeine, while mice lacking A1 still did, pointing to A2A as the main route to arousal, at least in mice. Other actions of caffeine, such as inhibiting phosphodiesterase enzymes, need concentrations well above what coffee delivers.\n\nCaffeine is absorbed almost completely from the gut, with peak blood levels typically 30 to 60 minutes after drinking, sometimes later with food. Most of it, around 95 percent by common estimates, is metabolised by the liver enzyme CYP1A2 into paraxanthine and other methylxanthines, some of which are active themselves. Half-life in healthy adults is usually cited as about 3 to 7 hours, with a wider spread in practice. Smoking induces CYP1A2 and can shorten it markedly. Late pregnancy and oral contraceptives lengthen it, and the antidepressant fluvoxamine, a strong CYP1A2 inhibitor, slows clearance dramatically. Variants in the CYP1A2 gene sort people into faster and slower metabolisers, and variants in ADORA2A, the gene for the A2A receptor, have been linked to how much caffeine disturbs a person's sleep or raises anxiety. Bean choice adds more spread: robusta, the species behind most Vietnamese coffee, contains roughly twice the caffeine of arabica by dry weight.\n\nChronic intake produces tolerance to many effects. Animal studies show adenosine receptor upregulation after repeated caffeine, and that is the standard explanation, though human evidence is thinner and other adaptations likely contribute. Stopping abruptly causes a recognized withdrawal syndrome, listed in the DSM-5, with headache as its hallmark. A common explanation is vascular: caffeine narrows blood vessels in the brain, and they widen again when it is withdrawn. Some researchers argue that much of the morning boost regular drinkers feel is relief from overnight withdrawal rather than a net gain in alertness. That claim is still debated.\n\nCaffeine masks sleep need rather than erasing it. In a 2013 study by Christopher Drake and colleagues, 400 mg taken six hours before bedtime reduced objectively measured sleep by about an hour, while participants' own sleep diaries underestimated the effect. Guidance from bodies such as the US FDA and EFSA treats about 400 mg a day as generally not associated with harm for healthy adults, with lower limits in pregnancy and caution for children and adolescents.",
        keyTakeaways: [
          "Adenosine is a leading, but probably not the only, signal of homeostatic sleep pressure.",
          "Mouse studies point to A2A receptors as caffeine's main route to wakefulness.",
          "CYP1A2 activity, ADORA2A variants, smoking, pregnancy, and drugs make caffeine's effects highly individual.",
        ],
        didYouKnow:
          "Paraxanthine, the main product of caffeine breakdown in people, is itself an adenosine receptor blocker, so part of a coffee's effect comes from what the liver makes of it.",
        quiz: {
          question: "In 2005 mouse experiments, which receptor did caffeine need in order to promote wakefulness?",
          choices: ["The A1 receptor", "The dopamine D2 receptor", "The A2A receptor"],
          correctIndex: 2,
          explanation:
            "Mice lacking A2A receptors did not respond to caffeine with extra wakefulness, while mice lacking A1 receptors still did.",
        },
        previewQuestion:
          "Does a regular coffee drinker gain real alertness, or mostly undo last night's withdrawal?",
        openQuestions: [
          "How much of sleep pressure is carried by adenosine, and which other molecules or synaptic changes share the job?",
          "Do habitual coffee drinkers gain any net alertness, or mainly reverse their own overnight withdrawal?",
          "How do genes such as CYP1A2 and ADORA2A combine with habits and health to set one person's sensible caffeine limit?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tại sao cà phê làm người ta tỉnh ngủ?",
        dek: "Cà phê không tạo ra sức lực mới. Nó chỉ che tạm lời nhắn buồn ngủ của não, và vì thế cà phê là đồ uống của người lớn.",
        body: "Nhiều người lớn bắt đầu buổi sáng bằng một ly cà phê. Họ bảo uống vào là thấy tỉnh hẳn. Bí mật nằm trong bộ não. Khi mình thức, não tạo ra một chất rất nhỏ tên là adenosine. Thức càng lâu, chất này dồn lại càng nhiều, giống như cát chảy dần xuống đáy chiếc đồng hồ cát. Khi nó dồn đầy, mình thấy buồn ngủ. Các nhà khoa học gọi đó là áp lực giấc ngủ.\n\nTrong cà phê có caffeine, và caffeine có hình dạng rất giống adenosine. Nó chui vào đúng những chỗ đậu nhỏ xíu trong não, nơi adenosine hay đậu vào, nhưng lại không chuyển lời nhắn buồn ngủ đi. Thế là người lớn thấy bớt buồn ngủ trong vài tiếng. Có điều, adenosine vẫn còn nguyên ở đó. Chỉ giấc ngủ mới dọn sạch được nó.\n\nCaffeine không tốt cho các bạn nhỏ. Cơ thể bạn còn bé, nên chỉ một chút caffeine cũng tác động mạnh. Nó có thể làm bạn khó ngủ, tim đập thình thịch hay đau bụng. Trẻ em cần ngủ thật đủ để lớn, nên bác sĩ khuyên các bạn nhỏ đừng uống cà phê hay nước tăng lực. Ly cà phê sữa đá thơm lừng ấy, mình cứ để dành cho người lớn nhé.",
        keyTakeaways: [
          "Khi mình thức, một chất gây buồn ngủ tên là adenosine dồn dần lên trong não.",
          "Caffeine chiếm chỗ của adenosine, nên lời nhắn buồn ngủ nhỏ đi một lúc.",
          "Caffeine không dành cho trẻ em. Chỉ ngủ thật mới xua được cơn buồn ngủ.",
        ],
        didYouKnow:
          "Hạt cà phê thật ra là hạt của một loại quả nhỏ màu đỏ gọi là quả cà phê. Việt Nam trồng nhiều cà phê hơn gần như mọi nước khác trên thế giới.",
        quiz: {
          question: "Caffeine làm gì trong não người lớn?",
          choices: [
            "Tạo ra giấc ngủ mới",
            "Làm no bụng nên hết mệt",
            "Chiếm chỗ của chất gây buồn ngủ để lời nhắn buồn ngủ nhỏ đi",
          ],
          correctIndex: 2,
          explanation:
            "Caffeine trông rất giống adenosine, nên nó chiếm chỗ của adenosine mà không chuyển lời nhắn buồn ngủ đi.",
        },
        previewQuestion: "Đoán xem: cà phê cho cơ thể sức lực mới, hay chỉ giấu cơn mệt đi?",
        tryAtHome: {
          title: "Hũ hạt đậu buồn ngủ",
          materials: [
            "Một cái hũ hoặc cốc trong suốt",
            "Một nắm hạt đậu khô hoặc cúc áo",
            "Một chiếc khăn",
            "Một người lớn cùng chơi",
          ],
          steps: [
            "Cứ coi cái hũ là bộ não của bạn. Mỗi tiếng bạn đã thức hôm nay, thả vào một hạt đậu. Đống hạt ấy chính là áp lực giấc ngủ.",
            "Giờ phủ khăn lên hũ. Bạn không thấy hạt đậu nữa. Caffeine cũng làm vậy: nó che cảm giác buồn ngủ đi.",
            "Nhấc khăn ra. Hạt đậu vẫn còn nguyên! Chỉ có giấc ngủ mới làm hũ trống, nên tối đến bạn hãy đổ hết hạt ra. Nhớ cất hạt xa các em bé, kẻo em cho vào miệng.",
          ],
        },
      },
      explorer: {
        title: "Caffeine, chiếc chìa khóa giả",
        dek: "Caffeine lọt vào thụ thể adenosine trong não như chìa giả tra vào ổ khóa, chặn lại tín hiệu báo đã đến lúc nghỉ.",
        body: "Tế bào não dùng năng lượng suốt cả ngày. Một thứ còn sót lại sau quá trình ấy là phân tử adenosine, và nó dồn lên mỗi lúc một nhiều khi ta thức. Adenosine gắn vào thụ thể, tức những chỗ gắn nhỏ xíu trên tế bào não, và khi gắn vào, nó khiến các tế bào ấy dịu xuống. Sự dồn tích đều đặn đó gọi là áp lực giấc ngủ, và đó là một lý do lớn khiến mí mắt ta nặng trĩu lúc tối. Khi ta ngủ, lượng adenosine giảm xuống, nên sáng ra ta thấy khỏe khoắn.\n\nPhân tử caffeine có hình dạng rất gần với adenosine. Nó trượt vào cùng những thụ thể ấy, chủ yếu là hai loại tên A1 và A2A, nhưng không bật chúng lên. Hãy hình dung một chiếc chìa tra vừa ổ khóa mà không vặn được. Chừng nào caffeine còn nằm trong ổ, chìa thật không vào được, nên lời nhắn “chậm lại nào” không truyền đi được rõ. Một ly cà phê thường bắt đầu có tác dụng sau khoảng 15 đến 45 phút. Ở người lớn, sau chừng 3 đến 7 giờ thường vẫn còn khoảng một nửa lượng caffeine trong cơ thể, và con số này khác nhau rất nhiều giữa người này với người kia.\n\nNhưng có một điểm cần nhớ. Caffeine không xóa adenosine. Khi caffeine hết tác dụng, áp lực giấc ngủ vẫn đang chờ sẵn. Caffeine cũng không dành cho cơ thể đang lớn. Bác sĩ khuyên trẻ em và thiếu niên tránh nước tăng lực, hạn chế hoặc bỏ hẳn caffeine, vì lúc ngủ là lúc não sắp xếp lại những gì đã học và cơ thể lớn lên nhiều nhất.",
        keyTakeaways: [
          "Adenosine dồn lên khi ta thức và tạo ra áp lực giấc ngủ.",
          "Caffeine chặn thụ thể adenosine mà không bật chúng, như chiếc chìa tra vừa nhưng không vặn được.",
          "Caffeine che áp lực giấc ngủ chứ không xóa nó, và trẻ em, thiếu niên không nên dùng.",
        ],
        didYouKnow:
          "Không chỉ cây cà phê mới tạo ra caffeine. Lá chè, hạt ca cao và hạt guarana cũng có, và các nhà khoa học cho rằng chất này có thể giúp một số loài cây chống lại sâu bọ gặm nhấm.",
        quiz: {
          question: "Vì sao caffeine chặn được lời nhắn của adenosine?",
          choices: [
            "Hình dạng của nó vừa với cùng thụ thể nhưng không bật thụ thể lên",
            "Nó khiến tim bơm hết adenosine ra khỏi não",
            "Nó làm não ngừng hẳn việc tạo ra adenosine",
          ],
          correctIndex: 0,
          explanation:
            "Caffeine giống adenosine đủ để nằm vào thụ thể của nó, nhưng không kích hoạt thụ thể, nên tín hiệu làm dịu bị chặn lại.",
        },
        previewQuestion: "Nếu caffeine không cho ta năng lượng, thì nó làm ta tỉnh táo bằng cách nào?",
        tryAtHome: {
          title: "Chiếc chìa tra vừa mà không vặn được",
          materials: [
            "Một ổ khóa móc cùng chìa của nó",
            "Một chiếc chìa na ná, tra vào được nhưng không vặn được (nhờ người lớn tìm giúp)",
          ],
          steps: [
            "Cùng người lớn, tra đúng chìa vào ổ và vặn. Đó là adenosine đang chuyển lời nhắn “dịu xuống nào”.",
            "Rút chìa ra rồi tra chiếc chìa na ná vào. Nó vừa ổ, nhưng không vặn được. Đó là caffeine đang nằm trong thụ thể.",
            "Để nguyên chìa na ná trong ổ và thử tra chìa thật vào. Hết chỗ rồi! Caffeine ngăn adenosine chuyển lời nhắn theo đúng cách ấy.",
          ],
        },
      },
      adult: {
        title: "Caffeine vay mượn thời gian của giấc ngủ ra sao",
        dek: "Caffeine giấu tín hiệu mệt mỏi của não chứ không xóa nó, và cái giá phải trả là sự nhờn thuốc, cơn cai và giấc ngủ nông hơn.",
        body: "Cơn mệt có một mặt hóa học. Khi tế bào não dùng năng lượng suốt ngày, adenosine tích tụ ở khoảng trống quanh chúng, kể cả ở những vùng góp phần điều hòa giấc ngủ và sự tỉnh táo. Adenosine gắn vào các thụ thể làm giảm hoạt động của những nơ-ron giữ cho ta tỉnh. Thức càng lâu, lực kéo này càng mạnh, và giới nghiên cứu giấc ngủ gọi nó là áp lực giấc ngủ. Giấc ngủ xóa áp lực ấy, và đó là một lý do khiến sau một đêm ngủ đủ ta thấy minh mẫn.\n\nCaffeine là chất đối kháng thụ thể adenosine. Cấu trúc của nó giống adenosine đủ để chiếm các thụ thể A1 và A2A mà không kích hoạt chúng. Khi phanh được nhả ra, các hệ thống duy trì sự tỉnh thức chạy thoải mái hơn, và ta thấy tỉnh táo, tập trung. Caffeine được hấp thu nhanh, nhiều người thấy tác dụng sau 15 đến 45 phút. Thời gian bán thải ở người lớn khỏe mạnh thường được nêu vào khoảng 3 đến 7 giờ, nhưng dao động rất rộng. Enzyme CYP1A2 ở gan đảm nhận phần lớn việc đào thải, và gen di truyền, việc hút thuốc (làm đào thải nhanh hơn), thai kỳ cùng một số loại thuốc (làm chậm lại) đều khiến con số này xê dịch.\n\nNgười uống thường xuyên sẽ thích nghi. Một phần sự thích nghi dường như đến từ việc não tăng thêm thụ thể adenosine, nên cùng một ly mà tác dụng yếu đi, còn bỏ một bữa thì thấy khó chịu hơn. Cơn cai thường gồm đau đầu, uể oải, tâm trạng chùng xuống, hay bắt đầu sau ly cuối 12 đến 24 giờ và nhạt dần trong vài ngày đến khoảng một tuần.\n\nCaffeine chỉ hoãn món nợ ngủ chứ không trả nó. Trong một nghiên cứu ở phòng thí nghiệm giấc ngủ, một liều lớn uống sáu tiếng trước giờ đi ngủ vẫn làm tổng thời gian ngủ giảm khoảng một tiếng, mà nhiều người không hề nhận ra. Các cơ quan y tế như FDA của Mỹ và Cơ quan An toàn Thực phẩm châu Âu cho rằng tới khoảng 400 mg mỗi ngày nhìn chung không gắn với tác hại ở phần lớn người trưởng thành khỏe mạnh, mức thấp hơn khi mang thai, và khuyên thận trọng hoặc tránh dùng cho trẻ em. Một ly cà phê pha thường có chừng 80 đến 100 mg, dù độ đậm nhạt chênh nhau rất nhiều.\n\nỞ Việt Nam, chuyện này gần gũi hơn bất cứ nơi nào. Nước ta là một trong những nước sản xuất cà phê lớn nhất thế giới, phần lớn là cà phê vối robusta trồng trên Tây Nguyên, quanh Buôn Ma Thuột. Hạt robusta chứa lượng caffeine gần gấp đôi arabica, nên một ly cà phê sữa đá nhỏ, nhỏ giọt chậm rãi qua chiếc phin nhôm xuống lớp sữa đặc và đá, có thể mạnh hơn nhiều so với vẻ ngoài khiêm tốn của nó. Ly cà phê trứng Hà Nội với lớp kem trứng đánh bông trông thì dịu dàng, nhưng bên dưới vẫn là cà phê đậm.",
        keyTakeaways: [
          "Caffeine chặn thụ thể adenosine A1 và A2A, che áp lực giấc ngủ chứ không xóa nó.",
          "Thời gian bán thải ở người lớn khoảng 3 đến 7 giờ, thay đổi theo gen, việc hút thuốc, thai kỳ và thuốc đang dùng.",
          "Cà phê uống muộn có thể làm ngủ ít đi mà ta không hay biết, còn uống đều đặn thì dẫn đến nhờn thuốc và cơn cai khi ngừng.",
        ],
        didYouKnow:
          "Việt Nam thường được xếp là nước sản xuất cà phê lớn thứ hai thế giới, sau Brazil, và đứng đầu về cà phê robusta.",
        quiz: {
          question: "Trong lúc caffeine đang có tác dụng, adenosine ra sao?",
          choices: [
            "Bị caffeine phá hủy",
            "Vẫn tiếp tục tích tụ, chỉ là tín hiệu của nó bị chặn",
            "Được chuyển hóa thành năng lượng dùng được",
          ],
          correctIndex: 1,
          explanation:
            "Caffeine chiếm thụ thể chứ không đụng đến adenosine. Áp lực giấc ngủ vẫn tăng và quay lại khi caffeine hết tác dụng.",
        },
        previewQuestion: "Vì sao ly cà phê buổi chiều vẫn có thể lấy mất giấc ngủ ban đêm?",
      },
      deep_dive: {
        title: "Adenosine, thụ thể và dược lý của ly cà phê buổi sáng",
        dek: "Từ thụ thể A2A trong các mạch thức tỉnh đến enzyme gan và sự tăng thụ thể, tác dụng của caffeine dựa trên một nền sinh học khác nhau ở mỗi người.",
        body: "Giấc ngủ được điều hòa bởi hai quá trình đan xen: đồng hồ sinh học ngày đêm định nhịp tỉnh táo trong ngày, và nhu cầu ngủ theo cơ chế cân bằng nội môi, tăng dần theo thời gian thức. Adenosine là ứng viên hàng đầu cho tín hiệu của quá trình thứ hai. Vào thập niên 1990, Tarja Porkka-Heiskanen và cộng sự đo adenosine ngoại bào ở vùng não trước nền của mèo, và thấy nó tăng khi mèo bị giữ thức kéo dài rồi giảm trong giấc ngủ bù. Adenosine gắn với chuyển hóa năng lượng vì nó là sản phẩm phân giải của ATP, và tế bào thần kinh đệm cũng tiết ra nó. Nhiều khả năng adenosine không phải tín hiệu áp lực giấc ngủ duy nhất, và các phân tử khác cùng những thay đổi ở khớp thần kinh vẫn đang được nghiên cứu.\n\nTrong bốn phân nhóm thụ thể adenosine, A1 và A2A quan trọng nhất với sự tỉnh thức. Thụ thể A1 phân bố rộng và nhìn chung ức chế nơ-ron, kể cả các tế bào giữ tỉnh ở vùng não trước nền. Thụ thể A2A tập trung ở thể vân và nhân accumbens, nằm cạnh thụ thể dopamine D2 và đối trọng với tín hiệu của nó. Caffeine, một methylxanthine, đối kháng không chọn lọc ở cả hai loại. Năm 2005, Zhi-Li Huang và cộng sự báo cáo rằng chuột thiếu thụ thể A2A không tỉnh táo hơn khi dùng caffeine, trong khi chuột thiếu A1 thì vẫn có, cho thấy A2A là con đường chính dẫn tới sự tỉnh thức, ít nhất là ở chuột. Các tác dụng khác của caffeine, chẳng hạn ức chế enzyme phosphodiesterase, cần nồng độ cao hơn hẳn mức cà phê mang lại.\n\nCaffeine được hấp thu gần như hoàn toàn qua ruột, nồng độ trong máu thường đạt đỉnh sau 30 đến 60 phút, có khi muộn hơn nếu uống cùng bữa ăn. Theo các ước tính thường gặp, khoảng 95 phần trăm được enzyme CYP1A2 ở gan chuyển thành paraxanthine và các methylxanthine khác, một số trong đó cũng có hoạt tính. Thời gian bán thải ở người lớn khỏe mạnh thường được nêu khoảng 3 đến 7 giờ, còn thực tế còn trải rộng hơn. Hút thuốc kích hoạt CYP1A2 và có thể rút ngắn con số này đáng kể. Giai đoạn cuối thai kỳ và thuốc tránh thai đường uống kéo dài nó, còn thuốc chống trầm cảm fluvoxamine, một chất ức chế mạnh CYP1A2, làm chậm đào thải rất nhiều. Các biến thể của gen CYP1A2 chia người ta thành nhóm chuyển hóa nhanh và chậm, còn biến thể của ADORA2A, gen mã hóa thụ thể A2A, được cho là liên quan đến việc caffeine làm rối giấc ngủ hay gây lo âu ở mỗi người nhiều hay ít. Loại hạt cũng góp phần: robusta, loài làm nên phần lớn cà phê Việt, chứa lượng caffeine theo khối lượng khô gần gấp đôi arabica.\n\nDùng lâu dài sinh ra sự nhờn với nhiều tác dụng. Nghiên cứu trên động vật cho thấy thụ thể adenosine tăng lên sau khi dùng caffeine lặp lại, và đó là cách giải thích chuẩn, dù bằng chứng ở người mỏng hơn và có lẽ còn những kiểu thích nghi khác. Ngừng đột ngột gây ra một hội chứng cai được công nhận, có tên trong DSM-5, với đau đầu là dấu hiệu điển hình. Một cách giải thích phổ biến liên quan đến mạch máu: caffeine làm co mạch máu não, và khi ngừng caffeine thì chúng giãn trở lại. Một số nhà nghiên cứu cho rằng phần lớn cảm giác sảng khoái buổi sáng của người uống đều đặn chỉ là sự giải tỏa khỏi cơn cai qua đêm, chứ không phải sự tỉnh táo tăng thêm thật sự. Quan điểm này vẫn còn tranh cãi.\n\nCaffeine che giấu nhu cầu ngủ chứ không xóa nó. Trong nghiên cứu năm 2013 của Christopher Drake và cộng sự, 400 mg uống sáu tiếng trước giờ ngủ làm thời gian ngủ đo khách quan giảm khoảng một tiếng, trong khi nhật ký giấc ngủ của chính người tham gia đánh giá thấp mức ảnh hưởng ấy. Hướng dẫn của các cơ quan như FDA Mỹ và EFSA coi khoảng 400 mg mỗi ngày nhìn chung không gắn với tác hại ở người lớn khỏe mạnh, với mức thấp hơn khi mang thai và khuyến cáo thận trọng với trẻ em, thanh thiếu niên.",
        keyTakeaways: [
          "Adenosine là tín hiệu hàng đầu, nhưng có lẽ không phải duy nhất, của áp lực giấc ngủ cân bằng nội môi.",
          "Các nghiên cứu trên chuột chỉ ra thụ thể A2A là con đường chính để caffeine gây tỉnh thức.",
          "Hoạt tính CYP1A2, biến thể ADORA2A, hút thuốc, thai kỳ và thuốc men khiến tác dụng của caffeine rất khác nhau ở mỗi người.",
        ],
        didYouKnow:
          "Paraxanthine, sản phẩm chính khi cơ thể người phân giải caffeine, cũng chặn thụ thể adenosine, nên một phần tác dụng của ly cà phê đến từ chính thứ gan tạo ra.",
        quiz: {
          question: "Trong các thí nghiệm trên chuột năm 2005, caffeine cần thụ thể nào để gây tỉnh thức?",
          choices: ["Thụ thể A1", "Thụ thể dopamine D2", "Thụ thể A2A"],
          correctIndex: 2,
          explanation:
            "Chuột thiếu thụ thể A2A không tỉnh táo thêm khi dùng caffeine, còn chuột thiếu thụ thể A1 thì vẫn phản ứng.",
        },
        previewQuestion:
          "Người uống cà phê đều đặn tỉnh táo hơn thật, hay chủ yếu chỉ gỡ lại cơn cai của đêm qua?",
        openQuestions: [
          "Adenosine gánh bao nhiêu phần của áp lực giấc ngủ, và những phân tử hay thay đổi nào ở khớp thần kinh cùng chia việc với nó?",
          "Người uống cà phê thường xuyên có thực sự tỉnh táo hơn, hay chủ yếu chỉ đảo ngược cơn cai của chính mình sau một đêm?",
          "Các gen như CYP1A2 và ADORA2A kết hợp với thói quen và sức khỏe ra sao để quyết định mức caffeine hợp lý cho từng người?",
        ],
      },
    },
  },
});
