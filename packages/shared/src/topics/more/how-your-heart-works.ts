import { defineTopic, svg } from "../../define.ts";

export const howYourHeartWorks = defineTopic({
  slug: "how-your-heart-works",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="160" cy="92" r="88" fill="#FFE3DC"/>
     <path d="M62 40 Q30 46 26 92 Q24 126 44 130 Q66 130 70 104 L70 52 Q70 40 62 40 Z" fill="#F4A6A0"/>
     <path d="M258 40 Q290 46 294 92 Q296 126 276 130 Q254 130 250 104 L250 52 Q250 40 258 40 Z" fill="#F4A6A0"/>
     <path d="M62 56 Q50 72 48 112 M56 78 L42 88 M52 94 L64 104 M258 56 Q270 72 272 112 M264 78 L278 88 M268 94 L256 104" fill="none" stroke="#D9776F" stroke-width="2.5" stroke-linecap="round"/>
     <path d="M126 62 L126 14 L142 14 L142 62 Z" fill="#3D6FB4"/>
     <path d="M160 70 Q158 22 186 20 Q214 20 212 56 L198 56 Q198 36 187 36 Q176 36 178 70 Z" fill="#D7263D"/>
     <path d="M148 74 Q146 44 120 42 L84 48 L86 60 L118 56 Q132 58 132 76 Z" fill="#5B8FD0"/>
     <path d="M236 50 L204 62 L206 74 L238 62 Z M236 72 L206 80 L208 92 L238 84 Z" fill="#F0525F"/>
     <path d="M160 72 Q134 56 114 74 Q94 96 108 128 Q124 160 168 178 Q210 152 218 116 Q224 82 202 72 Q180 62 160 72 Z" fill="#B3243A"/>
     <path d="M153 82 Q134 68 121 82 Q110 94 119 105 L150 105 Z" fill="#5B8FD0"/>
     <path d="M116 112 L149 112 L158 158 Q126 146 116 112 Z" fill="#3D6FB4"/>
     <path d="M168 82 Q190 70 203 82 Q211 93 206 104 L170 104 Z" fill="#FF8A8A"/>
     <path d="M171 111 L206 111 Q202 142 172 162 Z" fill="#EF3E50"/>
     <path d="M119 105 L132 113 M150 105 L137 113 M170 104 L184 112 M206 104 L190 112" stroke="#FFF3D6" stroke-width="3.4" stroke-linecap="round"/>
     <path d="M134 22 L134 48 M129 42 L134 49 L139 42" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M112 50 L94 53 M99 48 L93 53 L100 57" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M232 57 L216 63 M221 57 L215 63 L223 65" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M169 60 Q168 32 184 28 M178 25 L185 28 L181 34" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M135 120 L143 142 M186 142 L189 120" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
     <circle cx="126" cy="80" r="4" fill="#FFD166"/>
     <path d="M126 80 L146 100 L161 122 L164 160 M161 122 L176 158" fill="none" stroke="#FFD166" stroke-width="1.8" stroke-dasharray="3 3"/>
     <path d="M0 188 L56 188 L64 180 L72 188 L84 188 L92 164 L101 198 L108 188 L124 188 Q134 172 144 188 L212 188 L220 180 L228 188 L240 188 L248 164 L257 198 L264 188 L280 188 Q290 172 300 188 L320 188" fill="none" stroke="#B3243A" stroke-width="3" stroke-linejoin="round"/>`,
    "#FFF4EE",
  ),
  relatedSlugs: ["how-muscles-get-strong", "how-cuts-heal", "how-your-stomach-digests"],
  vocabulary: [
    {
      id: "valve",
      term: { en: "valve", vi: "van tim" },
      explanation: { en: "A flap that works like a one-way door. The heart has four, and they stop blood from flowing backward.", vi: "Cánh cửa một chiều trong tim. Tim có bốn van, chúng không cho máu chảy ngược lại." },
    },
    {
      id: "ventricle",
      term: { en: "ventricle", vi: "tâm thất" },
      explanation: { en: "One of the two strong lower rooms of the heart. They push blood out to the lungs and the body.", vi: "Một trong hai ngăn dưới khỏe mạnh của tim. Tâm thất đẩy máu lên phổi và đi khắp cơ thể." },
    },
    {
      id: "atrium",
      term: { en: "atrium", vi: "tâm nhĩ" },
      explanation: { en: "One of the two upper rooms of the heart. They collect blood that is coming back.", vi: "Một trong hai ngăn trên của tim. Tâm nhĩ đón máu đang quay về." },
    },
    {
      id: "cardiac-output",
      term: { en: "cardiac output", vi: "cung lượng tim" },
      explanation: { en: "The amount of blood one ventricle pumps in a minute. It equals beats per minute times blood per beat.", vi: "Lượng máu một tâm thất bơm trong một phút, bằng số nhịp mỗi phút nhân với lượng máu mỗi nhịp." },
    },
    {
      id: "pacemaker-cells",
      term: { en: "pacemaker cells", vi: "tế bào tạo nhịp" },
      explanation: { en: "Heart cells that fire their own electrical signals and set the rhythm of the beat.", vi: "Những tế bào tim tự phát tín hiệu điện và giữ nhịp cho tim đập." },
    },
  ],
  mythReality: {
    en: { myth: "Blood in your veins is blue.", reality: "Blood is always red. It is bright red with plenty of oxygen and dark red with less. Pictures paint the low-oxygen side blue only to help you tell the two sides apart." },
    vi: { myth: "Máu trong tĩnh mạch có màu xanh.", reality: "Máu luôn có màu đỏ. Nhiều oxygen thì đỏ tươi, ít oxygen thì đỏ sẫm. Hình vẽ tô xanh phần máu ít oxygen chỉ để ta dễ phân biệt hai bên." },
  },
  prediction: {
    en: {
      question: "Guess first: about how many times does a heart beat in one whole day?",
      choices: ["About 1,000 times", "About 10,000 times", "About 100,000 times"],
      correctIndex: 2,
      explanation: "At about 75 beats a minute, a heart beats roughly 108,000 times in a day.",
    },
    vi: {
      question: "Đoán trước nhé: trong cả một ngày, tim đập khoảng bao nhiêu lần?",
      choices: ["Khoảng 1.000 lần", "Khoảng 10.000 lần", "Khoảng 100.000 lần"],
      correctIndex: 2,
      explanation: "Với khoảng 75 nhịp mỗi phút, tim đập chừng 108.000 lần một ngày.",
    },
  },
  coReadPrompts: {
    en: ["Make a fist and squeeze it once a second. How long can you go before your hand gets tired?", "When did you last feel your heart beating fast? What were you doing?", "Why might a heart need doors that open only one way?"],
    vi: ["Con nắm tay lại rồi bóp mỗi giây một lần nhé. Bao lâu thì tay con mỏi?", "Lần gần nhất con thấy tim đập nhanh là khi nào? Lúc đó con đang làm gì?", "Theo con, vì sao tim cần những cánh cửa chỉ mở một chiều?"],
  },
  content: {
    en: {
      kids: {
        title: "What does your heart do all day?",
        dek: "Your heart is a strong little pump that never takes a day off.",
        body: "Make a fist. Your heart is about that big! It is a muscle, and its job is to push blood around your body.\n\nSqueeze, and blood shoots out. Relax, and blood flows in. Little doors called valves make sure it goes the right way. When they shut, they go “lub-dub.”\n\nBlood carries oxygen from the air you breathe. When you run, your legs want more. So your heart beats faster, and it squeezes harder too.",
        keyTakeaways: ["Your heart is a muscle about as big as your fist.", "Valves are one-way doors for blood.", "When you run, your heart beats faster and squeezes harder."],
        didYouKnow: "The “lub-dub” you hear is the sound of valves closing, two at a time.",
        quiz: {
          question: "What do the valves in your heart do?",
          choices: ["Keep blood going one way", "Paint the blood bright red", "Warm up cold blood"],
          correctIndex: 0,
          explanation: "Valves are one-way doors, so blood can't flow backward.",
        },
        previewQuestion: "Guess: what makes the “lub-dub” sound in your chest?",
        tryAtHome: {
          title: "Count your taps",
          materials: ["Two fingers", "A clock that shows seconds"],
          steps: ["Sit still for a few minutes. Lay two fingers on the inside of your wrist, below your thumb.", "Feel the soft taps. Ask a grown-up to time 30 seconds while you count.", "Dance to one song, then count again. Did the number change?", "Compare with your family. Children's hearts often beat faster than grown-ups' hearts."],
        },
      },
      explorer: {
        title: "Two pumps in one",
        dek: "Your heart sends blood on two different trips at once, and it has two ways to speed up delivery.",
        body: "Your heart is really two pumps side by side. The right side collects blood that has already dropped off its oxygen and pushes it to the lungs. The left side takes the refilled blood from the lungs and pushes it to the rest of you.\n\nEach side has two rooms. The atrium on top collects blood, and the ventricle below pushes it out. Valves between them open and close so blood moves only forward.\n\nHow does the heart keep up when you run? It has two controls. One is speed: beats per minute. The other is the amount pushed out with each beat. Multiply them and you get the blood pumped each minute. A resting grown-up's heart moves about 5 liters a minute. In hard exercise, both controls go up, and the total can reach almost 20 liters.",
        keyTakeaways: ["The right side pumps to the lungs, and the left side pumps to the body.", "Blood per minute equals beats per minute times blood per beat.", "In hard exercise, a healthy young adult's heart can pump four to five times more than at rest."],
        didYouKnow: "At rest, a newborn baby's heart beats much faster than a grown-up's, often around 120 times a minute.",
        quiz: {
          question: "A heart beats 60 times a minute and pushes out 80 mL each time. How much is that in a minute?",
          choices: ["140 mL, or 0.14 liters", "4,800 mL, or 4.8 liters", "48,000 mL, or 48 liters"],
          correctIndex: 1,
          explanation: "60 × 80 = 4,800 mL, which is 4.8 liters.",
        },
        previewQuestion: "Can a slow heart pump as much blood as a fast one?",
        tryAtHome: {
          title: "Build a one-way valve",
          materials: ["A plastic bottle", "A piece of thin plastic bag", "Tape", "A bowl of water"],
          steps: ["Ask a grown-up to make a pea-sized hole in the bottle cap.", "Tape one edge of a small plastic flap over the hole, on the outside of the cap.", "Fill the bottle with water, screw on the cap and hold it upside down over the bowl. Squeeze: the flap opens and water shoots out.", "Let go. The flap closes against the hole, much like a heart valve stopping blood from flowing back."],
        },
      },
      adult: {
        title: "How the heart matches supply to demand",
        dek: "A resting heart circulates about five liters a minute. During exercise it raises both its rate and the volume of each beat.",
        body: "The heart is two pumps sharing a wall. Oxygen-poor blood enters the right atrium, passes to the right ventricle and is pumped to the lungs. Oxygen-rich blood returns to the left atrium, then the left ventricle drives it through the aorta to the body. The left ventricle generates the higher pressure because its route is far longer.\n\nFour valves keep the flow one-way. The familiar “lub” is the closing of the valves between atria and ventricles as the ventricles contract. The “dub” is the aortic and pulmonary valves closing just after.\n\nThe volume pumped per minute, called cardiac output, is heart rate multiplied by stroke volume. For a typical resting adult, 75 beats of about 70 milliliters give roughly 5.25 liters a minute, or some 14,000 liters a day. In a healthy young adult exercising hard, rate may reach 150 and stroke volume about 130 milliliters, giving nearly 20 liters.\n\nThis explains why trained endurance athletes often have slow resting pulses. A heart that moves more blood per beat needs fewer beats for the same job. It also explains why one pulse number says little by itself. Resting rates vary with age, sleep, stress and temperature, and children's normally run faster than adults'.",
        keyTakeaways: ["Cardiac output is heart rate times stroke volume, about 5 liters a minute at rest.", "Exercise raises both the rate and the volume of each beat.", "Heart sounds come from valves closing."],
        didYouKnow: "The heart feeds itself first. The coronary arteries branch off the aorta right where it leaves the heart.",
        quiz: {
          question: "Why can a trained athlete have a slow resting pulse and still circulate enough blood?",
          choices: ["The blood carries no carbon dioxide", "The valves stay open longer to save effort", "Each beat moves a larger volume"],
          correctIndex: 2,
          explanation: "Output is rate times volume per beat, so a larger volume allows a lower rate.",
        },
        previewQuestion: "What are the two numbers that decide how much blood a heart pumps?",
      },
      deep_dive: {
        title: "Rate, stroke volume and the limits of a beating pump",
        dek: "Cardiac output is a simple product, but its two factors pull on each other. The filling time between beats sets the limit.",
        body: "Every heartbeat starts with cells that need no command from the brain. The sinoatrial node in the right atrium depolarizes on its own and, left alone, would fire about 100 times a minute. At rest the vagus nerve holds it back, which is why most adults sit well below that figure. Early in exercise, much of the rise in rate comes from lifting this brake; sympathetic nerves then push the rate higher.\n\nThe signal crosses the atria, pauses at the atrioventricular node, then spreads through the ventricles. The pause matters. It gives the atria time to finish emptying before the ventricles contract.\n\nCardiac output (CO) is heart rate (HR) times stroke volume (SV). Stroke volume is itself a difference: the volume at the end of filling minus the volume left after contraction. Three things govern it. Preload is the stretch of the ventricle before it contracts. Contractility is the force of the contraction. Afterload is the resistance the ventricle must overcome. More blood returning from working muscles raises preload, and within limits a more stretched ventricle contracts more forcefully.\n\nThe two factors are not independent. Ventricles fill during diastole, and faster rates cut diastole most. In a textbook example of a healthy young person, output climbs as the rate goes from rest to about 120 beats a minute. From 120 to 160 it holds roughly steady, because falling stroke volume offsets the faster rate. Above that, output can drop. The playable lab in this app ignores this link and lets you set the two numbers separately, so treat it as a sketch.\n\nTraining shifts the picture. Heart muscle adapts by enlarging existing cells rather than making many new ones, and trained hearts move more blood per beat. Top athletes can raise resting output seven- to eightfold at their peak, against four- to fivefold in untrained healthy young adults. Enlargement can also result from disease, so size alone does not reveal which kind of heart it is.",
        keyTakeaways: ["The sinoatrial node sets the rhythm, and the vagus nerve slows it at rest.", "Stroke volume depends on preload, contractility and afterload.", "Very fast rates shorten filling time, so output stops rising."],
        didYouKnow: "If the sinoatrial node fails, the atrioventricular node can take over at a slower rate of about 40 to 60 beats a minute.",
        quiz: {
          question: "Why does output stop rising at very high heart rates?",
          choices: ["The lungs push the blood back again", "The heart has less time to fill", "The valves lock themselves shut"],
          correctIndex: 1,
          explanation: "Fast rates shorten diastole, so each beat starts with less blood in the ventricle.",
        },
        previewQuestion: "If doubling the rate halves the filling time, what happens to output?",
        openQuestions: ["How far can healthy training reshape a heart, and how much of the difference between athletes is inherited?", "How can doctors best tell training-related enlargement from disease in borderline cases?", "Why do heart muscle cells renew so slowly, and can that be changed safely?"],
      },
    },
    vi: {
      kids: {
        title: "Tim làm gì suốt cả ngày?",
        dek: "Tim là chiếc máy bơm nhỏ mà khỏe, chẳng nghỉ ngày nào.",
        body: "Bạn nắm tay lại xem. Tim của bạn to cỡ đó đấy! Tim là một khối cơ, và việc của nó là đẩy máu đi khắp cơ thể.\n\nTim bóp lại, máu phun ra. Tim giãn ra, máu chảy vào. Trong tim có những cánh cửa nhỏ gọi là van, giúp máu đi đúng chiều. Khi van đóng lại, bạn nghe tiếng “thình thịch”.\n\nMáu chở oxygen (khí oxi) từ không khí bạn hít vào. Khi bạn chạy, đôi chân đòi thêm oxygen. Thế là tim đập nhanh hơn, và bóp cũng mạnh hơn nữa.",
        keyTakeaways: ["Tim là một khối cơ to cỡ nắm tay của bạn.", "Van tim là những cánh cửa một chiều cho máu.", "Khi bạn chạy, tim đập nhanh hơn và bóp mạnh hơn."],
        didYouKnow: "Tiếng “thình thịch” chính là tiếng các van tim đóng lại, mỗi lần hai van.",
        quiz: {
          question: "Van tim làm việc gì?",
          choices: ["Giữ cho máu đi một chiều", "Nhuộm cho máu có màu đỏ", "Làm cho máu ấm lên"],
          correctIndex: 0,
          explanation: "Van là cửa một chiều, nên máu không chảy ngược lại được.",
        },
        previewQuestion: "Đoán xem: tiếng “thình thịch” trong ngực từ đâu ra?",
        tryAtHome: {
          title: "Đếm nhịp đập",
          materials: ["Hai ngón tay", "Đồng hồ có kim giây"],
          steps: ["Ngồi yên vài phút. Đặt nhẹ hai ngón tay lên mặt trong cổ tay, phía dưới ngón cái.", "Bạn thấy những nhịp gõ nhè nhẹ chứ? Nhờ người lớn canh 30 giây để bạn đếm.", "Nhảy hết một bài hát rồi đếm lại. Con số có đổi không?", "So với cả nhà nhé. Tim trẻ em thường đập nhanh hơn tim người lớn."],
        },
      },
      explorer: {
        title: "Hai máy bơm trong một trái tim",
        dek: "Cùng một lúc, tim đưa máu đi hai chuyến khác nhau, và có hai cách để giao hàng nhanh hơn.",
        body: "Tim thật ra là hai máy bơm nằm cạnh nhau. Nửa phải đón máu đã giao hết oxygen rồi đẩy lên phổi. Nửa trái nhận máu vừa lấy đầy oxygen ở phổi về, rồi đẩy đi khắp cơ thể.\n\nMỗi nửa có hai ngăn. Tâm nhĩ ở trên đón máu, tâm thất ở dưới đẩy máu đi. Các van nằm giữa mở ra rồi đóng lại, để máu chỉ chảy tới chứ không chảy ngược.\n\nKhi bạn chạy, tim xoay xở thế nào? Nó có hai nút điều khiển. Một là tốc độ, tức số nhịp mỗi phút. Hai là lượng máu đẩy ra ở mỗi nhịp. Nhân hai số ấy với nhau, ta có lượng máu bơm trong một phút. Lúc nghỉ, tim người lớn bơm khoảng 5 lít mỗi phút. Khi vận động thật mạnh, cả hai nút cùng tăng, và con số có thể lên gần 20 lít.",
        keyTakeaways: ["Nửa phải bơm máu lên phổi, nửa trái bơm máu đi khắp cơ thể.", "Lượng máu mỗi phút bằng số nhịp mỗi phút nhân với lượng máu mỗi nhịp.", "Khi vận động mạnh, tim người trẻ khỏe có thể bơm gấp bốn đến năm lần lúc nghỉ."],
        didYouKnow: "Lúc nghỉ, tim em bé sơ sinh đập nhanh hơn tim người lớn nhiều, thường khoảng 120 nhịp mỗi phút.",
        quiz: {
          question: "Một trái tim đập 60 nhịp mỗi phút, mỗi nhịp đẩy ra 80 mL. Trong một phút, nó bơm được bao nhiêu?",
          choices: ["140 mL, tức 0,14 lít", "4.800 mL, tức 4,8 lít", "48.000 mL, tức 48 lít"],
          correctIndex: 1,
          explanation: "60 × 80 = 4.800 mL, tức là 4,8 lít.",
        },
        previewQuestion: "Tim đập chậm có thể bơm nhiều máu bằng tim đập nhanh không?",
        tryAtHome: {
          title: "Làm một chiếc van một chiều",
          materials: ["Một chai nhựa", "Một mẩu túi ni lông mỏng", "Băng dính", "Một bát nước"],
          steps: ["Nhờ người lớn khoét một lỗ cỡ hạt đậu trên nắp chai.", "Cắt một miếng ni lông nhỏ che kín lỗ, dán một cạnh của nó vào mặt ngoài nắp chai.", "Đổ đầy nước, vặn nắp rồi dốc ngược chai trên bát. Bóp chai: miếng ni lông mở ra và nước phun xuống.", "Thả tay ra. Miếng ni lông áp vào lỗ, gần giống van tim chặn không cho máu chảy ngược."],
        },
      },
      adult: {
        title: "Tim cân đối cung và cầu ra sao",
        dek: "Lúc nghỉ, tim luân chuyển khoảng năm lít máu mỗi phút. Khi vận động, cả nhịp tim lẫn lượng máu mỗi nhịp đều tăng.",
        body: "Tim là hai máy bơm chung một vách ngăn. Máu nghèo oxygen vào tâm nhĩ phải, xuống tâm thất phải rồi được đẩy lên phổi. Máu giàu oxygen từ phổi về tâm nhĩ trái, xuống tâm thất trái rồi qua động mạch chủ đi khắp cơ thể. Tâm thất trái tạo áp lực cao hơn vì quãng đường nó phải đẩy máu đi xa hơn nhiều.\n\nBốn van giữ cho dòng máu chỉ đi một chiều. Tiếng “thình” là lúc các van giữa tâm nhĩ và tâm thất đóng lại khi tâm thất co. Tiếng “thịch” là lúc van động mạch chủ và van động mạch phổi đóng ngay sau đó.\n\nLượng máu bơm trong một phút gọi là cung lượng tim, bằng nhịp tim nhân với thể tích mỗi nhịp bóp. Ở một người lớn đang nghỉ, 75 nhịp, mỗi nhịp khoảng 70 mililít, cho ra chừng 5,25 lít mỗi phút, tức khoảng 14.000 lít mỗi ngày. Khi một người trẻ khỏe vận động mạnh, nhịp tim có thể lên 150 và mỗi nhịp đẩy khoảng 130 mililít, tổng cộng gần 20 lít.\n\nVì thế vận động viên sức bền thường có mạch lúc nghỉ khá chậm. Tim đẩy được nhiều máu hơn mỗi nhịp thì cần ít nhịp hơn cho cùng một việc. Cũng vì thế, chỉ một con số mạch đơn lẻ không nói lên nhiều điều. Nhịp tim lúc nghỉ thay đổi theo tuổi, giấc ngủ, căng thẳng và nhiệt độ, và ở trẻ em thường nhanh hơn người lớn.",
        keyTakeaways: ["Cung lượng tim bằng nhịp tim nhân thể tích mỗi nhịp, khoảng 5 lít mỗi phút lúc nghỉ.", "Vận động làm tăng cả nhịp tim lẫn lượng máu mỗi nhịp.", "Tiếng tim là tiếng các van đóng lại."],
        didYouKnow: "Tim tự nuôi mình trước tiên. Các động mạch vành tách ra từ động mạch chủ ngay chỗ nó rời tim.",
        quiz: {
          question: "Vì sao vận động viên có mạch lúc nghỉ chậm mà máu vẫn lưu thông đủ?",
          choices: ["Vì máu của họ không chứa carbon dioxide", "Vì van tim mở lâu hơn để đỡ tốn sức", "Vì mỗi nhịp đẩy ra nhiều máu hơn"],
          correctIndex: 2,
          explanation: "Lượng máu mỗi phút là nhịp tim nhân thể tích mỗi nhịp, nên thể tích lớn hơn thì nhịp có thể chậm hơn.",
        },
        previewQuestion: "Hai con số nào quyết định tim bơm được bao nhiêu máu?",
      },
      deep_dive: {
        title: "Nhịp tim, thể tích tâm thu và giới hạn của một máy bơm biết đập",
        dek: "Cung lượng tim chỉ là một phép nhân đơn giản, nhưng hai thừa số lại níu kéo nhau. Thời gian đổ đầy giữa hai nhịp chính là giới hạn.",
        body: "Mỗi nhịp tim bắt đầu từ những tế bào không cần não ra lệnh. Nút xoang nhĩ ở tâm nhĩ phải tự khử cực và nếu được để yên sẽ phát khoảng 100 xung mỗi phút. Lúc nghỉ, dây thần kinh phế vị kìm nó lại, nên nhịp tim của phần lớn người lớn thấp hơn hẳn con số ấy. Khi mới vận động, nhịp tim tăng phần nhiều nhờ nhả chiếc phanh này; sau đó thần kinh giao cảm đẩy nhịp lên cao hơn nữa.\n\nTín hiệu lan qua hai tâm nhĩ, dừng một chút ở nút nhĩ thất, rồi tỏa khắp hai tâm thất. Khoảng dừng ấy rất quan trọng. Nó cho tâm nhĩ đủ thời gian dồn hết máu xuống trước khi tâm thất co.\n\nCung lượng tim (CO) bằng nhịp tim (HR) nhân với thể tích tâm thu (SV). Bản thân thể tích tâm thu là một hiệu số: thể tích máu cuối kỳ đổ đầy trừ đi phần còn lại sau khi tim co. Có ba yếu tố chi phối nó. Tiền gánh là độ căng của tâm thất trước lúc co. Sức co bóp là lực của cú co. Hậu gánh là sức cản mà tâm thất phải thắng. Máu từ các cơ đang làm việc trở về nhiều hơn làm tiền gánh tăng, và trong một giới hạn nhất định, tâm thất càng căng thì co càng mạnh.\n\nHai thừa số không độc lập với nhau. Tâm thất nhận máu trong kỳ tâm trương, mà nhịp càng nhanh thì kỳ này bị rút ngắn nhiều nhất. Theo một ví dụ trong giáo trình về người trẻ khỏe mạnh, cung lượng tăng khi nhịp tim đi từ mức nghỉ đến khoảng 120. Từ 120 đến 160, nó gần như đứng yên, vì thể tích tâm thu giảm bù lại phần nhịp tăng. Cao hơn nữa, cung lượng có thể tụt xuống. Phòng thí nghiệm trong ứng dụng này bỏ qua mối ràng buộc đó và cho bạn chỉnh riêng từng số, nên hãy xem nó như một bản phác thảo.\n\nTập luyện làm bức tranh thay đổi. Cơ tim thích nghi bằng cách làm to các tế bào sẵn có chứ không tạo ra nhiều tế bào mới, và trái tim được rèn luyện đẩy nhiều máu hơn ở mỗi nhịp. Lúc đạt đỉnh, vận động viên hàng đầu có thể nâng cung lượng lên gấp bảy đến tám lần mức nghỉ, trong khi người trẻ khỏe bình thường tăng khoảng bốn đến năm lần. Bệnh tật cũng có thể làm tim to ra, nên chỉ nhìn kích thước thì chưa biết đó là trái tim kiểu nào.",
        keyTakeaways: ["Nút xoang nhĩ giữ nhịp, còn dây thần kinh phế vị ghìm nhịp lại lúc nghỉ.", "Thể tích tâm thu phụ thuộc vào tiền gánh, sức co bóp và hậu gánh.", "Nhịp quá nhanh rút ngắn thời gian đổ đầy, nên cung lượng không tăng nữa."],
        didYouKnow: "Nếu nút xoang nhĩ ngừng làm việc, nút nhĩ thất có thể thay thế với nhịp chậm hơn, khoảng 40 đến 60 lần mỗi phút.",
        quiz: {
          question: "Vì sao cung lượng ngừng tăng khi nhịp tim rất cao?",
          choices: ["Phổi đẩy máu chảy ngược trở lại", "Tim có ít thời gian để nhận máu", "Các van tim bị khóa cứng lại"],
          correctIndex: 1,
          explanation: "Nhịp nhanh làm kỳ tâm trương ngắn lại, nên mỗi nhịp bắt đầu với ít máu hơn trong tâm thất.",
        },
        previewQuestion: "Nếu nhịp tim tăng gấp đôi mà thời gian đổ đầy giảm một nửa, cung lượng sẽ ra sao?",
        openQuestions: ["Tập luyện lành mạnh có thể làm tim thay đổi đến mức nào, và bao nhiêu phần khác biệt giữa các vận động viên là do di truyền?", "Ở những ca khó phân định, làm sao phân biệt tốt nhất tim to do tập luyện với tim to do bệnh?", "Vì sao tế bào cơ tim đổi mới chậm đến thế, và có cách nào an toàn để thay đổi điều đó không?"],
      },
    },
  },
});
