import { defineTopic, svg } from "../define.ts";

export const whyWeHiccup = defineTopic({
  slug: "why-we-hiccup",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<ellipse cx="160" cy="196" rx="150" ry="14" fill="#E9C46A"/>
     <path d="M98 200 L104 122 Q108 104 130 100 L190 100 Q212 104 216 122 L222 200 Z" fill="#2A9D8F"/>
     <rect x="150" y="86" width="20" height="18" fill="#C9844A"/>
     <line x1="160" y1="104" x2="160" y2="122" stroke="#E07A5F" stroke-width="6" stroke-linecap="round"/>
     <path d="M160 122 L144 130 M160 122 L176 130" stroke="#E07A5F" stroke-width="4" stroke-linecap="round"/>
     <ellipse cx="139" cy="142" rx="17" ry="24" fill="#E56B6F"/>
     <ellipse cx="181" cy="142" rx="17" ry="24" fill="#E56B6F"/>
     <path d="M116 176 Q160 146 204 176" stroke="#F6C453" stroke-width="7" stroke-linecap="round" fill="none"/>
     <path d="M136 188 L136 180 M160 186 L160 176 M184 188 L184 180" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round"/>
     <circle cx="160" cy="58" r="32" fill="#C9844A"/>
     <path d="M128 54 Q130 22 162 24 Q192 26 192 52 Q178 36 160 40 Q142 38 128 54 Z" fill="#2B2D42"/>
     <circle cx="148" cy="56" r="4" fill="#2B2D42"/>
     <circle cx="174" cy="56" r="4" fill="#2B2D42"/>
     <path d="M140 46 Q147 42 154 46 M167 46 Q174 42 181 46" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <ellipse cx="161" cy="74" rx="5" ry="6" fill="#2B2D42"/>
     <circle cx="139" cy="68" r="5" fill="#E56B6F" opacity="0.5"/>
     <circle cx="183" cy="68" r="5" fill="#E56B6F" opacity="0.5"/>
     <path d="M200 44 L214 36 M204 58 L220 58 M200 72 L214 80" stroke="#E07A5F" stroke-width="4" stroke-linecap="round"/>
     <circle cx="236" cy="40" r="9" fill="#F4F1EA" stroke="#8FCBEF" stroke-width="2.5"/>
     <circle cx="256" cy="22" r="6" fill="#F4F1EA" stroke="#8FCBEF" stroke-width="2.5"/>
     <circle cx="272" cy="44" r="4" fill="#F4F1EA" stroke="#8FCBEF" stroke-width="2"/>
     <path d="M248 112 L254 186 L290 186 L296 112 Z" fill="#F4F1EA" opacity="0.8"/>
     <path d="M250 128 L294 128 L290 186 L254 186 Z" fill="#F4A261"/>
     <line x1="282" y1="96" x2="276" y2="150" stroke="#F4F1EA" stroke-width="5" stroke-linecap="round"/>
     <circle cx="264" cy="168" r="3" fill="#F4F1EA"/>
     <circle cx="272" cy="150" r="2.5" fill="#F4F1EA"/>
     <circle cx="262" cy="140" r="2" fill="#F4F1EA"/>
     <circle cx="284" cy="164" r="2.5" fill="#F4F1EA"/>
     <path d="M62 150 L80 164 L64 170 L84 184" stroke="#F6C453" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M40 124 L52 132 M34 150 L48 152" stroke="#E07A5F" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["why-we-get-goosebumps", "how-eyes-see-color", "why-do-knuckles-crack"],
  vocabulary: [
    {
      id: "diaphragm",
      term: { en: "diaphragm", vi: "cơ hoành" },
      explanation: {
        en: "A dome-shaped sheet of muscle under the lungs. When it tightens and flattens, air flows into the lungs.",
        vi: "Một tấm cơ hình vòm nằm ngay dưới phổi. Khi nó co lại và dẹt xuống, không khí tràn vào phổi.",
      },
    },
    {
      id: "glottis",
      term: { en: "glottis", vi: "thanh môn" },
      explanation: {
        en: "The gap between the vocal cords in the throat. It can snap shut to block air, which makes the hic sound.",
        vi: "Khe hở giữa hai dây thanh âm trong cổ họng. Nó có thể đóng sập lại để chặn luồng khí, tạo ra tiếng hức.",
      },
    },
    {
      id: "reflex",
      term: { en: "reflex", vi: "phản xạ" },
      explanation: {
        en: "An automatic body action that happens without you deciding, like blinking or hiccupping.",
        vi: "Một phản ứng tự động của cơ thể, xảy ra mà mình không cần quyết định, như chớp mắt hay nấc cụt.",
      },
    },
    {
      id: "phrenic-and-vagus-nerves",
      term: { en: "phrenic and vagus nerves", vi: "dây thần kinh hoành và dây thần kinh phế vị" },
      explanation: {
        en: "Two long nerves in the hiccup loop. The phrenic nerve drives the diaphragm, and the vagus nerve links the brain with the throat, chest and stomach.",
        vi: "Hai dây thần kinh dài nằm trong vòng phản xạ nấc. Dây thần kinh hoành điều khiển cơ hoành, còn dây phế vị nối não với cổ họng, lồng ngực và dạ dày.",
      },
    },
    {
      id: "persistent-hiccups",
      term: { en: "persistent hiccups", vi: "nấc kéo dài" },
      explanation: {
        en: "Hiccups that last longer than 48 hours. They can be a sign of another health problem and should be checked by a doctor.",
        vi: "Cơn nấc kéo dài quá 48 giờ. Nó có thể là dấu hiệu của một vấn đề sức khỏe khác và nên được bác sĩ khám.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A good scare is a sure cure for hiccups.",
      reality:
        "No home remedy is proven to stop hiccups. A fright, a held breath, or a sip of cold water may sometimes interrupt the reflex, but most bouts end on their own within minutes anyway, so it is hard to tell whether the trick did anything.",
    },
    vi: {
      myth: "Cứ hù cho giật mình là hết nấc.",
      reality:
        "Chưa có mẹo dân gian nào được chứng minh chắc chắn là chữa được nấc. Một cú giật mình, nín thở hay ngụm nước lạnh đôi khi có thể cắt ngang phản xạ, nhưng phần lớn cơn nấc vốn tự hết sau vài phút, nên rất khó biết mẹo đó có thật sự giúp gì hay không.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what makes the \"hic\" sound of a hiccup?",
      choices: [
        "A bubble of air popping up from the stomach",
        "The heart skipping a beat",
        "The vocal cords snapping shut just after a sudden breath in",
      ],
      correctIndex: 2,
      explanation:
        "The diaphragm jerks and pulls in air, and a split second later the gap between the vocal cords slams shut. The air hitting that closed door makes the sound.",
    },
    vi: {
      question: "Đoán trước: tiếng \"hức\" khi nấc cụt từ đâu mà ra?",
      choices: [
        "Một bọt khí từ dạ dày bật lên",
        "Tim lỡ mất một nhịp",
        "Hai dây thanh âm đóng sập ngay sau một lần hít vào đột ngột",
      ],
      correctIndex: 2,
      explanation:
        "Cơ hoành giật mạnh kéo không khí vào, rồi chỉ một tích tắc sau khe giữa hai dây thanh âm đóng sập lại. Luồng khí đập vào cánh cửa đã đóng ấy tạo ra tiếng nấc.",
    },
  },
  coReadPrompts: {
    en: [
      "What were you doing the last time you got hiccups?",
      "Which hiccup trick does our family use, and do you think it really works?",
      "Babies hiccup even before they are born. Why might that be useful?",
    ],
    vi: [
      "Lần gần nhất bị nấc cụt, con đang làm gì?",
      "Nhà mình hay dùng mẹo gì để hết nấc, và con nghĩ mẹo đó có thật sự hiệu nghiệm không?",
      "Em bé còn nấc cả khi chưa chào đời. Theo con, chuyện đó có thể có ích gì?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do we get hiccups?",
        dek: "A hiccup is a sudden jump of a muscle under your lungs, followed by a quick snap in your throat.",
        body: "Hic! Hic! Everyone gets hiccups sometimes. They often start after you eat too fast, gulp a fizzy drink, or giggle a lot. Babies get them too, and so do puppies and kittens.\n\nUnder your lungs is a big, dome-shaped muscle called the diaphragm. It helps you breathe in. During a hiccup, the diaphragm suddenly jumps all by itself, and you gulp in air very fast. A split second later, a little door in your throat slams shut and stops the air. That snap makes the \"hic\" sound. You cannot stop it just by deciding to, because it is a reflex, like blinking when something flies near your eye.\n\nNobody knows for sure why we hiccup. Babies even hiccup before they are born, while they are still growing inside their mum. Most hiccups stop on their own after a few minutes. If they keep going for more than two days, it is time to see a doctor.",
        keyTakeaways: [
          "A hiccup starts when the diaphragm, a muscle under your lungs, suddenly jumps.",
          "The \"hic\" sound comes from a little door in your throat snapping shut.",
          "Most hiccups stop by themselves in a few minutes.",
        ],
        didYouKnow:
          "Babies can hiccup inside their mum months before they are born. Some mums feel it as tiny, regular bumps.",
        quiz: {
          question: "What makes the \"hic\" sound?",
          choices: [
            "A little door in your throat snapping shut",
            "Your tummy popping like a balloon",
            "Your heart beating very fast",
          ],
          correctIndex: 0,
          explanation:
            "After the diaphragm jumps and pulls in air, the gap between your vocal cords snaps shut. That snap is the \"hic\".",
        },
        previewQuestion: "Guess: can babies hiccup before they are born?",
        tryAtHome: {
          title: "Find your diaphragm",
          materials: ["Your hands", "A soft place to lie down"],
          steps: [
            "Lie on your back. Put one hand on your tummy and the other on your chest.",
            "Breathe in slowly through your nose. Watch your tummy hand rise. That is your diaphragm moving down to make room for air.",
            "Breathe out slowly and feel your tummy hand sink. Next time you get hiccups, put your hand there and feel the diaphragm jump.",
          ],
        },
      },
      explorer: {
        title: "The muscle jerk and the throat snap",
        dek: "A hiccup is a reflex: the diaphragm tugs in a breath, and the vocal cords slam shut a split second later.",
        body: "Your diaphragm is a sheet of muscle shaped like an upside-down bowl, sitting under your lungs. Each time you breathe in, it tightens and flattens. That makes more room in your chest and pulls air into your lungs. In a hiccup, the diaphragm, often together with the muscles between your ribs, contracts suddenly and all at once. Air rushes in. Then, a fraction of a second later, often quoted as about 35 thousandths of a second, the glottis snaps shut. The glottis is the gap between your vocal cords. The rushing air hits a closed door, and you hear \"hic\".\n\nYou do not choose to do this. It is a reflex. Nerves, including the vagus nerve and the phrenic nerve, carry signals between your throat, chest, stomach and a control centre in the brainstem, the part of the brain that also runs your breathing. When something irritates that loop, it can fire again and again at a steady beat.\n\nCommon triggers include eating or drinking quickly, fizzy drinks, swallowing air, laughing hard, excitement, and sudden temperature changes, like hot soup followed by an icy drink. A full, stretched stomach sits right under the diaphragm and may nudge it.\n\nScientists still do not know what hiccups are for. Babies hiccup a lot, and so do unborn babies, which hints that the reflex may matter most early in life.",
        keyTakeaways: [
          "In a hiccup, the diaphragm and rib muscles contract suddenly and pull in air.",
          "A split second later the glottis snaps shut, which makes the \"hic\".",
          "The reflex loop runs through the vagus and phrenic nerves and the brainstem.",
        ],
        didYouKnow:
          "Hiccups are not just a human thing. Dogs, cats and rats hiccup too, especially when they are young.",
        quiz: {
          question: "Which part closes to make the hiccup sound?",
          choices: [
            "The stomach",
            "The nose",
            "The glottis, the gap between the vocal cords",
          ],
          correctIndex: 2,
          explanation:
            "The glottis slams shut just after the diaphragm pulls in air, and the air hitting it makes the sound.",
        },
        previewQuestion: "Why does a hiccup make a sound at all?",
        tryAtHome: {
          title: "Build a bottle-and-balloon diaphragm",
          materials: [
            "A small clear plastic bottle",
            "Two balloons",
            "Sticky tape",
            "Scissors, used by an adult",
          ],
          steps: [
            "Ask an adult to cut the bottom off the bottle and to snip the neck off one balloon.",
            "Push the whole other balloon into the bottle and stretch its mouth over the bottle neck. This balloon is your lung.",
            "Stretch the cut balloon over the open bottom of the bottle and tape it tight. This is your diaphragm.",
            "Pull the bottom balloon down gently and watch the lung balloon fill. Push it up and the lung shrinks.",
            "Now give the bottom balloon one quick, sharp tug. That sudden pull is like the jerk that starts a hiccup.",
          ],
        },
      },
      adult: {
        title: "Hiccups: triggers, folk cures, and when to see a doctor",
        dek: "Most hiccups are short and harmless. Popular cures may jam the reflex, but the evidence for them is thin.",
        body: "The medical name for a hiccup is singultus. It is a sudden, involuntary contraction of the diaphragm and the muscles between the ribs that pull in a breath. About 35 milliseconds later, a figure that is widely quoted, the glottis closes and cuts off the incoming air. That abrupt stop makes the familiar sound. The whole thing is a reflex arc. Sensory signals travel along the vagus and phrenic nerves to a control area in the brainstem near the breathing centres, and the phrenic nerve carries the command back to the diaphragm. Because the loop is long, irritation almost anywhere along it, from the throat to the stomach, can set it off.\n\nEveryday triggers are familiar: a big meal, fizzy drinks, swallowed air, alcohol, spicy food, sudden temperature changes, and excitement or stress. A stretched stomach presses up against the diaphragm, which may explain why fast eating and carbonated drinks are such reliable culprits. Most bouts fade within minutes.\n\nEvery family has a cure: hold your breath, sip ice-cold water, swallow a spoonful of sugar, drink from the far side of a glass, pull your knees to your chest. The plausible idea behind most of them is interruption. Holding your breath raises carbon dioxide in the blood, which seems to damp the reflex. Swallowing and cold stimulate nerves in the throat that feed into the same loop. Rigorous evidence is scarce. A 1971 letter in the New England Journal of Medicine reported that a teaspoon of dry sugar stopped hiccups in 19 of 20 people, but there was no comparison group, and many bouts would have ended anyway. These tricks are harmless to try. Startling someone is less kind than it sounds.\n\nDuration is what matters. Hiccups lasting more than 48 hours are called persistent, and beyond a month, intractable. Long bouts can point to acid reflux, irritation of the nerves in the neck or chest, problems in the brain, kidney disease, or a side effect of medicines such as steroids, so they deserve a doctor's visit. The most famous case is Charles Osborne of Iowa, listed by Guinness World Records as hiccupping for about 68 years, from 1922 to 1990, by his own account after a fall while lifting a hog.",
        keyTakeaways: [
          "A hiccup is a reflex: the breathing muscles jerk, then the glottis shuts about 35 milliseconds later.",
          "Home cures may interrupt the reflex, but strong evidence that they work is lacking.",
          "Hiccups lasting more than 48 hours should be checked by a doctor.",
        ],
        didYouKnow:
          "Men are much more likely than women to have long-lasting hiccups, though doctors are not sure why.",
        quiz: {
          question: "When should hiccups prompt a visit to the doctor?",
          choices: [
            "After any bout longer than five minutes",
            "When they last more than about 48 hours",
            "Only if sugar does not stop them",
          ],
          correctIndex: 1,
          explanation:
            "Bouts longer than 48 hours are called persistent hiccups and can signal another condition that needs checking.",
        },
        previewQuestion: "Does holding your breath really cure hiccups?",
      },
      deep_dive: {
        title: "Why hiccups exist: gills, burps, and wiring the infant brain",
        dek: "The hiccup circuit is well mapped, but its purpose is not. Three competing ideas each explain part of the puzzle.",
        body: "Physiologically, a hiccup is a brief burst of inspiratory muscle activity, mainly the diaphragm and the external intercostals, followed by glottal closure that is often reported at about 35 milliseconds. Because the glottis shuts almost as soon as inspiration begins, a hiccup moves very little air. The reflex arc has three parts. Afferent signals arrive through the vagus and phrenic nerves and sympathetic fibres from the chest and upper abdomen. A central generator, thought to sit in the medulla near the respiratory networks, sets the rhythm. Efferent signals leave mainly through the phrenic nerves, with branches of the vagus closing the glottis. Within a bout the rate tends to be fairly steady, and raised carbon dioxide reliably suppresses it.\n\nWhy such a circuit exists is unknown, and three hypotheses compete. In 2003 Christian Straus and colleagues proposed an evolutionary origin. Tadpoles and air-breathing fish ventilate gills with a motor pattern in which the glottis closes while water is pumped across the gills, keeping water out of the lungs. Hiccups share that signature: an inspiratory burst with glottal closure. The authors noted that both are suppressed by raised carbon dioxide and by baclofen, a drug that acts on GABA-B receptors. Critics point out that shared features do not prove shared ancestry, and no one has traced a continuous neural lineage from amphibian gill pumping to mammalian hiccups.\n\nA second idea, set out by Daniel Howes in 2012, ties hiccups to milk feeding. A sharp inspiratory effort against a closed glottis drops pressure in the chest, which could pull swallowed air from the stomach into the oesophagus so that a nursing infant can burp it out and make room for more milk. This would explain why hiccups are common in infants and seem tied to mammals. It is a coherent argument, but it has not been tested directly.\n\nA third line looks at development. Ultrasound shows fetuses hiccupping within the first trimester, and preterm babies hiccup often. A small 2019 study at University College London recorded brain activity in newborns and found that each hiccup was followed by a burst of cortical responses. The authors suggested hiccups might help the developing brain learn to sense and control breathing muscles. The ideas are not exclusive. A reflex could have ancient roots, serve a feeding role in infancy, and survive in adults as a leftover, much as goosebumps persist after we lost most of our fur.\n\nClinically, persistent and intractable hiccups are treated by looking for a cause, such as reflux, a mass or infection pressing on a nerve, a stroke or other brainstem lesion, metabolic disturbance, or a drug side effect. When no cause can be fixed, doctors try medicines such as chlorpromazine, baclofen, gabapentin or metoclopramide, mostly on the basis of case series and small trials. Home remedies have even thinner data. One 2021 survey of people using a stiff straw designed to require forceful suction while swallowing reported high success rates, but without a control group it cannot separate the device from the natural end of a bout.",
        keyTakeaways: [
          "The hiccup arc runs through vagal and phrenic afferents, a medullary generator, and phrenic efferents, ending in glottal closure.",
          "Evolutionary, burping and brain-development hypotheses each fit some evidence, and none is proven.",
          "Persistent hiccups call for a search for an underlying cause, and drug treatment rests on limited evidence.",
        ],
        didYouKnow:
          "Raised carbon dioxide suppresses hiccups, which may be why breath-holding and breathing into a paper bag are such persistent folk remedies.",
        quiz: {
          question: "Which feature links hiccups to the gill ventilation of tadpoles in the 2003 hypothesis?",
          choices: [
            "Both happen only during sleep",
            "Both depend on the stomach filling with air",
            "Both pair an inspiratory burst with closure of the glottis",
          ],
          correctIndex: 2,
          explanation:
            "In tadpoles, glottal closure keeps water out of the lungs during gill pumping. Hiccups show the same pairing, though shared ancestry is unproven.",
        },
        previewQuestion: "Are hiccups a leftover from our gill-breathing ancestors, or do they still have a job?",
        openQuestions: [
          "Do hiccups serve any function in adults, or are they a developmental leftover?",
          "Is the resemblance between hiccups and amphibian gill ventilation true shared ancestry or coincidence?",
          "Which treatments for persistent hiccups actually work when tested against a control group?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tại sao chúng ta bị nấc cụt?",
        dek: "Nấc cụt là khi một cơ nằm dưới phổi bỗng giật lên, rồi trong cổ họng có tiếng đóng tách thật nhanh.",
        body: "Hức! Hức! Ai cũng có lúc bị nấc cụt. Cơn nấc hay đến khi mình ăn vội quá, uống ừng ực một cốc nước có ga, hay cười khúc khích thật lâu. Em bé cũng nấc, cả cún con và mèo con cũng vậy.\n\nNgay dưới phổi của mình có một cơ to, cong cong như cái vòm, gọi là cơ hoành. Cơ hoành giúp mình hít không khí vào. Khi nấc, cơ hoành tự nhiên giật mạnh một cái, thế là mình hớp vào một hơi thật nhanh. Chỉ một tích tắc sau, một cánh cửa nhỏ trong cổ họng đóng sập lại, chặn luồng khí. Cú đóng sập ấy tạo ra tiếng \"hức\". Mình không thể ra lệnh cho nó dừng, vì đó là một phản xạ, giống như mắt tự chớp khi có gì bay sát vào.\n\nChưa ai biết chắc vì sao chúng ta lại nấc. Em bé còn nấc cả khi đang lớn lên trong bụng mẹ, lúc chưa ra đời. Phần lớn cơn nấc tự hết sau vài phút. Nếu nấc mãi hơn hai ngày liền, mình cần đi khám bác sĩ nhé.",
        keyTakeaways: [
          "Nấc cụt bắt đầu khi cơ hoành, cơ nằm dưới phổi, bỗng giật lên.",
          "Tiếng \"hức\" là do một cánh cửa nhỏ trong cổ họng đóng sập lại.",
          "Phần lớn cơn nấc tự hết sau vài phút.",
        ],
        didYouKnow:
          "Em bé đã biết nấc trong bụng mẹ từ nhiều tháng trước khi chào đời. Có mẹ còn cảm thấy những cú giật nhẹ, đều đều trong bụng.",
        quiz: {
          question: "Tiếng \"hức\" khi nấc từ đâu mà ra?",
          choices: [
            "Một cánh cửa nhỏ trong cổ họng đóng sập lại",
            "Cái bụng nổ bụp như quả bóng bay",
            "Tim đập thật nhanh",
          ],
          correctIndex: 0,
          explanation:
            "Sau khi cơ hoành giật và kéo không khí vào, khe giữa hai dây thanh âm đóng sập lại. Cú đóng ấy chính là tiếng \"hức\".",
        },
        previewQuestion: "Đoán xem: em bé có nấc được khi còn nằm trong bụng mẹ không?",
        tryAtHome: {
          title: "Đi tìm cơ hoành",
          materials: ["Đôi bàn tay", "Một chỗ êm để nằm"],
          steps: [
            "Nằm ngửa. Đặt một tay lên bụng, tay kia lên ngực.",
            "Hít vào thật chậm bằng mũi. Nhìn bàn tay trên bụng nhô lên. Đó là cơ hoành đang hạ xuống để nhường chỗ cho không khí.",
            "Thở ra thật chậm và cảm nhận bàn tay trên bụng hạ xuống. Lần tới bị nấc, con đặt tay lên bụng để cảm nhận cơ hoành giật nhé.",
          ],
        },
      },
      explorer: {
        title: "Cú giật của cơ hoành và tiếng đóng sập nơi cổ họng",
        dek: "Nấc cụt là một phản xạ: cơ hoành giật để kéo hơi vào, rồi dây thanh âm đóng sập chỉ một tích tắc sau.",
        body: "Cơ hoành là một tấm cơ cong như cái bát úp ngược, nằm ngay dưới phổi. Mỗi lần mình hít vào, nó co lại và dẹt xuống. Lồng ngực nhờ thế rộng ra và không khí được kéo vào phổi. Khi nấc, cơ hoành, thường cùng với các cơ nằm giữa xương sườn, co lại đột ngột, tất cả cùng một lúc. Không khí ùa vào. Rồi chỉ một phần nhỏ của giây sau, người ta hay nói là khoảng 35 phần nghìn giây, thanh môn đóng sập lại. Thanh môn là khe hở giữa hai dây thanh âm. Luồng khí đang lao vào đập phải cánh cửa đã đóng, và mình nghe tiếng \"hức\".\n\nMình không hề chọn làm vậy. Đó là một phản xạ. Các dây thần kinh, trong đó có dây phế vị và dây thần kinh hoành, chuyển tín hiệu qua lại giữa cổ họng, lồng ngực, dạ dày và một trung tâm điều khiển trong thân não, phần não vẫn lo việc hít thở. Khi có thứ gì kích thích vòng phản xạ này, nó có thể phát đi phát lại theo một nhịp đều đều.\n\nNhững thủ phạm quen thuộc là ăn uống quá nhanh, uống nước có ga, nuốt phải nhiều không khí, cười sằng sặc, quá phấn khích, hay đổi nóng lạnh đột ngột, như vừa húp bát canh nóng đã uống ngay ly nước đá. Dạ dày căng đầy nằm sát ngay dưới cơ hoành và có thể thúc vào nó.\n\nCác nhà khoa học vẫn chưa biết nấc cụt để làm gì. Trẻ sơ sinh nấc rất nhiều, em bé trong bụng mẹ cũng nấc, nên có lẽ phản xạ này quan trọng nhất vào những ngày đầu đời.",
        keyTakeaways: [
          "Khi nấc, cơ hoành và các cơ liên sườn co đột ngột, kéo không khí vào.",
          "Chỉ một tích tắc sau, thanh môn đóng sập, tạo ra tiếng \"hức\".",
          "Vòng phản xạ nấc đi qua dây phế vị, dây thần kinh hoành và thân não.",
        ],
        didYouKnow:
          "Không chỉ con người mới nấc. Chó, mèo và chuột cũng nấc, nhất là khi còn nhỏ.",
        quiz: {
          question: "Bộ phận nào đóng lại để tạo ra tiếng nấc?",
          choices: ["Dạ dày", "Mũi", "Thanh môn, khe giữa hai dây thanh âm"],
          correctIndex: 2,
          explanation:
            "Thanh môn đóng sập ngay sau khi cơ hoành kéo không khí vào, và luồng khí đập vào nó tạo ra tiếng nấc.",
        },
        previewQuestion: "Vì sao nấc cụt lại phát ra tiếng?",
        tryAtHome: {
          title: "Làm mô hình cơ hoành bằng chai và bóng bay",
          materials: [
            "Một chai nhựa trong loại nhỏ",
            "Hai quả bóng bay",
            "Băng dính",
            "Kéo, để người lớn dùng",
          ],
          steps: [
            "Nhờ người lớn cắt bỏ đáy chai và cắt phần cổ của một quả bóng bay.",
            "Nhét nguyên quả bóng còn lại vào trong chai, lộn miệng bóng trùm ra ngoài cổ chai. Quả bóng này là lá phổi.",
            "Căng quả bóng đã cắt lên phần đáy chai để hở rồi dán băng dính thật chặt. Đây là cơ hoành.",
            "Kéo nhẹ quả bóng dưới đáy xuống, con sẽ thấy lá phổi phồng lên. Đẩy nó lên, lá phổi xẹp xuống.",
            "Giờ giật mạnh quả bóng dưới đáy một cái thật nhanh. Cú kéo bất ngờ ấy giống cú giật mở đầu một tiếng nấc.",
          ],
        },
      },
      adult: {
        title: "Nấc cụt: vì đâu mà nấc, mẹo dân gian, và khi nào nên đi khám",
        dek: "Phần lớn cơn nấc ngắn và vô hại. Các mẹo quen thuộc có thể cắt ngang phản xạ, nhưng bằng chứng cho chúng còn rất mỏng.",
        body: "Trong y học, nấc cụt được gọi là singultus. Đó là sự co đột ngột, ngoài ý muốn, của cơ hoành và các cơ liên sườn giúp hít vào. Khoảng 35 mili giây sau, con số hay được trích dẫn, thanh môn đóng lại, chặn đứng luồng khí đang tràn vào. Cú dừng đột ngột ấy tạo ra tiếng nấc quen thuộc. Toàn bộ quá trình là một cung phản xạ. Tín hiệu cảm giác đi theo dây thần kinh phế vị và dây thần kinh hoành về một vùng điều khiển trong thân não, gần các trung tâm hô hấp, rồi dây thần kinh hoành mang lệnh ngược về cơ hoành. Vì vòng phản xạ dài như vậy, kích thích ở gần như bất cứ đâu dọc theo nó, từ cổ họng đến dạ dày, đều có thể khởi phát cơn nấc.\n\nNhững nguyên nhân thường ngày ai cũng biết: ăn một bữa no căng, uống nước có ga, nuốt phải không khí, uống rượu bia, ăn cay, đổi nóng lạnh đột ngột, quá hồi hộp hay căng thẳng. Dạ dày căng phồng ép ngược lên cơ hoành, có lẽ vì vậy mà ăn vội và đồ uống có ga hay gây nấc đến thế. Phần lớn cơn nấc tắt sau vài phút.\n\nNhà nào cũng có một bài thuốc riêng: nín thở, nhấp từng ngụm nước thật lạnh, nuốt một thìa đường, uống nước từ phía bên kia miệng cốc, ôm gối co sát ngực. Ý tưởng hợp lý đằng sau phần lớn các mẹo này là cắt ngang phản xạ. Nín thở làm lượng khí cacbonic trong máu tăng lên, mà điều này dường như làm dịu phản xạ nấc. Động tác nuốt và cảm giác lạnh kích thích các dây thần kinh ở cổ họng, vốn cũng nối vào vòng phản xạ ấy. Bằng chứng chặt chẽ thì hiếm. Năm 1971, một lá thư đăng trên tạp chí New England Journal of Medicine cho biết một thìa đường khô đã cắt cơn nấc ở 19 trên 20 người, nhưng không có nhóm đối chứng, và nhiều cơn nấc đằng nào cũng tự hết. Thử các mẹo này nhìn chung vô hại. Riêng chuyện hù cho người khác giật mình thì không tử tế như người ta tưởng.\n\nĐiều đáng để ý là thời gian. Nấc kéo dài quá 48 giờ được gọi là nấc dai dẳng, còn quá một tháng thì gọi là nấc khó trị. Nấc lâu ngày có thể là dấu hiệu của trào ngược dạ dày, dây thần kinh ở cổ hay ngực bị kích thích, bệnh lý ở não, bệnh thận, hoặc tác dụng phụ của thuốc như corticoid, nên cần đi khám. Trường hợp nổi tiếng nhất là Charles Osborne ở bang Iowa, Mỹ, được Kỷ lục Guinness ghi nhận đã nấc khoảng 68 năm, từ năm 1922 đến năm 1990, mà theo lời ông kể là bắt đầu sau một cú ngã khi nhấc một con lợn.",
        keyTakeaways: [
          "Nấc cụt là một phản xạ: các cơ hô hấp giật lên, rồi khoảng 35 mili giây sau thanh môn đóng lại.",
          "Các mẹo tại nhà có thể cắt ngang phản xạ, nhưng chưa có bằng chứng vững chắc rằng chúng hiệu quả.",
          "Nấc kéo dài hơn 48 giờ nên được bác sĩ kiểm tra.",
        ],
        didYouKnow:
          "Nam giới bị nấc kéo dài nhiều hơn hẳn nữ giới, dù các bác sĩ vẫn chưa rõ vì sao.",
        quiz: {
          question: "Khi nào nấc cụt là lý do để đi khám bác sĩ?",
          choices: [
            "Bất cứ cơn nấc nào dài hơn năm phút",
            "Khi nấc kéo dài hơn khoảng 48 giờ",
            "Chỉ khi nuốt đường mà vẫn không hết",
          ],
          correctIndex: 1,
          explanation:
            "Cơn nấc dài hơn 48 giờ được gọi là nấc dai dẳng và có thể báo hiệu một bệnh khác cần được kiểm tra.",
        },
        previewQuestion: "Nín thở có thật sự chữa được nấc không?",
      },
      deep_dive: {
        title: "Vì sao ta biết nấc: mang cá, ợ hơi và bộ não sơ sinh",
        dek: "Mạch phản xạ nấc đã được vẽ khá rõ, nhưng mục đích của nó thì chưa. Ba giả thuyết cạnh tranh, mỗi cái giải thích được một phần câu đố.",
        body: "Về mặt sinh lý, nấc là một loạt hoạt động ngắn của các cơ hít vào, chủ yếu là cơ hoành và cơ liên sườn ngoài, tiếp theo là sự đóng thanh môn, thường được ghi nhận vào khoảng 35 mili giây sau. Vì thanh môn đóng gần như ngay khi vừa bắt đầu hít vào, một tiếng nấc đưa được rất ít không khí vào phổi. Cung phản xạ gồm ba phần. Tín hiệu hướng tâm đến từ dây phế vị, dây thần kinh hoành và các sợi giao cảm ở ngực và bụng trên. Một bộ tạo nhịp trung ương, được cho là nằm ở hành não gần các mạng lưới hô hấp, quyết định nhịp. Tín hiệu ly tâm đi ra chủ yếu qua dây thần kinh hoành, còn các nhánh của dây phế vị đảm nhận việc đóng thanh môn. Trong một cơn nấc, tần số thường khá đều, và nồng độ khí cacbonic tăng cao làm phản xạ này yếu đi rõ rệt.\n\nVì sao lại có mạch phản xạ như vậy thì chưa ai biết, và có ba giả thuyết đang cạnh tranh. Năm 2003, Christian Straus và cộng sự đề xuất một nguồn gốc tiến hóa. Nòng nọc và các loài cá thở khí thông khí cho mang bằng một kiểu vận động trong đó thanh môn đóng lại khi nước được bơm qua mang, nhờ vậy nước không lọt vào phổi. Nấc cụt mang cùng dấu ấn đó: một nhịp hít vào đi kèm với thanh môn đóng. Nhóm tác giả lưu ý rằng cả hai đều bị kìm lại khi khí cacbonic tăng và khi dùng baclofen, một loại thuốc tác động lên thụ thể GABA-B. Những người phản biện chỉ ra rằng có điểm giống nhau chưa chứng minh được chung tổ tiên, và chưa ai lần ra được một dòng dõi thần kinh liền mạch từ động tác bơm mang của lưỡng cư đến tiếng nấc của thú có vú.\n\nGiả thuyết thứ hai, được Daniel Howes trình bày năm 2012, gắn nấc cụt với việc bú sữa. Một cú hít mạnh khi thanh môn đang đóng làm áp suất trong lồng ngực tụt xuống, có thể hút khí nuốt vào từ dạ dày lên thực quản, để em bé đang bú ợ ra và có chỗ cho thêm sữa. Điều này giải thích vì sao trẻ sơ sinh nấc nhiều và vì sao nấc dường như gắn với thú có vú. Lập luận này mạch lạc, nhưng chưa được kiểm chứng trực tiếp.\n\nHướng thứ ba nhìn vào quá trình phát triển. Siêu âm cho thấy thai nhi đã nấc ngay trong ba tháng đầu thai kỳ, và trẻ sinh non nấc rất thường xuyên. Một nghiên cứu nhỏ năm 2019 tại Đại học College London ghi hoạt động não ở trẻ sơ sinh và thấy sau mỗi tiếng nấc là một loạt phản hồi ở vỏ não. Các tác giả gợi ý rằng nấc có thể giúp bộ não đang phát triển học cách cảm nhận và điều khiển các cơ hô hấp. Ba ý tưởng này không loại trừ nhau. Một phản xạ hoàn toàn có thể có gốc rễ rất xa xưa, giữ vai trò trong việc bú ở tuổi sơ sinh, rồi còn sót lại ở người lớn, giống như nổi da gà vẫn tồn tại dù ta đã mất gần hết bộ lông.\n\nVề lâm sàng, nấc dai dẳng và nấc khó trị được xử lý bằng cách đi tìm nguyên nhân, chẳng hạn trào ngược, khối u hay ổ nhiễm trùng chèn vào dây thần kinh, đột quỵ hay tổn thương khác ở thân não, rối loạn chuyển hóa, hoặc tác dụng phụ của thuốc. Khi không khắc phục được nguyên nhân, bác sĩ thử các thuốc như chlorpromazine, baclofen, gabapentin hay metoclopramide, phần lớn dựa trên các loạt ca bệnh và thử nghiệm nhỏ. Các mẹo tại nhà còn ít dữ liệu hơn nữa. Một khảo sát năm 2021 trên những người dùng một loại ống hút cứng, được thiết kế để phải hút thật mạnh trong khi nuốt, báo cáo tỷ lệ thành công cao, nhưng vì không có nhóm đối chứng nên không thể tách tác dụng của dụng cụ khỏi việc cơn nấc tự hết.",
        keyTakeaways: [
          "Cung phản xạ nấc đi từ dây phế vị và dây thần kinh hoành, qua bộ tạo nhịp ở hành não, rồi theo dây thần kinh hoành ra cơ, kết thúc bằng việc đóng thanh môn.",
          "Các giả thuyết về tiến hóa, về ợ hơi khi bú và về phát triển não đều khớp với một phần bằng chứng, nhưng chưa giả thuyết nào được chứng minh.",
          "Nấc dai dẳng đòi hỏi phải tìm nguyên nhân gốc, còn điều trị bằng thuốc mới dựa trên bằng chứng hạn chế.",
        ],
        didYouKnow:
          "Khí cacbonic tăng cao làm phản xạ nấc yếu đi, có lẽ vì thế mà nín thở hay thở vào túi giấy là những mẹo dân gian sống dai đến vậy.",
        quiz: {
          question: "Theo giả thuyết năm 2003, đặc điểm nào nối nấc cụt với cách nòng nọc thông khí cho mang?",
          choices: [
            "Cả hai chỉ xảy ra khi ngủ",
            "Cả hai phụ thuộc vào việc dạ dày đầy hơi",
            "Cả hai đều có một nhịp hít vào đi kèm với thanh môn đóng lại",
          ],
          correctIndex: 2,
          explanation:
            "Ở nòng nọc, thanh môn đóng lại để nước không vào phổi khi bơm qua mang. Nấc cụt có cùng cặp đặc điểm ấy, dù chuyện chung tổ tiên vẫn chưa được chứng minh.",
        },
        previewQuestion: "Nấc cụt là dấu vết còn sót lại từ tổ tiên thở bằng mang, hay nó vẫn còn việc để làm?",
        openQuestions: [
          "Ở người lớn, nấc cụt còn chức năng gì không, hay chỉ là dấu vết sót lại từ thời phát triển?",
          "Sự giống nhau giữa nấc cụt và cách lưỡng cư thông khí cho mang là do chung tổ tiên thật, hay chỉ là trùng hợp?",
          "Những cách chữa nấc dai dẳng nào thực sự hiệu quả khi được so sánh với nhóm đối chứng?",
        ],
      },
    },
  },
});
