import { defineTopic, svg } from "../define.ts";

export const whyWeGetGoosebumps = defineTopic({
  slug: "why-we-get-goosebumps",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M40 20 L40 40 M31 25 L49 35 M31 35 L49 25" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M286 30 L286 46 M279 34 L293 42 M279 42 L293 34" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M206 14 L206 26 M201 17 L211 23 M201 23 L211 17" stroke="#F4F1EA" stroke-width="2" stroke-linecap="round"/>
     <circle cx="118" cy="30" r="3" fill="#F4F1EA"/>
     <circle cx="20" cy="70" r="2.5" fill="#F4F1EA"/>
     <circle cx="304" cy="76" r="3" fill="#F4F1EA"/>
     <circle cx="200" cy="58" r="2" fill="#F4F1EA"/>
     <path d="M0 122 L46 122 Q72 94 98 122 L134 122 Q160 94 186 122 L222 122 Q248 94 274 122 L320 122 L320 200 L0 200 Z" fill="#F4E1C1"/>
     <path d="M65 104 L65 166 Q72 172 79 166 L79 104 Z" fill="#F4A261"/>
     <path d="M153 104 L153 166 Q160 172 167 166 L167 104 Z" fill="#F4A261"/>
     <path d="M241 104 L241 166 Q248 172 255 166 L255 104 Z" fill="#F4A261"/>
     <circle cx="72" cy="170" r="10" fill="#E07A5F"/>
     <circle cx="160" cy="170" r="10" fill="#E07A5F"/>
     <circle cx="248" cy="170" r="10" fill="#E07A5F"/>
     <path d="M0 108 L46 108 Q72 80 98 108 L134 108 Q160 80 186 108 L222 108 Q248 80 274 108 L320 108 L320 122 L274 122 Q248 94 222 122 L186 122 Q160 94 134 122 L98 122 Q72 94 46 122 L0 122 Z" fill="#F4A261"/>
     <path d="M72 168 L72 52 Q72 44 77 38" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M160 168 L160 48 Q160 40 165 34" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M248 168 L248 54 Q248 46 253 40" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M81 150 Q94 140 102 126" stroke="#E56B6F" stroke-width="8" stroke-linecap="round" fill="none"/>
     <path d="M169 150 Q182 140 190 126" stroke="#E56B6F" stroke-width="8" stroke-linecap="round" fill="none"/>
     <path d="M257 150 Q270 140 278 126" stroke="#E56B6F" stroke-width="8" stroke-linecap="round" fill="none"/>
     <path d="M0 190 C40 180 70 198 112 188 S182 178 204 190 S276 198 320 184 M112 188 Q100 166 94 142 M204 190 Q190 168 182 142 M290 192 Q276 168 270 142" stroke="#F6C453" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M54 102 Q58 96 64 94 M142 102 Q146 96 152 94 M230 102 Q234 96 240 94" stroke="#F4E1C1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <path d="M92 62 Q112 52 128 60 Q140 67 131 74 M182 76 Q200 68 214 74 Q224 80 216 86" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85"/>`,
    "#8FCBEF",
  ),
  relatedSlugs: ["why-do-cats-purr", "how-cuts-heal", "why-we-dream"],
  vocabulary: [
    {
      id: "arrector-pili",
      term: { en: "arrector pili", vi: "cơ dựng lông" },
      explanation: {
        en: "A tiny muscle attached to a hair follicle. When it tightens, it pulls the hair upright.",
        vi: "Cơ rất nhỏ gắn vào nang lông. Khi co lại, nó kéo sợi lông dựng thẳng lên.",
      },
    },
    {
      id: "hair-follicle",
      term: { en: "hair follicle", vi: "nang lông" },
      explanation: {
        en: "The small, tube-shaped pocket in the skin that a hair grows from.",
        vi: "Chiếc túi nhỏ hình ống nằm trong da, nơi sợi lông mọc ra.",
      },
    },
    {
      id: "sympathetic-nervous-system",
      term: { en: "sympathetic nervous system", vi: "hệ thần kinh giao cảm" },
      explanation: {
        en: "The part of the nervous system that readies the body for cold, danger, or action without you having to think about it.",
        vi: "Phần hệ thần kinh giúp cơ thể sẵn sàng chống lạnh, đối phó nguy hiểm hay hành động mà mình không cần nghĩ tới.",
      },
    },
    {
      id: "piloerection",
      term: { en: "piloerection", vi: "phản xạ dựng lông" },
      explanation: {
        en: "The scientific name for hair standing on end, the reflex behind goosebumps.",
        vi: "Tên khoa học của hiện tượng lông dựng đứng, phản xạ tạo nên da gà.",
      },
    },
    {
      id: "frisson",
      term: { en: "frisson", vi: "cơn rùng mình vì xúc động" },
      explanation: {
        en: "A wave of chills, sometimes with goosebumps, set off by music, art, or a moment of awe.",
        vi: "Cơn ớn lạnh lan khắp người, đôi khi kèm nổi da gà, khi nghe nhạc, ngắm một tác phẩm nghệ thuật hay đứng trước điều gì đó choáng ngợp.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Goosebumps help keep you warm.",
      reality:
        "In furry animals, raised fur traps a thick layer of warm air. Human body hair is too short and sparse to do that, so goosebumps add almost no warmth. Shivering and narrowing the blood vessels near the skin do the real work.",
    },
    vi: {
      myth: "Nổi da gà giúp mình ấm hơn.",
      reality:
        "Ở thú nhiều lông, bộ lông dựng lên giữ được một lớp không khí ấm khá dày. Lông trên người quá ngắn và thưa nên không làm được như vậy, vì thế nổi da gà gần như không giúp mình ấm thêm. Việc giữ ấm thật sự là nhờ run người và các mạch máu sát da co lại.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which of these can give people goosebumps?",
      choices: [
        "Only feeling cold",
        "Only being scared",
        "Cold, fear, and even a favorite song",
      ],
      correctIndex: 2,
      explanation:
        "The same nerve signal fires during cold, fright, and strong emotion, so all three can raise goosebumps.",
    },
    vi: {
      question: "Đoán trước: điều nào có thể làm người ta nổi da gà?",
      choices: [
        "Chỉ khi thấy lạnh",
        "Chỉ khi sợ hãi",
        "Lạnh, sợ, và cả một bài hát mình yêu thích",
      ],
      correctIndex: 2,
      explanation:
        "Cùng một tín hiệu thần kinh được phát đi khi lạnh, khi sợ hay khi xúc động mạnh, nên cả ba đều có thể làm mình nổi da gà.",
    },
  },
  coReadPrompts: {
    en: [
      "When did you last get goosebumps? What was happening?",
      "Why might a cat puff up its fur when a strange dog walks past?",
      "Is there a song or story that gives you chills? Which part does it?",
    ],
    vi: [
      "Lần gần nhất con nổi da gà là khi nào? Lúc đó chuyện gì đang xảy ra?",
      "Vì sao một chú mèo lại xù lông khi có con chó lạ đi ngang qua?",
      "Có bài hát hay câu chuyện nào làm con rùng mình không? Đến đoạn nào thì con rùng mình?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do we get goosebumps?",
        dek: "Tiny muscles in your skin pull your hairs up straight, and the skin around each hair puffs into a bump.",
        body: "Have you ever climbed out of a warm bath and seen little bumps pop up all over your arms? Those are goosebumps. They can also appear when you feel scared, or when a song gives you a shiver.\n\nLook closely at your arm. It is covered in tiny hairs. Each hair grows from a little pocket in your skin, and almost every pocket has its own tiny muscle, so small you would need a microscope to see it. When your body feels cold or excited, it sends a quick message along your nerves. The tiny muscles squeeze, the hairs stand up, and the skin around each hair is pulled into a small bump.\n\nFurry animals do this too. A cold cat fluffs its fur to trap warm air, like a puffy jacket. A frightened cat puffs up to look bigger. People have much less hair, so goosebumps cannot keep us very warm. They are a leftover from long, long ago, when our ancestors were much hairier.",
        keyTakeaways: [
          "Goosebumps happen when tiny muscles pull your hairs up straight.",
          "Cold, fear, and strong feelings can all give you goosebumps.",
          "Furry animals fluff up to stay warm or to look bigger.",
        ],
        didYouKnow:
          "A porcupine's sharp quills are really very thick, stiff hairs. When a porcupine feels scared, it raises them all at once, like the spikiest goosebumps in the world.",
        quiz: {
          question: "What pulls a hair up to make a goosebump?",
          choices: [
            "A tiny muscle next to the hair",
            "A bone under your skin",
            "The wind blowing on it",
          ],
          correctIndex: 0,
          explanation:
            "Almost every hair has its own tiny muscle. When it squeezes, the hair stands up and the skin bumps.",
        },
        previewQuestion: "Guess: can music give you goosebumps?",
        tryAtHome: {
          title: "Goosebump detective",
          materials: ["A magnifying glass, if you have one", "Your arm", "A favorite song"],
          steps: [
            "Look closely at the skin on your arm. Find the tiny hairs and notice which way they lie.",
            "Now look at the palm of your hand. Can you find any hairs? With no hairs there, no goosebumps can pop up there either.",
            "Next time you climb out of a warm bath, or hear a song that gives you a shiver, check your arm again. Can you spot hairs standing up on little bumps?",
          ],
        },
      },
      explorer: {
        title: "The tiny muscles that make your hair stand on end",
        dek: "Goosebumps are a reflex: your nervous system tells muscles in your skin to pull each hair upright.",
        body: "Every hair on your body grows out of a hair follicle, a tube-shaped pocket in your skin. Attached to the side of most follicles is a thin strip of muscle called the arrector pili, which means hair raiser in Latin. Normally your hairs lie at a slant. When the arrector pili contracts, it pulls the follicle upright. The hair stands on end, and the skin around it rises into a goosebump.\n\nFor most people this is not something you can switch on by choice. The order comes from the sympathetic nervous system, the part of your nervous system that gets the body ready for action, often called fight or flight. Its nerve endings release a chemical messenger called noradrenaline onto the tiny muscles. Cold air on your skin can set it off. So can a fright, a surprise, or a powerful moment in a film or a song.\n\nFor furry mammals the reflex is useful. Raised fur traps a thicker layer of still air next to the skin, and still air holds in heat. Raised hair also makes an animal look bigger: an angry cat's tail puffs up like a bottle brush, and a porcupine lifts its quills, which are really thick, stiff hairs. Humans have mostly short, fine body hair, so our goosebumps trap very little air. Scientists call a feature like this vestigial, a leftover that mattered more to our ancestors than it does to us.",
        keyTakeaways: [
          "An arrector pili muscle pulls a hair follicle upright to make a goosebump.",
          "The sympathetic nervous system triggers goosebumps during cold, fear, or strong emotion.",
          "Raised fur traps warm air and makes animals look bigger, but human hair is too sparse to do much.",
        ],
        didYouKnow:
          "English speakers named goosebumps after the bumpy skin of a plucked goose. Vietnamese speakers picked a different bird and call it nổi da gà, chicken skin.",
        quiz: {
          question: "Why does fluffed-up fur help a cat on a cold day?",
          choices: [
            "It makes the cat's skin produce more heat",
            "It lets cold air reach the skin faster",
            "It traps a thicker layer of still air that holds in warmth",
          ],
          correctIndex: 2,
          explanation:
            "Still air is poor at carrying heat away, so a thick, fluffy layer works like a puffy jacket.",
        },
        previewQuestion: "What do your goosebumps have in common with a puffed-up cat?",
        tryAtHome: {
          title: "Fluffy fur versus flat fur",
          materials: [
            "Two identical jars or mugs, with lids or saucers to cover them",
            "Cotton wool",
            "Rubber bands or tape",
            "Warm tap water (ask an adult)",
            "A kitchen thermometer, if you have one",
          ],
          steps: [
            "Wrap one jar in a loose, fluffy layer of cotton wool. Wrap the other with the same amount of cotton wool, pressed flat and tight. Hold each layer in place with rubber bands.",
            "Ask an adult to fill both jars with the same amount of warm tap water, then cover them.",
            "Wait 30 minutes and check which water is warmer, with the thermometer or a clean finger. The fluffy jar usually stays warmer, because its thicker layer traps more still air, just like a cat's raised fur.",
          ],
        },
      },
      adult: {
        title: "Goosebumps: a fur reflex we kept after losing the fur",
        dek: "Cold, fear, and moving music all trigger the same tiny muscles, a reflex that mattered far more to our hairy ancestors.",
        body: "Goosebumps, known in medicine as piloerection, are produced by the arrector pili, small bands of smooth muscle that run from the side of each hair follicle up toward the underside of the epidermis. At rest, follicles sit at a slant. When the muscles contract, they tug the follicles upright, the hairs stand, and the skin around each one is pulled into a small mound. Smooth muscle is not under voluntary control, so for most people goosebumps simply happen. A few people report that they can raise them at will, but for nearly everyone the response is automatic.\n\nThe trigger is the sympathetic nervous system, the branch that prepares the body for effort and threat. Its nerve fibers release noradrenaline onto the arrector pili, and the muscles contract. That is why one response shows up in such different situations. A cold draft, a sudden fright, and a surge of anger all raise sympathetic activity, so all of them can raise the hair. Goosebumps often arrive with other sympathetic signs: a faster heartbeat, damp palms, and, in the cold, narrowed blood vessels near the skin.\n\nIn most mammals the reflex earns its keep. Erect fur thickens the layer of still air next to the skin and slows heat loss. It also changes how an animal looks: a threatened cat puffs up its back and tail, a chimpanzee bristles during a display, and a porcupine raises quills that are modified hairs. Charles Darwin wrote about bristling hair and feathers in his 1872 book on the expression of emotions. Humans still have millions of hair follicles, but most grow short, fine hairs. Raising them adds almost no insulation and makes no one look bigger, so in us the reflex is usually called vestigial. Shivering and narrowing the skin's blood vessels do the real work of keeping a cold body warm.\n\nOne human version gets plenty of attention: frisson, the chills that sweep over some people during a soaring passage of music, a stirring speech, or a moment of awe. Brain-imaging studies link musical chills to the brain's reward circuits, and a 2011 study detected dopamine release in the striatum around peak emotional moments in music. Not everyone gets these chills, and surveys disagree on how common they are, though people who score high on the personality trait called openness to experience tend to report them more often. Whether frisson does anything useful, or is simply an old alarm reflex meeting modern emotional triggers, is still debated.",
        keyTakeaways: [
          "Arrector pili muscles, driven by the sympathetic nervous system, pull hairs upright.",
          "In furry mammals the reflex adds insulation and makes the animal look bigger.",
          "In humans it is mostly a leftover, though music and awe can still trigger it as frisson.",
        ],
        didYouKnow:
          "Goosebumps never appear on the palms of the hands or the soles of the feet, because those areas have no hair follicles.",
        quiz: {
          question: "Why are human goosebumps usually called a vestigial reflex?",
          choices: [
            "They only happen in babies",
            "Sparse human body hair traps too little air to keep us warm",
            "They are controlled by conscious choice",
          ],
          correctIndex: 1,
          explanation:
            "The reflex still fires, but fine human hair adds almost no insulation, unlike the thick fur of most mammals.",
        },
        previewQuestion:
          "Why would the same reflex fire when you are cold and when you are moved by music?",
      },
      deep_dive: {
        title: "The goosebump circuit: nerves, muscles, and hair stem cells",
        dek: "A reflex usually written off as vestigial turns out, at least in mice, to be part of a niche that tells hair follicles when to grow.",
        body: "Piloerection is driven by sympathetic nerve fibers that release noradrenaline onto the arrector pili muscle, acting mainly through alpha-1 adrenergic receptors on its smooth muscle cells. The muscle runs from the upper dermis, just beneath the epidermis, to the side of the follicle at a region called the bulge, which houses the follicle's stem cells. Because it sits on the sympathetic outflow, piloerection is coupled both to temperature control and to arousal in general: cold, threat, anger, and intense emotion all raise sympathetic tone. In human studies it is measured by filming a patch of skin and counting the bumps as they rise. Skin conductance is often recorded too, but it tracks sweating and arousal, not the bumps themselves.\n\nThe standard account treats human piloerection as vestigial. In furry mammals, erect fur thickens the insulating layer of still air and, during threat displays, enlarges the animal's outline. Humans lost most of their thick body hair over the course of evolution, though when and why that happened is still argued. We kept millions of follicles producing short, fine hairs, along with the muscles and nerves that serve them. A structure that no longer insulates or intimidates can persist if it costs little, or if it has another job. Recent mouse work suggests the second possibility deserves a look.\n\nIn 2020, Shwartz and colleagues in Ya-Chieh Hsu's lab at Harvard reported in Cell that, in mouse skin, the sympathetic nerve and the arrector pili muscle together form a niche for hair follicle stem cells. Sympathetic nerve endings make close, synapse-like contacts with the stem cells, and the muscle acts as a bridge that connects the nerve to them. Noradrenaline from the nerve pushes the stem cells to activate and start a new round of hair growth. When mice were kept in prolonged cold, sympathetic activity rose and hair regrowth increased. The team also reported that the developing follicle secretes a signal, Sonic hedgehog, that guides the formation of the muscle and, through it, the follicle's own nerve supply. In this picture, one circuit answers a brief chill with goosebumps and a long cold spell with more hair. This is mouse work, though. Mice have dense fur and a hair cycle that runs in coordinated waves, and whether cold affects human hair growth in a similar way is unknown. Earlier in 2020 the same lab also reported, in mice, that intense sympathetic activation during stress can exhaust the melanocyte stem cells that supply hair color, leading to gray hair, so this nerve supply can push stem cells in harmful directions too.\n\nFrisson poses a separate puzzle. In 2001, Anne Blood and Robert Zatorre scanned people listening to music that reliably gave them chills and found that the intensity of the chills tracked activity in brain regions involved in reward and emotion. In 2011, Valorie Salimpoor and colleagues used PET imaging to show dopamine release in the striatum, in one part while listeners anticipated a peak moment and in another during the peak itself. Yet only some people report musical chills, reported chills do not always come with visible goosebumps, and nobody knows whether they serve a purpose or are simply an old alarm reflex meeting new emotional triggers.",
        keyTakeaways: [
          "Sympathetic nerves release noradrenaline onto the arrector pili, which pulls each follicle upright.",
          "In mice, the same nerve and muscle form a niche that activates hair follicle stem cells.",
          "Prolonged cold boosted hair growth in mice, but whether human hair responds the same way is unknown.",
        ],
        didYouKnow:
          "Hair follicle stem cells sit in a region called the bulge, right where the arrector pili muscle attaches to the follicle.",
        quiz: {
          question:
            "In the 2020 mouse study, what role did the arrector pili muscle play beyond raising hair?",
          choices: [
            "It connected the sympathetic nerve to the hair follicle stem cells",
            "It produced the pigment that colors hair",
            "It replaced damaged nerve cells in the skin",
          ],
          correctIndex: 0,
          explanation:
            "The muscle served as a bridge that linked the nerve to the stem cells, so noradrenaline could reach them and switch on hair growth.",
        },
        previewQuestion:
          "Could a reflex that does little to keep humans warm still have a hidden job?",
        openQuestions: [
          "Do human arrector pili muscles and sympathetic nerves regulate hair follicle stem cells the way they do in mice?",
          "Why do only some people get musical chills, and how often do those chills come with visible goosebumps?",
          "Does frisson serve any function, or is it a side effect of an old alarm reflex meeting new emotional triggers?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tại sao chúng ta nổi da gà?",
        dek: "Những cơ tí hon trong da kéo các sợi lông dựng đứng, và vùng da quanh mỗi sợi lông nhô lên thành một nốt nhỏ.",
        body: "Có bao giờ bạn vừa tắm nước ấm bước ra thì thấy hai cánh tay nổi lấm tấm những nốt nhỏ không? Đó chính là nổi da gà. Da gà còn hay nổi lên khi bạn thấy sợ, hoặc khi nghe một bài hát làm mình rùng mình.\n\nBạn thử nhìn thật kỹ cánh tay xem. Trên da có rất nhiều sợi lông tơ nhỏ xíu. Mỗi sợi lông mọc ra từ một cái túi nhỏ trong da, và hầu như túi nào cũng có một cơ tí hon riêng, nhỏ đến mức phải soi kính hiển vi mới thấy. Khi cơ thể thấy lạnh hay hồi hộp, nó gửi một tin nhắn thật nhanh theo các dây thần kinh. Những cơ tí hon co lại, sợi lông dựng đứng lên, và vùng da quanh mỗi sợi lông bị kéo thành một nốt nhỏ.\n\nCác con vật nhiều lông cũng làm y như vậy. Mèo bị lạnh sẽ xù lông để giữ lớp không khí ấm sát người, giống như mặc áo phao. Mèo sợ thì xù lông lên cho trông to hơn. Người mình ít lông hơn nhiều, nên nổi da gà gần như chẳng giúp mình ấm thêm. Đó là một phản xạ còn sót lại từ thời xa xưa, khi tổ tiên loài người còn nhiều lông hơn bây giờ.",
        keyTakeaways: [
          "Nổi da gà là khi những cơ tí hon kéo sợi lông dựng đứng lên.",
          "Lạnh, sợ hay xúc động mạnh đều có thể làm mình nổi da gà.",
          "Thú nhiều lông xù lông lên để giữ ấm hoặc để trông to hơn.",
        ],
        didYouKnow:
          "Lông của con nhím thật ra là những sợi lông rất to và cứng. Khi thấy sợ, nhím dựng hết chúng lên cùng lúc, như một kiểu nổi da gà gai góc nhất thế giới.",
        quiz: {
          question: "Cái gì kéo sợi lông dựng lên khi mình nổi da gà?",
          choices: [
            "Một cơ tí hon nằm cạnh sợi lông",
            "Một cái xương nằm dưới da",
            "Gió thổi vào sợi lông",
          ],
          correctIndex: 0,
          explanation:
            "Hầu như sợi lông nào cũng có một cơ tí hon riêng. Khi cơ co lại, sợi lông dựng lên và da nổi thành nốt.",
        },
        previewQuestion: "Đoán xem: nghe nhạc có làm mình nổi da gà được không?",
        tryAtHome: {
          title: "Thám tử da gà",
          materials: ["Kính lúp, nếu nhà có", "Cánh tay của bạn", "Một bài hát bạn thích"],
          steps: [
            "Nhìn thật kỹ phần da trên cánh tay. Tìm những sợi lông tơ nhỏ xíu và xem chúng nằm nghiêng về phía nào.",
            "Giờ nhìn vào lòng bàn tay. Bạn có thấy sợi lông nào không? Ở đó không có lông, nên cũng chẳng nổi da gà được.",
            "Lần tới, khi vừa tắm nước ấm xong hay nghe một bài hát làm bạn rùng mình, hãy nhìn lại cánh tay. Bạn có thấy những sợi lông dựng đứng trên các nốt nhỏ không?",
          ],
        },
      },
      explorer: {
        title: "Những cơ tí hon khiến lông dựng đứng",
        dek: "Nổi da gà là một phản xạ: hệ thần kinh ra lệnh cho các cơ nhỏ trong da kéo từng sợi lông thẳng lên.",
        body: "Mỗi sợi lông trên người mình mọc ra từ một nang lông, tức một cái túi nhỏ hình ống nằm trong da. Gắn vào thành của hầu hết các nang lông là một dải cơ mảnh gọi là cơ dựng lông. Bình thường, lông nằm nghiêng. Khi cơ dựng lông co lại, nó kéo nang lông dựng thẳng, sợi lông đứng lên, và vùng da quanh đó nhô thành một nốt da gà.\n\nPhần lớn chúng ta không thể tự ra lệnh cho phản xạ này. Mệnh lệnh đến từ hệ thần kinh giao cảm, bộ phận chuẩn bị cho cơ thể hành động, hay được gọi là phản ứng chiến đấu hoặc bỏ chạy. Đầu các dây thần kinh giao cảm tiết ra một chất truyền tin tên là noradrenaline, làm những cơ tí hon ấy co lại. Một làn gió lạnh lướt qua da có thể kích hoạt nó. Một phen giật mình, một bất ngờ, hay một cảnh phim, một đoạn nhạc đầy cảm xúc cũng vậy.\n\nVới thú có lông dày, phản xạ này rất có ích. Lông xù lên giữ được một lớp không khí đứng yên dày hơn sát da, mà không khí đứng yên thì giữ nhiệt rất tốt. Lông dựng còn làm con vật trông to hơn: mèo giận thì đuôi xù to như cây chổi lông, còn nhím dựng bộ lông gai vốn là những sợi lông to và cứng. Người thì chủ yếu chỉ có lông tơ ngắn và mảnh, nên nổi da gà giữ được rất ít không khí. Các nhà khoa học gọi kiểu đặc điểm này là dấu vết thoái hóa, tức thứ từng quan trọng với tổ tiên hơn là với chúng ta ngày nay.",
        keyTakeaways: [
          "Cơ dựng lông kéo nang lông thẳng lên, tạo thành nốt da gà.",
          "Hệ thần kinh giao cảm gây nổi da gà khi lạnh, khi sợ hay khi xúc động mạnh.",
          "Lông xù giữ không khí ấm và làm thú trông to hơn, nhưng lông người quá thưa nên hầu như không làm được vậy.",
        ],
        didYouKnow:
          "Người nói tiếng Anh gọi nổi da gà là goosebumps, nghĩa là những nốt trên da ngỗng nhổ lông. Cũng là da một loài chim, chỉ khác là người Việt mình chọn con gà.",
        quiz: {
          question: "Vì sao bộ lông xù giúp mèo ấm hơn vào ngày lạnh?",
          choices: [
            "Vì nó làm da mèo tự sinh thêm nhiệt",
            "Vì nó để gió lạnh lùa vào da nhanh hơn",
            "Vì nó giữ một lớp không khí đứng yên dày hơn để giữ ấm",
          ],
          correctIndex: 2,
          explanation:
            "Không khí đứng yên dẫn nhiệt rất kém, nên một lớp lông xù dày hoạt động giống như chiếc áo phao.",
        },
        previewQuestion: "Nổi da gà và một chú mèo xù lông có điểm gì giống nhau?",
        tryAtHome: {
          title: "Lông xù hay lông xẹp giữ ấm tốt hơn?",
          materials: [
            "Hai lọ hoặc hai cốc giống nhau, có nắp hoặc đĩa để đậy",
            "Bông gòn",
            "Dây thun hoặc băng dính",
            "Nước ấm từ vòi (nhờ người lớn giúp)",
            "Nhiệt kế nhà bếp, nếu có",
          ],
          steps: [
            "Quấn quanh một lọ một lớp bông gòn xốp, để bông phồng tự nhiên. Quấn lọ kia bằng lượng bông y như vậy nhưng ép thật dẹt và chặt. Cố định từng lớp bằng dây thun.",
            "Nhờ người lớn rót cùng một lượng nước ấm vào hai lọ rồi đậy lại.",
            "Chờ 30 phút rồi kiểm tra xem lọ nào ấm hơn, bằng nhiệt kế hoặc ngón tay sạch. Lọ quấn bông xốp thường ấm hơn, vì lớp bông dày giữ được nhiều không khí đứng yên, y như bộ lông xù của mèo.",
          ],
        },
      },
      adult: {
        title: "Nổi da gà: phản xạ của bộ lông mà ta đã không còn",
        dek: "Cái lạnh, nỗi sợ hay một bản nhạc hay đều kích hoạt cùng những cơ tí hon, một phản xạ từng hữu ích hơn nhiều với tổ tiên nhiều lông của chúng ta.",
        body: "Nổi da gà, trong y học gọi là phản xạ dựng lông, do cơ dựng lông tạo ra. Đó là những bó cơ trơn nhỏ nối từ thành mỗi nang lông lên phía mặt dưới lớp biểu bì. Bình thường nang lông nằm xiên. Khi các cơ này co lại, chúng kéo nang lông dựng thẳng, sợi lông đứng lên, và vùng da quanh mỗi nang bị kéo thành một nốt nhô nhỏ. Cơ trơn không chịu sự điều khiển của ý muốn, nên với phần lớn mọi người, da gà cứ thế tự nổi. Có vài người cho biết họ tự làm mình nổi da gà được, nhưng với gần như tất cả chúng ta, đây là phản ứng tự động.\n\nTác nhân là hệ thần kinh giao cảm, nhánh thần kinh chuẩn bị cho cơ thể gắng sức và đối phó nguy hiểm. Các sợi thần kinh giao cảm tiết noradrenaline lên cơ dựng lông và làm cơ co lại. Điều này giải thích vì sao cùng một phản ứng lại xuất hiện trong những tình huống rất khác nhau. Một luồng gió lùa, một phen hoảng hồn hay một cơn giận đều làm hệ giao cảm hoạt động mạnh hơn, nên đều có thể làm lông dựng. Nổi da gà cũng hay đi kèm các dấu hiệu giao cảm khác như tim đập nhanh, lòng bàn tay rịn mồ hôi, và khi trời lạnh thì các mạch máu sát da co lại.\n\nỞ phần lớn thú có vú, phản xạ này thật sự có ích. Lông dựng làm dày lớp không khí đứng yên sát da, giúp giảm mất nhiệt. Nó còn thay đổi dáng vẻ con vật: mèo bị đe dọa thì xù lông lưng và đuôi, tinh tinh dựng lông khi phô trương sức mạnh, còn nhím dựng những chiếc lông gai vốn là lông biến đổi. Năm 1872, Charles Darwin đã viết về chuyện lông thú và lông chim dựng đứng trong cuốn sách của ông về sự biểu lộ cảm xúc. Người vẫn còn hàng triệu nang lông, nhưng phần lớn chỉ mọc lông tơ ngắn và mảnh. Dựng chúng lên gần như không giữ thêm chút hơi ấm nào, cũng chẳng khiến ai trông to lớn hơn, nên ở người, phản xạ này thường được xem là dấu vết thoái hóa. Việc giữ ấm khi lạnh thực chất do run người và co mạch máu dưới da đảm nhận.\n\nCó một phiên bản ở người được chú ý nhiều: cảm giác rùng mình vì xúc động, trong tiếng Anh gọi là frisson. Đó là những đợt ớn lạnh lan khắp người khi nghe một đoạn nhạc lên cao trào, một bài phát biểu lay động hay đứng trước một cảnh tượng choáng ngợp. Các nghiên cứu chụp ảnh não đã liên hệ cảm giác rùng mình khi nghe nhạc với hệ thống tưởng thưởng của não, và một nghiên cứu năm 2011 ghi nhận dopamine được giải phóng ở thể vân quanh những khoảnh khắc âm nhạc chạm đỉnh cảm xúc. Không phải ai cũng có cảm giác này, và các khảo sát chưa thống nhất nó phổ biến đến đâu, dù những người có điểm cao ở nét tính cách cởi mở với trải nghiệm thường kể là hay gặp hơn. Frisson có ích lợi gì không, hay chỉ là một phản xạ báo động cũ gặp những rung động cảm xúc mới, đến nay vẫn còn tranh luận.",
        keyTakeaways: [
          "Cơ dựng lông, dưới sự điều khiển của hệ thần kinh giao cảm, kéo các sợi lông dựng đứng.",
          "Ở thú có lông dày, phản xạ này giúp giữ ấm và khiến con vật trông to lớn hơn.",
          "Ở người, đây chủ yếu là dấu vết còn sót lại, dù âm nhạc và cảm xúc mạnh vẫn có thể gây ra nó dưới dạng frisson.",
        ],
        didYouKnow:
          "Lòng bàn tay và lòng bàn chân không bao giờ nổi da gà, vì ở đó không có nang lông.",
        quiz: {
          question: "Vì sao nổi da gà ở người thường được xem là một phản xạ thoái hóa?",
          choices: [
            "Vì nó chỉ xảy ra ở trẻ sơ sinh",
            "Vì lông người quá thưa nên giữ được rất ít không khí để giữ ấm",
            "Vì mình có thể tự quyết định lúc nào nổi da gà",
          ],
          correctIndex: 1,
          explanation:
            "Phản xạ vẫn hoạt động, nhưng lông tơ của người gần như không giữ thêm hơi ấm, khác hẳn bộ lông dày của phần lớn thú có vú.",
        },
        previewQuestion:
          "Vì sao cùng một phản xạ lại xuất hiện cả khi mình lạnh lẫn khi mình xúc động vì âm nhạc?",
      },
      deep_dive: {
        title: "Mạch da gà: dây thần kinh, cơ dựng lông và tế bào gốc nang lông",
        dek: "Một phản xạ thường bị xem là thoái hóa hóa ra, ít nhất ở chuột, còn là một phần của vi môi trường quyết định khi nào nang lông mọc lông mới.",
        body: "Phản xạ dựng lông do các sợi thần kinh giao cảm điều khiển. Chúng tiết noradrenaline lên cơ dựng lông, tác động chủ yếu qua thụ thể adrenergic alpha-1 trên các tế bào cơ trơn. Cơ dựng lông nối từ phần trên của lớp trung bì, ngay dưới biểu bì, tới thành nang lông ở một vùng gọi là vùng phình, nơi cư trú của tế bào gốc nang lông. Vì nằm trên đường ra của hệ giao cảm, phản xạ dựng lông gắn với cả việc điều hòa thân nhiệt lẫn trạng thái kích thích nói chung: lạnh, bị đe dọa, giận dữ hay xúc động mạnh đều làm hệ giao cảm hoạt động mạnh hơn. Trong các nghiên cứu trên người, phản xạ này được đo bằng cách quay phim một vùng da rồi đếm những nốt nổi lên. Người ta cũng hay đo độ dẫn điện của da, nhưng chỉ số ấy cho biết mức đổ mồ hôi và hưng phấn chứ không đo chính những nốt da gà.\n\nCách giải thích quen thuộc coi nổi da gà ở người là dấu vết thoái hóa. Ở thú có lông dày, lông dựng làm dày lớp không khí cách nhiệt và, khi phô trương đe dọa, khiến dáng con vật to ra. Qua quá trình tiến hóa, loài người mất gần hết lớp lông dày trên cơ thể, dù chuyện đó xảy ra khi nào và vì sao vẫn còn tranh cãi. Chúng ta vẫn giữ hàng triệu nang lông mọc lông tơ ngắn và mảnh, cùng với cơ và dây thần kinh đi kèm. Một cấu trúc không còn giúp giữ ấm hay dọa đối thủ vẫn có thể tồn tại nếu nó chẳng tốn kém gì, hoặc nếu nó còn một việc khác để làm. Các nghiên cứu gần đây trên chuột cho thấy khả năng thứ hai đáng được xem xét.\n\nNăm 2020, Shwartz và cộng sự trong phòng thí nghiệm của Ya-Chieh Hsu tại Đại học Harvard công bố trên tạp chí Cell rằng, trong da chuột, dây thần kinh giao cảm và cơ dựng lông cùng nhau tạo thành vi môi trường cho tế bào gốc nang lông. Đầu tận cùng của dây thần kinh giao cảm tiếp xúc sát với tế bào gốc theo kiểu gần giống synapse, còn cơ dựng lông đóng vai trò cây cầu nối dây thần kinh với các tế bào ấy. Noradrenaline từ dây thần kinh thúc tế bào gốc thức dậy và khởi động một đợt mọc lông mới. Khi chuột phải ở trong lạnh kéo dài, hoạt động giao cảm tăng lên và lông mọc lại nhiều hơn. Nhóm nghiên cứu còn cho biết chính nang lông đang phát triển tiết ra một tín hiệu tên là Sonic hedgehog, định hướng sự hình thành cơ dựng lông và qua đó định hướng cả nguồn thần kinh của chính nó. Theo bức tranh này, cùng một mạch đáp lại cơn lạnh thoáng qua bằng nổi da gà, và đáp lại đợt rét kéo dài bằng lông mọc nhiều hơn. Dù vậy, đây mới là nghiên cứu trên chuột. Chuột có bộ lông dày và chu kỳ mọc lông diễn ra theo từng đợt đồng loạt, còn cái lạnh có tác động tương tự lên tóc và lông người hay không thì chưa ai biết. Trước đó vài tháng, cũng phòng thí nghiệm này báo cáo rằng ở chuột, khi hệ giao cảm bị kích hoạt dữ dội vì căng thẳng, các tế bào gốc hắc tố cung cấp màu cho lông có thể bị cạn kiệt, khiến lông bạc trắng. Như vậy, nguồn thần kinh này cũng có thể đẩy tế bào gốc theo hướng có hại.\n\nFrisson lại là một câu đố riêng. Năm 2001, Anne Blood và Robert Zatorre chụp não những người đang nghe đoạn nhạc lần nào cũng khiến họ rùng mình, và thấy cường độ của cơn rùng mình đi đôi với hoạt động ở những vùng não liên quan đến tưởng thưởng và cảm xúc. Năm 2011, Valorie Salimpoor và cộng sự dùng kỹ thuật chụp PET để cho thấy dopamine được giải phóng ở thể vân, ở một phần khi người nghe đang chờ khoảnh khắc cao trào, và ở một phần khác ngay lúc cao trào ập đến. Thế nhưng chỉ một số người cảm nhận được những cơn rùng mình như vậy, không phải lần rùng mình nào cũng kèm theo da gà nhìn thấy được, và chưa ai biết chúng có tác dụng gì, hay chỉ là một phản xạ báo động cũ gặp những tác nhân cảm xúc mới.",
        keyTakeaways: [
          "Dây thần kinh giao cảm tiết noradrenaline lên cơ dựng lông, kéo từng nang lông dựng thẳng.",
          "Ở chuột, chính dây thần kinh và cơ ấy tạo thành vi môi trường đánh thức tế bào gốc nang lông.",
          "Lạnh kéo dài làm lông chuột mọc nhiều hơn, nhưng lông tóc người có phản ứng tương tự hay không thì chưa rõ.",
        ],
        didYouKnow:
          "Tế bào gốc nang lông nằm ở vùng phình, đúng ngay chỗ cơ dựng lông bám vào nang lông.",
        quiz: {
          question:
            "Trong nghiên cứu năm 2020 trên chuột, ngoài việc dựng lông, cơ dựng lông còn đóng vai trò gì?",
          choices: [
            "Nối dây thần kinh giao cảm với tế bào gốc nang lông",
            "Tạo ra sắc tố làm nên màu lông",
            "Thay thế các tế bào thần kinh bị tổn thương trong da",
          ],
          correctIndex: 0,
          explanation:
            "Cơ dựng lông là cây cầu nối dây thần kinh với tế bào gốc, để noradrenaline đến được chúng và khởi động việc mọc lông.",
        },
        previewQuestion:
          "Một phản xạ hầu như chẳng giúp người giữ ấm liệu có còn một nhiệm vụ bí mật nào không?",
        openQuestions: [
          "Ở người, cơ dựng lông và dây thần kinh giao cảm có điều khiển tế bào gốc nang lông giống như ở chuột không?",
          "Vì sao chỉ một số người bị rùng mình khi nghe nhạc, và những lần rùng mình ấy thường kèm da gà nhìn thấy được đến mức nào?",
          "Frisson có chức năng gì không, hay chỉ là tác dụng phụ khi một phản xạ báo động cũ gặp những tác nhân cảm xúc mới?",
        ],
      },
    },
  },
});
