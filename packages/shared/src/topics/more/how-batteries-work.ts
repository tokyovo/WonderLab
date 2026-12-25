import { defineTopic, svg } from "../../define.ts";

export const howBatteriesWork = defineTopic({
  slug: "how-batteries-work",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<rect y="172" width="320" height="28" fill="#B98B5E"/><rect y="172" width="320" height="4" fill="#D9B184"/>
     <g opacity="0.3"><circle cx="160" cy="34" r="54" fill="#FFE28A"/><circle cx="160" cy="34" r="38" fill="#FFD95A"/></g>
     <path d="M92 74 V46 Q92 40 98 40 H146 M174 40 H222 Q228 40 228 46 V74" fill="none" stroke="#39424E" stroke-width="4"/>
     <path d="M146 40 h28 v10 q0 4 -4 4 h-20 q-4 0 -4 -4 Z" fill="#6C757D"/>
     <path d="M149 40 Q136 28 143 14 Q160 -2 177 14 Q184 28 171 40 Z" fill="#FFF3B0" stroke="#E0A800" stroke-width="2"/>
     <path d="M154 40 L151 24 L157 29 L160 22 L163 29 L169 24 L166 40" fill="none" stroke="#E07A1F" stroke-width="2" stroke-linejoin="round"/>
     <path d="M126 18 l-10 -5 M124 32 h-11 M194 18 l10 -5 M196 32 h11" stroke="#F2B705" stroke-width="3" stroke-linecap="round"/>
     <path d="M58 78 V160 Q58 172 70 172 H250 Q262 172 262 160 V78" fill="#FFFFFF" opacity="0.6"/>
     <path d="M61 98 Q80 93 100 98 T140 98 T180 98 T220 98 T259 98 V160 Q259 169 250 169 H70 Q61 169 61 160 Z" fill="#A8DADC"/>
     <path d="M58 74 V160 Q58 172 70 172 H250 Q262 172 262 160 V74" fill="none" stroke="#5C7C8A" stroke-width="4" stroke-linecap="round"/>
     <rect x="78" y="70" width="28" height="84" rx="3" fill="#9AA5B1"/><rect x="78" y="70" width="8" height="84" rx="3" fill="#C3CCD5"/>
     <path d="M106 118 q-6 4 0 8 q-5 5 0 9 M106 142 q-5 3 0 7" fill="#A8DADC" stroke="#7C8894" stroke-width="1"/>
     <rect x="214" y="70" width="28" height="84" rx="3" fill="#C8703A"/><rect x="214" y="70" width="8" height="84" rx="3" fill="#E39A66"/>
     <path d="M86 82 h12" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/><path d="M222 82 h12 M228 76 v12" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>
     <g fill="#FFD23F" stroke="#B07D00" stroke-width="1.2"><circle cx="92" cy="58" r="5"/><circle cx="108" cy="40" r="5"/><circle cx="130" cy="40" r="5"/><circle cx="194" cy="40" r="5"/><circle cx="216" cy="40" r="5"/><circle cx="228" cy="60" r="5"/></g>
     <path d="M90 58 h4 M106 40 h4 M128 40 h4 M192 40 h4 M214 40 h4 M226 60 h4" stroke="#6B4A00" stroke-width="1.4"/>
     <g fill="#4D7EA8"><circle cx="124" cy="120" r="7"/><circle cx="150" cy="142" r="7"/><circle cx="172" cy="114" r="7"/></g>
     <path d="M121 120 h6 M124 117 v6 M147 142 h6 M150 139 v6 M169 114 h6 M172 111 v6" stroke="#FFF" stroke-width="1.8"/>
     <path d="M135 120 h12 l-4 -3 M147 120 l-4 3 M161 142 h12 l-4 -3 M173 142 l-4 3 M183 114 h12 l-4 -3 M195 114 l-4 3" stroke="#2F5D80" stroke-width="2" fill="none" stroke-linecap="round"/>
     <g fill="#FFFFFF" stroke="#5C9EAD" stroke-width="1.4"><circle cx="207" cy="140" r="3.6"/><circle cx="203" cy="126" r="2.8"/><circle cx="208" cy="110" r="4"/><circle cx="249" cy="132" r="3"/><circle cx="250" cy="114" r="3.8"/></g>`,
    "#FDF6E3",
  ),
  relatedSlugs: ["how-magnets-work", "how-lightning-forms", "why-fireflies-glow"],
  vocabulary: [
    {
      id: "electron",
      term: { en: "electron", vi: "electron" },
      explanation: {
        en: "A tiny part of an atom with a negative charge. Electrons moving through a wire make an electric current.",
        vi: "Hạt rất nhỏ trong nguyên tử, mang điện âm. Electron chạy trong dây dẫn tạo thành dòng điện.",
      },
    },
    {
      id: "ion",
      term: { en: "ion", vi: "ion" },
      explanation: {
        en: "An atom or group of atoms that has lost or gained electrons, so it carries a charge.",
        vi: "Nguyên tử hoặc nhóm nguyên tử đã mất hoặc nhận thêm electron nên mang điện.",
      },
    },
    {
      id: "electrode",
      term: { en: "electrode", vi: "điện cực" },
      explanation: {
        en: "One of the two sides of a battery. In use, the anode gives electrons away and the cathode takes them in.",
        vi: "Một trong hai cực của pin. Khi pin hoạt động, cực âm cho electron đi, cực dương nhận electron.",
      },
    },
    {
      id: "electrolyte",
      term: { en: "electrolyte", vi: "chất điện li" },
      explanation: {
        en: "The material between the electrodes. It lets ions through but keeps electrons out.",
        vi: "Chất nằm giữa hai điện cực. Nó cho ion đi qua nhưng không cho electron đi qua.",
      },
    },
    {
      id: "circuit",
      term: { en: "circuit", vi: "mạch điện" },
      explanation: {
        en: "A complete loop for electric current. If there is a gap, the current stops.",
        vi: "Đường đi khép kín của dòng điện. Nếu bị hở, dòng điện ngừng lại.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A battery is full of electricity, like a bottle full of water.",
      reality:
        "A battery stores chemicals, not a pool of electricity. When the circuit is closed, a chemical reaction pushes electrons around it. When the chemicals are used up, the battery is flat.",
    },
    vi: {
      myth: "Pin chứa đầy điện, giống như chai chứa đầy nước.",
      reality:
        "Pin chứa các chất hóa học chứ không chứa sẵn điện. Khi mạch kín, phản ứng hóa học đẩy electron chạy quanh mạch. Khi các chất đã phản ứng gần hết, pin cạn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: you stick a zinc nail and a copper wire into a lemon. What do you get?",
      choices: ["Nothing at all", "A weak battery", "A magnet"],
      correctIndex: 1,
      explanation: "Two different metals with sour juice between them make a weak battery of about 0.9 volts.",
    },
    vi: {
      question: "Đoán trước nhé: cắm một chiếc đinh mạ kẽm và một đoạn dây đồng vào quả chanh. Ta được gì?",
      choices: ["Chẳng có gì xảy ra", "Một chiếc pin yếu", "Một thỏi nam châm"],
      correctIndex: 1,
      explanation: "Hai kim loại khác nhau với nước chanh chua ở giữa tạo thành chiếc pin yếu, khoảng 0,9 vôn.",
    },
  },
  coReadPrompts: {
    en: [
      "Which things in our home would stop working without batteries?",
      "Why do you think a torch has a switch?",
      "Where should we take our old batteries?",
    ],
    vi: [
      "Trong nhà mình, thứ gì sẽ ngừng chạy nếu không có pin?",
      "Theo con, vì sao đèn pin cần có công tắc?",
      "Nhà mình nên mang pin cũ đi đâu?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What's inside a battery?",
        dek: "One side gives tiny bits away, the other side wants them, and a wire joins the two.",
        body: "Look at a battery. One end has a plus sign (+). The other end has a minus sign (−).\n\nThe minus side has lots of tiny bits called electrons that it wants to give away. The plus side wants them. But something in the middle won't let them through!\n\nSo they wait. When you switch on a torch, you open a road through the wire. Off they run, and the lamp lights up on the way.\n\nSlowly the stuff inside gets used up. Then the battery is flat.",
        keyTakeaways: [
          "A battery has a plus end and a minus end.",
          "Electrons run through the wire from minus to plus.",
          "A battery goes flat when the stuff inside is used up.",
        ],
        didYouKnow: "You can make a weak battery from a lemon, some zinc and some copper.",
        quiz: {
          question: "When do the electrons start to run?",
          choices: ["When the battery gets wet", "At night", "When the road is complete"],
          correctIndex: 2,
          explanation: "They need a complete loop. A switch opens and closes it.",
        },
        previewQuestion: "Why does a torch light up only when you press the switch?",
        tryAtHome: {
          title: "Be a battery!",
          materials: ["Three or more people", "Ten small paper balls", "One chair for the lamp"],
          steps: [
            "Sit in a circle. One person is the minus side and holds all the paper balls. The person next to them is the plus side.",
            "Pass the balls the long way round, one by one. The person on the lamp chair says 'Ding!' for each ball.",
            "Now one person folds their arms. The loop is broken, so everything stops!",
            "Start again. When the minus side has no balls left, the battery is flat.",
          ],
        },
      },
      explorer: {
        title: "Two metals, one loop",
        dek: "A battery is a chemical reaction split in two, with your gadget in between.",
        body: "Every battery has three main parts. The anode, marked minus, is made of a material that gives up electrons easily. In a common AA battery it is zinc. The cathode, marked plus, takes electrons in. Between them sits the electrolyte, a paste or liquid full of charged particles called ions.\n\nThe electrolyte plays a clever trick. It lets ions through but blocks electrons. If electrons want to reach the cathode, they must go the long way: out through the wire, through your lamp or toy, and in at the other end. At the same time ions move inside, so charge doesn't pile up. Break the loop anywhere and both journeys stop.\n\nWhen the zinc and its partner have mostly reacted, the battery is flat. Rechargeable batteries use reactions that can run backwards. Plugging in your phone pushes the ions back to where they began.",
        keyTakeaways: [
          "The anode gives electrons and the cathode takes them.",
          "The electrolyte passes ions but blocks electrons.",
          "Charging a phone runs the battery backwards.",
        ],
        didYouKnow: "Alessandro Volta's first battery, from 1800, was a pile of metal discs with cloth or card soaked in salt water between them.",
        quiz: {
          question: "Why do electrons go through your lamp and not straight across the battery?",
          choices: ["The electrolyte blocks them", "They like to run toward light", "The wire is a strong magnet"],
          correctIndex: 0,
          explanation: "The electrolyte carries ions but not electrons, so electrons must take the outside road.",
        },
        previewQuestion: "What moves inside a battery while electrons run outside it?",
        tryAtHome: {
          title: "Lemon battery",
          materials: ["A grown-up", "One juicy lemon", "One zinc-coated nail", "A piece of thick copper wire", "A multimeter"],
          steps: [
            "Roll the lemon on the table to loosen the juice.",
            "Ask a grown-up to push in the nail and the copper wire, close together but not touching.",
            "Touch the multimeter's probes to the two metals. You should read a little under 1 volt.",
            "Swap the copper for a second zinc nail. What happens to the number? Throw the lemon away afterwards. Don't eat it, because metal has dissolved into it.",
          ],
        },
      },
      adult: {
        title: "Batteries: a reaction with a detour",
        dek: "Keep two reactive materials apart, force the electrons to take the long way, and a chemical change becomes useful current.",
        body: "Put two suitable materials in contact and they may simply react and give off heat. A battery makes the same kind of reaction do useful work by splitting it in two. At the anode, a material such as zinc gives up electrons, which chemists call oxidation. At the cathode, another material accepts them, which is reduction. The electrolyte between them carries ions but not electrons, so the electrons have to travel through your device.\n\nIn an alkaline AA cell, the anode is zinc, the cathode is manganese dioxide and the electrolyte is potassium hydroxide. The pairing sets the voltage at about 1.5 volts. A larger cell of the same kind lasts longer but gives the same voltage. For more voltage, you connect cells in a row, just as Alessandro Volta stacked his discs in 1800.\n\nLithium-ion cells work a little differently. Lithium ions slip into gaps in both electrodes and shuttle between them, so the materials change far less with each use. That is why they survive hundreds of charges.\n\nButton batteries need care at home. If one gets stuck in a child's food pipe, it can cause a severe burn within two hours. Check that battery covers are screwed shut, and store spares out of reach. If you suspect a child has swallowed one, go to an emergency department immediately.",
        keyTakeaways: [
          "A battery separates a reaction into two halves joined by a circuit.",
          "The choice of materials sets the voltage, and size affects how long it lasts.",
          "A swallowed button battery is an emergency.",
        ],
        didYouKnow: "The 2019 Nobel Prize in Chemistry went to John B. Goodenough, M. Stanley Whittingham and Akira Yoshino for their work on lithium-ion batteries.",
        quiz: {
          question: "What does a larger alkaline cell give you, compared with a small one?",
          choices: ["A much higher voltage", "The same voltage for longer", "Current with no circuit"],
          correctIndex: 1,
          explanation: "The materials set the voltage. More material means more charge to deliver.",
        },
        previewQuestion: "Why do AA and D batteries both say 1.5 V?",
      },
      deep_dive: {
        title: "Electrochemical cells: potentials, ions and intercalation",
        dek: "From Volta's brine-soaked pile to lithium-ion cells: where the voltage comes from and why batteries fade.",
        body: "A cell turns the energy of a spontaneous redox reaction into electrical work. Its ideal voltage equals the free energy released per unit of charge moved: E = −ΔG/nF. It depends on the electrode materials and on concentrations and temperature, but not on cell size.\n\nTake zinc and copper plates in salty or acidic water. Zinc oxidizes: Zn → Zn²⁺ + 2e⁻. Electrons travel through the circuit to the copper, where hydrogen ions from the electrolyte accept them: 2H⁺ + 2e⁻ → H₂. The copper itself hardly reacts. It serves as a conductor and a surface for the reaction, which is why bubbles can form there. Volta's pile gives about 0.76 volts per layer with brine, and the voltages of stacked layers add. Volta himself thought that the contact between metals was the source. Humphry Davy later showed that a chemical reaction drives the current.\n\nThe alkaline cell runs on Zn + 2MnO₂ + H₂O → ZnO + 2MnO(OH), with a nominal 1.5 volts. The hydroxide used at one electrode is made at the other, so the electrolyte is not consumed overall. Under load the voltage sags, because the cell has internal resistance and because reactions and ion transport take time.\n\nLithium-ion cells rely on intercalation. Ions enter spaces in a host, such as cobalt oxide at the cathode or carbon at the anode, without wrecking the structure. Whittingham's early cell used titanium disulphide and lithium metal, and delivered more than 2 volts. Goodenough's cobalt oxide raised this to about 4. Yoshino replaced lithium metal with a carbon material, which removed a serious fire risk: on repeated charging, lithium metal grew whiskers that could short the cell. Commercial sales began in 1991.\n\nEven so, cells age. Side reactions slowly use up lithium and thicken surface films, and heat speeds this up. Research now looks for electrodes and electrolytes that store more, last longer and use more common elements.",
        keyTakeaways: [
          "Cell voltage reflects free energy per charge, so it depends on chemistry and not on size.",
          "In a zinc–copper cell with brine, copper mainly provides a surface for making hydrogen.",
          "Intercalation lets lithium-ion electrodes survive hundreds of cycles.",
        ],
        didYouKnow: "On 20 March 1800, Volta wrote to the Royal Society in London to describe his pile. After learning of it, William Nicholson and Anthony Carlisle used one to split water.",
        quiz: {
          question: "In a zinc–copper cell with salty water, what happens at the copper plate?",
          choices: ["Copper dissolves fast into the water", "Zinc metal melts from the heat", "Hydrogen ions turn into gas"],
          correctIndex: 2,
          explanation: "The copper passes electrons to hydrogen ions in the water, and they pair up as hydrogen gas.",
        },
        previewQuestion: "Why did putting carbon in place of lithium metal make batteries safer?",
        openQuestions: [
          "Can solid electrolytes make lithium-metal batteries both safe and long-lived?",
          "How far can sodium, which is cheap and common, replace lithium?",
          "What is the best way to recover the materials in billions of used cells?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Bên trong cục pin có gì?",
        dek: "Một đầu muốn cho đi những hạt tí hon, đầu kia muốn nhận, và sợi dây nối hai đầu lại.",
        body: "Bạn nhìn cục pin nhé. Một đầu có dấu cộng (+), đầu kia có dấu trừ (−).\n\nPhía dấu trừ có rất nhiều hạt tí hon tên là electron, và nó muốn cho chúng đi. Phía dấu cộng thì muốn nhận. Nhưng ở giữa có một chất chặn lại, không cho chúng đi tắt!\n\nThế là chúng đành chờ. Khi bạn bật đèn pin, con đường qua sợi dây được nối liền. Các hạt chạy ùa đi, và bóng đèn trên đường sáng lên.\n\nDần dần, các chất bên trong bị dùng hết. Lúc đó pin cạn.",
        keyTakeaways: [
          "Pin có một đầu cộng và một đầu trừ.",
          "Electron chạy trong dây từ đầu trừ sang đầu cộng.",
          "Khi các chất bên trong dùng hết, pin cạn.",
        ],
        didYouKnow: "Một quả chanh, một miếng kẽm và một miếng đồng cũng làm được chiếc pin yếu.",
        quiz: {
          question: "Khi nào thì các electron bắt đầu chạy?",
          choices: ["Khi viên pin bị dính nước", "Khi trời tối và mọi người đi ngủ", "Khi đường đi đã nối liền"],
          correctIndex: 2,
          explanation: "Chúng cần một vòng khép kín. Công tắc giúp ta nối hoặc ngắt vòng đó.",
        },
        previewQuestion: "Vì sao phải bấm công tắc thì đèn pin mới sáng?",
        tryAtHome: {
          title: "Cả nhà làm cục pin!",
          materials: ["Từ ba người trở lên", "Mười viên giấy vo tròn", "Một chiếc ghế làm bóng đèn"],
          steps: [
            "Mọi người ngồi thành vòng tròn. Một người làm đầu trừ, giữ hết các viên giấy. Người ngồi cạnh làm đầu cộng.",
            "Chuyền từng viên giấy đi vòng theo đường dài. Mỗi khi có viên giấy đi qua, người ngồi ghế bóng đèn kêu “Tinh!”.",
            "Giờ một người khoanh tay lại. Vòng bị hở, thế là tất cả dừng!",
            "Chơi lại từ đầu. Khi đầu trừ không còn viên giấy nào, pin đã cạn.",
          ],
        },
      },
      explorer: {
        title: "Hai kim loại, một vòng kín",
        dek: "Pin là một phản ứng hóa học bị tách làm đôi, còn đồ chơi của bạn nằm ở giữa.",
        body: "Cục pin nào cũng có ba phần chính. Cực âm, có dấu trừ, làm từ chất dễ nhường electron. Ở pin tiểu thông thường, đó là kẽm. Cực dương, có dấu cộng, nhận electron vào. Giữa hai cực là chất điện li, một chất lỏng hoặc dạng hồ chứa nhiều hạt mang điện gọi là ion.\n\nChất điện li có một mẹo rất hay. Nó cho ion đi qua nhưng chặn electron lại. Muốn sang cực dương, electron phải đi đường vòng: ra khỏi pin, chạy theo dây dẫn, qua bóng đèn hay đồ chơi rồi vào đầu bên kia. Cùng lúc ấy, ion di chuyển bên trong để điện tích không bị dồn lại một chỗ. Chỉ cần vòng bị hở ở bất cứ đâu, cả hai đường đều dừng.\n\nKhi kẽm và chất ở cực dương đã phản ứng gần hết, pin cạn. Pin sạc dùng những phản ứng có thể chạy ngược lại. Khi bạn cắm sạc điện thoại, các ion bị đẩy về chỗ ban đầu.",
        keyTakeaways: [
          "Cực âm cho electron, cực dương nhận electron.",
          "Chất điện li cho ion đi qua nhưng chặn electron.",
          "Sạc điện thoại là cho pin chạy ngược lại.",
        ],
        didYouKnow: "Chiếc pin đầu tiên của Alessandro Volta, năm 1800, là một chồng đĩa kim loại xen với vải hoặc bìa thấm nước muối.",
        quiz: {
          question: "Vì sao electron đi qua bóng đèn mà không đi thẳng qua trong lòng pin?",
          choices: ["Vì chất điện li chặn chúng", "Vì chúng thích chạy tới chỗ sáng", "Vì dây dẫn là nam châm"],
          correctIndex: 0,
          explanation: "Chất điện li cho ion đi qua nhưng không cho electron, nên electron phải đi đường bên ngoài.",
        },
        previewQuestion: "Khi electron chạy bên ngoài, thứ gì di chuyển bên trong pin?",
        tryAtHome: {
          title: "Pin quả chanh",
          materials: ["Một người lớn", "Một quả chanh mọng nước", "Một chiếc đinh mạ kẽm", "Một đoạn dây đồng to", "Đồng hồ đo điện"],
          steps: [
            "Lăn quả chanh trên bàn cho mọng nước bên trong.",
            "Nhờ người lớn cắm chiếc đinh và đoạn dây đồng vào quả chanh, gần nhau nhưng không chạm nhau.",
            "Chạm hai que đo vào hai kim loại. Đồng hồ sẽ chỉ gần 1 vôn.",
            "Thay dây đồng bằng một chiếc đinh kẽm nữa. Con số thay đổi thế nào? Xong việc hãy bỏ quả chanh đi, không được ăn vì kim loại đã tan vào nước chanh.",
          ],
        },
      },
      adult: {
        title: "Pin: phản ứng hóa học phải đi đường vòng",
        dek: "Tách hai chất ra, buộc electron đi đường dài, và biến đổi hóa học trở thành dòng điện hữu ích.",
        body: "Cho hai chất thích hợp tiếp xúc với nhau, có khi chúng chỉ phản ứng rồi tỏa nhiệt. Pin khiến loại phản ứng ấy sinh công có ích bằng cách tách nó làm hai nửa. Ở cực âm, một chất như kẽm nhường electron, gọi là sự oxy hóa. Ở cực dương, chất khác nhận electron, gọi là sự khử. Chất điện li ở giữa chỉ cho ion đi qua chứ không cho electron, nên electron buộc phải chạy qua thiết bị của bạn.\n\nTrong pin kiềm cỡ AA, cực âm là kẽm, cực dương là manganese dioxide và chất điện li là potassium hydroxide. Cặp chất này quyết định điện áp, khoảng 1,5 vôn. Pin to hơn cùng loại dùng được lâu hơn nhưng điện áp vẫn thế. Muốn điện áp cao hơn, ta mắc nối tiếp nhiều viên, đúng như Alessandro Volta đã xếp chồng các đĩa kim loại năm 1800.\n\nPin lithium-ion hoạt động hơi khác. Các ion lithium chui vào những khoảng trống trong cả hai điện cực và chạy qua chạy lại giữa chúng, nên vật liệu ít bị biến đổi hơn sau mỗi lần dùng. Nhờ vậy pin chịu được hàng trăm lần sạc.\n\nPin cúc áo cần được để ý trong nhà. Nếu mắc lại trong thực quản của trẻ, nó có thể gây bỏng nặng chỉ trong hai giờ. Hãy kiểm tra nắp pin đã bắt vít chặt và cất pin dự trữ ngoài tầm với. Nếu nghi trẻ đã nuốt pin, cần đưa đi cấp cứu ngay lập tức.",
        keyTakeaways: [
          "Pin tách phản ứng thành hai nửa và nối chúng bằng mạch điện.",
          "Vật liệu quyết định điện áp, còn kích thước ảnh hưởng đến thời gian dùng.",
          "Trẻ nuốt pin cúc áo là trường hợp cấp cứu.",
        ],
        didYouKnow: "Giải Nobel Hóa học năm 2019 được trao cho John B. Goodenough, M. Stanley Whittingham và Akira Yoshino vì các công trình về pin lithium-ion.",
        quiz: {
          question: "So với viên nhỏ, viên pin kiềm to hơn cho ta điều gì?",
          choices: ["Điện áp cao hơn rất nhiều", "Cùng điện áp nhưng dùng lâu hơn", "Dòng điện không cần mạch kín"],
          correctIndex: 1,
          explanation: "Vật liệu quyết định điện áp. Nhiều vật liệu hơn thì cung cấp được nhiều điện lượng hơn.",
        },
        previewQuestion: "Vì sao pin tiểu và pin đại đều ghi 1,5 V?",
      },
      deep_dive: {
        title: "Pin điện hóa: điện thế, ion và sự xen cài",
        dek: "Từ chồng đĩa thấm nước muối của Volta đến pin lithium-ion: điện áp từ đâu ra và vì sao pin chai dần.",
        body: "Pin biến năng lượng của một phản ứng oxy hóa khử tự diễn biến thành công của dòng điện. Điện áp lý tưởng bằng năng lượng tự do giải phóng trên mỗi đơn vị điện tích dịch chuyển: E = −ΔG/nF. Nó phụ thuộc vào vật liệu điện cực, nồng độ và nhiệt độ, chứ không phụ thuộc vào kích thước pin.\n\nHãy xét hai tấm kẽm và đồng trong nước muối hoặc nước có tính acid. Kẽm bị oxy hóa: Zn → Zn²⁺ + 2e⁻. Electron theo mạch ngoài sang tấm đồng, tại đó ion hydrogen trong chất điện li nhận chúng: 2H⁺ + 2e⁻ → H₂. Bản thân đồng hầu như không phản ứng. Nó chỉ dẫn điện và làm bề mặt cho phản ứng, vì thế có thể thấy bọt khí ở đó. Với nước muối, mỗi lớp trong chồng pin của Volta cho khoảng 0,76 vôn, và điện áp các lớp cộng lại với nhau. Volta từng cho rằng nguồn điện là chỗ tiếp xúc giữa hai kim loại. Sau này Humphry Davy cho thấy chính phản ứng hóa học mới tạo ra dòng điện.\n\nPin kiềm hoạt động nhờ phản ứng Zn + 2MnO₂ + H₂O → ZnO + 2MnO(OH), điện áp danh định 1,5 vôn. Lượng hydroxide dùng ở cực này được tạo lại ở cực kia nên tính chung chất điện li không bị hao. Khi có tải, điện áp tụt xuống vì pin có điện trở trong, và vì phản ứng cùng sự di chuyển của ion cần thời gian.\n\nPin lithium-ion dựa vào sự xen cài. Ion chui vào các khoảng trống của vật liệu chủ, như cobalt oxide ở cực dương hay carbon ở cực âm, mà không phá hỏng cấu trúc. Pin ban đầu của Whittingham dùng titanium disulfide và kim loại lithium, cho hơn 2 vôn. Cobalt oxide của Goodenough nâng lên khoảng 4 vôn. Yoshino thay kim loại lithium bằng vật liệu carbon, nhờ đó loại bỏ một nguy cơ cháy nghiêm trọng: khi sạc nhiều lần, kim loại lithium mọc ra những sợi nhỏ có thể làm chập pin. Pin lithium-ion được bán ra thị trường từ năm 1991.\n\nDù vậy, pin vẫn già đi. Các phản ứng phụ làm hao dần lithium và làm dày lớp màng trên bề mặt điện cực, nhiệt độ cao khiến quá trình này nhanh hơn. Các nhà nghiên cứu đang tìm những điện cực và chất điện li chứa được nhiều năng lượng hơn, bền hơn và dùng nguyên tố phổ biến hơn.",
        keyTakeaways: [
          "Điện áp của pin phản ánh năng lượng tự do trên mỗi điện tích, nên phụ thuộc hóa học chứ không phụ thuộc kích thước.",
          "Trong pin kẽm và đồng với nước muối, đồng chủ yếu là bề mặt để tạo khí hydrogen.",
          "Nhờ xen cài, điện cực lithium-ion chịu được hàng trăm lần sạc.",
        ],
        didYouKnow: "Ngày 20 tháng 3 năm 1800, Volta viết thư cho Hội Hoàng gia Luân Đôn để mô tả chồng pin của mình. Biết tin, William Nicholson và Anthony Carlisle liền dùng nó để tách nước thành khí.",
        quiz: {
          question: "Trong pin kẽm và đồng với nước muối, điều gì xảy ra ở tấm đồng?",
          choices: ["Đồng tan rất nhanh vào nước muối", "Kẽm nóng quá nên chảy ra", "Ion hydrogen biến thành khí"],
          correctIndex: 2,
          explanation: "Tấm đồng chuyển electron cho ion hydrogen trong nước, rồi chúng ghép đôi thành khí hydrogen.",
        },
        previewQuestion: "Vì sao thay kim loại lithium bằng carbon lại giúp pin an toàn hơn?",
        openQuestions: [
          "Chất điện li rắn có thể giúp pin kim loại lithium vừa an toàn vừa bền không?",
          "Sodium, nguyên tố rẻ và phổ biến, có thể thay lithium đến mức nào?",
          "Đâu là cách tốt nhất để thu hồi vật liệu từ hàng tỉ viên pin đã dùng?",
        ],
      },
    },
  },
});
