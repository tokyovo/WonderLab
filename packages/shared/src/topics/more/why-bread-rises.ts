import { defineTopic, svg } from "../../define.ts";

export const whyBreadRises = defineTopic({
  slug: "why-bread-rises",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<rect y="150" width="320" height="50" fill="#B5764A"/><rect y="150" width="320" height="5" fill="#D29A6C"/>
     <path d="M20 0 V20 M60 0 V20 M100 0 V20 M140 0 V20 M180 0 V20 M220 0 V20 M260 0 V20 M300 0 V20 M0 20 H320" stroke="#F3D3AE" stroke-width="2"/>
     <path d="M20 104 Q18 58 74 58 Q132 58 128 104 Z" fill="#F6E3BE" stroke="#DDBB85" stroke-width="2"/>
     <path d="M34 78 Q50 64 74 65" fill="none" stroke="#FFF7E4" stroke-width="5" stroke-linecap="round"/>
     <path d="M14 102 H134 Q132 150 100 152 H48 Q16 150 14 102 Z" fill="#5B8FB0"/><path d="M14 102 H134 L133 110 H15 Z" fill="#86B4CF"/>
     <path d="M34 124 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#FFF" stroke-width="2.4" opacity="0.8"/>
     <path d="M118 84 L190 42 M118 92 L196 138" stroke="#8A5A34" stroke-width="1.6" stroke-dasharray="4 4"/>
     <circle cx="108" cy="88" r="11" fill="none" stroke="#8A5A34" stroke-width="2.5"/>
     <circle cx="236" cy="90" r="63" fill="#F9E9C9" stroke="#8A5A34" stroke-width="5"/>
     <g fill="none" stroke="#DDA95B" stroke-width="3.2" stroke-linecap="round">
       <path d="M180 74 Q204 60 214 78 Q230 100 252 84 Q276 66 294 82"/><path d="M178 104 Q196 116 214 104 Q236 92 250 110 Q272 126 292 108"/><path d="M204 38 Q206 60 214 78 Q214 92 214 104 Q210 126 204 142"/><path d="M262 34 Q246 58 252 84 Q246 98 250 110 Q262 130 264 144"/><path d="M190 56 Q226 52 256 56 M200 128 Q230 136 266 128"/>
     </g>
     <g fill="#FFFFFF" stroke="#E2C48D" stroke-width="1.6"><circle cx="233" cy="70" r="13"/><circle cx="196" cy="90" r="11"/><circle cx="272" cy="96" r="12"/><circle cx="231" cy="121" r="12"/><circle cx="231" cy="42" r="7"/></g>
     <path d="M228 66 q4 -5 9 -3 M191 86 q4 -4 8 -3 M267 91 q4 -5 9 -3 M226 116 q4 -5 9 -3" fill="none" stroke="#CFE6EE" stroke-width="2.4" stroke-linecap="round"/>
     <g fill="#C98A3B" stroke="#8F5B1E" stroke-width="1.4"><ellipse cx="214" cy="92" rx="8" ry="6"/><ellipse cx="223" cy="88" rx="4.5" ry="3.5"/><ellipse cx="253" cy="70" rx="8" ry="6"/><ellipse cx="250" cy="98" rx="7" ry="5.5"/><ellipse cx="205" cy="116" rx="7" ry="5.5"/><ellipse cx="211" cy="60" rx="7" ry="5"/></g>
     <g fill="#3B240B"><circle cx="211" cy="91" r="1.1"/><circle cx="216" cy="91" r="1.1"/><circle cx="250" cy="69" r="1.1"/><circle cx="255" cy="69" r="1.1"/><circle cx="248" cy="97" r="1"/><circle cx="252" cy="97" r="1"/><circle cx="203" cy="115" r="1"/><circle cx="207" cy="115" r="1"/></g>
     <path d="M212 94 q1.5 1.5 3 0 M251 72 q1.5 1.5 3 0" stroke="#3B240B" fill="none"/>
     <path d="M112 182 Q108 162 138 162 H226 Q256 162 252 182 Q250 190 238 190 H126 Q114 190 112 182 Z" fill="#D08A3E"/><path d="M122 170 Q130 165 144 165 H222 Q236 165 242 170" fill="none" stroke="#EBB267" stroke-width="4" stroke-linecap="round"/>
     <path d="M140 178 q8 -9 18 -12 M170 178 q8 -9 18 -12 M200 178 q8 -9 18 -12" stroke="#FBE3B4" stroke-width="5" stroke-linecap="round" fill="none"/>`,
    "#FCE8CF",
  ),
  relatedSlugs: ["how-fish-sauce-is-made", "why-popcorn-pops", "pho-broth-chemistry"],
  vocabulary: [
    {
      id: "yeast",
      term: { en: "yeast", vi: "men nở" },
      explanation: { en: "A tiny single-celled fungus. It eats sugar and makes gas.", vi: "Loại nấm tí hon chỉ có một tế bào. Nó ăn đường và tạo ra khí." },
    },
    {
      id: "fermentation",
      term: { en: "fermentation", vi: "lên men" },
      explanation: { en: "The way yeast gets energy from sugar without oxygen, making carbon dioxide and alcohol.", vi: "Cách men lấy năng lượng từ đường khi không có oxygen, đồng thời tạo ra khí carbon dioxide và rượu." },
    },
    {
      id: "carbon-dioxide",
      term: { en: "carbon dioxide", vi: "khí carbon dioxide" },
      explanation: { en: "The gas that puffs up dough. You breathe it out too.", vi: "Khí làm bột phồng lên. Bạn cũng thở ra khí này. Nhiều người còn gọi nó là khí carbonic." },
    },
    {
      id: "gluten",
      term: { en: "gluten", vi: "gluten" },
      explanation: { en: "A stretchy web of proteins that forms when wheat flour gets wet.", vi: "Mạng lưới protein dẻo dai, hình thành khi bột mì gặp nước." },
    },
    {
      id: "oven-spring",
      term: { en: "oven spring", vi: "độ nở trong lò" },
      explanation: { en: "The quick rise of dough in its first minutes in a hot oven.", vi: "Lần phồng nhanh của bột trong những phút đầu ở lò nóng." },
    },
  ],
  mythReality: {
    en: {
      myth: "The yeast in a baked loaf is still alive.",
      reality: "Yeast dies at about 60 °C, and the inside of a loaf passes 90 °C before it is done. The yeast has finished its job by then.",
    },
    vi: {
      myth: "Men trong ổ bánh mì chín vẫn còn sống.",
      reality: "Men chết ở khoảng 60 °C, mà ruột bánh nóng hơn 90 °C mới chín. Khi ấy men đã làm xong việc của mình.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: two balls of the same dough wait for an hour. One is in the fridge, one on a warm shelf. Which grows more?",
      choices: ["The one in the fridge", "They grow the same", "The one on the warm shelf"],
      correctIndex: 2,
      explanation: "Yeast works much faster when it is warm. In the fridge it slows right down.",
    },
    vi: {
      question: "Đoán trước nhé: hai cục bột giống nhau chờ một tiếng, một cục trong tủ lạnh, một cục ở chỗ ấm. Cục nào nở to hơn?",
      choices: ["Cục trong tủ lạnh", "Hai cục như nhau", "Cục ở chỗ ấm"],
      correctIndex: 2,
      explanation: "Men làm việc nhanh hơn nhiều khi ấm. Trong tủ lạnh, men chậm hẳn lại.",
    },
  },
  coReadPrompts: {
    en: [
      "Look at a slice of bread. Are the holes big or small? How did they get there?",
      "What other foods do we eat that tiny living things helped to make?",
      "If you were a yeast, where in our kitchen would you like to live?",
    ],
    vi: [
      "Nhìn lát bánh mì xem lỗ to hay nhỏ. Vì sao có những lỗ ấy?",
      "Nhà mình còn ăn món nào do những sinh vật tí hon góp sức làm ra?",
      "Nếu con là một con men, con thích ở chỗ nào trong bếp?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does bread puff up?",
        dek: "Tiny living helpers fill the dough with gas.",
        body: "Squeeze a slice of bread. It's soft and full of holes. Who made the holes?\n\nMeet yeast! It is alive, and so tiny that you can't see one alone. Bakers mix yeast with flour and water. The yeast eats sugar in the dough and lets out gas, like little burps.\n\nThe dough is stretchy, so it holds the gas like lots of small balloons. Puff! It grows.\n\nIn the hot oven the dough turns firm. The gas drifts away, but the holes stay.",
        keyTakeaways: [
          "Yeast is a tiny living thing.",
          "It eats sugar and makes gas.",
          "Stretchy dough traps the gas, so bread is full of holes.",
        ],
        didYouKnow: "One small packet of dry yeast holds billions of yeast cells, all fast asleep until they get water.",
        quiz: {
          question: "What makes the holes in bread?",
          choices: ["Gas from yeast", "A baker's finger", "Melted ice"],
          correctIndex: 0,
          explanation: "Yeast lets out gas, and the dough traps it in bubbles.",
        },
        previewQuestion: "What tiny helper lives in bread dough?",
        tryAtHome: {
          title: "Puffy dough race",
          materials: ["A grown-up", "One cup of flour", "One teaspoon of dry yeast", "One teaspoon of sugar", "Lukewarm water", "Two clear cups"],
          steps: [
            "Mix the flour, yeast and sugar. Add lukewarm water a little at a time until you have soft dough.",
            "Press half into each cup and mark the top with tape.",
            "Put one cup in the fridge and one in a warm place. Cover both loosely.",
            "Look again after an hour. Which dough won? Don't eat the raw dough.",
          ],
        },
      },
      explorer: {
        title: "A net full of gas",
        dek: "Bread needs two things at once: a gas maker and a gas catcher.",
        body: "Baker's yeast is a fungus made of single cells. Dry yeast is asleep. Give it warm water and food and it wakes up. It takes in sugar and turns it into carbon dioxide gas and a little alcohol. This is called fermentation.\n\nGas alone would just escape. That's where flour helps. When wheat flour gets wet, two of its proteins join to make gluten, a web that is both stretchy and strong. Kneading lines the strands up, so the web can hold bubbles as they swell.\n\nTemperature sets the pace. Yeast does very little in the fridge, works best at about 30 to 35 °C, and dies at about 60 °C. Bakers usually keep dough a bit cooler than its fastest point, because slower dough has more flavor.\n\nIn the oven the dough leaps up one last time. This is oven spring. Then the heat sets the walls around the bubbles.",
        keyTakeaways: [
          "Fermentation turns sugar into carbon dioxide and alcohol.",
          "Gluten is a stretchy web that traps the gas.",
          "Yeast works best when warm and dies at about 60 °C.",
        ],
        didYouKnow: "Salt slows yeast down because it draws water out of the cells. It also makes the gluten stronger.",
        quiz: {
          question: "Why do bakers knead dough?",
          choices: ["To cool it down before baking", "So the gluten can hold gas", "To kill all the yeast inside"],
          correctIndex: 1,
          explanation: "Kneading lines up the gluten into a strong, stretchy web that can hold bubbles as they grow.",
        },
        previewQuestion: "Why doesn't the gas simply leak out of the dough?",
        tryAtHome: {
          title: "Find the gluten",
          materials: ["Half a cup of wheat flour", "Water", "A bowl"],
          steps: [
            "Mix the flour with just enough water to make a firm ball. Knead it for five minutes and let it rest for ten.",
            "Squeeze the ball gently in a bowl of cool water. The water turns milky as starch washes out.",
            "Change the water and keep going until it stays nearly clear.",
            "Stretch what is left. That rubbery stuff is gluten, the net that holds the bubbles.",
          ],
        },
      },
      adult: {
        title: "Bread: a living foam that sets",
        dek: "Yeast supplies the gas, gluten holds it, and the oven turns the foam into a loaf.",
        body: "Bread dough is a foam that you help to grow. Yeast supplies the gas. It breaks down sugars and gives off carbon dioxide and alcohol. Some sugar comes from the recipe, and enzymes free more of it from the starch in the flour. There is little time for the yeast to multiply in ordinary dough. The rise comes almost entirely from gas made by the cells you added.\n\nGluten provides the walls. Water lets two wheat proteins, glutenin and gliadin, form an elastic network, and kneading or folding strengthens it. Let dough rise too long and the walls stretch until they burst, and the loaf collapses.\n\nTemperature is the baker's main control. Yeast ferments fastest at about 30 to 35 °C, but flavor develops better in cooler dough. A night in the fridge slows the yeast and gives more complex flavors.\n\nIn the oven, several things happen in turn. Yeast speeds up, then dies at about 60 °C. Gas expands and some water becomes steam, which gives the quick rise called oven spring. Starch swells and the proteins set, so the crumb keeps its shape. The crust dries and browns. A simple loaf is done when its center reaches about 91 to 97 °C.\n\nIn Vietnam, the baguette arrived with French rule in the 19th century. By the 1950s, Saigon had made it into its own bánh mì.",
        keyTakeaways: [
          "Dough is a foam: yeast makes the gas and gluten builds the walls.",
          "Cooler, slower rising gives more flavor.",
          "Heat kills the yeast, expands the gas and then sets the crumb.",
        ],
        didYouKnow: "Leaving dough to rise for too long can make a flatter loaf. The bubbles burst and the gluten collapses.",
        quiz: {
          question: "Where does most of the rise in ordinary dough come from?",
          choices: ["Yeast cells multiplying many times", "Air blown in by the oven", "Gas made by the yeast you added"],
          correctIndex: 2,
          explanation: "Yeast takes hours to begin multiplying in dough. The rise is almost all gas from fermentation.",
        },
        previewQuestion: "Why do many bakers leave their dough in the fridge overnight?",
      },
      deep_dive: {
        title: "From fermentation to crumb: the physics and biology of a loaf",
        dek: "Anaerobic metabolism, a viscoelastic network, and a foam that turns into a sponge at the right moment.",
        body: "Baker's yeast, Saccharomyces cerevisiae, uses up the oxygen in dough within minutes of mixing. After that it ferments: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Yeast can take in only small sugars, so enzymes from the flour and the yeast must first cut starch and larger sugars down to size. Salt slows the process by drawing water from the cells through osmosis.\n\nNew bubbles rarely appear out of nothing. Mixing folds tiny air pockets into the dough. Carbon dioxide first dissolves in the water of the dough and then moves into those pockets, which grow. Punching down or folding dough divides large bubbles and spreads the yeast and its food again.\n\nThe walls are viscoelastic, which means they partly flow and partly spring back. Glutenin forms large networks joined by disulphide bonds and gives elasticity. Gliadin lets the dough flow. Too little strength and gas escapes. Too much and the dough resists expansion.\n\nHeating brings overlapping changes. Fermentation speeds up at first, becomes very slow between about 47 and 55 °C, and stops for good at about 60 °C. Gas expands, dissolved carbon dioxide comes out of the water, and alcohol and water evaporate. One published calculation gives water vapor some 60 percent of the expansion in the oven. Starch granules begin to swell from about 55 °C or higher, depending on the plant and the water available, and the proteins set. Walls between bubbles then rupture, and a foam of closed cells becomes a sponge of open ones. If this happens before the walls are firm, the loaf sinks.\n\nThe surface follows its own path. Once it dries, it can get far hotter than the moist crumb, and Maillard reactions between amino acids and sugars produce brown colors and many aromas. The crumb stays pale because its water keeps it at or below about 100 °C.\n\nThe game in this app shows each stage at once. In a real oven, heat moves inward, so the crust can be brown while the center is still catching up.",
        keyTakeaways: [
          "Yeast in dough mostly ferments without oxygen and hardly multiplies.",
          "Bubbles grow from air pockets folded in during mixing.",
          "A good loaf changes from closed foam to open sponge just as its walls set.",
        ],
        didYouKnow: "The oldest known evidence of bread-making comes from a 14,500-year-old site in Jordan. That is older than farming.",
        quiz: {
          question: "Why does the crumb stay pale while the crust browns?",
          choices: ["The moist inside stays cooler", "It contains no protein at all", "The yeast eats up the brown color"],
          correctIndex: 0,
          explanation: "Browning needs a hot, dry surface. The water inside keeps the crumb at about 100 °C or below.",
        },
        previewQuestion: "If mixing makes the bubbles, what does yeast really do?",
        openQuestions: [
          "What exactly triggers the walls between bubbles to open during baking?",
          "How can gluten-free doughs hold gas as well as wheat dough does?",
          "How do the many wild microbes in sourdough settle into a stable community?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao bánh mì phồng lên?",
        dek: "Những người thợ tí hon còn sống làm bột đầy khí.",
        body: "Bạn bóp thử lát bánh mì xem. Mềm ơi là mềm, lại đầy lỗ nhỏ. Ai đã tạo ra những lỗ ấy?\n\nĐó là men nở! Men là sinh vật sống, bé đến mức bạn không nhìn thấy được từng con một. Người thợ trộn men với bột mì và nước. Men ăn đường ở trong bột rồi nhả ra khí, giống như ợ hơi những cái tí xíu.\n\nCục bột rất dẻo nên giữ khí lại, như có vô số quả bóng nhỏ bên trong. Phồng! Bột to dần lên.\n\nVào lò nóng, bột cứng lại. Khí bay đi mất, còn các lỗ nhỏ thì ở lại.",
        keyTakeaways: [
          "Men nở là một sinh vật sống tí hon.",
          "Men ăn đường và nhả ra khí.",
          "Bột dẻo giữ khí lại nên bánh mì có nhiều lỗ.",
        ],
        didYouKnow: "Một gói men khô nhỏ chứa hàng tỉ tế bào men. Tất cả đều ngủ say cho đến khi gặp nước.",
        quiz: {
          question: "Lỗ trong bánh mì do đâu mà có?",
          choices: ["Do khí của men", "Do ngón tay người thợ", "Do đá tan"],
          correctIndex: 0,
          explanation: "Men nhả ra khí, và bột giữ khí lại thành bọt.",
        },
        previewQuestion: "Người thợ tí hon nào sống trong bột bánh mì?",
        tryAtHome: {
          title: "Cuộc đua bột nở",
          materials: ["Một người lớn", "Một bát con bột mì", "Một thìa cà phê men khô", "Một thìa cà phê đường", "Nước hơi âm ấm", "Hai chiếc cốc trong"],
          steps: [
            "Trộn bột mì, men và đường. Thêm nước ấm từng chút một đến khi được cục bột mềm.",
            "Ấn mỗi nửa cục bột vào một cốc, dán băng dính đánh dấu mặt bột.",
            "Để một cốc trong tủ lạnh, một cốc ở chỗ ấm. Đậy hờ cả hai.",
            "Một tiếng sau xem lại. Cốc nào thắng? Nhớ đừng ăn bột sống nhé.",
          ],
        },
      },
      explorer: {
        title: "Tấm lưới đầy khí",
        dek: "Bánh mì cần cùng lúc hai thứ: một thứ tạo khí và một thứ giữ khí.",
        body: "Men nở là loại nấm chỉ gồm một tế bào. Men khô đang ngủ. Có nước ấm và thức ăn, nó tỉnh dậy. Nó hấp thụ đường rồi biến thành khí carbon dioxide và một chút rượu. Quá trình này gọi là lên men.\n\nChỉ có khí thôi thì khí sẽ bay mất. Lúc này bột mì vào cuộc. Khi bột mì gặp nước, hai loại protein trong bột kết lại thành gluten, một mạng lưới vừa co giãn vừa chắc. Nhào bột giúp các sợi xếp ngay ngắn, nhờ vậy lưới giữ được bọt khí đang lớn dần.\n\nNhiệt độ quyết định nhanh hay chậm. Trong tủ lạnh men gần như không làm gì, ở khoảng 30 đến 35 °C men khỏe nhất, còn khoảng 60 °C thì men chết. Thợ làm bánh thường giữ bột mát hơn mức nhanh nhất một chút, vì bột nở chậm thì bánh thơm ngon hơn.\n\nVào lò, bột vọt lên một lần cuối. Người ta gọi đó là độ nở trong lò. Sau đó, sức nóng làm các vách quanh bọt khí cứng lại.",
        keyTakeaways: [
          "Lên men biến đường thành khí carbon dioxide và rượu.",
          "Gluten là mạng lưới dẻo dai giữ khí lại.",
          "Men làm việc tốt nhất khi ấm và chết ở khoảng 60 °C.",
        ],
        didYouKnow: "Muối làm men chậm lại vì nó hút nước ra khỏi tế bào men. Muối còn giúp gluten chắc hơn.",
        quiz: {
          question: "Vì sao thợ làm bánh phải nhào bột?",
          choices: ["Để bột nguội bớt trước khi nướng", "Để gluten giữ được bọt khí", "Để giết hết men trong bột"],
          correctIndex: 1,
          explanation: "Nhào bột làm gluten xếp ngay ngắn thành mạng lưới chắc và dẻo, giữ được bọt khí khi chúng lớn lên.",
        },
        previewQuestion: "Vì sao khí không thoát hết ra khỏi cục bột?",
        tryAtHome: {
          title: "Đi tìm gluten",
          materials: ["Nửa bát con bột mì", "Nước", "Một cái bát to"],
          steps: [
            "Trộn bột với vừa đủ nước thành cục bột chắc. Nhào năm phút rồi để nghỉ mười phút.",
            "Bóp nhẹ cục bột trong bát nước mát. Nước đục như sữa vì tinh bột trôi ra.",
            "Thay nước và làm tiếp đến khi nước gần trong.",
            "Kéo thử phần còn lại. Thứ dai như cao su ấy là gluten, tấm lưới giữ bọt khí.",
          ],
        },
      },
      adult: {
        title: "Bánh mì: một khối bọt sống đông cứng lại",
        dek: "Men tạo khí, gluten giữ khí, còn lò nướng biến khối bọt thành ổ bánh.",
        body: "Bột bánh mì là một khối bọt mà bạn giúp nó lớn lên. Men cung cấp khí. Nó phân giải đường, nhả ra khí carbon dioxide và rượu. Một phần đường có sẵn trong công thức, phần khác do các enzyme tách ra từ tinh bột trong bột mì. Trong mẻ bột thông thường, men không có đủ thời gian để sinh sôi. Bột nở gần như hoàn toàn nhờ khí do chính lượng men bạn cho vào tạo ra.\n\nGluten làm nên các vách ngăn. Nước giúp hai loại protein của lúa mì là glutenin và gliadin kết thành mạng lưới đàn hồi, còn nhào hoặc gấp bột làm mạng lưới chắc hơn. Nếu ủ quá lâu, vách căng đến vỡ và ổ bánh xẹp xuống.\n\nNhiệt độ là công cụ chính của thợ làm bánh. Men lên men nhanh nhất ở khoảng 30 đến 35 °C, nhưng hương vị lại phát triển tốt hơn khi bột mát. Ủ qua đêm trong tủ lạnh làm men chậm lại và cho hương vị phong phú hơn.\n\nTrong lò, nhiều việc nối tiếp nhau xảy ra. Men tăng tốc rồi chết ở khoảng 60 °C. Khí nở ra, một phần nước hóa hơi, tạo nên cú phồng nhanh trong lò. Tinh bột trương lên, protein đông lại nên ruột bánh giữ được hình dạng. Vỏ bánh khô đi và ngả vàng nâu. Ổ bánh mì đơn giản chín khi tâm bánh đạt khoảng 91 đến 97 °C.\n\nỞ Việt Nam, ổ bánh mì dài kiểu Pháp theo chân người Pháp vào từ thế kỷ 19. Đến những năm 1950, Sài Gòn đã biến nó thành món bánh mì kẹp của riêng mình.",
        keyTakeaways: [
          "Bột là một khối bọt: men tạo khí, gluten dựng vách.",
          "Bột nở chậm ở chỗ mát thì bánh nhiều hương vị hơn.",
          "Nhiệt giết men, làm khí nở ra rồi làm ruột bánh đông lại.",
        ],
        didYouKnow: "Ủ bột quá lâu có thể khiến bánh dẹt hơn. Các bọt khí vỡ ra và mạng gluten sụp xuống.",
        quiz: {
          question: "Trong mẻ bột thông thường, bột nở chủ yếu nhờ đâu?",
          choices: ["Men sinh sôi lên nhiều lần", "Không khí do lò thổi vào", "Khí do lượng men cho vào tạo ra"],
          correctIndex: 2,
          explanation: "Men cần vài giờ mới bắt đầu sinh sôi trong bột. Bột nở gần như hoàn toàn nhờ khí lên men.",
        },
        previewQuestion: "Vì sao nhiều thợ làm bánh để bột trong tủ lạnh qua đêm?",
      },
      deep_dive: {
        title: "Từ lên men đến ruột bánh: vật lý và sinh học của một ổ bánh mì",
        dek: "Chuyển hóa không cần oxygen, mạng lưới vừa nhớt vừa đàn hồi, và khối bọt hóa thành miếng xốp đúng lúc.",
        body: "Men bánh mì, tên khoa học là Saccharomyces cerevisiae, dùng hết oxygen trong bột chỉ vài phút sau khi trộn. Từ đó nó chuyển sang lên men: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Men chỉ hấp thụ được những phân tử đường nhỏ, nên enzyme của bột mì và của men phải cắt nhỏ tinh bột và các loại đường lớn trước. Muối làm chậm quá trình này vì hút nước ra khỏi tế bào men theo cơ chế thẩm thấu.\n\nBọt khí mới hiếm khi tự nhiên xuất hiện. Khi trộn, những túi không khí tí hon bị cuốn vào bột. Khí carbon dioxide ban đầu tan trong nước của khối bột, sau đó đi vào các túi khí ấy và làm chúng lớn lên. Đấm hoặc gấp bột sẽ chia nhỏ các bọt lớn, đồng thời phân bố lại men và thức ăn của men.\n\nVách của bọt có tính nhớt đàn hồi, nghĩa là vừa chảy được vừa co lại được. Glutenin tạo thành mạng lưới lớn nhờ các cầu nối disulfide và cho tính đàn hồi. Gliadin giúp bột chảy và giãn. Mạng quá yếu thì khí thoát ra. Mạng quá chắc thì bột khó nở.\n\nKhi nướng, nhiều biến đổi diễn ra chồng lên nhau. Lúc đầu men hoạt động nhanh hơn, đến khoảng 47 đến 55 °C thì rất chậm, và khoảng 60 °C thì ngừng hẳn. Khí nở ra, khí carbon dioxide hòa tan thoát khỏi nước, rượu và nước bay hơi. Một tính toán đã công bố cho rằng hơi nước đóng góp chừng 60 phần trăm độ nở trong lò. Hạt tinh bột bắt đầu trương từ khoảng 55 °C trở lên, tùy loại cây và lượng nước, còn protein thì đông lại. Sau đó vách giữa các bọt vỡ ra, khối bọt kín trở thành miếng xốp thông nhau. Nếu điều này xảy ra khi vách chưa đủ cứng, ổ bánh sẽ xẹp.\n\nBề mặt bánh đi theo con đường riêng. Khi đã khô, nó nóng hơn ruột bánh ẩm rất nhiều, và phản ứng Maillard giữa amino acid với đường tạo ra màu nâu cùng vô số mùi thơm. Ruột bánh vẫn trắng vì nước giữ nhiệt độ ở đó không vượt quá khoảng 100 °C.\n\nTrò chơi trong ứng dụng cho thấy từng giai đoạn ngay tức thì. Trong lò thật, nhiệt đi dần từ ngoài vào trong, nên vỏ bánh có thể đã vàng mà tâm bánh vẫn chưa chín.",
        keyTakeaways: [
          "Trong bột, men chủ yếu lên men không cần oxygen và hầu như không sinh sôi.",
          "Bọt khí lớn lên từ những túi không khí bị cuốn vào khi trộn.",
          "Bánh ngon khi khối bọt kín hóa thành miếng xốp đúng lúc vách bọt cứng lại.",
        ],
        didYouKnow: "Bằng chứng cổ nhất về việc làm bánh mì được tìm thấy ở một di chỉ 14.500 năm tuổi tại Jordan. Nó còn lâu đời hơn cả nghề nông.",
        quiz: {
          question: "Vì sao ruột bánh vẫn trắng trong khi vỏ bánh ngả nâu?",
          choices: ["Phần ruột ẩm không đủ nóng", "Ruột bánh không hề có protein", "Men đã ăn hết màu nâu bên trong"],
          correctIndex: 0,
          explanation: "Muốn ngả nâu, bề mặt phải thật nóng và khô. Nước giữ cho ruột bánh chỉ ở khoảng 100 °C trở xuống.",
        },
        previewQuestion: "Nếu bọt khí có từ lúc trộn bột, vậy men thực sự làm gì?",
        openQuestions: [
          "Chính xác điều gì khiến vách giữa các bọt khí mở ra khi nướng?",
          "Làm sao để bột không gluten giữ khí tốt như bột mì?",
          "Các vi sinh vật hoang dã trong bột chua hình thành một cộng đồng ổn định bằng cách nào?",
        ],
      },
    },
  },
});
