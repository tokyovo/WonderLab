import { defineTopic, svg } from "../define.ts";

export const conDaoSeaTurtles = defineTopic({
  slug: "con-dao-sea-turtles",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="262" cy="38" r="17" fill="#F4F1EA"/>
     <circle cx="40" cy="26" r="1.5" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="98" cy="44" r="1.2" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="150" cy="20" r="1.6" fill="#F6C453"/>
     <circle cx="204" cy="56" r="1.2" fill="#F4F1EA" opacity="0.7"/>
     <path d="M20 96 Q48 64 78 82 Q100 70 124 96 Z" fill="#355070"/>
     <path d="M196 96 Q216 80 238 96 Z" fill="#355070"/>
     <rect x="0" y="96" width="320" height="50" fill="#277DA1"/>
     <line x1="236" y1="104" x2="288" y2="104" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
     <line x1="246" y1="113" x2="278" y2="113" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
     <line x1="254" y1="122" x2="270" y2="122" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round" opacity="0.4"/>
     <path d="M0 140 Q60 128 130 136 Q210 146 320 130 L320 200 L0 200 Z" fill="#E9C46A"/>
     <path d="M0 140 Q60 128 130 136 Q210 146 320 130" stroke="#F4F1EA" stroke-width="3" fill="none" opacity="0.8"/>
     <path d="M60 160 Q44 150 40 162 Q50 168 64 166 Z" fill="#81B29A"/>
     <path d="M126 160 Q144 148 150 160 Q140 168 124 166 Z" fill="#81B29A"/>
     <path d="M64 178 Q50 190 58 194 Q68 190 72 182 Z" fill="#81B29A"/>
     <path d="M122 178 Q138 190 130 194 Q120 190 116 182 Z" fill="#81B29A"/>
     <ellipse cx="93" cy="168" rx="34" ry="20" fill="#2A9D8F"/>
     <polygon points="93,154 106,161 106,175 93,182 80,175 80,161" fill="#81B29A" opacity="0.7"/>
     <circle cx="93" cy="141" r="9" fill="#81B29A"/>
     <circle cx="89" cy="139" r="1.6" fill="#2B2D42"/>
     <circle cx="97" cy="139" r="1.6" fill="#2B2D42"/>
     <path d="M178 154 L171 150 L174 157 Z M181 159 L187 164 L178 162 Z M206 146 L199 142 L202 149 Z M209 151 L215 156 L206 154 Z M228 156 L221 152 L224 159 Z M231 161 L237 166 L228 164 Z" fill="#81B29A"/>
     <ellipse cx="176" cy="158" rx="7" ry="5" fill="#2A9D8F"/>
     <circle cx="182" cy="153" r="2.6" fill="#81B29A"/>
     <ellipse cx="204" cy="150" rx="7" ry="5" fill="#2A9D8F"/>
     <circle cx="210" cy="145" r="2.6" fill="#81B29A"/>
     <ellipse cx="226" cy="160" rx="7" ry="5" fill="#2A9D8F"/>
     <circle cx="232" cy="155" r="2.6" fill="#81B29A"/>
     <path d="M148 176 Q160 170 170 162 M178 172 Q190 162 198 154 M200 180 Q212 172 220 164" stroke="#C9844A" stroke-width="2" stroke-dasharray="2 4" stroke-linecap="round" fill="none"/>`,
    "#1D3557",
  ),
  relatedSlugs: ["ha-long-bay-karst-towers", "why-magnets-stick", "polynesian-wayfinding"],
  vocabulary: [
    {
      id: "hatchling",
      term: { en: "hatchling", vi: "rùa con mới nở" },
      explanation: {
        en: "A baby turtle that has just come out of its egg. A green turtle hatchling is about as long as your thumb.",
        vi: "Chú rùa con vừa chui ra khỏi vỏ trứng. Rùa con mới nở của loài vích chỉ dài cỡ ngón tay cái.",
      },
    },
    {
      id: "natal-homing",
      term: { en: "natal homing", vi: "tập tính về nơi sinh" },
      explanation: {
        en: "The habit of returning to the place where an animal was born, often to breed there.",
        vi: "Thói quen quay về nơi mình chào đời, thường là để sinh sản ở đó.",
      },
    },
    {
      id: "magnetic-signature",
      term: { en: "magnetic signature", vi: "dấu ấn từ trường" },
      explanation: {
        en: "The particular strength and tilt of Earth's magnetic field at one place. Neighbouring stretches of coast have slightly different signatures.",
        vi: "Độ mạnh và độ nghiêng riêng của từ trường Trái Đất tại một nơi. Các đoạn bờ biển cạnh nhau có dấu ấn hơi khác nhau.",
      },
    },
    {
      id: "inclination",
      term: { en: "magnetic inclination", vi: "góc từ khuynh" },
      explanation: {
        en: "The angle at which Earth's magnetic field lines dip toward the ground. It is flat near the equator and steep near the poles.",
        vi: "Góc mà các đường sức từ của Trái Đất chúc xuống mặt đất. Gần xích đạo góc này gần như nằm ngang, còn gần hai cực thì dốc đứng.",
      },
    },
    {
      id: "temperature-dependent-sex",
      term: { en: "temperature-dependent sex determination", vi: "xác định giới tính theo nhiệt độ" },
      explanation: {
        en: "In sea turtles, the warmth of the sand around the eggs decides whether babies develop as females or males.",
        vi: "Ở rùa biển, độ ấm của lớp cát quanh trứng quyết định rùa con phát triển thành con cái hay con đực.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Baby turtles need our help, so it is kind to carry them down to the sea.",
      reality:
        "Hatchlings should make the crawl on their own. The trip across the sand may help them get strong and learn about their beach, while handling, torchlight, and crowds can harm them. On nesting beaches, follow the rangers' instructions and watch from a distance.",
    },
    vi: {
      myth: "Rùa con yếu ớt, nên bế giúp chúng xuống biển là việc tốt.",
      reality:
        "Rùa con nên tự bò ra biển. Quãng đường trên cát có thể giúp chúng khỏe lên và ghi nhớ bãi biển quê nhà, còn việc cầm nắm, rọi đèn hay xúm lại xem đều có thể làm hại chúng. Ở bãi rùa đẻ, hãy làm theo hướng dẫn của kiểm lâm và quan sát từ xa.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where does a female green turtle usually lay her eggs?",
      choices: [
        "On whichever beach is closest when she is ready",
        "Near the beach where she herself hatched long ago",
        "Only on beaches with no sand",
      ],
      correctIndex: 1,
      explanation:
        "Female sea turtles usually return to nest near their own birth beach, often decades after they hatched there.",
    },
    vi: {
      question: "Đoán trước: rùa xanh cái thường đẻ trứng ở đâu?",
      choices: [
        "Ở bãi biển gần nhất lúc nó sắp đẻ",
        "Gần bãi biển nơi chính nó nở ra từ nhiều năm trước",
        "Chỉ ở những bãi biển không có cát",
      ],
      correctIndex: 1,
      explanation:
        "Rùa biển cái thường quay về đẻ trứng gần bãi biển nơi mình chào đời, nhiều khi sau mấy chục năm xa cách.",
    },
  },
  coReadPrompts: {
    en: [
      "If you had to find your way home without a map, what clues would you use?",
      "Why do you think bright lights near a beach are a problem for baby turtles?",
      "What could visitors do to help turtles on a nesting beach?",
    ],
    vi: [
      "Nếu phải tìm đường về nhà mà không có bản đồ, con sẽ dựa vào những dấu hiệu nào?",
      "Theo con, vì sao đèn sáng gần bãi biển lại gây rắc rối cho rùa con?",
      "Khách du lịch có thể làm gì để giúp rùa ở bãi đẻ?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do sea turtles find their way back to the beach where they hatched?",
        dek: "A mother sea turtle can cross a huge ocean and still come home to lay her eggs. She may use Earth's hidden magnetism like a map.",
        body: "On warm summer nights at Côn Đảo, a group of islands off southern Vietnam, a big green turtle crawls slowly out of the sea. She digs a deep hole in the sand with her back flippers and lays about a hundred eggs, each about the size of a ping-pong ball. Then she covers them with sand and swims away.\n\nAbout two months later, tiny turtles wriggle up out of the sand, usually at night. They hurry toward the brightest part of the sky. On a natural beach, that is the sea, shining softly under the moon and stars. But bright lamps on land can trick them into crawling the wrong way.\n\nThe babies swim far out into the ocean and grow up there for many years. When a female is grown, often after twenty years or more, she swims back to lay eggs near the beach where she hatched. Scientists think baby turtles remember how Earth's magnetism feels at their home beach, like a secret address. They are still finding out exactly how it works.",
        keyTakeaways: [
          "Female sea turtles usually come back to lay eggs near the beach where they hatched.",
          "Baby turtles crawl toward the brightest part of the night sky, which should be the sea.",
          "Scientists think turtles remember the magnetism of their home beach, like an address.",
        ],
        didYouKnow:
          "The warmth of the sand helps decide whether a baby turtle becomes a girl or a boy. Warmer nests make more girls.",
        quiz: {
          question: "What do baby sea turtles head toward when they hatch at night?",
          choices: [
            "The darkest bushes on the beach",
            "The loudest sound they can hear",
            "The brightest part of the sky, over the sea",
          ],
          correctIndex: 2,
          explanation:
            "On a natural beach the sky over the sea is the brightest part, so crawling toward the light leads hatchlings to the water.",
        },
        previewQuestion: "Guess: how could a turtle find one small beach in a whole ocean?",
        tryAtHome: {
          title: "The hatchling flashlight game",
          materials: ["A grown-up", "A flashlight", "A small lamp", "A dark room with a clear floor"],
          steps: [
            "Make the room dark. Ask your grown-up to shine the flashlight low along the floor from one side of the room. That soft glow is the sea.",
            "Crouch on the far side like a baby turtle and crawl slowly toward the light.",
            "Now ask your grown-up to switch on the lamp in another corner. That is a streetlight. Which way do you want to go now? Bright lights confuse real hatchlings the same way.",
          ],
        },
      },
      explorer: {
        title: "A map made of magnetism",
        dek: "Sea turtles seem to memorise the magnetic signature of their birth beach, then use it to find their way back decades later.",
        body: "Sea turtles pull off something that sounds impossible. A female green turtle can hatch on a beach at Côn Đảo, off southern Vietnam, spend decades roaming the sea, and then return to nest on the same stretch of coast. Scientists call this natal homing. Genetic tests back it up. Turtles nesting in different regions carry slightly different family DNA, which would not happen if females nested just anywhere.\n\nHow do they find the way? The leading idea involves Earth's magnetic field. Our planet behaves a bit like a giant magnet, and our topic on why magnets stick explains how magnets work. At each place on the coast, the field has its own strength and its own tilt, the angle at which the field lines dip into the ground. Together they make a magnetic signature. Scientists think hatchlings memorise the signature of their home beach and steer back toward it as adults.\n\nThe very first trip works differently. Hatchlings dig out of the nest, mostly at night, and head for the lowest, brightest horizon. On a natural beach, that is the open sea. In the water they swim into the waves, which carries them away from shore. Streetlights, hotels, and even phone screens can pull them the wrong way.\n\nClose to home, turtles probably use other clues as well, such as smell or the shape of the coast. Nobody has yet proved which clues matter most.",
        keyTakeaways: [
          "Female sea turtles usually nest near the beach where they hatched. This is called natal homing.",
          "Each stretch of coast has its own magnetic signature made of field strength and tilt.",
          "Hatchlings find the sea by heading for the brightest horizon, so artificial lights lead them astray.",
        ],
        didYouKnow:
          "Scientists surrounded tanks with coils of wire to recreate the magnetic fields of faraway parts of the Atlantic. Baby loggerhead turtles swam in the directions that would keep them on a safe ocean route in the wild.",
        quiz: {
          question: "What is the magnetic signature of a beach?",
          choices: [
            "The strength and tilt of Earth's magnetic field at that spot",
            "A magnet buried in the sand by rangers",
            "The sound the waves make on that beach",
          ],
          correctIndex: 0,
          explanation:
            "Each place has its own mix of field strength and inclination. Turtles seem to remember the mix at their birth beach.",
        },
        previewQuestion: "Can an animal feel Earth's magnetism?",
        tryAtHome: {
          title: "Compass treasure walk",
          materials: [
            "A compass or a phone compass app",
            "Paper and a pencil",
            "A small treasure, such as a pebble",
            "A yard or park, with a grown-up nearby",
          ],
          steps: [
            "Hide the treasure. From a starting spot, write directions to it using the compass, such as 10 steps north, then 6 steps east.",
            "Give your directions to a friend and see whether they can find the treasure using only the compass and your note.",
            "Swap roles. Then talk it over: a turtle has no compass needle, yet scientists think it senses both direction and how steeply the field tilts.",
          ],
        },
      },
      adult: {
        title: "How green turtles come home to Côn Đảo",
        dek: "Green turtles return to Vietnam's island beaches after decades at sea, guided, most researchers think, by a magnetic memory of home.",
        body: "Côn Đảo, an archipelago off Vietnam's southern coast that is now administered as part of Hồ Chí Minh City, is one of the country's most important nesting grounds for green turtles, known in Vietnamese as vích. Hawksbills, called đồi mồi, nest there too in smaller numbers. Côn Đảo National Park has guarded these beaches for decades, and some of the busiest nesting sites lie on small outer islands such as Hòn Bảy Cạnh. Most nesting happens roughly between May and October. A female hauls herself up the beach at night, digs a body pit and then an egg chamber, lays around a hundred eggs, and covers them. She may come ashore several times in one season, about two weeks apart, and then usually rests for a year or more before nesting again.\n\nThose females most likely hatched in the same region. The pattern, called natal homing, is supported by genetics. Nesting colonies in different regions carry distinct mitochondrial DNA, which passes only from mother to offspring. The return is slow. Estimates of when green turtles first nest range from about 20 to 40 years of age, depending on the population and its food supply.\n\nThe best-supported explanation for how they find home is geomagnetic imprinting. Earth's magnetic field varies in strength and in inclination, the angle at which field lines meet the surface, and along a coast those values change from place to place. Kenneth Lohmann and colleagues proposed that hatchlings imprint on the values at their birth beach. The strongest evidence so far comes from loggerhead turtles in Florida, whose nesting sites shifted over the years in step with slow drifts in the magnetic field. Near shore, smell and landmarks probably help as well. How turtles sense magnetism at all is still unknown.\n\nHatchlings face a hard start. On a dark beach they crawl toward the brighter seaward horizon, so lights from resorts and roads can lead them inland. Sand temperature sets their sex, and warmer nests produce more females, so a hotter climate could tilt whole populations. At sea, turtles drown in fishing nets and swallow plastic. On Côn Đảo, park rangers move many clutches from risky spots into protected hatchery plots and watch over them until the hatchlings head to sea. Visitors on turtle-watching trips are asked to stay quiet, keep lights off, and never touch.",
        keyTakeaways: [
          "Côn Đảo is one of Vietnam's key nesting grounds for green turtles, with hawksbills too.",
          "Genetics supports natal homing, and magnetic imprinting is the leading explanation for how turtles navigate.",
          "Artificial light, warming sand, fishing nets, and plastic are major threats, and rangers protect many nests.",
        ],
        didYouKnow:
          "In Vietnamese, the green turtle is usually called vích, while the hawksbill is đồi mồi, a word long linked to the patterned tortoiseshell once cut from its shell.",
        quiz: {
          question: "Which evidence supports natal homing in sea turtles?",
          choices: [
            "Mother turtles guide their babies back to the beach",
            "Nesting colonies in different regions carry distinct mitochondrial DNA",
            "Turtles always nest on the beach nearest their feeding grounds",
          ],
          correctIndex: 1,
          explanation:
            "If females nested anywhere, colonies would mix genetically. Distinct maternal DNA in each region shows that daughters return to their mothers' nesting areas.",
        },
        previewQuestion: "How would you find one beach after twenty years in the open ocean?",
      },
      deep_dive: {
        title: "Geomagnetic imprinting: evidence, gaps, and warming nests",
        dek: "Magnetic maps explain much of how sea turtles navigate, but the sensor, the final approach, and the effects of a warming climate remain open.",
        body: "Natal homing in sea turtles was first suspected from tagging and then tested with genetics. From the 1990s, studies of mitochondrial DNA, which is inherited only through the mother, found that green turtle nesting colonies in different regions differ in their haplotypes, while turtles sharing a feeding ground are often a mix of colonies. The pattern implies that females return to breed in their natal region, though not necessarily to the exact beach. Precision appears to vary. Some females return within a few kilometres of earlier nests, and others spread along a longer coastline. Males may home as well, but they are harder to study because they never come ashore.\n\nThe navigation problem has two parts. The first is the hatchling's dash. Emerging mostly at night, hatchlings crawl toward the lowest, brightest horizon and away from tall dark shapes such as dunes and trees. In the water they swim into the oncoming waves, which on most beaches carries them offshore, and later they hold a course using the magnetic field. Artificial light breaks the first step and can pull hatchlings inland, where they die from exhaustion, predators, or heat.\n\nThe second part is finding a particular coast after years at sea. Earth's field offers two usable values, total intensity and inclination angle. Both change broadly with latitude, but along many coastlines their contours cross the shore at different angles, so each stretch has a distinctive combination. In laboratory arenas, Lohmann and colleagues showed that loggerhead hatchlings detect both values, and that fields replicating particular locations in the North Atlantic triggered swimming directions suited to those places. Their geomagnetic imprinting hypothesis proposes that hatchlings learn the signature of their natal beach. The best field evidence comes from Florida loggerheads. Over about two decades, nesting density shifted along the coast in the direction predicted by slow secular change in the field. Later genetic work found that loggerhead colonies with similar magnetic signatures tend to be genetically similar, as if turtles sometimes mistook one beach for another. These results are correlational and come mostly from loggerheads, so applying them to green turtles in Southeast Asia is a reasonable but untested extrapolation.\n\nThe sensor itself is unknown. Candidates include tiny magnetite crystals and a light-dependent chemical reaction in proteins called cryptochromes, both proposed for other animals. Near the end of a migration, turtles probably switch to local cues such as smell, which could explain homing that looks more precise than magnetism alone would allow.\n\nClimate adds pressure. Sea turtles have temperature-dependent sex determination. For green turtles, the pivotal temperature that yields a balanced sex ratio is often reported near 29 °C, and warmer nests produce mostly females. A 2018 study of green turtles from the northern Great Barrier Reef found that nearly all young turtles from that warm rookery were female. Some female bias may be tolerable because one male can mate with several females, but extreme heat also kills embryos outright. Hatcheries such as those on Côn Đảo can shade or relocate nests, yet conservationists debate how far to intervene, since moving eggs a long way might change what hatchlings learn about home.",
        keyTakeaways: [
          "Mitochondrial DNA shows that females return to breed in their natal region, though precision varies.",
          "Turtles sense magnetic intensity and inclination, and loggerhead nesting has tracked slow shifts in the field.",
          "The magnetic sensor is still unknown, and warming sand is skewing some hatchling populations toward females.",
        ],
        didYouKnow:
          "Earth's magnetic field drifts slowly over the years, so a beach's magnetic signature today is not exactly the one a turtle learned when it hatched decades ago.",
        quiz: {
          question: "What is the strongest field evidence for geomagnetic imprinting so far?",
          choices: [
            "Turtles only nest on beaches made of magnetic iron sand",
            "Green turtles have been seen following undersea power cables home",
            "Florida loggerhead nesting shifted along the coast in step with slow changes in the field",
          ],
          correctIndex: 2,
          explanation:
            "Nesting density moved in the direction the drifting magnetic signatures predicted, which fits the imprinting hypothesis, though it is correlational evidence.",
        },
        previewQuestion: "Could a turtle mistake one beach for another if their magnetic signatures match?",
        openQuestions: [
          "What organ or molecule lets a sea turtle sense Earth's magnetic field?",
          "How precisely do green turtles in Southeast Asia return to their natal beaches, and do they rely on the same magnetic cues as Florida loggerheads?",
          "How can hatcheries protect nests from heat and predators without disturbing what hatchlings learn about home?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Làm sao rùa biển tìm được đường về bãi biển nơi chúng chào đời?",
        dek: "Rùa mẹ bơi qua cả đại dương mênh mông mà vẫn tìm về đúng nhà để đẻ trứng. Có lẽ nó dùng từ trường vô hình của Trái Đất như một tấm bản đồ.",
        body: "Vào những đêm hè ấm áp ở Côn Đảo, một quần đảo ngoài khơi miền Nam nước mình, có những bà mẹ vích, tức rùa xanh, chậm rãi bò từ biển lên bờ. Rùa mẹ dùng hai chân sau đào một cái hố sâu trong cát rồi đẻ chừng một trăm quả trứng, quả nào cũng to cỡ quả bóng bàn. Đẻ xong, rùa mẹ lấp cát lại rồi bơi về biển.\n\nKhoảng hai tháng sau, những chú rùa con bé xíu ngọ nguậy chui lên khỏi cát, thường là vào ban đêm. Các bạn ấy hối hả bò về phía chỗ sáng nhất của bầu trời. Ở một bãi biển tự nhiên, chỗ sáng nhất chính là mặt biển lấp lánh dưới trăng sao. Nhưng đèn sáng trên bờ có thể đánh lừa rùa con, khiến chúng bò nhầm hướng.\n\nRùa con bơi ra tận biển khơi và lớn lên ở đó rất nhiều năm. Khi đã trưởng thành, thường là sau hai mươi năm hoặc lâu hơn, rùa cái lại bơi về đẻ trứng gần bãi biển nơi mình chào đời. Các nhà khoa học nghĩ rằng rùa con ghi nhớ cảm giác từ trường Trái Đất ở bãi biển quê nhà, giống như một địa chỉ bí mật. Họ vẫn đang tìm hiểu xem chuyện đó diễn ra chính xác thế nào.",
        keyTakeaways: [
          "Rùa biển cái thường quay về đẻ trứng gần bãi biển nơi mình nở ra.",
          "Rùa con bò về phía sáng nhất của bầu trời đêm, mà chỗ đó lẽ ra phải là mặt biển.",
          "Các nhà khoa học nghĩ rùa ghi nhớ từ trường ở bãi biển quê nhà, như nhớ một địa chỉ.",
        ],
        didYouKnow:
          "Độ ấm của cát giúp quyết định rùa con sẽ là con cái hay con đực. Ổ trứng càng ấm thì càng nhiều rùa cái.",
        quiz: {
          question: "Rùa con mới nở vào ban đêm sẽ bò về phía nào?",
          choices: [
            "Về phía bụi cây tối nhất trên bãi",
            "Về phía có tiếng động to nhất",
            "Về phía sáng nhất của bầu trời, nơi có mặt biển",
          ],
          correctIndex: 2,
          explanation:
            "Ở bãi biển tự nhiên, bầu trời phía trên mặt biển là chỗ sáng nhất, nên cứ bò theo ánh sáng là rùa con sẽ xuống được nước.",
        },
        previewQuestion: "Đoán xem: làm sao một chú rùa tìm ra một bãi biển nhỏ giữa cả đại dương?",
        tryAtHome: {
          title: "Trò chơi rùa con theo đèn pin",
          materials: ["Một người lớn", "Một chiếc đèn pin", "Một cây đèn nhỏ", "Một căn phòng tối, sàn nhà gọn gàng"],
          steps: [
            "Tắt đèn cho phòng tối. Nhờ người lớn rọi đèn pin thật thấp sát sàn nhà từ một phía của phòng. Quầng sáng dịu ấy là biển.",
            "Con ngồi thụp ở phía bên kia như một chú rùa con rồi bò chầm chậm về phía ánh sáng.",
            "Giờ nhờ người lớn bật cây đèn nhỏ ở một góc khác. Đó là đèn đường. Con muốn bò về phía nào? Rùa con thật cũng bị đèn sáng làm rối như vậy đấy.",
          ],
        },
      },
      explorer: {
        title: "Tấm bản đồ làm bằng từ trường",
        dek: "Rùa biển dường như ghi nhớ dấu ấn từ trường của bãi biển nơi mình nở ra, rồi nhờ nó tìm đường về sau mấy chục năm.",
        body: "Rùa biển làm được một việc nghe như không thể. Một con vích cái có thể nở ra trên bãi cát Côn Đảo, ngoài khơi miền Nam Việt Nam, rong ruổi ngoài biển hàng chục năm, rồi quay về đẻ trứng đúng đoạn bờ biển ấy. Các nhà khoa học gọi đây là tập tính về nơi sinh. Kết quả xét nghiệm di truyền ủng hộ điều này: rùa đẻ ở những vùng khác nhau mang ADN dòng họ hơi khác nhau, điều sẽ không xảy ra nếu rùa cái đẻ bừa ở bất cứ đâu.\n\nVậy chúng tìm đường bằng cách nào? Ý tưởng được ủng hộ nhiều nhất liên quan đến từ trường Trái Đất. Hành tinh của chúng ta giống như một thỏi nam châm khổng lồ, còn nam châm hoạt động ra sao thì đã có một bài riêng về nam châm giải thích. Ở mỗi chỗ dọc bờ biển, từ trường có độ mạnh riêng và độ nghiêng riêng, tức là góc mà đường sức từ chúc xuống mặt đất. Gộp lại, chúng tạo thành một dấu ấn từ trường. Các nhà khoa học cho rằng rùa con ghi nhớ dấu ấn của bãi biển quê nhà, để khi trưởng thành thì lần theo đó mà về.\n\nChuyến đi đầu tiên thì khác. Rùa con đào lên khỏi ổ, phần lớn vào ban đêm, rồi hướng về phía đường chân trời thấp và sáng nhất. Ở bãi biển tự nhiên, đó là biển khơi. Xuống nước rồi, chúng bơi ngược vào sóng, nhờ vậy càng lúc càng xa bờ. Đèn đường, khách sạn, thậm chí màn hình điện thoại đều có thể kéo chúng đi sai hướng.\n\nKhi đã đến gần nhà, rùa có lẽ còn dùng thêm những manh mối khác như mùi hay hình dáng bờ biển. Đến nay chưa ai chứng minh được manh mối nào quan trọng nhất.",
        keyTakeaways: [
          "Rùa biển cái thường đẻ trứng gần bãi biển nơi mình nở ra, gọi là tập tính về nơi sinh.",
          "Mỗi đoạn bờ biển có một dấu ấn từ trường riêng, gồm độ mạnh và độ nghiêng của từ trường.",
          "Rùa con tìm ra biển nhờ hướng về chân trời sáng nhất, nên ánh đèn nhân tạo dễ khiến chúng lạc đường.",
        ],
        didYouKnow:
          "Các nhà khoa học từng quấn cuộn dây quanh bể nước để tạo lại từ trường của những vùng xa xôi trên Đại Tây Dương. Rùa quản đồng con bơi đúng theo hướng giúp chúng đi trên tuyến đường an toàn ngoài biển thật.",
        quiz: {
          question: "Dấu ấn từ trường của một bãi biển là gì?",
          choices: [
            "Độ mạnh và độ nghiêng của từ trường Trái Đất tại chỗ đó",
            "Một thỏi nam châm được kiểm lâm chôn dưới cát",
            "Tiếng sóng vỗ đặc trưng của bãi biển đó",
          ],
          correctIndex: 0,
          explanation:
            "Mỗi nơi có một tổ hợp riêng giữa độ mạnh và góc nghiêng của từ trường. Rùa dường như nhớ được tổ hợp ấy ở bãi biển nơi mình chào đời.",
        },
        previewQuestion: "Liệu động vật có cảm nhận được từ trường Trái Đất không?",
        tryAtHome: {
          title: "Đi tìm kho báu bằng la bàn",
          materials: [
            "Một chiếc la bàn hoặc ứng dụng la bàn trên điện thoại",
            "Giấy và bút chì",
            "Một món kho báu nhỏ, như viên sỏi",
            "Một khoảng sân hay công viên, có người lớn ở gần",
          ],
          steps: [
            "Giấu kho báu đi. Từ một điểm xuất phát, dùng la bàn ghi lại đường đến kho báu, chẳng hạn đi 10 bước về hướng bắc rồi 6 bước về hướng đông.",
            "Đưa tờ chỉ dẫn cho một người bạn, xem bạn có tìm ra kho báu chỉ nhờ la bàn và tờ giấy không.",
            "Đổi vai cho nhau. Sau đó cùng bàn: rùa chẳng có kim la bàn nào, vậy mà các nhà khoa học nghĩ nó cảm nhận được cả phương hướng lẫn độ dốc của từ trường.",
          ],
        },
      },
      adult: {
        title: "Hành trình về nhà của vích Côn Đảo",
        dek: "Sau hàng chục năm ngoài biển, vích vẫn quay về các bãi cát Côn Đảo, và phần lớn giới nghiên cứu tin rằng chúng được dẫn đường bởi một ký ức từ trường.",
        body: "Côn Đảo, quần đảo ngoài khơi phía nam Việt Nam nay thuộc Thành phố Hồ Chí Minh, là một trong những nơi rùa biển lên đẻ quan trọng nhất cả nước, chủ yếu là vích, tức rùa xanh. Đồi mồi cũng lên đẻ ở đây nhưng ít hơn nhiều. Vườn quốc gia Côn Đảo đã canh giữ các bãi đẻ này suốt mấy chục năm, và nhiều bãi đông rùa nhất nằm trên những hòn đảo nhỏ phía ngoài như Hòn Bảy Cạnh. Mùa sinh sản kéo dài đại khái từ tháng 5 đến tháng 10. Rùa mẹ lên bãi vào ban đêm, khoét một hố vừa thân mình, đào tiếp một hốc trứng, đẻ chừng một trăm quả rồi lấp lại. Trong một mùa, nó có thể lên bờ nhiều lần, mỗi lần cách nhau khoảng hai tuần, sau đó thường nghỉ một năm hoặc lâu hơn mới đẻ tiếp.\n\nNhững con rùa mẹ ấy nhiều khả năng đã nở ra ở chính vùng biển này. Tập tính về nơi sinh được di truyền học ủng hộ. Các quần thể làm tổ ở những vùng khác nhau mang ADN ty thể khác biệt, loại ADN chỉ truyền từ mẹ sang con. Hành trình trở về rất dài. Ước tính tuổi lần đầu đẻ trứng của vích dao động khoảng 20 đến 40 năm, tùy quần thể và nguồn thức ăn.\n\nLời giải thích có cơ sở nhất cho khả năng tìm đường là giả thuyết ghi dấu từ trường. Từ trường Trái Đất thay đổi cả về cường độ lẫn góc từ khuynh, tức góc mà đường sức từ gặp mặt đất, và dọc một bờ biển các giá trị này khác nhau theo từng nơi. Kenneth Lohmann và cộng sự cho rằng rùa con ghi nhớ các giá trị ở bãi biển nơi nó chào đời. Bằng chứng mạnh nhất đến nay đến từ rùa quản đồng ở Florida, Mỹ: qua nhiều năm, vị trí làm tổ của chúng dịch chuyển khớp với sự trôi chậm của từ trường. Khi đến gần bờ, mùi và địa hình có lẽ cũng góp phần. Còn rùa cảm nhận từ trường bằng bộ phận nào thì đến nay vẫn là ẩn số.\n\nRùa con khởi đầu cuộc đời đầy gian nan. Trên bãi tối, chúng bò về phía chân trời sáng hơn trên mặt biển, nên ánh đèn từ khu nghỉ dưỡng hay đường sá có thể dụ chúng vào đất liền. Nhiệt độ cát quyết định giới tính, ổ ấm hơn nở ra nhiều con cái hơn, nên khí hậu nóng lên có thể làm lệch cả một quần thể. Ngoài biển, rùa bị mắc lưới đánh cá chết đuối và nuốt phải rác nhựa. Ở Côn Đảo, lực lượng kiểm lâm di dời nhiều ổ trứng khỏi những chỗ dễ bị đe dọa vào khu ấp được bảo vệ, rồi canh giữ cho đến khi rùa con xuống biển. Du khách đi xem rùa đẻ được dặn giữ im lặng, tắt đèn và tuyệt đối không chạm vào rùa.",
        keyTakeaways: [
          "Côn Đảo là một trong những bãi đẻ quan trọng nhất của vích ở Việt Nam, và đồi mồi cũng lên đẻ ở đây.",
          "Di truyền học ủng hộ tập tính về nơi sinh, còn ghi dấu từ trường là lời giải thích hàng đầu cho cách rùa tìm đường.",
          "Ánh đèn, cát nóng lên, lưới đánh cá và rác nhựa là những mối đe dọa lớn, và kiểm lâm đang bảo vệ nhiều ổ trứng.",
        ],
        didYouKnow:
          "Tên đồi mồi từ lâu gắn với những món đồ làm từ mai rùa có vân đẹp. Ngày nay buôn bán đồ đồi mồi là bất hợp pháp ở nhiều nơi vì loài này đang bị đe dọa.",
        quiz: {
          question: "Bằng chứng nào ủng hộ tập tính về nơi sinh của rùa biển?",
          choices: [
            "Rùa mẹ dẫn đàn con quay về bãi biển",
            "Các quần thể làm tổ ở những vùng khác nhau mang ADN ty thể khác biệt",
            "Rùa luôn đẻ ở bãi biển gần nơi kiếm ăn nhất",
          ],
          correctIndex: 1,
          explanation:
            "Nếu rùa cái đẻ ở bất cứ đâu, các quần thể sẽ hòa lẫn về di truyền. ADN từ mẹ khác biệt ở mỗi vùng cho thấy rùa con gái quay về đúng vùng đẻ của mẹ.",
        },
        previewQuestion: "Nếu là rùa, bạn sẽ tìm lại một bãi biển sau hai mươi năm ngoài khơi bằng cách nào?",
      },
      deep_dive: {
        title: "Ghi dấu từ trường: bằng chứng, khoảng trống và những ổ trứng nóng dần",
        dek: "Bản đồ từ trường giải thích được phần lớn cách rùa biển định hướng, nhưng giác quan cảm nhận từ, chặng cuối về bờ và tác động của khí hậu nóng lên vẫn còn bỏ ngỏ.",
        body: "Tập tính về nơi sinh của rùa biển ban đầu được suy ra từ việc gắn thẻ, rồi được kiểm chứng bằng di truyền học. Từ thập niên 1990, các nghiên cứu ADN ty thể, loại ADN chỉ di truyền theo dòng mẹ, cho thấy các quần thể vích làm tổ ở những vùng khác nhau mang các kiểu đơn bội khác nhau, trong khi rùa cùng kiếm ăn ở một bãi thường đến từ nhiều quần thể. Điều đó hàm ý rùa cái quay về sinh sản ở vùng nơi mình chào đời, dù chưa chắc đúng từng bãi. Độ chính xác cũng không đồng đều. Có con quay lại cách ổ cũ chỉ vài kilômét, có con lại đẻ rải rác dọc một đoạn bờ dài hơn. Rùa đực có thể cũng về nơi sinh, nhưng khó nghiên cứu hơn vì chúng không bao giờ lên bờ.\n\nBài toán định hướng gồm hai phần. Phần thứ nhất là cuộc chạy đua của rùa con. Chui lên chủ yếu vào ban đêm, rùa con bò về phía chân trời thấp và sáng nhất, tránh xa những bóng đen cao như đụn cát hay hàng cây. Xuống nước, chúng bơi ngược chiều sóng tới, nhờ vậy ở phần lớn các bãi chúng được đưa ra xa bờ, rồi sau đó giữ hướng nhờ từ trường. Ánh sáng nhân tạo phá vỡ ngay bước đầu tiên và có thể kéo rùa con vào đất liền, nơi chúng chết vì kiệt sức, vì kẻ săn mồi hoặc vì nắng nóng.\n\nPhần thứ hai là tìm lại đúng một bờ biển sau nhiều năm ngoài khơi. Từ trường Trái Đất cung cấp hai giá trị dùng được là cường độ toàn phần và góc từ khuynh. Cả hai đều thay đổi đại thể theo vĩ độ, nhưng dọc nhiều bờ biển, các đường đồng giá trị của chúng cắt bờ theo những góc khác nhau, nên mỗi đoạn bờ có một tổ hợp riêng. Trong các bể thí nghiệm, Lohmann và cộng sự cho thấy rùa quản đồng con cảm nhận được cả hai giá trị, và khi tái tạo từ trường của những địa điểm cụ thể ở Bắc Đại Tây Dương, rùa con bơi theo hướng phù hợp với từng nơi. Giả thuyết ghi dấu từ trường của họ cho rằng rùa con học thuộc dấu ấn từ trường của bãi biển quê nhà. Bằng chứng thực địa tốt nhất đến từ rùa quản đồng ở Florida. Trong khoảng hai thập niên, mật độ tổ dịch chuyển dọc bờ biển theo đúng hướng mà sự biến thiên chậm của từ trường dự đoán. Các nghiên cứu di truyền về sau còn thấy những quần thể quản đồng có dấu ấn từ trường giống nhau thường cũng gần nhau về di truyền, như thể đôi khi rùa nhầm bãi này với bãi kia. Đây là những kết quả tương quan và chủ yếu đến từ rùa quản đồng, nên áp dụng cho vích ở Đông Nam Á là một suy luận hợp lý nhưng chưa được kiểm chứng.\n\nBản thân giác quan cảm nhận từ vẫn là ẩn số. Các ứng viên gồm những tinh thể magnetit li ti và một phản ứng hóa học phụ thuộc ánh sáng trong loại protein gọi là cryptochrome, cả hai đều từng được đề xuất ở các loài vật khác. Ở chặng cuối hành trình, rùa có lẽ chuyển sang dựa vào manh mối tại chỗ như mùi, điều có thể giải thích vì sao chúng về nhà chính xác hơn mức mà riêng từ trường cho phép.\n\nKhí hậu tạo thêm sức ép. Rùa biển xác định giới tính theo nhiệt độ. Ở vích, nhiệt độ ngưỡng cho tỉ lệ đực cái cân bằng thường được ghi nhận quanh 29 °C, và ổ ấm hơn nở ra chủ yếu là con cái. Một nghiên cứu năm 2018 về vích ở phía bắc rạn san hô Great Barrier của Úc cho thấy gần như toàn bộ rùa non xuất phát từ bãi đẻ ấm áp ở đó là con cái. Một mức lệch về phía con cái có thể chưa đáng ngại vì một con đực có thể giao phối với nhiều con cái, nhưng nắng nóng cực độ còn giết chết phôi trong trứng. Các khu ấp như ở Côn Đảo có thể che mát hay di dời ổ trứng, song giới bảo tồn vẫn tranh luận nên can thiệp đến đâu, vì chuyển trứng đi quá xa có thể làm thay đổi những gì rùa con ghi nhớ về quê nhà.",
        keyTakeaways: [
          "ADN ty thể cho thấy rùa cái quay về sinh sản ở vùng nơi mình chào đời, dù độ chính xác khác nhau.",
          "Rùa cảm nhận được cường độ và góc từ khuynh, và nơi làm tổ của rùa quản đồng đã dịch chuyển theo sự trôi chậm của từ trường.",
          "Giác quan cảm nhận từ vẫn chưa được xác định, còn cát nóng lên đang làm một số quần thể rùa con lệch hẳn về phía con cái.",
        ],
        didYouKnow:
          "Từ trường Trái Đất trôi chậm qua năm tháng, nên dấu ấn từ trường của một bãi biển hôm nay không còn y hệt dấu ấn mà chú rùa đã ghi nhớ lúc nở ra mấy chục năm trước.",
        quiz: {
          question: "Đâu là bằng chứng thực địa mạnh nhất cho giả thuyết ghi dấu từ trường đến nay?",
          choices: [
            "Rùa chỉ đẻ trên những bãi cát chứa sắt nhiễm từ",
            "Người ta thấy vích bơi dọc theo cáp điện ngầm để về nhà",
            "Nơi làm tổ của rùa quản đồng ở Florida dịch chuyển dọc bờ biển khớp với sự thay đổi chậm của từ trường",
          ],
          correctIndex: 2,
          explanation:
            "Mật độ tổ dịch chuyển theo đúng hướng mà sự trôi của dấu ấn từ trường dự đoán. Điều này phù hợp với giả thuyết ghi dấu, dù vẫn chỉ là bằng chứng tương quan.",
        },
        previewQuestion: "Liệu rùa có nhầm bãi biển này với bãi khác nếu dấu ấn từ trường của chúng giống nhau?",
        openQuestions: [
          "Bộ phận hay phân tử nào giúp rùa biển cảm nhận được từ trường Trái Đất?",
          "Vích ở Đông Nam Á quay về bãi biển nơi sinh chính xác đến mức nào, và chúng có dựa vào cùng những manh mối từ trường như rùa quản đồng ở Florida không?",
          "Làm sao các khu ấp bảo vệ ổ trứng khỏi nắng nóng và kẻ săn mồi mà không làm xáo trộn những gì rùa con ghi nhớ về quê nhà?",
        ],
      },
    },
  },
});
