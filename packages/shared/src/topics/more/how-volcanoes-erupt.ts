import { defineTopic, svg } from "../../define.ts";

export const howVolcanoesErupt = defineTopic({
  slug: "how-volcanoes-erupt",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="38" cy="30" r="13" fill="#F4F1EA"/><circle cx="44" cy="26" r="11" fill="#2B2D42"/>
     <circle cx="80" cy="20" r="1.5" fill="#F4F1EA"/><circle cx="108" cy="42" r="1.2" fill="#F4F1EA"/><circle cx="264" cy="54" r="1.5" fill="#F4F1EA"/><circle cx="300" cy="24" r="1.2" fill="#F4F1EA"/><circle cx="18" cy="70" r="1.2" fill="#F4F1EA"/>
     <path d="M146 62 Q134 48 142 36 Q120 32 128 18 Q134 4 154 10 Q168 -4 186 8 Q212 4 212 22 Q222 36 198 40 Q190 52 176 62 Z" fill="#6D6875"/>
     <path d="M152 60 Q146 46 156 36 Q146 26 158 20 Q172 12 182 24 Q196 28 184 40 Q176 50 172 60 Z" fill="#8D8896"/>
     <path d="M0 116 L36 104 L70 116 Z" fill="#3D405B"/><path d="M250 116 L286 98 L320 114 L320 118 L250 118 Z" fill="#3D405B"/>
     <path d="M66 118 Q124 96 146 58 L176 58 Q198 96 256 118 Z" fill="#7A4B3A"/>
     <path d="M146 58 L176 58 Q180 66 184 74 L170 68 L160 78 L150 68 L138 74 Q143 66 146 58 Z" fill="#A65F3E"/>
     <rect x="0" y="116" width="320" height="18" fill="#6B8F5E"/>
     <rect x="0" y="122" width="320" height="24" fill="#8C6A4F"/>
     <rect x="0" y="142" width="320" height="24" fill="#6B4F3A"/>
     <rect x="0" y="162" width="320" height="38" fill="#4A3228"/>
     <path d="M0 134 L320 130 M0 154 L320 156" stroke="#F4F1EA" stroke-width="0.8" opacity="0.2" fill="none"/>
     <path d="M156 58 L166 58 L170 146 L152 146 Z" fill="#E76F51"/>
     <path d="M159 58 L163 58 L165 146 L157 146 Z" fill="#F6C453"/>
     <ellipse cx="161" cy="170" rx="78" ry="25" fill="#C8452E"/>
     <ellipse cx="161" cy="172" rx="62" ry="18" fill="#E76F51"/>
     <ellipse cx="161" cy="176" rx="40" ry="10" fill="#F6C453"/>
     <g fill="#FFF3D6" opacity="0.9"><circle cx="126" cy="176" r="1.4"/><circle cx="142" cy="180" r="1.6"/><circle cx="184" cy="178" r="1.5"/><circle cx="198" cy="172" r="1.4"/><circle cx="150" cy="166" r="2"/><circle cx="173" cy="165" r="2"/><circle cx="161" cy="154" r="2.4"/><circle cx="159" cy="138" r="2.7"/><circle cx="164" cy="122" r="3"/><circle cx="159" cy="104" r="3.3"/><circle cx="163" cy="86" r="3.7"/><circle cx="160" cy="68" r="4"/></g>
     <path d="M174 60 Q190 82 196 96 Q204 110 224 118 L236 118 Q212 106 204 92 Q194 76 178 60 Z" fill="#F4A261"/>
     <path d="M148 60 Q138 84 124 96 L130 98 Q144 84 152 62 Z" fill="#F4A261"/>
     <g fill="#F6C453"><circle cx="138" cy="50" r="2.4"/><circle cx="126" cy="60" r="2"/><circle cx="188" cy="54" r="2.2"/><circle cx="200" cy="64" r="1.8"/><circle cx="116" cy="74" r="1.6"/></g>
     <g fill="#2A9D8F"><polygon points="20,118 26,104 32,118"/><polygon points="34,118 39,107 44,118"/><polygon points="276,118 282,103 288,118"/><polygon points="292,118 297,108 302,118"/></g>`,
    "#2B2D42",
  ),
  relatedSlugs: ["why-did-lake-nyos-explode", "how-mountains-grow", "why-do-earthquakes-happen"],
  vocabulary: [
    {
      id: "magma",
      term: { en: "magma", vi: "magma" },
      explanation: {
        en: "Melted rock below the ground. It also carries crystals and dissolved gas.",
        vi: "Đá nóng chảy nằm dưới mặt đất. Trong magma còn có tinh thể và khí hòa tan.",
      },
    },
    {
      id: "lava",
      term: { en: "lava", vi: "dung nham" },
      explanation: {
        en: "The name for magma once it has come out at the surface.",
        vi: "Tên gọi của magma khi đã trào ra ngoài mặt đất.",
      },
    },
    {
      id: "viscosity",
      term: { en: "viscosity", vi: "độ nhớt" },
      explanation: {
        en: "How strongly a liquid resists flowing. Honey has a higher viscosity than water.",
        vi: "Mức độ một chất lỏng khó chảy. Mật ong có độ nhớt cao hơn nước.",
      },
    },
    {
      id: "volcanic-ash",
      term: { en: "volcanic ash", vi: "tro núi lửa" },
      explanation: {
        en: "Tiny bits of broken rock and glass, made when bubbly magma shatters. It is not like the ash from a fire.",
        vi: "Những mảnh đá và thủy tinh li ti, sinh ra khi magma đầy bọt khí vỡ vụn. Nó khác với tro bếp.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Every volcano explodes, and lava comes from Earth's center.",
      reality:
        "Many eruptions are quiet flows of runny lava. Magma forms in the upper mantle and crust, tens of kilometers down, not in Earth's core.",
    },
    vi: {
      myth: "Núi lửa nào cũng nổ, và dung nham đến từ tâm Trái Đất.",
      reality:
        "Nhiều lần phun trào chỉ là dung nham loãng lặng lẽ chảy ra. Magma hình thành ở phần trên của lớp manti và trong vỏ Trái Đất, sâu vài chục kilômét, không phải ở lõi.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what pushes magma out during a big explosive eruption?",
      choices: ["Gas bubbles that swell", "Wind blowing into the crater", "The pull of the Moon"],
      correctIndex: 0,
      explanation: "Gas dissolved in magma forms bubbles near the surface. As they swell, they drive the magma out.",
    },
    vi: {
      question: "Đoán trước: khi núi lửa nổ lớn, cái gì đẩy magma ra ngoài?",
      choices: ["Bọt khí phình to", "Gió thổi vào miệng núi", "Sức hút của Mặt Trăng"],
      correctIndex: 0,
      explanation: "Khí hòa tan trong magma tạo thành bọt khi lên gần mặt đất. Bọt phình ra và đẩy magma phun lên.",
    },
  },
  coReadPrompts: {
    en: [
      "Which pours faster at our table, water or honey? What would each one do as lava?",
      "What happens when you open a bottle of fizzy water? How is a volcano like that?",
      "Would you like to walk through a cave that lava made? What would you look for?",
    ],
    vi: [
      "Trên bàn ăn nhà mình, nước hay mật ong chảy nhanh hơn? Nếu là dung nham thì mỗi thứ sẽ ra sao?",
      "Khi mở chai nước có ga thì chuyện gì xảy ra? Núi lửa giống chai nước ở điểm nào?",
      "Con có muốn đi trong một hang động do dung nham tạo ra không? Con sẽ tìm xem thứ gì?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do volcanoes erupt?",
        dek: "Hot melted rock rises, bubbles swell inside it, and out it comes.",
        body: "Deep under your feet, it is so hot that some rock melts. This rock soup is called magma. Magma is lighter than the hard rock around it, so it rises.\n\nMagma has gas hidden inside, like soda in a closed bottle. Near the top, the gas turns into bubbles. The bubbles swell and push.\n\nIf the magma is runny, the gas slips out and lava flows like a slow, glowing river. If the magma is sticky, the gas gets stuck. Then boom! It bursts into a cloud of ash.",
        keyTakeaways: [
          "Magma is melted rock under the ground.",
          "Gas bubbles push the magma up and out.",
          "Runny magma flows. Sticky magma can explode.",
        ],
        didYouKnow: "Some volcanic rock is so full of bubbles that it floats on water. It is called pumice.",
        quiz: {
          question: "What makes the bubbles in magma?",
          choices: ["Fish", "Rain", "Gas"],
          correctIndex: 2,
          explanation: "Gas hides in the magma. Near the top it comes out as bubbles, like in a soda.",
        },
        previewQuestion: "Why do some volcanoes go boom while others just flow?",
        tryAtHome: {
          title: "Make a foamy volcano",
          materials: ["A tray", "A small cup", "2 spoons of baking soda", "A little dish soap", "Vinegar"],
          steps: [
            "Put the cup on the tray. Add the baking soda and a drop of dish soap.",
            "Ask a grown-up to pour in some vinegar. Keep your face back.",
            "Watch the gas bubbles push the foam over the edge. Real volcanoes use hot magma, but gas does the pushing there too.",
          ],
        },
      },
      explorer: {
        title: "The soda bottle inside a volcano",
        dek: "Gas and stickiness decide whether a volcano pours or explodes.",
        body: "A volcano is an opening where melted rock and gas escape. Below ground the melted rock is called magma. Once it is out, we call it lava.\n\nMagma is less dense than solid rock, so it rises and often collects in a chamber a few kilometers down. It holds dissolved gas, mostly water vapor and carbon dioxide. High pressure keeps the gas dissolved. As magma climbs, the pressure drops and bubbles form, just as they do when you open a soda.\n\nWhat happens next depends on viscosity, or how much a liquid resists flowing. Hot magma with little silica is runny. Gas leaves easily, so lava spreads in long flows, as in Hawaii. Magma rich in silica is thick and pasty. Bubbles cannot escape, the pressure builds, and the magma shatters into ash.\n\nThe finest ash can ride the wind around the world. In Đắk Nông, Vietnam, old lava flows left some of the longest volcanic caves in Southeast Asia.",
        keyTakeaways: [
          "Falling pressure lets gas come out of magma as bubbles.",
          "Silica makes magma thick, and thick magma traps gas.",
          "Runny lava builds flows. Thick magma tends to explode into ash.",
        ],
        didYouKnow: "Cave C7 in Đắk Nông is a lava tube more than a kilometer long.",
        quiz: {
          question: "Which magma is most likely to explode?",
          choices: ["Thin magma with little gas", "Thick magma with a lot of gas", "Thin magma with no silica"],
          correctIndex: 1,
          explanation: "Thick magma holds its bubbles in, so a lot of gas means a lot of trapped pressure.",
        },
        previewQuestion: "How is a volcano like a shaken bottle of soda?",
        tryAtHome: {
          title: "Race of the lavas",
          materials: ["A tray or baking sheet", "A thick book", "Water", "Cooking oil", "Honey", "A teaspoon"],
          steps: [
            "Rest one end of the tray on the book to make a slope.",
            "Pour one teaspoon of each liquid at the top, side by side.",
            "Time each one to the bottom. The slowest has the highest viscosity.",
            "Which liquid would trap bubbles best? That one behaves most like explosive magma.",
          ],
        },
      },
      adult: {
        title: "Why some volcanoes pour and others explode",
        dek: "The rock matters less than the gas inside it, and how easily that gas can leave.",
        body: "Most volcanoes sit along plate boundaries, with a few above hot spots such as Hawaii. In each setting something makes solid mantle rock melt. Where plates pull apart, hot rock rises. Where one plate sinks beneath another, water released from the sinking slab lowers the melting temperature of the mantle above by about 60 to 100 °C.\n\nMagma rises because it is lighter than the surrounding rock. It carries dissolved gas, mainly water vapor, with carbon dioxide and sulfur gases. As pressure falls, that gas forms bubbles, and the growing foam drives the eruption.\n\nThe style depends largely on viscosity. Basalt is hot and low in silica, so it is runny. Gas escapes, and the result is lava fountains and long flows. Magmas richer in silica are cooler and stiffer. Their gas stays trapped until the foam tears apart into ash and pumice, sending a column kilometers into the sky.\n\nThis is a tendency rather than a law. The same volcano can do both in a single eruption, and water from the sea, a lake or a glacier can make even runny magma explode. In Vietnam, part of the Central Highlands is built of old basalt. The lava caves of Đắk Nông formed when the crust of a flow hardened while molten rock drained away beneath it.",
        keyTakeaways: [
          "Magma forms where rock melts at rifts, subduction zones and hot spots.",
          "Expanding gas drives eruptions, and viscosity decides how easily it escapes.",
          "One volcano can switch between gentle and explosive behavior.",
        ],
        didYouKnow: "Water vapor is usually the most abundant volcanic gas, normally more than 60 percent of the total.",
        quiz: {
          question: "Why does magma form above a sinking plate?",
          choices: [
            "Friction alone turns the plate to liquid",
            "Water from the plate lowers the melting temperature of the mantle",
            "Sunlight heats the sea floor",
          ],
          correctIndex: 1,
          explanation: "Water released from the slab lowers the melting temperature of the hot mantle above it by about 60 to 100 °C.",
        },
        previewQuestion: "If all magma is melted rock, why do eruptions look so different?",
      },
      deep_dive: {
        title: "Degassing, viscosity and the tipping point between flow and explosion",
        dek: "An eruption is a race between bubbles growing and gas leaking out.",
        body: "Magma is a mixture of silicate melt, crystals and dissolved volatiles. The solubility of those volatiles depends on pressure, temperature and composition. When ascent lowers the pressure enough, the melt becomes supersaturated and gas exsolves. Carbon dioxide is much less soluble than water, so it tends to separate deeper. Changes in the ratio of carbon dioxide to sulfur dioxide at the surface can therefore hint at fresh magma arriving below.\n\nBubble growth has two effects. It lowers the bulk density of the magma, which speeds its rise, and it pushes against the surrounding melt. In low-viscosity basalt, bubbles can rise through the liquid, merge and burst at the surface, as at Stromboli. In viscous magma, bubbles stay nearly fixed in place. They may link into a permeable network that lets gas leak away, or they may keep growing until the foam breaks into fragments. Below that fragmentation level a volcano erupts a bubbly liquid. Above it, it erupts gas carrying ash and pumice.\n\nThe outcome is a competition of rates. Slow ascent gives gas time to escape, and even silica-rich magma can then ooze out as a lava dome. Fast ascent keeps gas and melt together and favors explosion. This helps explain why one volcano, with nearly constant chemistry, may alternate between domes and tall Plinian columns.\n\nFeedback complicates matters further. Losing water makes the melt stiffer and encourages crystals to grow, which stiffens it again. A dome can seal its own vent, letting pressure build until the plug fails.\n\nMonitoring follows from this physics. Observatories track earthquakes, swelling ground and gas output. These signals often show that magma is moving. They are far less reliable at saying whether it will reach the surface, on which day, or in which style.",
        keyTakeaways: [
          "Decompression makes volatiles exsolve, and carbon dioxide tends to separate deeper than water.",
          "Fast ascent traps gas and favors fragmentation. Slow ascent lets gas leak away.",
          "Monitoring detects moving magma better than it predicts timing or style.",
        ],
        didYouKnow: "Volcanic ash is made of rock and glass fragments, so it is hard and abrasive, unlike soft wood ash.",
        quiz: {
          question: "How can silica-rich magma erupt gently as a dome?",
          choices: [
            "It rises slowly enough for gas to leak out",
            "It contains no crystals at all",
            "It cools to air temperature before it arrives",
          ],
          correctIndex: 0,
          explanation: "Slow ascent gives gas time to escape through connected bubbles, so there is little left to drive an explosion.",
        },
        previewQuestion: "What decides whether trapped gas leaks away or tears the magma apart?",
        openQuestions: [
          "What sets off an eruption when a magma chamber has been quiet for centuries?",
          "Can scientists learn to tell, days ahead, whether an eruption will be gentle or explosive?",
          "How do gas pathways inside rising magma open and close?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Núi lửa phun trào như thế nào?",
        dek: "Đá nóng chảy dâng lên, bọt khí phình to bên trong, rồi tất cả trào ra.",
        body: "Sâu dưới chân mình, lòng đất nóng đến mức một phần đá chảy ra. Món “súp đá” ấy gọi là magma. Magma nhẹ hơn đá cứng xung quanh nên cứ dâng lên.\n\nTrong magma có khí trốn sẵn, giống như chai nước ngọt đóng kín. Khi lên gần mặt đất, khí biến thành bọt. Bọt phình to và đẩy thật mạnh.\n\nNếu magma loãng, khí thoát ra dễ dàng, dung nham chảy như một dòng sông đỏ rực, chầm chậm. Nếu magma đặc quánh, khí bị kẹt lại. Thế rồi bùm! Magma vỡ tung thành đám mây tro.",
        keyTakeaways: [
          "Magma là đá nóng chảy ở dưới lòng đất.",
          "Bọt khí đẩy magma lên và ra ngoài.",
          "Magma loãng thì chảy. Magma đặc quánh có thể nổ.",
        ],
        didYouKnow: "Có loại đá núi lửa nhiều bọt khí đến mức nổi được trên nước. Đó là đá bọt.",
        quiz: {
          question: "Bọt trong magma do đâu mà có?",
          choices: ["Do cá", "Do mưa", "Do khí"],
          correctIndex: 2,
          explanation: "Khí trốn trong magma. Khi lên gần mặt đất, khí thoát ra thành bọt, giống trong nước ngọt.",
        },
        previewQuestion: "Vì sao có núi lửa nổ bùm, có núi lửa chỉ chảy từ từ?",
        tryAtHome: {
          title: "Làm núi lửa sủi bọt",
          materials: ["Một cái khay", "Một cốc nhỏ", "2 thìa muối nở (baking soda)", "Một ít nước rửa bát", "Giấm ăn"],
          steps: [
            "Đặt cốc lên khay. Cho muối nở và một giọt nước rửa bát vào cốc.",
            "Nhờ người lớn đổ giấm vào. Bạn nhớ đừng cúi mặt sát cốc nhé.",
            "Xem bọt khí đẩy lớp bọt tràn ra ngoài. Núi lửa thật dùng magma nóng, nhưng cũng nhờ khí đẩy lên.",
          ],
        },
      },
      explorer: {
        title: "Chai nước ngọt trong lòng núi lửa",
        dek: "Khí và độ đặc của magma quyết định núi lửa chảy êm hay nổ lớn.",
        body: "Núi lửa là nơi đá nóng chảy và khí thoát ra khỏi lòng đất. Khi còn ở dưới đất, đá nóng chảy gọi là magma. Khi đã trào ra ngoài, nó được gọi là dung nham.\n\nMagma có khối lượng riêng nhỏ hơn đá rắn nên dâng lên, thường tụ lại trong một buồng chứa sâu vài kilômét. Trong magma có khí hòa tan, chủ yếu là hơi nước và khí carbon dioxide. Áp suất cao giữ cho khí tan trong magma. Khi magma lên cao, áp suất giảm và bọt khí xuất hiện, y như lúc bạn mở chai nước ngọt.\n\nChuyện xảy ra tiếp theo tùy vào độ nhớt, tức là chất lỏng khó chảy đến mức nào. Magma nóng và ít silica thì loãng. Khí thoát ra dễ, dung nham lan thành dòng dài như ở Hawaii. Magma nhiều silica thì đặc quánh. Bọt khí không thoát được, áp suất tăng dần, rồi magma vỡ vụn thành tro.\n\nTro mịn nhất có thể theo gió bay vòng quanh thế giới. Dung nham còn tạo nên đất mới. Ở Lâm Đồng (vùng Đắk Nông cũ), những dòng dung nham cổ đã để lại các hang núi lửa thuộc loại dài nhất Đông Nam Á.",
        keyTakeaways: [
          "Áp suất giảm làm khí trong magma thoát ra thành bọt.",
          "Silica làm magma đặc, và magma đặc thì giữ khí lại.",
          "Dung nham loãng chảy thành dòng. Magma đặc dễ nổ tung thành tro.",
        ],
        didYouKnow: "Hang C7 ở Lâm Đồng (vùng Đắk Nông cũ) là một ống dung nham dài hơn một kilômét.",
        quiz: {
          question: "Loại magma nào dễ nổ nhất?",
          choices: ["Magma loãng, ít khí", "Magma đặc, nhiều khí", "Magma loãng, không có silica"],
          correctIndex: 1,
          explanation: "Magma đặc giữ chặt bọt khí, nên càng nhiều khí thì áp suất bị nhốt càng lớn.",
        },
        previewQuestion: "Núi lửa giống chai nước ngọt bị lắc ở điểm nào?",
        tryAtHome: {
          title: "Cuộc đua dung nham",
          materials: ["Một cái khay", "Một quyển sách dày", "Nước", "Dầu ăn", "Mật ong", "Một thìa cà phê"],
          steps: [
            "Kê một đầu khay lên quyển sách để tạo dốc.",
            "Đổ mỗi loại một thìa cà phê ở đầu dốc, cạnh nhau.",
            "Bấm giờ xem loại nào xuống tới đáy trước. Loại chậm nhất có độ nhớt cao nhất.",
            "Loại nào giữ bọt khí tốt nhất? Loại ấy giống magma hay gây nổ nhất.",
          ],
        },
      },
      adult: {
        title: "Vì sao có núi lửa chảy êm, có núi lửa nổ tung",
        dek: "Loại đá không quan trọng bằng lượng khí bên trong và việc khí ấy thoát ra dễ hay khó.",
        body: "Phần lớn núi lửa nằm dọc ranh giới các mảng kiến tạo, một số ít nằm trên điểm nóng như Hawaii. Ở mỗi nơi đều có nguyên nhân khiến đá manti ở thể rắn nóng chảy. Nơi hai mảng tách nhau, đá nóng từ dưới dâng lên. Nơi một mảng chìm xuống dưới mảng khác, nước thoát ra từ mảng chìm làm nhiệt độ nóng chảy của lớp manti phía trên giảm khoảng 60 đến 100 °C.\n\nMagma dâng lên vì nhẹ hơn đá xung quanh. Nó mang theo khí hòa tan, chủ yếu là hơi nước, cùng khí carbon dioxide và các khí chứa lưu huỳnh. Áp suất giảm thì khí tạo thành bọt, và khối bọt lớn dần ấy đẩy núi lửa phun trào.\n\nKiểu phun trào phụ thuộc nhiều vào độ nhớt. Magma bazan nóng và ít silica nên loãng. Khí thoát dễ, tạo ra những vòi dung nham và dòng chảy dài. Magma giàu silica nguội hơn và đặc hơn. Khí bị giữ lại cho đến khi khối bọt vỡ thành tro và đá bọt, phun thành cột cao nhiều kilômét.\n\nĐây là xu hướng chứ không phải định luật. Cùng một núi lửa có thể làm cả hai trong một đợt phun, và nước biển, nước hồ hay băng tan có thể khiến cả magma loãng cũng phát nổ. Ở Việt Nam, một phần Tây Nguyên được tạo nên từ bazan cổ. Hang dung nham ở Lâm Đồng (vùng Đắk Nông cũ) hình thành khi lớp vỏ của dòng chảy đông cứng, còn đá nóng chảy bên dưới thì chảy đi hết.",
        keyTakeaways: [
          "Magma sinh ra nơi đá nóng chảy: chỗ mảng tách giãn, đới hút chìm và điểm nóng.",
          "Khí giãn nở tạo lực phun trào, còn độ nhớt quyết định khí thoát dễ hay khó.",
          "Một núi lửa có thể lúc phun êm, lúc nổ mạnh.",
        ],
        didYouKnow: "Hơi nước thường là khí nhiều nhất trong khí núi lửa, thường chiếm hơn 60 phần trăm.",
        quiz: {
          question: "Vì sao magma hình thành phía trên một mảng đang chìm?",
          choices: [
            "Chỉ riêng ma sát đã làm cả mảng hóa lỏng",
            "Nước từ mảng chìm làm giảm nhiệt độ nóng chảy của lớp manti",
            "Ánh nắng làm nóng đáy biển",
          ],
          correctIndex: 1,
          explanation: "Nước thoát ra từ mảng chìm làm nhiệt độ nóng chảy của lớp manti nóng phía trên giảm khoảng 60 đến 100 °C.",
        },
        previewQuestion: "Magma nào cũng là đá nóng chảy, vậy sao các vụ phun trào lại khác nhau đến thế?",
      },
      deep_dive: {
        title: "Thoát khí, độ nhớt và ranh giới giữa chảy tràn với phun nổ",
        dek: "Mỗi lần phun trào là cuộc đua giữa bọt khí lớn lên và khí rò rỉ ra ngoài.",
        body: "Magma là hỗn hợp gồm silicate nóng chảy, tinh thể và các chất bốc hòa tan. Độ tan của các chất bốc phụ thuộc vào áp suất, nhiệt độ và thành phần. Khi magma dâng lên và áp suất giảm đủ nhiều, chất nóng chảy trở nên quá bão hòa và khí tách ra. Khí carbon dioxide khó tan hơn nước nhiều nên thường tách ra ở độ sâu lớn hơn. Vì vậy, khi tỉ lệ giữa khí carbon dioxide và khí sulfur dioxide đo được trên mặt đất thay đổi, đó có thể là dấu hiệu magma mới đang dồn đến bên dưới.\n\nBọt khí lớn lên gây ra hai tác động. Chúng làm khối magma nhẹ đi nên dâng nhanh hơn, đồng thời ép vào chất nóng chảy xung quanh. Trong magma bazan loãng, bọt có thể nổi lên, nhập vào nhau rồi vỡ ở mặt thoáng, như ở núi Stromboli. Trong magma nhớt, bọt gần như đứng yên. Chúng có thể nối thành mạng lưới để khí rò rỉ ra ngoài, hoặc tiếp tục lớn cho đến khi khối bọt vỡ vụn. Dưới mức vỡ vụn ấy, núi lửa đẩy lên một chất lỏng đầy bọt. Trên mức đó, thứ phun ra là khí cuốn theo tro và đá bọt.\n\nKết quả là cuộc cạnh tranh về tốc độ. Nếu dâng chậm, khí có thời gian thoát ra, và ngay cả magma giàu silica cũng có thể trồi lên từ từ thành vòm dung nham. Nếu dâng nhanh, khí và chất nóng chảy đi cùng nhau, dễ gây nổ. Điều này góp phần giải thích vì sao cùng một núi lửa, với thành phần gần như không đổi, có lúc tạo vòm, có lúc phun cột tro kiểu Plinius.\n\nCác tác động phản hồi khiến mọi chuyện phức tạp thêm. Mất nước làm magma đặc hơn và thúc đẩy tinh thể lớn lên, khiến nó lại càng đặc. Vòm dung nham có thể tự bịt kín họng núi, để áp suất tăng dần đến khi cái nút ấy vỡ ra.\n\nViệc theo dõi núi lửa dựa trên chính những quy luật này. Các đài quan sát đo động đất, mặt đất phồng lên và lượng khí thoát ra. Những tín hiệu ấy thường cho biết magma đang di chuyển. Chúng kém tin cậy hơn nhiều khi phải trả lời magma có lên tới mặt đất không, vào ngày nào và phun theo kiểu gì.",
        keyTakeaways: [
          "Giảm áp suất làm chất bốc tách ra, và khí carbon dioxide thường tách ở sâu hơn nước.",
          "Magma dâng nhanh thì giữ khí và dễ vỡ vụn. Magma dâng chậm thì khí kịp rò rỉ ra.",
          "Việc theo dõi giúp phát hiện magma di chuyển tốt hơn là đoán thời điểm hay kiểu phun trào.",
        ],
        didYouKnow: "Tro núi lửa gồm các mảnh đá và thủy tinh nên cứng và dễ làm xước, khác hẳn tro củi mềm.",
        quiz: {
          question: "Làm sao magma giàu silica có thể trồi lên êm thành vòm?",
          choices: [
            "Nó dâng đủ chậm để khí rò rỉ ra ngoài",
            "Nó hoàn toàn không có tinh thể",
            "Nó nguội bằng nhiệt độ không khí trước khi lên tới nơi",
          ],
          correctIndex: 0,
          explanation: "Dâng chậm giúp khí có thời gian thoát qua các bọt nối liền nhau, nên còn rất ít khí để gây nổ.",
        },
        previewQuestion: "Điều gì quyết định khí bị nhốt sẽ rò rỉ ra hay xé vụn magma?",
        openQuestions: [
          "Điều gì khơi mào một vụ phun trào khi buồng magma đã yên lặng hàng thế kỷ?",
          "Liệu có thể biết trước vài ngày rằng núi lửa sẽ phun êm hay phun nổ?",
          "Các đường thoát khí trong magma đang dâng mở ra và đóng lại như thế nào?",
        ],
      },
    },
  },
});
