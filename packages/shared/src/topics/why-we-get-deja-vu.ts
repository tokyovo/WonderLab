import { defineTopic, svg } from "../define.ts";

export const whyWeGetDejaVu = defineTopic({
  slug: "why-we-get-deja-vu",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M14 200 C18 180 40 172 64 172 L106 172 C130 172 146 182 152 200 Z" fill="#E07A5F"/>
     <path d="M62 176 L64 160 C42 150 32 126 38 102 C44 76 68 60 96 60 C122 60 140 78 142 100 L143 110 L153 126 C155 130 152 133 148 133 L144 133 L145 141 C145 146 141 149 137 149 L139 154 C137 160 129 164 119 162 L112 161 L110 176 Z" fill="#3D5A80"/>
     <path d="M90 104 C94 100 100 106 96 111 C91 117 81 112 82 104 C83 94 97 91 103 99 C110 109 102 122 90 122 C76 122 69 108 74 96" stroke="#F6C453" stroke-width="4" stroke-linecap="round" fill="none"/>
     <circle cx="128" cy="104" r="3.5" fill="#F4F1EA"/>
     <path d="M148 96 Q156 92 162 94" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" fill="none" stroke-dasharray="2 6"/>
     <rect x="164" y="50" width="120" height="92" rx="12" fill="#8FCBEF" stroke="#2B2D42" stroke-width="3"/>
     <path d="M165.5 120 C190 110 220 112 240 118 C256 114 270 116 282.5 120 L282.5 128 Q282.5 140.5 270 140.5 L178 140.5 Q165.5 140.5 165.5 128 Z" fill="#81B29A"/>
     <circle cx="262" cy="70" r="9" fill="#F6C453"/>
     <rect x="188" y="96" width="36" height="28" fill="#F4A261"/>
     <polygon points="183,98 206,78 229,98" fill="#C45C4A"/>
     <rect x="201" y="108" width="10" height="16" fill="#6B4F3A"/>
     <rect x="191" y="102" width="7" height="7" fill="#F4F1EA"/>
     <rect x="246" y="104" width="5" height="18" fill="#8C7A66"/>
     <circle cx="248.5" cy="96" r="13" fill="#2A9D8F"/>
     <rect x="176" y="40" width="120" height="92" rx="12" fill="none" stroke="#6D597A" stroke-width="3" stroke-dasharray="7 6" opacity="0.7"/>
     <polygon points="195,88 218,68 241,88" fill="none" stroke="#6D597A" stroke-width="2.5" stroke-linejoin="round" opacity="0.7"/>
     <rect x="200" y="86" width="36" height="28" fill="none" stroke="#6D597A" stroke-width="2.5" opacity="0.7"/>
     <circle cx="260.5" cy="86" r="13" fill="none" stroke="#6D597A" stroke-width="2.5" opacity="0.7"/>
     <circle cx="274" cy="60" r="9" fill="none" stroke="#6D597A" stroke-width="2.5" opacity="0.7"/>
     <path d="M132 32 A16 16 0 1 1 132 48" stroke="#E56B6F" stroke-width="4" stroke-linecap="round" fill="none"/>
     <polygon points="127.6,40.9 126.4,52.9 138.8,46.9" fill="#E56B6F"/>
     <path d="M40 70 L43 62 L46 70 L54 73 L46 76 L43 84 L40 76 L32 73 Z" fill="#F6C453"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["why-we-dream", "singing-sand-dunes", "why-we-get-goosebumps"],
  vocabulary: [
    {
      id: "deja-vu",
      term: { en: "déjà vu", vi: "déjà vu" },
      explanation: {
        en: "French for “already seen.” The strong feeling that a new moment has happened before, while knowing it has not.",
        vi: "Tiếng Pháp nghĩa là “đã thấy rồi”. Cảm giác rất rõ rằng một khoảnh khắc mới tinh đã từng xảy ra, dù mình biết chắc là chưa.",
      },
    },
    {
      id: "familiarity",
      term: { en: "familiarity", vi: "cảm giác quen thuộc" },
      explanation: {
        en: "The quick sense that you have met something before, without remembering when or where.",
        vi: "Cảm giác chớp nhoáng rằng mình đã gặp thứ gì đó rồi, nhưng không nhớ ra là lúc nào hay ở đâu.",
      },
    },
    {
      id: "recollection",
      term: { en: "recollection", vi: "hồi tưởng" },
      explanation: {
        en: "Bringing back the details of a past event, such as where you were, who was there, and what happened.",
        vi: "Nhớ lại được chi tiết của một chuyện đã qua, như mình đã ở đâu, có ai ở đó và chuyện gì đã xảy ra.",
      },
    },
    {
      id: "temporal-lobe",
      term: { en: "temporal lobe", vi: "thùy thái dương" },
      explanation: {
        en: "The part of the brain on each side of the head, near the ears. It helps with memory, hearing, and recognizing things.",
        vi: "Phần não nằm ở hai bên đầu, gần tai. Nó tham gia vào trí nhớ, việc nghe và việc nhận ra sự vật.",
      },
    },
    {
      id: "jamais-vu",
      term: { en: "jamais vu", vi: "jamais vu" },
      explanation: {
        en: "French for “never seen.” The opposite of déjà vu: something very familiar suddenly feels strange and new.",
        vi: "Tiếng Pháp nghĩa là “chưa bao giờ thấy”. Ngược với déjà vu: một thứ rất quen bỗng nhiên trở nên lạ lẫm.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Déjà vu means you have glimpsed the future, or lived this moment in a past life.",
      reality:
        "There is no evidence for either. In lab studies, people having déjà vu often feel they know what comes next, but their guesses are no better than chance. Scientists think déjà vu is a brief glitch, or a check, in the way the brain judges what feels familiar.",
    },
    vi: {
      myth: "Déjà vu là dấu hiệu mình đã nhìn thấy tương lai, hoặc đã sống khoảnh khắc này ở kiếp trước.",
      reality:
        "Chưa có bằng chứng nào cho cả hai điều đó. Trong phòng thí nghiệm, người đang bị déjà vu thường thấy như mình biết trước điều sắp xảy ra, nhưng đoán chẳng đúng hơn đoán bừa. Các nhà khoa học cho rằng déjà vu là một trục trặc thoáng qua, hoặc một lần tự kiểm tra, trong cách bộ não phán đoán điều gì là quen.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: during déjà vu, can people predict what will happen next?",
      choices: [
        "Yes, they usually guess right",
        "Only if they slept badly the night before",
        "No, their guesses are no better than chance",
      ],
      correctIndex: 2,
      explanation:
        "In virtual reality tests, déjà vu came with a strong feeling of knowing what was next, but the predictions were no more accurate than guessing.",
    },
    vi: {
      question: "Đoán trước: khi đang bị déjà vu, người ta có đoán trước được điều sắp xảy ra không?",
      choices: [
        "Có, họ thường đoán đúng",
        "Chỉ khi đêm trước họ ngủ không ngon",
        "Không, họ đoán chẳng đúng hơn đoán bừa",
      ],
      correctIndex: 2,
      explanation:
        "Trong các thử nghiệm thực tế ảo, déjà vu đi kèm cảm giác rất mạnh rằng mình biết điều gì sắp tới, nhưng dự đoán không chính xác hơn đoán bừa.",
    },
  },
  coReadPrompts: {
    en: [
      "Have you ever had déjà vu? Where were you, and what did it feel like?",
      "Why might a new place feel familiar if it is laid out like somewhere you have forgotten?",
      "Can a feeling be very strong and still be wrong? Why?",
    ],
    vi: [
      "Con đã bao giờ bị déjà vu chưa? Lúc ấy con đang ở đâu, và cảm giác thế nào?",
      "Vì sao một nơi mới lại có thể thấy quen, nếu nó được bài trí giống một nơi mình đã quên?",
      "Một cảm giác có thể rất mạnh mà vẫn sai không? Vì sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do we get déjà vu?",
        dek: "Déjà vu is the funny feeling that something new has happened before. It is your memory playing a small trick.",
        body: "Have you ever walked into a room for the first time and thought, wait, I have been here before? But you know you haven't. That strange feeling has a name: déjà vu. It is French for “already seen.” It usually lasts a few seconds, and then it fades away.\n\nYour brain is always checking whether things are new or familiar, and most of the time it gets this right. During déjà vu, the brain's “I know this!” signal switches on by mistake. Scientists think this can happen when a new place looks a bit like somewhere you saw long ago and forgot, such as a room with the furniture in the same spots. Your brain feels the match but cannot find the old memory.\n\nLots of people get déjà vu, and young people often get it more than older grown-ups. It can come more often when you are tired. It is not magic, and it does not mean you can see the future. It is just your clever brain double-checking itself.",
        keyTakeaways: [
          "Déjà vu is the feeling that something new has happened before.",
          "It may happen when the brain's “I know this” signal turns on by mistake.",
          "It is common, usually harmless, and does not mean you can see the future.",
        ],
        didYouKnow:
          "There is an opposite feeling too, called jamais vu, French for “never seen.” It is when something very familiar, like a word you know well, suddenly looks strange.",
        quiz: {
          question: "What does déjà vu feel like?",
          choices: [
            "Like something new has happened before",
            "Like your foot has fallen asleep",
            "Like you are very hungry",
          ],
          correctIndex: 0,
          explanation:
            "Déjà vu is the strange feeling that a brand-new moment is something you have lived before.",
        },
        previewQuestion: "Guess: does déjà vu mean you can see the future?",
        tryAtHome: {
          title: "Make a word look weird",
          materials: ["Paper", "A pencil"],
          steps: [
            "Pick an easy word you know well, like “door” or “cat.”",
            "Write it again and again down the page, about 30 times. Say it quietly as you write.",
            "Does the word start to look strange, as if it is not a real word? That feeling is jamais vu, the opposite of déjà vu.",
            "Your brain's sense of what is familiar can wobble both ways. Déjà vu makes new things feel old, and jamais vu makes old things feel new.",
          ],
        },
      },
      explorer: {
        title: "When memory says “familiar” but cannot say why",
        dek: "Déjà vu may happen when the brain's sense of familiarity fires without a matching memory to back it up.",
        body: "Déjà vu is the uncanny sense that a new moment has happened before, together with the knowledge that it cannot have. Surveys suggest that roughly two-thirds of people, maybe more, have felt it at least once. It is most common in teenagers and young adults, becomes less frequent with age, and tends to show up more when people are tired or stressed.\n\nTo understand it, psychologists split remembering into two parts. Recollection is pulling up details: where you were, who was there, what happened. Familiarity is the quick gut feeling that something is not new, like recognizing a face before you remember the name. Usually the two agree. Déjà vu may be what happens when familiarity switches on strongly but recollection finds nothing. Different parts of the temporal lobe seem to handle each job, so they can occasionally fall out of step.\n\nWhy would familiarity fire for something new? Psychologist Anne Cleary tested one idea with virtual reality. People toured computer-made scenes. Later they saw new scenes that looked different but had the same layout, with objects in the same positions. When people could not recall the earlier scene, they were more likely to report déjà vu. In a later study, people in the middle of déjà vu often felt sure they knew which way a path would turn next. Their guesses were no better than chance. Other researchers think déjà vu may be the brain's checking system noticing that a familiar feeling does not fit the facts.",
        keyTakeaways: [
          "Déjà vu is common, peaks in teens and young adults, and is more likely when tired or stressed.",
          "It may happen when the feeling of familiarity fires without a matching memory.",
          "A new scene laid out like a forgotten one can trigger déjà vu, but it does not let you predict the future.",
        ],
        didYouKnow:
          "In 2023, researchers who studied jamais vu by asking people to write the same word over and over won an Ig Nobel Prize, an award for science that makes people laugh and then think.",
        quiz: {
          question: "In memory science, what is familiarity?",
          choices: [
            "Remembering exactly where and when something happened",
            "Forgetting something completely",
            "A sense that something is not new, without the details",
          ],
          correctIndex: 2,
          explanation:
            "Familiarity is the quick feeling of “I have met this before.” Recollection is the part that brings back the details.",
        },
        previewQuestion: "Can you feel that you remember something without remembering it at all?",
        tryAtHome: {
          title: "The word-list memory trick",
          materials: ["A friend or family member", "Paper and a pencil for them"],
          steps: [
            "Slowly read this list aloud to your friend: bed, rest, awake, tired, dream, snooze, blanket, doze, nap, pillow, yawn, drowsy.",
            "Wait one minute. Then ask your friend to write down all the words they remember.",
            "Check whether they wrote “sleep.” It was never on the list! Many people add it, and some feel sure they heard it.",
            "Every word on the list is linked to sleep, so “sleep” feels familiar without being heard. Déjà vu researchers use lists like this to study how the brain notices a false feeling of familiarity.",
          ],
        },
      },
      adult: {
        title: "Déjà vu: a glitch in memory, or a memory check?",
        dek: "That eerie flash of “I've lived this before” tells researchers something about how memory decides what feels familiar.",
        body: "Déjà vu is an unusual memory error, because you notice it. A moment feels as if it has happened before, and at the same time you know it has not. Surveys vary, but roughly two-thirds of people or more say they have had it at least once. Reports peak in the teens and twenties and decline with age, and episodes are more likely when people are tired or stressed. Most last only seconds.\n\nCurrent explanations start with a distinction memory researchers draw between familiarity and recollection. Familiarity is the fast sense that something has been met before; recollection retrieves the details. Many brain studies tie familiarity especially to the rhinal cortex, on the inner surface of the temporal lobe, and recollection more to the nearby hippocampus. Déjà vu may be what happens when the familiarity signal fires with no recollection behind it.\n\nWhy would it fire? One answer comes from Anne Cleary at Colorado State University. In virtual reality experiments, people explored scenes and later saw new scenes whose layout matched an earlier one while the objects and setting differed. When people could not recall the matching scene, they reported more déjà vu. A resemblance you cannot consciously place, such as the arrangement of a room, may produce familiarity without a source. Cleary's group also found that déjà vu often comes with a feeling of knowing what happens next, and that the feeling is usually wrong.\n\nA second idea, developed by Akira O'Connor and colleagues at the University of St Andrews, treats déjà vu as an error check that works. Using lists of related words to create a false sense of familiarity in the lab, they found activity in frontal brain regions linked to monitoring and decision-making, rather than in memory regions. On this view, déjà vu is the brain noticing a conflict between “this feels familiar” and “this is new.” Both ideas remain hypotheses, and they may describe different parts of the same experience.\n\nDéjà vu can also be a symptom. In temporal lobe epilepsy it can be part of the aura that starts a seizure. Occasional déjà vu is normal, but very frequent episodes, or ones that come with confusion, odd smells, or lost time, are worth raising with a doctor.",
        keyTakeaways: [
          "Déjà vu is common, peaks in young people, and is linked to tiredness and stress.",
          "A leading idea is familiarity firing without recollection, often set off by a resemblance you cannot place.",
          "Another hypothesis sees déjà vu as frontal brain regions catching a memory error.",
        ],
        didYouKnow:
          "Surveys find that people who travel often report déjà vu more. One simple explanation is that they meet more new places, and so more chances for a hidden resemblance.",
        quiz: {
          question: "In Anne Cleary's virtual reality studies, what made déjà vu more likely?",
          choices: [
            "Seeing a scene in very bright colors",
            "A new scene whose layout matched one people could not recall",
            "Being told the scene was famous",
          ],
          correctIndex: 1,
          explanation:
            "Déjà vu rose when a new scene shared the layout of an earlier scene that people failed to remember.",
        },
        previewQuestion: "Is déjà vu a memory mistake, or a sign that memory is checking itself?",
      },
      deep_dive: {
        title: "Déjà vu: familiarity without a source, and the brain that notices",
        dek: "Lab-induced déjà vu, stimulation studies in epilepsy, and competing accounts of what the feeling actually signals.",
        body: "Déjà vu is usually defined as an inappropriate impression of familiarity combined with awareness that the impression is false. The second half matters. Ordinary false memories go unnoticed; déjà vu is a memory illusion that announces itself. Alan Brown's 2003 review of survey data put the share of people who have had at least one episode at about 60 percent; other summaries give about two-thirds. Frequency falls with age from a peak in late adolescence and early adulthood, and rises with fatigue and stress. Because episodes are brief and unpredictable, most of what is known comes from questionnaires, from people with epilepsy, and from attempts to create déjà vu-like states in the lab.\n\nThe clinical link is the oldest. In the late 19th century, John Hughlings Jackson described a “dreamy state” in some patients with what is now called temporal lobe epilepsy, including feelings of reminiscence. In the mid-20th century, Wilder Penfield electrically stimulated the exposed temporal cortex of awake patients during epilepsy surgery in Montreal, and some reported sudden familiarity or vivid experiential impressions. Later work with implanted electrodes refined the anatomy. In 2004, Bartolomei and colleagues reported that stimulating the rhinal cortex, especially the entorhinal cortex, evoked déjà vu more readily than stimulating the hippocampus or amygdala. That fits dual-process models in which perirhinal and entorhinal regions support familiarity and the hippocampus supports recollection, though how cleanly those functions separate is itself debated.\n\nAccounts based on healthy brains ask what feeds that familiarity signal. Anne Cleary's Gestalt familiarity hypothesis proposes that déjà vu arises when a current situation resembles a past one in its overall configuration, but the past one cannot be recalled. In a 2012 study, participants toured virtual scenes and then viewed new scenes that mapped spatially onto studied ones. When recall of the matching scene failed, familiarity ratings and déjà vu reports were higher. In 2018, Cleary and Alexander Claxton added a prediction test. Participants navigating scenes that produced déjà vu often felt they knew the next turn, yet chose it at chance. The feeling of foreknowledge that people often describe seems to be a by-product of familiarity, not evidence of foresight.\n\nA different account places the key step later. Akira O'Connor and colleagues used variants of the Deese-Roediger-McDermott paradigm, in which a list of related words makes an unpresented lure feel familiar. When participants also knew the lure could not have appeared, some reported a déjà vu-like conflict. Functional imaging in this paradigm pointed to frontal regions involved in monitoring and decision-making, not to medial temporal memory regions. On this frontal-monitoring view, déjà vu is a checking system catching a familiarity error. Some researchers suggest this could explain why younger people, whose monitoring may be sharper, report it more. Critics note that lab-induced states may not capture spontaneous déjà vu, and samples have been small.\n\nThe accounts are not mutually exclusive. A misfiring or misdirected familiarity signal in the medial temporal lobe could be the error, and frontal monitoring could be what makes it conscious. Older proposals, such as a brief delay between two processing streams, or a distracted glance at a scene followed by full perception, remain possible contributors but are harder to test. What the evidence does not support is precognition or past-life memory. Those claims lack controlled evidence, and the lab data show that déjà vu's sense of foreknowledge is unreliable.",
        keyTakeaways: [
          "Déjà vu pairs a strong familiarity signal with awareness that the signal is false.",
          "Stimulation studies implicate the rhinal cortex, and VR studies show unrecalled layouts can trigger it.",
          "A frontal-monitoring account treats déjà vu as an error being caught, and the accounts may be complementary.",
        ],
        didYouKnow:
          "Some people with memory disorders have described persistent “déjà vécu,” a sense of having already lived through almost everything. One reportedly stopped watching television because every program seemed like a repeat.",
        quiz: {
          question: "What did the 2018 prediction study find about déjà vu?",
          choices: [
            "People felt able to predict the next turn but chose it at chance",
            "People in déjà vu predicted the next turn far better than chance",
            "Déjà vu occurred only in people with epilepsy",
          ],
          correctIndex: 0,
          explanation:
            "The sense of foreknowledge was strong, but accuracy matched guessing, so the feeling is not evidence of foresight.",
        },
        previewQuestion: "Is déjà vu a faulty familiarity signal, or the brain catching that fault?",
        openQuestions: [
          "Do spontaneous déjà vu and lab-induced déjà vu-like states rely on the same brain processes?",
          "Is the core of déjà vu a misfiring familiarity signal in the temporal lobe, frontal monitoring of that signal, or an interaction of both?",
          "Why does déjà vu become rarer with age, and what does that reveal about how memory monitoring changes?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao chúng ta bị déjà vu?",
        dek: "Déjà vu là cảm giác kỳ lạ rằng một điều mới tinh đã từng xảy ra. Đó là trí nhớ đang trêu mình một chút.",
        body: "Bạn đã bao giờ bước vào một căn phòng lần đầu tiên mà bỗng nghĩ: ơ, hình như mình đến đây rồi? Nhưng bạn biết chắc là chưa. Cảm giác lạ lùng ấy có tên là déjà vu, tiếng Pháp nghĩa là “đã thấy rồi”. Nó thường chỉ kéo dài vài giây rồi tan đi.\n\nBộ não của mình lúc nào cũng kiểm tra xem thứ trước mắt là mới hay quen, và phần lớn thời gian não đoán đúng. Khi bị déjà vu, tín hiệu “mình biết cái này!” trong não bật lên nhầm. Các nhà khoa học cho rằng chuyện này có thể xảy ra khi một nơi mới trông hơi giống một nơi bạn từng thấy từ lâu rồi quên mất, chẳng hạn một căn phòng có bàn ghế kê ở đúng những chỗ y hệt. Não cảm thấy có gì đó khớp, nhưng lại không tìm ra ký ức cũ.\n\nRất nhiều người từng bị déjà vu, và người trẻ thường gặp nhiều hơn người lớn tuổi. Khi mệt, mình cũng dễ bị hơn. Déjà vu không phải phép thuật, cũng không có nghĩa là bạn nhìn thấy được tương lai. Đó chỉ là bộ não thông minh của bạn đang tự kiểm tra lại chính nó thôi.",
        keyTakeaways: [
          "Déjà vu là cảm giác một điều mới tinh như đã từng xảy ra.",
          "Nó có thể xảy ra khi tín hiệu “mình biết cái này” trong não bật lên nhầm.",
          "Déjà vu rất thường gặp, thường vô hại, và không có nghĩa là mình thấy trước tương lai.",
        ],
        didYouKnow:
          "Còn có một cảm giác ngược lại, gọi là jamais vu, tiếng Pháp nghĩa là “chưa bao giờ thấy”. Đó là khi một thứ rất quen, như một chữ bạn biết rõ, bỗng nhiên trông thật lạ.",
        quiz: {
          question: "Bị déjà vu thì cảm thấy thế nào?",
          choices: [
            "Như thể một điều mới đã từng xảy ra",
            "Như khi bị tê chân",
            "Như khi đang đói bụng lắm",
          ],
          correctIndex: 0,
          explanation:
            "Déjà vu là cảm giác lạ lùng rằng một khoảnh khắc mới tinh là điều mình đã từng trải qua.",
        },
        previewQuestion: "Đoán xem: bị déjà vu có phải là nhìn thấy được tương lai không?",
        tryAtHome: {
          title: "Làm một chữ trở nên lạ hoắc",
          materials: ["Giấy", "Bút chì"],
          steps: [
            "Chọn một chữ dễ mà bạn biết rõ, như “cửa” hay “mèo”.",
            "Viết đi viết lại chữ đó dọc xuống trang giấy, khoảng 30 lần. Vừa viết vừa đọc khẽ.",
            "Chữ ấy có bắt đầu trông kỳ kỳ, như thể không phải chữ thật không? Cảm giác đó là jamais vu, ngược lại với déjà vu.",
            "Cảm giác quen hay lạ trong não có thể chao đảo theo cả hai chiều. Déjà vu khiến cái mới thấy như cũ, còn jamais vu khiến cái cũ thấy như mới.",
          ],
        },
      },
      explorer: {
        title: "Khi trí nhớ báo “quen lắm” mà không biết vì sao",
        dek: "Déjà vu có thể xảy ra khi cảm giác quen thuộc trong não bật lên mà không có ký ức nào đi kèm để chứng minh.",
        body: "Déjà vu là cảm giác rờn rợn rằng một khoảnh khắc mới tinh đã từng diễn ra, trong khi mình biết rõ điều đó không thể. Các cuộc khảo sát cho thấy khoảng hai phần ba số người, có khi còn nhiều hơn, từng trải qua ít nhất một lần. Nó hay gặp nhất ở tuổi thiếu niên và thanh niên, thưa dần khi lớn tuổi, và dễ xuất hiện hơn lúc mệt mỏi hay căng thẳng.\n\nĐể hiểu déjà vu, các nhà tâm lý học chia việc ghi nhớ thành hai phần. Hồi tưởng là lôi ra được chi tiết: mình đã ở đâu, có những ai, chuyện gì đã xảy ra. Cảm giác quen thuộc là linh cảm chớp nhoáng rằng thứ này không mới, như khi bạn nhận ra một gương mặt trước cả khi nhớ ra tên. Bình thường hai phần này khớp với nhau. Déjà vu có thể là lúc cảm giác quen bật lên rất mạnh, còn phần hồi tưởng thì tìm mãi chẳng thấy gì. Mỗi việc dường như do một vùng khác nhau trong thùy thái dương đảm nhận, nên thỉnh thoảng chúng có thể lệch nhịp.\n\nNhưng vì sao cảm giác quen lại bật lên với một thứ mới? Nhà tâm lý học Anne Cleary đã kiểm chứng một ý tưởng bằng thực tế ảo. Người tham gia dạo quanh những khung cảnh dựng trên máy tính. Sau đó họ xem những cảnh mới trông khác hẳn nhưng có cùng bố cục, đồ vật nằm ở đúng những vị trí cũ. Khi không nhớ ra cảnh trước, họ dễ báo là bị déjà vu hơn. Trong một nghiên cứu sau đó, người đang bị déjà vu thường tin chắc mình biết lối đi sẽ rẽ hướng nào. Thế nhưng họ đoán chẳng đúng hơn đoán bừa. Một số nhà nghiên cứu khác lại cho rằng déjà vu có thể là lúc hệ thống kiểm tra của não phát hiện cảm giác quen kia không khớp với sự thật.",
        keyTakeaways: [
          "Déjà vu rất phổ biến, nhiều nhất ở tuổi thiếu niên và thanh niên, và dễ xảy ra khi mệt hay căng thẳng.",
          "Nó có thể xảy ra khi cảm giác quen thuộc bật lên mà không có ký ức tương ứng.",
          "Một cảnh mới có bố cục giống một cảnh đã quên có thể gây déjà vu, nhưng không giúp mình đoán trước tương lai.",
        ],
        didYouKnow:
          "Năm 2023, nhóm nghiên cứu jamais vu bằng cách cho người ta viết đi viết lại một từ đã nhận giải Ig Nobel, giải thưởng dành cho những nghiên cứu khiến người ta bật cười rồi sau đó phải ngẫm nghĩ.",
        quiz: {
          question: "Trong khoa học về trí nhớ, cảm giác quen thuộc là gì?",
          choices: [
            "Nhớ chính xác chuyện xảy ra ở đâu và khi nào",
            "Quên sạch một điều gì đó",
            "Cảm giác thứ gì đó không mới, nhưng không kèm chi tiết",
          ],
          correctIndex: 2,
          explanation:
            "Cảm giác quen thuộc là linh cảm nhanh rằng “mình gặp cái này rồi”. Hồi tưởng mới là phần mang chi tiết trở lại.",
        },
        previewQuestion: "Liệu mình có thể cảm thấy như đang nhớ một điều mà thật ra chẳng nhớ gì không?",
        tryAtHome: {
          title: "Mẹo trí nhớ với danh sách từ",
          materials: ["Một người bạn hoặc người thân", "Giấy và bút chì cho người ấy"],
          steps: [
            "Đọc chậm rãi danh sách này cho người ấy nghe: giường, gối, chăn, đêm, mơ, ngáp, mệt, nghỉ ngơi, chợp mắt, thiu thiu, ru, báo thức.",
            "Đợi một phút. Sau đó nhờ người ấy viết ra tất cả những từ còn nhớ.",
            "Xem người ấy có viết chữ “ngủ” không. Chữ đó chưa hề có trong danh sách! Nhiều người vẫn viết thêm vào, có người còn chắc mẩm là đã nghe thấy.",
            "Từ nào trong danh sách cũng gắn với giấc ngủ, nên chữ “ngủ” thấy quen dù chưa ai đọc. Các nhà nghiên cứu déjà vu dùng những danh sách kiểu này để tìm hiểu cách não nhận ra một cảm giác quen giả.",
          ],
        },
      },
      adult: {
        title: "Déjà vu: trục trặc của trí nhớ hay một lần tự kiểm tra?",
        dek: "Khoảnh khắc rờn rợn “mình đã sống cảnh này rồi” hé lộ cho giới nghiên cứu cách trí nhớ phán đoán điều gì là quen.",
        body: "Déjà vu là một kiểu lỗi trí nhớ khác thường, vì chính mình nhận ra nó. Một khoảnh khắc như đã từng xảy ra, đồng thời mình biết rõ là chưa. Số liệu khảo sát chênh nhau, nhưng khoảng hai phần ba số người, hoặc hơn, nói rằng họ từng bị ít nhất một lần. Déjà vu được kể lại nhiều nhất ở lứa tuổi mười mấy, hai mươi mấy, rồi giảm dần theo tuổi, và dễ xảy ra hơn khi người ta mệt hay căng thẳng. Phần lớn các lần chỉ kéo dài vài giây.\n\nCác cách giải thích hiện nay đều bắt đầu từ một sự phân biệt mà giới nghiên cứu trí nhớ vẫn dùng: cảm giác quen thuộc và hồi tưởng. Cảm giác quen là nhận định chớp nhoáng rằng mình đã gặp thứ này; hồi tưởng thì lấy ra được chi tiết. Nhiều nghiên cứu về não gắn cảm giác quen đặc biệt với vỏ não khứu (rhinal cortex) ở mặt trong thùy thái dương, còn hồi tưởng gắn nhiều hơn với hồi hải mã nằm ngay cạnh. Déjà vu có thể là lúc tín hiệu quen bật lên mà không có hồi tưởng nào đứng sau.\n\nVì sao tín hiệu ấy lại bật lên? Một câu trả lời đến từ Anne Cleary ở Đại học Bang Colorado. Trong các thí nghiệm thực tế ảo, người tham gia khám phá những khung cảnh, rồi sau đó xem những cảnh mới có bố cục trùng với một cảnh trước, dù đồ vật và bối cảnh khác hẳn. Khi không nhớ ra cảnh tương ứng, họ báo bị déjà vu nhiều hơn. Một nét giống nhau mà mình không gọi tên được, như cách bài trí một căn phòng, có thể sinh ra cảm giác quen không rõ nguồn gốc. Nhóm của Cleary còn thấy déjà vu thường đi kèm cảm giác như biết trước điều sắp xảy ra, và cảm giác ấy thường sai.\n\nÝ tưởng thứ hai, do Akira O'Connor và cộng sự ở Đại học St Andrews phát triển, xem déjà vu là một lần kiểm tra lỗi diễn ra suôn sẻ. Khi dùng danh sách các từ liên quan đến nhau để tạo cảm giác quen giả trong phòng thí nghiệm, họ thấy các vùng não phía trán, vốn gắn với việc giám sát và ra quyết định, hoạt động mạnh, chứ không phải các vùng trí nhớ. Theo cách nhìn này, déjà vu là lúc não nhận ra mâu thuẫn giữa “cái này quen quá” và “cái này mới mà”. Cả hai ý tưởng đều vẫn là giả thuyết, và có thể chúng mô tả những phần khác nhau của cùng một trải nghiệm.\n\nDéjà vu cũng có thể là một triệu chứng. Trong động kinh thùy thái dương, nó có thể là một phần của dấu hiệu báo trước (aura) khi cơn động kinh bắt đầu. Thỉnh thoảng bị déjà vu là bình thường, nhưng nếu bị quá thường xuyên, hoặc kèm theo lú lẫn, ngửi thấy mùi lạ hay mất một quãng thời gian không nhớ gì, thì nên hỏi ý kiến bác sĩ.",
        keyTakeaways: [
          "Déjà vu rất phổ biến, gặp nhiều nhất ở người trẻ, và gắn với lúc mệt mỏi hay căng thẳng.",
          "Một ý tưởng hàng đầu là cảm giác quen bật lên mà không có hồi tưởng, thường do một nét giống nhau khó gọi tên.",
          "Một giả thuyết khác xem déjà vu là lúc các vùng não phía trán bắt được một lỗi của trí nhớ.",
        ],
        didYouKnow:
          "Các khảo sát cho thấy người hay đi xa kể lại nhiều lần déjà vu hơn. Một cách giải thích đơn giản là họ gặp nhiều nơi mới hơn, nên cũng có nhiều dịp gặp những nét giống nhau ẩn giấu.",
        quiz: {
          question: "Trong các nghiên cứu thực tế ảo của Anne Cleary, điều gì khiến déjà vu dễ xảy ra hơn?",
          choices: [
            "Xem một cảnh có màu sắc thật rực rỡ",
            "Một cảnh mới có bố cục giống một cảnh mà người xem không nhớ ra",
            "Được bảo rằng cảnh đó rất nổi tiếng",
          ],
          correctIndex: 1,
          explanation:
            "Déjà vu tăng lên khi cảnh mới có cùng bố cục với một cảnh đã xem trước đó mà người tham gia không nhớ ra được.",
        },
        previewQuestion: "Déjà vu là một lỗi của trí nhớ, hay là dấu hiệu trí nhớ đang tự kiểm tra?",
      },
      deep_dive: {
        title: "Déjà vu: cảm giác quen không rõ nguồn gốc, và bộ não nhận ra điều đó",
        dek: "Déjà vu tạo ra trong phòng thí nghiệm, các nghiên cứu kích thích não ở người bệnh động kinh, và những cách giải thích đang cạnh tranh về điều cảm giác ấy thực sự báo hiệu.",
        body: "Déjà vu thường được định nghĩa là một ấn tượng quen thuộc không đúng chỗ, đi kèm nhận thức rằng ấn tượng ấy là sai. Vế thứ hai rất quan trọng. Những ký ức sai thông thường trôi qua mà mình không hề hay biết; còn déjà vu là một ảo giác trí nhớ tự lên tiếng. Bài tổng quan năm 2003 của Alan Brown về dữ liệu khảo sát ước tính khoảng 60% số người từng trải qua ít nhất một lần; các bản tổng hợp khác ghi khoảng hai phần ba. Tần suất cao nhất ở cuối tuổi thiếu niên và đầu tuổi trưởng thành rồi giảm dần theo tuổi, đồng thời tăng lên khi mệt mỏi và căng thẳng. Vì mỗi lần déjà vu ngắn ngủi và khó đoán, phần lớn hiểu biết hiện nay đến từ bảng hỏi, từ người bệnh động kinh, và từ những nỗ lực tạo ra trạng thái giống déjà vu trong phòng thí nghiệm.\n\nMối liên hệ lâm sàng có từ lâu nhất. Cuối thế kỷ 19, John Hughlings Jackson mô tả một “trạng thái mơ màng” ở một số bệnh nhân mắc chứng mà ngày nay gọi là động kinh thùy thái dương, trong đó có cả cảm giác như đang hồi tưởng chuyện cũ. Giữa thế kỷ 20, tại Montreal, Wilder Penfield kích thích điện lên vỏ não thái dương của những bệnh nhân còn tỉnh trong lúc phẫu thuật động kinh, và một số người kể lại cảm giác quen thuộc bất chợt hoặc những ấn tượng sống động như đang trải nghiệm thật. Các nghiên cứu về sau dùng điện cực cấy trong não đã xác định giải phẫu rõ hơn. Năm 2004, Bartolomei và cộng sự báo cáo rằng kích thích vỏ não khứu, nhất là vỏ não nội khứu (entorhinal), gây ra déjà vu dễ hơn so với kích thích hồi hải mã hay hạch hạnh nhân. Điều này khớp với các mô hình hai quá trình, trong đó vỏ não quanh khứu và nội khứu hỗ trợ cảm giác quen, còn hồi hải mã hỗ trợ hồi tưởng, dù hai chức năng ấy tách bạch đến đâu vẫn còn là chuyện tranh cãi.\n\nNhững cách giải thích dựa trên bộ não khỏe mạnh thì đi tìm thứ nuôi tín hiệu quen ấy. Giả thuyết quen thuộc Gestalt của Anne Cleary cho rằng déjà vu nảy sinh khi tình huống hiện tại giống một tình huống cũ về cách sắp đặt tổng thể, nhưng tình huống cũ lại không thể nhớ ra. Trong một nghiên cứu năm 2012, người tham gia đi qua các khung cảnh ảo rồi xem những cảnh mới có bố cục không gian trùng khớp với cảnh đã xem. Khi họ không nhớ ra cảnh tương ứng, điểm đánh giá độ quen và số lần báo déjà vu đều cao hơn. Năm 2018, Cleary và Alexander Claxton thêm vào một phép thử dự đoán. Khi đi qua những cảnh gây déjà vu, người tham gia thường cảm thấy mình biết lối rẽ tiếp theo, nhưng lựa chọn của họ chỉ đúng ở mức ngẫu nhiên. Cảm giác biết trước mà nhiều người hay kể có vẻ là sản phẩm phụ của cảm giác quen, chứ không phải bằng chứng của khả năng tiên tri.\n\nMột cách giải thích khác đặt bước then chốt ở giai đoạn xử lý muộn hơn. Akira O'Connor và cộng sự dùng các biến thể của mô hình Deese-Roediger-McDermott, trong đó một danh sách từ có liên quan khiến một từ “mồi” chưa hề xuất hiện trở nên quen thuộc. Khi người tham gia đồng thời biết từ mồi ấy không thể có trong danh sách, một số người kể lại cảm giác mâu thuẫn giống déjà vu. Chụp ảnh chức năng não trong mô hình này chỉ về các vùng thùy trán tham gia giám sát và ra quyết định, chứ không phải các vùng trí nhớ ở thùy thái dương giữa. Theo quan điểm giám sát thùy trán, déjà vu là lúc một hệ thống kiểm tra bắt được lỗi quen thuộc. Vài nhà nghiên cứu gợi ý rằng điều này có thể giải thích vì sao người trẻ, có lẽ với khả năng giám sát nhạy bén hơn, kể lại déjà vu nhiều hơn. Những người phản biện lưu ý rằng trạng thái tạo ra trong phòng thí nghiệm có thể không giống déjà vu tự phát, và cỡ mẫu đến nay còn nhỏ.\n\nCác cách giải thích này không loại trừ nhau. Một tín hiệu quen bị kích hoạt sai hoặc đặt nhầm chỗ ở thùy thái dương giữa có thể chính là lỗi, còn sự giám sát của thùy trán là thứ khiến ta ý thức được lỗi đó. Những đề xuất cũ hơn, như một độ trễ ngắn giữa hai luồng xử lý, hay một cái liếc qua khung cảnh lúc đang phân tâm rồi sau đó mới nhìn kỹ, vẫn có thể góp phần nhưng khó kiểm chứng hơn. Điều mà bằng chứng không ủng hộ là khả năng tiên tri hay ký ức tiền kiếp. Những tuyên bố ấy thiếu bằng chứng có đối chứng, và dữ liệu phòng thí nghiệm cho thấy cảm giác biết trước trong déjà vu không đáng tin.",
        keyTakeaways: [
          "Déjà vu ghép một tín hiệu quen rất mạnh với nhận thức rằng tín hiệu ấy là sai.",
          "Nghiên cứu kích thích não chỉ về vỏ não khứu, còn nghiên cứu thực tế ảo cho thấy bố cục không nhớ ra có thể gây déjà vu.",
          "Quan điểm giám sát thùy trán xem déjà vu là lúc một lỗi bị bắt quả tang, và các cách giải thích có thể bổ sung cho nhau.",
        ],
        didYouKnow:
          "Một số người mắc chứng rối loạn trí nhớ kể về “déjà vécu” kéo dài, cảm giác như đã sống qua gần như mọi thứ rồi. Có người được cho là đã thôi xem tivi vì chương trình nào cũng như đang chiếu lại.",
        quiz: {
          question: "Nghiên cứu dự đoán năm 2018 cho thấy điều gì về déjà vu?",
          choices: [
            "Người tham gia cảm thấy đoán được lối rẽ tiếp theo, nhưng chỉ chọn đúng ở mức ngẫu nhiên",
            "Người đang bị déjà vu đoán lối rẽ tiếp theo đúng hơn hẳn mức ngẫu nhiên",
            "Déjà vu chỉ xảy ra ở người bị động kinh",
          ],
          correctIndex: 0,
          explanation:
            "Cảm giác biết trước rất mạnh, nhưng độ chính xác chỉ ngang đoán bừa, nên cảm giác ấy không phải bằng chứng của khả năng tiên tri.",
        },
        previewQuestion: "Déjà vu là một tín hiệu quen bị lỗi, hay là lúc bộ não bắt được lỗi đó?",
        openQuestions: [
          "Déjà vu tự phát và trạng thái giống déjà vu tạo ra trong phòng thí nghiệm có dựa trên cùng những quá trình trong não không?",
          "Cốt lõi của déjà vu là một tín hiệu quen bị kích hoạt sai ở thùy thái dương, là sự giám sát của thùy trán đối với tín hiệu ấy, hay là sự tương tác giữa cả hai?",
          "Vì sao déjà vu thưa dần theo tuổi, và điều đó nói gì về cách khả năng giám sát trí nhớ thay đổi?",
        ],
      },
    },
  },
});
