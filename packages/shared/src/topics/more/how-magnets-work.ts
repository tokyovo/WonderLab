import { defineTopic, svg } from "../../define.ts";

export const howMagnetsWork = defineTopic({
  slug: "how-magnets-work",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="none" stroke="#7FA6C9" stroke-width="1.6" opacity="0.75">
       <path d="M96 62 C70 20 250 20 224 62"/>
       <path d="M88 60 C40 -10 280 -10 232 60"/>
       <path d="M104 64 C96 38 224 38 216 64"/>
       <path d="M96 98 C70 126 250 126 224 98"/>
       <path d="M104 96 C96 114 224 114 216 96"/>
       <path d="M86 72 Q50 66 18 40 M86 80 Q46 80 8 80 M86 88 Q50 94 18 118"/>
       <path d="M234 72 Q270 66 302 40 M234 80 Q274 80 312 80 M234 88 Q270 94 302 118"/>
     </g>
     <path d="M156 27 L166 31 L156 35 Z M156 5 L166 9 L156 13 Z M156 41 L166 45 L156 49 Z M156 115 L166 119 L156 123 Z" fill="#7FA6C9"/>
     <rect x="86" y="64" width="74" height="32" rx="4" fill="#D1495B"/>
     <rect x="160" y="64" width="74" height="32" rx="4" fill="#3D6FB6"/>
     <rect x="86" y="64" width="148" height="7" rx="3" fill="#FFFFFF" opacity="0.25"/>
     <path d="M96 88 V72 L106 88 V72" stroke="#FFF" stroke-width="3" fill="none" stroke-linejoin="round"/>
     <path d="M224 74 Q220 70 215 73 Q212 78 219 80 Q226 83 222 87 Q216 90 212 86" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/>
     <g stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" fill="none">
       <path d="M133 78 H120 l4 -3 M120 78 l4 3 M152 78 H139 l4 -3 M139 78 l4 3 M184 78 H171 l4 -3 M171 78 l4 3 M203 78 H190 l4 -3 M190 78 l4 3 M133 88 H120 l4 -3 M120 88 l4 3 M152 88 H139 l4 -3 M139 88 l4 3 M184 88 H171 l4 -3 M171 88 l4 3 M203 88 H190 l4 -3 M190 88 l4 3"/>
     </g>
     <rect y="176" width="320" height="24" fill="#C89F74"/>
     <rect y="176" width="320" height="4" fill="#E0BD94"/>
     <g fill="none" stroke="#5B6470" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
       <path d="M98 100 v20 a5 5 0 0 0 10 0 v-15 a3.5 3.5 0 0 0 -7 0 v13"/>
       <path d="M222 100 v20 a5 5 0 0 1 -10 0 v-15 a3.5 3.5 0 0 1 7 0 v13"/>
       <path d="M99 130 l3 18 a5 5 0 0 0 10 -2 l-3 -14 a3.5 3.5 0 0 0 -7 1 l2 12"/>
       <path d="M40 172 h20 a5 5 0 0 0 0 -10 h-15 a3.5 3.5 0 0 0 0 7 h13"/>
       <path d="M262 172 h20 a5 5 0 0 0 0 -10 h-15 a3.5 3.5 0 0 0 0 7 h13"/>
     </g>
     <circle cx="168" cy="152" r="20" fill="#FFF8E7" stroke="#8A6A45" stroke-width="4"/>
     <path d="M151 152 L168 147.5 V156.5 Z" fill="#3D6FB6"/><path d="M185 152 L168 147.5 V156.5 Z" fill="#D1495B"/>
     <circle cx="168" cy="152" r="2.4" fill="#2B2D42"/>
     <path d="M168 135 v3 M168 166 v3" stroke="#8A6A45" stroke-width="1.6"/>`,
    "#EAF2F8",
  ),
  relatedSlugs: ["how-batteries-work", "aurora-lights", "how-birds-migrate"],
  vocabulary: [
    {
      id: "magnetic-pole",
      term: { en: "magnetic pole", vi: "cực từ" },
      explanation: {
        en: "One of the two ends of a magnet, called north and south, where its pull is strongest.",
        vi: "Một trong hai đầu của nam châm, gọi là cực Bắc và cực Nam, nơi lực hút mạnh nhất.",
      },
    },
    {
      id: "magnetic-field",
      term: { en: "magnetic field", vi: "từ trường" },
      explanation: {
        en: "The area around a magnet where its force can be felt. We draw it with curved lines.",
        vi: "Vùng xung quanh nam châm, nơi có lực từ tác dụng. Người ta vẽ nó bằng các đường cong gọi là đường sức từ.",
      },
    },
    {
      id: "magnetic-domain",
      term: { en: "magnetic domain", vi: "miền từ" },
      explanation: {
        en: "A small region inside iron where all the atoms point their magnetism the same way.",
        vi: "Vùng nhỏ bên trong sắt, nơi từ tính của mọi nguyên tử cùng hướng về một phía.",
      },
    },
    {
      id: "electromagnet",
      term: { en: "electromagnet", vi: "nam châm điện" },
      explanation: {
        en: "A coil of wire that acts as a magnet while electric current flows through it.",
        vi: "Cuộn dây dẫn trở thành nam châm khi có dòng điện chạy qua.",
      },
    },
    {
      id: "curie-temperature",
      term: { en: "Curie temperature", vi: "nhiệt độ Curie" },
      explanation: {
        en: "The temperature above which a material loses its strong magnetism. For iron it is about 770 °C.",
        vi: "Nhiệt độ mà nếu nóng hơn, vật liệu mất từ tính mạnh. Với sắt là khoảng 770 °C.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Magnets stick to every kind of metal.",
      reality:
        "Only a few metals are strongly attracted at room temperature: iron, nickel, cobalt and gadolinium, and mixtures that contain them. A magnet ignores aluminium, copper and gold.",
    },
    vi: {
      myth: "Nam châm hút được mọi kim loại.",
      reality:
        "Ở nhiệt độ thường chỉ vài kim loại bị hút mạnh: sắt, niken, coban, gadolini và một số hợp kim của chúng. Nam châm không hút được nhôm, đồng hay vàng.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which of these will a magnet pull?",
      choices: ["An iron nail", "An aluminium drink can", "A copper wire"],
      correctIndex: 0,
      explanation: "Iron has magnetic domains that can turn to line up with the magnet. Aluminium and copper don't.",
    },
    vi: {
      question: "Đoán trước nhé: nam châm sẽ hút vật nào?",
      choices: ["Chiếc đinh sắt", "Lon nước ngọt bằng nhôm", "Sợi dây đồng"],
      correctIndex: 0,
      explanation: "Trong sắt có các miền từ quay theo nam châm được. Nhôm và đồng thì không.",
    },
  },
  coReadPrompts: {
    en: [
      "Where in our home might a magnet be hiding?",
      "How could you find out whether a spoon has iron in it?",
      "What would you build with a magnet you can switch off?",
    ],
    vi: [
      "Trong nhà mình, nam châm có thể đang trốn ở đâu?",
      "Làm sao biết một chiếc thìa có sắt hay không?",
      "Nếu có nam châm bật tắt được, con sẽ làm gì với nó?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do magnets pull?",
        dek: "Inside a magnet, tiny teams all point the same way and pull together.",
        body: "Hold a magnet near a paper clip. Hop! The clip jumps up before they even touch.\n\nIron is full of teeny magnets, much too small to see. They stand together in teams. In plain iron, each team points its own way, so their pulls cancel out. In a magnet, most teams point the same way. Together they are strong!\n\nEvery magnet has two ends, called north and south. A north and a south pull together. Two norths push apart. So do two souths.",
        keyTakeaways: [
          "Tiny teams inside a magnet point the same way.",
          "Different poles pull together, and same poles push apart.",
          "Magnets pull iron, but not wood, plastic or aluminium.",
        ],
        didYouKnow: "Earth is a giant magnet. That's why the needle of a compass turns to point north.",
        quiz: {
          question: "What happens when two north poles meet?",
          choices: ["They stick together", "They push apart", "They get hot"],
          correctIndex: 1,
          explanation: "Two poles of the same kind always push each other away.",
        },
        previewQuestion: "How can a magnet move a paper clip without touching it?",
        tryAtHome: {
          title: "How many sheets can it hold through?",
          materials: ["One large, flat fridge magnet (bigger than your palm)", "The fridge door", "Sheets of paper", "A grown-up"],
          steps: [
            "Let the magnet hold one sheet of paper on the fridge.",
            "Add more sheets under the magnet, one at a time.",
            "Count the sheets until the magnet slides off. Each sheet moves it a little farther from the steel door.",
          ],
        },
      },
      explorer: {
        title: "The teams hiding inside iron",
        dek: "Every electron is a tiny magnet. In iron they can team up, and that changes everything.",
        body: "Every atom holds electrons, and each electron acts like a tiny magnet. In most materials they come in pairs that point opposite ways, so they cancel. Wood, plastic and copper show no pull you would notice.\n\nIron, nickel and cobalt are different. In these metals, neighbouring atoms line up in groups called domains. In an ordinary nail the domains point in all directions, so the nail is not a magnet. Bring a magnet close and the domains begin to line up with it. The nail becomes a magnet for a while, with the opposite pole facing yours, and it gets pulled in.\n\nThe area where a magnet can act is its magnetic field. The field weakens quickly with distance, so a small magnet up close can beat a big one far away. Heat or hard knocks can jumble the domains and ruin a magnet.",
        keyTakeaways: [
          "Electrons act like tiny magnets, and in most materials they cancel out.",
          "In iron, atoms line up in groups called domains.",
          "A magnet's pull fades quickly with distance.",
        ],
        didYouKnow: "The ancient Greeks and Chinese knew about lodestones, rocks that are natural magnets. Lightning may have magnetized them.",
        quiz: {
          question: "Why does a plain iron nail jump to a magnet?",
          choices: [
            "Its domains line up and it becomes a magnet for a while",
            "The magnet blows air at it",
            "Nails are always strong magnets",
          ],
          correctIndex: 0,
          explanation: "The magnet lines up the nail's domains, with the opposite pole facing the magnet, so the two attract.",
        },
        previewQuestion: "If iron is full of tiny magnets, why isn't every nail a magnet?",
        tryAtHome: {
          title: "Magnet detective",
          materials: ["One large, flat fridge magnet (bigger than your palm)", "A steel spoon", "A drink can", "A key", "A wooden stick", "Paper and pencil"],
          steps: [
            "Write down each object and guess whether the magnet will pull it.",
            "Touch the magnet to each object and mark the result.",
            "Try several spoons and keys. Steels are not all alike, so some may stick while others don't.",
            "Look at your list. What do the objects that stick have in common?",
          ],
        },
      },
      adult: {
        title: "Magnetism: a crowd of electrons agreeing",
        dek: "Permanent magnets, compasses and scrapyard cranes all trace back to moving charges and electron spin.",
        body: "Magnetism begins with electrons. Each one behaves like a minute bar magnet. In most materials these moments pair up and cancel. In iron, nickel, cobalt and gadolinium, the four elements that are ferromagnetic at room temperature, neighbouring moments line up instead.\n\nThey do so in patches called domains. In unmagnetized iron the domains point in random directions, so the whole piece shows no pull. An outside field makes well-aligned domains grow and turns others around. If the alignment remains after the field is gone, you have a permanent magnet. Heating or hard blows can shake that order apart. Above the Curie temperature, about 770 °C for iron, the strong magnetism disappears.\n\nAn electric current makes a magnetic field too. Wind a wire into a coil, add an iron core, and you have an electromagnet that can be switched off. Scrapyard cranes use them, and hospital MRI scanners use superconducting coils.\n\nPoles always come in pairs. Cut a bar magnet and each half has its own north and south.\n\nOne safety note for families: small high-powered magnets are dangerous if a child swallows more than one, because they can pull together through the walls of the gut. Keep them locked away. If you suspect a child has swallowed any, go to an emergency department at once.",
        keyTakeaways: [
          "Ferromagnetism comes from electron moments that line up in domains.",
          "Heat and hard blows can destroy a magnet's alignment.",
          "An electric current makes a field that can be switched on and off.",
        ],
        didYouKnow: "The magnetic pole in Earth's north is, in magnetic terms, a south pole. That is why it attracts the north end of a compass needle.",
        quiz: {
          question: "What happens to iron above about 770 °C?",
          choices: ["It becomes a stronger magnet", "It keeps only its north pole", "It loses its strong magnetism"],
          correctIndex: 2,
          explanation: "Above the Curie temperature, thermal motion breaks up the alignment that makes iron ferromagnetic.",
        },
        previewQuestion: "Why can you never own a magnet with only a north pole?",
      },
      deep_dive: {
        title: "Ferromagnetism: spin, domains and the missing monopole",
        dek: "How electron spins align, why the force between small magnets falls as the fourth power of distance, and what nobody has found.",
        body: "An electron carries a magnetic moment from its spin, and it can add another from its orbital motion. In most solids the moments cancel. Ferromagnetism needs cooperation: a quantum effect called the exchange interaction, which comes from the Pauli principle and electric repulsion, makes parallel spins on neighbouring atoms the lower-energy choice. The direct magnetic force between neighbouring atoms is far too weak to keep iron ordered at room temperature.\n\nA fully aligned lump of iron would store a lot of energy in its outside field. Splitting into domains that point different ways cuts that energy, at the price of the walls between them. In an applied field, walls move so that favourable domains grow, and moments then rotate. Defects can pin the walls. This is why magnetization depends on history, an effect called hysteresis. Good permanent magnets resist reversal. Neodymium magnets, developed in 1984 from neodymium, iron and boron, are the strongest type sold commercially.\n\nTemperature works against order. At the Curie temperature, 1043 K for iron, the spontaneous magnetization vanishes and the metal becomes paramagnetic.\n\nDistance matters as well. Far from a small magnet, its field falls as the inverse cube of distance. The force on a second small magnet depends on how the field changes from place to place, so it falls as the inverse fourth power: double the gap and the force drops sixteenfold. Close up, where the magnets' sizes matter, this rule fails. The game in this app uses a gentler inverse-square rule to keep the numbers readable.\n\nElectric charges can be separated into plus and minus. Magnetic poles, as far as anyone has seen, cannot. A current loop always makes a north and a south together. No known law forbids an isolated pole, or monopole, but searches have not found one.",
        keyTakeaways: [
          "The exchange interaction, not ordinary magnetic force, aligns spins in iron.",
          "Domains lower the energy of the outside field, and pinned walls lead to hysteresis.",
          "Between distant small magnets, force falls as the inverse fourth power of distance.",
        ],
        didYouKnow: "Rocks record Earth's field as they cool from lava. Their record shows that the planet's magnetic poles have swapped places hundreds of times.",
        quiz: {
          question: "Two small magnets are far apart. You double the distance. What happens to the force?",
          choices: ["It drops to about one sixteenth", "It drops to a half", "It drops to a quarter"],
          correctIndex: 0,
          explanation: "For distant dipoles the force follows the inverse fourth power, and two to the fourth power is sixteen.",
        },
        previewQuestion: "If magnetic forces between atoms are so weak, what keeps iron's spins lined up?",
        openQuestions: [
          "Do magnetic monopoles exist anywhere in the universe?",
          "Can strong permanent magnets be made without scarce rare-earth elements?",
          "How exactly do some animals sense Earth's magnetic field?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao nam châm hút được đồ vật?",
        dek: "Bên trong nam châm, những đội tí hon cùng quay về một hướng và cùng góp sức.",
        body: "Con đưa nam châm lại gần chiếc kẹp giấy. Hấp! Chiếc kẹp nhảy lên khi hai thứ còn chưa chạm nhau.\n\nTrong sắt có vô số nam châm bé xíu, mắt mình không nhìn thấy được. Chúng đứng thành từng đội. Ở miếng sắt thường, mỗi đội quay một hướng nên sức hút triệt tiêu nhau. Ở nam châm, phần lớn các đội cùng quay về một phía. Cùng nhau, chúng thật khỏe!\n\nNam châm nào cũng có hai đầu, gọi là cực Bắc và cực Nam. Cực Bắc và cực Nam hút nhau. Hai cực Bắc thì đẩy nhau ra, hai cực Nam cũng vậy.",
        keyTakeaways: [
          "Các đội tí hon trong nam châm cùng quay về một hướng.",
          "Hai cực khác tên hút nhau, hai cực cùng tên đẩy nhau.",
          "Nam châm hút sắt, không hút gỗ, nhựa hay nhôm.",
        ],
        didYouKnow: "Trái Đất là một nam châm khổng lồ. Vì thế kim la bàn luôn quay về hướng bắc.",
        quiz: {
          question: "Hai cực Bắc gặp nhau thì sao?",
          choices: ["Dính chặt vào nhau", "Đẩy nhau ra", "Nóng lên"],
          correctIndex: 1,
          explanation: "Hai cực cùng tên luôn đẩy nhau.",
        },
        previewQuestion: "Làm sao nam châm kéo được kẹp giấy mà không cần chạm vào?",
        tryAtHome: {
          title: "Giữ được bao nhiêu tờ giấy?",
          materials: ["Một miếng nam châm tủ lạnh to và dẹt (to hơn lòng bàn tay con)", "Cánh cửa tủ lạnh", "Vài tờ giấy", "Một người lớn"],
          steps: [
            "Dùng nam châm giữ một tờ giấy trên cửa tủ lạnh.",
            "Thêm từng tờ giấy vào dưới miếng nam châm.",
            "Đếm xem đến tờ thứ mấy thì nam châm trượt xuống. Mỗi tờ giấy làm nam châm xa cánh cửa thép thêm một chút.",
          ],
        },
      },
      explorer: {
        title: "Những đội quân ẩn trong sắt",
        dek: "Mỗi electron là một nam châm tí hon. Trong sắt, chúng biết lập thành đội.",
        body: "Nguyên tử nào cũng có electron, và mỗi electron giống như một nam châm tí hon. Trong phần lớn vật liệu, chúng đi thành cặp quay ngược hướng nhau nên triệt tiêu hết. Vì thế em không thấy gỗ, nhựa hay đồng bị nam châm hút.\n\nSắt, niken và coban thì khác. Trong các kim loại này, những nguyên tử cạnh nhau xếp cùng hướng thành từng nhóm, gọi là miền từ. Ở chiếc đinh thường, các miền từ quay lung tung nên đinh không phải là nam châm. Khi đưa nam châm lại gần, các miền từ bắt đầu quay theo. Chiếc đinh tạm thời trở thành nam châm, đầu khác tên hướng về phía nam châm của em, nên nó bị hút lại.\n\nVùng mà nam châm tác dụng được gọi là từ trường. Từ trường yếu đi rất nhanh theo khoảng cách, nên nam châm nhỏ ở gần có thể thắng nam châm lớn ở xa. Nung nóng hoặc gõ mạnh có thể làm các miền từ lộn xộn, và nam châm mất từ tính.",
        keyTakeaways: [
          "Electron giống như nam châm tí hon, nhưng trong phần lớn vật liệu chúng triệt tiêu nhau.",
          "Trong sắt, các nguyên tử xếp cùng hướng thành miền từ.",
          "Lực hút của nam châm giảm rất nhanh theo khoảng cách.",
        ],
        didYouKnow: "Người Hy Lạp và Trung Hoa cổ đại đã biết đến đá nam châm, loại đá tự nhiên có từ tính. Có thể chính sét đã làm chúng nhiễm từ.",
        quiz: {
          question: "Vì sao chiếc đinh sắt thường lại nhảy về phía nam châm?",
          choices: [
            "Các miền từ xếp thẳng hàng, đinh tạm thời thành nam châm",
            "Nam châm thổi gió vào nó",
            "Đinh lúc nào cũng là nam châm mạnh",
          ],
          correctIndex: 0,
          explanation: "Nam châm làm các miền từ trong đinh xếp thẳng hàng, đầu khác tên quay về phía nam châm nên hai vật hút nhau.",
        },
        previewQuestion: "Sắt chứa đầy nam châm tí hon, vậy sao không phải chiếc đinh nào cũng là nam châm?",
        tryAtHome: {
          title: "Thám tử nam châm",
          materials: ["Một miếng nam châm tủ lạnh to và dẹt (to hơn lòng bàn tay)", "Một chiếc thìa thép", "Một lon nước ngọt", "Một chiếc chìa khóa", "Một que gỗ", "Giấy và bút chì"],
          steps: [
            "Ghi tên từng vật rồi đoán xem nam châm có hút nó không.",
            "Chạm nam châm vào từng vật và đánh dấu kết quả.",
            "Thử thêm vài chiếc thìa và chìa khóa khác. Thép có nhiều loại nên có cái dính, có cái không.",
            "Nhìn lại danh sách. Những vật bị hút có điểm gì chung?",
          ],
        },
      },
      adult: {
        title: "Từ tính: khi đám đông electron đồng lòng",
        dek: "Nam châm vĩnh cửu, la bàn hay cần cẩu bãi phế liệu đều bắt nguồn từ điện tích chuyển động và spin của electron.",
        body: "Từ tính bắt đầu từ electron. Mỗi electron hoạt động như một thanh nam châm cực nhỏ. Trong đa số vật liệu, các nam châm ấy ghép cặp và triệt tiêu nhau. Riêng ở sắt, niken, coban và gadolini, bốn nguyên tố có tính sắt từ ở nhiệt độ phòng, các nguyên tử cạnh nhau lại xếp cùng hướng.\n\nChúng xếp thành từng vùng gọi là miền từ. Trong sắt chưa nhiễm từ, các miền hướng ngẫu nhiên nên cả khối không hút gì. Từ trường bên ngoài làm những miền thuận hướng lớn lên và xoay những miền khác theo. Nếu trật tự ấy còn lại sau khi bỏ từ trường ngoài, ta có nam châm vĩnh cửu. Nung nóng hoặc va đập mạnh có thể phá vỡ trật tự này. Trên nhiệt độ Curie, với sắt là khoảng 770 °C, từ tính mạnh biến mất.\n\nDòng điện cũng tạo ra từ trường. Quấn dây thành cuộn, thêm lõi sắt, ta được nam châm điện có thể tắt đi khi cần. Cần cẩu ở bãi phế liệu dùng loại này, còn máy chụp cộng hưởng từ trong bệnh viện dùng cuộn dây siêu dẫn.\n\nCực từ luôn đi thành đôi. Cắt đôi thanh nam châm, mỗi nửa lại có cực Bắc và cực Nam riêng.\n\nMột lưu ý an toàn cho gia đình: nam châm nhỏ nhưng rất mạnh sẽ nguy hiểm nếu trẻ nuốt từ hai viên trở lên, vì chúng có thể hút nhau xuyên qua thành ruột. Hãy cất chúng trong hộp khóa kín. Nếu nghi trẻ đã nuốt, cần đưa đi cấp cứu ngay.",
        keyTakeaways: [
          "Tính sắt từ xuất hiện khi mômen từ của electron xếp cùng hướng thành các miền từ.",
          "Nhiệt và va đập mạnh có thể phá vỡ trật tự trong nam châm.",
          "Dòng điện tạo ra từ trường có thể bật và tắt.",
        ],
        didYouKnow: "Xét về từ tính, cực từ ở phía bắc Trái Đất thực ra là một cực Nam. Vì vậy nó hút đầu Bắc của kim la bàn.",
        quiz: {
          question: "Điều gì xảy ra với sắt khi nóng hơn khoảng 770 °C?",
          choices: ["Trở thành nam châm mạnh hơn", "Chỉ còn lại cực Bắc", "Mất từ tính mạnh"],
          correctIndex: 2,
          explanation: "Trên nhiệt độ Curie, chuyển động nhiệt phá vỡ sự sắp xếp làm nên tính sắt từ.",
        },
        previewQuestion: "Vì sao không ai có được một nam châm chỉ có cực Bắc?",
      },
      deep_dive: {
        title: "Tính sắt từ: spin, miền từ và đơn cực còn vắng bóng",
        dek: "Vì sao các spin xếp thẳng hàng, vì sao lực giữa hai nam châm nhỏ giảm theo lũy thừa bốn của khoảng cách, và điều chưa ai tìm thấy.",
        body: "Electron có mômen từ do spin, và có thể có thêm phần do chuyển động quỹ đạo. Trong đa số chất rắn, các mômen này triệt tiêu nhau. Tính sắt từ đòi hỏi sự phối hợp: một hiệu ứng lượng tử gọi là tương tác trao đổi, bắt nguồn từ nguyên lý Pauli và lực đẩy điện, khiến các spin song song ở những nguyên tử cạnh nhau có năng lượng thấp hơn. Lực từ trực tiếp giữa các nguyên tử cạnh nhau yếu hơn rất nhiều, không đủ giữ trật tự trong sắt ở nhiệt độ phòng.\n\nNếu cả khối sắt xếp cùng một hướng, từ trường bên ngoài của nó sẽ chứa nhiều năng lượng. Chia thành các miền từ hướng khác nhau làm giảm năng lượng ấy, đổi lại phải tốn năng lượng cho các vách ngăn giữa chúng. Khi có từ trường ngoài, vách dịch chuyển để những miền thuận hướng lớn lên, rồi các mômen xoay theo. Khuyết tật trong vật liệu có thể giữ vách lại. Vì thế độ từ hóa phụ thuộc vào quá khứ của vật, hiện tượng gọi là từ trễ. Nam châm vĩnh cửu tốt phải khó bị đảo chiều. Nam châm neodymi, ra đời năm 1984 từ neodymi, sắt và bo, là loại mạnh nhất được bán trên thị trường.\n\nNhiệt độ chống lại trật tự. Ở nhiệt độ Curie, với sắt là 1043 K, độ từ hóa tự phát biến mất và kim loại trở thành chất thuận từ.\n\nKhoảng cách cũng rất quan trọng. Ở xa một nam châm nhỏ, từ trường giảm theo lập phương khoảng cách. Lực lên nam châm nhỏ thứ hai phụ thuộc vào mức thay đổi của từ trường từ chỗ này sang chỗ khác, nên giảm theo lũy thừa bốn: xa gấp đôi thì lực yếu đi mười sáu lần. Khi ở gần, kích thước nam châm trở nên đáng kể và quy tắc này không còn đúng. Trò chơi trong ứng dụng dùng quy tắc bình phương nhẹ nhàng hơn để con số dễ đọc.\n\nĐiện tích có thể tách thành dương và âm. Còn cực từ, theo mọi quan sát đến nay, thì không. Một vòng dòng điện luôn tạo ra cực Bắc và cực Nam cùng lúc. Chưa có định luật nào cấm một cực đứng riêng, gọi là đơn cực từ, nhưng các cuộc tìm kiếm vẫn chưa thấy.",
        keyTakeaways: [
          "Tương tác trao đổi, chứ không phải lực từ thông thường, giữ các spin trong sắt thẳng hàng.",
          "Miền từ làm giảm năng lượng của từ trường ngoài, còn vách bị giữ lại gây ra từ trễ.",
          "Giữa hai nam châm nhỏ ở xa nhau, lực giảm theo lũy thừa bốn của khoảng cách.",
        ],
        didYouKnow: "Khi dung nham nguội thành đá, đá ghi lại từ trường Trái Đất. Nhờ đó ta biết các cực từ của hành tinh đã đổi chỗ hàng trăm lần.",
        quiz: {
          question: "Hai nam châm nhỏ ở xa nhau. Tăng khoảng cách gấp đôi thì lực thay đổi thế nào?",
          choices: ["Còn khoảng một phần mười sáu", "Còn một nửa", "Còn một phần tư"],
          correctIndex: 0,
          explanation: "Với hai lưỡng cực ở xa nhau, lực giảm theo lũy thừa bốn của khoảng cách, mà hai lũy thừa bốn là mười sáu.",
        },
        previewQuestion: "Lực từ giữa các nguyên tử rất yếu, vậy điều gì giữ các spin trong sắt thẳng hàng?",
        openQuestions: [
          "Đơn cực từ có tồn tại ở đâu đó trong vũ trụ không?",
          "Có thể làm nam châm vĩnh cửu thật mạnh mà không cần đất hiếm không?",
          "Một số loài vật cảm nhận từ trường Trái Đất chính xác bằng cách nào?",
        ],
      },
    },
  },
});
