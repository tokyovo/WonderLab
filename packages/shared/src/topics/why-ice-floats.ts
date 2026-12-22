import { defineTopic, svg } from "../define.ts";

export const whyIceFloats = defineTopic({
  slug: "why-ice-floats",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="266" cy="38" r="18" fill="#F6C453"/>
     <path d="M0 84 Q50 50 104 76 Q160 46 214 74 Q262 50 320 72 L320 92 L0 92 Z" fill="#3D5A80" opacity="0.35"/>
     <rect x="0" y="86" width="320" height="114" fill="#8C7A66"/>
     <path d="M36 86 L284 86 Q280 178 160 186 Q40 178 36 86 Z" fill="#277DA1"/>
     <path d="M48 146 Q160 157 272 146 Q256 181 160 185 Q64 181 48 146 Z" fill="#1D3557" opacity="0.5"/>
     <path d="M0 88 Q18 78 40 86 L40 90 L0 90 Z" fill="#F4F1EA"/>
     <path d="M280 86 Q302 78 320 88 L320 90 L280 90 Z" fill="#F4F1EA"/>
     <rect x="54" y="80" width="212" height="24" rx="5" fill="#F4F1EA"/>
     <line x1="54" y1="86" x2="266" y2="86" stroke="#277DA1" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>
     <path d="M76 88.5 L81.6 91.8 L81.6 98.3 L76 101.5 L70.4 98.3 L70.4 91.8 Z M98.5 88.5 L104.1 91.8 L104.1 98.3 L98.5 101.5 L92.9 98.3 L92.9 91.8 Z M121 88.5 L126.6 91.8 L126.6 98.3 L121 101.5 L115.4 98.3 L115.4 91.8 Z M143.5 88.5 L149.1 91.8 L149.1 98.3 L143.5 101.5 L137.9 98.3 L137.9 91.8 Z M166 88.5 L171.6 91.8 L171.6 98.3 L166 101.5 L160.4 98.3 L160.4 91.8 Z M188.5 88.5 L194.1 91.8 L194.1 98.3 L188.5 101.5 L182.9 98.3 L182.9 91.8 Z M211 88.5 L216.6 91.8 L216.6 98.3 L211 101.5 L205.4 98.3 L205.4 91.8 Z M233.5 88.5 L239.1 91.8 L239.1 98.3 L233.5 101.5 L227.9 98.3 L227.9 91.8 Z M256 88.5 L261.6 91.8 L261.6 98.3 L256 101.5 L250.4 98.3 L250.4 91.8 Z" stroke="#277DA1" stroke-width="1.6" fill="none" stroke-linejoin="round" opacity="0.55"/>
     <ellipse cx="128" cy="134" rx="18" ry="9" fill="#F4A261"/>
     <polygon points="111,134 98,125 98,143" fill="#F4A261"/>
     <path d="M124 126 Q130 118 136 127" fill="#E07A5F"/>
     <circle cx="139" cy="132" r="2" fill="#2B2D42"/>
     <ellipse cx="202" cy="160" rx="15" ry="7.5" fill="#E07A5F"/>
     <polygon points="216,160 227,152 227,168" fill="#E07A5F"/>
     <circle cx="193" cy="158" r="1.8" fill="#2B2D42"/>
     <circle cx="150" cy="124" r="3" stroke="#F4F1EA" stroke-width="1.4" fill="none"/>
     <circle cx="156" cy="115" r="2" stroke="#F4F1EA" stroke-width="1.2" fill="none"/>
     <circle cx="184" cy="150" r="2.4" stroke="#F4F1EA" stroke-width="1.2" fill="none"/>
     <polygon points="6,88 16,56 26,88" fill="#2A9D8F"/>
     <polygon points="22,88 30,66 38,88" fill="#2A9D8F"/>
     <polygon points="292,88 302,54 312,88" fill="#2A9D8F"/>
     <ellipse cx="110" cy="181" rx="8" ry="3" fill="#6B4F3A"/>
     <ellipse cx="220" cy="181" rx="6" ry="2.5" fill="#6B4F3A"/>
     <circle cx="60" cy="30" r="2.5" fill="#F4F1EA"/>
     <circle cx="120" cy="20" r="2" fill="#F4F1EA"/>
     <circle cx="190" cy="34" r="2.5" fill="#F4F1EA"/>
     <circle cx="226" cy="16" r="2" fill="#F4F1EA"/>`,
    "#8FCBEF",
  ),
  relatedSlugs: ["how-soap-works", "why-is-the-ocean-blue", "blood-falls-antarctica"],
  vocabulary: [
    {
      id: "molecule",
      term: { en: "molecule", vi: "phân tử" },
      explanation: {
        en: "The smallest piece of a substance that is still that substance. A water molecule is one oxygen atom joined to two hydrogen atoms.",
        vi: "Phần nhỏ nhất của một chất mà vẫn còn là chất đó. Mỗi phân tử nước gồm một nguyên tử oxygen gắn với hai nguyên tử hydrogen.",
      },
    },
    {
      id: "hydrogen-bond",
      term: { en: "hydrogen bond", vi: "liên kết hydrogen" },
      explanation: {
        en: "A weak pull between the hydrogen side of one water molecule and the oxygen side of a neighbor. Hydrogen bonds hold ice together.",
        vi: "Lực hút yếu giữa phía hydrogen của một phân tử nước và phía oxygen của phân tử bên cạnh. Chính liên kết hydrogen giữ cho khối băng gắn kết.",
      },
    },
    {
      id: "density",
      term: { en: "density", vi: "khối lượng riêng" },
      explanation: {
        en: "How much mass is packed into a given space. Anything less dense than water floats on it.",
        vi: "Lượng vật chất chứa trong một thể tích nhất định. Vật nào có khối lượng riêng nhỏ hơn nước thì nổi trên nước.",
      },
    },
    {
      id: "crystal-lattice",
      term: { en: "crystal lattice", vi: "mạng tinh thể" },
      explanation: {
        en: "An orderly pattern of particles that repeats over and over. In ordinary ice, water molecules form rings of six.",
        vi: "Cách sắp xếp các hạt theo một khuôn mẫu đều đặn, lặp đi lặp lại. Trong băng thường, các phân tử nước xếp thành những vòng sáu cạnh.",
      },
    },
    {
      id: "density-maximum",
      term: { en: "density maximum", vi: "điểm khối lượng riêng cực đại" },
      explanation: {
        en: "The temperature at which a liquid is densest. For fresh water it is about 4 °C, a few degrees above freezing.",
        vi: "Nhiệt độ mà tại đó một chất lỏng đặc nhất. Với nước ngọt, nhiệt độ này vào khoảng 4 °C, cao hơn điểm đóng băng vài độ.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Ice floats because it has air bubbles trapped inside.",
      reality:
        "Bubbles make some ice cloudy, but perfectly clear, bubble-free ice floats too. Ice floats because its molecules lock into an open, six-sided pattern that takes up about 9 percent more space than the same water as a liquid.",
    },
    vi: {
      myth: "Nước đá nổi được là nhờ có bọt khí bên trong.",
      reality:
        "Bọt khí chỉ làm viên đá đục đi thôi. Một khối băng trong vắt, không có chút bọt khí nào vẫn nổi như thường. Băng nổi vì các phân tử nước xếp thành một mạng sáu cạnh rỗng, chiếm chỗ nhiều hơn khoảng 9% so với cùng lượng nước ở thể lỏng.",
    },
  },
  prediction: {
    en: {
      question:
        "Guess first: you fill a plastic cup with water up to a line and freeze it. Where does the top of the ice end up?",
      choices: ["Below the line", "Exactly on the line", "Above the line"],
      correctIndex: 2,
      explanation:
        "Water expands by about 9 percent as it freezes, so the ice rises above the line you drew.",
    },
    vi: {
      question:
        "Đoán trước: đổ nước vào cốc nhựa đến một vạch rồi cho vào ngăn đá. Khi đông lại, mặt đá sẽ nằm ở đâu?",
      choices: ["Thấp hơn vạch", "Ngay đúng vạch", "Cao hơn vạch"],
      correctIndex: 2,
      explanation: "Nước nở ra khoảng 9% khi đông lại, nên mặt đá nhô lên cao hơn vạch đã kẻ.",
    },
  },
  coReadPrompts: {
    en: [
      "Drop an ice cube into a glass of water. How much of it sticks up above the surface?",
      "If ice sank to the bottom of a pond, what might happen to the fish in winter?",
      "Have you ever seen a full ice tray or a bottle in the freezer bulge? Why do you think it happened?",
    ],
    vi: [
      "Thả một viên đá vào cốc nước. Phần nhô lên khỏi mặt nước nhiều hay ít?",
      "Nếu nước đá chìm xuống đáy ao, đàn cá sẽ ra sao khi mùa đông đến?",
      "Con đã bao giờ thấy khay đá hay chai nước trong ngăn đá bị phồng lên chưa? Theo con vì sao lại thế?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does ice float?",
        dek: "When water freezes, its tiny pieces line up in a roomy pattern, so a chunk of ice is lighter than the same-sized chunk of water.",
        body: "Drop an ice cube into a glass of water and it bobs at the top. That is a surprise. Most things sink in their own liquid once they turn solid. A lump of cooled candle wax sinks in melted wax. But ice floats.\n\nWater is made of tiny pieces called molecules, far too small to see. In liquid water they tumble around and squeeze close together. When water gets cold enough to freeze, the molecules stop tumbling and hold on to their neighbors in rings of six, a bit like a honeycomb. The rings leave little gaps in between. So ice takes up more room than the water it came from, and a cube of ice is lighter than a same-sized cube of water. Lighter things float.\n\nThis matters a lot to fish. In cold places, ponds and lakes freeze at the top first. The ice makes a lid that keeps the water underneath from freezing too. All winter long, fish swim slowly below the ice.",
        keyTakeaways: [
          "When water freezes, its molecules hold on to each other in rings of six with gaps in between.",
          "Ice takes up more room than the water it came from, so it floats.",
          "Floating ice makes a lid on ponds, and fish live under it in winter.",
        ],
        didYouKnow:
          "Only a small tip of an iceberg pokes out of the sea. About nine parts out of ten stay hidden under the water.",
        quiz: {
          question: "What happens to water when it freezes into ice?",
          choices: [
            "It shrinks and gets heavier",
            "It spreads out and takes up more room",
            "It turns into air",
          ],
          correctIndex: 1,
          explanation:
            "Frozen water molecules link up in rings with gaps, so ice takes up more room and floats.",
        },
        previewQuestion: "Guess: why doesn't an ice cube sink to the bottom of your cup?",
        tryAtHome: {
          title: "Watch ice grow",
          materials: [
            "A small plastic cup (never glass)",
            "Water",
            "A marker or a strip of tape",
            "A freezer",
            "A bowl of water",
          ],
          steps: [
            "Fill the plastic cup halfway with water. Ask a grown-up to help you mark the water level with the marker or tape.",
            "Put the cup in the freezer overnight.",
            "Next day, look at the ice. Is its top above your mark? The water grew when it froze.",
            "Squeeze the cup to pop the ice out, then drop it into the bowl of water. Watch it float with just a little bit poking out.",
          ],
        },
      },
      explorer: {
        title: "The six-sided secret inside ice",
        dek: "Hydrogen bonds lock frozen water into an open lattice, so ice takes up about 9 percent more space than the water it came from.",
        body: "Almost every substance gets denser when it freezes. Its particles slow down and pack together, so the solid sinks in its own liquid. Water breaks that rule. When water freezes it takes up about 9 percent more space, which makes ice less dense than liquid water. So ice floats.\n\nThe reason is the shape of the water molecule. Each one is an oxygen atom with two hydrogen atoms attached, like a wide letter V. The oxygen end carries a slight negative charge and the hydrogen ends a slight positive charge. Opposites attract, so the hydrogen of one molecule tugs on the oxygen of the next. That tug is called a hydrogen bond. In liquid water, these bonds snap and re-form all the time as molecules jostle past each other, so they can crowd close. In ice, every molecule locks onto four neighbors at fixed angles. The result is a crystal lattice of six-sided rings with open space in the middle. That is also why snowflakes have six arms.\n\nLiquid water has another oddity. As it cools it shrinks, like most liquids, but only until about 4 °C. Below that, molecules start forming open, ice-like clusters, and the water expands a little. So in autumn, the cooling surface water of a lake sinks, until the lake is near 4 °C all the way down. After that, colder water stays on top, and ice forms at the surface. The ice, and any snow on it, works like a lid that slows heat loss. The water below stays liquid, and fish survive the winter.",
        keyTakeaways: [
          "Water expands by about 9 percent when it freezes, so ice floats.",
          "Hydrogen bonds lock frozen water into open, six-sided rings.",
          "Fresh water is densest near 4 °C, so lakes freeze from the top down.",
        ],
        didYouKnow:
          "Water is not completely alone. Silicon, gallium, and bismuth also expand when they freeze, so their solid forms float on their own melts.",
        quiz: {
          question: "Why does a lake freeze at the top instead of the bottom?",
          choices: [
            "The Moon pulls the ice upward",
            "Heat from Earth's core keeps the bottom of every lake warm",
            "Water colder than about 4 °C is less dense, so it stays at the surface and freezes there",
          ],
          correctIndex: 2,
          explanation:
            "Below about 4 °C fresh water gets less dense, so the coldest water stays at the top, where it freezes first.",
        },
        previewQuestion: "Why does water take up more space as ice than as a liquid?",
        tryAtHome: {
          title: "Ice floats, but its meltwater sinks",
          materials: [
            "A plastic ice cube tray",
            "Water",
            "Food coloring",
            "A clear cup of room-temperature water",
          ],
          steps: [
            "Mix a few drops of food coloring into some water, pour it into the ice cube tray, and freeze it.",
            "Gently drop one colored cube into the clear cup of room-temperature water. Keep the cup still.",
            "Watch from the side. The cube floats, but ribbons of colored meltwater sink toward the bottom.",
            "Why? Ice is less dense than water. But freshly melted water, close to 0 °C, is a little denser than the warmer water around it.",
          ],
        },
      },
      adult: {
        title: "Why ice floats, and why lakes depend on it",
        dek: "Most solids sink in their own liquid. Ice floats because of the way hydrogen bonds arrange it, and that quirk shapes winter in every cold lake.",
        body: "Ice at 0 °C has a density of about 0.92 grams per cubic centimeter. Liquid water at the same temperature is just under 1.00. In other words, water expands by roughly 9 percent when it freezes. That is unusual. For most substances the solid is denser than the liquid, because freezing lets particles settle into a tighter pack. Water belongs to a short list of exceptions, alongside elements such as silicon, gallium, and bismuth.\n\nThe explanation is hydrogen bonding. A water molecule is bent, with a slightly negative oxygen and two slightly positive hydrogens. Each molecule can form up to four hydrogen bonds, two through its hydrogens and two through its oxygen. In ordinary ice, known as ice Ih, every molecule holds exactly four neighbors in a tetrahedral arrangement. That geometry builds puckered six-membered rings and leaves open channels running through the crystal. In the liquid, the network keeps breaking and re-forming, so molecules can slip into some of that empty space.\n\nLiquid water still carries a trace of the open structure. Cooling makes it contract until about 4 °C, where fresh water reaches its maximum density. Below that, ice-like ordering spreads and outweighs ordinary thermal contraction, and the water expands. In autumn, a temperate lake's surface water cools, sinks, and mixes until much of the lake approaches 4 °C. Further cooling leaves colder, lighter water at the top, where it freezes. The ice sheet then works as a lid. Heat from the water below has to escape by conduction through the ice, which is slow, and a layer of snow on top slows it much more. Ice also stops wind from stirring the water. In many deep lakes, the bottom water stays near 4 °C all winter.\n\nTwo cautions. First, the 4 °C rule applies to fresh water. In ordinary seawater, salt lowers both the freezing point, to about −1.9 °C, and the temperature of maximum density, so seawater keeps getting denser right down to freezing. Sea ice still floats, because the ice that forms is mostly fresh and pushes much of the salt out as brine. Second, the popular claim that life on Earth would be impossible if ice sank is a thought experiment, not a finding. Cold lakes would freeze from the bottom up and behave very differently, but how life would have adapted is guesswork.",
        keyTakeaways: [
          "Ice is about 0.92 g/cm³, so water expands by roughly 9 percent when it freezes.",
          "In ice Ih, each molecule hydrogen-bonds to four neighbors, building an open lattice of six-membered rings.",
          "Fresh water is densest near 4 °C, so lakes freeze from the top and stay liquid below.",
        ],
        didYouKnow:
          "A frozen water pipe often splits where there is no ice at all. Ice forming in the pipe pushes water toward a closed tap, and the pressure in that trapped water does the damage.",
        quiz: {
          question: "Which statement about water's density is accurate?",
          choices: [
            "Fresh water is densest near 4 °C, not at its freezing point",
            "Ice is denser than liquid water",
            "Water is densest at 0 °C, just before it freezes",
          ],
          correctIndex: 0,
          explanation:
            "Fresh water contracts as it cools to about 4 °C, expands slightly as it cools further, and expands much more when it turns to ice.",
        },
        previewQuestion: "What makes ice one of the few solids that floats on its own liquid?",
      },
      deep_dive: {
        title: "Water's density anomaly: open ice, crowded ices, and a contested liquid",
        dek: "Ice Ih floats because of its tetrahedral network. Squeeze water hard and denser ices appear. Whether liquid water hides two distinct structures is still argued.",
        body: "Ordinary ice, ice Ih, is the only crystalline phase of water most people will ever touch. Its oxygen atoms sit on a hexagonal lattice, each bonded to four neighbors at nearly tetrahedral angles, about 2.76 ångströms apart. The hydrogens obey the Bernal–Fowler ice rules: two hydrogens close to each oxygen, and exactly one hydrogen along each oxygen–oxygen link. Within those rules their arrangement is disordered. In 1935 Linus Pauling counted the possible arrangements and accounted for the residual entropy that ice keeps even near absolute zero. The tetrahedral network is wide open, so ice Ih has a density of about 0.917 g/cm³, against roughly 1.000 g/cm³ for liquid water at 0 °C.\n\nThe liquid inherits a version of that network, and the consequences show up as anomalies. At atmospheric pressure, fresh water reaches its maximum density near 3.98 °C. Its isothermal compressibility has a minimum near 46 °C, and its heat capacity rises as water is supercooled below 0 °C. A common reading is a competition between two tendencies. Thermal contraction packs molecules closer as they slow down, while increasingly ordered tetrahedral hydrogen bonding opens the structure up. Above about 4 °C contraction wins, and below it the open structure does. Small, clean droplets can stay liquid down to roughly −40 °C, and in that supercooled range several anomalies grow sharply.\n\nPressure tells the other half of the story. Squeeze water and the open network gives way to denser arrangements. Around twenty crystalline phases of ice are now recognized, named with Roman numerals, and the count is still growing. Apart from ordinary ice and a few low-density forms made in the lab, they are denser than liquid water and would sink in it. Ice VI and ice VII, for example, are stable at gigapascal pressures. Ice VII reaches roughly 1.6 times the density of liquid water at the pressures where it forms, by packing two interpenetrating hydrogen-bonded networks that do not bond to each other. Ice VII has been found as tiny inclusions in diamonds from Earth's mantle, and models of large icy moons such as Ganymede and Titan predict layers of high-pressure ice between a deep ocean and a rocky interior. There are also several amorphous ices, glassy solids with no repeating lattice.\n\nWhat liquid water looks like at the molecular scale is less settled. In 1992, computer simulations suggested that deeply supercooled water might separate into two distinct liquids, one of high density and one of low density, with the line between them ending at a second critical point. Estimates of where that point would sit vary by model, but they put it well below 0 °C at pressures of roughly a thousand atmospheres or more. That region is hard to reach because water crystallizes almost instantly there, and researchers call it no man's land. Some experiments that cool micrometer-sized droplets by evaporation and probe them with X-ray laser pulses, along with some simulations, have been read as support for the hypothesis. In 2026, a team led from Stockholm University reported experimental evidence for the critical point near −63 °C and 1,000 atmospheres. Other researchers favor scenarios with no second critical point, or read X-ray and infrared data as one network with a continuous spread of local structures rather than two kinds. The density maximum near 4 °C is not in doubt. What it reveals about the hidden structure of liquid water is still being argued.",
        keyTakeaways: [
          "Ice Ih's tetrahedral, hydrogen-bonded lattice is open, taking about 9 percent more volume than liquid water.",
          "Around twenty crystalline ice phases are known, and nearly all the high-pressure ones are denser than water.",
          "The liquid–liquid critical point hypothesis is a leading but contested explanation for water's anomalies.",
        ],
        didYouKnow:
          "Ice made from heavy water, in which hydrogen is replaced by deuterium, sinks in ordinary water. It still floats on liquid heavy water, because the extra neutrons make both phases about 10 percent heavier.",
        quiz: {
          question: "What is distinctive about ice VII?",
          choices: [
            "It is less dense than ordinary ice",
            "It forms only inside clouds",
            "It packs two interpenetrating hydrogen-bonded networks and would sink in liquid water",
          ],
          correctIndex: 2,
          explanation:
            "Ice VII forms at gigapascal pressures, where two separate networks interlock. That makes it far denser than liquid water.",
        },
        previewQuestion: "If ordinary ice floats, why would most other forms of ice sink?",
        openQuestions: [
          "Will other experiments confirm the 2026 evidence for a liquid–liquid critical point in supercooled water, and pin down its temperature and pressure?",
          "Is liquid water best described as a mix of two local structures or as one continuously varying network?",
          "How many crystalline ice phases remain undiscovered, and which of them exist naturally inside icy moons and planets?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao nước đá lại nổi?",
        dek: "Khi nước đông thành đá, những hạt nhỏ xíu bên trong giãn ra, xếp hàng chừa nhiều chỗ trống, nên một cục đá nhẹ hơn một cục nước to bằng nó.",
        body: "Thả một viên đá vào cốc nước, bạn sẽ thấy viên đá nổi dập dềnh trên mặt nước. Lạ lắm đấy! Hầu hết mọi thứ khi đông cứng lại đều chìm trong chính chất lỏng của nó. Một mẩu sáp nến đã nguội sẽ chìm trong sáp đang chảy. Vậy mà nước đá lại nổi.\n\nNước được tạo nên từ những hạt cực kỳ nhỏ gọi là phân tử, nhỏ đến mức mắt mình không nhìn thấy. Trong nước lỏng, các phân tử lăn qua lăn lại và chen chúc sát nhau. Khi nước lạnh đến mức đóng băng, chúng thôi chạy nhảy và nắm lấy nhau thành những vòng sáu cạnh, trông hơi giống tổ ong. Giữa các vòng còn chừa lại những khoảng trống nhỏ. Vì thế, nước đá chiếm nhiều chỗ hơn lúc còn là nước, và một cục đá nhẹ hơn một cục nước to bằng nó. Thứ gì nhẹ hơn thì nổi lên.\n\nĐiều này rất quan trọng với các bạn cá. Ở những xứ lạnh, ao hồ đóng băng từ trên mặt xuống. Lớp băng giống như một cái nắp đậy, giữ cho phần nước bên dưới không bị đông cứng theo. Suốt mùa đông, cá vẫn bơi chầm chậm dưới lớp băng.",
        keyTakeaways: [
          "Khi nước đông lại, các phân tử nắm lấy nhau thành những vòng sáu cạnh, ở giữa có chỗ trống.",
          "Nước đá chiếm nhiều chỗ hơn lượng nước tạo ra nó, nên nước đá nổi.",
          "Lớp băng nổi như cái nắp đậy mặt hồ, nhờ vậy cá sống được bên dưới qua mùa đông.",
        ],
        didYouKnow:
          "Tảng băng trôi ngoài biển chỉ nhô lên một chóp nhỏ thôi. Khoảng chín phần mười tảng băng nằm khuất dưới mặt nước.",
        quiz: {
          question: "Nước khi đông thành đá thì sẽ thế nào?",
          choices: [
            "Co nhỏ lại và nặng hơn",
            "Nở ra và chiếm nhiều chỗ hơn",
            "Biến thành không khí",
          ],
          correctIndex: 1,
          explanation:
            "Các phân tử nước khi đông lại nối với nhau thành những vòng có khoảng trống, nên nước đá chiếm nhiều chỗ hơn và nổi lên.",
        },
        previewQuestion: "Đoán xem: vì sao viên đá không chìm xuống đáy cốc?",
        tryAtHome: {
          title: "Xem nước đá lớn lên",
          materials: [
            "Một cốc nhựa nhỏ (không dùng cốc thủy tinh)",
            "Nước",
            "Bút dạ hoặc một mẩu băng dính",
            "Ngăn đá tủ lạnh",
            "Một bát nước",
          ],
          steps: [
            "Đổ nước vào cốc nhựa đến lưng chừng. Nhờ bố mẹ giúp đánh dấu mực nước bằng bút hoặc băng dính.",
            "Đặt cốc vào ngăn đá để qua một đêm.",
            "Sáng hôm sau, bạn xem mặt đá có cao hơn vạch đánh dấu không nhé. Nước đã nở ra khi đông thành đá đấy.",
            "Bóp nhẹ cốc để lấy cục đá ra, rồi thả vào bát nước. Cục đá nổi lên, chỉ nhô một chút xíu khỏi mặt nước.",
          ],
        },
      },
      explorer: {
        title: "Bí mật sáu cạnh bên trong khối băng",
        dek: "Liên kết hydrogen khóa các phân tử nước đông lại thành một mạng tinh thể rỗng, khiến băng chiếm chỗ nhiều hơn lượng nước tạo ra nó khoảng 9%.",
        body: "Gần như mọi chất đều đặc lại khi đông đặc. Các hạt chuyển động chậm dần và xếp khít vào nhau, nên chất rắn chìm trong chính chất lỏng của nó. Nước thì phá lệ. Khi đông thành băng, nước chiếm chỗ nhiều hơn khoảng 9%, nên băng có khối lượng riêng nhỏ hơn nước lỏng và nổi lên trên.\n\nBí mật nằm ở hình dạng của phân tử nước. Mỗi phân tử gồm một nguyên tử oxygen gắn với hai nguyên tử hydrogen, trông như một chữ V mở rộng. Đầu oxygen hơi mang điện âm, còn hai đầu hydrogen hơi mang điện dương. Trái dấu thì hút nhau, nên hydrogen của phân tử này kéo lấy oxygen của phân tử bên cạnh. Lực kéo ấy gọi là liên kết hydrogen. Trong nước lỏng, các liên kết này liên tục đứt rồi nối lại khi các phân tử xô đẩy nhau, nên chúng có thể chen sát vào nhau. Còn trong băng, mỗi phân tử bám chặt lấy bốn phân tử xung quanh theo những góc cố định. Kết quả là một mạng tinh thể gồm các vòng sáu cạnh, giữa mỗi vòng là khoảng trống. Đó cũng là lý do bông tuyết có sáu cánh.\n\nNước lỏng còn một điểm kỳ lạ nữa. Khi lạnh đi, nước co lại như phần lớn chất lỏng khác, nhưng chỉ đến khoảng 4 °C. Lạnh hơn nữa, các phân tử bắt đầu tụ thành những cụm rỗng giống băng, và nước lại nở ra một chút. Vì thế, vào mùa thu ở xứ lạnh, lớp nước mặt hồ nguội đi sẽ chìm xuống, cho tới khi cả hồ từ trên xuống dưới đều gần 4 °C. Sau đó, phần nước lạnh hơn nằm lại trên mặt và đóng băng ở đó. Lớp băng cùng lớp tuyết phủ bên trên giống như một cái nắp làm chậm sự mất nhiệt. Nước bên dưới vẫn ở thể lỏng, và cá sống sót qua mùa đông.",
        keyTakeaways: [
          "Nước nở ra khoảng 9% khi đông đặc, nên băng nổi.",
          "Liên kết hydrogen khóa nước đông lại thành những vòng sáu cạnh rỗng ở giữa.",
          "Nước ngọt đặc nhất ở gần 4 °C, nên hồ đóng băng từ mặt xuống.",
        ],
        didYouKnow:
          "Nước không hoàn toàn đơn độc đâu. Silicon, gallium và bismuth cũng nở ra khi đông đặc, nên thể rắn của chúng nổi trên chính chất lỏng của mình.",
        quiz: {
          question: "Vì sao hồ đóng băng ở trên mặt chứ không phải dưới đáy?",
          choices: [
            "Mặt Trăng kéo băng lên trên",
            "Hơi nóng từ lõi Trái Đất sưởi ấm đáy mọi cái hồ",
            "Nước lạnh dưới khoảng 4 °C nhẹ hơn nên nằm lại trên mặt và đóng băng ở đó",
          ],
          correctIndex: 2,
          explanation:
            "Dưới khoảng 4 °C, nước ngọt nhẹ đi, nên phần nước lạnh nhất nằm lại trên mặt và đông thành băng trước tiên.",
        },
        previewQuestion: "Vì sao nước khi thành băng lại chiếm nhiều chỗ hơn lúc còn ở thể lỏng?",
        tryAtHome: {
          title: "Viên đá thì nổi, nước vừa tan ra lại chìm",
          materials: [
            "Khay làm đá bằng nhựa",
            "Nước",
            "Màu thực phẩm",
            "Một cốc trong đựng nước ở nhiệt độ phòng",
          ],
          steps: [
            "Nhỏ vài giọt màu thực phẩm vào nước, đổ vào khay làm đá rồi để vào ngăn đá cho đông.",
            "Nhẹ nhàng thả một viên đá màu vào cốc nước ở nhiệt độ phòng. Giữ cốc thật yên.",
            "Nhìn ngang qua thành cốc. Viên đá nổi, nhưng những dải nước màu vừa tan ra lại chìm dần xuống đáy.",
            "Vì sao vậy? Băng nhẹ hơn nước, nhưng nước vừa tan còn lạnh gần 0 °C nên nặng hơn một chút so với nước ấm xung quanh.",
          ],
        },
      },
      adult: {
        title: "Băng nổi: nghịch lý nhỏ giữ cho hồ nước không đông cứng",
        dek: "Phần lớn chất rắn chìm trong chính chất lỏng của nó. Băng thì nổi nhờ cách liên kết hydrogen sắp xếp các phân tử, và điểm khác thường ấy quyết định mùa đông của mọi hồ nước xứ lạnh.",
        body: "Ở 0 °C, băng có khối lượng riêng khoảng 0,92 gam trên centimét khối, còn nước lỏng cùng nhiệt độ thì xấp xỉ 1,00. Nói cách khác, nước nở ra chừng 9% khi đông đặc. Đây là chuyện hiếm gặp. Với hầu hết các chất, thể rắn đặc hơn thể lỏng, vì khi đông lại các hạt có thể xếp sít vào nhau hơn. Nước nằm trong một danh sách ngắn những ngoại lệ, cùng với vài nguyên tố như silicon, gallium và bismuth.\n\nLời giải nằm ở liên kết hydrogen. Phân tử nước có dạng gấp khúc, đầu oxygen hơi âm, hai đầu hydrogen hơi dương. Mỗi phân tử có thể tạo tối đa bốn liên kết hydrogen: hai liên kết qua hai nguyên tử hydrogen của nó, hai liên kết qua nguyên tử oxygen. Trong loại băng thường gặp, gọi là băng Ih, mỗi phân tử liên kết với đúng bốn phân tử lân cận theo hình tứ diện. Cách sắp xếp ấy dựng nên những vòng sáu cạnh hơi gấp nếp, để lại các rãnh rỗng chạy xuyên suốt tinh thể. Trong nước lỏng, mạng liên kết liên tục đứt rồi nối lại, nên các phân tử có thể lấp vào một phần khoảng trống ấy.\n\nNước lỏng vẫn còn giữ dấu vết của cấu trúc rỗng đó. Khi nguội đi, nước co lại cho tới khoảng 4 °C, nhiệt độ mà nước ngọt đặc nhất. Thấp hơn mức này, những mảng sắp xếp giống băng lan rộng, lấn át sự co lại thông thường do nhiệt, và nước nở ra. Vào mùa thu ở xứ ôn đới, nước mặt hồ nguội đi, chìm xuống và hòa trộn cho tới khi phần lớn hồ gần chạm mức 4 °C. Lạnh thêm nữa, lớp nước lạnh hơn và nhẹ hơn nằm lại trên mặt rồi đóng băng. Từ lúc đó, lớp băng làm nhiệm vụ của một chiếc nắp. Nhiệt từ nước bên dưới phải dẫn qua lớp băng mới thoát ra được, mà quá trình này diễn ra chậm. Một lớp tuyết phủ bên trên còn làm nó chậm hơn nhiều. Băng cũng ngăn gió khuấy đảo mặt nước. Ở nhiều hồ sâu, nước dưới đáy giữ quanh mức 4 °C suốt mùa đông.\n\nCó hai điều cần lưu ý. Thứ nhất, quy luật 4 °C chỉ đúng với nước ngọt. Với nước biển thông thường, muối hạ cả điểm đóng băng, xuống khoảng −1,9 °C, lẫn nhiệt độ mà nước đặc nhất, nên nước biển cứ đặc dần cho tới lúc đóng băng. Băng biển vẫn nổi, vì phần băng hình thành chủ yếu là nước ngọt, đẩy phần lớn muối ra ngoài thành nước muối đậm đặc. Thứ hai, câu nói quen thuộc rằng nếu băng chìm thì Trái Đất không thể có sự sống chỉ là một thí nghiệm tưởng tượng, chưa phải kết quả nghiên cứu. Khi đó, hồ xứ lạnh sẽ đóng băng từ đáy lên và vận hành rất khác, còn sự sống sẽ thích nghi ra sao thì chỉ có thể phỏng đoán.",
        keyTakeaways: [
          "Băng có khối lượng riêng khoảng 0,92 g/cm³, nên nước nở ra chừng 9% khi đông đặc.",
          "Trong băng Ih, mỗi phân tử liên kết hydrogen với bốn phân tử lân cận, tạo nên mạng rỗng gồm các vòng sáu cạnh.",
          "Nước ngọt đặc nhất ở gần 4 °C, nên hồ đóng băng từ mặt xuống còn bên dưới vẫn là nước lỏng.",
        ],
        didYouKnow:
          "Ống nước bị đóng băng thường nứt ở chỗ không hề có băng. Băng hình thành trong ống đẩy nước dồn về phía chiếc vòi đang khóa, và chính áp suất của khối nước bị kẹt mới làm vỡ ống.",
        quiz: {
          question: "Câu nào đúng về khối lượng riêng của nước?",
          choices: [
            "Nước ngọt đặc nhất ở gần 4 °C, chứ không phải ở điểm đóng băng",
            "Băng đặc hơn nước lỏng",
            "Nước đặc nhất ở 0 °C, ngay trước khi đóng băng",
          ],
          correctIndex: 0,
          explanation:
            "Nước ngọt co lại khi nguội tới khoảng 4 °C, nở ra chút ít khi lạnh thêm, rồi nở ra nhiều hơn hẳn khi thành băng.",
        },
        previewQuestion: "Điều gì khiến băng là một trong số ít chất rắn nổi trên chính chất lỏng của nó?",
      },
      deep_dive: {
        title: "Dị thường khối lượng riêng của nước: băng rỗng, băng nén chặt và một chất lỏng còn nhiều tranh cãi",
        dek: "Băng Ih nổi nhờ mạng tứ diện. Nén nước thật mạnh thì những dạng băng đặc hơn xuất hiện. Còn nước lỏng có ẩn chứa hai cấu trúc riêng biệt hay không thì vẫn đang được tranh luận.",
        body: "Băng thường, tức băng Ih, là pha tinh thể duy nhất của nước mà hầu hết chúng ta từng chạm tay vào. Các nguyên tử oxygen của nó nằm trên một mạng lục giác, mỗi nguyên tử liên kết với bốn nguyên tử lân cận theo góc gần như tứ diện, cách nhau khoảng 2,76 ångström. Các nguyên tử hydrogen tuân theo quy tắc băng Bernal–Fowler: mỗi oxygen có hai hydrogen ở sát bên, và trên mỗi cầu nối oxygen–oxygen có đúng một hydrogen. Trong khuôn khổ ấy, vị trí của các hydrogen là hỗn loạn. Năm 1935, Linus Pauling đếm số cách sắp xếp khả dĩ và giải thích được entropy dư mà băng vẫn giữ ngay cả khi gần độ không tuyệt đối. Mạng tứ diện này rất rỗng, nên băng Ih chỉ có khối lượng riêng khoảng 0,917 g/cm³, so với chừng 1,000 g/cm³ của nước lỏng ở 0 °C.\n\nNước lỏng thừa hưởng một phiên bản của mạng ấy, và hệ quả lộ ra thành các dị thường. Ở áp suất khí quyển, nước ngọt đặc nhất ở gần 3,98 °C. Hệ số nén đẳng nhiệt của nước đạt cực tiểu ở gần 46 °C, còn nhiệt dung thì tăng lên khi nước ở trạng thái quá lạnh, tức vẫn lỏng dưới 0 °C. Một cách giải thích phổ biến là sự giằng co giữa hai xu hướng. Sự co lại do nhiệt kéo các phân tử sát vào nhau khi chúng chuyển động chậm dần, trong khi mạng liên kết hydrogen tứ diện ngày càng trật tự lại nới rộng cấu trúc. Trên khoảng 4 °C, sự co lại thắng thế; dưới mức đó, cấu trúc rỗng chiếm ưu thế. Những giọt nước nhỏ và thật sạch có thể giữ thể lỏng tới khoảng −40 °C, và trong vùng quá lạnh ấy, nhiều dị thường tăng vọt.\n\nÁp suất kể nốt nửa còn lại của câu chuyện. Khi bị nén mạnh, mạng rỗng nhường chỗ cho những cách sắp xếp đặc hơn. Đến nay, giới khoa học đã xác định khoảng hai mươi pha tinh thể của băng, đặt tên bằng số La Mã, và con số này vẫn tiếp tục tăng. Trừ băng thường và vài dạng có khối lượng riêng thấp được tạo ra trong phòng thí nghiệm, các pha này đều đặc hơn nước lỏng và sẽ chìm trong nước. Chẳng hạn, băng VI và băng VII bền ở áp suất cỡ gigapascal. Ở áp suất nơi nó hình thành, băng VII đặc gấp chừng 1,6 lần nước lỏng, nhờ hai mạng liên kết hydrogen lồng vào nhau mà không hề liên kết với nhau. Người ta đã tìm thấy băng VII trong những bao thể li ti bên trong kim cương có nguồn gốc từ lớp phủ Trái Đất, còn các mô hình về những vệ tinh băng lớn như Ganymede và Titan dự đoán có các lớp băng áp suất cao nằm giữa đại dương sâu và phần lõi đá. Ngoài ra còn có vài dạng băng vô định hình, tức những chất rắn giống thủy tinh, không có mạng tinh thể lặp lại.\n\nCòn ở cấp độ phân tử, nước lỏng trông như thế nào thì vẫn chưa ngã ngũ. Năm 1992, các mô phỏng máy tính gợi ý rằng nước quá lạnh sâu có thể tách thành hai chất lỏng riêng biệt, một loại mật độ cao và một loại mật độ thấp, với đường ranh giới giữa chúng kết thúc tại một điểm tới hạn thứ hai. Vị trí ước tính của điểm này khác nhau tùy mô hình, nhưng đều nằm sâu dưới 0 °C, ở áp suất gấp khoảng một nghìn lần áp suất khí quyển trở lên. Vùng đó rất khó với tới vì nước kết tinh gần như tức thì, nên giới nghiên cứu gọi nó là “vùng đất không người”. Một số thí nghiệm làm lạnh những giọt nước cỡ micrômét bằng cách cho bay hơi rồi soi chúng bằng xung laser tia X, cùng một số mô phỏng, được xem là ủng hộ giả thuyết này. Năm 2026, một nhóm do Đại học Stockholm dẫn đầu công bố bằng chứng thực nghiệm về điểm tới hạn ấy ở gần −63 °C và 1.000 atm. Những nhà nghiên cứu khác lại nghiêng về các kịch bản không có điểm tới hạn thứ hai, hoặc đọc dữ liệu tia X và hồng ngoại như một mạng duy nhất với các cấu trúc cục bộ biến đổi liên tục, chứ không phải hai loại tách biệt. Việc nước đặc nhất ở gần 4 °C thì không ai nghi ngờ. Điều đó tiết lộ gì về cấu trúc ẩn giấu của nước lỏng thì vẫn còn đang được tranh luận.",
        keyTakeaways: [
          "Mạng tứ diện liên kết hydrogen của băng Ih rất rỗng, chiếm thể tích lớn hơn nước lỏng khoảng 9%.",
          "Đã biết khoảng hai mươi pha tinh thể của băng, và gần như mọi pha áp suất cao đều đặc hơn nước.",
          "Giả thuyết điểm tới hạn lỏng–lỏng là một lời giải thích hàng đầu cho các dị thường của nước, nhưng vẫn còn bị tranh cãi.",
        ],
        didYouKnow:
          "Đá làm từ nước nặng, loại nước mà hydrogen được thay bằng deuterium, sẽ chìm trong nước thường. Nhưng nó vẫn nổi trong nước nặng ở thể lỏng, vì các neutron dư khiến cả hai thể đều nặng hơn khoảng 10%.",
        quiz: {
          question: "Băng VII có điểm gì đặc biệt?",
          choices: [
            "Nó nhẹ hơn băng thường",
            "Nó chỉ hình thành bên trong các đám mây",
            "Nó gồm hai mạng liên kết hydrogen lồng vào nhau và sẽ chìm trong nước lỏng",
          ],
          correctIndex: 2,
          explanation:
            "Băng VII hình thành ở áp suất cỡ gigapascal, nơi hai mạng riêng rẽ đan cài vào nhau. Nhờ vậy nó đặc hơn nước lỏng rất nhiều.",
        },
        previewQuestion: "Băng thường thì nổi, vậy vì sao hầu hết các dạng băng khác lại chìm?",
        openQuestions: [
          "Các thí nghiệm khác có xác nhận bằng chứng năm 2026 về điểm tới hạn lỏng–lỏng của nước quá lạnh không, và điểm ấy nằm chính xác ở nhiệt độ và áp suất nào?",
          "Nên mô tả nước lỏng là hỗn hợp của hai kiểu cấu trúc cục bộ, hay là một mạng duy nhất biến đổi liên tục?",
          "Còn bao nhiêu pha tinh thể của băng chưa được tìm ra, và những pha nào thật sự tồn tại trong lòng các vệ tinh và hành tinh băng giá?",
        ],
      },
    },
  },
});
