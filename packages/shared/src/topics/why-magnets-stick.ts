import { defineTopic, svg } from "../define.ts";

export const whyMagnetsStick = defineTopic({
  slug: "why-magnets-stick",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<rect x="0" y="168" width="320" height="32" fill="#C9844A"/>
     <rect x="0" y="168" width="320" height="5" fill="#6B4F3A" opacity="0.4"/>
     <path d="M86 128 Q120 196 154 128" stroke="#6D597A" stroke-width="2" fill="none" opacity="0.5"/>
     <path d="M74 128 Q120 216 166 128" stroke="#6D597A" stroke-width="2" fill="none" opacity="0.35"/>
     <path d="M62 128 Q120 236 178 128" stroke="#6D597A" stroke-width="2" fill="none" opacity="0.2"/>
     <path d="M86 118 L86 76 A34 34 0 0 1 154 76 L154 118" stroke="#E56B6F" stroke-width="26" fill="none"/>
     <path d="M76 70 A44 44 0 0 1 104 38" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.6"/>
     <rect x="73" y="114" width="26" height="16" fill="#F4F1EA"/>
     <rect x="141" y="114" width="26" height="16" fill="#3D5A80"/>
     <rect x="80" y="132" width="12" height="24" rx="6" stroke="#355070" stroke-width="3" fill="none"/>
     <rect x="83" y="137" width="6" height="16" rx="3" stroke="#355070" stroke-width="2" fill="none"/>
     <rect x="80" y="152" width="12" height="24" rx="6" stroke="#355070" stroke-width="3" fill="none" opacity="0.9"/>
     <rect x="83" y="157" width="6" height="16" rx="3" stroke="#355070" stroke-width="2" fill="none"/>
     <rect x="148" y="132" width="12" height="24" rx="6" stroke="#355070" stroke-width="3" fill="none"/>
     <rect x="151" y="137" width="6" height="16" rx="3" stroke="#355070" stroke-width="2" fill="none"/>
     <rect x="146" y="152" width="12" height="22" rx="6" stroke="#355070" stroke-width="3" fill="none" opacity="0.9"/>
     <rect x="149" y="157" width="6" height="14" rx="3" stroke="#355070" stroke-width="2" fill="none"/>
     <path d="M60 58 L50 52 M56 84 L44 84 M180 58 L190 52 M184 84 L196 84" stroke="#F4A261" stroke-width="3" stroke-linecap="round"/>
     <circle cx="252" cy="134" r="32" fill="#F4F1EA" stroke="#2B2D42" stroke-width="4"/>
     <circle cx="252" cy="134" r="24" fill="none" stroke="#8C7A66" stroke-width="1.5" opacity="0.5"/>
     <polygon points="252,110 246,134 258,134" fill="#E56B6F"/>
     <polygon points="252,158 246,134 258,134" fill="#3D5A80"/>
     <circle cx="252" cy="134" r="3.5" fill="#2B2D42"/>
     <circle cx="252" cy="96" r="4" fill="#2B2D42"/>
     <ellipse cx="34" cy="170" rx="16" ry="4" fill="#6B4F3A" opacity="0.3"/>
     <circle cx="34" cy="160" r="9" fill="#8C7A66"/>
     <circle cx="34" cy="160" r="4" fill="#F4E1C1"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["how-lightning-forms", "why-ice-floats", "how-soap-works"],
  vocabulary: [
    {
      id: "magnetic-field",
      term: { en: "magnetic field", vi: "từ trường" },
      explanation: {
        en: "The invisible region around a magnet where it can push or pull on other magnets and on iron.",
        vi: "Vùng vô hình quanh nam châm, nơi nó có thể hút hoặc đẩy các nam châm khác và hút sắt.",
      },
    },
    {
      id: "magnetic-pole",
      term: { en: "magnetic pole", vi: "cực từ" },
      explanation: {
        en: "One of the two ends of a magnet, called north and south. Opposite poles attract and matching poles push apart.",
        vi: "Một trong hai đầu của nam châm, gọi là cực Bắc và cực Nam. Hai cực khác tên hút nhau, hai cực cùng tên đẩy nhau.",
      },
    },
    {
      id: "magnetic-domain",
      term: { en: "magnetic domain", vi: "miền từ" },
      explanation: {
        en: "A tiny patch inside iron where the atomic magnets all point the same way.",
        vi: "Một vùng rất nhỏ bên trong sắt, nơi các nam châm nguyên tử đều chỉ cùng một hướng.",
      },
    },
    {
      id: "curie-temperature",
      term: { en: "Curie temperature", vi: "nhiệt độ Curie" },
      explanation: {
        en: "The temperature above which a material loses its strong magnetism. For iron it is about 770 °C.",
        vi: "Nhiệt độ mà vượt quá nó thì vật liệu mất từ tính mạnh. Với sắt, mức này vào khoảng 770 °C.",
      },
    },
    {
      id: "electromagnet",
      term: { en: "electromagnet", vi: "nam châm điện" },
      explanation: {
        en: "A coil of wire that becomes a magnet when electric current flows through it, and stops when the current stops.",
        vi: "Một cuộn dây trở thành nam châm khi có dòng điện chạy qua và hết từ tính khi ngắt điện.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Magnets stick to all metals.",
      reality:
        "Only a few metals are strongly magnetic: iron, nickel, cobalt, and alloys that contain them, such as most steels. Aluminium, copper, gold, silver, and many stainless steels barely respond, so a fridge magnet slides right off.",
    },
    vi: {
      myth: "Nam châm hút được mọi kim loại.",
      reality:
        "Chỉ vài kim loại có từ tính mạnh: sắt, niken, coban và những hợp kim chứa chúng, như phần lớn các loại thép. Nhôm, đồng, vàng, bạc và nhiều loại inox gần như không phản ứng, nên nam châm tủ lạnh trượt khỏi chúng ngay.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which of these will a fridge magnet stick to?",
      choices: ["A steel paperclip", "An aluminium drinks can", "A gold ring"],
      correctIndex: 0,
      explanation:
        "Steel is mostly iron, which is strongly magnetic. Aluminium and gold are not, so the magnet will not grip them.",
    },
    vi: {
      question: "Đoán trước: nam châm tủ lạnh sẽ hút được vật nào?",
      choices: ["Một chiếc kẹp giấy bằng thép", "Một vỏ lon nước bằng nhôm", "Một chiếc nhẫn vàng"],
      correctIndex: 0,
      explanation:
        "Thép chủ yếu là sắt, một kim loại có từ tính mạnh. Nhôm và vàng thì không, nên nam châm không bám vào được.",
    },
  },
  coReadPrompts: {
    en: [
      "What is the most surprising thing in our home that a magnet sticks to?",
      "If you had a magnet that could pick up anything, what would you lift first?",
      "Why do you think a magnet sticks to the fridge door but not to a cooking pot made of aluminium?",
    ],
    vi: [
      "Trong nhà mình, vật nào nam châm hút được làm con bất ngờ nhất?",
      "Nếu có một cục nam châm hút được mọi thứ, con sẽ nhấc vật gì lên đầu tiên?",
      "Theo con, vì sao nam châm dính được vào cửa tủ lạnh mà không dính vào cái nồi nhôm?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why do magnets stick to some things?",
        dek: "Magnets pull on iron because iron is full of tiny magnets that can all turn the same way.",
        body: "Hold a magnet near the fridge door and click, it sticks! But hold it near a plastic cup, a wooden spoon, or a soda can, and nothing happens. Why does a magnet pick favourites?\n\nEverything is made of tiny bits called atoms. Inside some atoms, there are even tinier spinning bits that act like teeny magnets. In most things, these teeny magnets point every which way, so they cancel out. But in iron, they can line up and point the same way, like a team all facing forward. When you bring a magnet close, it makes the teeny magnets in the iron turn to face it. Then the iron and the magnet pull together.\n\nEvery magnet has two ends, called north and south. A north end and a south end pull toward each other. Two north ends push apart! Our whole planet acts like a giant magnet too. That is why a compass needle points north.",
        keyTakeaways: [
          "Magnets pull on iron, nickel, and cobalt, but not on most other things.",
          "Iron is full of teeny magnets that can line up when a magnet comes close.",
          "Opposite ends of magnets pull together, and matching ends push apart.",
        ],
        didYouKnow:
          "Most coins, spoons, and cans are not made of iron, so a magnet will not stick to them. Try it and see!",
        quiz: {
          question: "Which of these will a magnet stick to?",
          choices: ["A wooden spoon", "A plastic cup", "An iron nail"],
          correctIndex: 2,
          explanation:
            "Iron has teeny magnets inside that line up with the magnet, so the nail gets pulled. Wood and plastic do not.",
        },
        previewQuestion: "Guess: will a magnet stick to a soda can?",
        tryAtHome: {
          title: "Magnet treasure hunt",
          materials: [
            "A fridge magnet or toy magnet",
            "Two bowls or boxes",
            "Small objects from around the house",
          ],
          steps: [
            "Label one bowl \"sticks\" and the other \"does not stick\".",
            "With a grown-up, walk around the house and gently touch the magnet to things like spoons, keys, paperclips, coins, toys, and door handles. Keep magnets away from phones, screens, and bank cards.",
            "Put each small object in the right bowl. Were you surprised? Many shiny metal things do not stick at all!",
          ],
        },
      },
      explorer: {
        title: "Tiny magnets lining up inside iron",
        dek: "Every electron is a tiny magnet, but only in a few metals do they team up into domains strong enough to stick.",
        body: "Electrons, the tiny particles whizzing around inside atoms, each behave like a miniature magnet. Scientists say this comes from a property called spin. In most atoms, electrons come in pairs that point opposite ways, so their magnetism cancels out. Iron, nickel, and cobalt are different. Their atoms have unpaired electrons, and neighbouring atoms push one another to point the same way.\n\nWhole patches of atoms line up together. Each patch is called a magnetic domain, and they are too small to see without a microscope. In an ordinary iron nail, the domains point in random directions, so the nail is not a magnet. Bring a magnet close and the domains that face the right way grow, while the others shrink or turn. Now the nail is a magnet too, with its own north and south poles, and it gets pulled toward yours. A steel paperclip does the same, which is why you can hang a chain of paperclips from one magnet. Take the magnet away and most of that order fades.\n\nMagnets have two poles. Opposite poles attract and matching poles repel. Sprinkle iron filings on paper over a magnet and they line up along curved paths called field lines, running from pole to pole.\n\nHeat ruins the teamwork. Above about 770 °C, iron atoms jiggle too much to stay lined up, and iron stops being magnetic. Electricity can make magnetism too. A coil of wire carrying current becomes an electromagnet, which is how scrapyard cranes lift cars.",
        keyTakeaways: [
          "Electrons act like tiny magnets, and in iron, nickel, and cobalt neighbouring atoms line up together.",
          "A magnet lines up the domains in a nail or paperclip, turning it into a temporary magnet.",
          "Heat above about 770 °C destroys iron's magnetism, and electric current can create magnetism.",
        ],
        didYouKnow:
          "Many flat fridge magnets have stripes of north and south poles side by side. That makes them grip strongly on one face and hardly at all on the other.",
        quiz: {
          question: "Why does a paperclip become magnetic when it touches a magnet?",
          choices: [
            "Its magnetic domains line up with the magnet",
            "The magnet sprays electrons onto it",
            "The paperclip melts slightly and changes shape",
          ],
          correctIndex: 0,
          explanation:
            "The magnet makes the domains inside the steel line up, so the paperclip becomes a temporary magnet.",
        },
        previewQuestion: "Can you turn an ordinary paperclip into a magnet?",
        tryAtHome: {
          title: "Make a floating compass",
          materials: [
            "A steel paperclip, straightened by a grown-up",
            "A strong magnet",
            "A small leaf or a bottle cap",
            "A bowl of water",
          ],
          steps: [
            "Ask a grown-up to straighten the paperclip into a short, straight wire.",
            "Stroke the wire with one end of the magnet about 30 times, always in the same direction and lifting the magnet away between strokes.",
            "Lay the wire on the leaf and float it in the middle of the bowl, away from metal objects.",
            "Watch the leaf slowly turn until the wire settles in a north-south line. Check it against a phone compass app if you have one.",
          ],
        },
      },
      adult: {
        title: "What makes a material magnetic",
        dek: "Fridge magnets grip steel but slide off aluminium and many stainless steels, and the reason lies in how electrons line up.",
        body: "Magnetism starts with the electron. Each electron carries a tiny magnetic moment, mostly from its spin, a built-in quantum property, with a smaller contribution from its motion around the nucleus. In most atoms electrons pair up with opposite spins and the moments cancel. Atoms of iron, nickel, and cobalt keep several unpaired electrons, and in those metals a quantum effect makes it energetically favourable for neighbouring atoms to point their moments the same way. The result is ferromagnetism, the strong kind that makes things stick.\n\nA lump of iron is not automatically a magnet, because the aligned regions, called domains, point in different directions and largely cancel. A magnet's field favours domains pointing along it. The walls between domains shift, the favoured domains grow, and the iron becomes magnetised and is pulled toward the source. Soft magnetic materials, such as the steel in a paperclip, lose most of that order when the field goes away. Hard materials, such as the ferrite in fridge magnets or neodymium magnets, keep it, which is what makes them permanent magnets.\n\nThis explains a common kitchen surprise. Aluminium is not ferromagnetic, so a magnet slides off a soda can. Stainless steel is more complicated. Many common grades, the austenitic types often used for sinks and cookware, contain enough nickel to lock the iron atoms in a crystal arrangement that resists ferromagnetism, so they are largely non-magnetic. Other grades, called ferritic and martensitic, are magnetic. Bending or cold-working austenitic steel can make it slightly magnetic, so a weak pull is not proof of a poor-quality steel.\n\nTemperature sets a limit. Above the Curie temperature, about 770 °C for iron, thermal jiggling overwhelms the alignment and the metal loses its strong magnetism. Electricity creates magnetism directly. Every current produces a magnetic field, and a coil of wire around an iron core makes an electromagnet strong enough to lift scrap cars and to drive motors, speakers, and MRI machines. Earth itself has a magnetic field, generated by moving molten iron in its outer core, and that field is what turns a compass needle.",
        keyTakeaways: [
          "Electron spin makes atoms tiny magnets, and in iron, nickel, and cobalt they align in domains.",
          "Aluminium is not ferromagnetic, and many stainless steels are largely non-magnetic because of their crystal structure.",
          "Heat above the Curie temperature erases strong magnetism, and electric current creates it.",
        ],
        didYouKnow:
          "A magnet dropped through a thick copper or aluminium tube falls slowly, because its motion stirs up electric currents in the metal that push back against it.",
        quiz: {
          question: "Why does a fridge magnet often fail to stick to a stainless steel sink?",
          choices: [
            "The sink is coated with a non-stick layer",
            "Stainless steel contains no iron",
            "Many stainless steels have a crystal structure that resists ferromagnetism",
          ],
          correctIndex: 2,
          explanation:
            "Common austenitic stainless steels are mostly iron, but nickel locks the atoms in an arrangement that keeps them largely non-magnetic.",
        },
        previewQuestion: "Why do magnets ignore aluminium but grab steel?",
      },
      deep_dive: {
        title: "Exchange, domains, and the quantum roots of ferromagnetism",
        dek: "Classical physics cannot explain a permanent magnet. Ferromagnetism comes from quantum rules that turn electron repulsion into alignment.",
        body: "A striking result from the early twentieth century, the Bohr-van Leeuwen theorem, shows that classical physics in thermal equilibrium predicts no magnetism at all. Magnetism is quantum through and through. Each electron carries an intrinsic magnetic moment linked to its spin, about one Bohr magneton, plus orbital contributions. In a free atom, Hund's rules favour parallel spins in partly filled shells, so iron atoms carry large moments. In most solids, however, chemical bonding pairs electrons and quenches much of the orbital part. What makes iron, cobalt, and nickel special is that their partly filled 3d bands keep net moments and, crucially, couple them.\n\nThat coupling is the exchange interaction. It is not a magnetic force at all. The direct magnetic pull between neighbouring atomic moments is far too weak to survive room temperature. Exchange arises because electrons are identical fermions. The Pauli principle forbids two electrons with the same spin from occupying the same place, so parallel spins tend to stay apart and pay less electrostatic repulsion. When that saving outweighs the kinetic energy cost of filling higher states, a band becomes spontaneously spin-polarised. This idea, formalised in the Stoner criterion for metals, explains why only a few elements are ferromagnetic at room temperature, though real 3d electrons sit between fully localised and fully itinerant pictures, and modelling them accurately remains difficult.\n\nAt the Curie temperature, about 770 °C or 1043 K for iron, thermal fluctuations destroy long-range order, and above it the metal is merely paramagnetic. Below it, a bulk sample still splits into domains. Long-range dipolar fields cost energy, and breaking the sample into oppositely magnetised regions lowers that cost, at the price of domain walls where spins rotate gradually. An applied field moves those walls, which is why a paperclip magnetises easily. Defects pin walls in place, and hard magnets such as neodymium-iron-boron combine strong crystal anisotropy with microstructures that resist wall motion and reversal, so magnetisation persists.\n\nThe same physics explains non-magnetic steel. In austenitic stainless steels, nickel stabilises the face-centred cubic phase of iron, in which ferromagnetism is suppressed at room temperature. Plastic deformation can transform some of it into a magnetic phase, which is why worked austenitic steel can show a weak pull.\n\nSeveral puzzles remain. A femtosecond laser pulse can demagnetise nickel in less than a picosecond, faster than early models predicted, and where the spin angular momentum goes so quickly is still debated. Nobody has observed a magnetic monopole, a lone north or south pole, despite searches. And Earth's own field, sustained by a dynamo in the liquid outer core, reverses at irregular intervals that no one can yet predict.",
        keyTakeaways: [
          "Classical physics predicts no equilibrium magnetism, so ferromagnetism is a quantum effect.",
          "Exchange, rooted in the Pauli principle and electron repulsion, aligns neighbouring moments in iron, cobalt, and nickel.",
          "Domains lower field energy, and wall motion, pinning, and anisotropy decide whether a magnet is soft or permanent.",
        ],
        didYouKnow:
          "Water is very weakly repelled by magnets. In a field of about 16 tesla, researchers in 1997 levitated a living frog in mid-air.",
        quiz: {
          question: "What mainly aligns neighbouring atomic moments in iron?",
          choices: [
            "The direct magnetic pull between neighbouring atoms",
            "The exchange interaction, a quantum effect tied to the Pauli principle",
            "Earth's magnetic field",
          ],
          correctIndex: 1,
          explanation:
            "Direct magnetic forces between atoms are far too weak. Exchange, arising from electron repulsion and the Pauli principle, does the aligning.",
        },
        previewQuestion: "If magnetic forces between atoms are so weak, what really lines them up?",
        openQuestions: [
          "Where does the spin angular momentum go when a laser pulse demagnetises a metal in less than a picosecond?",
          "Do magnetic monopoles exist anywhere in nature, and if so, why have searches never found one?",
          "What sets the timing of Earth's magnetic field reversals, and could they ever be forecast?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao nam châm chỉ hút một số đồ vật?",
        dek: "Nam châm hút sắt vì bên trong sắt có vô số nam châm tí hon có thể cùng quay về một hướng.",
        body: "Con đưa nam châm lại gần cửa tủ lạnh, cạch một tiếng, dính luôn! Nhưng đưa nó lại gần cái cốc nhựa, cái thìa gỗ hay vỏ lon nước ngọt thì chẳng có gì xảy ra. Sao nam châm lại kén chọn thế nhỉ?\n\nMọi vật đều được làm từ những hạt bé xíu gọi là nguyên tử. Bên trong một số nguyên tử có những hạt còn bé hơn nữa, quay tít và hoạt động như những nam châm tí hon. Ở phần lớn đồ vật, các nam châm tí hon này chỉ lung tung mỗi chiếc một hướng, nên chúng triệt tiêu lẫn nhau. Còn trong sắt, chúng có thể xếp hàng và cùng chỉ về một hướng, giống cả đội cùng quay mặt về phía trước. Khi con đưa nam châm lại gần, nó khiến những nam châm tí hon trong sắt quay về phía mình. Thế là sắt và nam châm hút lấy nhau.\n\nNam châm nào cũng có hai đầu, gọi là cực Bắc và cực Nam. Cực Bắc và cực Nam hút nhau. Hai cực Bắc thì lại đẩy nhau ra! Cả Trái Đất của mình cũng giống một nam châm khổng lồ. Vì thế kim la bàn luôn chỉ về hướng Bắc.",
        keyTakeaways: [
          "Nam châm hút sắt, niken và coban, nhưng không hút phần lớn các vật khác.",
          "Trong sắt có vô số nam châm tí hon có thể xếp hàng khi nam châm lại gần.",
          "Hai cực khác tên hút nhau, hai cực cùng tên đẩy nhau.",
        ],
        didYouKnow:
          "Phần lớn đồng xu, thìa và vỏ lon không làm bằng sắt, nên nam châm không hút được. Con thử xem nhé!",
        quiz: {
          question: "Nam châm sẽ hút được vật nào dưới đây?",
          choices: ["Một cái thìa gỗ", "Một cái cốc nhựa", "Một cây đinh sắt"],
          correctIndex: 2,
          explanation:
            "Trong sắt có những nam châm tí hon xếp hàng theo nam châm, nên cây đinh bị hút. Gỗ và nhựa thì không.",
        },
        previewQuestion: "Đoán xem: nam châm có dính vào vỏ lon nước ngọt không?",
        tryAtHome: {
          title: "Đi săn kho báu bằng nam châm",
          materials: [
            "Một nam châm tủ lạnh hoặc nam châm đồ chơi",
            "Hai cái bát hoặc hộp",
            "Vài đồ vật nhỏ trong nhà",
          ],
          steps: [
            "Dán chữ \"hút\" lên một cái bát và chữ \"không hút\" lên cái còn lại.",
            "Cùng người lớn đi quanh nhà, chạm nhẹ nam châm vào thìa, chìa khóa, kẹp giấy, đồng xu, đồ chơi và tay nắm cửa. Nhớ để nam châm tránh xa điện thoại, màn hình và thẻ ngân hàng nhé.",
            "Bỏ từng đồ vật nhỏ vào đúng bát. Con có bất ngờ không? Nhiều thứ kim loại sáng bóng hóa ra chẳng dính chút nào!",
          ],
        },
      },
      explorer: {
        title: "Những nam châm tí hon xếp hàng trong sắt",
        dek: "Mỗi electron là một nam châm tí hon, nhưng chỉ ở vài kim loại chúng mới hợp sức thành những miền từ đủ mạnh để hút.",
        body: "Electron, những hạt bé xíu chuyển động trong nguyên tử, mỗi hạt đều giống một nam châm thu nhỏ. Các nhà khoa học nói điều này đến từ một tính chất gọi là spin. Ở phần lớn nguyên tử, electron đi theo từng cặp chỉ ngược chiều nhau, nên từ tính của chúng triệt tiêu. Sắt, niken và coban thì khác. Nguyên tử của chúng có những electron lẻ cặp, và các nguyên tử cạnh nhau ép nhau cùng chỉ về một hướng.\n\nCả một vùng nguyên tử cùng xếp hàng với nhau. Mỗi vùng như thế gọi là một miền từ, nhỏ đến mức phải dùng kính hiển vi mới thấy. Trong một cây đinh sắt bình thường, các miền từ chỉ lung tung đủ hướng, nên cây đinh không phải nam châm. Khi đưa nam châm lại gần, những miền từ quay đúng hướng lớn dần lên, còn các miền khác co lại hoặc xoay theo. Lúc này cây đinh cũng thành nam châm, có cực Bắc và cực Nam riêng, và bị hút về phía nam châm của mình. Chiếc kẹp giấy bằng thép cũng vậy, nên mình treo được cả một chuỗi kẹp giấy dưới một cục nam châm. Bỏ nam châm ra thì phần lớn trật tự ấy cũng mất dần.\n\nNam châm có hai cực. Hai cực khác tên hút nhau, hai cực cùng tên đẩy nhau. Rắc mạt sắt lên tờ giấy đặt trên nam châm, mạt sắt sẽ xếp thành những đường cong nối từ cực này sang cực kia, gọi là đường sức từ.\n\nNhiệt độ cao phá hỏng sự đồng lòng ấy. Trên khoảng 770 °C, các nguyên tử sắt rung lắc quá mạnh nên không giữ được hàng lối, và sắt mất từ tính. Dòng điện cũng tạo ra được từ tính. Một cuộn dây có dòng điện chạy qua trở thành nam châm điện, và nhờ thế những chiếc cần cẩu ở bãi phế liệu nhấc bổng được cả chiếc ô tô.",
        keyTakeaways: [
          "Electron giống những nam châm tí hon, và trong sắt, niken, coban các nguyên tử cạnh nhau cùng xếp hàng.",
          "Nam châm làm các miền từ trong cây đinh hay kẹp giấy xếp hàng, biến chúng thành nam châm tạm thời.",
          "Nhiệt độ trên khoảng 770 °C xóa từ tính của sắt, còn dòng điện thì tạo ra từ tính.",
        ],
        didYouKnow:
          "Nhiều miếng nam châm tủ lạnh dạng dẻo có những dải cực Bắc và cực Nam nằm xen kẽ nhau. Nhờ vậy một mặt bám rất chắc, còn mặt kia gần như không hút.",
        quiz: {
          question: "Vì sao chiếc kẹp giấy bị nhiễm từ khi chạm vào nam châm?",
          choices: [
            "Các miền từ bên trong nó xếp hàng theo nam châm",
            "Nam châm phun electron sang kẹp giấy",
            "Kẹp giấy hơi chảy ra và đổi hình dạng",
          ],
          correctIndex: 0,
          explanation:
            "Nam châm làm các miền từ trong thép xếp hàng, nên chiếc kẹp giấy trở thành nam châm tạm thời.",
        },
        previewQuestion: "Liệu mình có biến được một chiếc kẹp giấy bình thường thành nam châm không?",
        tryAtHome: {
          title: "Tự làm la bàn nổi",
          materials: [
            "Một chiếc kẹp giấy bằng thép, nhờ người lớn duỗi thẳng",
            "Một cục nam châm mạnh",
            "Một chiếc lá nhỏ hoặc nắp chai",
            "Một bát nước",
          ],
          steps: [
            "Nhờ người lớn duỗi thẳng chiếc kẹp giấy thành một đoạn dây ngắn.",
            "Dùng một đầu nam châm vuốt dọc đoạn dây khoảng 30 lần, luôn theo cùng một chiều và nhấc nam châm lên giữa các lần vuốt.",
            "Đặt đoạn dây lên chiếc lá rồi thả nổi ở giữa bát nước, tránh xa đồ vật bằng kim loại.",
            "Quan sát chiếc lá từ từ xoay cho đến khi đoạn dây nằm yên theo hướng Bắc Nam. Nếu có, hãy so với ứng dụng la bàn trên điện thoại.",
          ],
        },
      },
      adult: {
        title: "Điều gì khiến một vật liệu có từ tính?",
        dek: "Nam châm tủ lạnh bám chặt vào thép nhưng trượt khỏi nhôm và nhiều loại inox, và lời giải nằm ở cách các electron xếp hàng.",
        body: "Từ tính bắt đầu từ electron. Mỗi electron mang một mômen từ rất nhỏ, chủ yếu đến từ spin, một tính chất lượng tử vốn có, cộng thêm một phần nhỏ từ chuyển động quanh hạt nhân. Ở phần lớn nguyên tử, electron ghép cặp với spin ngược chiều nên mômen triệt tiêu. Nguyên tử sắt, niken và coban giữ lại vài electron lẻ cặp, và trong các kim loại này, một hiệu ứng lượng tử khiến các nguyên tử cạnh nhau có lợi về năng lượng khi cùng hướng mômen từ về một phía. Kết quả là sắt từ, loại từ tính mạnh khiến đồ vật bị hút dính.\n\nMột khối sắt không tự nhiên là nam châm, vì các vùng đã xếp hàng, gọi là miền từ, chỉ theo nhiều hướng khác nhau và phần lớn triệt tiêu nhau. Từ trường của nam châm ưu ái những miền từ chỉ dọc theo nó. Vách ngăn giữa các miền dịch chuyển, miền được ưu ái lớn lên, khối sắt bị từ hóa và bị kéo về phía nam châm. Vật liệu từ mềm như thép làm kẹp giấy mất gần hết trật tự ấy khi bỏ từ trường đi. Vật liệu từ cứng như ferit trong nam châm tủ lạnh hay nam châm neodymi thì giữ lại, nên mới thành nam châm vĩnh cửu.\n\nĐiều này giải thích một chuyện hay làm người ta ngạc nhiên trong bếp. Nhôm không phải vật liệu sắt từ, nên nam châm trượt khỏi lon nước ngọt. Inox thì phức tạp hơn. Nhiều mác thép phổ biến, loại austenit hay dùng làm bồn rửa và xoong nồi, chứa đủ niken để giữ các nguyên tử sắt trong một kiểu sắp xếp tinh thể không thuận cho sắt từ, nên gần như không hút nam châm. Các mác khác, gọi là ferit và mactenxit, thì có từ tính. Uốn hay gia công nguội inox austenit có thể khiến nó hơi hút nam châm, nên hút nhẹ chưa chắc đã là inox kém chất lượng.\n\nNhiệt độ đặt ra giới hạn. Trên nhiệt độ Curie, khoảng 770 °C với sắt, chuyển động nhiệt lấn át sự xếp hàng và kim loại mất từ tính mạnh. Dòng điện thì tạo ra từ tính trực tiếp. Mọi dòng điện đều sinh ra từ trường, và một cuộn dây quấn quanh lõi sắt thành nam châm điện đủ mạnh để nhấc ô tô phế liệu, chạy động cơ, loa và máy chụp cộng hưởng từ. Bản thân Trái Đất cũng có từ trường, sinh ra từ dòng sắt nóng chảy chuyển động trong lõi ngoài, và chính từ trường ấy làm kim la bàn xoay.",
        keyTakeaways: [
          "Spin của electron biến nguyên tử thành nam châm tí hon, và trong sắt, niken, coban chúng xếp hàng thành miền từ.",
          "Nhôm không phải vật liệu sắt từ, còn nhiều loại inox gần như không hút nam châm vì cấu trúc tinh thể của chúng.",
          "Nhiệt độ vượt điểm Curie xóa từ tính mạnh, còn dòng điện thì tạo ra từ tính.",
        ],
        didYouKnow:
          "Thả một cục nam châm vào ống đồng hay ống nhôm dày, nó sẽ rơi chậm rì, vì chuyển động của nó tạo ra dòng điện trong kim loại và dòng điện ấy đẩy ngược lại.",
        quiz: {
          question: "Vì sao nam châm tủ lạnh thường không dính vào bồn rửa inox?",
          choices: [
            "Bồn rửa được phủ một lớp chống dính",
            "Inox hoàn toàn không chứa sắt",
            "Nhiều loại inox có cấu trúc tinh thể không thuận cho sắt từ",
          ],
          correctIndex: 2,
          explanation:
            "Inox austenit phổ biến chủ yếu vẫn là sắt, nhưng niken giữ các nguyên tử trong một kiểu sắp xếp khiến chúng gần như không có từ tính.",
        },
        previewQuestion: "Vì sao nam châm làm ngơ nhôm nhưng lại bám chặt lấy thép?",
      },
      deep_dive: {
        title: "Tương tác trao đổi, miền từ và gốc rễ lượng tử của sắt từ",
        dek: "Vật lý cổ điển không giải thích nổi một cục nam châm vĩnh cửu. Sắt từ sinh ra từ những quy luật lượng tử biến lực đẩy giữa các electron thành sự xếp hàng.",
        body: "Một kết quả đáng kinh ngạc từ đầu thế kỷ hai mươi, định lý Bohr-van Leeuwen, cho thấy vật lý cổ điển ở trạng thái cân bằng nhiệt hoàn toàn không dự đoán được từ tính. Từ tính là hiện tượng lượng tử từ gốc rễ. Mỗi electron mang một mômen từ nội tại gắn với spin, cỡ một magneton Bohr, cộng thêm phần đóng góp từ quỹ đạo. Ở nguyên tử tự do, quy tắc Hund ưu tiên các spin song song trong lớp vỏ chưa đầy, nên nguyên tử sắt mang mômen lớn. Thế nhưng trong phần lớn chất rắn, liên kết hóa học ghép cặp electron và dập tắt phần lớn đóng góp quỹ đạo. Điều làm sắt, coban và niken đặc biệt là các vùng năng lượng 3d chưa đầy của chúng vẫn giữ được mômen thực và, quan trọng hơn, liên kết các mômen ấy với nhau.\n\nSự liên kết đó là tương tác trao đổi. Nó hoàn toàn không phải lực từ. Lực hút từ trực tiếp giữa mômen của các nguyên tử cạnh nhau quá yếu, không thể tồn tại ở nhiệt độ phòng. Tương tác trao đổi xuất hiện vì electron là những fermion giống hệt nhau. Nguyên lý Pauli cấm hai electron cùng spin ở cùng một chỗ, nên các spin song song có xu hướng tránh xa nhau và chịu ít lực đẩy tĩnh điện hơn. Khi khoản tiết kiệm này lớn hơn cái giá động năng phải trả để lấp đầy các trạng thái cao hơn, một vùng năng lượng tự phát phân cực spin. Ý tưởng này, được hình thức hóa thành tiêu chuẩn Stoner cho kim loại, giải thích vì sao chỉ vài nguyên tố có tính sắt từ ở nhiệt độ phòng, dù electron 3d thật nằm lưng chừng giữa hai bức tranh định xứ hoàn toàn và linh động hoàn toàn, và mô hình hóa chúng chính xác vẫn còn khó.\n\nỞ nhiệt độ Curie, khoảng 770 °C hay 1043 K với sắt, thăng giáng nhiệt phá vỡ trật tự tầm xa, và trên mức đó kim loại chỉ còn là chất thuận từ. Dưới mức đó, một mẫu khối vẫn tự chia thành các miền từ. Từ trường lưỡng cực tầm xa tốn năng lượng, và chia mẫu thành những vùng từ hóa ngược chiều làm giảm chi phí ấy, đổi lại phải có vách miền, nơi spin xoay dần từ hướng này sang hướng kia. Từ trường bên ngoài làm vách miền dịch chuyển, nên kẹp giấy dễ bị từ hóa. Các khuyết tật ghim giữ vách miền, và nam châm cứng như neodymi-sắt-bo kết hợp dị hướng tinh thể mạnh với vi cấu trúc cản trở vách miền dịch chuyển và đảo chiều, nên từ hóa được giữ lại.\n\nCũng chính vật lý này giải thích inox không hút nam châm. Trong thép không gỉ austenit, niken làm ổn định pha lập phương tâm mặt của sắt, pha mà ở nhiệt độ phòng tính sắt từ bị triệt tiêu. Biến dạng dẻo có thể chuyển một phần thành pha có từ tính, vì thế inox austenit sau gia công có thể hút nam châm nhẹ.\n\nVẫn còn những câu đố. Một xung laser femto giây có thể khử từ niken trong chưa đầy một picô giây, nhanh hơn các mô hình ban đầu dự đoán, và mômen động lượng spin biến đi đâu nhanh như vậy vẫn còn tranh cãi. Chưa ai quan sát được đơn cực từ, tức một cực Bắc hay cực Nam đứng riêng lẻ, dù đã tìm kiếm nhiều. Còn từ trường của chính Trái Đất, được duy trì bởi cơ chế dynamo trong lõi ngoài lỏng, đảo chiều theo những khoảng thời gian thất thường mà đến nay chưa ai dự đoán được.",
        keyTakeaways: [
          "Vật lý cổ điển không dự đoán được từ tính ở trạng thái cân bằng, nên sắt từ là một hiệu ứng lượng tử.",
          "Tương tác trao đổi, bắt nguồn từ nguyên lý Pauli và lực đẩy giữa electron, làm các mômen cạnh nhau xếp hàng trong sắt, coban và niken.",
          "Miền từ giúp giảm năng lượng từ trường, còn chuyển động vách miền, sự ghim giữ và tính dị hướng quyết định nam châm là mềm hay vĩnh cửu.",
        ],
        didYouKnow:
          "Nước bị nam châm đẩy rất yếu. Năm 1997, trong một từ trường khoảng 16 tesla, các nhà nghiên cứu đã làm một chú ếch còn sống lơ lửng giữa không trung.",
        quiz: {
          question: "Điều gì chủ yếu làm các mômen nguyên tử cạnh nhau trong sắt xếp hàng?",
          choices: [
            "Lực hút từ trực tiếp giữa các nguyên tử cạnh nhau",
            "Tương tác trao đổi, một hiệu ứng lượng tử gắn với nguyên lý Pauli",
            "Từ trường của Trái Đất",
          ],
          correctIndex: 1,
          explanation:
            "Lực từ trực tiếp giữa các nguyên tử quá yếu. Tương tác trao đổi, sinh ra từ lực đẩy giữa electron và nguyên lý Pauli, mới là thứ làm chúng xếp hàng.",
        },
        previewQuestion: "Nếu lực từ giữa các nguyên tử yếu đến vậy, thì thứ gì thật sự khiến chúng xếp hàng?",
        openQuestions: [
          "Mômen động lượng spin đi đâu khi một xung laser khử từ kim loại trong chưa đầy một picô giây?",
          "Đơn cực từ có tồn tại ở đâu đó trong tự nhiên không, và nếu có thì vì sao chưa cuộc tìm kiếm nào thấy?",
          "Điều gì quyết định thời điểm từ trường Trái Đất đảo chiều, và liệu có ngày ta dự báo được không?",
        ],
      },
    },
  },
});
