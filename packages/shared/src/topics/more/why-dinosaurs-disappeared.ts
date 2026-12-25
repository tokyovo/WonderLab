import { defineTopic, svg } from "../../define.ts";

export const whyDinosaursDisappeared = defineTopic({
  slug: "why-dinosaurs-disappeared",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 0 H320 V70 Q240 96 160 84 Q70 72 0 96 Z" fill="#5B3A5E"/>
     <path d="M0 60 Q90 40 170 58 Q250 74 320 48 V112 H0 Z" fill="#C8553D" opacity="0.75"/>
     <path d="M0 92 Q90 74 170 88 Q250 100 320 80 V130 H0 Z" fill="#F4A261" opacity="0.85"/>
     <circle cx="60" cy="86" r="18" fill="#FFD98A" opacity="0.75"/>
     <g fill="#3E2B45" opacity="0.6"><ellipse cx="40" cy="22" rx="46" ry="11"/><ellipse cx="128" cy="12" rx="44" ry="9"/><ellipse cx="292" cy="20" rx="40" ry="10"/><ellipse cx="90" cy="48" rx="34" ry="7"/></g>
     <path d="M296 -8 L226 58 L238 70 L318 18 Z" fill="#F6C453" opacity="0.65"/><path d="M306 -8 L228 62 L236 68 L318 8 Z" fill="#FFF1C1" opacity="0.85"/>
     <circle cx="230" cy="66" r="13" fill="#6B4A3A"/><circle cx="226" cy="62" r="3" fill="#4E3529"/><circle cx="234" cy="70" r="2.4" fill="#4E3529"/><path d="M218 72 A13 13 0 0 0 238 76" stroke="#FFB347" stroke-width="4" fill="none" stroke-linecap="round"/>
     <path d="M0 118 L34 98 L62 114 L96 94 L134 118 L190 104 L240 118 L286 100 L320 116 V140 H0 Z" fill="#6E4555"/>
     <path d="M0 132 Q80 116 160 128 Q240 140 320 124 V200 H0 Z" fill="#5E6B3C"/>
     <path d="M0 160 Q90 146 180 160 Q250 170 320 156 V200 H0 Z" fill="#46532F"/>
     <g fill="#3B7A57"><path d="M18 150 Q44 146 58 128 Q74 108 96 112 Q108 114 114 122 L120 92 Q122 76 138 76 Q156 78 158 90 L136 94 Q132 120 122 138 Q114 152 96 152 L94 178 H84 L82 154 H66 L62 178 H52 L52 150 Q36 156 18 150 Z"/></g>
     <circle cx="141" cy="83" r="2" fill="#1B2B22"/><path d="M146 91 H157" stroke="#234E38" stroke-width="1.6"/>
     <g fill="#2C5E43"><circle cx="78" cy="122" r="3.4"/><circle cx="92" cy="120" r="3"/><circle cx="66" cy="134" r="3"/><circle cx="104" cy="130" r="3"/><circle cx="86" cy="134" r="2.6"/></g>
     <g transform="translate(-26 0)"><path d="M184 166 Q188 146 212 142 Q232 140 242 150 L248 140 Q252 132 262 134 Q276 136 280 148 L286 154 Q282 162 270 162 L258 162 Q250 170 240 170 L238 184 H229 L227 172 H208 L205 184 H196 L196 170 Q188 172 176 176 Z" fill="#A9714B"/><path d="M250 156 Q236 146 240 128 Q252 126 260 136 Q262 148 250 156 Z" fill="#D9A066"/><path d="M264 136 L272 116 L270 138 Z M258 135 L262 114 L266 136 Z M279 148 L288 140 L284 152 Z" fill="#FBF1DC"/><circle cx="269" cy="146" r="2" fill="#2B1C12"/><path d="M275 157 H284" stroke="#7A4E31" stroke-width="1.6"/></g>
     <path d="M302 200 Q300 170 306 148" stroke="#5A3E2B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M305 162 Q292 158 282 164 M304 174 Q314 170 320 172" stroke="#5A3E2B" stroke-width="3.4" fill="none" stroke-linecap="round"/>
     <g transform="translate(291 151)"><path d="M-10 6 Q-10 -6 2 -7 Q10 -8 11 -1 Q11 9 0 10 Q-7 10 -10 6 Z" fill="#F6C453"/><path d="M-9 5 L-19 9 L-9 9 Z" fill="#D99A2B"/><path d="M-4 0 Q-8 6 -1 7 Q5 6 4 1 Z" fill="#D99A2B"/><circle cx="6" cy="-3" r="1.6" fill="#2B1C12"/><path d="M11 -3 L17 0 L11 2 Z" fill="#E76F51"/></g>
     <g stroke="#7E9450" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M14 196 q-2 -12 -8 -16 M14 196 q0 -14 4 -20 M14 196 q4 -10 12 -12"/><path d="M150 198 q-2 -12 -8 -16 M150 198 q0 -14 4 -20 M150 198 q4 -10 12 -12"/><path d="M256 198 q-2 -10 -7 -13 M256 198 q0 -12 3 -16"/></g>`,
    "#F4A261",
  ),
  relatedSlugs: ["how-fossils-form", "how-evolution-works", "what-are-shooting-stars"],
  vocabulary: [
    {
      id: "asteroid",
      term: { en: "asteroid", vi: "tiểu hành tinh" },
      explanation: {
        en: "A rocky object that orbits the Sun and is smaller than a planet.",
        vi: "Thiên thể bằng đá quay quanh Mặt Trời, nhỏ hơn hành tinh.",
      },
    },
    {
      id: "extinction",
      term: { en: "extinction", vi: "tuyệt chủng" },
      explanation: {
        en: "When the last member of a kind of living thing dies.",
        vi: "Khi cá thể cuối cùng của một loài sinh vật chết đi.",
      },
    },
    {
      id: "non-avian-dinosaur",
      term: { en: "non-avian dinosaur", vi: "khủng long không phải chim" },
      explanation: {
        en: "Any dinosaur that isn't a bird, such as Triceratops. All of them are extinct.",
        vi: "Mọi khủng long không thuộc nhóm chim, như Triceratops. Tất cả đều đã tuyệt chủng.",
      },
    },
    {
      id: "impact-winter",
      term: { en: "impact winter", vi: "mùa đông va chạm" },
      explanation: {
        en: "A long cold, dark time after a giant impact fills the sky with dust and soot.",
        vi: "Thời kỳ lạnh và tối kéo dài sau một vụ va chạm khổng lồ khiến bầu trời đầy bụi và muội.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "All the dinosaurs died out 66 million years ago.",
      reality: "All dinosaurs except some birds died out. Birds evolved from small meat-eating dinosaurs, so scientists count them as living dinosaurs.",
    },
    vi: {
      myth: "Tất cả khủng long đã tuyệt chủng cách đây 66 triệu năm.",
      reality: "Mọi khủng long đều tuyệt chủng, trừ một số loài chim. Chim tiến hóa từ những khủng long ăn thịt nhỏ, nên các nhà khoa học xem chim là khủng long còn sống.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how wide was the asteroid that struck 66 million years ago?",
      choices: ["As wide as a football pitch is long", "10 to 15 km, about the size of a city", "As wide as the Moon"],
      correctIndex: 1,
      explanation: "It was 10 to 15 km across, but it hit so fast that it left a crater at least 150 km wide.",
    },
    vi: {
      question: "Đoán trước: tiểu hành tinh lao xuống 66 triệu năm trước rộng bao nhiêu?",
      choices: ["Bằng chiều dài một sân bóng đá", "10 đến 15 km, cỡ một thành phố", "Rộng bằng Mặt Trăng"],
      correctIndex: 1,
      explanation: "Nó rộng 10 đến 15 km, nhưng lao xuống nhanh đến mức để lại một hố rộng ít nhất 150 km.",
    },
  },
  coReadPrompts: {
    en: [
      "What do a chicken and a T. rex have in common?",
      "If the Sun went dim for a year, which foods would run out first at home?",
      "Why might it have helped to be small after the asteroid hit?",
    ],
    vi: [
      "Con gà và T. rex có điểm gì giống nhau?",
      "Nếu Mặt Trời mờ đi suốt một năm, nhà mình sẽ hết món ăn nào trước?",
      "Vì sao sau vụ va chạm, thân hình nhỏ lại có thể là lợi thế?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why did the dinosaurs disappear?",
        dek: "A giant space rock changed the whole world, but one group of dinosaurs is still with us.",
        body: "Long, long ago, a rock as wide as a city fell from space. It hit Earth very hard.\n\nDust and soot flew up and spread around the world. The Sun looked dim, and the air turned cold. Plants stopped growing. Animals that ate plants went hungry, and then the hunters did too.\n\nBig dinosaurs like T. rex died out. But some small birds lived. Birds are dinosaurs too! So when you hear a rooster crow, you're hearing a dinosaur.",
        keyTakeaways: ["A giant space rock hit Earth 66 million years ago.", "Dark, cold days left many animals without food.", "Birds are dinosaurs that are still alive."],
        didYouKnow: "T. rex and the pigeon both belong to a dinosaur group called theropods.",
        quiz: {
          question: "Why did plants stop growing?",
          choices: ["Dust and soot dimmed the Sun", "Dinosaurs ate every seed", "It rained for too long"],
          correctIndex: 0,
          explanation: "Plants need sunlight, and the sky was full of dust and soot.",
        },
        previewQuestion: "Guess: is there a dinosaur living near your home?",
        tryAtHome: {
          title: "Make a crater",
          materials: ["A deep tray", "Flour", "A little cocoa powder", "A small ball"],
          steps: ["Fill the tray with flour and sprinkle cocoa on top.", "Drop the ball from as high as your chest.", "Look at the hole. Is it wider than the ball? How far did the flour fly?"],
        },
      },
      explorer: {
        title: "The day that changed life on Earth",
        dek: "An asteroid started a chain of disasters 66 million years ago. Most dinosaurs didn't survive it.",
        body: "Sixty-six million years ago, an asteroid 10 to 15 km wide struck near the Yucatán Peninsula in Mexico. It left the Chicxulub crater, now buried under rock and sea.\n\nNear the crash, the blast, heat and giant waves destroyed everything. The worst problem for the rest of the planet came later. Dust, soot and sulfur dimmed the sunlight, and the world cooled. Plants and ocean plankton struggled to make food. Hunger then climbed the food chain, from plant eaters to hunters.\n\nAbout three quarters of all species vanished. Every dinosaur that wasn't a bird was lost. So were pterosaurs and many sea reptiles, which weren't dinosaurs at all.\n\nSome birds came through. Being small, eating many kinds of food and being able to fly probably all helped. Small mammals survived too. In the emptied world, they evolved into bats, whales, horses and, much later, us.",
        keyTakeaways: ["The Chicxulub impact set off global darkness and cooling.", "The food chain collapsed from the bottom up.", "Birds are the only dinosaurs that survived."],
        didYouKnow: "Fossil fish that died just after the impact show it was spring in the northern half of the world.",
        quiz: {
          question: "Which of these was NOT a dinosaur?",
          choices: ["Triceratops", "A sparrow", "A pterosaur"],
          correctIndex: 2,
          explanation: "Pterosaurs were flying reptiles, close relatives of dinosaurs. A sparrow, like every bird, is a dinosaur.",
        },
        previewQuestion: "How can a rock in Mexico harm animals on the other side of the world?",
        tryAtHome: {
          title: "Dim the Sun",
          materials: ["Two pots of fast-growing seeds, such as mung beans", "A cardboard box", "Water", "A sunny window"],
          steps: ["Put both pots in the window. Cover one with the box to block the light.", "Water both the same amount for ten days.", "Compare their color and strength.", "Which would you like to eat if you were a plant-eating dinosaur?"],
        },
      },
      adult: {
        title: "What killed the non-bird dinosaurs?",
        dek: "The asteroid is the leading culprit, but the world it hit was already changing.",
        body: "The mass extinction at the end of the Cretaceous Period, 66 million years ago, removed about 75 percent of species. The victims included every non-bird dinosaur, the pterosaurs, the ammonites and most large marine reptiles. Very few land animals over 25 kg survived.\n\nThe main clue appeared in 1980. Luis and Walter Alvarez and their colleagues reported a thin clay layer rich in iridium, a metal rare in Earth's crust and more common in meteorites. In the early 1990s the matching crater was recognized at Chicxulub in Mexico. Its age fits the extinction.\n\nThe killing was mostly indirect. Dust, soot and sulfur reduced sunlight, temperatures fell, and photosynthesis faltered on land and at sea. Scientists still debate which material mattered most and how long the darkness lasted.\n\nOther stresses existed. Vast eruptions in India, known as the Deccan Traps, had been releasing gases for a long time and had affected climate. Some climate modeling favors the impact as the decisive blow, though researchers disagree about how much the volcanoes contributed.\n\nThen there are the survivors. Birds had already existed for tens of millions of years. Most of them died out too. A few lineages made it, perhaps because they were small, could fly and ate varied food. Today's 11,000 or more bird species descend from them.",
        keyTakeaways: ["About 75 percent of species were lost, including all non-bird dinosaurs.", "An iridium layer and the Chicxulub crater point to an asteroid.", "Volcanism may have added stress, but the impact is widely seen as decisive."],
        didYouKnow: "If the asteroid had arrived minutes later, it might have hit deeper water and thrown up less sunlight-blocking rock.",
        quiz: {
          question: "Why is iridium important evidence?",
          choices: ["Dinosaurs stored it in their bones", "It is common in meteorites", "It only forms in volcanoes"],
          correctIndex: 1,
          explanation: "Iridium is rare in Earth's crust. A worldwide spike of it suggests that a large space rock hit Earth.",
        },
        previewQuestion: "Was it the asteroid, the volcanoes or both?",
      },
      deep_dive: {
        title: "The K–Pg extinction: impact winter, selectivity and one surviving dinosaur lineage",
        dek: "The trigger is well dated. The precise kill mechanism, and why some birds passed through it, are less settled.",
        body: "The Cretaceous–Paleogene (K–Pg) boundary is marked in many places by a clay layer with raised iridium, shocked quartz and glass spherules. The debris is thickest near the Gulf of Mexico and points to Chicxulub, a buried structure whose diameter is usually put at 150 to 180 km. Dating places the extinction at 66.0 million years ago.\n\nThe environmental effects are studied with models constrained by sediments. Candidates for blocking light include sulfur aerosols, wildfire soot and rock dust. A 2023 study measured dust from a site in North Dakota and found more very fine particles than expected. In its simulations, silicate dust stayed in the air for up to 15 years, global temperature fell by as much as 15 °C, and photosynthesis was shut down for almost two years. These are model results, and estimates vary between studies.\n\nEven the season has been inferred. Growth patterns in fish bones from the Tanis site indicate that the impact came in the northern spring. That may have mattered, since many northern animals were breeding while southern ones were entering autumn.\n\nDeath was selective. Large bodies did badly on land. Food webs based on dead plant matter, as in rivers, seem to have been buffered. All non-avian dinosaurs vanished. Whether they were already declining is disputed, because the best final record comes from only one region, western North America.\n\nBirds were hit hard as well. Diverse toothed groups such as the enantiornithines disappeared. The lineages leading to ducks, chickens and ostriches had already split before the impact and passed through it. Small size, broad diets and flight are plausible advantages, but none explains everything, because many extinct birds were also small and could fly.\n\nThis is why paleontologists say \"non-avian dinosaurs\". Birds are nested within the theropods, so a group called dinosaurs that left them out would ignore their ancestry. In that strict sense, dinosaurs were reduced to a few lineages but never disappeared.",
        keyTakeaways: ["Iridium, shocked quartz and spherules tie the boundary layer to Chicxulub.", "Modeling suggests up to 15 °C of cooling and nearly two years without photosynthesis.", "Many birds also died out, and why the ancestors of modern birds survived is unresolved."],
        didYouKnow: "The largest land mammals didn't approach rhino size until many millions of years after the extinction.",
        quiz: {
          question: "Why do scientists say \"non-avian dinosaurs\"?",
          choices: ["Because birds are a branch of the dinosaurs", "Because some dinosaurs lived in the sea", "Because pterosaurs were dinosaurs"],
          correctIndex: 0,
          explanation: "Birds are theropod dinosaurs, so the extinct ones need a more exact name.",
        },
        previewQuestion: "If birds are dinosaurs, what exactly went extinct?",
        openQuestions: [
          "Which mattered most in the darkness: sulfur, soot or fine rock dust?",
          "Were non-avian dinosaurs already declining before the impact outside North America?",
          "Which traits let the ancestors of modern birds survive when other small flying birds did not?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao khủng long biến mất?",
        dek: "Một tảng đá vũ trụ khổng lồ làm cả thế giới thay đổi, nhưng có một nhóm khủng long vẫn ở quanh ta.",
        body: "Ngày xửa ngày xưa, một tảng đá to bằng cả thành phố rơi từ vũ trụ xuống. Nó đâm vào Trái Đất rất mạnh.\n\nBụi và muội bay lên, lan ra khắp thế giới. Mặt Trời mờ đi, trời trở lạnh. Cây cối ngừng lớn. Những con vật ăn cây bị đói, rồi đến lượt những con đi săn cũng đói.\n\nCác khủng long to lớn như T. rex tuyệt chủng. Nhưng một số loài chim nhỏ vẫn sống. Mà chim cũng là khủng long đấy! Vậy nên khi nghe gà trống gáy, bạn đang nghe tiếng một chú khủng long.",
        keyTakeaways: ["Một tảng đá vũ trụ khổng lồ đâm vào Trái Đất 66 triệu năm trước.", "Những ngày tối và lạnh khiến nhiều con vật không có gì ăn.", "Chim là khủng long vẫn còn sống."],
        didYouKnow: "T. rex và chim bồ câu cùng thuộc một nhóm khủng long gọi là khủng long chân thú.",
        quiz: {
          question: "Vì sao cây cối ngừng lớn?",
          choices: ["Bụi và muội che bớt Mặt Trời", "Khủng long ăn hết hạt giống", "Mưa quá lâu"],
          correctIndex: 0,
          explanation: "Cây cần ánh nắng, mà bầu trời lúc ấy đầy bụi và muội.",
        },
        previewQuestion: "Đoán xem: gần nhà bạn có khủng long nào đang sống không?",
        tryAtHome: {
          title: "Tạo một hố va chạm",
          materials: ["Một cái khay sâu lòng", "Bột mì", "Một ít bột ca cao", "Một quả bóng nhỏ"],
          steps: ["Đổ bột mì vào khay rồi rắc bột ca cao lên trên.", "Thả quả bóng từ độ cao ngang ngực bạn.", "Nhìn cái hố. Nó có rộng hơn quả bóng không? Bột văng xa đến đâu?"],
        },
      },
      explorer: {
        title: "Ngày làm thay đổi sự sống trên Trái Đất",
        dek: "Một tiểu hành tinh mở đầu chuỗi tai họa 66 triệu năm trước. Phần lớn khủng long không vượt qua được.",
        body: "Cách đây 66 triệu năm, một tiểu hành tinh rộng 10 đến 15 km lao xuống gần bán đảo Yucatán ở Mexico. Nó để lại hố Chicxulub, nay bị vùi dưới lớp đá và biển.\n\nGần nơi va chạm, vụ nổ, sức nóng và sóng khổng lồ phá hủy mọi thứ. Với phần còn lại của hành tinh, tai họa lớn nhất đến sau đó. Bụi, muội và lưu huỳnh làm ánh nắng yếu đi, và thế giới lạnh dần. Cây cối cùng sinh vật phù du dưới biển rất khó tạo ra thức ăn. Cơn đói leo dần lên chuỗi thức ăn, từ loài ăn thực vật đến loài ăn thịt.\n\nKhoảng ba phần tư số loài biến mất. Mọi khủng long không phải chim đều tuyệt chủng. Thằn lằn bay và nhiều bò sát biển cũng vậy, dù chúng không hề là khủng long.\n\nMột số loài chim đã vượt qua. Thân hình nhỏ, ăn được nhiều loại thức ăn và biết bay có lẽ đều giúp ích. Những loài thú nhỏ cũng sống sót. Trong một thế giới trống trải, chúng tiến hóa thành dơi, cá voi, ngựa và rất lâu về sau là chúng ta.",
        keyTakeaways: ["Vụ va chạm Chicxulub khiến toàn cầu tối và lạnh đi.", "Chuỗi thức ăn sụp đổ từ dưới lên trên.", "Chim là nhóm khủng long duy nhất sống sót."],
        didYouKnow: "Hóa thạch những con cá chết ngay sau vụ va chạm cho thấy khi ấy là mùa xuân ở nửa phía bắc Trái Đất.",
        quiz: {
          question: "Con nào sau đây KHÔNG phải khủng long?",
          choices: ["Triceratops", "Chim sẻ", "Thằn lằn bay"],
          correctIndex: 2,
          explanation: "Thằn lằn bay là bò sát biết bay, họ hàng gần của khủng long. Còn chim sẻ, như mọi loài chim, là khủng long.",
        },
        previewQuestion: "Làm sao một tảng đá ở Mexico lại hại được động vật ở tận bên kia Trái Đất?",
        tryAtHome: {
          title: "Che bớt Mặt Trời",
          materials: ["Hai chậu gieo hạt mau lớn, như đậu xanh", "Một hộp bìa cứng", "Nước", "Cửa sổ có nắng"],
          steps: ["Đặt cả hai chậu bên cửa sổ. Úp hộp lên một chậu để chắn sáng.", "Tưới lượng nước như nhau trong mười ngày.", "So sánh màu sắc và độ cứng cáp của hai chậu cây.", "Nếu là khủng long ăn thực vật, bạn muốn ăn chậu nào?"],
        },
      },
      adult: {
        title: "Điều gì đã giết các khủng long không phải chim?",
        dek: "Tiểu hành tinh là thủ phạm hàng đầu, nhưng thế giới mà nó lao vào vốn đã đang thay đổi.",
        body: "Cuộc đại tuyệt chủng cuối kỷ Phấn Trắng, 66 triệu năm trước, xóa sổ khoảng 75% số loài. Nạn nhân gồm mọi khủng long không phải chim, thằn lằn bay, cúc đá và phần lớn bò sát biển cỡ lớn. Rất ít động vật trên cạn nặng hơn 25 kg sống sót.\n\nManh mối chính xuất hiện năm 1980. Luis và Walter Alvarez cùng cộng sự công bố một lớp đất sét mỏng giàu iridium, kim loại hiếm trong vỏ Trái Đất và phổ biến hơn trong thiên thạch. Đầu thập niên 1990, chiếc hố tương ứng được nhận ra ở Chicxulub, Mexico. Tuổi của nó khớp với cuộc tuyệt chủng.\n\nPhần lớn sinh vật chết vì những hậu quả đến sau. Bụi, muội và lưu huỳnh làm giảm ánh nắng, nhiệt độ hạ xuống, và quang hợp suy yếu cả trên cạn lẫn dưới biển. Các nhà khoa học vẫn tranh luận xem chất nào tác động mạnh nhất và bóng tối kéo dài bao lâu.\n\nCòn có những áp lực khác. Các đợt phun trào khổng lồ ở Ấn Độ, gọi là Bẫy Deccan, đã nhả khí suốt thời gian dài và ảnh hưởng đến khí hậu. Một số mô hình khí hậu nghiêng về phía vụ va chạm là đòn quyết định, dù các nhà nghiên cứu chưa thống nhất núi lửa góp phần đến đâu.\n\nRồi đến những kẻ sống sót. Chim đã tồn tại từ hàng chục triệu năm trước đó. Phần lớn chúng cũng tuyệt chủng. Vài nhánh vượt qua, có lẽ nhờ nhỏ, biết bay và ăn được nhiều thứ. Hơn 11.000 loài chim ngày nay là con cháu của chúng.",
        keyTakeaways: ["Khoảng 75% số loài đã mất, trong đó có mọi khủng long không phải chim.", "Lớp iridium và hố Chicxulub chỉ về một tiểu hành tinh.", "Núi lửa có thể gây thêm áp lực, nhưng vụ va chạm được nhiều người xem là quyết định."],
        didYouKnow: "Nếu tiểu hành tinh đến muộn vài phút, nó có thể đã rơi vào vùng nước sâu hơn và hất lên ít đá che nắng hơn.",
        quiz: {
          question: "Vì sao iridium là bằng chứng quan trọng?",
          choices: ["Khủng long tích trữ nó trong xương", "Nó có nhiều trong thiên thạch", "Nó chỉ hình thành trong núi lửa"],
          correctIndex: 1,
          explanation: "Iridium rất hiếm trong vỏ Trái Đất. Lượng iridium tăng vọt trên toàn cầu gợi ý rằng một tảng đá vũ trụ lớn đã đâm vào Trái Đất.",
        },
        previewQuestion: "Do tiểu hành tinh, do núi lửa, hay do cả hai?",
      },
      deep_dive: {
        title: "Tuyệt chủng K–Pg: mùa đông va chạm, tính chọn lọc và một nhánh khủng long sống sót",
        dek: "Nguyên nhân khởi phát đã được định tuổi rõ ràng. Cơ chế gây chết chính xác, và vì sao một số loài chim vượt qua, thì chưa rõ bằng.",
        body: "Ở nhiều nơi, ranh giới Phấn Trắng–Cổ Cận (K–Pg) hiện ra như một lớp sét có hàm lượng iridium cao, thạch anh bị sốc và những hạt thủy tinh hình cầu. Lớp vật liệu dày nhất ở gần vịnh Mexico và chỉ về Chicxulub, một cấu trúc bị chôn vùi thường được ước tính rộng 150 đến 180 km. Kết quả định tuổi đặt cuộc tuyệt chủng vào 66,0 triệu năm trước.\n\nTác động môi trường được nghiên cứu bằng mô hình dựa trên dữ liệu trầm tích. Những thứ có thể đã che ánh sáng gồm sol khí lưu huỳnh, muội cháy rừng và bụi đá. Một nghiên cứu năm 2023 đo bụi tại một điểm ở bang North Dakota và thấy nhiều hạt rất mịn hơn dự kiến. Trong mô phỏng của họ, bụi silicate lơ lửng tới 15 năm, nhiệt độ toàn cầu giảm tới 15 °C, và quang hợp ngừng gần hai năm. Đây là kết quả mô hình, và ước tính khác nhau giữa các nghiên cứu.\n\nNgay cả mùa trong năm cũng được suy ra. Dấu vết tăng trưởng trong xương cá ở điểm hóa thạch Tanis cho thấy vụ va chạm xảy ra vào mùa xuân ở bán cầu Bắc. Điều đó có thể quan trọng, vì nhiều động vật phía bắc đang mùa sinh sản trong khi phía nam bước vào mùa thu.\n\nKhông phải loài nào cũng có nguy cơ như nhau. Trên cạn, thân hình lớn là bất lợi. Những lưới thức ăn dựa vào xác thực vật, như ở sông ngòi, dường như ít bị ảnh hưởng hơn. Mọi khủng long không phải chim đều biến mất. Trước đó chúng đã suy giảm hay chưa thì còn tranh cãi, vì dữ liệu tốt nhất về giai đoạn cuối chỉ đến từ một vùng, miền tây Bắc Mỹ.\n\nChim cũng chịu tổn thất nặng. Những nhóm đa dạng có răng như enantiornithines biến mất. Các nhánh dẫn đến vịt, gà và đà điểu đã tách ra từ trước vụ va chạm và vượt qua nó. Thân nhỏ, ăn tạp và biết bay là những lợi thế hợp lý, nhưng không điều nào giải thích được tất cả, vì nhiều loài chim tuyệt chủng cũng nhỏ và biết bay.\n\nVì thế các nhà cổ sinh vật học nói “khủng long không phải chim”. Chim nằm gọn trong nhóm khủng long chân thú, nên nếu gạt chim ra khỏi khủng long thì sẽ bỏ qua tổ tiên của chúng. Hiểu chặt chẽ như vậy, khủng long chỉ còn lại vài nhánh chứ chưa bao giờ biến mất.",
        keyTakeaways: ["Iridium, thạch anh bị sốc và hạt thủy tinh gắn lớp ranh giới với Chicxulub.", "Mô hình gợi ý nhiệt độ giảm tới 15 °C và gần hai năm không có quang hợp.", "Nhiều loài chim cũng tuyệt chủng, và vì sao tổ tiên của chim hiện đại sống sót thì chưa có lời giải trọn vẹn."],
        didYouKnow: "Phải nhiều triệu năm sau cuộc tuyệt chủng, thú trên cạn mới đạt đến kích thước của tê giác.",
        quiz: {
          question: "Vì sao các nhà khoa học nói “khủng long không phải chim”?",
          choices: ["Vì chim là một nhánh của khủng long", "Vì một số khủng long sống dưới biển", "Vì thằn lằn bay là khủng long"],
          correctIndex: 0,
          explanation: "Chim là khủng long chân thú, nên những loài đã tuyệt chủng cần một tên gọi chính xác hơn.",
        },
        previewQuestion: "Nếu chim là khủng long thì chính xác cái gì đã tuyệt chủng?",
        openQuestions: [
          "Lưu huỳnh, muội hay bụi đá mịn góp phần lớn nhất gây ra bóng tối?",
          "Bên ngoài Bắc Mỹ, khủng long không phải chim có suy giảm từ trước vụ va chạm không?",
          "Đặc điểm nào giúp tổ tiên chim hiện đại sống sót khi những loài chim nhỏ biết bay khác thì không?",
        ],
      },
    },
  },
});
