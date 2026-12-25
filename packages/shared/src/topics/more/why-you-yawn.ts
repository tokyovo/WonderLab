import { defineTopic, svg } from "../../define.ts";

export const whyYouYawn = defineTopic({
  slug: "why-you-yawn",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="270" cy="36" r="20" fill="#FFE9A8"/><circle cx="261" cy="31" r="17" fill="#27306B"/>
     <g fill="#fff"><circle cx="30" cy="24" r="1.6"/><circle cx="66" cy="44" r="1.2"/><circle cx="112" cy="16" r="1.5"/><circle cx="206" cy="22" r="1.4"/><circle cx="304" cy="78" r="1.4"/><circle cx="232" cy="58" r="1.1"/><circle cx="18" cy="74" r="1.3"/></g>
     <path d="M0 158 Q80 146 160 154 Q240 162 320 150 L320 200 L0 200 Z" fill="#47579F"/>
     <path d="M52 200 Q50 152 98 148 Q146 152 146 200 Z" fill="#F28482"/>
     <path d="M66 176 L78 200 M130 176 L120 200" stroke="#D9605F" stroke-width="2.5"/>
     <ellipse cx="98" cy="106" rx="42" ry="46" fill="#F4C095"/><circle cx="56" cy="108" r="8" fill="#F4C095"/><circle cx="140" cy="108" r="8" fill="#F4C095"/>
     <path d="M54 100 Q48 52 98 52 Q148 52 142 100 Q132 74 98 78 Q64 74 54 100 Z" fill="#2B1B2E"/>
     <path d="M68 98 Q77 90 86 97 M110 97 Q119 90 128 98" fill="none" stroke="#2B1B2E" stroke-width="3.4" stroke-linecap="round"/>
     <path d="M66 88 Q76 81 86 86 M110 86 Q120 81 130 88" fill="none" stroke="#2B1B2E" stroke-width="2.4" stroke-linecap="round"/>
     <ellipse cx="98" cy="128" rx="17" ry="20" fill="#7A1E2E"/><path d="M83 136 Q98 126 113 136 Q110 148 98 148 Q86 148 83 136 Z" fill="#F0707E"/><path d="M87 113 Q98 107 109 113 L107 118 Q98 114 89 118 Z" fill="#fff"/>
     <path d="M64 104 Q61 110 64 113 Q68 111 64 104 Z" fill="#8ECAE6"/><ellipse cx="70" cy="116" rx="6" ry="4" fill="#F28482" opacity="0.55"/><ellipse cx="126" cy="116" rx="6" ry="4" fill="#F28482" opacity="0.55"/>
     <path d="M206 192 Q198 158 226 150 Q258 150 258 192 Z" fill="#F4A261"/><path d="M256 186 Q282 182 276 160 Q274 152 282 150" fill="none" stroke="#F4A261" stroke-width="8" stroke-linecap="round"/>
     <circle cx="226" cy="138" r="24" fill="#F4A261"/><path d="M205 128 L204 106 L220 116 Z M247 128 L248 106 L232 116 Z" fill="#F4A261"/><path d="M208 122 L208 112 L216 117 Z M244 122 L244 112 L236 117 Z" fill="#F7C6A0"/>
     <path d="M211 134 Q216 129 221 134 M231 134 Q236 129 241 134" fill="none" stroke="#4A2C2A" stroke-width="2.6" stroke-linecap="round"/>
     <ellipse cx="226" cy="150" rx="9" ry="10" fill="#7A1E2E"/><path d="M219 154 Q226 149 233 154 Q231 160 226 160 Q221 160 219 154 Z" fill="#F0707E"/><path d="M220 142 L222 147 L224 142 Z M228 142 L230 147 L232 142 Z" fill="#fff"/>
     <path d="M206 146 L192 143 M206 151 L193 153 M246 146 L260 143 M246 151 L259 153" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
     <path d="M128 132 Q156 116 196 134" fill="none" stroke="#FFD166" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/><path d="M187 125 L197 134 L184 138" fill="none" stroke="#FFD166" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
     <circle cx="146" cy="78" r="3" fill="#EAF0FF"/><circle cx="154" cy="68" r="4.5" fill="#EAF0FF"/>
     <path d="M160 58 Q152 44 166 38 Q170 22 188 28 Q202 18 212 30 Q228 30 226 44 Q234 56 220 62 Q206 72 192 64 Q172 72 160 58 Z" fill="#EAF0FF"/>
     <path d="M186 40 Q186 33 193 33 Q200 33 200 40 Q200 45 193 47 L193 51" fill="none" stroke="#5B47B8" stroke-width="4" stroke-linecap="round"/><circle cx="193" cy="58" r="2.6" fill="#5B47B8"/>
     <circle cx="172" cy="48" r="4" fill="#4EA8DE"/><circle cx="178" cy="51" r="4" fill="#4EA8DE"/><path d="M166 56 L184 42" stroke="#D7263D" stroke-width="2.6" stroke-linecap="round"/>
     <path d="M208 42 L220 42 L220 54 L208 54 Z" fill="#BFE8FF" stroke="#4EA8DE" stroke-width="1.6"/><path d="M211 46 L215 45" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    "#27306B",
  ),
  relatedSlugs: ["why-we-sleep", "why-we-dream", "why-we-get-goosebumps"],
  vocabulary: [
    {
      id: "hypothesis",
      term: { en: "hypothesis", vi: "giả thuyết" },
      explanation: { en: "An idea that could explain something and can be tested. It may turn out right or wrong.", vi: "Một ý tưởng có thể giải thích điều gì đó và kiểm tra được. Nó có thể đúng hoặc sai." },
    },
    {
      id: "contagious-yawning",
      term: { en: "contagious yawning", vi: "ngáp lây" },
      explanation: { en: "Yawning because you saw, heard, read or thought about a yawn.", vi: "Ngáp vì thấy, nghe, đọc hoặc nghĩ đến cái ngáp." },
    },
    {
      id: "reflex",
      term: { en: "reflex", vi: "phản xạ" },
      explanation: { en: "Something the body does by itself, without waiting for you to decide.", vi: "Việc cơ thể tự làm, không chờ ta quyết định." },
    },
    {
      id: "arousal",
      term: { en: "alertness (arousal)", vi: "độ tỉnh táo" },
      explanation: { en: "How awake and ready the brain and body are at a given moment.", vi: "Mức độ thức tỉnh và sẵn sàng của não và cơ thể ở một thời điểm." },
    },
  ],
  mythReality: {
    en: { myth: "You yawn because your body needs more oxygen.", reality: "Scientists tested this in 1987. People who breathed pure oxygen, or air with extra carbon dioxide, did not change how much they yawned. Exercise that doubled breathing rate made no difference either." },
    vi: { myth: "Ta ngáp vì cơ thể thiếu oxygen.", reality: "Các nhà khoa học đã kiểm tra ý này vào năm 1987. Người thở oxygen tinh khiết, hoặc không khí có thêm carbon dioxide, vẫn ngáp nhiều như cũ. Tập thể dục đến mức nhịp thở tăng gấp đôi cũng không làm số lần ngáp thay đổi." },
  },
  prediction: {
    en: {
      question: "Guess first: when does a person yawn for the first time?",
      choices: ["On the first day of school", "Before being born", "At about one year old"],
      correctIndex: 1,
      explanation: "Ultrasound videos show babies yawning in the womb, months before birth.",
    },
    vi: {
      question: "Đoán trước nhé: con người ngáp lần đầu tiên khi nào?",
      choices: ["Ngày đầu tiên đi học", "Từ trước khi chào đời", "Lúc khoảng một tuổi"],
      correctIndex: 1,
      explanation: "Video siêu âm cho thấy em bé ngáp trong bụng mẹ, nhiều tháng trước khi chào đời.",
    },
  },
  coReadPrompts: {
    en: ["Did you yawn while reading this? When?", "Have you seen an animal yawn? What was it doing just before?", "How could you test whether warm rooms make people yawn more?"],
    vi: ["Con có ngáp khi đọc bài này không? Lúc nào thế?", "Con đã thấy con vật nào ngáp chưa? Ngay trước đó nó đang làm gì?", "Làm sao để kiểm tra xem ở phòng ấm người ta có ngáp nhiều hơn không?"],
  },
  content: {
    en: {
      kids: {
        title: "Why do you yawn?",
        dek: "Everybody yawns, and nobody is quite sure why.",
        body: "Your mouth opens wide. You breathe in, in, in. Then out it goes. That's a yawn!\n\nMany people say we yawn to get more oxygen, the part of air our bodies need. Scientists tested that idea. They gave people extra oxygen. The people yawned just as much! So that is probably not the reason.\n\nMaybe yawns cool the brain. Maybe they help us wake up. Scientists are still finding out. It is a real mystery, and you do it every day.",
        keyTakeaways: ["A yawn is a big, slow breath with a wide-open mouth.", "Extra oxygen does not stop yawns.", "Scientists still don't know for sure why we yawn."],
        didYouKnow: "Babies yawn before they are born!",
        quiz: {
          question: "What happened when people breathed extra oxygen?",
          choices: ["They stopped yawning", "They fell asleep", "They yawned just as much"],
          correctIndex: 2,
          explanation: "The oxygen made no difference, so yawning is probably about something else.",
        },
        previewQuestion: "Guess: does more oxygen stop a yawn?",
        tryAtHome: {
          title: "Catch a yawn",
          materials: ["Your family", "Paper and a pencil"],
          steps: ["When everyone is sitting together, do one big pretend yawn.", "Count quietly to 90. Who yawns after you?", "Write down the names.", "Try it in the morning and in the evening. Is it the same?"],
        },
      },
      explorer: {
        title: "The case of the unexplained yawn",
        dek: "The most popular explanation failed its test. Two newer ones are still on trial.",
        body: "A yawn lasts about five seconds. Your jaw stretches, you draw in a deep breath, pause for a moment, then breathe out. Mammals, birds, reptiles and even fish do it.\n\nThe usual story is that yawns bring in oxygen. In 1987, scientists put that to the test. They let volunteers breathe pure oxygen, or air with extra carbon dioxide. Yawning didn't change. So the story fails.\n\nOne newer idea says yawns cool the brain. In rats, brain temperature rose just before a yawn and dropped after it. Another idea says yawns make us more alert, and people's hearts do speed up slightly during one. But both ideas still have critics.\n\nYawns are also catching. About half of adults yawn after seeing someone else do it. Not catching them is normal too.",
        keyTakeaways: ["The oxygen idea was tested and did not hold up.", "Brain cooling and waking up are ideas still being tested.", "About half of adults catch yawns from others."],
        didYouKnow: "Reading about yawns can set one off. How are you doing so far?",
        quiz: {
          question: "Why do scientists doubt the oxygen idea?",
          choices: ["Fish live without breathing at all", "Extra oxygen did not stop the yawns", "Yawns are far too short to measure"],
          correctIndex: 1,
          explanation: "If yawns were for oxygen, breathing extra oxygen should have made people yawn less. They yawned just as often.",
        },
        previewQuestion: "How would you test whether yawning is about oxygen?",
        tryAtHome: {
          title: "Keep a yawn diary",
          materials: ["A small notebook", "A pencil"],
          steps: ["For two days, write down the time of every yawn you notice.", "Add what you were doing, and whether you had just seen someone yawn.", "Mark each one: sleepy, bored, just woke up, caught it, or no idea.", "Which mark comes up most? Would your diary convince a scientist? What is missing?"],
        },
      },
      adult: {
        title: "Yawning: a familiar act with no settled explanation",
        dek: "Oxygen was ruled out decades ago. Brain cooling and alertness are the leading candidates, and neither is proven.",
        body: "A yawn is easy to recognize: a wide stretch of the jaw, a long breath in, a brief pause, a shorter breath out. In people it averages about five seconds. It has been recorded in every class of vertebrates, and ultrasound shows it in the womb.\n\nThe folk explanation is oxygen. In 1987, Robert Provine and colleagues gave volunteers pure oxygen or air enriched with carbon dioxide. Breathing sped up, but yawning did not change. Exercise that doubled the breathing rate had no effect either.\n\nThe best-known replacement is the brain-cooling hypothesis. The stretch of the jaw and the deep breath are thought to change blood flow and carry heat away. Rat recordings show brain temperature rising before yawns and falling afterward. In a human experiment, people with cold packs on their foreheads yawned less at yawning videos. Critics note that a cold pack may simply wake people up.\n\nOthers propose that yawning raises alertness. Heart rate does climb briefly around the peak, but that is a small change in the body, not proof of a sharper mind.\n\nContagious yawning may be a separate question. About half of adults respond to someone else's yawn. The response appears in most children only from about age four. Some studies link it with empathy, but people who do not catch yawns should not read anything into it.",
        keyTakeaways: ["Yawning does not depend on oxygen or carbon dioxide levels.", "Brain cooling has some support, with weaknesses in the human tests.", "Contagious yawning may have its own explanation."],
        didYouKnow: "In one group of mammals studied, species with larger brains tended to have longer yawns.",
        quiz: {
          question: "What is a weakness of the cold-pack experiment?",
          choices: ["The cold may simply wake people up", "Nobody in the experiment yawned at all", "It was done only on sleepy lab rats"],
          correctIndex: 0,
          explanation: "If the cold pack itself makes people more awake, fewer yawns may have nothing to do with brain temperature.",
        },
        previewQuestion: "What would count as good evidence that yawns cool the brain?",
      },
      deep_dive: {
        title: "What a good theory of yawning would have to explain",
        dek: "One behavior, several triggers and at least four proposed functions. The hard part is separating cause from side effect.",
        body: "Any account of yawning has to cover several facts at once. The behavior is old: it occurs across all vertebrate classes. It starts early: in one study, fifteen healthy fetuses were scanned between 24 and 36 weeks, and yawns could be told apart from simple mouth openings by their slow build-up. Fetal yawns became less frequent from 28 weeks. A fetus breathes no air, sees no one yawn, and is not bored, which rules out several stories as complete explanations.\n\nThe respiratory hypothesis made a clear prediction and failed it. Neither 100 percent oxygen nor 3 to 5 percent carbon dioxide changed yawning rates in 1987, although both raised breathing rates. The authors concluded that yawning and breathing have separate controls.\n\nThe thermoregulatory hypothesis predicts that yawns follow a rise in brain temperature and are followed by a fall. Rat recordings fit. It also predicts a window: yawning should increase with moderate warmth, yet decrease when the air is too hot to cool anything. Supporters report such a pattern. Reviewers point out that sleepiness often changes along with temperature, and that few studies separate the two.\n\nThe arousal hypothesis fits with when yawns happen, around waking and during dull tasks. Measurements in people show brief increases in heart rate, lung volume and eye-muscle tension. The question is whether those outlast the muscular effort of the yawn itself. A stretch would also raise the heart rate for a moment.\n\nThen there is social communication. Contagion is real, but it is limited to some species and appears later in childhood than spontaneous yawning. In one study, none of twenty one-year-olds and only one of twenty two-year-olds yawned in response to an adult reader, against seven of twenty four-year-olds. That suggests an old behavior that later gained a social trigger, rather than one that evolved for signaling. The proposed link with empathy remains debated.\n\nThese ideas need not exclude each other. A behavior this old may do more than one job, or its original job may differ from the one it does now.",
        keyTakeaways: ["A full theory must cover fetuses, fish and lecture halls.", "Temperature and sleepiness are hard to separate in experiments.", "Contagious yawning appears later in life than spontaneous yawning."],
        didYouKnow: "The study of yawning has its own name: chasmology.",
        quiz: {
          question: "Why are fetal yawns useful evidence?",
          choices: ["They prove that yawns cool the brain", "They show that yawning needs sunlight", "A fetus cannot be bored or copy anyone"],
          correctIndex: 2,
          explanation: "A fetus does not breathe air either. So boredom, breathing, and copying others cannot be the whole story.",
        },
        previewQuestion: "Which explanations of yawning survive the fact that fetuses yawn?",
        openQuestions: ["Does a yawn measurably cool the human brain, and is the change large enough to matter?", "Do yawns improve attention, or do they only accompany the change from sleepy to awake?", "Why do some people catch yawns easily while others almost never do?"],
      },
    },
    vi: {
      kids: {
        title: "Vì sao bạn ngáp?",
        dek: "Ai cũng ngáp, mà chưa ai biết chắc vì sao.",
        body: "Miệng bạn mở thật to. Bạn hít vào, hít vào, hít vào nữa. Rồi thở ra. Đó là một cái ngáp!\n\nNhiều người nói ta ngáp để lấy thêm oxygen, phần không khí mà cơ thể cần. Các nhà khoa học đã kiểm tra điều đó. Họ cho mọi người thở thêm oxygen. Vậy mà mọi người vẫn ngáp nhiều như cũ! Thế nên có lẽ oxygen không phải là lý do.\n\nCó thể ngáp giúp làm mát não. Có thể ngáp giúp ta tỉnh ngủ. Các nhà khoa học vẫn đang tìm hiểu. Đây là một bí ẩn thật sự, và ngày nào bạn cũng làm.",
        keyTakeaways: ["Ngáp là hít một hơi dài với cái miệng mở thật to.", "Thở thêm oxygen không làm hết ngáp.", "Các nhà khoa học vẫn chưa biết chắc vì sao ta ngáp."],
        didYouKnow: "Em bé biết ngáp từ khi còn trong bụng mẹ!",
        quiz: {
          question: "Khi được thở thêm oxygen, mọi người thế nào?",
          choices: ["Hết ngáp ngay lập tức", "Ngủ thiếp đi hết cả", "Vẫn ngáp nhiều như cũ"],
          correctIndex: 2,
          explanation: "Oxygen không tạo ra khác biệt, nên có lẽ ngáp là vì chuyện khác.",
        },
        previewQuestion: "Đoán xem: có thêm oxygen thì có hết ngáp không?",
        tryAtHome: {
          title: "Bắt một cái ngáp",
          materials: ["Cả nhà", "Giấy và bút chì"],
          steps: ["Khi cả nhà ngồi cùng nhau, bạn giả vờ ngáp một cái thật to.", "Đếm thầm đến 90. Ai ngáp theo bạn?", "Ghi tên người đó lại.", "Thử vào buổi sáng rồi buổi tối. Kết quả có giống nhau không?"],
        },
      },
      explorer: {
        title: "Vụ án cái ngáp chưa có lời giải",
        dek: "Lời giải thích nổi tiếng nhất đã trượt bài kiểm tra. Hai lời giải thích mới hơn vẫn đang chờ xét xử.",
        body: "Một cái ngáp kéo dài khoảng năm giây. Hàm căng ra, bạn hít một hơi thật sâu, dừng một chút rồi thở ra. Thú, chim, bò sát và cả cá cũng ngáp.\n\nNgười ta hay kể rằng ngáp là để lấy oxygen. Năm 1987, các nhà khoa học đem chuyện ấy ra kiểm tra. Họ cho người tham gia thở oxygen tinh khiết, hoặc không khí có thêm carbon dioxide. Số lần ngáp chẳng thay đổi. Vậy là câu chuyện ấy không đứng vững.\n\nMột ý tưởng mới hơn cho rằng ngáp giúp làm mát não. Ở chuột, nhiệt độ não tăng lên ngay trước cái ngáp và giảm xuống sau đó. Ý tưởng khác cho rằng ngáp giúp ta tỉnh táo hơn, và đúng là tim người ta có đập nhanh lên một chút trong lúc ngáp. Nhưng cả hai ý tưởng vẫn có người phản đối.\n\nNgáp còn biết lây. Khoảng một nửa người lớn ngáp theo khi thấy người khác ngáp. Không bị lây cũng là chuyện bình thường.",
        keyTakeaways: ["Ý tưởng về oxygen đã được kiểm tra và không đứng vững.", "Làm mát não và giúp tỉnh táo là hai ý tưởng vẫn đang được kiểm tra.", "Khoảng một nửa người lớn bị lây ngáp từ người khác."],
        didYouKnow: "Đọc về cái ngáp cũng có thể làm bạn ngáp. Từ nãy đến giờ bạn thế nào rồi?",
        quiz: {
          question: "Vì sao các nhà khoa học nghi ngờ ý tưởng về oxygen?",
          choices: ["Vì cá sống mà không cần thở", "Vì thở thêm oxygen vẫn ngáp như cũ", "Vì cái ngáp quá ngắn, không đo được"],
          correctIndex: 1,
          explanation: "Nếu ngáp để lấy oxygen thì khi thở thêm oxygen, người ta phải ngáp ít đi.",
        },
        previewQuestion: "Bạn sẽ kiểm tra thế nào xem ngáp có phải vì oxygen không?",
        tryAtHome: {
          title: "Viết nhật ký ngáp",
          materials: ["Một cuốn sổ nhỏ", "Bút chì"],
          steps: ["Trong hai ngày, ghi lại giờ của mỗi cái ngáp mà bạn nhận ra.", "Ghi thêm lúc đó bạn đang làm gì, và có vừa thấy ai ngáp không.", "Đánh dấu từng cái: buồn ngủ, chán, vừa ngủ dậy, bị lây, hay không biết vì sao.", "Dấu nào nhiều nhất? Cuốn nhật ký của bạn có thuyết phục được nhà khoa học không? Còn thiếu gì?"],
        },
      },
      adult: {
        title: "Ngáp: chuyện quen thuộc chưa có lời giải thích ngã ngũ",
        dek: "Oxygen đã bị loại từ mấy chục năm trước. Làm mát não và tăng tỉnh táo là hai ứng viên hàng đầu, nhưng chưa ý nào được chứng minh.",
        body: "Cái ngáp rất dễ nhận ra: hàm mở căng, hít vào một hơi dài, ngừng một thoáng rồi thở ra ngắn hơn. Ở người, trung bình mỗi cái ngáp dài khoảng năm giây. Người ta đã ghi nhận hành vi này ở mọi lớp động vật có xương sống, và siêu âm cho thấy thai nhi cũng ngáp.\n\nLời giải thích dân gian là oxygen. Năm 1987, Robert Provine và cộng sự cho người tình nguyện thở oxygen tinh khiết hoặc không khí có thêm carbon dioxide. Nhịp thở nhanh lên, nhưng số lần ngáp không đổi. Tập thể dục đến mức nhịp thở tăng gấp đôi cũng không ảnh hưởng gì.\n\nỨng viên thay thế nổi tiếng nhất là giả thuyết làm mát não. Người ta cho rằng động tác căng hàm và hơi hít sâu làm thay đổi dòng máu, nhờ đó mang bớt nhiệt đi. Số đo ở chuột cho thấy nhiệt độ não tăng trước cái ngáp và giảm sau đó. Trong một thí nghiệm trên người, những ai được chườm lạnh lên trán ngáp ít hơn khi xem video người khác ngáp. Phía phản biện lưu ý rằng túi chườm lạnh có thể đơn giản là làm người ta tỉnh ra.\n\nMột số người khác cho rằng ngáp làm tăng độ tỉnh táo. Nhịp tim đúng là có nhích lên trong chốc lát quanh đỉnh cái ngáp, nhưng đó chỉ là thay đổi nhỏ trong cơ thể, chưa phải bằng chứng rằng đầu óc minh mẫn hơn.\n\nNgáp lây có thể là một câu hỏi riêng. Khoảng một nửa người lớn ngáp theo người khác. Ở phần lớn trẻ em, phản ứng này chỉ xuất hiện từ khoảng bốn tuổi. Một số nghiên cứu thấy nó có liên hệ với sự đồng cảm, nhưng nếu bạn không bị lây ngáp thì cũng đừng suy diễn gì về bản thân.",
        keyTakeaways: ["Ngáp không phụ thuộc vào lượng oxygen hay carbon dioxide.", "Giả thuyết làm mát não có vài bằng chứng ủng hộ, nhưng thí nghiệm trên người còn điểm yếu.", "Ngáp lây có thể có lời giải thích riêng."],
        didYouKnow: "Trong một nhóm thú được nghiên cứu, loài có não lớn hơn thường ngáp lâu hơn.",
        quiz: {
          question: "Thí nghiệm chườm lạnh có điểm yếu gì?",
          choices: ["Cái lạnh có thể chỉ làm người ta tỉnh ra", "Không ai trong thí nghiệm ngáp lấy một cái", "Thí nghiệm chỉ làm trên chuột buồn ngủ"],
          correctIndex: 0,
          explanation: "Nếu chính túi chườm lạnh làm người ta tỉnh, việc ngáp ít đi có thể chẳng liên quan đến nhiệt độ não.",
        },
        previewQuestion: "Bằng chứng thế nào mới đủ tốt để nói rằng ngáp làm mát não?",
      },
      deep_dive: {
        title: "Một lý thuyết tốt về cái ngáp phải giải thích được những gì",
        dek: "Một hành vi, nhiều tác nhân và ít nhất bốn chức năng được đề xuất. Phần khó là tách nguyên nhân khỏi tác dụng phụ.",
        body: "Mọi lời giải thích về cái ngáp phải khớp với nhiều sự thật cùng lúc. Hành vi này rất cổ xưa: nó có mặt ở mọi lớp động vật có xương sống. Nó cũng xuất hiện rất sớm: trong một nghiên cứu, mười lăm thai nhi khỏe mạnh được siêu âm từ tuần 24 đến tuần 36, và có thể phân biệt cái ngáp với động tác há miệng thông thường nhờ miệng mở ra từ từ. Từ tuần 28, thai nhi ngáp thưa dần. Thai nhi không thở không khí, không thấy ai ngáp, cũng không buồn chán, nên vài câu chuyện quen thuộc không thể là lời giải thích trọn vẹn.\n\nGiả thuyết hô hấp đưa ra dự đoán rõ ràng và đã trượt. Năm 1987, cả oxygen 100% lẫn carbon dioxide 3 đến 5% đều không làm đổi tần suất ngáp, dù cả hai đều khiến nhịp thở tăng. Nhóm tác giả kết luận rằng ngáp và thở được điều khiển riêng.\n\nGiả thuyết điều hòa nhiệt dự đoán rằng cái ngáp đến sau khi nhiệt độ não tăng, và sau cái ngáp nhiệt độ giảm. Số đo ở chuột khớp với điều này. Nó còn dự đoán một khoảng thích hợp: trời ấm vừa phải thì ngáp nhiều lên, nhưng khi không khí nóng đến mức chẳng làm mát được gì thì ngáp ít đi. Phía ủng hộ báo cáo rằng họ thấy đúng kiểu ấy. Các bài tổng quan chỉ ra rằng cơn buồn ngủ thường thay đổi cùng với nhiệt độ, và ít nghiên cứu tách được hai yếu tố này.\n\nGiả thuyết tỉnh táo phù hợp với thời điểm ta hay ngáp, quanh lúc thức dậy và khi làm việc tẻ nhạt. Số đo ở người cho thấy nhịp tim, thể tích phổi và độ căng cơ mắt tăng lên trong chốc lát. Câu hỏi là những thay đổi ấy có kéo dài hơn chính nỗ lực cơ bắp của cái ngáp hay không. Một cái vươn vai cũng làm nhịp tim nhích lên một lúc.\n\nCòn lại là giao tiếp xã hội. Ngáp lây là có thật, nhưng chỉ thấy ở một số loài và xuất hiện muộn hơn ngáp tự phát. Trong một nghiên cứu, không bé nào trong hai mươi bé một tuổi và chỉ một trong hai mươi bé hai tuổi ngáp theo người lớn đang đọc truyện, so với bảy trên hai mươi bé bốn tuổi. Điều đó gợi ý rằng đây là một hành vi cổ xưa về sau mới có thêm tác nhân xã hội, chứ không phải tiến hóa để phát tín hiệu. Mối liên hệ với sự đồng cảm vẫn còn bị tranh luận.\n\nCác ý tưởng này không nhất thiết loại trừ nhau. Một hành vi lâu đời đến vậy có thể làm nhiều việc, hoặc công việc ban đầu của nó khác với công việc hiện nay.",
        keyTakeaways: ["Lý thuyết đầy đủ phải đúng cho cả thai nhi, loài cá lẫn giảng đường.", "Trong thí nghiệm, rất khó tách nhiệt độ khỏi cơn buồn ngủ.", "Ngáp lây xuất hiện muộn hơn trong đời so với ngáp tự phát."],
        didYouKnow: "Ngành nghiên cứu cái ngáp có tên riêng trong tiếng Anh: chasmology.",
        quiz: {
          question: "Vì sao cái ngáp của thai nhi là bằng chứng hữu ích?",
          choices: ["Vì nó chứng minh ngáp làm mát não", "Vì nó cho thấy ngáp cần ánh nắng", "Vì thai nhi không biết chán hay bắt chước"],
          correctIndex: 2,
          explanation: "Thai nhi cũng chưa thở không khí. Vì vậy sự buồn chán, việc hít thở hay bắt chước đều không phải là toàn bộ câu trả lời.",
        },
        previewQuestion: "Lời giải thích nào vẫn đứng vững khi biết rằng thai nhi cũng ngáp?",
        openQuestions: ["Một cái ngáp có làm mát não người đến mức đo được không, và mức ấy có đủ để tạo ra khác biệt không?", "Ngáp giúp tập trung hơn, hay chỉ đi kèm lúc ta chuyển từ buồn ngủ sang tỉnh?", "Vì sao có người rất dễ bị lây ngáp, còn có người hầu như không bao giờ?"],
      },
    },
  },
});
