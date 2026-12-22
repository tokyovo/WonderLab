import { defineTopic, svg } from "../../define.ts";

export const howMusclesGetStrong = defineTopic({
  slug: "how-muscles-get-strong",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 170 L320 170 L320 200 L0 200 Z" fill="#A9D6A0"/>
     <path d="M14 200 L14 144 Q16 124 44 124 L84 126 Q104 130 104 152 L104 200 Z" fill="#3D8B7D"/>
     <path d="M46 108 L68 108 L68 130 Q57 136 46 130 Z" fill="#E8A878"/>
     <ellipse cx="58" cy="70" rx="38" ry="42" fill="#F2B78B"/>
     <path d="M22 72 Q14 24 58 24 Q100 24 94 66 Q88 78 84 60 Q60 66 40 56 Q28 60 22 72 Z" fill="#3A2436"/>
     <path d="M34 52 Q28 36 44 34 Q52 24 64 32 Q78 28 80 42 Q88 54 74 58 Q62 66 52 58 Q40 62 34 52 Z" fill="#F7A8B8" stroke="#D9778C" stroke-width="1.8"/>
     <path d="M42 46 Q50 40 56 46 Q64 40 72 47 M46 54 Q54 48 62 54" fill="none" stroke="#D9778C" stroke-width="1.8" stroke-linecap="round"/>
     <circle cx="70" cy="76" r="3.6" fill="#2B2D42"/><circle cx="88" cy="76" r="3.2" fill="#2B2D42"/><path d="M68 92 Q78 100 88 91" fill="none" stroke="#8E3B46" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="88" rx="6" ry="4" fill="#F28482" opacity="0.5"/>
     <path d="M78 134 Q92 120 118 126 L198 142 Q216 146 218 162 Q214 176 196 174 L96 170 Q76 160 78 134 Z" fill="#F2B78B"/>
     <path d="M190 172 Q174 156 188 146 L220 84 Q228 74 240 80 Q250 86 246 98 L218 166 Q206 180 190 172 Z" fill="#F2B78B"/>
     <path d="M104 142 Q130 112 178 134 Q196 142 202 150 Q180 158 152 156 Q120 156 104 142 Z" fill="#C9404F"/>
     <path d="M108 142 Q134 120 176 137 L198 149" fill="none" stroke="#FFD166" stroke-width="3.4"/>
     <path d="M108 143 Q136 128 174 142 L198 150" fill="none" stroke="#FFD166" stroke-width="3.4"/>
     <path d="M110 145 Q138 137 172 147 L196 151" fill="none" stroke="#FFD166" stroke-width="3.4"/>
     <path d="M114 148 Q140 146 170 151 L190 153" fill="none" stroke="#F08A93" stroke-width="3"/>
     <path d="M122 151 Q144 153 172 154" fill="none" stroke="#F08A93" stroke-width="3"/>
     <path d="M200 150 L212 146" stroke="#FFF3D6" stroke-width="6" stroke-linecap="round"/>
     <path d="M64 58 Q58 88 60 112 Q66 134 96 138" fill="none" stroke="#2D6CDF" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 4"/>
     <path d="M96 138 Q116 118 136 126 M96 138 Q124 126 152 133 M96 138 Q126 138 148 142" fill="none" stroke="#2D6CDF" stroke-width="2"/>
     <g fill="#2D6CDF"><circle cx="136" cy="126" r="3"/><circle cx="152" cy="133" r="3"/><circle cx="148" cy="142" r="3"/></g>
     <path d="M222 82 Q220 66 234 64 L252 66 Q260 72 256 82 Q246 92 232 90 Z" fill="#F2B78B"/>
     <path d="M206 28 L282 28 L282 70 L206 70 Z" fill="#C98B4B"/><path d="M206 28 L220 16 L296 16 L282 28 Z" fill="#E0AC6C"/><path d="M282 28 L296 16 L296 58 L282 70 Z" fill="#A66E35"/><path d="M238 28 L250 16 L262 16 L250 28 L250 44 L238 44 Z" fill="#F4E1C1"/>
     <circle cx="284" cy="136" r="31" fill="#fff" stroke="#C9404F" stroke-width="3"/>
     <g fill="#FFD166" stroke="#D99A20" stroke-width="1.4"><circle cx="272" cy="126" r="7"/><circle cx="287" cy="121" r="7"/><circle cx="279" cy="139" r="7"/></g><g fill="#F08A93" stroke="#C9404F" stroke-width="1.4"><circle cx="295" cy="134" r="7"/><circle cx="293" cy="149" r="7"/><circle cx="277" cy="154" r="7"/></g>
     <path d="M254 142 L200 150" stroke="#C9404F" stroke-width="1.6" stroke-dasharray="3 3"/>`,
    "#E5F4F7",
  ),
  relatedSlugs: ["how-your-heart-works", "why-we-sleep", "why-do-knuckles-crack"],
  vocabulary: [
    {
      id: "muscle-fiber",
      term: { en: "muscle fiber", vi: "sợi cơ" },
      explanation: { en: "One long, thin muscle cell. A muscle holds a great many of them, side by side.", vi: "Một tế bào cơ dài và mảnh. Mỗi bắp cơ gồm rất nhiều sợi nằm cạnh nhau." },
    },
    {
      id: "motor-unit",
      term: { en: "motor unit", vi: "đơn vị vận động" },
      explanation: { en: "One nerve cell and all the muscle fibers it controls. They pull together as a team.", vi: "Một tế bào thần kinh cùng tất cả các sợi cơ do nó điều khiển. Chúng cùng kéo như một đội." },
    },
    {
      id: "recruitment",
      term: { en: "recruitment", vi: "sự huy động" },
      explanation: { en: "Calling more motor units into action to make a stronger pull.", vi: "Gọi thêm nhiều đơn vị vận động vào việc để kéo mạnh hơn." },
    },
    {
      id: "tendon",
      term: { en: "tendon", vi: "gân" },
      explanation: { en: "A tough cord that ties a muscle to a bone.", vi: "Dải dai chắc nối cơ với xương." },
    },
    {
      id: "hypertrophy",
      term: { en: "hypertrophy", vi: "sự phì đại" },
      explanation: { en: "The thickening of existing muscle fibers as they add more protein.", vi: "Hiện tượng các sợi cơ sẵn có dày lên do được bổ sung protein." },
    },
  ],
  mythReality: {
    en: { myth: "Getting stronger always means getting bigger muscles.", reality: "Strength also comes from the nerves. Before the teen years, children who practice can become much stronger with little or no change in muscle size, because their nerves learn to call more muscle at the right moment." },
    vi: { myth: "Khỏe hơn thì bắp cơ phải to hơn.", reality: "Sức mạnh còn đến từ dây thần kinh. Trước tuổi dậy thì, trẻ luyện tập có thể khỏe lên nhiều mà bắp cơ gần như không đổi, vì dây thần kinh học được cách gọi nhiều cơ hơn, đúng lúc hơn." },
  },
  prediction: {
    en: {
      question: "Guess first: how many muscle fibers does your brain use to pick up a pencil?",
      choices: ["All of them", "Only a small part of them", "None, because pencils are light"],
      correctIndex: 1,
      explanation: "For light jobs, the brain calls only a few small teams of fibers.",
    },
    vi: {
      question: "Đoán trước nhé: khi nhấc cây bút chì, não dùng bao nhiêu sợi cơ?",
      choices: ["Tất cả", "Chỉ một phần nhỏ", "Không sợi nào, vì bút chì rất nhẹ"],
      correctIndex: 1,
      explanation: "Với việc nhẹ, não chỉ gọi vài đội sợi cơ nhỏ.",
    },
  },
  coReadPrompts: {
    en: ["What was hard for your body a year ago and is easy now?", "Which job today needed a very gentle touch?", "When you learned to ride a bike, what do you think changed first: your legs or your brain?"],
    vi: ["Một năm trước, việc gì khó với cơ thể con mà giờ lại dễ?", "Hôm nay việc gì cần con làm thật nhẹ tay?", "Khi tập đi xe đạp, theo con điều gì thay đổi trước: đôi chân hay bộ não?"],
  },
  content: {
    en: {
      kids: {
        title: "How do muscles get strong?",
        dek: "Your brain is the coach, and practice helps the whole team.",
        body: "Hold up a pencil. Now lift a full water bottle. The same arm did both jobs! How?\n\nYour muscle is made of thin threads called fibers. They work in teams, and your brain is the coach. For a pencil, it calls a few teams. For a bottle, it calls more.\n\nWhen you climb, jump and play, your brain gets better at calling the teams. That's how you grow stronger. Then you rest, and your body fixes and tidies up.",
        keyTakeaways: ["Muscles are made of thin fibers that work in teams.", "Your brain calls more teams for heavier jobs.", "Practice and rest both help."],
        didYouKnow: "Muscles can only pull. They never push!",
        quiz: {
          question: "What does your brain do when you lift something heavier?",
          choices: ["It calls more muscle teams", "It makes the thing lighter", "It turns off your arm"],
          correctIndex: 0,
          explanation: "More teams pulling together make a stronger pull.",
        },
        previewQuestion: "Guess: how can one arm be gentle and strong?",
        tryAtHome: {
          title: "Find the muscle pair",
          materials: ["Your own arm", "A light book"],
          steps: ["Rest one hand on the front of your upper arm.", "Slowly bend that elbow, holding the book. Feel the muscle in front get firm.", "Now put your hand on the back of the arm and press down gently on a table. Which muscle is firm now?", "The two muscles take turns. One bends, the other straightens."],
        },
      },
      explorer: {
        title: "Strength starts in your nerves",
        dek: "Before muscles change, your nervous system learns to use the ones you already have.",
        body: "Each nerve cell that controls a muscle is wired to its own set of fibers. The nerve cell and its fibers are called a motor unit. In the muscles that move your eyes, one nerve cell runs only about six fibers. In your thigh, one can run thousands.\n\nTo make a stronger pull, your brain calls in more motor units. This is called recruitment. Practice makes it better. When children train with a good coach for two to three months, they can get much stronger. Yet their muscles hardly change in size. Their nerves have learned to call more units and time them better.\n\nFrom the teen years on, muscles can also build more pulling protein, so each fiber gets thicker. Hard work may cause tiny damage too, and the body repairs it during rest.",
        keyTakeaways: ["A motor unit is one nerve cell and its muscle fibers.", "Children get stronger mainly because their nerves learn.", "Repair happens after the work, so rest matters."],
        didYouKnow: "New muscle cells are not formed when muscles grow. The fibers you have become thicker.",
        quiz: {
          question: "Why do eye muscles have only a few fibers for each nerve cell?",
          choices: ["Because eyes don't need muscles", "To save space for tears", "To allow very fine, exact movements"],
          correctIndex: 2,
          explanation: "Small motor units let the brain adjust the pull in tiny steps.",
        },
        previewQuestion: "How can someone get stronger without bigger muscles?",
        tryAtHome: {
          title: "Teach your other hand",
          materials: ["Paper", "A pencil", "A clock"],
          steps: ["With the hand you do not write with, write your name five times. Note how long it takes.", "Practice for five minutes a day, for a week.", "Write your name five times again and compare the time and the shapes.", "Your hand muscles are nearly the same as before. What has learned something?"],
        },
      },
      adult: {
        title: "What actually changes when we get stronger",
        dek: "Early gains come largely from the nervous system. Later, fibers thicken. Both depend on a rising challenge and time to recover.",
        body: "Force in a muscle is controlled by motor units, each made of one nerve cell and the fibers it supplies. The nervous system recruits small units first and adds larger ones as demand grows. A person who practices a movement learns to recruit more units, fire them faster and coordinate them better.\n\nThat is why beginners often improve before their muscles look any different. It is clearest in children. A 2009 review reported strength gains of 30 to 50 percent after 8 to 12 weeks of well-designed, supervised programs, and attributed them to the nervous system rather than to muscle growth.\n\nIn adolescents and adults, training against resistance also adds contractile protein. Fibers become thicker, although the number of cells does not rise. Endurance training pushes in another direction. It increases mitochondria, the parts of cells that release energy using oxygen, and expands the network of tiny blood vessels.\n\nTwo conditions show up in both cases. The challenge has to increase gradually, because muscle adapts to the load it meets. There also has to be time to recover, because damaged proteins are repaired and replaced after the work. Loads that are too heavy, or sessions packed too closely together, raise the risk of injury to muscles, tendons and bones.\n\nThe process also runs backward. Muscles that are not used lose protein, though much of what is lost through disuse can be regained.",
        keyTakeaways: ["Beginners gain strength largely through better use of existing muscle.", "Resistance thickens fibers, and endurance work improves their oxygen use.", "Adaptation needs a gradual challenge and time to recover."],
        didYouKnow: "Exercise strengthens tendons too, so that they can handle the greater pull.",
        quiz: {
          question: "What explains most of the strength children gain from training?",
          choices: ["An increase in the number of muscle cells", "Better recruitment and coordination by the nerves", "Longer bones"],
          correctIndex: 1,
          explanation: "Before puberty, muscle size changes little, while the nervous system learns a great deal.",
        },
        previewQuestion: "Which changes first when you practice a movement: nerve or muscle?",
      },
      deep_dive: {
        title: "Neural drive, hypertrophy and what repair does",
        dek: "Strength is the product of how much muscle exists and how well it is used. The two change on different schedules.",
        body: "At the smallest scale, force comes from filaments sliding past one another. A nerve signal releases calcium inside the fiber, which exposes binding sites on thin actin filaments. Heads on the thick myosin filaments attach, pull, let go and reset, using energy in each cycle.\n\nThe nervous system grades that force in two ways. It recruits motor units, generally from small to large, and it changes how often each one fires. All units can be activated together, but only briefly, so units often take turns during longer efforts.\n\nTraining acts on both use and structure. Early gains in untrained people are often credited to neural changes: greater activation, better timing among helping muscles, and less wasteful tension in opposing ones. In children before puberty this appears to be the main route, since the hormone levels that support large increases in muscle are still low. Technique also improves, and that makes it hard to say how much of a better lift is strength and how much is skill.\n\nHypertrophy, the thickening of fibers, follows when protein is built faster than it is broken down over weeks. Fibers gain myofibrils and thicken, but new fibers do not appear in meaningful numbers. Popular accounts say that tiny tears are what make muscle grow. The evidence is more cautious. Damage does occur after hard or unfamiliar exercise, and repairing it adds protein. But in a 2016 study that followed people through ten weeks of training, protein building after the first and most damaging session did not match later growth. It matched only in later sessions, when little damage was left. So damage seems to come along with growth more than it drives it, although the question is not closed.\n\nMuscle also has stem cells, called satellite cells, which lie along the fibers. They become active after exercise and contribute to repair. How far they are needed for ordinary growth is still being studied.\n\nThe lab in this app multiplies the share of teams called by a fiber size and reports a score. That captures the central idea, but the score is invented for the game. Real strength also depends on leverage, fiber type, fatigue and practice.",
        keyTakeaways: ["Force is graded by recruiting motor units and by changing their firing rate.", "Neural gains usually come before large changes in fiber size.", "Repair contributes to growth, but the claim that growth requires damage is disputed."],
        didYouKnow: "In some muscles, the largest motor units can produce about 50 times the force of the smallest.",
        quiz: {
          question: "Why is it hard to separate strength from skill in a lifting test?",
          choices: ["Practice also improves technique, which raises the result", "Muscles change color during the test", "Bones become heavier within days"],
          correctIndex: 0,
          explanation: "A better technique lets a person lift more even if the muscle itself has not changed.",
        },
        previewQuestion: "Do muscles have to be damaged in order to grow?",
        openQuestions: ["How much muscle damage, if any, is needed for growth?", "When are satellite cells essential for thicker fibers, and when are they not?", "Why do people respond so differently to the same training program?"],
      },
    },
    vi: {
      kids: {
        title: "Làm sao để cơ khỏe lên?",
        dek: "Não là huấn luyện viên, và luyện tập giúp cả đội cùng tiến bộ.",
        body: "Bạn cầm cây bút chì lên. Giờ bạn nhấc một chai nước đầy. Cùng một cánh tay làm được cả hai việc! Sao hay vậy?\n\nBắp cơ gồm những sợi mảnh gọi là sợi cơ. Chúng làm việc theo đội, và não là huấn luyện viên. Nhấc bút chì, não gọi vài đội. Nhấc chai nước, não gọi thêm nhiều đội.\n\nKhi bạn leo trèo, nhảy nhót, chơi đùa, não gọi các đội ngày càng giỏi. Nhờ thế bạn khỏe lên. Rồi bạn nghỉ ngơi, và cơ thể sửa sang mọi thứ gọn gàng.",
        keyTakeaways: ["Bắp cơ gồm nhiều sợi mảnh làm việc theo đội.", "Việc càng nặng, não càng gọi nhiều đội.", "Luyện tập và nghỉ ngơi đều giúp bạn khỏe lên."],
        didYouKnow: "Cơ chỉ biết kéo thôi, không bao giờ biết đẩy!",
        quiz: {
          question: "Khi bạn nhấc vật nặng hơn, não làm gì?",
          choices: ["Gọi thêm nhiều đội cơ", "Làm cho vật nhẹ đi", "Tắt cánh tay của bạn"],
          correctIndex: 0,
          explanation: "Nhiều đội cùng kéo thì lực kéo mạnh hơn.",
        },
        previewQuestion: "Đoán xem: sao một cánh tay vừa biết nhẹ nhàng, vừa biết mạnh mẽ?",
        tryAtHome: {
          title: "Tìm đôi bạn cơ",
          materials: ["Cánh tay của bạn", "Một quyển sách nhẹ"],
          steps: ["Đặt một bàn tay lên mặt trước cánh tay kia, phía trên khuỷu.", "Cầm sách và từ từ gập khuỷu tay lại. Bạn thấy cơ phía trước cứng lên không?", "Giờ đặt tay ra phía sau cánh tay ấy, rồi ấn nhẹ bàn tay xuống mặt bàn. Cơ nào cứng lên?", "Hai cơ thay phiên nhau. Một cơ làm tay gập, cơ kia làm tay duỗi."],
        },
      },
      explorer: {
        title: "Sức mạnh bắt đầu từ dây thần kinh",
        dek: "Trước khi bắp cơ thay đổi, hệ thần kinh đã học cách dùng tốt những gì bạn có sẵn.",
        body: "Mỗi tế bào thần kinh điều khiển cơ được nối với một nhóm sợi cơ riêng. Tế bào thần kinh cùng nhóm sợi ấy gọi là một đơn vị vận động. Ở những cơ làm mắt chuyển động, một tế bào thần kinh chỉ điều khiển khoảng sáu sợi. Ở đùi, một tế bào có thể điều khiển hàng nghìn sợi.\n\nMuốn kéo mạnh hơn, não gọi thêm nhiều đơn vị vận động. Việc này gọi là huy động. Càng luyện tập, não huy động càng giỏi. Khi trẻ em tập với huấn luyện viên tốt trong hai đến ba tháng, các bạn có thể khỏe lên rất nhiều. Vậy mà bắp cơ gần như không to ra. Chính dây thần kinh đã học cách gọi nhiều đơn vị hơn và phối hợp đúng lúc hơn.\n\nTừ tuổi thiếu niên trở đi, cơ còn có thể tạo thêm protein để kéo, nên từng sợi cơ dày lên. Vận động nặng cũng có thể gây những hư hại tí xíu, và cơ thể sửa chúng trong lúc nghỉ.",
        keyTakeaways: ["Một đơn vị vận động gồm một tế bào thần kinh và các sợi cơ của nó.", "Trẻ em khỏe lên chủ yếu nhờ dây thần kinh học hỏi.", "Cơ thể sửa chữa sau khi vận động, nên nghỉ ngơi rất quan trọng."],
        didYouKnow: "Khi cơ lớn lên, cơ thể không tạo ra tế bào cơ mới. Chính những sợi sẵn có dày thêm.",
        quiz: {
          question: "Vì sao ở cơ mắt, mỗi tế bào thần kinh chỉ điều khiển vài sợi cơ?",
          choices: ["Vì mắt không cần cơ", "Để dành chỗ cho nước mắt", "Để cử động thật khéo và chính xác"],
          correctIndex: 2,
          explanation: "Đơn vị vận động nhỏ giúp não chỉnh lực kéo từng chút một.",
        },
        previewQuestion: "Làm sao khỏe hơn mà bắp cơ không cần to hơn?",
        tryAtHome: {
          title: "Dạy bàn tay còn lại",
          materials: ["Giấy", "Bút chì", "Đồng hồ"],
          steps: ["Dùng bàn tay không thuận viết tên mình năm lần. Ghi lại mất bao lâu.", "Mỗi ngày tập năm phút, trong một tuần.", "Viết lại tên năm lần, rồi so sánh thời gian và nét chữ.", "Cơ bàn tay gần như vẫn vậy. Thế thì cái gì đã học được điều mới?"],
        },
      },
      adult: {
        title: "Điều gì thật sự thay đổi khi ta khỏe lên",
        dek: "Tiến bộ ban đầu phần lớn đến từ hệ thần kinh. Về sau sợi cơ mới dày lên. Cả hai đều cần thử thách tăng dần và thời gian hồi phục.",
        body: "Lực của cơ được điều khiển qua các đơn vị vận động, mỗi đơn vị gồm một tế bào thần kinh và những sợi cơ do nó chi phối. Hệ thần kinh gọi các đơn vị nhỏ trước, rồi thêm đơn vị lớn khi cần nhiều lực hơn. Người luyện một động tác sẽ học được cách gọi nhiều đơn vị hơn, phát tín hiệu nhanh hơn và phối hợp chúng tốt hơn.\n\nVì vậy người mới tập thường tiến bộ trước khi bắp cơ trông khác đi. Điều này rõ nhất ở trẻ em. Một bài tổng quan năm 2009 ghi nhận sức mạnh tăng 30 đến 50% sau 8 đến 12 tuần tập theo chương trình được thiết kế tốt và có người giám sát, và cho rằng đó là nhờ hệ thần kinh chứ không phải do cơ to ra.\n\nỞ thiếu niên và người lớn, tập với lực cản còn bổ sung protein co cơ. Các sợi cơ dày lên, dù số tế bào không tăng. Tập sức bền lại đi theo hướng khác. Nó làm tăng số ti thể, bộ phận của tế bào dùng oxygen để giải phóng năng lượng, và mở rộng mạng lưới mao mạch.\n\nCả hai trường hợp đều cần hai điều kiện. Thử thách phải tăng dần, vì cơ thích nghi với mức tải mà nó gặp. Cũng phải có thời gian hồi phục, vì các protein hư hại được sửa và thay thế sau khi vận động. Mức tải quá nặng, hoặc các buổi tập quá sát nhau, làm tăng nguy cơ chấn thương cơ, gân và xương.\n\nQuá trình này cũng chạy ngược lại. Cơ không được dùng sẽ mất dần protein, nhưng phần lớn những gì mất đi do ít vận động có thể lấy lại được.",
        keyTakeaways: ["Người mới tập khỏe lên phần lớn nhờ dùng tốt hơn phần cơ sẵn có.", "Tập với lực cản làm sợi cơ dày lên, tập sức bền giúp cơ dùng oxygen tốt hơn.", "Muốn thích nghi, cơ thể cần thử thách tăng dần và thời gian hồi phục."],
        didYouKnow: "Vận động cũng làm gân chắc hơn, để gân chịu được lực kéo lớn hơn.",
        quiz: {
          question: "Điều gì giải thích phần lớn sức mạnh mà trẻ em có thêm khi luyện tập?",
          choices: ["Số tế bào cơ tăng lên", "Dây thần kinh huy động và phối hợp cơ tốt hơn", "Xương dài ra"],
          correctIndex: 1,
          explanation: "Trước dậy thì, kích thước cơ thay đổi ít, còn hệ thần kinh học được rất nhiều.",
        },
        previewQuestion: "Khi luyện một động tác, thần kinh hay cơ thay đổi trước?",
      },
      deep_dive: {
        title: "Tín hiệu thần kinh, sự phì đại và vai trò của việc sửa chữa",
        dek: "Sức mạnh là tích của hai thứ: có bao nhiêu cơ và dùng cơ tốt đến đâu. Hai thứ ấy thay đổi theo hai nhịp khác nhau.",
        body: "Ở cấp độ nhỏ nhất, lực sinh ra khi các sợi tơ cơ trượt lên nhau. Tín hiệu thần kinh làm calcium được giải phóng bên trong sợi cơ, để lộ các vị trí gắn trên sợi actin mảnh. Những đầu nhô ra từ sợi myosin dày bám vào, kéo, nhả ra rồi trở về vị trí cũ, mỗi chu kỳ đều tốn năng lượng.\n\nHệ thần kinh chỉnh lực ấy theo hai cách. Nó huy động các đơn vị vận động, thường từ nhỏ đến lớn, và thay đổi tần số phát tín hiệu của từng đơn vị. Tất cả các đơn vị có thể cùng hoạt động, nhưng chỉ trong chốc lát, nên khi gắng sức lâu hơn chúng thường thay phiên nhau.\n\nLuyện tập tác động lên cả cách dùng lẫn cấu trúc. Tiến bộ ban đầu ở người chưa tập thường được cho là nhờ thay đổi thần kinh: kích hoạt cơ nhiều hơn, các cơ hỗ trợ phối hợp nhịp nhàng hơn, và các cơ đối kháng bớt căng vô ích. Ở trẻ trước dậy thì, đây có vẻ là con đường chính, vì lượng hormone giúp cơ to lên nhiều vẫn còn thấp. Kỹ thuật cũng tốt lên, nên khó nói một cú nhấc giỏi hơn có bao nhiêu phần là sức mạnh, bao nhiêu phần là kỹ năng.\n\nSự phì đại, tức sợi cơ dày lên, diễn ra khi trong nhiều tuần liền protein được tạo ra nhanh hơn bị phân giải. Sợi cơ có thêm tơ cơ và dày lên, nhưng số sợi mới không đáng kể. Người ta hay kể rằng chính những vết rách li ti làm cơ lớn lên. Bằng chứng thì dè dặt hơn. Hư hại đúng là có xảy ra sau khi vận động nặng hoặc lạ, và việc sửa chữa có bổ sung protein. Nhưng một nghiên cứu năm 2016 theo dõi người tập suốt mười tuần cho thấy lượng protein tạo ra sau buổi đầu tiên, buổi gây hư hại nhiều nhất, không khớp với mức lớn lên về sau. Chỉ ở những buổi sau, khi hư hại còn rất ít, hai con số ấy mới khớp nhau. Vậy có vẻ hư hại đi kèm với sự lớn lên hơn là thúc đẩy nó, dù câu hỏi này chưa khép lại.\n\nCơ còn có tế bào gốc, gọi là tế bào vệ tinh, nằm dọc theo các sợi. Chúng hoạt động sau khi vận động và góp phần sửa chữa. Chúng cần thiết đến mức nào cho sự lớn lên thông thường thì vẫn đang được nghiên cứu.\n\nPhòng thí nghiệm trong ứng dụng này nhân tỉ lệ số đội được gọi với kích thước sợi cơ rồi cho ra một điểm số. Cách đó giữ được ý chính, nhưng điểm số là do trò chơi nghĩ ra. Sức mạnh thật còn phụ thuộc vào đòn bẩy, loại sợi cơ, độ mỏi và sự luyện tập.",
        keyTakeaways: ["Lực được chỉnh bằng cách huy động đơn vị vận động và thay đổi tần số phát tín hiệu.", "Tiến bộ về thần kinh thường đến trước khi kích thước sợi cơ thay đổi nhiều.", "Việc sửa chữa góp phần làm cơ lớn lên, nhưng cơ có cần hư hại mới lớn hay không thì còn tranh cãi."],
        didYouKnow: "Ở một số cơ, đơn vị vận động lớn nhất có thể tạo lực gấp khoảng 50 lần đơn vị nhỏ nhất.",
        quiz: {
          question: "Vì sao trong bài kiểm tra nâng vật, khó tách sức mạnh khỏi kỹ năng?",
          choices: ["Vì luyện tập cũng làm kỹ thuật tốt lên, giúp kết quả cao hơn", "Vì cơ đổi màu trong lúc kiểm tra", "Vì xương nặng lên chỉ sau vài ngày"],
          correctIndex: 0,
          explanation: "Kỹ thuật tốt hơn giúp nâng được nhiều hơn, dù bản thân bắp cơ chưa thay đổi.",
        },
        previewQuestion: "Cơ có cần bị hư hại mới lớn lên được không?",
        openQuestions: ["Cơ cần bao nhiêu hư hại, nếu có, để lớn lên?", "Khi nào tế bào vệ tinh là không thể thiếu để sợi cơ dày lên, và khi nào thì không?", "Vì sao cùng một chương trình tập mà mỗi người lại tiến bộ khác nhau đến thế?"],
      },
    },
  },
});
