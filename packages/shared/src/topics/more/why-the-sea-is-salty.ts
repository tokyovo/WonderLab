import { defineTopic, svg } from "../../define.ts";

export const whyTheSeaIsSalty = defineTopic({
  slug: "why-the-sea-is-salty",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="252" cy="34" r="18" fill="#F6C453"/>
     <g stroke="#F6C453" stroke-width="3" stroke-linecap="round"><path d="M252 8 v-4 M278 34 h5 M226 34 h-5 M271 15 l3 -3 M233 15 l-3 -3 M271 53 l3 3 M233 53 l-3 3"/></g>
     <polygon points="0,120 0,66 28,40 60,78 84,56 134,120" fill="#8D99AE"/>
     <polygon points="28,40 42,57 33,62 26,56 16,60 13,54" fill="#F4F1EA"/><polygon points="84,56 97,73 88,76 80,71 74,66" fill="#F4F1EA"/>
     <path d="M0 96 L34 84 L70 104 L112 98 L160 128 L160 200 L0 200 Z" fill="#7D6B58"/>
     <path d="M0 122 L40 112 L90 126 L150 132 L176 160 L186 200 L0 200 Z" fill="#6B5846"/>
     <path d="M30 26 Q34 12 50 16 Q62 4 78 14 Q96 12 98 26 Q96 34 84 33 L42 33 Q30 34 30 26 Z" fill="#E9F1F7"/>
     <g stroke="#5E9CC2" stroke-width="2" stroke-linecap="round"><path d="M42 40 l-3 8 M56 40 l-3 8 M70 40 l-3 8 M84 40 l-3 8 M49 52 l-3 8 M64 54 l-3 8"/></g>
     <path d="M44 74 Q58 90 52 100 Q66 112 98 112 Q132 114 160 128 L172 128 Q142 106 104 105 Q74 104 64 98 Q66 86 50 72 Z" fill="#5FB3CE"/>
     <path d="M112 128 L150 131 L164 128 Q192 160 198 200 L140 200 Z" fill="#6B5846"/>
     <path d="M158 126 Q190 121 222 126 T320 125 L320 200 L188 200 Q184 160 158 126 Z" fill="#277DA1"/>
     <path d="M176 152 Q230 144 320 152 L320 200 L188 200 Q186 172 176 152 Z" fill="#1F6184"/>
     <path d="M186 190 Q210 184 232 188 L244 170 L256 170 L266 188 Q296 184 320 190 L320 200 L188 200 Z" fill="#4A3B32"/>
     <path d="M246 170 L250 162 L254 170 Z" fill="#E76F51"/>
     <g fill="#F4A261"><circle cx="250" cy="156" r="2.400"/><circle cx="246" cy="148" r="1.900"/><circle cx="254" cy="142" r="1.600"/></g>
     <g fill="#FFFFFF"><rect x="58" y="93" width="4" height="4"/><rect x="82" y="106" width="4" height="4"/><rect x="112" y="108" width="4" height="4"/><rect x="138" y="114" width="4" height="4"/><rect x="178" y="136" width="5" height="5"/><rect x="198" y="146" width="5" height="5"/><rect x="214" y="133" width="5" height="5"/><rect x="232" y="142" width="5" height="5"/><rect x="272" y="136" width="5" height="5"/><rect x="290" y="148" width="5" height="5"/><rect x="304" y="134" width="5" height="5"/><rect x="206" y="166" width="5" height="5"/><rect x="224" y="174" width="5" height="5"/><rect x="284" y="170" width="5" height="5"/><rect x="306" y="166" width="5" height="5"/></g>
     <g stroke="#FFFFFF" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M206 116 q6 -7 0 -14 q-6 -7 0 -14 M201 94 l5 -7 l5 6"/><path d="M236 116 q6 -7 0 -14 q-6 -7 0 -14 M231 94 l5 -7 l5 6"/><path d="M266 116 q6 -7 0 -14 q-6 -7 0 -14 M261 94 l5 -7 l5 6"/></g>
     <path d="M196 62 Q160 40 116 36 M125 30 L115 36 L124 43" stroke="#FFFFFF" stroke-width="2.400" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/>
     <ellipse cx="300" cy="158" rx="8" ry="4" fill="#F6C453"/><polygon points="307,158 313,154 313,162" fill="#F6C453"/><circle cx="296" cy="157" r="1" fill="#2B2D42"/>
     <g fill="#5C4A3A"><ellipse cx="30" cy="150" rx="9" ry="5"/><ellipse cx="74" cy="164" rx="12" ry="6"/><ellipse cx="126" cy="156" rx="8" ry="4"/><ellipse cx="46" cy="184" rx="10" ry="5"/><ellipse cx="146" cy="184" rx="11" ry="5"/></g>`,
    "#A9D6E8",
  ),
  relatedSlugs: ["why-is-the-ocean-blue", "blood-falls-antarctica", "the-deepest-place-on-earth"],
  vocabulary: [
    {
      id: "evaporate",
      term: { en: "evaporate", vi: "bay hơi" },
      explanation: {
        en: "To turn from liquid into vapor, as a puddle does in the sun.",
        vi: "Chuyển từ thể lỏng sang thể hơi, như vũng nước cạn dần dưới nắng.",
      },
    },
    {
      id: "salinity",
      term: { en: "salinity", vi: "độ mặn" },
      explanation: {
        en: "How much dissolved salt water holds. Average sea water has about 35 grams in each kilogram.",
        vi: "Lượng muối hòa tan trong nước. Nước biển trung bình có khoảng 35 gam muối trong mỗi kilôgam.",
      },
    },
    {
      id: "ion",
      term: { en: "ion", vi: "ion" },
      explanation: {
        en: "An atom or group of atoms with an electric charge. In water, salt splits into sodium and chloride ions.",
        vi: "Nguyên tử hoặc nhóm nguyên tử mang điện. Trong nước, muối ăn tách thành ion sodium (natri) và ion chloride.",
      },
    },
    {
      id: "weathering",
      term: { en: "weathering", vi: "phong hóa" },
      explanation: {
        en: "The slow breakdown of rock by water, air, temperature changes and living things.",
        vi: "Quá trình nước, không khí, sự thay đổi nhiệt độ và sinh vật từ từ phá hủy đá.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Rivers have no salt in them at all.",
      reality:
        "Rivers carry about four billion tons of dissolved salts to the ocean every year. The salt is simply spread through so much water that you can't taste it.",
    },
    vi: {
      myth: "Nước sông hoàn toàn không có muối.",
      reality:
        "Mỗi năm, các dòng sông đưa khoảng bốn tỉ tấn muối hòa tan ra biển. Lượng muối ấy tan trong quá nhiều nước nên ta không thấy mặn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: when sea water dries in the sun, what happens to the salt?",
      choices: ["It flies up with the water", "It stays behind", "It turns into sand"],
      correctIndex: 1,
      explanation: "Only the water becomes vapor. The salt stays, which is how salt farmers collect it.",
    },
    vi: {
      question: "Đoán trước: khi nước biển khô đi dưới nắng, muối sẽ ra sao?",
      choices: ["Bay lên cùng nước", "Ở lại", "Biến thành cát"],
      correctIndex: 1,
      explanation: "Chỉ có nước bốc thành hơi. Muối ở lại, nhờ thế diêm dân thu được muối.",
    },
  },
  coReadPrompts: {
    en: [
      "What does sea water taste like, and how does your skin feel after swimming?",
      "Which foods in our kitchen need salt? Where might that salt have come from?",
      "If you lived on a boat, why couldn't you drink the sea?",
    ],
    vi: [
      "Nước biển có vị thế nào? Tắm biển xong, da con thấy ra sao?",
      "Món nào trong bếp nhà mình cần muối? Muối ấy có thể đến từ đâu?",
      "Nếu sống trên thuyền, vì sao mình không uống nước biển được?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is the sea salty?",
        dek: "Rocks give the salt, rivers carry it, and the sun leaves it behind.",
        body: "Rain falls on mountains and washes over rocks. Very slowly, it picks up tiny bits of salt. There is so little that you can't taste it in a river.\n\nThe rivers run to the sea and drop off their salt. Then the sun warms the sea. Water floats up as vapor, but salt can't fly. It stays.\n\nThis has gone on for millions and millions of years. Pinch after pinch, the sea became salty.\n\nHot springs on the sea floor add some minerals too.",
        keyTakeaways: [
          "Most sea salt comes from rocks on land.",
          "Rivers carry it to the sea.",
          "The sun lifts the water away, and the salt stays.",
        ],
        didYouKnow: "If you spread all the sea's salt over the land, it would be as high as a 40-story building.",
        quiz: {
          question: "What does the sun leave behind when sea water dries?",
          choices: ["Salt", "Fish", "Sugar"],
          correctIndex: 0,
          explanation: "Water goes up into the air. Salt stays behind.",
        },
        previewQuestion: "Where did all that salt come from?",
        tryAtHome: {
          title: "Grow salt again",
          materials: ["Half a cup of warm water", "A spoon of salt", "A dark plate", "A sunny spot"],
          steps: [
            "Stir the salt into the water until you can't see it.",
            "Pour a thin layer onto the plate. Leave it in the sun.",
            "Look each day. When the water is gone, white salt sparkles on the plate.",
          ],
        },
      },
      explorer: {
        title: "A pinch at a time: how the ocean got its salt",
        dek: "Rivers deliver salts, evaporation keeps them there, and the sea floor joins in.",
        body: "Rain picks up carbon dioxide from the air, which makes it slightly acidic. When it runs over rock, it slowly breaks the rock down and carries off charged particles called ions. Rivers take them to the ocean.\n\nWhy don't rivers taste salty? Fresh rain keeps refilling them, so their salt stays spread thin. The ocean is the end of the line. Water leaves it by evaporation, but the salt remains.\n\nLiving things use up many ions, such as the calcium in shells. Sodium and chloride, the parts of table salt, are used much less, so they build up. Together they make up around 85 percent of the ocean's dissolved ions by weight.\n\nThe sea floor helps as well. Water seeps into cracks, gets heated, reacts with rock and comes back through hot vents.\n\nOn average, one kilogram of sea water holds about 35 grams of salt.",
        keyTakeaways: [
          "Slightly acidic rain frees ions from rock.",
          "Evaporation removes water but leaves salt.",
          "Sodium and chloride build up because living things use little of them.",
        ],
        didYouKnow: "The Red Sea is saltier than most seas, about 40 grams per kilogram, because so much water evaporates and few rivers flow in.",
        quiz: {
          question: "Why does so much sodium and chloride collect in the ocean?",
          choices: [
            "Fish make them inside their bodies",
            "The Moon pulls them into the sea",
            "They stay in the water very long",
          ],
          correctIndex: 2,
          explanation: "Many other ions are taken up by living things. Sodium and chloride are not used up quickly, so they mostly stay dissolved.",
        },
        previewQuestion: "If rivers feed the sea, why is only the sea salty?",
        tryAtHome: {
          title: "Float an egg on salt",
          materials: ["A tall glass", "Tap water", "A fresh raw egg", "Salt", "A tablespoon"],
          steps: [
            "Fill the glass two thirds full and gently lower the egg in. It sinks.",
            "Lift the egg out. Stir in salt, one spoon at a time, and test the egg after each spoon.",
            "Count the spoons until it floats. Salt makes water denser, so it holds the egg up.",
            "Wash your hands after touching raw egg.",
          ],
        },
      },
      adult: {
        title: "The sea as the end of the line",
        dek: "Why the ocean is salty, why it is not getting much saltier, and how people harvest it.",
        body: "Sea water averages about 35 grams of dissolved salts per kilogram. Most of it began as rock. Rainwater absorbs carbon dioxide and becomes a weak acid. It breaks minerals down and releases ions, which rivers carry to the ocean, about four billion tons of dissolved salts every year.\n\nA second supply comes from below. Sea water sinks into hot crust near mid-ocean ridges, reacts with the rock and returns through vents. The exchange runs both ways: it adds some metals and removes other elements, such as magnesium.\n\nWith so much arriving, you might expect the ocean to grow steadily saltier. It probably does not. A similar amount is thought to leave each year as sediment on the sea floor, so gains and losses roughly balance.\n\nSaltiness still varies from place to place. Heavy rain freshens the surface near the equator, and melting ice does so near the poles. In hot, dry regions evaporation wins, and the Red Sea and the Persian Gulf reach about 40 grams per kilogram.\n\nVietnamese salt farmers use the same process on purpose. In Ninh Thuận and at Sa Huỳnh in Quảng Ngãi, sea water is spread over shallow fields under strong sun. Water leaves, brine thickens and crystals form. One heavy rain can undo days of work.",
        keyTakeaways: [
          "Rock weathering supplies most sea salt, with sea-floor vents adding and removing elements.",
          "Inputs and outputs are thought to be roughly balanced today.",
          "Rain, ice melt and evaporation make some seas fresher or saltier than others.",
        ],
        didYouKnow: "About 97 percent of the water on Earth is salty, which is why fresh water deserves care.",
        quiz: {
          question: "Why is the Red Sea unusually salty?",
          choices: [
            "It is colored by a bright red salt",
            "It loses water fast to the hot air",
            "Its fish release salt all day long",
          ],
          correctIndex: 1,
          explanation: "Water evaporates quickly in the heat, and very little river water flows in to replace it.",
        },
        previewQuestion: "If rivers add salt every year, why isn't the sea getting much saltier?",
      },
      deep_dive: {
        title: "Residence time and the ocean's chemical balance",
        dek: "Sea water is not just concentrated river water. The difference shows how the ocean works.",
        body: "If you evaporated river water down to the strength of the sea, you would not get sea water. Rivers are relatively rich in calcium and bicarbonate, while the sea is dominated by chloride and sodium, with magnesium and sulfate next. The ocean is a reactor, not a bucket. What matters is how quickly each element is removed.\n\nChemists express this as residence time: the amount of an element in the ocean divided by the rate at which it arrives or leaves. One textbook gives about 87 million years for chloride and 55 million for sodium. Iron lasts only a few hundred years. Published figures vary with the assumptions used, but the contrast is robust. Calcium is drawn into shells and limestone. Sodium and chloride have few quick exits.\n\nLong residence also explains a remarkable regularity. Because the ocean mixes far faster than these ions are removed, the major ions keep nearly constant proportions almost everywhere, even where total salinity differs.\n\nThe slow exits still matter. When an arm of the sea is cut off in a dry climate, evaporation concentrates the brine. In a classic experiment, carbonate appeared when about half the water was gone, gypsum at around 20 percent remaining and halite, or rock salt, at about 10 percent. Between roughly 5.96 and 5.33 million years ago, the Mediterranean lost much of its connection to the Atlantic and vast salt deposits formed beneath it. Such episodes can lock away enough salt to affect the chemistry of the whole ocean.\n\nHydrothermal circulation adds another control. By one estimate, a volume of water equal to the entire ocean passes through these systems every 10 to 20 million years. That is quick beside the residence time of chloride, so vents help regulate elements such as magnesium.\n\nA steady state is therefore a good approximation, not a law. Fluid trapped in ancient salt crystals suggests that sea water's composition has drifted over geological time, following changes in volcanism, weathering and life.",
        keyTakeaways: [
          "Residence time, not supply alone, decides which ions dominate sea water.",
          "Fast mixing keeps the major ions in nearly constant proportions.",
          "Isolated basins can turn sea water into thick beds of gypsum and halite.",
        ],
        didYouKnow: "Sea water contains gold, but one study found only about 1 gram in every 100 million tonnes of Atlantic and North Pacific water.",
        quiz: {
          question: "In what order do minerals appear as sea water evaporates?",
          choices: [
            "Carbonate, then gypsum, then halite",
            "Halite, then gypsum, then carbonate",
            "All at the same moment",
          ],
          correctIndex: 0,
          explanation: "The least soluble minerals come out first. Halite waits until only about a tenth of the water is left.",
        },
        previewQuestion: "Why isn't the ocean simply concentrated river water?",
        openQuestions: [
          "How salty was the ocean when life first appeared?",
          "How much have changes in sea-floor spreading altered the chemistry of sea water?",
          "How will shifts in rain, melting ice and evaporation change the pattern of ocean salinity?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao nước biển mặn?",
        dek: "Đá cho muối, sông chở muối, còn nắng để muối ở lại.",
        body: "Mưa rơi xuống núi và chảy qua những tảng đá. Thật chậm, nước mang theo từng chút muối tí xíu. Muối ít đến nỗi nước sông chẳng có vị mặn.\n\nSông chảy ra biển và mang muối theo. Rồi nắng sưởi ấm mặt biển. Nước bay lên thành hơi, nhưng muối không biết bay. Muối ở lại.\n\nChuyện này lặp đi lặp lại suốt hàng triệu, hàng triệu năm. Từng nhúm, từng nhúm một, biển trở nên mặn.\n\nNhững suối nóng dưới đáy biển cũng góp thêm một ít chất khoáng.",
        keyTakeaways: [
          "Phần lớn muối trong biển đến từ đá trên đất liền.",
          "Các dòng sông chở muối ra biển.",
          "Nắng làm nước bay đi, còn muối ở lại.",
        ],
        didYouKnow: "Nếu rải hết muối của biển lên mặt đất, lớp muối sẽ cao bằng tòa nhà 40 tầng.",
        quiz: {
          question: "Khi nước biển khô đi, nắng để lại thứ gì?",
          choices: ["Muối", "Cá", "Đường"],
          correctIndex: 0,
          explanation: "Nước bay vào không khí. Muối thì ở lại.",
        },
        previewQuestion: "Bao nhiêu muối ấy từ đâu ra nhỉ?",
        tryAtHome: {
          title: "Gọi muối trở lại",
          materials: ["Nửa cốc nước ấm", "Một thìa muối", "Một cái đĩa sẫm màu", "Một chỗ có nắng"],
          steps: [
            "Khuấy muối vào nước đến khi không nhìn thấy muối nữa.",
            "Đổ một lớp mỏng ra đĩa rồi để ngoài nắng.",
            "Mỗi ngày ra xem một lần. Khi nước cạn hết, muối trắng lấp lánh hiện ra trên đĩa.",
          ],
        },
      },
      explorer: {
        title: "Mỗi lần một nhúm: biển đã mặn lên như thế nào?",
        dek: "Sông mang muối đến, sự bay hơi giữ muối lại, và đáy biển cũng góp phần.",
        body: "Nước mưa hòa tan khí carbon dioxide trong không khí nên hơi có tính acid. Khi chảy qua đá, nước mưa phá hủy đá rất chậm và mang theo những hạt mang điện gọi là ion. Các dòng sông đưa chúng ra biển.\n\nVì sao nước sông không mặn? Vì mưa liên tục bổ sung nước ngọt, nên muối trong sông luôn loãng. Còn biển là trạm cuối cùng. Nước rời biển bằng cách bay hơi, nhưng muối thì ở lại.\n\nSinh vật dùng nhiều loại ion, chẳng hạn calcium để làm vỏ. Sodium và chloride, hai thành phần của muối ăn, được dùng ít hơn nhiều nên tích tụ dần. Hai loại này chiếm khoảng 85 phần trăm khối lượng ion hòa tan trong biển.\n\nĐáy biển cũng góp sức. Nước ngấm vào các khe nứt, bị đun nóng, phản ứng với đá rồi phun trở lại qua các miệng phun nóng.\n\nTrung bình, một kilôgam nước biển có khoảng 35 gam muối.",
        keyTakeaways: [
          "Nước mưa hơi có tính acid nên tách được ion ra khỏi đá.",
          "Bay hơi lấy nước đi nhưng để muối lại.",
          "Sodium và chloride tích tụ vì sinh vật dùng ít.",
        ],
        didYouKnow: "Biển Đỏ mặn hơn hầu hết các biển, khoảng 40 gam mỗi kilôgam nước, vì nước bay hơi rất nhiều mà ít sông đổ vào.",
        quiz: {
          question: "Vì sao có nhiều sodium và chloride trong biển đến thế?",
          choices: [
            "Vì cá tạo ra chúng trong cơ thể",
            "Vì Mặt Trăng hút chúng về biển",
            "Vì chúng ở lại trong nước rất lâu",
          ],
          correctIndex: 2,
          explanation: "Nhiều loại ion khác được sinh vật hấp thụ. Sodium và chloride ít bị dùng hết nên phần lớn vẫn tan trong nước.",
        },
        previewQuestion: "Sông đổ ra biển, vậy sao chỉ có biển mặn?",
        tryAtHome: {
          title: "Làm quả trứng nổi nhờ muối",
          materials: ["Một cốc cao", "Nước máy", "Một quả trứng gà sống còn mới", "Muối", "Một thìa canh"],
          steps: [
            "Rót nước đầy hai phần ba cốc rồi nhẹ nhàng thả trứng vào. Trứng chìm.",
            "Vớt trứng ra. Khuấy thêm từng thìa muối, sau mỗi thìa lại thử thả trứng.",
            "Đếm xem cần mấy thìa thì trứng nổi. Muối làm khối lượng riêng của nước tăng nên nâng được trứng.",
            "Nhớ rửa tay sau khi chạm vào trứng sống.",
          ],
        },
      },
      adult: {
        title: "Biển, trạm cuối của những dòng sông",
        dek: "Vì sao biển mặn, vì sao biển không mặn thêm bao nhiêu, và con người thu muối ra sao.",
        body: "Trung bình mỗi kilôgam nước biển chứa khoảng 35 gam muối hòa tan. Phần lớn lượng muối này bắt nguồn từ đá. Nước mưa hấp thụ khí carbon dioxide và trở thành acid yếu. Nó phá hủy khoáng vật, giải phóng các ion, rồi sông đưa chúng ra biển, khoảng bốn tỉ tấn muối hòa tan mỗi năm.\n\nNguồn thứ hai đến từ bên dưới. Nước biển ngấm vào lớp vỏ nóng gần các sống núi giữa đại dương, phản ứng với đá rồi trở lại qua các miệng phun. Sự trao đổi diễn ra theo cả hai chiều: thêm một số kim loại, đồng thời lấy đi những nguyên tố khác như magnesium.\n\nMuối đổ về nhiều như vậy, ta dễ nghĩ biển cứ mặn dần lên. Có lẽ không phải thế. Mỗi năm, một lượng muối tương đương được cho là lắng xuống thành trầm tích dưới đáy biển, nên phần thêm vào và phần mất đi gần như cân bằng.\n\nDù vậy, độ mặn vẫn khác nhau giữa các vùng. Mưa nhiều làm nước mặt gần xích đạo nhạt bớt, băng tan cũng làm nhạt nước ở gần hai cực. Ở những vùng nóng và khô, sự bay hơi thắng thế, khiến Biển Đỏ và vịnh Ba Tư đạt khoảng 40 gam mỗi kilôgam nước.\n\nDiêm dân Việt Nam tận dụng chính quá trình ấy. Ở Khánh Hòa (vùng Ninh Thuận cũ) và Sa Huỳnh (Quảng Ngãi), nước biển được dẫn vào những ruộng cạn dưới nắng gắt. Nước bay đi, nước mặn đậm dần rồi muối kết tinh. Chỉ một trận mưa lớn cũng có thể xóa sạch công sức nhiều ngày.",
        keyTakeaways: [
          "Phong hóa đá cung cấp phần lớn muối, còn miệng phun đáy biển vừa thêm vừa bớt các nguyên tố.",
          "Ngày nay, lượng muối vào và ra được cho là gần cân bằng.",
          "Mưa, băng tan và sự bay hơi khiến nơi thì nhạt hơn, nơi thì mặn hơn.",
        ],
        didYouKnow: "Khoảng 97 phần trăm nước trên Trái Đất là nước mặn, vì thế nước ngọt rất đáng được giữ gìn.",
        quiz: {
          question: "Vì sao Biển Đỏ mặn khác thường?",
          choices: [
            "Vì dưới đáy có loại muối màu đỏ",
            "Vì nước ở đó bay hơi rất mạnh",
            "Vì cá ở đó thải ra muối suốt ngày",
          ],
          correctIndex: 1,
          explanation: "Trời nóng làm nước bay hơi nhanh, trong khi có rất ít nước ngọt chảy vào bù lại.",
        },
        previewQuestion: "Năm nào sông cũng mang thêm muối, vậy sao biển không mặn lên nhiều?",
      },
      deep_dive: {
        title: "Thời gian lưu và sự cân bằng hóa học của đại dương",
        dek: "Nước biển không chỉ là nước sông cô đặc. Sự khác biệt ấy cho thấy đại dương vận hành ra sao.",
        body: "Nếu cô nước sông cho đến khi mặn bằng nước biển, bạn sẽ không thu được nước biển. Nước sông tương đối giàu calcium và bicarbonate, còn nước biển chủ yếu là chloride và sodium, kế đến là magnesium và sulfate. Đại dương giống một bình phản ứng hơn là một cái xô. Điều quan trọng là mỗi nguyên tố bị lấy đi nhanh đến mức nào.\n\nCác nhà hóa học diễn tả điều này bằng thời gian lưu: lượng của một nguyên tố trong đại dương chia cho tốc độ nó đi vào hoặc đi ra. Một giáo trình đưa ra con số khoảng 87 triệu năm với chloride và 55 triệu năm với sodium. Sắt chỉ ở lại vài trăm năm. Các con số được công bố khác nhau tùy theo giả định, nhưng sự tương phản thì rất rõ. Calcium bị lấy đi để tạo vỏ sinh vật và đá vôi. Sodium và chloride có rất ít lối thoát nhanh.\n\nThời gian lưu dài cũng giải thích một quy luật đáng chú ý. Vì đại dương trộn đều nhanh hơn rất nhiều so với tốc độ các ion này bị lấy đi, tỉ lệ giữa các ion chính gần như không đổi ở hầu hết mọi nơi, kể cả khi độ mặn tổng cộng khác nhau.\n\nNhững lối thoát chậm vẫn quan trọng. Khi một nhánh biển bị cắt rời trong khí hậu khô, sự bay hơi làm nước mặn đậm đặc dần. Trong một thí nghiệm kinh điển, carbonate xuất hiện khi khoảng một nửa lượng nước đã mất, thạch cao khi còn khoảng 20 phần trăm, và halit, tức muối mỏ, khi còn khoảng 10 phần trăm. Trong khoảng từ 5,96 đến 5,33 triệu năm trước, Địa Trung Hải mất phần lớn sự thông thương với Đại Tây Dương, và những lớp muối khổng lồ hình thành dưới đáy. Các sự kiện như vậy có thể giữ lại lượng muối đủ lớn để ảnh hưởng đến thành phần hóa học của cả đại dương.\n\nSự tuần hoàn thủy nhiệt là một cơ chế điều chỉnh khác. Theo một ước tính, cứ 10 đến 20 triệu năm, một thể tích nước bằng toàn bộ đại dương lại chảy qua các hệ thống này. Như vậy là nhanh so với thời gian lưu của chloride, nên các miệng phun góp phần điều hòa những nguyên tố như magnesium.\n\nVì thế, trạng thái cân bằng là một cách mô tả gần đúng, không phải định luật. Chất lỏng bị nhốt trong các tinh thể muối cổ cho thấy thành phần nước biển đã thay đổi từ từ qua các thời kỳ địa chất, theo những biến đổi của núi lửa, phong hóa và sự sống.",
        keyTakeaways: [
          "Thời gian lưu, chứ không chỉ nguồn cung, quyết định ion nào chiếm ưu thế trong nước biển.",
          "Đại dương trộn nhanh nên tỉ lệ các ion chính gần như không đổi.",
          "Những vùng biển bị cô lập có thể biến nước biển thành các lớp thạch cao và halit dày.",
        ],
        didYouKnow: "Trong nước biển có vàng, nhưng một nghiên cứu ở Đại Tây Dương và Bắc Thái Bình Dương cho thấy cứ 100 triệu tấn nước chỉ có khoảng 1 gam.",
        quiz: {
          question: "Khi nước biển bay hơi, các khoáng vật xuất hiện theo thứ tự nào?",
          choices: [
            "Carbonate, rồi thạch cao, rồi halit",
            "Halit, rồi thạch cao, rồi carbonate",
            "Tất cả cùng một lúc",
          ],
          correctIndex: 0,
          explanation: "Khoáng vật khó tan nhất tách ra trước. Halit chỉ xuất hiện khi còn khoảng một phần mười lượng nước.",
        },
        previewQuestion: "Vì sao đại dương không đơn giản là nước sông cô đặc?",
        openQuestions: [
          "Khi sự sống mới xuất hiện, biển mặn đến mức nào?",
          "Sự thay đổi trong quá trình tách giãn đáy biển đã làm biến đổi hóa học nước biển bao nhiêu?",
          "Khi mưa, băng tan và sự bay hơi thay đổi, độ mặn của các vùng biển sẽ thay đổi ra sao?",
        ],
      },
    },
  },
});
