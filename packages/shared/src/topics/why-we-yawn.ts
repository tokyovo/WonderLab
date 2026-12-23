import { defineTopic, svg } from "../define.ts";

export const whyWeYawn = defineTopic({
  slug: "why-we-yawn",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="284" cy="36" r="17" fill="#F6C453"/>
     <circle cx="293" cy="29" r="15" fill="#DCEEF7"/>
     <path d="M242 22 L242 32 M237 27 L247 27 M302 74 L302 82 M298 78 L306 78 M214 46 L214 54 M210 50 L218 50" stroke="#F6C453" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M70 178 Q34 130 48 64" stroke="#2A9D8F" stroke-width="16" stroke-linecap="round" fill="none"/>
     <circle cx="48" cy="56" r="12" fill="#F4A261"/>
     <path d="M56 200 Q60 158 118 154 Q176 158 180 200 Z" fill="#2A9D8F"/>
     <circle cx="118" cy="106" r="46" fill="#F4A261"/>
     <path d="M74 96 Q76 56 118 58 Q160 56 162 96 Q150 74 118 76 Q86 74 74 96 Z" fill="#2B2D42"/>
     <path d="M92 98 Q100 92 108 98 M128 98 Q136 92 144 98" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" fill="none"/>
     <circle cx="90" cy="116" r="6" fill="#E56B6F" opacity="0.5"/>
     <circle cx="146" cy="116" r="6" fill="#E56B6F" opacity="0.5"/>
     <ellipse cx="118" cy="128" rx="15" ry="18" fill="#2B2D42"/>
     <ellipse cx="118" cy="140" rx="9" ry="5" fill="#E56B6F"/>
     <path d="M150 100 Q146 107 150 111 Q154 107 150 100 Z" fill="#8FCBEF"/>
     <path d="M168 112 Q196 84 226 116 M172 128 Q198 106 222 132" stroke="#E07A5F" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
     <path d="M216 108 L226 116 L222 104" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M222 200 Q226 172 258 170 Q290 172 294 200 Z" fill="#E76F51"/>
     <circle cx="258" cy="138" r="30" fill="#C9844A"/>
     <path d="M230 132 Q232 106 258 107 Q284 106 286 132 Q274 118 258 119 Q242 118 230 132 Z" fill="#264653"/>
     <path d="M244 134 Q249 130 254 134 M262 134 Q267 130 272 134" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <ellipse cx="258" cy="152" rx="8" ry="10" fill="#2B2D42"/>
     <circle cx="240" cy="146" r="4" fill="#E56B6F" opacity="0.5"/>
     <circle cx="276" cy="146" r="4" fill="#E56B6F" opacity="0.5"/>`,
    "#DCEEF7",
  ),
  relatedSlugs: ["why-we-hiccup", "why-we-dream", "why-fingers-wrinkle-in-water"],
  vocabulary: [
    {
      id: "contagious-yawning",
      term: { en: "contagious yawning", vi: "ngáp lây" },
      explanation: {
        en: "Yawning after seeing, hearing or even reading about someone else's yawn.",
        vi: "Ngáp theo sau khi thấy, nghe hoặc thậm chí chỉ đọc về cái ngáp của người khác.",
      },
    },
    {
      id: "brain-cooling-hypothesis",
      term: { en: "brain-cooling hypothesis", vi: "giả thuyết làm mát não" },
      explanation: {
        en: "The idea that a yawn's deep breath and jaw stretch help carry heat away from a warm brain. It is a leading but debated explanation.",
        vi: "Ý tưởng cho rằng hơi hít sâu và động tác căng hàm khi ngáp giúp mang bớt nhiệt khỏi một bộ não đang ấm lên. Đây là lời giải thích hàng đầu nhưng còn tranh cãi.",
      },
    },
    {
      id: "empathy",
      term: { en: "empathy", vi: "thấu cảm" },
      explanation: {
        en: "The ability to understand and share what another person is feeling.",
        vi: "Khả năng hiểu và cùng cảm nhận những gì người khác đang trải qua.",
      },
    },
    {
      id: "paraventricular-nucleus",
      term: { en: "paraventricular nucleus", vi: "nhân cạnh não thất" },
      explanation: {
        en: "A small cluster of nerve cells in the hypothalamus, deep in the brain. Chemical signals there, such as oxytocin and dopamine, can set off yawns in animals.",
        vi: "Một cụm tế bào thần kinh nhỏ nằm trong vùng dưới đồi, sâu bên trong não. Các tín hiệu hóa học ở đây, như oxytocin và dopamine, có thể gây ngáp ở động vật.",
      },
    },
    {
      id: "eustachian-tube",
      term: { en: "Eustachian tube", vi: "vòi nhĩ" },
      explanation: {
        en: "A narrow tube linking the middle ear to the back of the throat. Yawning opens it, which helps your ears pop.",
        vi: "Ống hẹp nối tai giữa với phía sau họng. Khi ngáp, ống này mở ra, giúp tai đỡ ù.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "We yawn because our body is running low on oxygen.",
      reality:
        "When Robert Provine had volunteers breathe pure oxygen or air with extra carbon dioxide in 1987, their yawn rates did not change, and exercise did not make them yawn more. Scientists now look at other ideas, such as cooling the brain, shifting between sleepy and alert states, and social connection.",
    },
    vi: {
      myth: "Ngáp là dấu hiệu cơ thể đang thiếu oxy.",
      reality:
        "Năm 1987, khi Robert Provine cho tình nguyện viên hít oxy tinh khiết hoặc không khí có thêm khí cacbonic, số lần ngáp của họ không hề thay đổi, và tập thể dục cũng không làm họ ngáp nhiều hơn. Giới khoa học giờ hướng tới những ý tưởng khác, như làm mát não, chuyển giữa trạng thái buồn ngủ và tỉnh táo, hay gắn kết xã hội.",
    },
  },
  prediction: {
    en: {
      question:
        "Guess first: in a 1987 experiment, volunteers breathed pure oxygen. What happened to how often they yawned?",
      choices: ["They yawned much less", "They yawned much more", "Nothing much changed"],
      correctIndex: 2,
      explanation:
        "Yawn rates stayed about the same with extra oxygen and with extra carbon dioxide, which is strong evidence that yawning is not the body's way of fixing low oxygen.",
    },
    vi: {
      question:
        "Đoán trước: trong một thí nghiệm năm 1987, tình nguyện viên được hít oxy tinh khiết. Số lần họ ngáp thay đổi thế nào?",
      choices: ["Ngáp ít đi hẳn", "Ngáp nhiều lên hẳn", "Gần như không thay đổi"],
      correctIndex: 2,
      explanation:
        "Dù hít thêm oxy hay thêm khí cacbonic, số lần ngáp vẫn gần như cũ. Đây là bằng chứng mạnh cho thấy ngáp không phải cách cơ thể bù lại lượng oxy thiếu hụt.",
    },
  },
  coReadPrompts: {
    en: [
      "Did anyone yawn while we read this? Who went first?",
      "When do you yawn most: after waking up, at bedtime, or when you are bored?",
      "Why might it help a group of friends, or a group of animals, to catch each other's yawns?",
    ],
    vi: [
      "Trong lúc mình đọc bài này, có ai ngáp chưa? Ai ngáp trước?",
      "Con hay ngáp nhất vào lúc nào: vừa ngủ dậy, lúc sắp đi ngủ hay khi thấy chán?",
      "Theo con, việc lây ngáp cho nhau có thể giúp gì cho một nhóm bạn hay một đàn thú?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do we yawn?",
        dek: "A yawn is a giant jaw stretch with a deep breath in. And just reading about it might make you do one!",
        body: "Your mouth opens wide, wider, widest. You breathe in deeply, your eyes squeeze shut, and maybe you stretch your arms up high. Then you let out a shorter breath. That is a yawn, and a yawn usually lasts about six seconds. Babies yawn even before they are born, while they are still growing inside their mum. Dogs, cats, lions and parrots yawn too.\n\nPeople used to say we yawn because our body needs more air. But when a scientist gave people extra oxygen to breathe, they did not yawn any less. So that idea is probably wrong. Some scientists now think a yawn may help cool your brain a little, like opening a window in a warm room. We often yawn when we wake up, when we are getting sleepy, and when we are bored. Nobody knows the full answer yet.\n\nHere is the strangest part. Yawns are catching! When you see someone yawn, you often yawn too. It happens most with family and friends. Even hearing a yawn, or reading the word yawn again and again, can start one. Yawn. Yawn. Big, sleepy yawn. Did you yawn yet?",
        keyTakeaways: [
          "A yawn is a wide jaw stretch with a deep breath in and a shorter breath out.",
          "Yawning is probably not about getting more oxygen. Scientists are still testing other ideas.",
          "Yawns are catching, especially between family and friends.",
        ],
        didYouKnow:
          "Chimpanzees catch yawns from each other, just like people do. Some scientists think dogs may even catch yawns from their owners.",
        quiz: {
          question: "Which of these is most likely to make you yawn?",
          choices: ["Seeing your mum or dad yawn", "Eating an apple", "Hearing a dog bark"],
          correctIndex: 0,
          explanation:
            "Yawns are catching, and they spread most easily between people who know each other well, like family.",
        },
        previewQuestion: "Guess: can a baby yawn before it is born?",
        tryAtHome: {
          title: "The great family yawn experiment",
          materials: ["Two or more family members", "Paper and a pencil", "A clock or timer"],
          steps: [
            "Sit with your family for three minutes and chat normally. Make a tally mark each time anyone yawns.",
            "Now do three big, slow pretend yawns where everyone can see you. For the next three minutes, count every yawn again.",
            "Compare your two numbers. Did the yawns spread? Who caught one first? On another day, try it with a friend instead of family and see who catches more.",
          ],
        },
      },
      explorer: {
        title: "Catching yawns: what a big stretch might be for",
        dek: "Yawning is not about grabbing extra oxygen. It may cool the brain or mark a change between sleepy and alert, and it spreads from face to face.",
        body: "A yawn follows a set script. Your jaw drops wide, you take a long, deep breath in, the muscles of your face and neck stretch, and then you breathe out in a shorter puff. A typical yawn lasts about six seconds. Ultrasound scans show babies yawning in the womb months before birth, and many animals with backbones yawn too, from dogs and lions to parrots.\n\nFor a long time, the popular explanation was oxygen: you yawn to top up a body that is running low. In 1987 the psychologist Robert Provine tested this. He had volunteers breathe pure oxygen, or air with extra carbon dioxide. Their yawn rates did not change. Exercise made them breathe much harder, but it did not make them yawn more.\n\nSo what are yawns for? One leading idea, from Andrew Gallup and colleagues, is brain cooling. A deep breath of cooler air and a big jaw stretch may help carry heat away from the brain. In a 2007 experiment, people holding a cold pack to their forehead caught fewer yawns from a video than people holding a warm or room-temperature pack. People also seem to yawn more when the air is moderately warm than when it is very hot or cold. Many scientists find this convincing, but others say the evidence is still thin. Another idea is that yawning helps us switch states. We yawn after waking, before sleep, and even before tense moments, such as athletes before a race.\n\nThen there is contagious yawning. Seeing, hearing or even reading about a yawn can set you off. Humans and chimpanzees catch yawns, and dogs might too. Studies suggest toddlers rarely catch yawns, and the habit grows stronger from around age four or five. Yawned yet?",
        keyTakeaways: [
          "A yawn is a fixed pattern: wide jaw, deep breath in, shorter breath out, about six seconds long.",
          "Experiments in 1987 showed that extra oxygen or carbon dioxide does not change how often people yawn.",
          "Brain cooling and switching states are leading ideas, and yawns spread between people and some animals.",
        ],
        didYouKnow:
          "A study that watched people going about daily life found that yawns spread most between relatives, then friends, then acquaintances, and least between strangers.",
        quiz: {
          question: "What did Robert Provine find when people breathed pure oxygen?",
          choices: [
            "They stopped yawning completely",
            "They yawned about as often as usual",
            "They yawned twice as much",
          ],
          correctIndex: 1,
          explanation:
            "Extra oxygen did not change yawn rates, and neither did extra carbon dioxide. That is why scientists stopped thinking of yawns as an oxygen top-up.",
        },
        previewQuestion: "If yawning were about oxygen, what should happen when you breathe pure oxygen?",
        tryAtHome: {
          title: "The cool-forehead yawn test",
          materials: [
            "A short video of people yawning, chosen with an adult",
            "Two face cloths: one cooled in the fridge, one at room temperature",
            "Volunteers from your family",
            "Paper and a pencil",
            "A timer",
          ],
          steps: [
            "Ask an adult to find a video of people yawning, about three minutes long.",
            "Volunteer one holds the room-temperature cloth on their forehead while watching. Count their yawns.",
            "On another day, or with a different volunteer, repeat with the cool cloth from the fridge. Count again.",
            "Compare the counts. Did the cool cloth mean fewer yawns, as in the 2007 experiment?",
            "Talk it over: with only a few people, the result could be down to chance. How many volunteers would you need before you trusted it?",
          ],
        },
      },
      adult: {
        title: "Yawning: not about oxygen, maybe about a cooler brain",
        dek: "The old oxygen story failed its test in the 1980s. Today the leading ideas involve brain temperature, alertness and social connection, and none is settled.",
        body: "Everyone knows the shape of a yawn: the jaw drops wide, a long, deep breath comes in, the face and neck muscles tense and stretch, and a shorter breath goes out. A typical yawn lasts about six seconds and is often paired with a full-body stretch. It is an old and widespread habit. Ultrasound shows fetuses yawning months before birth, and yawning has been described in mammals, birds and reptiles. Something so common and so ancient probably does a job, but working out which job has proved surprisingly hard.\n\nThe familiar explanation, that we yawn to fix low oxygen or high carbon dioxide in the blood, did not survive testing. In 1987 Robert Provine and colleagues at the University of Maryland, Baltimore County, had volunteers breathe pure oxygen or air enriched with carbon dioxide. Yawn rates did not change. Exercise hard enough to raise breathing sharply did not increase them either. Yawning and breathing, it seems, are controlled separately.\n\nThe idea that has attracted the most research since is brain cooling, developed by the researcher Andrew Gallup and colleagues from 2007 onward. The proposal is that the deep inhalation and jaw stretch increase blood flow through the skull and bring in cooler air, helping shed heat from a brain that is running warm. Two lines of evidence support it. In a 2007 experiment, people holding a cold pack to their forehead, or breathing only through the nose, caught fewer yawns from videos than people in the other groups. And field studies suggest yawning depends on outdoor temperature. It peaks when the air is moderately warm and drops both when it is hot, close to body temperature, so a breath cannot cool anything, and when it is cold, so cooling is not needed. Critics point out that most of this evidence is correlational, the samples are small, and it is unclear how much a few seconds of yawning can change brain temperature. It is best seen as a leading but debated hypothesis.\n\nA second family of ideas links yawning to arousal and changes of state. People yawn most in the hour after waking and the hour before sleep, and yawning is common during boredom. It also shows up before stressful events. Athletes before competition and paratroopers before a jump have both been described yawning. A yawn may help shift the brain and body from one state to another.\n\nThen there is contagion. Seeing, hearing or even reading about yawning can trigger a yawn, which makes this paragraph a small experiment of its own. Contagious yawning has been documented in humans, chimpanzees and bonobos, with weaker and more contested evidence in dogs. In 2011 Ivan Norscia and Elisabetta Palagi, observing people in everyday settings, found that yawns spread most readily between family members, then friends, then acquaintances, and least between strangers. That pattern led many researchers to link contagious yawning to empathy. The link is debated. A 2014 study of more than 300 volunteers at Duke University found that empathy scores barely predicted who caught yawns. Age was a better, though still weak, predictor, with older people catching fewer.\n\nOccasional yawning is normal. Very frequent yawning without tiredness can be a side effect of some medicines, including certain antidepressants, and is worth mentioning to a doctor.",
        keyTakeaways: [
          "Experiments show that yawning does not respond to oxygen or carbon dioxide levels.",
          "Brain cooling is a leading but debated explanation, backed by temperature and cold-pack studies.",
          "Contagious yawning spreads most between close relations, but large studies find only a weak link to empathy.",
        ],
        didYouKnow:
          "A yawn opens the Eustachian tubes, which link the middle ears to the throat. That is why yawning can ease the pressure in your ears during a flight.",
        quiz: {
          question: "Which finding supports the brain-cooling hypothesis?",
          choices: [
            "A cold pack on the forehead reduced contagious yawning",
            "Breathing pure oxygen stopped people yawning",
            "People yawn most while they exercise",
          ],
          correctIndex: 0,
          explanation:
            "If yawns help cool the brain, cooling the head another way should make them less needed. Forehead cold packs did reduce contagious yawning in the 2007 study.",
        },
        previewQuestion: "If yawning is not about oxygen, what might it be for?",
      },
      deep_dive: {
        title: "Yawning on trial: brain cooling, arousal, and the empathy question",
        dek: "Yawning is ancient, stereotyped and contagious, yet its function is still argued over. Neurochemistry, comparisons between species and brain imaging each add part of the picture.",
        body: "A yawn is a stereotyped action pattern: once it starts, it tends to run to completion. It opens with a slow, wide gape and a long inhalation, peaks with maximal jaw opening and strong contraction of the face and neck muscles, and ends with a shorter exhalation as the jaw closes. In humans the average yawn lasts about six seconds. Ultrasound has recorded fetal yawning by late in the first trimester, and yawning occurs across vertebrates, including mammals, birds and reptiles. That breadth suggests an ancient mechanism, although yawning need not serve the same purpose in every group.\n\nThe respiratory hypothesis was the first to fall. In 1987 Robert Provine and colleagues reported that breathing pure oxygen, or air containing 3 to 5% carbon dioxide, did not change yawn frequency, and that exercise which raised breathing did not trigger yawns either.\n\nThe neurochemistry, mapped mostly in rats, points to the hypothalamus. Oxytocin-producing neurons in the paraventricular nucleus send projections to the hippocampus, pons and medulla. Stimulating these neurons, or injecting oxytocin or dopamine-receptor agonists such as apomorphine into the nucleus, reliably triggers yawning. Work by Antonio Argiolas and Maria Rosaria Melis in Italy indicates that dopamine acts on these oxytocin neurons, which then drive yawning through their downstream targets. Acetylcholine, serotonin and peptides related to ACTH also induce yawning in animals, while opioids suppress it, which may help explain why frequent yawning is a classic sign of opioid withdrawal. In people, excessive yawning is a known side effect of some antidepressants.\n\nThe brain-cooling hypothesis, set out by Andrew Gallup and Gordon Gallup Jr. in 2007, treats the yawn as a kind of radiator. The jaw stretch is thought to increase blood flow through the skull, while the deep breath brings in air that may cool blood returning from the face and nasal passages. Supporting evidence includes the 2007 finding that forehead cooling and nasal breathing reduced contagious yawning; field studies in Arizona and Vienna pointing to a thermal window in which yawning peaks at moderate air temperatures; and a 2010 rat study in which brain temperature rose just before yawns and fell after them. Critics question whether the heat exchanged in a few seconds is large enough to matter, and note that much of the human evidence uses contagious yawning in small samples, a step removed from spontaneous yawns.\n\nComparisons between species were brought in as a test. In 2016 Gallup and colleagues measured yawns in 19 mammal species, from mice to humans, and found that species with heavier brains and more cortical neurons yawned for longer, with humans among the longest. They read this as support for cooling: a bigger, busier brain needs a longer yawn. The obvious objection is anatomy. Larger brains come with larger skulls and jaws, and a big jaw may simply take longer to open and close, so the correlation cannot by itself separate brain from jaw. A larger follow-up in 2021 that added birds reported a similar link to brain size, but the mechanical explanation has not been ruled out.\n\nArousal and state-change hypotheses take a different angle. Yawning clusters around transitions: after waking, before sleep, during monotony, and before demanding events, as reported in athletes and paratroopers. Yawning may help raise alertness, though measurements of brain activity and heart rate after yawns give inconsistent support.\n\nContagious yawning is where the social questions sit. It is documented in humans, chimpanzees and bonobos, and possibly in dogs. In children, studies suggest it is rare among toddlers and becomes common at around four to five years. Norscia and Palagi's 2011 field observations found contagion strongest between kin and friends. Together with early studies linking yawn susceptibility to scores on empathy-related tests, that made empathy the popular explanation. Larger studies have been less supportive. A 2014 Duke University study of more than 300 people found that empathy and related traits explained very little of who caught yawns, and age only a little more. Mirror neurons, cells first recorded in macaque monkeys in the 1990s that fire both when an animal acts and when it watches the same action, were once proposed as the engine of contagion. Brain-imaging studies give mixed answers, some finding activity in regions linked to imitation and others mainly in areas that process faces and social information. The wider mirror-neuron story has also drawn criticism for stretching far beyond the original monkey data. Familiarity effects could even reflect simple attention, since we watch the faces of people we know more closely.",
        keyTakeaways: [
          "Yawning is a stereotyped motor pattern driven in part by dopamine and oxytocin circuits in the paraventricular nucleus.",
          "Brain cooling has support from temperature and cross-species studies, but simpler explanations have not been ruled out.",
          "Contagious yawning is real, but its links to empathy and mirror neurons are weaker than once claimed.",
        ],
        didYouKnow:
          "Budgerigars, small parrots, have been reported to catch yawns from one another, one of the few claimed cases of contagious yawning outside mammals.",
        quiz: {
          question: "What is the main objection to reading the 2016 cross-species yawn study as proof of brain cooling?",
          choices: [
            "The study included no mammals",
            "Humans had the shortest yawns",
            "Bigger brains come with bigger jaws, which may simply take longer to open and close",
          ],
          correctIndex: 2,
          explanation:
            "Brain size and jaw size grow together across species, so a link between brain size and yawn length could be partly mechanical rather than evidence of cooling.",
        },
        previewQuestion: "Why would bigger-brained animals yawn for longer?",
        openQuestions: [
          "Does yawning measurably cool the human brain, and is cooling its main function?",
          "Is contagious yawning a sign of empathy, or a simpler form of automatic copying?",
          "Is the link between brain size and yawn length real, or a side effect of bigger skulls and jaws?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tại sao chúng ta ngáp?",
        dek: "Cái ngáp là một lần há miệng thật to kèm một hơi hít thật sâu. Mà chỉ cần đọc về nó thôi, có khi con cũng ngáp rồi đấy!",
        body: "Miệng con há ra to, to hơn, to nhất! Con hít vào một hơi thật sâu, mắt nhắm tịt lại, có khi còn vươn vai nữa. Rồi con thở ra một hơi ngắn hơn. Đó chính là cái ngáp, và mỗi cái ngáp thường kéo dài khoảng sáu giây. Em bé còn biết ngáp từ khi chưa chào đời, lúc vẫn đang lớn lên trong bụng mẹ. Chó, mèo, sư tử và cả vẹt cũng ngáp.\n\nNgày xưa người ta bảo mình ngáp vì cơ thể thiếu không khí. Nhưng khi một nhà khoa học cho mọi người hít thêm khí oxy, họ chẳng ngáp ít đi chút nào. Vậy là ý đó có lẽ sai rồi. Giờ đây, một số nhà khoa học nghĩ rằng cái ngáp có thể giúp bộ não mát hơn một chút, giống như mở cửa sổ cho căn phòng đang ấm. Mình hay ngáp lúc vừa ngủ dậy, lúc buồn ngủ và lúc thấy chán. Đến giờ vẫn chưa ai biết hết câu trả lời.\n\nCòn đây là điều kỳ lạ nhất: cái ngáp lây được! Thấy ai ngáp là mình cũng hay ngáp theo, nhất là khi đó là người nhà hay bạn thân. Chỉ cần nghe tiếng ngáp, hay đọc đi đọc lại chữ ngáp, cũng đủ làm mình ngáp. Ngáp. Ngáp. Ngáp một cái thật dài. Con đã ngáp chưa?",
        keyTakeaways: [
          "Cái ngáp là khi mình há miệng thật to, hít vào thật sâu rồi thở ra ngắn hơn.",
          "Ngáp có lẽ không phải vì thiếu oxy. Các nhà khoa học vẫn đang kiểm tra những ý tưởng khác.",
          "Cái ngáp lây được, nhất là giữa người trong nhà và bạn bè.",
        ],
        didYouKnow:
          "Tinh tinh cũng lây ngáp cho nhau giống hệt con người. Một số nhà khoa học còn nghĩ chó có thể bị lây ngáp từ chủ của mình.",
        quiz: {
          question: "Điều nào dễ làm con ngáp nhất?",
          choices: ["Thấy bố hoặc mẹ ngáp", "Ăn một quả táo", "Nghe tiếng chó sủa"],
          correctIndex: 0,
          explanation:
            "Cái ngáp lây được, và lây dễ nhất giữa những người thân quen, như người trong gia đình.",
        },
        previewQuestion: "Đoán xem: em bé có ngáp được khi còn trong bụng mẹ không?",
        tryAtHome: {
          title: "Thí nghiệm ngáp lây cả nhà",
          materials: ["Hai người trong nhà trở lên", "Giấy và bút chì", "Đồng hồ hoặc máy hẹn giờ"],
          steps: [
            "Cả nhà ngồi trò chuyện bình thường trong ba phút. Mỗi khi có ai ngáp, con vạch một gạch lên giấy.",
            "Giờ con giả vờ ngáp thật to, thật chậm ba lần sao cho ai cũng nhìn thấy. Trong ba phút tiếp theo, con lại đếm từng cái ngáp.",
            "So sánh hai con số. Cái ngáp có lây không? Ai bị lây đầu tiên? Hôm khác, con thử làm với một người bạn thay vì người nhà, xem ai dễ bị lây hơn.",
          ],
        },
      },
      explorer: {
        title: "Cái ngáp lây lan và những giả thuyết đằng sau nó",
        dek: "Ngáp không phải để lấy thêm oxy. Có thể nó giúp làm mát não hay đánh dấu lúc chuyển từ buồn ngủ sang tỉnh táo, và nó lan từ gương mặt này sang gương mặt khác.",
        body: "Cái ngáp diễn ra theo một kịch bản cố định. Hàm con trễ xuống thật rộng, con hít vào một hơi dài và sâu, các cơ ở mặt và cổ căng ra, rồi con thở ra một hơi ngắn hơn. Một cái ngáp điển hình kéo dài chừng sáu giây. Ảnh siêu âm cho thấy thai nhi đã ngáp trong bụng mẹ từ nhiều tháng trước khi chào đời, và rất nhiều loài động vật có xương sống cũng ngáp, từ chó, sư tử đến vẹt.\n\nSuốt một thời gian dài, lời giải thích phổ biến là oxy: ngáp để bù cho cơ thể đang thiếu khí. Năm 1987, nhà tâm lý học Robert Provine đã kiểm tra điều này. Ông cho tình nguyện viên hít oxy tinh khiết, hoặc không khí có thêm khí cacbonic. Số lần ngáp của họ không hề thay đổi. Tập thể dục khiến họ thở dốc hơn hẳn, nhưng cũng chẳng làm họ ngáp nhiều hơn.\n\nVậy ngáp để làm gì? Một ý tưởng hàng đầu, của Andrew Gallup và cộng sự, là làm mát não. Một hơi hít sâu đầy không khí mát hơn cùng cú há hàm thật rộng có thể giúp mang bớt nhiệt khỏi não. Trong một thí nghiệm năm 2007, những người áp túi chườm lạnh lên trán khi xem video người khác ngáp thì ít bị lây ngáp hơn những người áp túi ấm hoặc túi để ở nhiệt độ phòng. Người ta cũng có vẻ ngáp nhiều hơn khi trời ấm vừa phải so với lúc quá nóng hay quá lạnh. Nhiều nhà khoa học thấy ý tưởng này thuyết phục, nhưng số khác cho rằng bằng chứng còn mỏng. Một ý tưởng khác là ngáp giúp cơ thể chuyển trạng thái. Mình ngáp sau khi thức dậy, trước khi ngủ, và cả trước những lúc hồi hộp, như vận động viên trước giờ thi đấu.\n\nRồi còn chuyện ngáp lây. Nhìn thấy, nghe thấy hay thậm chí chỉ đọc về cái ngáp cũng đủ khiến con ngáp theo. Con người và tinh tinh đều bị lây ngáp, và chó có lẽ cũng vậy. Các nghiên cứu cho thấy trẻ mới biết đi hiếm khi bị lây ngáp, và thói quen này mạnh dần lên từ khoảng bốn, năm tuổi. Con ngáp chưa?",
        keyTakeaways: [
          "Cái ngáp có khuôn mẫu cố định: há hàm thật rộng, hít vào sâu, thở ra ngắn hơn, kéo dài khoảng sáu giây.",
          "Thí nghiệm năm 1987 cho thấy hít thêm oxy hay khí cacbonic không làm thay đổi số lần ngáp.",
          "Làm mát não và chuyển trạng thái là những ý tưởng hàng đầu, còn cái ngáp thì lây được giữa người với người và ở một số loài vật.",
        ],
        didYouKnow:
          "Một nghiên cứu quan sát người ta trong đời sống thường ngày thấy cái ngáp lây mạnh nhất giữa người thân, rồi đến bạn bè, người quen, và yếu nhất giữa người lạ.",
        quiz: {
          question: "Robert Provine thấy gì khi cho người ta hít oxy tinh khiết?",
          choices: ["Họ thôi ngáp hẳn", "Họ vẫn ngáp gần như bình thường", "Họ ngáp nhiều gấp đôi"],
          correctIndex: 1,
          explanation:
            "Thêm oxy không làm thay đổi số lần ngáp, thêm khí cacbonic cũng vậy. Vì thế các nhà khoa học thôi coi cái ngáp là cách nạp thêm oxy.",
        },
        previewQuestion: "Nếu ngáp là để lấy oxy, chuyện gì sẽ xảy ra khi con hít oxy tinh khiết?",
        tryAtHome: {
          title: "Thử nghiệm trán mát và cái ngáp",
          materials: [
            "Một video ngắn quay cảnh người ngáp, chọn cùng người lớn",
            "Hai chiếc khăn mặt: một chiếc để mát trong tủ lạnh, một chiếc để ở nhiệt độ phòng",
            "Vài người nhà tình nguyện",
            "Giấy và bút chì",
            "Đồng hồ bấm giờ",
          ],
          steps: [
            "Nhờ người lớn tìm một video dài khoảng ba phút quay cảnh mọi người đang ngáp.",
            "Người tình nguyện thứ nhất áp chiếc khăn để ở nhiệt độ phòng lên trán trong lúc xem. Con đếm số lần người đó ngáp.",
            "Vào hôm khác, hoặc với một người tình nguyện khác, làm lại với chiếc khăn mát lấy từ tủ lạnh. Đếm lại lần nữa.",
            "So sánh kết quả. Khăn mát có làm người xem ngáp ít hơn, giống thí nghiệm năm 2007 không?",
            "Cùng bàn luận: chỉ có vài người thì kết quả có thể do may rủi. Cần bao nhiêu người tình nguyện thì con mới tin chắc hơn?",
          ],
        },
      },
      adult: {
        title: "Ngáp không phải vì thiếu oxy, mà có thể để làm mát não",
        dek: "Câu chuyện oxy quen thuộc đã không qua nổi phép thử từ thập niên 1980. Ngày nay các ý tưởng hàng đầu xoay quanh nhiệt độ não, sự tỉnh táo và gắn kết xã hội, và chưa ý tưởng nào ngã ngũ.",
        body: "Ai cũng biết một cái ngáp trông ra sao: hàm trễ xuống thật rộng, một hơi hít dài và sâu, cơ mặt và cơ cổ căng lên, rồi một hơi thở ra ngắn hơn. Cái ngáp điển hình kéo dài khoảng sáu giây và thường đi kèm một cú vươn vai cả người. Đây là một hành vi lâu đời và phổ biến. Siêu âm cho thấy thai nhi đã ngáp nhiều tháng trước khi sinh, và người ta đã ghi nhận hiện tượng ngáp ở thú, chim và bò sát. Một việc phổ biến và cổ xưa đến thế có lẽ phải có tác dụng gì đó, nhưng tìm ra tác dụng ấy hóa ra khó hơn nhiều so với tưởng tượng.\n\nLời giải thích quen thuộc, rằng ta ngáp để bù lượng oxy thấp hay xả bớt khí cacbonic trong máu, đã không đứng vững trước thực nghiệm. Năm 1987, Robert Provine và cộng sự ở Đại học Maryland, cơ sở Baltimore County, Mỹ, cho tình nguyện viên hít oxy tinh khiết hoặc không khí được thêm khí cacbonic. Số lần ngáp không thay đổi. Vận động mạnh đến mức thở dồn dập cũng không làm họ ngáp nhiều hơn. Có vẻ như ngáp và thở được điều khiển riêng rẽ.\n\nÝ tưởng thu hút nhiều nghiên cứu nhất từ đó đến nay là làm mát não, do nhà nghiên cứu Andrew Gallup và cộng sự phát triển từ năm 2007. Theo đề xuất này, cú hít sâu và động tác há hàm làm tăng lượng máu chảy qua hộp sọ và đưa vào luồng không khí mát hơn, giúp tản bớt nhiệt khỏi một bộ não đang hơi nóng. Có hai hướng bằng chứng ủng hộ. Trong một thí nghiệm năm 2007, những người áp túi chườm lạnh lên trán, hoặc chỉ thở bằng mũi, ít bị lây ngáp từ video hơn những người ở các nhóm khác. Các nghiên cứu ngoài thực địa cũng gợi ý rằng tần suất ngáp phụ thuộc nhiệt độ bên ngoài. Ngáp nhiều nhất khi trời ấm vừa phải, và giảm cả khi trời nóng gần bằng thân nhiệt, lúc hít không khí vào chẳng làm mát được gì, lẫn khi trời lạnh, lúc không cần làm mát nữa. Những người phản biện chỉ ra rằng phần lớn bằng chứng này chỉ là tương quan, số người tham gia ít, và chưa rõ vài giây ngáp có thể làm thay đổi nhiệt độ não được bao nhiêu. Tốt nhất nên coi đây là một giả thuyết hàng đầu nhưng còn tranh cãi.\n\nNhóm ý tưởng thứ hai gắn cái ngáp với mức độ tỉnh táo và những lúc chuyển trạng thái. Người ta ngáp nhiều nhất trong khoảng một giờ sau khi thức dậy và một giờ trước khi đi ngủ, và cũng hay ngáp khi buồn chán. Ngáp còn xuất hiện trước những sự kiện căng thẳng: vận động viên trước khi thi đấu hay lính dù trước khi nhảy đều được ghi nhận là hay ngáp. Có thể cái ngáp giúp não và cơ thể chuyển từ trạng thái này sang trạng thái khác.\n\nRồi đến chuyện ngáp lây. Nhìn thấy, nghe thấy, hay thậm chí đọc về cái ngáp đều có thể khiến ta ngáp, nên chính đoạn văn này cũng là một thí nghiệm nho nhỏ. Ngáp lây đã được ghi nhận ở người, tinh tinh và bonobo, còn bằng chứng ở chó thì yếu hơn và còn tranh cãi. Năm 2011, Ivan Norscia và Elisabetta Palagi quan sát người ta trong đời sống thường ngày và thấy cái ngáp lây dễ nhất giữa người trong gia đình, rồi đến bạn bè, người quen, và khó nhất giữa người lạ. Mô hình này khiến nhiều nhà nghiên cứu gắn ngáp lây với sự thấu cảm. Mối liên hệ ấy vẫn đang bị tranh luận. Một nghiên cứu năm 2014 tại Đại học Duke trên hơn 300 tình nguyện viên thấy điểm thấu cảm hầu như không dự đoán được ai sẽ bị lây ngáp. Tuổi tác dự đoán tốt hơn một chút dù vẫn yếu: người lớn tuổi ít bị lây hơn.\n\nThỉnh thoảng ngáp là chuyện bình thường. Nhưng ngáp liên tục dù không mệt có thể là tác dụng phụ của một số thuốc, trong đó có vài loại thuốc chống trầm cảm, và nên được kể với bác sĩ.",
        keyTakeaways: [
          "Các thí nghiệm cho thấy cái ngáp không phản ứng với mức oxy hay khí cacbonic trong máu.",
          "Làm mát não là lời giải thích hàng đầu nhưng còn tranh cãi, dựa trên các nghiên cứu về nhiệt độ và túi chườm lạnh.",
          "Ngáp lây mạnh nhất giữa những người thân thiết, nhưng các nghiên cứu lớn chỉ thấy liên hệ yếu với sự thấu cảm.",
        ],
        didYouKnow:
          "Cái ngáp làm mở vòi nhĩ, những ống nhỏ nối tai giữa với họng. Vì thế ngáp có thể giúp đỡ ù tai khi đi máy bay.",
        quiz: {
          question: "Phát hiện nào ủng hộ giả thuyết làm mát não?",
          choices: [
            "Túi chườm lạnh trên trán làm giảm ngáp lây",
            "Hít oxy tinh khiết khiến người ta thôi ngáp",
            "Người ta ngáp nhiều nhất khi đang tập thể dục",
          ],
          correctIndex: 0,
          explanation:
            "Nếu ngáp giúp làm mát não, thì làm mát đầu bằng cách khác sẽ khiến cái ngáp ít cần thiết hơn. Trong thí nghiệm năm 2007, túi chườm lạnh trên trán đúng là làm giảm ngáp lây.",
        },
        previewQuestion: "Nếu ngáp không phải vì oxy, thì nó để làm gì?",
      },
      deep_dive: {
        title: "Đưa cái ngáp ra tòa: làm mát não, sự tỉnh táo và câu hỏi về thấu cảm",
        dek: "Cái ngáp cổ xưa, rập khuôn và dễ lây, vậy mà chức năng của nó vẫn còn bị tranh cãi. Hóa học thần kinh, so sánh giữa các loài và hình ảnh não bộ, mỗi thứ góp một mảnh ghép.",
        body: "Cái ngáp là một chuỗi vận động rập khuôn: một khi đã bắt đầu, nó thường chạy đến hết. Nó mở đầu bằng một cú há miệng chậm và rộng cùng một nhịp hít vào dài, lên đến đỉnh khi hàm mở tối đa và các cơ mặt, cơ cổ co mạnh, rồi kết thúc bằng một nhịp thở ra ngắn hơn khi hàm khép lại. Ở người, một cái ngáp trung bình kéo dài khoảng sáu giây. Siêu âm đã ghi được thai nhi ngáp từ cuối ba tháng đầu thai kỳ, và hiện tượng ngáp có mặt ở khắp các nhóm động vật có xương sống, gồm thú, chim và bò sát. Độ phổ biến ấy gợi ý một cơ chế rất cổ xưa, dù ở mỗi nhóm loài, cái ngáp chưa chắc phục vụ cùng một mục đích.\n\nGiả thuyết hô hấp là giả thuyết đầu tiên bị loại. Năm 1987, Robert Provine và cộng sự báo cáo rằng hít oxy tinh khiết, hay không khí chứa 3 đến 5% khí cacbonic, đều không làm thay đổi tần suất ngáp, và vận động làm tăng nhịp thở cũng không gây ngáp.\n\nHóa học thần kinh của cái ngáp, chủ yếu được lập bản đồ trên chuột, chỉ về vùng dưới đồi. Các nơron tiết oxytocin trong nhân cạnh não thất phóng sợi trục tới hồi hải mã, cầu não và hành não. Kích thích những nơron này, hoặc tiêm oxytocin hay các chất kích hoạt thụ thể dopamine như apomorphine vào nhân cạnh não thất, đều gây ngáp một cách ổn định. Các công trình của Antonio Argiolas và Maria Rosaria Melis ở Ý cho thấy dopamine tác động lên chính các nơron oxytocin tại đây, rồi các nơron này gây ngáp thông qua những vùng não mà chúng phóng sợi tới. Acetylcholine, serotonin và các peptide họ hàng với ACTH cũng gây ngáp ở động vật, còn nhóm opioid thì ức chế ngáp, có lẽ vì thế mà ngáp liên tục là một dấu hiệu kinh điển của hội chứng cai opioid. Ở người, ngáp quá nhiều là tác dụng phụ đã được biết đến của một số thuốc chống trầm cảm.\n\nGiả thuyết làm mát não, do Andrew Gallup và Gordon Gallup Jr. đưa ra năm 2007, coi cái ngáp như một bộ tản nhiệt. Động tác căng hàm được cho là làm tăng lượng máu chảy qua hộp sọ, còn hơi hít sâu đưa vào luồng khí có thể làm mát dòng máu trở về từ vùng mặt và khoang mũi. Bằng chứng ủng hộ gồm phát hiện năm 2007 rằng chườm mát trán và thở bằng mũi làm giảm ngáp lây; các nghiên cứu thực địa ở Arizona và Vienna cho thấy một khoảng nhiệt độ lý tưởng, trong đó tần suất ngáp cao nhất khi trời ấm vừa phải; và một nghiên cứu năm 2010 trên chuột cho thấy nhiệt độ não tăng nhẹ ngay trước khi ngáp rồi giảm xuống sau đó. Những người phản biện đặt câu hỏi liệu lượng nhiệt trao đổi trong vài giây có đủ lớn để đáng kể hay không, và lưu ý rằng phần lớn bằng chứng ở người dựa trên ngáp lây với số người tham gia ít, vốn đã cách một bước so với ngáp tự phát.\n\nSo sánh giữa các loài được đưa vào như một phép thử. Năm 2016, Gallup và cộng sự đo thời gian ngáp ở 19 loài thú, từ chuột đến người, và thấy loài nào có não nặng hơn, nhiều nơron vỏ não hơn thì ngáp lâu hơn, trong đó con người thuộc nhóm ngáp lâu nhất. Họ đọc kết quả này như một sự ủng hộ cho giả thuyết làm mát: bộ não lớn hơn, bận rộn hơn thì cần cái ngáp dài hơn. Phản bác hiển nhiên nằm ở giải phẫu. Não lớn đi kèm hộp sọ và hàm lớn, mà một cái hàm lớn có thể đơn giản là cần nhiều thời gian hơn để mở ra và khép lại, nên riêng mối tương quan này không tách được vai trò của não với vai trò của hàm. Một nghiên cứu tiếp nối lớn hơn năm 2021, có thêm các loài chim, cũng báo cáo mối liên hệ tương tự với kích thước não, nhưng lời giải thích cơ học vẫn chưa bị loại trừ.\n\nCác giả thuyết về mức tỉnh táo và chuyển trạng thái nhìn từ một góc khác. Cái ngáp tập trung quanh những thời điểm chuyển giao: sau khi thức dậy, trước khi ngủ, lúc đơn điệu buồn chán, và trước những sự kiện đòi hỏi cao, như đã được ghi nhận ở vận động viên và lính dù. Có thể ngáp giúp nâng mức tỉnh táo, dù các phép đo hoạt động não và nhịp tim sau khi ngáp cho kết quả không nhất quán.\n\nNgáp lây là nơi các câu hỏi xã hội tập trung. Hiện tượng này đã được ghi nhận ở người, tinh tinh, bonobo và có thể cả ở chó. Ở người, các nghiên cứu gợi ý rằng ngáp lây hiếm gặp ở trẻ mới biết đi và trở nên phổ biến vào khoảng bốn đến năm tuổi. Các quan sát thực địa năm 2011 của Norscia và Palagi cho thấy ngáp lây mạnh nhất giữa người thân và bạn bè. Cùng với một số nghiên cứu ban đầu gắn khả năng bị lây ngáp với điểm số trong các bài kiểm tra liên quan đến thấu cảm, phát hiện này khiến thấu cảm trở thành lời giải thích được ưa chuộng. Các nghiên cứu lớn hơn thì không mấy ủng hộ. Một nghiên cứu năm 2014 tại Đại học Duke trên hơn 300 người thấy sự thấu cảm và các đặc điểm liên quan giải thích được rất ít việc ai bị lây ngáp, còn tuổi tác chỉ giải thích thêm được một chút. Nơron gương, loại tế bào được ghi nhận lần đầu ở khỉ macaque vào thập niên 1990, phát tín hiệu cả khi con vật hành động lẫn khi nó nhìn con khác làm cùng hành động, từng được xem là động cơ của ngáp lây. Các nghiên cứu hình ảnh não cho kết quả trái chiều: có nghiên cứu thấy hoạt động ở những vùng gắn với bắt chước, có nghiên cứu lại thấy chủ yếu ở các vùng xử lý khuôn mặt và thông tin xã hội. Rộng hơn, câu chuyện nơron gương còn bị phê phán là đã bị kéo giãn quá xa so với dữ liệu ban đầu trên khỉ. Hiệu ứng người quen thậm chí có thể chỉ phản ánh sự chú ý, vì ta nhìn gương mặt người quen kỹ hơn.",
        keyTakeaways: [
          "Cái ngáp là một chuỗi vận động rập khuôn, được điều khiển một phần bởi các mạch dopamine và oxytocin ở nhân cạnh não thất.",
          "Giả thuyết làm mát não có bằng chứng từ các nghiên cứu nhiệt độ và so sánh giữa các loài, nhưng những lời giải thích đơn giản hơn vẫn chưa bị loại trừ.",
          "Ngáp lây là có thật, nhưng mối liên hệ của nó với thấu cảm và nơron gương yếu hơn những gì từng được khẳng định.",
        ],
        didYouKnow:
          "Vẹt yến phụng, một loài vẹt nhỏ, từng được ghi nhận là lây ngáp cho nhau, một trong số ít trường hợp ngáp lây được nêu ra ở ngoài lớp thú.",
        quiz: {
          question: "Phản bác chính khi coi nghiên cứu so sánh các loài năm 2016 là bằng chứng cho giả thuyết làm mát não là gì?",
          choices: [
            "Nghiên cứu không có loài thú nào",
            "Con người có cái ngáp ngắn nhất",
            "Não lớn đi kèm hàm lớn, mà hàm lớn có thể đơn giản là cần lâu hơn để mở và khép",
          ],
          correctIndex: 2,
          explanation:
            "Kích thước não và kích thước hàm lớn lên cùng nhau giữa các loài, nên mối liên hệ giữa não và độ dài cái ngáp có thể một phần là do cơ học, chứ chưa hẳn là bằng chứng cho việc làm mát.",
        },
        previewQuestion: "Vì sao loài có não lớn hơn lại ngáp lâu hơn?",
        openQuestions: [
          "Cái ngáp có thật sự làm mát não người ở mức đo được không, và làm mát có phải chức năng chính của nó?",
          "Ngáp lây là dấu hiệu của sự thấu cảm, hay chỉ là một dạng bắt chước tự động đơn giản hơn?",
          "Mối liên hệ giữa kích thước não và độ dài cái ngáp là có thật, hay chỉ là hệ quả của hộp sọ và hàm lớn hơn?",
        ],
      },
    },
  },
});
