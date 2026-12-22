import { defineCoreTopic, svg } from "../define.ts";

export const romanConcrete = defineCoreTopic({
  slug: "roman-concrete",
  category: "history",
  illustrationSvg: svg(
    `<defs><linearGradient id="roman-concrete-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC9E6"/><stop offset="1" stop-color="#FBE3BD"/></linearGradient><clipPath id="roman-concrete-lens"><circle cx="236" cy="100" r="47"/></clipPath></defs>
     <rect width="320" height="120" fill="url(#roman-concrete-sky)"/><circle cx="286" cy="26" r="13" fill="#FFD166"/><circle cx="286" cy="26" r="20" fill="#FFD166" opacity=".3"/>
     <path d="M150 104 L196 44 L214 44 L262 104 Z" fill="#9A8296"/><path d="M190 52 L196 44 H214 L221 53 L212 50 L205 58 L199 50 Z" fill="#C45C4A"/><path d="M204 44 Q188 30 204 20 Q200 4 222 8 Q242 2 244 16 Q254 28 236 32 Q222 30 212 44 Z" fill="#B9AFC0" opacity=".85"/>
     <rect y="98" width="320" height="102" fill="#2F8FB3"/><path d="M0 124 H320 V200 H0 Z" fill="#1F6E92"/><path d="M0 162 H320 V200 H0 Z" fill="#185873"/>
     <path d="M4 108 q6 -4 12 0 t12 0 M26 118 q6 -4 12 0 t12 0 M286 112 q6 -4 12 0 t12 0" stroke="#BDE8F2" stroke-width="2" fill="none" stroke-linecap="round"/>
     <path d="M0 186 Q40 178 82 186 H172 Q240 178 320 188 V200 H0 Z" fill="#C2A36B"/>
     <path d="M76 88 H170 L174 200 H72 Z" fill="#C9B8A0"/><path d="M96.4 115.8 L89.9 119.4 L84 113.4 L87.7 107.5 L93.8 104.9 L100.5 110.4Z" fill="#8C6F5A"/><path d="M119 106.6 L113 108 L111.3 103.1 L115.7 99.6 L120.3 102.2Z" fill="#A67B5B"/><path d="M152.7 112.4 L146.1 116.9 L139.3 112.9 L139.1 107.1 L145.9 104.5 L151.5 107.6Z" fill="#7A6A60"/><path d="M104.7 137.5 L98 138.5 L93.3 133.9 L97.8 128.8 L104.7 131.3Z" fill="#7A6A60"/><path d="M132.2 129.9 L127.1 132.7 L120.6 132 L119.8 125.2 L125.2 120.9 L132.4 124.2Z" fill="#A67B5B"/><path d="M97.4 162.8 L89.4 164.1 L85.5 159.6 L87.2 153.1 L94.7 152.6 L98.3 156.8Z" fill="#B5654A"/><path d="M120.4 153.8 L114.3 157.5 L106.7 154.1 L110.1 147.6 L117.7 148Z" fill="#A67B5B"/><path d="M142 152 L137.3 154.7 L131.2 153 L130.5 148.3 L134.8 144.1 L140.2 147.4Z" fill="#A67B5B"/><path d="M108.9 178.1 L103.9 182.7 L95.9 181.4 L97.9 175.2 L104.5 172.8Z" fill="#8C6F5A"/><path d="M130.6 178.3 L125.1 181.4 L119.6 176.6 L123.2 172.2 L129.8 172.2Z" fill="#B5654A"/><path d="M154 188.1 L147.8 189.1 L142.7 183.3 L148.5 178.9 L155.9 181Z" fill="#8C6F5A"/><path d="M162.4 136.1 L158.1 138.5 L153.1 136 L153.7 132.1 L157.9 129.7 L162 132Z" fill="#7A6A60"/><g fill="#FFFDF6"><circle cx="106" cy="118" r="3"/><circle cx="134" cy="116" r="3.5"/><circle cx="112" cy="166" r="3"/><circle cx="90" cy="142" r="2.5"/><circle cx="142" cy="168" r="3"/><circle cx="156" cy="160" r="2.5"/><circle cx="152" cy="96" r="2"/></g><path d="M76 88 L73 172 L72 200 H78 L82 88 Z" fill="#A89078"/>
     <path d="M170 100 L160 106 L164 116 L148 122 L154 132 L140 140 L144 150" stroke="#2F6E8A" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M170 100 L160 106 L164 116 L148 122 L154 132 L140 140 L144 150" stroke="#E6FBFF" stroke-width="3" fill="none" stroke-linejoin="round"/>
     <path d="M70 80 H176 V90 H70 Z" fill="#E8D7C3"/>
     <g><path d="M80 44 H142 V80 H80 Z" fill="#EFE0C8"/><path d="M76 40 H146 V46 H76 Z" fill="#D9C3A2"/><path d="M82 40 Q84 12 111 12 Q138 12 140 40 Z" fill="#C9764E"/><path d="M111 12 V40 M96 16 Q90 26 90 40 M126 16 Q132 26 132 40" stroke="#A85A38" stroke-width="1.500" fill="none"/><path d="M86 80 V62 a7 7 0 0 1 14 0 V80 Z M104 80 V62 a7 7 0 0 1 14 0 V80 Z M122 80 V62 a7 7 0 0 1 14 0 V80 Z" fill="#8C6A50"/></g>
     <g transform="translate(158 80)"><path d="M-3 -9 V0 M3 -9 V0" stroke="#D9A06F" stroke-width="3.500" stroke-linecap="round"/><path d="M-6 -7 Q-6 -21 0 -21 Q6 -21 6 -7 Z" fill="#FFFDF6"/><path d="M-4 -20 L5 -8" stroke="#C4523F" stroke-width="3"/><path d="M5 -17 L13 -24" stroke="#D9A06F" stroke-width="3.500" stroke-linecap="round"/><circle cy="-26" r="6" fill="#D9A06F"/><path d="M-6 -26 Q-7 -34 0 -33.500 Q7 -34 6 -26 Q2 -30 -6 -26 Z" fill="#3A2418"/><circle cx="3" cy="-25" r="1" fill="#2B1B17"/></g>
     <g transform="translate(32 104)"><path d="M-26 -6 H24 Q28 -10 28 -16 Q34 -4 22 6 H-18 Q-26 4 -26 -6 Z" fill="#8A4B2A"/><path d="M-22 -2 H22" stroke="#F2CC8F" stroke-width="2"/><path d="M0 -6 V-50" stroke="#5A3A24" stroke-width="2.500"/><path d="M-19 -46 H19 Q14 -28 19 -14 H-19 Q-14 -28 -19 -46 Z" fill="#FFF6E3"/><path d="M-7 -46 Q-4 -28 -7 -14 M7 -46 Q10 -28 7 -14" stroke="#E07A5F" stroke-width="4" fill="none"/><path d="M-14 2 l-5 9 M-4 2 l-5 9 M6 2 l-5 9 M16 2 l-5 9" stroke="#5A3A24" stroke-width="2" stroke-linecap="round"/></g>
     <path d="M176 104 Q196 98 190 84 Q184 76 176 82 Q206 62 222 108 Z" fill="#BDE8F2"/><path d="M176 94 q8 -2 8 -8 M178 78 l5 -7 M187 72 l3 -7" stroke="#fff" stroke-width="2.500" fill="none" stroke-linecap="round"/>
     <path d="M164 116 L200 72 M150 138 L204 134" stroke="#FFFDF6" stroke-width="2" stroke-dasharray="3 4"/>
     <circle cx="236" cy="100" r="47" fill="#C9B8A0"/><g clip-path="url(#roman-concrete-lens)"><path d="M204 50 L216 74 L208 88 L220 106 L214 122 L234 150 L262 150 L252 128 L260 112 L244 94 L250 78 L234 50 Z" fill="#2F6E8A"/>
     <path d="M189 84 l12 -5 l8 9 l-6 12 l-13 -2 Z M262 74 l12 -6 l12 9 l-8 14 l-14 -4 Z M196 118 l11 2 l4 11 l-12 5 Z" fill="#8C6F5A"/><circle cx="266" cy="112" r="10" fill="#FFFDF6"/><path d="M259 108 l6 3 M268 106 l3 6" stroke="#DCD2BF" stroke-width="1.500"/><g fill="#FFFDF6"><circle cx="253" cy="112" r="2"/><circle cx="250" cy="105" r="1.500"/><circle cx="254" cy="120" r="1.500"/></g><path d="M207.9 77.6 L222.8 72.2 L229 74.2 L225.6 79.7 L210.6 85.1Z" fill="#F1FDFF"/><path d="M213 80 L229 74.2 L225.6 79.7 L210.6 85.1Z" fill="#6CC6DB" opacity=".6"/><path d="M207.9 87.3 L226.9 91.3 L232.5 96.6 L225.2 99.1 L206.3 95.1Z" fill="#BDEFF7"/><path d="M211 92 L232.5 96.6 L225.2 99.1 L206.3 95.1Z" fill="#6CC6DB" opacity=".6"/><path d="M213.3 100.9 L233.6 96.6 L241.5 99 L235.3 104.4 L214.9 108.7Z" fill="#F1FDFF"/><path d="M218 104 L241.5 99 L235.3 104.4 L214.9 108.7Z" fill="#6CC6DB" opacity=".6"/><path d="M213.1 110.7 L229.4 118.3 L233.1 124.5 L226 125.5 L209.7 117.9Z" fill="#BDEFF7"/><path d="M215 116 L233.1 124.5 L226 125.5 L209.7 117.9Z" fill="#6CC6DB" opacity=".6"/><path d="M214.5 120.6 L235.1 117.7 L242.8 120.7 L236.2 125.6 L215.6 128.5Z" fill="#F1FDFF"/><path d="M219 124 L242.8 120.7 L236.2 125.6 L215.6 128.5Z" fill="#6CC6DB" opacity=".6"/><path d="M219.7 134.1 L236 126.5 L243.1 127.5 L239.4 133.7 L223.1 141.3Z" fill="#BDEFF7"/><path d="M225 136 L243.1 127.5 L239.4 133.7 L223.1 141.3Z" fill="#6CC6DB" opacity=".6"/><path d="M253.6 83.2 L238.7 85.9 L233.2 82.8 L237.3 78 L252.2 75.4Z" fill="#BDEFF7"/><path d="M249 80 L233.2 82.8 L237.3 78 L252.2 75.4Z" fill="#6CC6DB" opacity=".6"/><path d="M248.4 99.1 L233.4 93.7 L230 88.2 L236.2 86.2 L251.1 91.6Z" fill="#F1FDFF"/><path d="M246 94 L230 88.2 L236.2 86.2 L251.1 91.6Z" fill="#6CC6DB" opacity=".6"/><path d="M257.9 105.8 L240.5 110.5 L233.7 108.2 L238.4 102.8 L255.8 98.1Z" fill="#BDEFF7"/><path d="M253 103 L233.7 108.2 L238.4 102.8 L255.8 98.1Z" fill="#6CC6DB" opacity=".6"/><path d="M261.6 117.3 L242.3 115.6 L236.1 111.1 L243 107.7 L262.3 109.4Z" fill="#F1FDFF"/><path d="M258 113 L236.1 111.1 L243 107.7 L262.3 109.4Z" fill="#6CC6DB" opacity=".6"/><path d="M257.6 128.2 L241.3 131.1 L235.3 128.1 L239.9 123.2 L256.2 120.4Z" fill="#BDEFF7"/><path d="M253 125 L235.3 128.1 L239.9 123.2 L256.2 120.4Z" fill="#6CC6DB" opacity=".6"/><path d="M258.4 140.1 L242.8 134.4 L239.1 128.8 L245.5 126.9 L261.1 132.6Z" fill="#F1FDFF"/><path d="M256 135 L239.1 128.8 L245.5 126.9 L261.1 132.6Z" fill="#6CC6DB" opacity=".6"/><path d="M226.9 148.4 L233.5 130.2 L239.5 125.3 L241 132.9 L234.4 151.1Z" fill="#BDEFF7"/><path d="M232 146 L239.5 125.3 L241 132.9 L234.4 151.1Z" fill="#6CC6DB" opacity=".6"/><path d="M240.8 152.6 L237.1 132.1 L239.8 124.4 L245 130.8 L248.6 151.2Z" fill="#F1FDFF"/><path d="M244 148 L239.8 124.4 L245 130.8 L248.6 151.2Z" fill="#6CC6DB" opacity=".6"/></g>
     <circle cx="236" cy="100" r="47" fill="none" stroke="#FFFDF6" stroke-width="4"/>`,
    "#EFE6D6",
  ),
  content: {
    en: {
      kids: {
        title: "Why does Roman concrete last so long?",
        dek: "Roman builders mixed ash, lime, and rock into a stone that heals.",
        body: "The Romans built harbors, domes, and walls that still stand after 2,000 years. Their concrete used volcanic ash, lime, water, and chunks of rock.\n\nWhen cracks let in water, the mix can grow new minerals that fill the gaps. Many modern walls hide steel bars inside. Near the sea the bars can rust, swell, and crack the concrete. Roman recipes were different, and that difference is why some ruins refuse to fall down.",
        keyTakeaways: [
          "Roman concrete used volcanic ash and lime.",
          "Water can help some Roman mixes heal cracks.",
          "Harbors and buildings made this way still survive.",
        ],
        didYouKnow: "The Pantheon's concrete dome in Rome is still the world's largest unreinforced concrete dome.",
        quiz: {
          question: "What special ingredient helped Roman concrete?",
          choices: ["Plastic bags", "Volcanic ash", "Iron nails only"],
          correctIndex: 1,
          explanation: "Volcanic ash, especially pozzolana, gave Roman concrete its lasting chemistry.",
        },
      },
      explorer: {
        title: "The secret life of Roman concrete",
        dek: "Pozzolanic reactions and lime clasts that keep repairing the stone.",
        body: "Roman marine concrete mixed lime with volcanic ash called pozzolana, then packed in volcanic rock. Seawater triggered reactions that grew aluminous tobermorite and phillipsite, minerals that strengthen the material over time.\n\nResearchers also found white chunks called lime clasts. For years people thought they were mixing mistakes. New work suggests the Romans used hot mixing with quicklime. The leftover lime clasts can dissolve later and recrystallize in cracks, a self-healing trick.\n\nModern Portland cement is strong and fast, but steel reinforcement can rust. Roman harbors had no steel. Their chemistry and the sea itself helped them endure.",
        keyTakeaways: [
          "Pozzolana plus lime creates durable binding minerals.",
          "Seawater helped marine concrete gain strength.",
          "Lime clasts may give Roman concrete a self-healing path.",
        ],
        didYouKnow: "Roman harbor concrete can keep getting stronger for centuries underwater.",
        quiz: {
          question: "What are lime clasts in Roman concrete?",
          choices: [
            "Decorative glass beads",
            "White lime chunks that may help heal cracks",
            "Fossil shells used as writing tablets",
          ],
          correctIndex: 1,
          explanation: "Lime clasts are leftover lime pieces that can dissolve and fill cracks later.",
        },
      },
      adult: {
        title: "Why Roman concrete endures",
        dek: "Pozzolanic chemistry, seawater minerals, and hot-mixed lime that repairs cracks.",
        body: "Roman builders did not have Portland cement. They used a lime-pozzolan binder. In seawater, lime and volcanic ash react to form C-A-S-H gel and crystalline phases such as Al-tobermorite. Those minerals grow in pores and lock the aggregate together. The result is a rock-like mass that resists wave attack.\n\nA 2023 study argued that hot mixing with quicklime left reactive lime clasts. When a crack admits water, those clasts can dissolve and precipitate calcium carbonate, sealing the damage. That mechanism helps explain why some walls survive despite cracking.\n\nThe lesson is not that Roman concrete is universally stronger than modern concrete. It is that durability depends on chemistry, exposure, and design life. Romans optimized for centuries in aggressive environments. Modern mixes often optimize for early strength and speed.",
        keyTakeaways: [
          "Marine Roman concrete grows strength-giving minerals in seawater.",
          "Hot mixing may create lime clasts that enable self-healing.",
          "Durability and early strength are different engineering goals.",
        ],
        didYouKnow: "Vitruvius described pozzolana concrete in De architectura more than 2,000 years ago.",
        quiz: {
          question: "What did the 2023 hot-mixing study emphasize?",
          choices: [
            "Romans used steel rebar",
            "Quicklime hot mixing left clasts that can help heal cracks",
            "Roman concrete never cracks",
          ],
          correctIndex: 1,
          explanation: "Hot-mixed quicklime can leave reactive clasts that later fill cracks with new mineral.",
        },
      },
      deep_dive: {
        title: "Roman cementitious systems at the mineral scale",
        dek: "From pozzolanic gels to Al-tobermorite, phillipsite, and lime-clast healing.",
        body: "The Roman marine mix is a long-lived geochemical reactor. Quicklime or slaked lime meets alkali-rich volcanic ash. Dissolved silica and alumina form amorphous C-A-S-H. Over years to centuries, interfacial zones grow Al-tobermorite plates and phillipsite, especially in seawater-facing mortars. Those crystals reduce permeability and add toughness.\n\nLime clasts, once dismissed as poor mixing, show rims and internal fabrics consistent with high-temperature processing of quicklime. Their high surface area makes them reservoirs of calcium. Fracture plus water can mobilize that calcium and precipitate calcite along cracks. Laboratory reproductions of hot mixing recreate similar clasts and healing behavior.\n\nNot every Roman structure used the marine recipe. Inland walls used different aggregates and curing. Survival bias also matters: we study the successes. Still, the mineral evidence overturns the idea that Roman concrete endured only because it was massive. Chemistry did real work, and modern researchers now mine that chemistry for lower-carbon, longer-lived binders.",
        keyTakeaways: [
          "Seawater drives long-term growth of Al-tobermorite and related phases.",
          "Lime clasts are evidence of hot mixing and a healing reservoir.",
          "Roman durability is chemical and environmental, not only a matter of thickness.",
        ],
        didYouKnow: "Drill cores from Roman harbors show minerals that grew after the concrete was placed.",
        quiz: {
          question: "Which mineral pair is characteristic of long-cured Roman marine concrete?",
          choices: [
            "Halite and quartz sand only",
            "Al-tobermorite and phillipsite",
            "Diamond and graphite",
          ],
          correctIndex: 1,
          explanation: "Al-tobermorite and phillipsite commonly grow in Roman seawater concrete over time.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao bê tông La Mã bền lâu đến vậy?",
        dek: "Thợ xây La Mã trộn tro núi lửa, vôi và đá thành một loại đá biết tự lành.",
        body: "Người La Mã xây bến cảng, mái vòm và những bức tường mà 2.000 năm sau vẫn còn đứng. Bê tông của họ làm từ tro núi lửa, vôi, nước và đá cục.\n\nKhi nước lọt vào vết nứt, khoáng mới có thể mọc lên và lấp kín chỗ hở. Nhiều bức tường ngày nay có thanh thép giấu bên trong. Ở gần biển, thép có thể bị gỉ, phồng lên và làm nứt bê tông. Công thức của người La Mã thì khác. Nhờ vậy, một số công trình cổ mãi không chịu đổ.",
        keyTakeaways: [
          "Bê tông La Mã dùng tro núi lửa và vôi.",
          "Nước có thể giúp một số loại bê tông La Mã tự lành vết nứt.",
          "Bến cảng và công trình làm theo cách này nay vẫn còn.",
        ],
        didYouKnow: "Đền Pantheon ở Rome vẫn có mái vòm bê tông không cốt thép lớn nhất thế giới.",
        quiz: {
          question: "Thành phần đặc biệt nào giúp bê tông La Mã bền?",
          choices: ["Túi nhựa", "Tro núi lửa", "Chỉ có đinh sắt"],
          correctIndex: 1,
          explanation: "Tro núi lửa, nhất là loại gọi là pozzolana, giúp bê tông La Mã bền lâu.",
        },
      },
      explorer: {
        title: "Cuộc sống bí mật của bê tông La Mã",
        dek: "Tro núi lửa và những cục vôi trắng giúp khối đá tự sửa chữa mãi.",
        body: "Để làm bê tông dưới biển, người La Mã trộn vôi với một loại tro núi lửa gọi là pozzolana, rồi cho thêm đá núi lửa. Nước biển làm hỗn hợp phản ứng và mọc ra những khoáng mới là phillipsite và tobermorite chứa nhôm. Chúng khiến bê tông chắc dần theo thời gian.\n\nCác nhà nghiên cứu còn thấy trong bê tông những cục trắng, gọi là hạt vôi sót (lime clast). Suốt nhiều năm, người ta nghĩ đó là lỗi khi trộn. Nghiên cứu mới cho thấy có lẽ người La Mã đã trộn nóng với vôi sống. Về sau, những cục vôi còn lại có thể tan ra rồi kết tinh lại trong vết nứt. Đó là mẹo giúp bê tông tự lành.\n\nXi măng Portland ngày nay rất chắc và đông cứng nhanh, nhưng cốt thép bên trong có thể bị gỉ. Bến cảng La Mã không dùng thép. Thành phần hóa học và chính nước biển đã giúp chúng đứng vững.",
        keyTakeaways: [
          "Vôi và tro pozzolana tạo ra khoáng kết dính rất bền.",
          "Nước biển giúp bê tông bến cảng chắc thêm.",
          "Những cục vôi có thể giúp bê tông La Mã tự lành.",
        ],
        didYouKnow: "Nằm dưới nước, bê tông bến cảng La Mã có thể chắc thêm suốt hàng trăm năm.",
        quiz: {
          question: "Hạt vôi sót (lime clast) trong bê tông La Mã là gì?",
          choices: [
            "Hạt thủy tinh để trang trí",
            "Cục vôi trắng có thể giúp vết nứt lành lại",
            "Vỏ sò hóa thạch dùng làm bảng viết",
          ],
          correctIndex: 1,
          explanation: "Đó là những mẩu vôi còn sót lại. Sau này chúng có thể tan ra và lấp vết nứt.",
        },
      },
      adult: {
        title: "Vì sao bê tông La Mã bền",
        dek: "Phản ứng giữa vôi và tro núi lửa, khoáng mọc trong nước biển, và vôi trộn nóng giúp vá vết nứt.",
        body: "Thợ xây La Mã không có xi măng Portland. Chất kết dính của họ là vôi trộn với tro núi lửa (pozzolan). Trong nước biển, hai thứ phản ứng với nhau, tạo ra gel C-A-S-H và các tinh thể như Al-tobermorite. Khoáng mọc trong những lỗ rỗng và gắn chặt các cục đá. Kết quả là một khối rắn như đá, chịu được sóng đánh.\n\nMột nghiên cứu năm 2023 cho rằng việc trộn nóng với vôi sống đã để lại những cục vôi còn phản ứng được. Khi nước lọt vào vết nứt, chúng có thể tan ra, kết tủa thành calcium carbonate và bịt kín chỗ hỏng. Điều đó góp phần giải thích vì sao một số bức tường bị nứt mà vẫn đứng vững.\n\nKhông nên hiểu rằng bê tông La Mã lúc nào cũng chắc hơn bê tông hiện đại. Điều rút ra là độ bền phụ thuộc vào thành phần hóa học, môi trường và tuổi thọ mà người ta dự tính. Người La Mã nhắm tới những công trình đứng được hàng trăm năm ở nơi khắc nghiệt. Bê tông ngày nay thường ưu tiên làm nhanh và chắc sớm.",
        keyTakeaways: [
          "Trong nước biển, bê tông La Mã mọc thêm khoáng giúp nó chắc hơn.",
          "Trộn nóng có thể để lại những cục vôi giúp bê tông tự lành.",
          "Bền lâu và chắc sớm là hai mục tiêu kỹ thuật khác nhau.",
        ],
        didYouKnow: "Hơn 2.000 năm trước, Vitruvius đã mô tả bê tông pozzolana trong bộ sách De architectura.",
        quiz: {
          question: "Nghiên cứu năm 2023 về cách trộn nóng nhấn mạnh điều gì?",
          choices: [
            "Người La Mã dùng cốt thép",
            "Trộn nóng với vôi sống để lại những cục vôi có thể giúp vết nứt lành lại",
            "Bê tông La Mã không bao giờ nứt",
          ],
          correctIndex: 1,
          explanation: "Trộn nóng với vôi sống có thể để lại những cục vôi còn phản ứng được, sau này tạo khoáng mới lấp vết nứt.",
        },
      },
      deep_dive: {
        title: "Chất kết dính La Mã nhìn ở cấp độ khoáng vật",
        dek: "Từ gel pozzolan đến Al-tobermorite, phillipsite và những cục vôi giúp bê tông tự lành.",
        body: "Bê tông biển La Mã giống một lò phản ứng địa hóa hoạt động rất lâu dài. Vôi sống hoặc vôi tôi gặp tro núi lửa giàu chất kiềm. Silica và alumina hòa tan tạo thành C-A-S-H vô định hình, tức là chưa thành tinh thể. Sau nhiều năm đến nhiều thế kỷ, ở các vùng tiếp giáp mọc lên những phiến Al-tobermorite và phillipsite, nhất là trong lớp vữa hướng ra biển. Các tinh thể ấy làm nước khó thấm qua hơn và giúp bê tông dai hơn.\n\nCục vôi từng bị coi là dấu hiệu trộn kém. Thật ra, lớp viền và cấu trúc bên trong chúng phù hợp với việc xử lý vôi sống ở nhiệt độ cao. Nhờ diện tích bề mặt lớn, chúng trở thành kho dự trữ calcium. Khi bê tông nứt và nước lọt vào, calcium ấy có thể tan ra rồi kết tủa thành calcite dọc theo vết nứt. Khi trộn nóng theo cách này trong phòng thí nghiệm, người ta cũng thu được những cục vôi tương tự và thấy vết nứt tự lành.\n\nKhông phải công trình La Mã nào cũng dùng công thức dưới biển. Tường trong đất liền dùng loại đá trộn khác và được bảo dưỡng theo cách khác. Cũng cần nhớ rằng ta chỉ nghiên cứu những công trình còn đứng được đến nay. Dù vậy, bằng chứng khoáng vật bác bỏ ý kiến cho rằng bê tông La Mã bền chỉ vì khối lớn. Hóa học thật sự đã góp công. Ngày nay, các nhà nghiên cứu học theo nó để tạo ra chất kết dính bền hơn và thải ít carbon hơn.",
        keyTakeaways: [
          "Nước biển giúp Al-tobermorite và các khoáng liên quan mọc thêm trong thời gian dài.",
          "Cục vôi là bằng chứng của việc trộn nóng và là kho dự trữ giúp bê tông tự lành.",
          "Bê tông La Mã bền nhờ hóa học và môi trường, không chỉ nhờ độ dày.",
        ],
        didYouKnow: "Các lõi khoan từ bến cảng La Mã cho thấy có những khoáng mọc lên sau khi bê tông đã được đổ.",
        quiz: {
          question: "Cặp khoáng nào đặc trưng cho bê tông biển La Mã lâu năm?",
          choices: [
            "Chỉ có muối mỏ và cát thạch anh",
            "Al-tobermorite và phillipsite",
            "Kim cương và than chì",
          ],
          correctIndex: 1,
          explanation: "Theo thời gian, Al-tobermorite và phillipsite thường mọc trong bê tông La Mã nằm dưới nước biển.",
        },
      },
    },
  },
});
