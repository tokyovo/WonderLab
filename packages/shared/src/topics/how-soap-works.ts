import { defineTopic, svg } from "../define.ts";

export const howSoapWorks = defineTopic({
  slug: "how-soap-works",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<ellipse cx="84" cy="168" rx="68" ry="11" fill="#2B2D42" opacity="0.25"/>
     <rect x="30" y="126" width="108" height="40" rx="14" fill="#E07A5F"/>
     <rect x="38" y="120" width="92" height="34" rx="12" fill="#F4A261"/>
     <path d="M50 130 Q60 126 72 128" stroke="#F4E1C1" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
     <circle cx="62" cy="96" r="15" fill="#8FCBEF" opacity="0.3" stroke="#F4F1EA" stroke-width="1.6"/>
     <circle cx="104" cy="80" r="10" fill="#8FCBEF" opacity="0.3" stroke="#F4F1EA" stroke-width="1.4"/>
     <circle cx="128" cy="106" r="7" fill="#8FCBEF" opacity="0.3" stroke="#F4F1EA" stroke-width="1.2"/>
     <circle cx="78" cy="56" r="7" fill="#8FCBEF" opacity="0.3" stroke="#F4F1EA" stroke-width="1.2"/>
     <circle cx="138" cy="62" r="5" fill="#8FCBEF" opacity="0.3" stroke="#F4F1EA" stroke-width="1.2"/>
     <circle cx="38" cy="66" r="5" fill="#8FCBEF" opacity="0.3" stroke="#F4F1EA" stroke-width="1.2"/>
     <path d="M54 88 A10 10 0 0 1 62 84" stroke="#F4F1EA" stroke-width="2" stroke-linecap="round" fill="none"/>
     <path d="M99 75 A6 6 0 0 1 104 73" stroke="#F4F1EA" stroke-width="1.6" stroke-linecap="round" fill="none"/>
     <circle cx="214" cy="92" r="60" fill="#8FCBEF" opacity="0.18"/>
     <circle cx="214" cy="92" r="21" fill="#E9C46A"/>
     <path d="M249.7 101.6 Q240.5 103.2 233.3 97.2 M240.2 118.2 Q231.3 115 228.1 106.1 M223.6 127.7 Q217.5 120.6 219.2 111.3 M204.4 127.7 Q202.8 118.5 208.8 111.3 M187.8 118.2 Q191 109.3 199.9 106.1 M178.3 101.6 Q185.4 95.5 194.7 97.2 M178.3 82.4 Q187.5 80.8 194.7 86.8 M187.8 65.8 Q196.7 69 199.9 77.9 M204.4 56.3 Q210.5 63.4 208.8 72.7 M223.6 56.3 Q225.2 65.5 219.2 72.7 M240.2 65.8 Q237 74.7 228.1 77.9 M249.7 82.4 Q242.6 88.5 233.3 86.8" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round" fill="none"/>
     <circle cx="255.5" cy="103.1" r="6.5" fill="#E56B6F"/>
     <circle cx="244.4" cy="122.4" r="6.5" fill="#E56B6F"/>
     <circle cx="225.1" cy="133.5" r="6.5" fill="#E56B6F"/>
     <circle cx="202.9" cy="133.5" r="6.5" fill="#E56B6F"/>
     <circle cx="183.6" cy="122.4" r="6.5" fill="#E56B6F"/>
     <circle cx="172.5" cy="103.1" r="6.5" fill="#E56B6F"/>
     <circle cx="172.5" cy="80.9" r="6.5" fill="#E56B6F"/>
     <circle cx="183.6" cy="61.6" r="6.5" fill="#E56B6F"/>
     <circle cx="202.9" cy="50.5" r="6.5" fill="#E56B6F"/>
     <circle cx="225.1" cy="50.5" r="6.5" fill="#E56B6F"/>
     <circle cx="244.4" cy="61.6" r="6.5" fill="#E56B6F"/>
     <circle cx="255.5" cy="80.9" r="6.5" fill="#E56B6F"/>`,
    "#355070",
  ),
  relatedSlugs: ["vaccines-train-immunity", "why-ice-floats", "how-cuts-heal"],
  vocabulary: [
    {
      id: "surfactant",
      term: { en: "surfactant", vi: "chất hoạt động bề mặt" },
      explanation: {
        en: "A molecule with a water-loving end and an oil-loving end. Soap is one kind of surfactant.",
        vi: "Phân tử có một đầu ưa nước và một đầu ưa dầu. Xà phòng là một loại chất hoạt động bề mặt.",
      },
    },
    {
      id: "micelle",
      term: { en: "micelle", vi: "mixen" },
      explanation: {
        en: "A tiny ball of soap molecules with their oil-loving tails pointing in and their water-loving heads pointing out. Grease can hide in the middle.",
        vi: "Một quả cầu tí hon gồm nhiều phân tử xà phòng, đuôi ưa dầu chụm vào trong, đầu ưa nước quay ra ngoài. Dầu mỡ có thể trốn vào giữa.",
      },
    },
    {
      id: "surface-tension",
      term: { en: "surface tension", vi: "sức căng bề mặt" },
      explanation: {
        en: "The pull between water molecules at the surface. It makes water act as if it has a thin, stretchy skin.",
        vi: "Lực kéo giữa các phân tử nước ở bề mặt. Nó khiến mặt nước giống như có một lớp da mỏng và căng.",
      },
    },
    {
      id: "saponification",
      term: { en: "saponification", vi: "phản ứng xà phòng hóa" },
      explanation: {
        en: "The reaction that makes soap. Fats or oils react with a strong alkali and turn into soap and glycerol.",
        vi: "Phản ứng tạo ra xà phòng. Chất béo hoặc dầu tác dụng với một chất kiềm mạnh, tạo thành xà phòng và glycerin.",
      },
    },
    {
      id: "viral-envelope",
      term: { en: "viral envelope", vi: "vỏ ngoài của virus" },
      explanation: {
        en: "A fatty outer layer that wraps some viruses, such as flu viruses and coronaviruses. Soap can break it apart.",
        vi: "Lớp màng chứa chất béo bọc bên ngoài một số loại virus, như virus cúm và virus corona. Xà phòng có thể phá vỡ lớp màng này.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "You need hot water and antibacterial soap to get your hands truly clean.",
      reality:
        "Water hot enough to kill germs would scald your skin. Plain soap and comfortable water, scrubbed for at least 20 seconds and rinsed well, removes most germs. In 2016 US regulators found that makers had not shown common antibacterial washes work any better than plain soap.",
    },
    vi: {
      myth: "Phải rửa bằng nước nóng và xà phòng diệt khuẩn thì tay mới thật sạch.",
      reality:
        "Nước nóng đến mức diệt được vi khuẩn thì cũng đủ làm bỏng da. Xà phòng thường với nước ở nhiệt độ dễ chịu, kỳ cọ ít nhất 20 giây rồi xả sạch, đã loại bỏ được phần lớn vi trùng. Năm 2016, cơ quan quản lý của Mỹ kết luận rằng các nhà sản xuất chưa chứng minh được xà phòng diệt khuẩn thông dụng tốt hơn xà phòng thường.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why can't plain water wash grease off a plate?",
      choices: [
        "Grease is too heavy for water to lift",
        "Oil and water don't mix, so water slides right past the grease",
        "Water is too cold to touch grease",
      ],
      correctIndex: 1,
      explanation:
        "Water molecules cling to each other and leave oil out. Soap molecules have one end for water and one for oil, so they can link the two.",
    },
    vi: {
      question: "Đoán trước: vì sao chỉ dùng nước lã thì không rửa sạch được dầu mỡ trên đĩa?",
      choices: [
        "Dầu mỡ quá nặng, nước không nhấc lên nổi",
        "Dầu và nước không hòa vào nhau, nên nước cứ trôi tuột qua lớp mỡ",
        "Nước quá lạnh nên không chạm được vào mỡ",
      ],
      correctIndex: 1,
      explanation:
        "Các phân tử nước chỉ thích bám lấy nhau và bỏ dầu ra ngoài. Phân tử xà phòng có một đầu ưa nước, một đầu ưa dầu, nên nối được hai thứ lại với nhau.",
    },
  },
  coReadPrompts: {
    en: [
      "Which is harder to wash off your hands, mud or butter? Why do you think so?",
      "Why should we keep scrubbing for 20 seconds instead of giving our hands a quick splash?",
      "Where do you think the grease goes after it slides down the drain?",
    ],
    vi: [
      "Bùn đất và bơ, thứ nào khó rửa sạch khỏi tay hơn? Vì sao con nghĩ vậy?",
      "Vì sao mình nên xoa xà phòng đủ 20 giây chứ không chỉ té nước qua loa?",
      "Theo con, vết dầu mỡ trôi đi đâu sau khi chảy xuống lỗ thoát nước?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does soap clean?",
        dek: "Soap is made of tiny pieces with two ends. One end loves water and the other loves oil, so together they pull grease off your hands.",
        body: "Try washing butter off your fingers with only water. The water rolls right past, and your fingers still feel slippery. That is because oil and water do not like to mix. Soap fixes the problem.\n\nSoap is made of tiny pieces called molecules, far too small to see. Each soap molecule is shaped a bit like a tadpole. Its round head loves water. Its long tail does not like water at all, but it loves oil and grease. When you rub soap on greasy hands, the tails dig into the grease and the heads stick out into the water. Lots of soap molecules surround each blob of grease like a little ball. When you rinse, the water carries the balls away.\n\nSoap also helps wash away germs. Some germs are wrapped in a thin, fatty skin, and soap can break it open. Scrubbing for about 20 seconds, as long as singing Happy Birthday twice, gives soap time to work. Then rinse, and the dirt and germs go down the drain.",
        keyTakeaways: [
          "A soap molecule has a water-loving head and an oil-loving tail.",
          "Soap wraps grease into tiny balls that water can rinse away.",
          "Scrubbing with soap for about 20 seconds helps wash germs off your hands.",
        ],
        didYouKnow:
          "People have been making soap for a very long time. Some of the oldest known writings about soap-making were pressed into clay tablets in ancient Mesopotamia, thousands of years ago.",
        quiz: {
          question: "Which part of a soap molecule grabs on to grease?",
          choices: [
            "The oil-loving tail",
            "The water-loving head",
            "Neither, soap only makes bubbles",
          ],
          correctIndex: 0,
          explanation:
            "The tail loves oil, so it digs into the grease while the head stays in the water.",
        },
        previewQuestion: "Guess: what does soap do to the grease on your hands?",
        tryAtHome: {
          title: "Make pepper run away",
          materials: ["A plate or shallow bowl", "Water", "Ground black pepper", "Dish soap"],
          steps: [
            "Pour a little water onto the plate and sprinkle pepper all over the top.",
            "Touch the middle of the water with a clean, dry finger. Not much happens.",
            "Now put a tiny dab of dish soap on your fingertip and touch the middle again. Whoosh! The pepper rushes to the edges.",
            "Soap weakens the stretchy skin on top of the water where your finger touches, and the stronger pull near the edges drags the pepper away. Wash your hands afterwards and keep pepper away from your eyes.",
          ],
        },
      },
      explorer: {
        title: "Heads, tails, and micelles",
        dek: "Soap molecules link oil to water. They wrap grease in tiny spheres, lower water's surface tension, and can break open some germs.",
        body: "Water molecules cling tightly to each other, and oil molecules are left out. Water can't get a grip on grease, so it beads up and slides off a greasy plate. Soap solves this with a molecule that has two personalities. One end, the head, carries an electric charge and is hydrophilic, which means water-loving. The other end is a long chain of carbon and hydrogen atoms that is hydrophobic, or water-fearing. That tail is happiest surrounded by oil.\n\nWhen soapy water meets grease, the tails push into the grease while the heads stay in the water. As more soap molecules crowd in, they break the grease into small droplets, each one coated with heads facing outward. Soap molecules also gather into tiny clusters called micelles, with their tails tucked inside and their heads on the surface. Oily dirt can hide in the cores of these micelles. To the water around them, the coated droplets and micelles look water-friendly, so they rinse away. Soap also lowers water's surface tension, the pull that makes water bead up. That lets water spread thin and soak into the tiny gaps in skin and cloth.\n\nSome germs have an outer layer made of fatty molecules, a lot like grease. Flu viruses and coronaviruses are wrapped in a fatty envelope like this. Soap tails can wedge into it and pry it apart, which destroys the virus. Soap also loosens other germs and dirt from skin so water can carry them off. That takes time and rubbing, which is why health agencies recommend scrubbing for at least 20 seconds before you rinse.",
        keyTakeaways: [
          "Soap molecules have a hydrophilic head and a hydrophobic tail.",
          "Soap packs grease into coated droplets and micelles that water can rinse away.",
          "Soap can break apart the fatty envelope of some viruses.",
        ],
        didYouKnow:
          "Soap bubbles last because soap lowers surface tension and steadies the thin film of water. A bubble wall can be many times thinner than a human hair.",
        quiz: {
          question: "What is a micelle?",
          choices: [
            "A germ that lives in soap",
            "A drop of water with no soap in it",
            "A tiny cluster of soap molecules with oily tails inside and water-loving heads outside",
          ],
          correctIndex: 2,
          explanation:
            "In a micelle, the tails hide from water in the middle, where grease can join them, and the heads face the water.",
        },
        previewQuestion: "How can one molecule hold on to both oil and water?",
        tryAtHome: {
          title: "Shake up oil, water, and soap",
          materials: [
            "A clear plastic bottle or jar with a tight lid",
            "Water",
            "A spoonful of cooking oil",
            "A few drops of dish soap",
            "A clock or timer",
          ],
          steps: [
            "Fill the bottle halfway with water and add a spoonful of cooking oil. Screw the lid on tight and shake for 10 seconds.",
            "Set it down and time how long the oil takes to float back up into one layer.",
            "Add a few drops of dish soap, close the lid, and shake again for 10 seconds.",
            "Time it again. The mixture turns cloudy and the oil takes much longer to separate, because soap coats the oil droplets and keeps them apart.",
          ],
        },
      },
      adult: {
        title: "The two-ended molecule that gets your hands clean",
        dek: "Soap is a surfactant. It links oil to water, lowers surface tension, and can tear open viruses wrapped in fat.",
        body: "Chemically, soap is a salt of a fatty acid. A typical soap molecule, such as sodium stearate, has a charged carboxylate head that dissolves readily in water and a tail of 12 to 18 carbon atoms that does not. Molecules with that split personality are called surfactants, short for surface-active agents. In water they first crowd onto surfaces, heads in the water and tails pointing out. That lowers water's surface tension, about 72 millinewtons per meter at room temperature, to roughly half or less. Above a certain concentration they also assemble into micelles, clusters with their tails tucked inside.\n\nCleaning combines these effects. Lower surface tension lets water spread over skin and into fabric instead of beading up. Surfactant tails work into oily films and help lift them away as small droplets coated in heads. The charged heads repel each other, so the droplets stay apart and suspended instead of merging back into a slick. Some oily material is also drawn into the cores of micelles. Scrubbing supplies the mechanical work, and rinsing carries the suspended grease away. Much of soap's cleaning is removal, not destruction.\n\nThe same holds for germs. Handwashing removes bacteria and viruses physically, along with the oils and dirt they cling to. Viruses wrapped in a lipid envelope, such as influenza viruses and coronaviruses, also face a direct attack: surfactants insert into the envelope and can break it apart, which inactivates the virus. Non-enveloped viruses such as norovirus resist that attack, so for them scrubbing and rinsing matter most. Health agencies, including the US Centers for Disease Control and Prevention, recommend scrubbing for at least 20 seconds. Water temperature appears to make little difference to germ removal. In 2016 the US Food and Drug Administration barred triclosan and 18 other ingredients from consumer antibacterial washes, because makers had not shown they worked better than plain soap.\n\nSoapmaking is old chemistry. In saponification, fats or oils, which are triglycerides, react with a strong alkali. Sodium hydroxide gives hard bar soap, potassium hydroxide gives softer or liquid soap, and glycerol forms as a by-product. Before manufactured lye, people leached alkali from wood ash. Clay tablets from ancient Mesopotamia, often dated to around 2800 BCE in Babylon, are commonly cited as the earliest written evidence of soap-like mixtures, though dates and details vary between sources. Early soaps may have been used more for washing wool and treating skin than for everyday handwashing.",
        keyTakeaways: [
          "Soap is a surfactant: a charged, water-loving head on an oily, water-fearing tail.",
          "It cleans by lowering surface tension and lifting oil into suspended droplets and micelles that water rinses away.",
          "Soap breaks apart enveloped viruses and removes other germs physically, and plain soap does the job.",
        ],
        didYouKnow:
          "In Vietnam, people have long washed their hair with water boiled from bồ kết, the pods of a Gleditsia tree. The pods contain saponins, plant compounds that foam and act as natural surfactants.",
        quiz: {
          question: "Why is plain soap effective against flu viruses and coronaviruses?",
          choices: [
            "It makes the water hot enough to kill them",
            "Its surfactants can break apart their fatty outer envelope",
            "It contains antibiotics",
          ],
          correctIndex: 1,
          explanation:
            "Both kinds of virus are wrapped in a lipid envelope. Surfactants insert into it and break it apart, which inactivates the virus.",
        },
        previewQuestion: "Does soap kill germs, or does it mostly wash them away?",
      },
      deep_dive: {
        title: "Surfactants at work: micelles, hard water, and lipid membranes",
        dek: "Micelles form above a threshold concentration, hard water turns soap into scum, and surfactants dissolve lipid membranes in stages. Why some germs resist more than others is still being worked out.",
        body: "A surfactant dissolved in water faces a trade-off. Its charged head is easily hydrated, but its hydrocarbon tail forces nearby water molecules into a more ordered arrangement. Moving tails out of water frees those molecules and raises the entropy of the system. This hydrophobic effect drives surfactants first to interfaces and then into aggregates. As concentration rises, surface tension falls until the surface is crowded. Beyond the critical micelle concentration, or CMC, extra surfactant goes mainly into micelles, and surface tension levels off. For sodium dodecyl sulfate, a common synthetic surfactant, the CMC is about 8 millimolar at 25 °C, and each micelle holds on the order of sixty molecules. Longer tails lower the CMC, but below a surfactant's Krafft temperature its solubility is too low to reach the CMC, so it crystallizes instead of forming micelles. Long saturated soaps have fairly high Krafft temperatures, one reason soapmakers blend in coconut oil, rich in shorter lauric acid chains, for quick lather.\n\nHard water exposes soap's weakness. Soap anions are carboxylates, and calcium and magnesium ions bind them into insoluble salts. These precipitate as the curd known as soap scum, the gray ring around a bathtub, and soap tied up this way no longer cleans. Synthetic detergents were developed partly to escape this problem. Their sulfonate and sulfate heads form calcium salts that stay far more soluble. Fat shortages in Germany during the First World War are often cited as an early push, and detergents overtook soap for laundry in the decades after the Second World War. The first widely used ones, branched alkylbenzene sulfonates, resisted biodegradation and left foam on rivers, so in the 1960s manufacturers switched to linear versions that bacteria break down more readily. Phosphate builders, added to soften the water, later fed algal blooms and were restricted in many countries.\n\nSurfactants dissolve lipid membranes in stages, a sequence well studied with laboratory detergents. At low concentration, single molecules partition into the outer leaflet of a bilayer, which strains it and can open transient pores. As more insert, the membrane saturates and breaks up into mixed micelles of lipid and surfactant, releasing the proteins embedded in it. An enveloped virus carries a lipid bilayer taken from its host cell, studded with the proteins it needs to attach to and enter new cells. Once that envelope is disrupted, the virus generally cannot infect. Non-enveloped viruses such as norovirus and rhinoviruses lack this weak point, so soap mainly removes them rather than destroying them. Bacteria vary. The outer membrane of Gram-negative bacteria, coated in lipopolysaccharide, resists surfactants better than many viral envelopes, and in the short contact of a handwash, plain soap probably removes more bacteria than it kills.\n\nSeveral parts of this picture are still open. How much of handwashing's benefit comes from killing germs rather than washing them away, and how that balance shifts from germ to germ, is hard to measure on real hands, which carry soil, skin oils, and varying amounts of soap and water. Viral envelopes differ in lipid makeup, cholesterol content, curvature, and how densely they are packed with protein. These features probably change how quickly a given surfactant breaks them, but systematic comparisons are limited. Skin adds another layer. Surfactants also strip some of the skin's own barrier lipids, which is why frequent washing can leave hands dry and cracked, and researchers are still working out how repeated washing reshapes the skin microbiome and whether those shifts matter for health.",
        keyTakeaways: [
          "Above the critical micelle concentration, surface tension levels off and added surfactant forms micelles.",
          "Calcium and magnesium in hard water precipitate soap as scum, while sulfonate and sulfate detergents largely avoid this.",
          "Surfactants dissolve lipid bilayers in stages, which makes enveloped viruses especially vulnerable.",
        ],
        didYouKnow:
          "The Latin word sapo appears in Pliny the Elder's Natural History, from the first century CE. He used it for a Gaulish mix of tallow and ash that was used to redden hair.",
        quiz: {
          question: "Why does soap leave scum in hard water?",
          choices: [
            "Calcium and magnesium ions bind soap into insoluble salts",
            "Hard water is too cold for micelles to form",
            "Hard water contains extra grease",
          ],
          correctIndex: 0,
          explanation:
            "Calcium and magnesium salts of fatty acids barely dissolve, so they drop out as scum and use up soap that could have cleaned.",
        },
        previewQuestion: "What turns soap into scum in hard water, and how do detergents avoid it?",
        openQuestions: [
          "How do lipid makeup, cholesterol, curvature, and protein density change how quickly surfactants break apart different viral envelopes?",
          "In everyday handwashing, how much of soap's benefit comes from killing germs and how much from removing them, and does that balance differ by germ?",
          "How does frequent washing reshape the skin's barrier and microbiome, and do those changes affect health?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Xà phòng làm sạch như thế nào?",
        dek: "Xà phòng được tạo từ những hạt nhỏ xíu có hai đầu. Một đầu thích nước, một đầu thích dầu mỡ, nhờ vậy chúng kéo được dầu mỡ ra khỏi tay mình.",
        body: "Bạn thử rửa bàn tay dính bơ chỉ bằng nước lã xem. Nước trôi tuột qua, còn ngón tay vẫn trơn nhẫy. Đó là vì dầu mỡ và nước chẳng chịu hòa vào nhau. Xà phòng sinh ra để giải quyết chuyện này.\n\nXà phòng được tạo nên từ những hạt cực nhỏ gọi là phân tử, nhỏ đến mức mắt mình không nhìn thấy. Mỗi phân tử xà phòng trông hơi giống một chú nòng nọc. Cái đầu tròn của nó rất thích nước. Cái đuôi dài thì chẳng ưa nước chút nào, nhưng lại mê dầu mỡ. Khi bạn xoa xà phòng lên bàn tay dính dầu, những cái đuôi chui vào lớp dầu, còn những cái đầu chĩa ra ngoài nước. Rất nhiều phân tử xà phòng vây quanh mỗi cục dầu thành một quả bóng nhỏ. Khi bạn xả nước, nước sẽ cuốn những quả bóng ấy đi mất.\n\nXà phòng còn giúp rửa trôi vi trùng. Có những loại vi trùng được bọc trong một lớp áo mỏng làm từ chất béo, và xà phòng có thể làm rách toạc lớp áo ấy. Xoa tay với xà phòng khoảng 20 giây, bằng thời gian hát hai lần bài “Chúc mừng sinh nhật”, là đủ để xà phòng làm việc. Sau đó xả nước, thế là bụi bẩn và vi trùng trôi tuột xuống cống.",
        keyTakeaways: [
          "Phân tử xà phòng có một cái đầu thích nước và một cái đuôi thích dầu mỡ.",
          "Xà phòng gói dầu mỡ thành những quả bóng nhỏ để nước cuốn đi.",
          "Xoa tay với xà phòng khoảng 20 giây giúp rửa trôi vi trùng.",
        ],
        didYouKnow:
          "Con người đã biết làm xà phòng từ rất lâu rồi. Một số ghi chép cổ nhất về cách làm xà phòng được viết trên những tấm đất sét ở vùng Lưỡng Hà xưa, từ mấy nghìn năm trước.",
        quiz: {
          question: "Phần nào của phân tử xà phòng bám lấy dầu mỡ?",
          choices: [
            "Cái đuôi thích dầu mỡ",
            "Cái đầu thích nước",
            "Chẳng phần nào cả, xà phòng chỉ để tạo bong bóng",
          ],
          correctIndex: 0,
          explanation:
            "Cái đuôi mê dầu mỡ nên chui vào lớp dầu, còn cái đầu thì ở lại trong nước.",
        },
        previewQuestion: "Đoán xem: xà phòng làm gì với vết dầu mỡ trên tay mình?",
        tryAtHome: {
          title: "Làm hạt tiêu chạy trốn",
          materials: ["Một cái đĩa hoặc bát nông", "Nước", "Tiêu xay", "Nước rửa bát"],
          steps: [
            "Đổ một ít nước vào đĩa, rồi rắc tiêu đều khắp mặt nước.",
            "Chạm ngón tay sạch và khô vào giữa đĩa. Hầu như chẳng có gì xảy ra.",
            "Giờ chấm một chút xíu nước rửa bát lên đầu ngón tay rồi chạm vào giữa đĩa lần nữa. Vèo! Hạt tiêu chạy dạt hết ra mép đĩa.",
            "Xà phòng làm yếu lớp “da” căng trên mặt nước ở chỗ ngón tay chạm vào, và lực kéo mạnh hơn ở phía mép đĩa lôi hạt tiêu chạy theo. Nhớ rửa tay sau khi chơi và đừng để tiêu dính vào mắt nhé.",
          ],
        },
      },
      explorer: {
        title: "Đầu, đuôi và những quả cầu mixen",
        dek: "Phân tử xà phòng là cầu nối giữa dầu và nước. Chúng bọc dầu mỡ thành những khối cầu tí hon, làm giảm sức căng bề mặt của nước và có thể phá vỡ một số loại vi trùng.",
        body: "Các phân tử nước bám chặt lấy nhau, còn phân tử dầu thì bị gạt ra ngoài. Nước không “nắm” được dầu mỡ, nên nó vón thành giọt và trượt khỏi chiếc đĩa dính mỡ. Xà phòng giải quyết chuyện này bằng một loại phân tử có hai tính cách. Một đầu, gọi là phần đầu, mang điện và ưa nước. Đầu kia là một chuỗi dài các nguyên tử carbon và hydrogen, kị nước. Cái đuôi ấy chỉ thấy dễ chịu khi được dầu mỡ bao quanh.\n\nKhi nước xà phòng gặp dầu mỡ, các cái đuôi chen vào lớp dầu, còn phần đầu ở lại trong nước. Càng nhiều phân tử xà phòng chen vào, lớp dầu càng bị bẻ vụn thành những giọt nhỏ, mỗi giọt được bọc kín bởi các phần đầu hướng ra ngoài. Các phân tử xà phòng còn tự tụ lại thành những cụm tí hon gọi là mixen, đuôi giấu bên trong, đầu nằm trên bề mặt. Bụi bẩn dính dầu có thể trốn vào lõi các mixen này. Với nước xung quanh, những giọt dầu đã được bọc và các mixen đều trông thật thân thiện, nên chúng bị xả trôi dễ dàng. Xà phòng còn làm giảm sức căng bề mặt, tức lực kéo khiến nước vón thành giọt. Nhờ vậy, nước trải mỏng ra và thấm vào những khe nhỏ trên da và trong sợi vải.\n\nMột số vi trùng có lớp vỏ ngoài làm từ các phân tử chất béo, khá giống dầu mỡ. Virus cúm và virus corona đều khoác một lớp vỏ như thế. Đuôi xà phòng có thể chen vào lớp vỏ ấy và cạy nó ra từng mảng, khiến virus bị phá hủy. Xà phòng cũng làm các vi trùng khác và bụi bẩn bong khỏi da để nước cuốn đi. Việc này cần thời gian và sự cọ xát, vì thế các cơ quan y tế khuyên nên kỳ cọ ít nhất 20 giây rồi mới xả nước.",
        keyTakeaways: [
          "Phân tử xà phòng có phần đầu ưa nước và phần đuôi kị nước.",
          "Xà phòng bọc dầu mỡ thành những giọt nhỏ và mixen để nước xả trôi.",
          "Xà phòng có thể phá vỡ lớp vỏ chất béo của một số loại virus.",
        ],
        didYouKnow:
          "Bong bóng xà phòng bền được là nhờ xà phòng làm giảm sức căng bề mặt và giữ cho màng nước mỏng ổn định. Thành bong bóng có thể mỏng hơn sợi tóc người rất nhiều lần.",
        quiz: {
          question: "Mixen là gì?",
          choices: [
            "Một loại vi trùng sống trong xà phòng",
            "Một giọt nước không có chút xà phòng nào",
            "Một cụm phân tử xà phòng tí hon, đuôi ưa dầu ở trong, đầu ưa nước ở ngoài",
          ],
          correctIndex: 2,
          explanation:
            "Trong mixen, các cái đuôi trốn nước ở chính giữa, nơi dầu mỡ có thể chui vào cùng, còn các phần đầu thì quay ra phía nước.",
        },
        previewQuestion: "Làm sao một phân tử có thể bám được cả dầu lẫn nước?",
        tryAtHome: {
          title: "Lắc dầu, nước và xà phòng",
          materials: [
            "Một chai hoặc lọ nhựa trong có nắp vặn chặt",
            "Nước",
            "Một thìa dầu ăn",
            "Vài giọt nước rửa bát",
            "Đồng hồ để bấm giờ",
          ],
          steps: [
            "Đổ nước vào chai đến lưng chừng, thêm một thìa dầu ăn. Vặn chặt nắp và lắc trong 10 giây.",
            "Đặt chai xuống, bấm giờ xem bao lâu thì dầu nổi lên gom lại thành một lớp.",
            "Nhỏ vài giọt nước rửa bát vào, đậy nắp rồi lắc tiếp 10 giây.",
            "Bấm giờ lần nữa. Hỗn hợp chuyển sang đục, và dầu tách ra chậm hơn hẳn, vì xà phòng bọc lấy các giọt dầu và giữ chúng tách rời nhau.",
          ],
        },
      },
      adult: {
        title: "Xà phòng đánh bật dầu mỡ và virus ra sao",
        dek: "Xà phòng là một chất hoạt động bề mặt. Nó nối dầu với nước, làm giảm sức căng bề mặt, và có thể xé toạc những virus được bọc trong lớp chất béo.",
        body: "Về mặt hóa học, xà phòng là muối của acid béo. Một phân tử xà phòng điển hình như sodium stearate có phần đầu carboxylate mang điện, rất dễ tan trong nước, và phần đuôi gồm 12 đến 18 nguyên tử carbon thì không tan. Những phân tử mang hai tính cách trái ngược như vậy được gọi là chất hoạt động bề mặt. Cho vào nước, trước hết chúng dồn lên bề mặt, đầu nhúng trong nước, đuôi chĩa ra ngoài. Nhờ đó, sức căng bề mặt của nước, khoảng 72 milinewton trên mét ở nhiệt độ phòng, giảm xuống còn chừng một nửa hoặc thấp hơn. Vượt qua một nồng độ nhất định, chúng còn tự lắp ghép thành mixen, những cụm phân tử giấu đuôi vào bên trong.\n\nViệc làm sạch là sự phối hợp của các hiệu ứng ấy. Sức căng bề mặt thấp hơn giúp nước trải đều trên da và thấm vào sợi vải thay vì vón thành giọt. Phần đuôi len vào các lớp dầu và giúp tách chúng ra thành những giọt nhỏ được bọc bởi các phần đầu. Các đầu mang điện cùng dấu đẩy nhau, nên các giọt dầu cứ lơ lửng tách rời, không gom lại thành váng. Một phần chất dầu còn bị kéo vào lõi các mixen. Việc kỳ cọ cung cấp lực cơ học, còn nước xả thì cuốn phần dầu mỡ lơ lửng đi. Phần lớn công việc của xà phòng là đưa vết bẩn đi nơi khác, chứ không phải phá hủy nó.\n\nVới vi trùng cũng vậy. Khi rửa tay, lực kỳ cọ và dòng nước cuốn vi khuẩn và virus đi, cùng với dầu và bụi bẩn mà chúng bám vào. Những virus có vỏ ngoài bằng lipid, như virus cúm và virus corona, còn bị tấn công trực tiếp: chất hoạt động bề mặt chen vào lớp vỏ và có thể xé toạc nó, làm virus mất khả năng gây bệnh. Virus trần như norovirus thì chống chọi được kiểu tấn công này, nên với chúng, kỳ cọ và xả nước là quan trọng nhất. Các cơ quan y tế, trong đó có Trung tâm Kiểm soát và Phòng ngừa Dịch bệnh Hoa Kỳ (CDC), khuyên nên kỳ cọ ít nhất 20 giây. Nhiệt độ nước dường như không ảnh hưởng mấy đến việc loại bỏ vi trùng. Năm 2016, Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ (FDA) cấm triclosan và 18 hoạt chất khác trong các loại nước rửa diệt khuẩn dành cho người tiêu dùng, vì nhà sản xuất chưa chứng minh được chúng hiệu quả hơn xà phòng thường.\n\nLàm xà phòng là một phản ứng hóa học có từ rất lâu đời. Trong phản ứng xà phòng hóa, chất béo hoặc dầu, tức các triglyceride, tác dụng với một chất kiềm mạnh. Sodium hydroxide, hay xút, cho ra xà phòng bánh cứng; potassium hydroxide cho xà phòng mềm hoặc xà phòng nước; còn glycerin hình thành như một sản phẩm phụ. Trước khi có xút công nghiệp, người ta lọc lấy kiềm từ tro gỗ. Những tấm đất sét ở vùng Lưỡng Hà cổ đại, thường được xác định vào khoảng năm 2800 trước Công nguyên ở Babylon, hay được nhắc tới như bằng chứng thành văn sớm nhất về các hỗn hợp giống xà phòng, dù niên đại và chi tiết mỗi nguồn nói một khác. Xà phòng thời xưa có lẽ được dùng để giặt len và chữa bệnh ngoài da nhiều hơn là để rửa tay hằng ngày.",
        keyTakeaways: [
          "Xà phòng là chất hoạt động bề mặt: một đầu mang điện ưa nước gắn với một đuôi dầu kị nước.",
          "Xà phòng làm sạch bằng cách giảm sức căng bề mặt và tách dầu thành những giọt lơ lửng cùng các mixen để nước cuốn đi.",
          "Xà phòng phá vỡ virus có vỏ ngoài và giúp rửa trôi các vi trùng khác; xà phòng thường là đủ.",
        ],
        didYouKnow:
          "Ở Việt Nam, từ lâu người ta đã gội đầu bằng nước nấu từ quả bồ kết. Quả bồ kết chứa saponin, những hợp chất thực vật tạo bọt và hoạt động như một chất hoạt động bề mặt tự nhiên.",
        quiz: {
          question: "Vì sao xà phòng thường có tác dụng với virus cúm và virus corona?",
          choices: [
            "Vì nó làm nước nóng đến mức diệt được virus",
            "Vì chất hoạt động bề mặt trong xà phòng có thể phá vỡ lớp vỏ chất béo bên ngoài của chúng",
            "Vì trong xà phòng có kháng sinh",
          ],
          correctIndex: 1,
          explanation:
            "Cả hai loại virus này đều được bọc trong một lớp vỏ lipid. Chất hoạt động bề mặt chen vào và phá vỡ lớp vỏ đó, làm virus mất khả năng gây bệnh.",
        },
        previewQuestion: "Xà phòng diệt vi trùng, hay chủ yếu chỉ rửa trôi chúng đi?",
      },
      deep_dive: {
        title: "Chất hoạt động bề mặt: mixen, nước cứng và màng lipid",
        dek: "Mixen hình thành khi vượt một ngưỡng nồng độ, nước cứng biến xà phòng thành váng, còn chất hoạt động bề mặt hòa tan màng lipid theo từng giai đoạn. Vì sao có vi trùng chống chọi tốt hơn những loại khác thì vẫn đang được tìm hiểu.",
        body: "Một chất hoạt động bề mặt khi tan trong nước phải chịu một sự đánh đổi. Phần đầu mang điện được nước bao bọc dễ dàng, nhưng phần đuôi hydrocarbon buộc các phân tử nước quanh nó xếp thành một lớp vỏ trật tự hơn. Kéo phần đuôi ra khỏi nước sẽ giải phóng những phân tử nước ấy và làm tăng entropy của cả hệ. Chính hiệu ứng kị nước này đẩy chất hoạt động bề mặt trước hết lên các bề mặt phân cách, rồi gom chúng thành từng cụm. Khi nồng độ tăng, sức căng bề mặt giảm dần cho đến khi bề mặt chật kín. Vượt quá nồng độ mixen tới hạn, gọi tắt là CMC, phần chất hoạt động bề mặt thêm vào chủ yếu đi vào các mixen, và sức căng bề mặt gần như chững lại. Với sodium dodecyl sulfate, một chất hoạt động bề mặt tổng hợp phổ biến, CMC vào khoảng 8 milimol/lít ở 25 °C, và mỗi mixen chứa cỡ sáu mươi phân tử. Đuôi càng dài thì CMC càng thấp, nhưng dưới nhiệt độ Krafft của một chất hoạt động bề mặt, độ tan của nó quá thấp để đạt tới CMC, nên nó kết tinh thay vì tạo mixen. Xà phòng có đuôi dài và no có nhiệt độ Krafft khá cao, đó là một lý do người làm xà phòng hay pha thêm dầu dừa, vốn giàu lauric acid có mạch ngắn hơn, để xà phòng nhanh lên bọt.\n\nNước cứng phơi bày điểm yếu của xà phòng. Anion của xà phòng là gốc carboxylate, và các ion calcium, magnesium kết hợp với chúng thành những muối không tan. Các muối này kết tủa thành lớp cặn gọi là váng xà phòng, chính là vệt xám bám quanh bồn tắm, và phần xà phòng bị giữ lại như thế không còn làm sạch được nữa. Chất giặt rửa tổng hợp ra đời một phần để thoát khỏi nhược điểm này. Phần đầu sulfonate hay sulfate của chúng tạo với calcium những muối tan tốt hơn nhiều. Tình trạng thiếu chất béo ở Đức trong Chiến tranh thế giới thứ nhất thường được nhắc tới như một cú hích ban đầu, và chất giặt rửa tổng hợp dần vượt xà phòng trong việc giặt giũ ở những thập niên sau Chiến tranh thế giới thứ hai. Những loại được dùng rộng rãi đầu tiên, các alkylbenzene sulfonate mạch nhánh, khó bị phân hủy sinh học và để lại bọt trắng trên sông, nên từ thập niên 1960 các nhà sản xuất chuyển sang loại mạch thẳng mà vi khuẩn dễ phân hủy hơn. Các chất phụ gia phosphate, vốn được thêm vào để làm mềm nước, về sau lại nuôi tảo nở hoa và bị hạn chế ở nhiều nước.\n\nChất hoạt động bề mặt hòa tan màng lipid theo từng giai đoạn, một trình tự đã được nghiên cứu kỹ với các chất tẩy dùng trong phòng thí nghiệm. Ở nồng độ thấp, các phân tử đơn lẻ len vào lớp ngoài của màng lipid kép, làm màng căng ra và có thể mở những lỗ thủng thoáng qua. Khi chen vào càng nhiều, màng bão hòa rồi vỡ thành những mixen hỗn hợp gồm lipid và chất hoạt động bề mặt, giải phóng các protein vốn cắm trên màng. Virus có vỏ ngoài mang một lớp lipid kép lấy từ tế bào chủ, đính đầy những protein mà nó cần để bám vào và xâm nhập tế bào mới. Khi lớp vỏ ấy bị phá vỡ, virus nhìn chung không còn khả năng lây nhiễm. Virus trần như norovirus hay rhinovirus không có điểm yếu này, nên xà phòng chủ yếu rửa trôi chúng chứ không phá hủy được. Vi khuẩn thì mỗi loại một khác. Màng ngoài của vi khuẩn Gram âm, phủ một lớp lipopolysaccharide, chống chọi với chất hoạt động bề mặt tốt hơn nhiều loại vỏ virus, và trong khoảng thời gian ngắn ngủi của một lần rửa tay, nhiều khả năng xà phòng thường loại bỏ vi khuẩn nhiều hơn là tiêu diệt chúng.\n\nNhiều mảnh ghép của bức tranh này vẫn còn bỏ ngỏ. Lợi ích của việc rửa tay đến từ việc diệt vi trùng bao nhiêu, từ việc rửa trôi chúng bao nhiêu, và tỷ lệ ấy thay đổi ra sao giữa các loại vi trùng, là điều khó đo trên đôi tay thật, vốn dính đất cát, dầu da cùng lượng xà phòng và nước khác nhau mỗi lần. Vỏ virus cũng khác nhau về thành phần lipid, lượng cholesterol, độ cong và mật độ protein. Những đặc điểm này có lẽ làm thay đổi tốc độ một chất hoạt động bề mặt phá vỡ chúng, nhưng các so sánh có hệ thống vẫn còn ít. Làn da lại thêm một tầng phức tạp. Chất hoạt động bề mặt cũng cuốn đi một phần lipid bảo vệ của chính da, vì thế rửa tay quá thường xuyên có thể khiến tay khô và nứt nẻ. Giới nghiên cứu vẫn đang tìm hiểu việc rửa tay nhiều lần làm thay đổi hệ vi sinh vật trên da ra sao, và những thay đổi ấy có ảnh hưởng gì tới sức khỏe hay không.",
        keyTakeaways: [
          "Vượt quá nồng độ mixen tới hạn, sức căng bề mặt chững lại và phần chất hoạt động bề mặt thêm vào sẽ tạo thành mixen.",
          "Calcium và magnesium trong nước cứng làm xà phòng kết tủa thành váng, còn chất giặt rửa gốc sulfonate và sulfate phần lớn tránh được chuyện này.",
          "Chất hoạt động bề mặt hòa tan màng lipid kép theo từng giai đoạn, nên virus có vỏ ngoài đặc biệt dễ bị tổn thương.",
        ],
        didYouKnow:
          "Từ sapo trong tiếng Latinh xuất hiện trong bộ Lịch sử tự nhiên của Pliny Già, viết vào thế kỷ thứ nhất. Ông dùng từ này để chỉ một hỗn hợp mỡ động vật và tro của người Gaul, dùng để nhuộm tóc đỏ.",
        quiz: {
          question: "Vì sao xà phòng để lại váng khi dùng với nước cứng?",
          choices: [
            "Ion calcium và magnesium kết hợp với xà phòng thành những muối không tan",
            "Nước cứng quá lạnh nên mixen không hình thành được",
            "Nước cứng chứa thêm dầu mỡ",
          ],
          correctIndex: 0,
          explanation:
            "Muối calcium và magnesium của acid béo hầu như không tan, nên chúng kết tủa thành váng và làm hao phần xà phòng lẽ ra dùng để làm sạch.",
        },
        previewQuestion: "Điều gì biến xà phòng thành váng trong nước cứng, và chất giặt rửa tổng hợp tránh được chuyện đó bằng cách nào?",
        openQuestions: [
          "Thành phần lipid, lượng cholesterol, độ cong và mật độ protein ảnh hưởng thế nào đến tốc độ chất hoạt động bề mặt phá vỡ các loại vỏ virus khác nhau?",
          "Trong việc rửa tay hằng ngày, lợi ích của xà phòng đến từ việc diệt vi trùng bao nhiêu và từ việc loại bỏ chúng bao nhiêu, và tỷ lệ ấy có khác nhau giữa các loại vi trùng không?",
          "Rửa tay thường xuyên làm thay đổi hàng rào bảo vệ và hệ vi sinh vật của da ra sao, và những thay đổi đó có ảnh hưởng tới sức khỏe không?",
        ],
      },
    },
  },
});
