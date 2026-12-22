import { defineTopic, svg } from "../../define.ts";

export const livingOnTheSpaceStation = defineTopic({
  slug: "living-on-the-space-station",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="200" fill="#DCE6F2"/><path d="M0 0 H320 V24 H0 Z" fill="#B9C9DD"/><path d="M0 176 H320 V200 H0 Z" fill="#A7B8CF"/>
     <path d="M80 24 V176 M240 24 V176" stroke="#C2D0E2" stroke-width="3"/>
     <g fill="#FFF6D6"><rect x="24" y="8" width="44" height="7" rx="3.500"/><rect x="138" y="8" width="44" height="7" rx="3.500"/><rect x="252" y="8" width="44" height="7" rx="3.500"/></g>
     <path d="M10 186 H70 M120 186 H200 M250 186 H310" stroke="#3E6FB0" stroke-width="5" stroke-linecap="round"/>
     <circle cx="160" cy="92" r="60" fill="#8396B0"/><circle cx="160" cy="92" r="52" fill="#0B1030"/>
     <g fill="#fff"><circle cx="128" cy="62" r="1.300"/><circle cx="150" cy="50" r="1.500"/><circle cx="182" cy="56" r="1.200"/><circle cx="196" cy="74" r="1.400"/><circle cx="120" cy="80" r="1.200"/></g>
     <path d="M109 102 Q160 66 211 102 A52 52 0 0 1 109 102 Z" fill="#2E86DE"/><path d="M109 102 Q160 66 211 102" stroke="#9BD7FF" stroke-width="3" fill="none"/>
     <path d="M130 98 q14 -10 26 -4 q8 8 -4 14 q-8 10 -16 4 q-8 -6 -6 -14 Z M174 112 q14 -6 20 2 q-4 12 -16 14 q-10 -6 -4 -16 Z" fill="#58B368"/><path d="M118 116 q14 -5 24 0 M160 98 q12 -5 22 0 M146 130 q12 -4 22 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <g fill="#5F738F"><circle cx="160" cy="36" r="2.500"/><circle cx="160" cy="148" r="2.500"/><circle cx="104" cy="92" r="2.500"/><circle cx="216" cy="92" r="2.500"/><circle cx="120" cy="52" r="2.500"/><circle cx="200" cy="52" r="2.500"/><circle cx="120" cy="132" r="2.500"/><circle cx="200" cy="132" r="2.500"/></g>
     <g transform="translate(42 98)"><rect x="-21" y="-52" width="42" height="104" rx="18" fill="#3D5A80"/><rect x="-16" y="-12" width="32" height="60" rx="13" fill="#5B7DB1"/><path d="M0 -10 V44" stroke="#DCE6F2" stroke-width="2" stroke-dasharray="3 3"/><circle cy="-28" r="13" fill="#E8B58C"/><path d="M-13 -29 Q-14 -45 0 -44 Q14 -45 13 -28 Q4 -38 -13 -29 Z" fill="#2B2D42"/><path d="M-7 -27 q3 2.500 5 0 M3 -27 q3 2.500 5 0 M-3 -20 q3 2 6 0" stroke="#2B2D42" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M-26 0 H26 M-26 28 H26" stroke="#EF476F" stroke-width="4" stroke-linecap="round"/></g>
     <g transform="translate(236 126) rotate(-24)">
       <path d="M-14 14 Q-34 18 -38 34 M-6 20 Q-10 36 -26 42" stroke="#3E6FB0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-39 34 l-6 4 M-27 42 l-7 3" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
       <rect x="-18" y="-16" width="34" height="38" rx="13" fill="#F77F00"/><path d="M12 -6 Q30 -8 34 -24 M-14 -6 Q-30 -10 -30 -26" stroke="#F77F00" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="35" cy="-27" r="5" fill="#D9A06F"/><circle cx="-30" cy="-29" r="5" fill="#D9A06F"/>
       <circle cy="-30" r="15" fill="#D9A06F"/><path d="M-15 -30 Q-22 -52 -6 -50 Q2 -62 10 -50 Q24 -50 15 -28 Q6 -40 -15 -30 Z" fill="#3A2418"/><circle cx="-4" cy="-28" r="1.800" fill="#1D2338"/><circle cx="6" cy="-28" r="1.800" fill="#1D2338"/><path d="M-4 -22 q5 5 10 0" stroke="#1D2338" stroke-width="1.800" fill="none" stroke-linecap="round"/><rect x="-6" y="-8" width="10" height="7" rx="1.500" fill="#fff"/>
     </g>
     <g transform="translate(292 78) rotate(18)"><rect x="-5" y="-17" width="10" height="28" rx="3" fill="#06D6A0"/><path d="M0 -17 v-8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
     <g fill="#74C0FC"><circle cx="286" cy="44" r="6"/><circle cx="300" cy="50" r="3.500"/><circle cx="276" cy="54" r="2.500"/></g><circle cx="284" cy="42" r="2" fill="#fff"/>
     <g transform="translate(92 158) rotate(-30)"><ellipse rx="6" ry="4.500" cx="-10" fill="#8D99AE"/><path d="M-5 0 H16" stroke="#8D99AE" stroke-width="3" stroke-linecap="round"/></g>
     <g transform="translate(94 42)"><path d="M0 -8 L9 0 L0 8 L-9 0 Z" fill="#F6C453"/><path d="M-9 0 l-6 -5 v10 Z M9 0 l6 -5 v10 Z" fill="#F4A261"/></g>`,
    "#DCE6F2",
  ),
  relatedSlugs: ["what-is-gravity", "how-do-rockets-launch", "how-muscles-get-strong"],
  vocabulary: [
    {
      id: "orbit",
      term: { en: "orbit", vi: "quỹ đạo" },
      explanation: {
        en: "The path of an object going around a larger one, such as the station around Earth.",
        vi: "Đường đi của một vật quanh một vật lớn hơn, như trạm vũ trụ đi quanh Trái Đất.",
      },
    },
    {
      id: "microgravity",
      term: { en: "microgravity", vi: "vi trọng lực" },
      explanation: {
        en: "The condition in which people and things seem to have no weight because they are all falling together.",
        vi: "Trạng thái mà người và đồ vật dường như không có trọng lượng, vì tất cả đang cùng rơi với nhau.",
      },
    },
    {
      id: "module",
      term: { en: "module", vi: "mô-đun" },
      explanation: {
        en: "One of the room-like sections that were joined together to build the station.",
        vi: "Một khoang giống căn phòng. Nhiều khoang ghép lại thành trạm vũ trụ.",
      },
    },
    {
      id: "life-support",
      term: { en: "life support", vi: "hệ thống hỗ trợ sự sống" },
      explanation: {
        en: "Machines that keep air breathable, clean the water and hold the temperature steady.",
        vi: "Các máy móc giữ cho không khí thở được, làm sạch nước và giữ nhiệt độ ổn định.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Astronauts float because there is no gravity in space.",
      reality: "At the station's height, gravity is still about 90 percent as strong as on the ground. Astronauts float because they and the station are falling around Earth together.",
    },
    vi: {
      myth: "Phi hành gia lơ lửng vì trong vũ trụ không có trọng lực.",
      reality: "Ở độ cao của trạm, trọng lực vẫn mạnh bằng khoảng 90% so với mặt đất. Phi hành gia lơ lửng vì họ và trạm đang cùng rơi vòng quanh Trái Đất.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how many sunrises does the station pass in one day?",
      choices: ["1", "About 4", "About 16"],
      correctIndex: 2,
      explanation: "It circles Earth in about 90 minutes, so the Sun comes up about 16 times in 24 hours.",
    },
    vi: {
      question: "Đoán trước nhé: mỗi ngày trạm vũ trụ gặp bao nhiêu lần bình minh?",
      choices: ["1 lần", "Khoảng 4 lần", "Khoảng 16 lần"],
      correctIndex: 2,
      explanation: "Trạm bay một vòng quanh Trái Đất hết khoảng 90 phút, nên trong 24 giờ Mặt Trời mọc chừng 16 lần.",
    },
  },
  coReadPrompts: {
    en: [
      "Which part of your day would be the most fun without falling? Which would be the hardest?",
      "What would you miss most if you lived on the station for six months?",
      "People from many countries live there together. What rules would help everyone get along?",
    ],
    vi: [
      "Nếu mọi thứ đều lơ lửng, việc nào trong ngày của con sẽ vui nhất? Việc nào khó nhất?",
      "Sống trên trạm sáu tháng, con sẽ nhớ điều gì nhất?",
      "Người từ nhiều nước cùng sống ở đó. Theo con, cần có quy tắc gì để mọi người hòa thuận?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Living on the space station",
        dek: "High above Earth is a home where nobody can drop anything.",
        body: "The International Space Station flies around Earth very fast. People have lived there since the year 2000. Inside, everyone floats!\n\nFloating changes everything. Astronauts sleep in bags tied to the wall, so they don't drift away. They clip or stick things down. There is no shower, so they wash with wet towels. The toilet uses a fan to pull everything in.\n\nFloating makes muscles lazy, so astronauts exercise for about two hours every day. And in their free time? They love looking out of the window at Earth.",
        keyTakeaways: ["People live on a station that flies around Earth.", "Everything floats, so things must be tied, stuck or sucked down.", "Astronauts exercise every day to stay strong."],
        didYouKnow: "There is no washing machine on the station. Astronauts wear clothes for a few days and then throw them away.",
        quiz: {
          question: "Why do astronauts tie their sleeping bags to the wall?",
          choices: ["To keep warm", "So they don't drift away", "To hide from the Sun"],
          correctIndex: 1,
          explanation: "A sleeping astronaut would float about and bump into things.",
        },
        previewQuestion: "Guess: how do you sleep when there is no down?",
        tryAtHome: {
          title: "Pack for space",
          materials: ["A small box", "Some of your things", "Sticky tape or a hair tie"],
          steps: [
            "Choose five things you would take to the station.",
            "Check each one. Would it make crumbs, spill or float away?",
            "Find a way to hold each thing in place with tape or a hair tie.",
            "Turn the box upside down with a grown-up. Did anything fall?",
          ],
        },
      },
      explorer: {
        title: "A day in a falling house",
        dek: "The station falls around Earth without ever landing, and that turns daily life upside down.",
        body: "The International Space Station flies about 400 kilometers up, at around 28,000 kilometers per hour. Gravity still pulls on it. But it moves sideways so fast that, as it falls, Earth's surface curves away below. It keeps falling and never lands. Everyone inside falls with it, so they float.\n\nA day begins with an alarm clock, because the Sun rises about 16 times in 24 hours. Astronauts sleep beside a fan. Without moving air, the carbon dioxide they breathe out could gather around their heads.\n\nSoup and drinks come in bags with straws. Crumbs are trouble, because they can float into eyes and machines. In between meals the crew runs experiments, fixes equipment and exercises for about two hours, strapped to the machines.\n\nNearly all water is used again. Machines collect it from breath, sweat and urine, and clean it until it is safe to drink.",
        keyTakeaways: ["The station is always falling around Earth, so the people inside float.", "Moving air replaces the work that gravity does at home.", "Almost all the water on board is recycled."],
        didYouKnow: "The station is 109 meters from end to end, about as long as a football field.",
        quiz: {
          question: "What keeps the station from hitting the ground?",
          choices: ["It moves sideways so fast that Earth curves away below it", "There is no gravity up there", "Its engines push up all the time"],
          correctIndex: 0,
          explanation: "It really is falling, but its sideways speed makes it fall around Earth instead of onto it.",
        },
        previewQuestion: "If gravity still pulls on the station, why does everything inside float?",
        tryAtHome: {
          title: "See weightless water",
          materials: ["A paper cup", "Water", "A pencil", "A place outdoors that can get wet"],
          steps: [
            "Ask a grown-up to poke a small hole near the bottom of the cup.",
            "Cover the hole with a finger, fill the cup with water, and hold it high.",
            "Take your finger away and watch the water squirt out.",
            "Now drop the cup. While it falls, the water stops coming out! Cup and water fall together, just like the station and its crew.",
          ],
        },
      },
      adult: {
        title: "Housekeeping in free fall",
        dek: "Life on the space station shows how many household jobs gravity does for us without being asked.",
        body: "The International Space Station has been lived in without a break since November 2000. It has about as much room as a six-bedroom house. It circles Earth every 90 minutes or so, at a height where gravity is still about 90 percent as strong as on the ground. The crew floats because the station and everything in it are in free fall together.\n\nTake away weight and small jobs become puzzles. Warm air does not rise, so fans run all the time, and a sleeper in a poorly aired corner could wake with a headache from their own carbon dioxide. Toilets rely on air flow. Hair clippers come with a vacuum. Water does not run off but clings to skin, so people wash with damp towels.\n\nThe body adapts as well, not always helpfully. Fluid shifts toward the head and causes a stuffy nose. Without precautions, weight-bearing bones lose roughly 1 percent of their density each month, and muscles shrink. About two hours of daily exercise, on a treadmill, a bicycle and a resistance machine, slows the loss.\n\nSupplies are costly to launch, so the station recycles. Urine, sweat and breath moisture go back into the water system. In a recent demonstration, the American side recovered 98 percent of the water, which is the level that long missions would need. Oxygen can be made by splitting water with electricity.\n\nOff duty, crews write home, share meals and watch Earth go by. Shared meals matter. Research on isolated crews links good, varied food to better morale.",
        keyTakeaways: ["Free fall, not missing gravity, makes the crew float.", "Fans, straps and suction replace the jobs that weight does at home.", "Exercise and recycling are what make long stays possible."],
        didYouKnow: "Microgravity dulls the sense of taste, so spicy food is a favorite with many crews.",
        quiz: {
          question: "Why must fans run all the time on the station?",
          choices: ["To push the station along", "To make the crew sleepy", "Because used air would collect in one place"],
          correctIndex: 2,
          explanation: "Warm breath does not rise in free fall, so exhaled carbon dioxide can form a bubble around a sleeper.",
        },
        previewQuestion: "Which jobs at home does gravity do for you without your noticing?",
      },
      deep_dive: {
        title: "Free fall as a place to live and a laboratory",
        dek: "Orbit removes weight but not mass, and both bodies and machines have to be designed around that.",
        body: "At a height of 400 kilometers, Earth's gravity is about 89 percent of its value at the surface. The station's speed, roughly 7.7 kilometers per second, bends its fall into a near circle. Inside, objects have no weight pressing on a floor. They are not in perfect weightlessness, though. Thin air drags on the station, and gravity differs slightly from one end to the other. Vibrations from crew and machines add more. This is why the usual term is microgravity.\n\nMass does not go away. A crate that weighs nothing still resists being pushed and still has to be stopped. Astronauts who move heavy equipment work against inertia, often from awkward positions, and it can be exhausting.\n\nFluids behave strangely. On the ground, buoyancy drives convection: warm air rises and cool air sinks. In orbit that mostly stops, and surface tension takes over. Cooling electronics, clearing carbon dioxide and collecting urine all need forced flow. Engineers must design for bubbles that do not rise and drops that do not fall.\n\nIn the body, bone is broken down and rebuilt all the time, and mechanical load guides the balance. Without load, breakdown gets ahead. Weight-bearing bones lose around 1 percent of density a month without countermeasures. Crews follow a program of resistance and aerobic exercise for an average of two hours a day, and one study asks whether the treadmill could be left out to save room on future spacecraft.\n\nWater shows how far recycling has come. The station's system collects cabin moisture and distills urine. For years its total recovery stood at 93 to 94 percent, because the leftover brine still held water. A brine processor raised the figure to 98 percent in tests. The step sounds small, but losses fall by about two thirds. A crew bound for Mars could not count on regular deliveries, so this matters a great deal.\n\nThe station is also a test of cooperation. Five space agencies representing 15 countries operate it. Schedules follow a single time zone, meals are shared, and an international crew solves problems with whatever is on board.",
        keyTakeaways: ["Microgravity removes weight, while mass and inertia remain.", "Without buoyancy, air and liquids need fans, pumps and surface-tension designs.", "Raising water recovery from 94 to 98 percent cuts losses by about two thirds."],
        didYouKnow: "The station's eight large solar arrays provide 75 to 90 kilowatts of power.",
        quiz: {
          question: "Why is a \"weightless\" crate still hard to stop?",
          choices: ["Its mass, and so its inertia, has not changed", "Air pushes it from behind", "Gravity grows stronger inside the station"],
          correctIndex: 0,
          explanation: "Inertia depends on mass. A moving crate keeps moving until a force stops it.",
        },
        previewQuestion: "What stays the same when weight disappears?",
        openQuestions: [
          "What is the least exercise that protects bone and muscle on a trip to Mars?",
          "Would the weaker gravity of the Moon or Mars be enough to keep bones healthy?",
          "Can life support run for years without spare parts from Earth?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Sống trên trạm vũ trụ",
        dek: "Tít trên cao có một ngôi nhà mà không ai đánh rơi được thứ gì.",
        body: "Trạm Vũ trụ Quốc tế bay rất nhanh quanh Trái Đất. Từ năm 2000 đến nay, lúc nào cũng có người sống ở đó. Bên trong, ai cũng lơ lửng!\n\nLơ lửng thì mọi việc đều khác. Phi hành gia ngủ trong chiếc túi buộc vào tường để khỏi trôi đi. Đồ đạc phải kẹp hoặc dán lại. Không có vòi sen, nên họ lau người bằng khăn ướt. Bồn cầu thì dùng quạt để hút mọi thứ vào.\n\nLơ lửng mãi thì cơ bắp lười đi, nên ngày nào họ cũng tập thể dục khoảng hai giờ. Còn lúc rảnh? Họ thích nhất là ngắm Trái Đất qua cửa sổ.",
        keyTakeaways: ["Có người sống trên trạm bay quanh Trái Đất.", "Mọi thứ đều lơ lửng, nên phải buộc, dán hoặc hút lại.", "Phi hành gia tập thể dục mỗi ngày để giữ sức khỏe."],
        didYouKnow: "Trên trạm không có máy giặt. Phi hành gia mặc quần áo vài ngày rồi bỏ đi.",
        quiz: {
          question: "Vì sao phi hành gia buộc túi ngủ vào tường?",
          choices: ["Để cho ấm", "Để khỏi trôi đi mất", "Để trốn Mặt Trời"],
          correctIndex: 1,
          explanation: "Nếu không buộc, người đang ngủ sẽ trôi lung tung và va vào đồ đạc.",
        },
        previewQuestion: "Đoán xem: không có trên dưới thì ngủ kiểu gì?",
        tryAtHome: {
          title: "Xếp hành lý lên vũ trụ",
          materials: ["Một chiếc hộp nhỏ", "Vài món đồ của bạn", "Băng dính hoặc dây buộc tóc"],
          steps: [
            "Chọn năm món đồ bạn muốn mang lên trạm.",
            "Xem từng món: nó có rơi vụn, đổ nước hay trôi mất không?",
            "Dùng băng dính hoặc dây buộc tóc để giữ từng món tại chỗ.",
            "Cùng người lớn úp ngược chiếc hộp. Có món nào rơi ra không?",
          ],
        },
      },
      explorer: {
        title: "Một ngày trong ngôi nhà đang rơi",
        dek: "Trạm vũ trụ cứ rơi quanh Trái Đất mà không bao giờ chạm đất, và điều đó làm cuộc sống đảo lộn hết cả.",
        body: "Trạm Vũ trụ Quốc tế bay ở độ cao khoảng 400 kilômét, với tốc độ chừng 28.000 kilômét mỗi giờ. Trọng lực vẫn kéo nó xuống. Nhưng trạm lao ngang nhanh đến mức nó rơi tới đâu thì mặt đất cong đi tới đó. Thế là trạm rơi mãi mà không chạm đất. Mọi người bên trong cùng rơi theo, nên họ lơ lửng.\n\nMột ngày bắt đầu bằng đồng hồ báo thức, vì trong 24 giờ Mặt Trời mọc tới khoảng 16 lần. Phi hành gia ngủ cạnh quạt thông gió. Nếu không khí đứng yên, khí carbon dioxide họ thở ra sẽ quẩn lại quanh đầu.\n\nCanh và nước uống đựng trong túi có ống hút. Vụn bánh rất phiền, vì có thể bay vào mắt và máy móc. Giữa các bữa ăn, phi hành đoàn làm thí nghiệm, sửa thiết bị và tập thể dục khoảng hai giờ, người được buộc vào máy tập.\n\nGần như toàn bộ nước đều được dùng lại. Máy gom nước từ hơi thở, mồ hôi và nước tiểu, rồi lọc sạch đến mức uống được.",
        keyTakeaways: ["Trạm luôn rơi quanh Trái Đất, nên người bên trong lơ lửng.", "Luồng gió làm thay những việc mà ở nhà trọng lực vẫn làm.", "Gần như toàn bộ nước trên trạm được tái sử dụng."],
        didYouKnow: "Trạm dài 109 mét từ đầu này đến đầu kia, xấp xỉ một sân bóng đá.",
        quiz: {
          question: "Vì sao trạm vũ trụ không rơi xuống đất?",
          choices: ["Nó lao ngang nhanh đến mức mặt đất cong đi bên dưới", "Trên đó không có trọng lực", "Động cơ lúc nào cũng đẩy nó lên"],
          correctIndex: 0,
          explanation: "Trạm đang rơi thật, nhưng nhờ lao ngang rất nhanh, nó rơi vòng quanh Trái Đất chứ không rơi xuống đất.",
        },
        previewQuestion: "Trọng lực vẫn kéo trạm, vậy sao mọi thứ bên trong lại lơ lửng?",
        tryAtHome: {
          title: "Xem nước mất trọng lượng",
          materials: ["Một cốc giấy", "Nước", "Một cây bút chì", "Một chỗ ngoài trời không ngại ướt"],
          steps: [
            "Nhờ người lớn chọc một lỗ nhỏ gần đáy cốc.",
            "Lấy ngón tay bịt lỗ, đổ nước vào rồi giơ cốc lên cao.",
            "Bỏ ngón tay ra và xem nước phun ra ngoài.",
            "Giờ thả cốc rơi xuống. Trong lúc rơi, nước ngừng chảy! Cốc và nước cùng rơi, giống như trạm và phi hành đoàn.",
          ],
        },
      },
      adult: {
        title: "Việc nhà khi mọi thứ đang rơi tự do",
        dek: "Cuộc sống trên trạm vũ trụ cho thấy trọng lực vẫn lặng lẽ làm giúp ta biết bao việc nhà.",
        body: "Từ tháng 11 năm 2000, Trạm Vũ trụ Quốc tế chưa lúc nào vắng người. Không gian bên trong rộng tương đương ngôi nhà sáu phòng ngủ. Khoảng 90 phút trạm bay hết một vòng Trái Đất, ở độ cao mà trọng lực vẫn mạnh bằng chừng 90% so với mặt đất. Phi hành đoàn lơ lửng vì trạm và mọi thứ trong đó cùng rơi tự do.\n\nKhông còn trọng lượng, việc nhỏ cũng thành câu đố. Khí ấm không bay lên, nên quạt phải chạy suốt ngày đêm. Ai ngủ ở góc bí gió có thể thức dậy đau đầu vì chính khí carbon dioxide mình thở ra. Bồn cầu hoạt động nhờ luồng khí. Tông đơ cắt tóc đi kèm máy hút. Nước không chảy đi mà bám lấy da, nên mọi người lau người bằng khăn ẩm.\n\nCơ thể cũng thích nghi, nhưng không phải lúc nào cũng theo hướng có lợi. Chất lỏng dồn lên đầu gây nghẹt mũi. Nếu không phòng ngừa, các xương chịu lực mất khoảng 1% mật độ mỗi tháng, và cơ bắp teo dần. Khoảng hai giờ tập mỗi ngày trên máy chạy bộ, xe đạp và máy tập kháng lực giúp làm chậm quá trình này.\n\nChở hàng lên quỹ đạo rất tốn kém, nên trạm phải tái chế. Nước tiểu, mồ hôi và hơi ẩm trong hơi thở đều quay lại hệ thống nước. Trong một đợt thử nghiệm gần đây, phần trạm của Mỹ thu hồi được 98% lượng nước, đúng mức cần thiết cho những chuyến đi dài. Oxygen thì có thể tạo ra bằng cách dùng điện tách nước.\n\nHết giờ làm, họ viết thư về nhà, ăn cùng nhau và ngắm Trái Đất trôi qua. Bữa ăn chung rất quan trọng. Nghiên cứu về những nhóm người sống biệt lập cho thấy thức ăn ngon và đa dạng giúp tinh thần tốt hơn.",
        keyTakeaways: ["Phi hành đoàn lơ lửng do rơi tự do, không phải do thiếu trọng lực.", "Quạt, dây buộc và máy hút làm thay những việc mà ở nhà trọng lượng vẫn làm.", "Nhờ tập luyện và tái chế, con người mới ở lại lâu dài được."],
        didYouKnow: "Trong môi trường vi trọng lực, vị giác kém nhạy đi, nên nhiều phi hành đoàn rất mê đồ ăn cay.",
        quiz: {
          question: "Vì sao quạt trên trạm phải chạy suốt?",
          choices: ["Để đẩy trạm bay tới", "Để phi hành đoàn dễ ngủ", "Vì khí đã thở ra sẽ đọng lại một chỗ"],
          correctIndex: 2,
          explanation: "Khi rơi tự do, hơi thở ấm không bay lên, nên khí carbon dioxide có thể tạo thành một bọng khí quanh người đang ngủ.",
        },
        previewQuestion: "Ở nhà, trọng lực đang âm thầm làm giúp bạn những việc gì?",
      },
      deep_dive: {
        title: "Rơi tự do: vừa là nhà, vừa là phòng thí nghiệm",
        dek: "Trên quỹ đạo, trọng lượng biến mất nhưng khối lượng thì không. Cả cơ thể lẫn máy móc đều phải thích ứng với điều đó.",
        body: "Ở độ cao 400 kilômét, trọng lực Trái Đất vẫn bằng khoảng 89% so với mặt đất. Tốc độ của trạm, chừng 7,7 kilômét mỗi giây, uốn cú rơi thành một vòng gần tròn. Bên trong, không vật nào đè xuống sàn. Tuy vậy, đó chưa phải trạng thái không trọng lượng hoàn hảo. Lớp khí quyển cực loãng vẫn cản trạm lại, còn trọng lực ở hai đầu trạm chênh nhau đôi chút. Người đi lại và máy móc cũng gây rung. Vì thế người ta thường dùng từ vi trọng lực.\n\nKhối lượng không hề mất đi. Một thùng hàng chẳng nặng chút nào vẫn khó đẩy và vẫn phải có lực mới dừng lại được. Khi chuyển thiết bị nặng, phi hành gia phải chống lại quán tính, nhiều khi trong tư thế rất gượng, nên có thể mệt lử.\n\nChất lỏng và chất khí thì cư xử lạ lùng. Dưới mặt đất, lực đẩy nổi tạo ra đối lưu: khí ấm bay lên, khí lạnh chìm xuống. Trên quỹ đạo, chuyện đó gần như không còn, và sức căng bề mặt chiếm ưu thế. Làm mát thiết bị điện tử, loại bỏ khí carbon dioxide hay thu gom nước tiểu đều cần dòng chảy cưỡng bức. Kỹ sư phải thiết kế cho những bọt khí không nổi lên và những giọt nước không rơi xuống.\n\nTrong cơ thể, xương luôn bị phá đi rồi xây lại, và lực tác động lên xương điều khiển sự cân bằng này. Không có lực, quá trình phá xương vượt lên trước. Nếu không có biện pháp phòng ngừa, xương chịu lực mất khoảng 1% mật độ mỗi tháng. Phi hành đoàn tập kháng lực và tập sức bền trung bình hai giờ mỗi ngày. Có một nghiên cứu đang tìm hiểu xem liệu có thể bỏ máy chạy bộ để đỡ tốn chỗ trên các tàu tương lai hay không.\n\nNước cho thấy việc tái chế đã tiến xa đến đâu. Hệ thống của trạm gom hơi ẩm trong khoang và chưng cất nước tiểu. Nhiều năm liền, tổng lượng thu hồi chỉ đạt 93 đến 94%, vì phần nước cô đặc còn lại vẫn chứa nước. Một thiết bị xử lý phần cô đặc này đã nâng con số lên 98% trong thử nghiệm. Nghe thì ít, nhưng lượng nước hao hụt giảm đi khoảng hai phần ba. Phi hành đoàn bay tới Sao Hỏa không thể trông vào hàng tiếp tế đều đặn, nên điều này vô cùng quan trọng.\n\nTrạm còn là một phép thử về hợp tác. Năm cơ quan vũ trụ đại diện cho 15 quốc gia cùng vận hành nó. Lịch làm việc theo một múi giờ chung, bữa ăn dùng chung, và phi hành đoàn quốc tế phải tự xử lý sự cố bằng những gì có sẵn trên trạm.",
        keyTakeaways: ["Vi trọng lực làm mất trọng lượng, còn khối lượng và quán tính vẫn nguyên.", "Không có lực đẩy nổi, khí và chất lỏng phải nhờ quạt, máy bơm và sức căng bề mặt.", "Nâng mức thu hồi nước từ 94 lên 98% giúp giảm khoảng hai phần ba lượng hao hụt."],
        didYouKnow: "Tám tấm pin mặt trời lớn của trạm cung cấp công suất từ 75 đến 90 kilowatt.",
        quiz: {
          question: "Vì sao một thùng hàng “không trọng lượng” vẫn khó dừng lại?",
          choices: ["Vì khối lượng và quán tính của nó không đổi", "Vì không khí đẩy nó từ phía sau", "Vì trong trạm trọng lực mạnh hơn"],
          correctIndex: 0,
          explanation: "Quán tính phụ thuộc vào khối lượng. Thùng hàng đang trôi sẽ trôi mãi cho đến khi có lực giữ lại.",
        },
        previewQuestion: "Khi trọng lượng biến mất, điều gì vẫn còn nguyên?",
        openQuestions: [
          "Trên đường tới Sao Hỏa, cần tập luyện ít nhất bao nhiêu để bảo vệ xương và cơ?",
          "Trọng lực yếu trên Mặt Trăng hay Sao Hỏa có đủ giữ cho xương khỏe không?",
          "Hệ thống hỗ trợ sự sống có thể chạy nhiều năm mà không cần linh kiện từ Trái Đất không?",
        ],
      },
    },
  },
});
