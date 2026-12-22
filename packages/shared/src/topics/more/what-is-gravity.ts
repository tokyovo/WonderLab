import { defineTopic, svg } from "../../define.ts";

export const whatIsGravity = defineTopic({
  slug: "what-is-gravity",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#F4F1EA"><circle cx="18" cy="24" r="1.300"/><circle cx="54" cy="12" r="1"/><circle cx="112" cy="22" r="1.400"/><circle cx="188" cy="12" r="1.100"/><circle cx="236" cy="30" r="1.300"/><circle cx="306" cy="18" r="1.200"/><circle cx="14" cy="84" r="1.200"/><circle cx="304" cy="96" r="1.300"/></g>
     <g stroke="#7B6CF6" stroke-width="1.300" fill="none" opacity="0.75"><path d="M0 128 Q90 126 116 160 Q134 184 156 184 Q178 184 196 160 Q222 126 320 128"/><path d="M0 146 Q76 146 106 172 Q130 194 156 194 Q182 194 206 172 Q236 146 320 146"/><path d="M0 166 Q64 168 98 188 L112 200"/><path d="M320 166 Q250 168 214 188 L200 200"/><path d="M30 122 L4 200 M66 124 L48 200 M98 138 L88 200 M282 122 L312 200 M246 124 L266 200 M214 138 L226 200"/></g>
     <ellipse cx="156" cy="104" rx="132" ry="46" stroke="#FFD166" stroke-width="1.600" stroke-dasharray="3 6" fill="none" opacity="0.8"/>
     <ellipse cx="156" cy="112" rx="82" ry="24" stroke="#4CC9F0" stroke-width="1.400" stroke-dasharray="2 5" fill="none" opacity="0.8"/><circle cx="156" cy="112" r="50" fill="#3A86FF"/><path d="M118 88 Q132 68 154 70 Q162 80 150 90 Q154 102 138 106 Q122 104 118 88 Z" fill="#52B788"/><path d="M166 104 Q186 94 200 106 Q198 130 180 142 Q166 132 170 120 Z" fill="#52B788"/><path d="M124 132 Q140 126 150 138 Q146 152 138 156 Q126 148 124 132 Z" fill="#52B788"/><path d="M156 62 A50 50 0 0 1 156 162 A66 66 0 0 0 156 62 Z" fill="#0B1033" opacity="0.2"/>
     <circle cx="276" cy="78" r="13" fill="#DEE2E6"/><circle cx="272" cy="74" r="3" fill="#ADB5BD"/><circle cx="281" cy="82" r="2.200" fill="#ADB5BD"/><circle cx="273" cy="84" r="1.600" fill="#ADB5BD"/>
     <path d="M262 84 L236 92 M243 86 L235 92 L245 95" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
     <path d="M106 34 V50 M101 45 L106 51 L111 45" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" transform="rotate(-28 106 42)"/>
     <g transform="translate(96 24)"><circle cx="-3" r="6" fill="#E63946"/><circle cx="3" r="6" fill="#E63946"/><path d="M0 -5 Q1 -10 4 -11" stroke="#6B4226" stroke-width="2" fill="none"/><path d="M2 -8 Q8 -12 10 -7 Q6 -4 2 -8 Z" fill="#52B788"/></g>
     <g transform="translate(160 36)"><path d="M-7 24 L-7 12 Q-7 4 0 4 Q7 4 7 12 L7 24 Z" fill="#F72585"/><path d="M-6 10 L-15 1 M6 10 L15 1" stroke="#F1C27D" stroke-width="4" stroke-linecap="round"/><path d="M-4 23 L-9 25 M4 23 L9 25" stroke="#FFD166" stroke-width="5" stroke-linecap="round"/><circle cy="-4" r="8.500" fill="#F1C27D"/><path d="M-9 -4 Q-9 -14 0 -14 Q9 -14 9 -4 Q0 -9 -9 -4 Z" fill="#2B2D42"/><circle cx="-3" cy="-3" r="1.200" fill="#2B2D42"/><circle cx="3" cy="-3" r="1.200" fill="#2B2D42"/><path d="M-3 1 Q0 4 3 1" stroke="#9C4A3C" stroke-width="1.300" fill="none"/></g>
     <g transform="translate(77 106) rotate(-50)"><rect x="-5" y="-5" width="10" height="10" rx="2" fill="#E9ECEF"/><rect x="-22" y="-4" width="15" height="8" fill="#4CC9F0"/><rect x="7" y="-4" width="15" height="8" fill="#4CC9F0"/></g>`,
    "#1A1040",
  ),
  relatedSlugs: ["how-do-rockets-launch", "mid-autumn-moon-tides", "time-near-black-holes"],
  vocabulary: [
    {
      id: "gravity",
      term: { en: "gravity", vi: "lực hấp dẫn" },
      explanation: {
        en: "The pull between any two things that have mass.",
        vi: "Lực hút giữa hai vật bất kỳ có khối lượng.",
      },
    },
    {
      id: "mass",
      term: { en: "mass", vi: "khối lượng" },
      explanation: {
        en: "How much stuff an object has. It is the same on Earth, on the Moon and in space.",
        vi: "Số đo lượng chất của một vật. Khối lượng vẫn như nhau dù ở Trái Đất, Mặt Trăng hay ngoài vũ trụ.",
      },
    },
    {
      id: "weight",
      term: { en: "weight", vi: "trọng lượng" },
      explanation: {
        en: "How hard gravity pulls on you. It changes from world to world.",
        vi: "Độ lớn lực hút của hành tinh lên bạn. Trọng lượng thay đổi khi bạn sang thiên thể khác.",
      },
    },
    {
      id: "free-fall",
      term: { en: "free fall", vi: "sự rơi tự do" },
      explanation: {
        en: "Falling with only gravity acting on you. Astronauts in orbit are in free fall all the time.",
        vi: "Chuyển động rơi chỉ chịu tác dụng của lực hấp dẫn. Phi hành gia trên quỹ đạo luôn ở trạng thái rơi tự do.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "There is no gravity in space.",
      reality: "At about 400 kilometers up, where astronauts work, gravity is still almost 90 percent as strong as on the ground. Astronauts float because they fall around Earth together with their station.",
    },
    vi: {
      myth: "Ngoài vũ trụ không có lực hấp dẫn.",
      reality: "Ở độ cao khoảng 400 km, nơi phi hành gia làm việc, lực hấp dẫn vẫn mạnh gần 90% so với ở mặt đất. Họ lơ lửng vì đang cùng trạm vũ trụ rơi vòng quanh Trái Đất.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: you drop a hammer and a feather on the airless Moon. Which lands first?",
      choices: ["Both together", "The hammer", "The feather"],
      correctIndex: 0,
      explanation: "With no air to slow the feather, both fall in step. An Apollo 15 astronaut showed it on live television.",
    },
    vi: {
      question: "Đoán trước: trên Mặt Trăng không có không khí, bạn thả một cái búa và một chiếc lông chim. Cái nào chạm đất trước?",
      choices: ["Cả hai cùng lúc", "Cái búa", "Chiếc lông chim"],
      correctIndex: 0,
      explanation: "Không có không khí cản chiếc lông, nên cả hai rơi như nhau. Một phi hành gia Apollo 15 đã làm thử ngay trên truyền hình trực tiếp.",
    },
  },
  coReadPrompts: {
    en: ["What would breakfast be like if gravity were as weak as on the Moon?", "Which game or sport would be the most fun in low gravity?"],
    vi: ["Nếu lực hấp dẫn yếu như trên Mặt Trăng, bữa sáng nhà mình sẽ thế nào?", "Trò chơi hay môn thể thao nào vui nhất khi người ta nhẹ bẫng?"],
  },
  content: {
    en: {
      kids: {
        title: "What is gravity?",
        dek: "Gravity is an invisible pull. It keeps your feet on the ground and the Moon near Earth.",
        body: "Jump up! What brings you back down? Gravity does. Gravity is a pull between things. Everything has it, even you and your shoes. But small things pull so weakly that you never notice.\n\nEarth is huge, so its pull is strong. It holds you, the sea and the air. It holds the Moon too! The Moon is smaller and has much less stuff inside, so its pull is weaker. On the Moon you would feel very light, and you could jump much higher.",
        keyTakeaways: ["Gravity is a pull between all things.", "More stuff means a stronger pull.", "The Moon pulls you more weakly than Earth does."],
        didYouKnow: "You pull on Earth exactly as hard as Earth pulls on you. Earth is just too heavy to notice!",
        quiz: {
          question: "Why can you jump higher on the Moon?",
          choices: ["The ground is bouncy", "The Moon pulls more weakly", "Moon shoes have springs"],
          correctIndex: 1,
          explanation: "The Moon has much less stuff than Earth, so its pull is only about one sixth as strong.",
        },
        previewQuestion: "What pulls you back when you jump?",
        tryAtHome: {
          title: "The great drop race",
          materials: ["A small ball", "A crumpled paper ball", "A flat sheet of paper", "A soft rug"],
          steps: [
            "Hold the ball and the paper ball at the same height. Let go of both together. Which lands first?",
            "They land almost together! Heavy things do not fall much faster.",
            "Now drop the flat sheet and the paper ball. Air pushes on the flat sheet and slows it down.",
          ],
        },
      },
      explorer: {
        title: "The pull that shapes the universe",
        dek: "Mass makes gravity stronger, distance makes it weaker, and the two together explain a lot.",
        body: "Gravity is an attraction between any two things that have mass. Two rules control its strength. More mass means more pull. More distance means less pull, and it drops quickly: twice as far away is four times weaker.\n\nThat gives some surprises. Saturn has 95 times Earth's mass, but it is over nine times as wide. At its cloud tops you are so far from the center that you would weigh a little less than on Earth. If Earth shrank to half its width and kept its mass, you would weigh four times as much!\n\nMass and weight are different. Your mass stays the same everywhere. Your weight depends on where you stand.\n\nGravity also rules space. It keeps planets around the Sun and pulls dust together into new stars. The space station feels it too. The station keeps falling toward Earth, but it moves sideways at 28,000 kilometers per hour, so it keeps missing the ground. That is an orbit.",
        keyTakeaways: ["Gravity grows with mass and shrinks quickly with distance.", "Mass stays the same, but weight changes from world to world.", "An orbit is falling around something without hitting it."],
        didYouKnow: "Gravity is not equal all over Earth. It is slightly stronger where there is more mass underground, and spacecraft have mapped the differences.",
        quiz: {
          question: "You travel to the Moon. What changes?",
          choices: ["Your mass", "Both your mass and your weight", "Your weight"],
          correctIndex: 2,
          explanation: "You are made of the same amount of stuff, but the Moon pulls on it more weakly.",
        },
        previewQuestion: "How could a giant planet pull on you less than Earth does?",
        tryAtHome: {
          title: "Weightless water",
          materials: ["An empty plastic bottle with a small hole near the bottom", "Water", "A place outdoors that can get wet", "A grown-up"],
          steps: [
            "Ask a grown-up to make the hole. Cover it with a finger and fill the bottle with water. Leave the cap off.",
            "Hold the bottle up and uncover the hole. Water squirts out.",
            "Now let the bottle drop and watch the hole closely, or film it in slow motion.",
            "While it falls, the squirting stops! The bottle and the water fall together, just like astronauts and their station.",
          ],
        },
      },
      adult: {
        title: "Gravity, from falling apples to floating astronauts",
        dek: "One simple law explains weight, tides and orbits. Most of our wrong ideas about it come from air and from orbit.",
        body: "Isaac Newton's insight, more than 300 years ago, was that the force which drops an apple also holds the Moon. Every mass attracts every other. The force grows with both masses and falls with the square of the distance between their centers. On the surface of a round world, that makes your weight depend on two things: the world's mass and its radius.\n\nThe balance gives unexpected results. Jupiter has 318 times Earth's mass, yet gravity at its cloud tops is only about 2.4 times ours. Saturn, with 95 Earth masses, comes out slightly below Earth. Mars pulls with 38 percent of our gravity and the Moon with 17 percent.\n\nTwo everyday impressions mislead us. The first is that heavy things fall faster. Heavier objects are pulled harder, but they are also harder to get moving, and the two effects cancel exactly. Air is what separates a feather from a stone. In 1971 an Apollo 15 astronaut dropped a hammer and a feather on the Moon, and they landed together.\n\nThe second is that gravity ends where space begins. About 400 kilometers up, it still has almost 90 percent of its strength. Astronauts float because they, their station and everything inside fall at the same rate. They also move sideways at around 28,000 kilometers per hour, so the ground curves away as fast as they drop.\n\nNewton could say how strong gravity is, but not how it works. Albert Einstein proposed that mass bends space and time, and that falling objects follow the bend.",
        keyTakeaways: ["Surface gravity depends on both the mass and the radius of a world.", "Without air, all objects fall at the same rate.", "Astronauts in orbit are weightless because they are in free fall."],
        didYouKnow: "Gravity pulls on light as well. Light shining upward becomes very slightly redder as it climbs away from Earth.",
        quiz: {
          question: "Why do astronauts float on the space station?",
          choices: ["They and the station are falling around Earth together", "Gravity stops at 100 kilometers", "The Moon cancels Earth's pull"],
          correctIndex: 0,
          explanation: "Gravity is still strong there. Everything in the station falls at the same rate, so nothing presses on the floor.",
        },
        previewQuestion: "If gravity is still strong in orbit, why does nothing fall to the floor?",
      },
      deep_dive: {
        title: "From inverse squares to curved spacetime",
        dek: "Newton's law still flies spacecraft. Einstein's theory explains what it misses, and even that is probably not the last word.",
        body: "Newton's law is usually written F = Gm₁m₂/r², with G about 6.674 × 10⁻¹¹ m³ kg⁻¹ s⁻². For a round body, the pull outside is the same as if all its mass sat at the center, a result Newton proved himself. Surface gravity is then GM/R². At a fixed mass it rises as the radius shrinks. At a fixed density it grows in proportion to radius. A white dwarf can reach about 100,000 times Earth's gravity, and a neutron star more than 100 billion times.\n\nThe law hides a coincidence. The mass that sets how strongly an object is pulled equals the mass that sets how strongly it resists being accelerated. That is why everything falls alike. The MICROSCOPE satellite compared freely falling test masses in orbit and found no difference down to about one part in 10¹⁵. Einstein took this equality as a clue. If all things fall in the same way whatever they are made of, then falling may be a property of space and time and not of the objects.\n\nGeneral relativity, completed in 1915, made that idea precise. Mass and energy curve spacetime, and freely falling bodies follow the straightest paths available. For weak fields and slow speeds it gives Newton's results. It also predicts new effects. Starlight passing the Sun is deflected by twice the Newtonian amount, which Arthur Eddington's team tested during the eclipse of 1919. Accelerating masses send out ripples, gravitational waves. LIGO detected them directly on 14 September 2015, from two merging black holes about 1.4 billion light-years away.\n\nOpen problems remain at both ends of the scale. Galaxies rotate as if they held far more mass than we can see, and most astronomers attribute this to dark matter. At the smallest scales, gravity is absurdly weak. Between two electrons, the electric repulsion is about 10⁴² times stronger than the gravitational attraction. We also have no tested theory that describes gravity in the language of quantum mechanics, as we have for the other forces.",
        keyTakeaways: ["Surface gravity is GM/R², so a compact body can pull enormously hard.", "The equality of gravitational and inertial mass holds to about one part in 10¹⁵.", "General relativity passes its tests, but no confirmed quantum theory of gravity exists."],
        didYouKnow: "When LIGO caught its first gravitational wave, the merging black holes had turned about three Suns' worth of mass into pure wave energy.",
        quiz: {
          question: "Keep a planet's density fixed and double its radius. What happens to surface gravity?",
          choices: ["It drops to a quarter", "It doubles", "It stays the same"],
          correctIndex: 1,
          explanation: "Mass grows eightfold and R² fourfold, so GM/R² doubles.",
        },
        previewQuestion: "Why did a perfect match between two kinds of mass lead Einstein to a new theory?",
        openQuestions: ["How does gravity work at the scale of quantum particles?", "What is dark matter made of?", "Is the equality of the two kinds of mass exact, or does it fail at some tiny level?"],
      },
    },
    vi: {
      kids: {
        title: "Lực hấp dẫn là gì?",
        dek: "Đó là lực hút vô hình giữ chân bạn trên mặt đất và giữ Mặt Trăng ở gần Trái Đất.",
        body: "Nhảy lên nào! Điều gì kéo bạn rơi trở xuống? Đó là lực hấp dẫn, lực hút giữa các vật. Vật nào cũng có lực hút, kể cả bạn và đôi giày của bạn. Nhưng vật nhỏ hút yếu đến mức bạn chẳng bao giờ nhận ra.\n\nTrái Đất khổng lồ nên lực hút của nó rất mạnh. Nó giữ lấy bạn, nước biển và cả không khí. Nó còn giữ được Mặt Trăng nữa! Mặt Trăng nhỏ hơn và có ít vật chất hơn nhiều, nên hút yếu hơn. Lên đó bạn sẽ thấy mình nhẹ bẫng, và có thể nhảy cao hơn hẳn.",
        keyTakeaways: ["Lực hấp dẫn là lực hút giữa mọi vật.", "Càng nhiều vật chất thì hút càng mạnh.", "Mặt Trăng hút bạn yếu hơn Trái Đất."],
        didYouKnow: "Bạn hút Trái Đất mạnh đúng bằng Trái Đất hút bạn. Chỉ là Trái Đất quá nặng nên chẳng nhúc nhích gì!",
        quiz: {
          question: "Vì sao trên Mặt Trăng bạn nhảy được cao hơn?",
          choices: ["Vì mặt đất ở đó nhún nhảy", "Vì Mặt Trăng hút yếu hơn", "Vì giày có gắn lò xo"],
          correctIndex: 1,
          explanation: "Mặt Trăng có ít vật chất hơn Trái Đất nhiều, nên lực hút chỉ bằng khoảng một phần sáu.",
        },
        previewQuestion: "Điều gì kéo bạn xuống khi bạn nhảy lên?",
        tryAtHome: {
          title: "Cuộc đua rơi",
          materials: ["Một quả bóng nhỏ", "Một viên giấy vo tròn", "Một tờ giấy phẳng", "Tấm thảm mềm"],
          steps: [
            "Giơ quả bóng và viên giấy ở cùng độ cao rồi thả cùng lúc. Cái nào chạm đất trước?",
            "Chúng chạm đất gần như cùng lúc! Vật nặng không rơi nhanh hơn bao nhiêu.",
            "Giờ thả tờ giấy phẳng và viên giấy vo tròn. Không khí cản tờ giấy phẳng nên nó rơi chậm lại.",
          ],
        },
      },
      explorer: {
        title: "Lực hút tạo hình cho vũ trụ",
        dek: "Khối lượng làm lực hấp dẫn mạnh lên, khoảng cách làm nó yếu đi, và hai điều ấy giải thích được rất nhiều chuyện.",
        body: "Lực hấp dẫn là lực hút giữa hai vật bất kỳ có khối lượng. Độ mạnh của nó theo hai quy tắc. Khối lượng càng lớn thì hút càng mạnh. Khoảng cách càng xa thì hút càng yếu, và yếu đi rất nhanh: xa gấp đôi thì yếu đi bốn lần.\n\nTừ đó có những điều bất ngờ. Sao Thổ nặng gấp 95 lần Trái Đất, nhưng bề rộng cũng gấp hơn chín lần Trái Đất. Ở đỉnh các đám mây của nó, bạn cách tâm xa đến mức trọng lượng của bạn còn nhỏ hơn ở Trái Đất một chút. Còn nếu Trái Đất co lại một nửa bề rộng mà vẫn giữ nguyên khối lượng, bạn sẽ nặng gấp bốn lần!\n\nKhối lượng và trọng lượng là hai thứ khác nhau. Khối lượng của bạn ở đâu cũng vậy. Trọng lượng thì tùy nơi bạn đứng.\n\nLực hấp dẫn còn cai quản cả vũ trụ. Nó giữ các hành tinh quanh Mặt Trời và gom bụi khí thành những ngôi sao mới. Trạm vũ trụ cũng chịu lực này. Trạm luôn rơi về phía Trái Đất, nhưng lại bay ngang với tốc độ 28.000 km mỗi giờ, nên cứ rơi trượt mãi mà không chạm đất. Đó chính là quỹ đạo.",
        keyTakeaways: ["Lực hấp dẫn tăng theo khối lượng và giảm nhanh theo khoảng cách.", "Khối lượng không đổi, còn trọng lượng thay đổi theo từng thiên thể.", "Bay trên quỹ đạo là rơi vòng quanh một vật mà không chạm vào nó."],
        didYouKnow: "Lực hấp dẫn trên Trái Đất không đều nhau. Nơi nào dưới lòng đất có nhiều khối lượng hơn thì hút mạnh hơn một chút, và tàu vũ trụ đã vẽ được bản đồ khác biệt này.",
        quiz: {
          question: "Khi bạn lên Mặt Trăng, điều gì thay đổi?",
          choices: ["Khối lượng của bạn", "Cả khối lượng và trọng lượng", "Trọng lượng của bạn"],
          correctIndex: 2,
          explanation: "Lượng chất trong cơ thể bạn vẫn thế, chỉ có Mặt Trăng hút bạn yếu hơn.",
        },
        previewQuestion: "Làm sao một hành tinh khổng lồ lại hút bạn yếu hơn Trái Đất?",
        tryAtHome: {
          title: "Dòng nước không trọng lượng",
          materials: ["Một chai nhựa rỗng có lỗ nhỏ gần đáy", "Nước", "Chỗ ngoài trời không sợ ướt", "Một người lớn"],
          steps: [
            "Nhờ người lớn đục lỗ. Bịt lỗ bằng ngón tay rồi đổ đầy nước vào chai. Không đậy nắp.",
            "Giơ chai lên và bỏ ngón tay ra. Nước phun ra ngoài.",
            "Giờ thả chai rơi và nhìn kỹ chỗ lỗ, hoặc quay phim chậm.",
            "Trong lúc rơi, nước ngừng phun! Chai và nước rơi cùng nhau, giống hệt phi hành gia và trạm vũ trụ.",
          ],
        },
      },
      adult: {
        title: "Lực hấp dẫn, từ quả táo rơi đến phi hành gia lơ lửng",
        dek: "Một định luật đơn giản giải thích được trọng lượng, thủy triều và quỹ đạo. Phần lớn hiểu lầm của ta bắt nguồn từ không khí và từ các chuyến bay quỹ đạo.",
        body: "Hơn 300 năm trước, Isaac Newton nhận ra rằng lực làm quả táo rơi cũng chính là lực giữ Mặt Trăng. Mọi vật có khối lượng đều hút nhau. Lực này tăng theo khối lượng của cả hai vật và giảm theo bình phương khoảng cách giữa hai tâm. Vì vậy, trên bề mặt một thiên thể tròn, trọng lượng của bạn phụ thuộc vào hai điều: khối lượng và bán kính của thiên thể đó.\n\nHai yếu tố ấy bù trừ nhau và cho kết quả bất ngờ. Sao Mộc nặng gấp 318 lần Trái Đất, nhưng lực hút ở đỉnh mây chỉ mạnh gấp khoảng 2,4 lần. Sao Thổ nặng bằng 95 Trái Đất lại hút yếu hơn Trái Đất đôi chút. Lực hút trên Sao Hỏa bằng 38% và trên Mặt Trăng bằng 17% so với ở đây.\n\nCó hai ấn tượng thường ngày khiến ta hiểu sai. Thứ nhất là vật nặng rơi nhanh hơn. Vật nặng đúng là bị hút mạnh hơn, nhưng cũng khó tăng tốc hơn, và hai điều này triệt tiêu nhau hoàn toàn. Chính không khí làm chiếc lông chim khác với hòn đá. Năm 1971, một phi hành gia Apollo 15 thả búa và lông chim trên Mặt Trăng, và chúng chạm đất cùng lúc.\n\nThứ hai là lực hấp dẫn hết khi ra tới vũ trụ. Ở độ cao khoảng 400 km, nó vẫn còn gần 90% độ mạnh. Phi hành gia lơ lửng vì họ, con tàu và mọi thứ bên trong cùng rơi như nhau. Họ đồng thời bay ngang với tốc độ khoảng 28.000 km mỗi giờ, nên mặt đất cong đi cũng nhanh như họ rơi xuống.\n\nNewton tính được lực hấp dẫn mạnh bao nhiêu nhưng không nói được nó hoạt động ra sao. Albert Einstein đề xuất rằng khối lượng làm cong không gian và thời gian, còn các vật rơi thì đi theo độ cong ấy.",
        keyTakeaways: ["Lực hút ở bề mặt phụ thuộc cả vào khối lượng lẫn bán kính của thiên thể.", "Khi không có không khí, mọi vật rơi như nhau.", "Phi hành gia trên quỹ đạo không trọng lượng vì đang rơi tự do."],
        didYouKnow: "Lực hấp dẫn kéo cả ánh sáng. Ánh sáng chiếu thẳng lên trời sẽ ngả đỏ một chút xíu khi rời xa Trái Đất.",
        quiz: {
          question: "Vì sao phi hành gia lơ lửng trên trạm vũ trụ?",
          choices: ["Vì họ và trạm cùng rơi vòng quanh Trái Đất", "Vì lực hấp dẫn dừng lại ở độ cao 100 km", "Vì Mặt Trăng triệt tiêu lực hút của Trái Đất"],
          correctIndex: 0,
          explanation: "Ở đó lực hấp dẫn vẫn mạnh. Mọi thứ trong trạm rơi như nhau nên không vật nào đè lên sàn.",
        },
        previewQuestion: "Nếu trên quỹ đạo lực hấp dẫn vẫn mạnh, vì sao không có gì rơi xuống sàn?",
      },
      deep_dive: {
        title: "Từ nghịch đảo bình phương đến không-thời gian cong",
        dek: "Định luật Newton đến nay vẫn dẫn đường cho tàu vũ trụ. Lý thuyết của Einstein giải thích phần còn thiếu, và có lẽ đó cũng chưa phải lời cuối.",
        body: "Định luật Newton thường được viết là F = Gm₁m₂/r², với G khoảng 6,674 × 10⁻¹¹ m³ kg⁻¹ s⁻². Với một thiên thể tròn, lực hút ở bên ngoài giống hệt như khi toàn bộ khối lượng dồn vào tâm, điều mà chính Newton đã chứng minh. Gia tốc trọng trường ở bề mặt khi đó là GM/R². Nếu giữ nguyên khối lượng, nó tăng khi bán kính giảm. Nếu giữ nguyên khối lượng riêng, nó tỉ lệ thuận với bán kính. Một sao lùn trắng có thể hút mạnh gấp khoảng 100.000 lần Trái Đất, còn sao neutron thì gấp hơn 100 tỉ lần.\n\nĐịnh luật này ẩn chứa một sự trùng hợp. Khối lượng quyết định vật bị hút mạnh bao nhiêu lại đúng bằng khối lượng quyết định vật khó tăng tốc bao nhiêu. Vì thế mọi vật rơi như nhau. Vệ tinh MICROSCOPE so sánh các khối thử rơi tự do trên quỹ đạo và không thấy khác biệt nào tới mức khoảng một phần 10¹⁵. Einstein coi sự bằng nhau ấy là một manh mối. Nếu mọi vật rơi như nhau bất kể làm từ chất gì, thì có lẽ rơi là tính chất của không gian và thời gian chứ không phải của các vật.\n\nThuyết tương đối rộng, hoàn thành năm 1915, đã phát biểu ý tưởng đó thật chính xác. Khối lượng và năng lượng làm cong không-thời gian, còn vật rơi tự do đi theo con đường thẳng nhất có thể. Khi trường yếu và tốc độ nhỏ, thuyết này cho lại kết quả của Newton. Nó cũng dự đoán những hiệu ứng mới. Ánh sao đi sát Mặt Trời bị lệch gấp đôi so với tính toán kiểu Newton, điều mà nhóm của Arthur Eddington đã kiểm tra trong kỳ nhật thực năm 1919. Những vật có khối lượng khi chuyển động có gia tốc sẽ phát ra những gợn sóng gọi là sóng hấp dẫn. LIGO phát hiện trực tiếp sóng này ngày 14 tháng 9 năm 2015, từ hai hố đen sáp nhập cách ta khoảng 1,4 tỉ năm ánh sáng.\n\nVẫn còn những câu hỏi mở ở cả hai đầu thang kích thước. Các thiên hà quay như thể chứa nhiều khối lượng hơn hẳn những gì ta thấy, và phần lớn giới thiên văn cho rằng đó là do vật chất tối. Ở thang nhỏ nhất, lực hấp dẫn yếu đến khó tin. Giữa hai electron, lực đẩy điện mạnh hơn lực hấp dẫn khoảng 10⁴² lần. Ta cũng chưa có lý thuyết nào đã được kiểm chứng để mô tả lực hấp dẫn bằng ngôn ngữ của cơ học lượng tử, như đã có với các lực khác.",
        keyTakeaways: ["Gia tốc trọng trường ở bề mặt là GM/R², nên một thiên thể đặc và nhỏ có thể hút cực mạnh.", "Khối lượng hấp dẫn và khối lượng quán tính bằng nhau tới mức khoảng một phần 10¹⁵.", "Thuyết tương đối rộng vượt qua các phép thử, nhưng chưa có lý thuyết lượng tử nào về hấp dẫn được xác nhận."],
        didYouKnow: "Khi LIGO bắt được sóng hấp dẫn đầu tiên, hai hố đen sáp nhập đã biến khối lượng bằng khoảng ba Mặt Trời thành năng lượng sóng.",
        quiz: {
          question: "Giữ nguyên khối lượng riêng của một hành tinh và tăng gấp đôi bán kính. Gia tốc trọng trường ở bề mặt thay đổi thế nào?",
          choices: ["Giảm còn một phần tư", "Tăng gấp đôi", "Không đổi"],
          correctIndex: 1,
          explanation: "Khối lượng tăng tám lần còn R² tăng bốn lần, nên GM/R² tăng gấp đôi.",
        },
        previewQuestion: "Vì sao sự trùng khớp giữa hai loại khối lượng lại dẫn Einstein tới một lý thuyết mới?",
        openQuestions: ["Lực hấp dẫn hoạt động thế nào ở cấp độ các hạt lượng tử?", "Vật chất tối được tạo nên từ gì?", "Hai loại khối lượng bằng nhau tuyệt đối, hay sai lệch ở một mức cực nhỏ nào đó?"],
      },
    },
  },
});
