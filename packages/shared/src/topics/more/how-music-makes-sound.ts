import { defineTopic, svg } from "../../define.ts";

export const howMusicMakesSound = defineTopic({
  slug: "how-music-makes-sound",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="278" cy="34" r="16" fill="#F6E7B4"/><circle cx="271" cy="30" r="14" fill="#22264F"/>
     <g fill="#FFF" opacity="0.8"><circle cx="30" cy="22" r="1.5"/><circle cx="84" cy="14" r="1.2"/><circle cx="150" cy="24" r="1.5"/><circle cx="214" cy="12" r="1.2"/><circle cx="304" cy="70" r="1.3"/></g>
     <rect y="168" width="320" height="32" fill="#3A2E5C"/><rect y="168" width="320" height="4" fill="#54447F"/>
     <path d="M30 144 L262 132 L270 156 L36 168 Z" fill="#A8683A"/>
     <path d="M30 144 L262 132 L264 138 L32 150 Z" fill="#CF8E57"/>
     <path d="M60 156 q14 -8 28 -1 q12 6 24 -2 M170 150 q14 -8 28 -1 q12 6 24 -2" fill="none" stroke="#F4D58D" stroke-width="2"/>
     <path d="M52 146 Q50 96 40 74 Q32 54 18 52" fill="none" stroke="#E3B778" stroke-width="4" stroke-linecap="round"/>
     <path d="M46 116 Q34 112 38 100 Q42 94 40 88 Q50 84 56 92 Q56 98 60 104 Q62 116 46 116 Z" fill="#D98841" stroke="#8C4F20" stroke-width="1.6"/>
     <path d="M51 108 L248 134" stroke="#FFF4D2" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.6"/>
     <path d="M51 108 Q104 90 149.5 121 Q194 152 248 134" fill="none" stroke="#FFF4D2" stroke-width="2.4"/>
     <path d="M51 108 Q104 138 149.5 121 Q194 106 248 134" fill="none" stroke="#FFF4D2" stroke-width="1.6" opacity="0.55"/>
     <circle cx="149.5" cy="121" r="4.5" fill="#FF6B6B" stroke="#FFF" stroke-width="1.4"/>
     <circle cx="248" cy="134" r="4" fill="#5A3317"/>
     <g fill="none" stroke-linecap="round" stroke-width="3"><path d="M150 96 q14 -12 28 0" stroke="#7BDFF2"/><path d="M142 82 q22 -20 44 0" stroke="#7BDFF2" opacity="0.8"/><path d="M134 68 q30 -28 60 0" stroke="#7BDFF2" opacity="0.6"/><path d="M126 54 q38 -36 76 0" stroke="#7BDFF2" opacity="0.4"/></g>
     <g fill="#F7B2D9"><ellipse cx="96" cy="58" rx="6" ry="4.5" transform="rotate(-20 96 58)"/><path d="M100.5 56 V32 L112 28 V36 L103 39 V56 Z"/></g>
     <g fill="#B8F2C8"><ellipse cx="228" cy="82" rx="6" ry="4.5" transform="rotate(-20 228 82)"/><ellipse cx="248" cy="78" rx="6" ry="4.5" transform="rotate(-20 248 78)"/><path d="M232 80 V56 L254.5 51 V76 H252 V60 L234.5 64 V80 Z"/></g>
     <path d="M292 96 q18 -4 18 18 q0 12 -9 17 q-5 4 -6 11 q-4 9 -13 5 M293 106 q8 -1 8 9 q-1 7 -8 9" fill="none" stroke="#FFD6BA" stroke-width="4" stroke-linecap="round"/>`,
    "#22264F",
  ),
  relatedSlugs: ["singing-sand-dunes", "how-whales-talk", "why-do-cats-purr"],
  vocabulary: [
    {
      id: "vibration",
      term: { en: "vibration", vi: "dao động" },
      explanation: { en: "A quick back-and-forth shaking. Every sound starts with one.", vi: "Sự rung qua rung lại rất nhanh. Âm thanh nào cũng bắt đầu từ dao động." },
    },
    {
      id: "frequency",
      term: { en: "frequency", vi: "tần số" },
      explanation: { en: "The number of vibrations each second, measured in hertz (Hz).", vi: "Số dao động trong một giây, đo bằng héc (Hz)." },
    },
    {
      id: "pitch",
      term: { en: "pitch", vi: "độ cao của âm" },
      explanation: { en: "How high or low a note sounds. Higher frequency means higher pitch.", vi: "Âm nghe cao (bổng) hay thấp (trầm). Tần số càng lớn, âm càng cao." },
    },
    {
      id: "harmonic",
      term: { en: "harmonic", vi: "họa âm" },
      explanation: { en: "One of the higher tones inside a note, at two, three, four or more times its main frequency.", vi: "Âm cao hơn nằm trong một nốt nhạc, có tần số gấp hai, ba, bốn lần hoặc hơn so với tần số chính." },
    },
    {
      id: "timbre",
      term: { en: "timbre", vi: "âm sắc" },
      explanation: { en: "The special color of a sound. It lets you tell a flute from a violin on the same note.", vi: "Sắc thái riêng của âm thanh, giúp ta phân biệt sáo với vĩ cầm dù chơi cùng một nốt." },
    },
  ],
  mythReality: {
    en: {
      myth: "If you pluck a string harder, the note gets higher.",
      reality: "Plucking harder makes the string swing wider, so the note is louder. To make it higher, shorten the string, tighten it, or use a lighter one.",
    },
    vi: {
      myth: "Gảy dây đàn càng mạnh thì nốt càng cao.",
      reality: "Gảy mạnh làm dây rung rộng hơn nên tiếng to hơn. Muốn nốt cao hơn, phải làm dây ngắn lại, căng hơn hoặc dùng dây nhẹ hơn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: you gently blow across the tops of two bottles, one nearly full of water and one nearly empty. Which note is higher?",
      choices: ["The nearly full bottle", "The nearly empty bottle", "Both are the same"],
      correctIndex: 0,
      explanation: "The nearly full bottle holds only a little air. A small body of air shakes faster, so its note is higher.",
    },
    vi: {
      question: "Đoán trước nhé: thổi nhẹ ngang miệng hai chai, một chai gần đầy nước và một chai gần cạn. Chai nào kêu cao hơn?",
      choices: ["Chai gần đầy nước", "Chai gần cạn", "Hai chai như nhau"],
      correctIndex: 0,
      explanation: "Chai gần đầy chỉ còn ít không khí. Khối không khí nhỏ rung nhanh hơn nên tiếng kêu cao hơn.",
    },
  },
  coReadPrompts: {
    en: [
      "Put your fingers on your throat and hum. What do you feel?",
      "Which instrument would you like to play, and what part of it shakes?",
      "How can you tell who is calling you, even when you can't see them?",
    ],
    vi: [
      "Đặt ngón tay lên cổ rồi ngân “ưm”. Con cảm thấy gì?",
      "Con thích chơi nhạc cụ nào? Bộ phận nào của nó rung lên?",
      "Vì sao không nhìn thấy mặt mà con vẫn biết ai đang gọi mình?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Where does music come from?",
        dek: "Something shakes, the air shakes, and your ear catches it.",
        body: "Twang! Pluck a rubber band and look closely. It turns blurry, because it is shaking very fast.\n\nThe shaking band pushes the air next to it. That air pushes the air beside it, and the push travels all the way to your ear. You hear a sound!\n\nA drum shakes its skin. A flute shakes the air inside it. Your voice comes from two little folds shaking in your throat.\n\nFast shaking makes a high note. Slow shaking makes a low one.",
        keyTakeaways: [
          "Every sound starts with something shaking.",
          "Fast shaking makes high notes, and slow shaking makes low notes.",
          "Air carries the shaking to your ear.",
        ],
        didYouKnow: "Vietnam's đàn bầu makes all its notes with just one string.",
        quiz: {
          question: "What makes a high note?",
          choices: ["Slow shaking", "Fast shaking", "No shaking"],
          correctIndex: 1,
          explanation: "The more shakes each second, the higher the note.",
        },
        previewQuestion: "What do a drum, a flute and your voice have in common?",
        tryAtHome: {
          title: "Dancing rice",
          materials: ["A bowl", "Cling film", "A pinch of dry rice", "Your voice"],
          steps: [
            "Ask a grown-up to stretch the cling film tightly over the bowl.",
            "Sprinkle a few grains of rice on top.",
            "Put your mouth near the bowl and hum loudly, without blowing. Watch the rice dance!",
          ],
        },
      },
      explorer: {
        title: "High, low, loud, and one more thing",
        dek: "Three features describe a note: its pitch, its loudness and its timbre.",
        body: "An instrument needs something that vibrates steadily: a string, a drum skin, or a column of air in a pipe. The number of vibrations each second is the frequency, measured in hertz. Frequency sets the pitch. Many orchestras tune to an A at 440 hertz.\n\nA player can raise a string's pitch in three ways: shorten it, tighten it, or swap it for a lighter one. Halve the length and the frequency doubles. Musicians call that jump an octave, and the two notes sound so alike that they share a name.\n\nLoudness is separate. It depends on how wide the vibration is.\n\nSo why doesn't a flute sound like a violin? A string vibrates as a whole, and also in halves, thirds and quarters, all at once. Each part adds a higher tone called a harmonic. Every instrument has its own mix of harmonics, and your brain hears that mix as timbre.",
        keyTakeaways: [
          "Frequency sets pitch, and the size of the vibration sets loudness.",
          "Half the string length gives double the frequency, one octave up.",
          "The mix of harmonics gives each instrument its own timbre.",
        ],
        didYouKnow: "People can hear from about 20 to 20,000 hertz. The very high end fades as we get older, so children often hear sounds their parents miss.",
        quiz: {
          question: "A flute and a violin play the same note equally loudly. Why do they sound different?",
          choices: ["One note is really higher", "Violins don't use air", "Their mixes of harmonics differ"],
          correctIndex: 2,
          explanation: "The main frequency is the same, but the amounts of higher tones differ. That is timbre.",
        },
        previewQuestion: "How can you tell a flute from a violin with your eyes closed?",
        tryAtHome: {
          title: "Water glass scale",
          materials: ["Four matching glasses", "Water", "A pencil", "A grown-up"],
          steps: [
            "Leave one glass empty. Fill the others a quarter, a half and three quarters full.",
            "Tap each one gently near the rim with the pencil.",
            "Line them up from lowest to highest. More water makes the glass slower to shake, so the tap sounds lower.",
            "Add or pour out a little water to tune them. Can you play a tune?",
          ],
        },
      },
      adult: {
        title: "Notes, strings and the recipe of a sound",
        dek: "Why a string gives a clear note at all, and how one string can hold a whole orchestra of tones.",
        body: "Hit a table and you get a thud. Pluck a stretched string and you get a note. The difference is regularity. A string fixed at both ends can only keep vibrating in patterns that leave the ends still: one loop, two loops, three loops and so on. These patterns are called standing waves, and their frequencies are simple multiples of the lowest one. Our ears blend them into a single note with a clear pitch.\n\nThree things set the lowest frequency: length, tension and weight. That is why bass strings are long and thick, and why turning a tuning peg changes the note.\n\nThe mix of higher patterns, or harmonics, gives an instrument its timbre. The same string sounds bright when bowed near the bridge and mellow when bowed farther away. The body matters as well, because it strengthens some frequencies more than others.\n\nThe Vietnamese đàn bầu plays with this physics. The musician plucks its single string while touching it lightly at a point such as a half or a third of its length. That silences the main tone and lets a clear harmonic ring out. Bending the flexible rod changes the string's tension, which makes the note glide like a voice.",
        keyTakeaways: [
          "A string held at both ends vibrates only in certain patterns, so it gives a clear pitch.",
          "Length, tension and weight set the note.",
          "Harmonics and the instrument's body shape its timbre.",
        ],
        didYouKnow: "A đàn bầu is usually tuned to a C of about 131 hertz, one octave below middle C.",
        quiz: {
          question: "What does a đàn bầu player do by touching the string lightly at its middle while plucking?",
          choices: ["Makes a higher note ring out", "Makes the string a little heavier", "Stops all the sound at once"],
          correctIndex: 0,
          explanation: "The touch keeps the middle still, so the string vibrates in two halves at twice the frequency. That harmonic sounds an octave higher.",
        },
        previewQuestion: "Why does a string make a note when a table only makes a thud?",
      },
      deep_dive: {
        title: "Standing waves, spectra and the perception of timbre",
        dek: "The physics of an ideal string, why real strings stray from it, and how the ear sorts the result.",
        body: "On an ideal stretched string, waves travel at v = √(T/μ), where T is tension and μ is mass per unit length. They reflect and invert at the fixed ends. Only waves that fit a whole number of half-wavelengths into the length L last, so f = nv/2L for n = 1, 2, 3 and so on. The first mode is the fundamental, and the whole set is the harmonic series. To raise pitch by an octave through tension alone, you would need four times the tension. Halving the length does the same job.\n\nPlucking excites many modes at once. Pluck or bow near the end and the higher modes are stronger, so the tone is brighter. A mode is not excited if you pluck at one of its still points, or nodes. A player who touches a node lightly does the reverse: modes that need to move there are damped, and those with a node there survive. The đàn bầu is built around this technique.\n\nReal strings bend stiffly at their ends, so they behave as if slightly shorter than they are, and high modes run a little sharp. Winding a thin core with wire adds mass without adding much stiffness, which is why many low strings are wound.\n\nThe string alone moves little air. The bridge passes its vibration to a body with resonances of its own. A violin has air and wood resonances that strengthen parts of the spectrum.\n\nA spectrum shows how strong each frequency is, but timbre is more than one fixed recipe. The attack, the decay and small changes over time matter too. High components of a plucked note fade first, so it mellows as it rings.\n\nIn the inner ear, different places along the basilar membrane respond to different frequencies: high ones near the wide end of the cochlea, lower ones nearer its center. Hair cells turn that motion into nerve signals, and the brain binds a family of harmonics into a single note.",
        keyTakeaways: [
          "Ideal string modes follow f = (n/2L)√(T/μ).",
          "Where you pluck or touch a string selects which modes sound.",
          "Timbre depends on the spectrum and on how it changes over time.",
        ],
        didYouKnow: "In equal temperament, each semitone multiplies the frequency by about 1.059. Twelve of those steps multiply it by exactly two.",
        quiz: {
          question: "How must you change a string's tension to raise its pitch by one octave at the same length?",
          choices: ["Double it", "Multiply it by four", "Multiply it by eight"],
          correctIndex: 1,
          explanation: "Frequency grows with the square root of tension, so doubling the frequency takes four times the tension.",
        },
        previewQuestion: "Why does a guitar note become mellower as it fades?",
        openQuestions: [
          "Which measurable features make listeners prefer one violin to another?",
          "How does the brain separate several instruments that play at once?",
          "How much of our sense of harmony is learned, and how much comes from the ear itself?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tiếng nhạc từ đâu ra?",
        dek: "Có thứ gì đó rung lên, không khí rung theo, và tai bạn bắt được.",
        body: "Tưng! Bạn gảy sợi dây chun (dây thun) rồi nhìn thật kỹ. Sợi dây nhòe đi vì nó đang rung rất nhanh.\n\nSợi dây rung đẩy không khí ở cạnh nó. Chỗ không khí ấy lại đẩy chỗ không khí bên cạnh, cứ thế truyền mãi đến tai bạn. Thế là bạn nghe thấy tiếng!\n\nTrống thì rung mặt da. Sáo thì rung không khí ở trong ống. Giọng nói của bạn phát ra từ hai nếp nhỏ rung lên trong cổ họng.\n\nRung nhanh thì nốt cao, trong trẻo. Rung chậm thì nốt trầm, ồm ồm.",
        keyTakeaways: [
          "Âm thanh nào cũng bắt đầu từ một vật đang rung.",
          "Rung nhanh cho nốt cao, rung chậm cho nốt trầm.",
          "Không khí mang rung động đến tai bạn.",
        ],
        didYouKnow: "Đàn bầu của Việt Nam chỉ có một sợi dây mà chơi được mọi nốt nhạc của bài hát.",
        quiz: {
          question: "Điều gì tạo ra nốt cao?",
          choices: ["Rung chậm", "Rung nhanh", "Không rung"],
          correctIndex: 1,
          explanation: "Mỗi giây rung càng nhiều lần thì nốt càng cao.",
        },
        previewQuestion: "Cái trống, cây sáo và giọng nói của bạn có gì giống nhau?",
        tryAtHome: {
          title: "Hạt gạo nhảy múa",
          materials: ["Một cái bát", "Màng bọc thực phẩm", "Một nhúm gạo khô", "Giọng của bạn"],
          steps: [
            "Nhờ người lớn căng thật phẳng màng bọc trên miệng bát.",
            "Rắc vài hạt gạo lên trên.",
            "Ghé miệng lại gần rồi ngân “ưm” thật to, nhớ đừng thổi. Xem gạo nhảy múa kìa!",
          ],
        },
      },
      explorer: {
        title: "Cao, thấp, to, nhỏ và một điều nữa",
        dek: "Ba đặc điểm làm nên một nốt nhạc: độ cao, độ to và âm sắc.",
        body: "Nhạc cụ nào cũng cần một thứ rung đều đặn: dây đàn, mặt trống hay cột không khí trong ống sáo. Số lần rung trong một giây gọi là tần số, đo bằng héc. Tần số quyết định độ cao của âm. Nhiều dàn nhạc lên dây theo nốt La có tần số 440 héc.\n\nCó ba cách làm dây đàn phát ra nốt cao hơn: làm dây ngắn lại, căng dây hơn, hoặc thay bằng dây nhẹ hơn. Chiều dài giảm một nửa thì tần số tăng gấp đôi. Nhạc sĩ gọi bước nhảy ấy là một quãng tám, và hai nốt nghe giống nhau đến mức mang cùng một tên.\n\nĐộ to lại là chuyện khác. Nó phụ thuộc vào dây rung rộng hay hẹp.\n\nThế vì sao tiếng sáo không giống tiếng vĩ cầm? Sợi dây rung cả sợi, đồng thời rung theo từng nửa, từng phần ba, từng phần tư. Mỗi kiểu rung góp thêm một âm cao hơn, gọi là họa âm. Mỗi nhạc cụ pha trộn họa âm theo cách riêng, và não bạn nghe ra sự pha trộn ấy, gọi là âm sắc.",
        keyTakeaways: [
          "Tần số quyết định độ cao, độ rộng của dao động quyết định độ to.",
          "Dây ngắn còn một nửa thì tần số gấp đôi, cao hơn một quãng tám.",
          "Cách pha trộn họa âm tạo nên âm sắc của từng nhạc cụ.",
        ],
        didYouKnow: "Người ta nghe được âm từ khoảng 20 đến 20.000 héc. Càng lớn tuổi, ta càng khó nghe những âm rất cao, nên trẻ em thường nghe được những tiếng mà bố mẹ không nghe thấy.",
        quiz: {
          question: "Sáo và vĩ cầm chơi cùng một nốt, to như nhau. Vì sao nghe vẫn khác?",
          choices: ["Vì một nốt thật ra cao hơn", "Vì vĩ cầm không cần không khí", "Vì họa âm được pha trộn khác nhau"],
          correctIndex: 2,
          explanation: "Tần số chính giống nhau, nhưng lượng âm cao đi kèm khác nhau. Đó là âm sắc.",
        },
        previewQuestion: "Nhắm mắt lại, làm sao bạn phân biệt được tiếng sáo với tiếng vĩ cầm?",
        tryAtHome: {
          title: "Dàn nhạc cốc nước",
          materials: ["Bốn chiếc cốc thủy tinh giống nhau", "Nước", "Một cây bút chì", "Một người lớn"],
          steps: [
            "Để một cốc không. Đổ nước vào các cốc còn lại: một phần tư, một nửa và ba phần tư cốc.",
            "Dùng bút chì gõ nhẹ gần miệng từng cốc.",
            "Xếp các cốc từ trầm đến cao. Cốc nhiều nước rung chậm hơn nên tiếng gõ trầm hơn.",
            "Thêm hoặc bớt chút nước để chỉnh nốt. Bạn chơi được một giai điệu không?",
          ],
        },
      },
      adult: {
        title: "Nốt nhạc, dây đàn và công thức của âm thanh",
        dek: "Vì sao dây đàn cho ra một nốt rõ ràng, và vì sao một sợi dây chứa được cả một dàn âm thanh.",
        body: "Gõ xuống bàn, ta nghe tiếng “cộp”. Gảy một sợi dây căng, ta nghe một nốt nhạc. Khác nhau là ở sự đều đặn. Dây cố định hai đầu chỉ có thể rung lâu theo những kiểu giữ yên hai đầu dây: một bụng, hai bụng, ba bụng và cứ thế. Những kiểu rung ấy gọi là sóng dừng, và tần số của chúng là bội số của tần số thấp nhất. Tai ta gộp tất cả lại thành một nốt có độ cao rõ ràng.\n\nBa yếu tố quyết định tần số thấp nhất là chiều dài, lực căng và khối lượng của dây. Vì thế dây trầm thường dài và to, còn vặn khóa đàn thì nốt nhạc thay đổi.\n\nCác kiểu rung cao hơn, gọi là họa âm, pha trộn với nhau tạo nên âm sắc. Cùng một sợi dây, kéo vĩ gần ngựa đàn thì tiếng sáng, kéo xa hơn thì tiếng êm. Thân đàn cũng góp phần, vì nó làm một số tần số vang mạnh hơn những tần số khác.\n\nCây đàn bầu Việt Nam vận dụng vật lý này thật khéo. Người chơi vừa gảy sợi dây duy nhất vừa chạm nhẹ vào một điểm, chẳng hạn ở một nửa hay một phần ba chiều dài dây. Cái chạm ấy làm tắt âm chính và để một họa âm trong trẻo ngân lên. Uốn cần đàn làm lực căng thay đổi, nhờ vậy nốt nhạc luyến láy như giọng người.",
        keyTakeaways: [
          "Dây cố định hai đầu chỉ rung theo một số kiểu nhất định nên cho độ cao rõ ràng.",
          "Chiều dài, lực căng và khối lượng dây quyết định nốt nhạc.",
          "Họa âm và thân đàn tạo nên âm sắc của nhạc cụ.",
        ],
        didYouKnow: "Đàn bầu thường được lên dây ở nốt Đô khoảng 131 héc, thấp hơn nốt Đô giữa một quãng tám.",
        quiz: {
          question: "Người chơi đàn bầu vừa gảy vừa chạm nhẹ vào điểm giữa dây để làm gì?",
          choices: ["Để một nốt cao hơn ngân lên", "Để dây đàn nặng thêm một chút", "Để tắt hết âm thanh ngay lập tức"],
          correctIndex: 0,
          explanation: "Cái chạm giữ yên điểm giữa, nên dây rung thành hai nửa với tần số gấp đôi. Họa âm ấy cao hơn một quãng tám.",
        },
        previewQuestion: "Vì sao dây đàn cho ra nốt nhạc, còn mặt bàn chỉ kêu “cộp”?",
      },
      deep_dive: {
        title: "Sóng dừng, phổ âm và cảm nhận về âm sắc",
        dek: "Vật lý của sợi dây lý tưởng, vì sao dây thật lệch đi một chút, và tai ta phân loại âm thanh ra sao.",
        body: "Trên một sợi dây căng lý tưởng, sóng truyền với tốc độ v = √(T/μ), trong đó T là lực căng và μ là khối lượng trên một đơn vị chiều dài. Sóng phản xạ và đảo chiều ở hai đầu cố định. Chỉ những sóng có một số nguyên lần nửa bước sóng vừa khít chiều dài L mới tồn tại lâu, nên f = nv/2L với n = 1, 2, 3 và tiếp tục như vậy. Kiểu rung đầu tiên là âm cơ bản, cả dãy gọi là chuỗi họa âm. Nếu chỉ dùng lực căng để nâng nốt lên một quãng tám, ta phải căng dây gấp bốn lần. Giảm chiều dài còn một nửa cũng cho kết quả tương tự.\n\nMột cú gảy kích thích nhiều kiểu rung cùng lúc. Gảy hoặc kéo vĩ gần đầu dây thì các kiểu rung cao mạnh hơn, tiếng sáng hơn. Nếu gảy đúng vào điểm đứng yên của một kiểu rung, gọi là nút, thì kiểu rung ấy không xuất hiện. Chạm nhẹ vào nút lại cho tác dụng ngược: những kiểu rung cần chuyển động ở đó bị dập tắt, còn những kiểu có nút ở đó vẫn ngân. Đàn bầu được xây dựng quanh chính kỹ thuật này.\n\nDây thật có độ cứng khi uốn ở hai đầu, nên nó rung như thể ngắn hơn một chút và các họa âm cao hơi cao hơn lý thuyết. Quấn thêm dây kim loại quanh lõi mảnh giúp dây nặng hơn mà không cứng thêm nhiều, vì vậy nhiều dây trầm là dây quấn.\n\nBản thân sợi dây chỉ lay động rất ít không khí. Ngựa đàn truyền dao động sang thân đàn, nơi có những cộng hưởng riêng. Đàn vĩ cầm có cộng hưởng của khối không khí và của gỗ, làm mạnh thêm một số phần của phổ âm.\n\nPhổ âm cho biết mỗi tần số mạnh đến đâu, nhưng âm sắc không chỉ là một công thức cố định. Lúc âm bắt đầu, lúc âm tắt dần và những thay đổi nhỏ theo thời gian cũng quan trọng. Trong một nốt gảy, các thành phần cao tắt trước, nên tiếng đàn êm dần khi ngân.\n\nỞ tai trong, mỗi vị trí trên màng đáy đáp ứng với một tần số: âm cao ở gần đầu rộng của ốc tai, âm trầm hơn ở gần tâm. Tế bào lông biến chuyển động ấy thành tín hiệu thần kinh, và não gộp cả họ họa âm lại thành một nốt duy nhất.",
        keyTakeaways: [
          "Các kiểu rung của dây lý tưởng tuân theo f = (n/2L)√(T/μ).",
          "Vị trí gảy hoặc chạm vào dây quyết định kiểu rung nào vang lên.",
          "Âm sắc phụ thuộc vào phổ âm và cách phổ thay đổi theo thời gian.",
        ],
        didYouKnow: "Trong hệ âm bình quân, mỗi nửa cung nhân tần số với khoảng 1,059. Đi đủ mười hai bước, tần số tăng đúng gấp đôi.",
        quiz: {
          question: "Giữ nguyên chiều dài, muốn nốt cao hơn một quãng tám thì phải thay đổi lực căng thế nào?",
          choices: ["Tăng gấp đôi", "Tăng gấp bốn", "Tăng gấp tám"],
          correctIndex: 1,
          explanation: "Tần số tỉ lệ với căn bậc hai của lực căng, nên muốn tần số gấp đôi thì lực căng phải gấp bốn.",
        },
        previewQuestion: "Vì sao tiếng ghi-ta êm dần khi ngân xa?",
        openQuestions: [
          "Những đặc điểm đo được nào khiến người nghe thích cây vĩ cầm này hơn cây kia?",
          "Não tách tiếng của nhiều nhạc cụ chơi cùng lúc bằng cách nào?",
          "Cảm nhận về hòa âm có bao nhiêu phần do học được, bao nhiêu phần do chính đôi tai?",
        ],
      },
    },
  },
});
