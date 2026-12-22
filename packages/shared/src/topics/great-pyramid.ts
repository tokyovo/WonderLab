import { defineCoreTopic, svg } from "../define.ts";

export const greatPyramid = defineCoreTopic({
  slug: "great-pyramid",
  category: "history",
  illustrationSvg: svg(
    `<defs><linearGradient id="great-pyramid-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0E8"/><stop offset="1" stop-color="#FBE8C0"/></linearGradient></defs>
     <rect width="320" height="140" fill="url(#great-pyramid-sky)"/><circle cx="58" cy="34" r="25" fill="#FFE9A8" opacity=".7"/><circle cx="58" cy="34" r="17" fill="#FFD166"/>
     <path d="M0 126 Q50 112 110 124 T320 120 V150 H0 Z" fill="#E3BD7C"/>
     <path d="M70 138V127H294V138ZM80 127V116H284V127ZM90 116V105H274V116ZM100 105V94H264V105ZM110 94V83H254V94ZM120 83V72H244V83ZM130 72V61H234V72ZM140 61V50H224V61ZM150 50V39H214V50Z" fill="#EBC98C"/><path d="M221 138L217 127H294V138ZM218 127L214 116H284V127ZM214 116L210 105H274V116ZM211 105L207 94H264V105ZM207 94L203 83H254V94ZM204 83L200 72H244V83ZM200 72L196 61H234V72ZM197 61L193 50H224V61ZM193 50L189 39H214V50Z" fill="#C9975A"/><path d="M70 127H294M85 127v11M102 127v11M119 127v11M136 127v11M153 127v11M170 127v11M187 127v11M204 127v11M221 127v11M238 127v11M255 127v11M272 127v11M289 127v11M80 116H284M88 116v11M105 116v11M122 116v11M139 116v11M156 116v11M173 116v11M190 116v11M207 116v11M224 116v11M241 116v11M258 116v11M275 116v11M90 105H274M105 105v11M122 105v11M139 105v11M156 105v11M173 105v11M190 105v11M207 105v11M224 105v11M241 105v11M258 105v11M100 94H264M108 94v11M125 94v11M142 94v11M159 94v11M176 94v11M193 94v11M210 94v11M227 94v11M244 94v11M261 94v11M110 83H254M125 83v11M142 83v11M159 83v11M176 83v11M193 83v11M210 83v11M227 83v11M244 83v11M120 72H244M128 72v11M145 72v11M162 72v11M179 72v11M196 72v11M213 72v11M230 72v11M130 61H234M145 61v11M162 61v11M179 61v11M196 61v11M213 61v11M230 61v11M140 50H224M148 50v11M165 50v11M182 50v11M199 50v11M216 50v11M150 39H214M165 39v11M182 39v11M199 39v11" stroke="#B98A50" stroke-width="1" fill="none"/>
     <path d="M44 139 L196 73 L206 73 L206 84 L92 139 Z" fill="#D9AC69"/><path d="M44 139 L196 73 H206 L64 139 Z" fill="#F7DFA9"/>
     <g fill="#EFE3C8" stroke="#A67C48" stroke-width="1"><rect x="112" y="98" width="13" height="10" transform="rotate(-23 118 103)"/><rect x="160" y="77" width="13" height="10" transform="rotate(-23 166 82)"/><rect x="196" y="30" width="16" height="10"/><rect x="162" y="30" width="16" height="10"/></g>
     <g stroke="#8A4B2A" stroke-width="3" stroke-linecap="round"><path d="M132 96 V89 M138 93 V86 M144 91 V84 M180 75 V68 M186 73 V65 M189 39 V31 M218 39 V31"/></g><g fill="#5A2E1A"><circle cx="132" cy="86" r="2.200"/><circle cx="138" cy="83" r="2.200"/><circle cx="144" cy="81" r="2.200"/><circle cx="180" cy="65" r="2.200"/><circle cx="186" cy="62" r="2.200"/><circle cx="189" cy="28" r="2.200"/><circle cx="218" cy="28" r="2.200"/></g>
     <path d="M0 134 Q40 128 74 138 Q100 146 60 150 Q30 154 0 152 Z" fill="#3C9FC4"/><path d="M4 147 h20 M44 144 h18" stroke="#BDE8F2" stroke-width="1.600" stroke-linecap="round"/>
     <path d="M8 134 H54 Q50 144 42 144 H20 Q12 144 8 134 Z" fill="#8A5A3C"/><path d="M29 134 V104" stroke="#5A3A24" stroke-width="2"/><path d="M29 106 Q46 112 45 128 H29 Z" fill="#FDFAF2"/><g fill="#E8B99A" stroke="#A8694C" stroke-width="1"><rect x="13" y="126" width="12" height="8"/></g>
     <path d="M0 152 Q80 144 160 150 T320 146 V200 H0 Z" fill="#EFCB8A"/><path d="M0 176 H320 V200 H0 Z" fill="#D9AC69"/>
     <path d="M168 178 Q172 172 200 172 H318 V188 H184 Q168 188 168 178 Z" fill="#A87440"/><path d="M200 180 h30 M250 183 h34 M220 176 h16" stroke="#8A5A30" stroke-width="1.600" stroke-linecap="round"/>
     <path d="M150 168 L304 150" stroke="#6B4030" stroke-width="2.200"/>
     <path d="M36 178 H150 Q160 178 163 168 L168 170 Q165 184 152 184 H36 Z" fill="#7A4A2A"/><path d="M50 178 v-5 M88 178 v-5 M126 178 v-5" stroke="#7A4A2A" stroke-width="7"/>
     <path d="M42 126 L52 116 H132 L122 126 Z" fill="#FFF6DF"/><path d="M42 126 H122 V173 H42 Z" fill="#EEDDB6"/><path d="M122 126 L132 116 V163 L122 173 Z" fill="#C9AE7C"/><path d="M52 138 h14 M84 156 h20 M60 162 h9 M100 134 h10" stroke="#CDB588" stroke-width="2" stroke-linecap="round"/><path d="M58 173 V126 L68 116 M108 173 V126 L118 116" stroke="#8A5A3C" stroke-width="2.500" fill="none"/>
     <g transform="translate(146 178)"><path d="M-3 -14 V0 M4 -14 V0" stroke="#A8643C" stroke-width="4.500" stroke-linecap="round"/><path d="M-6 -20 H7 L8 -9 H-7 Z" fill="#FDFAF2"/><path d="M0 -20 V-32" stroke="#A8643C" stroke-width="10" stroke-linecap="round"/><path d="M2 -33 L16 -27" stroke="#A8643C" stroke-width="4" stroke-linecap="round"/><circle cx="2" cy="-44" r="6.500" fill="#A8643C"/><path d="M-5 -42 Q-7 -52 2 -51.500 Q9 -51 8 -46 Q2 -48 -1 -41 Z" fill="#2B1B17"/><path d="M13 -35 L25 -28 L20 -19 L11 -25 Z" fill="#D1603D"/><path d="M23 -26 Q33 -20 34 -5" stroke="#4FB9E3" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#4FB9E3"><circle cx="40" cy="-9" r="1.800"/><circle cx="28" cy="-6" r="1.800"/><circle cx="39" cy="-17" r="1.500"/></g></g>
     <g transform="translate(206 189)"><path d="M-3 -13 L-12 0 M-2 -13 L4 -5 L3 0" stroke="#B06F45" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 -17 L4 -13 L0 -7 L-9 -9 Z" fill="#FDFAF2"/><path d="M-2 -15 L9 -30" stroke="#B06F45" stroke-width="8" stroke-linecap="round"/><path d="M7 -28 L4 -20 L-6 -23" stroke="#B06F45" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="-37" r="5.500" fill="#B06F45"/><path d="M8 -36 Q7 -44 15 -43.500 Q20 -43 19 -39 Q14 -40 12 -34 Z" fill="#2B1B17"/></g><g transform="translate(236 188)"><path d="M-3 -13 L-12 0 M-2 -13 L4 -5 L3 0" stroke="#8A4B2A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 -17 L4 -13 L0 -7 L-9 -9 Z" fill="#FDFAF2"/><path d="M-2 -15 L9 -30" stroke="#8A4B2A" stroke-width="8" stroke-linecap="round"/><path d="M7 -28 L4 -20 L-6 -23" stroke="#8A4B2A" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="-37" r="5.500" fill="#8A4B2A"/><path d="M8 -36 Q7 -44 15 -43.500 Q20 -43 19 -39 Q14 -40 12 -34 Z" fill="#2B1B17"/></g><g transform="translate(266 187)"><path d="M-3 -13 L-12 0 M-2 -13 L4 -5 L3 0" stroke="#B06F45" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 -17 L4 -13 L0 -7 L-9 -9 Z" fill="#FDFAF2"/><path d="M-2 -15 L9 -30" stroke="#B06F45" stroke-width="8" stroke-linecap="round"/><path d="M7 -28 L4 -20 L-6 -23" stroke="#B06F45" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="-37" r="5.500" fill="#B06F45"/><path d="M8 -36 Q7 -44 15 -43.500 Q20 -43 19 -39 Q14 -40 12 -34 Z" fill="#2B1B17"/></g><g transform="translate(296 186)"><path d="M-3 -13 L-12 0 M-2 -13 L4 -5 L3 0" stroke="#9A5A34" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 -17 L4 -13 L0 -7 L-9 -9 Z" fill="#FDFAF2"/><path d="M-2 -15 L9 -30" stroke="#9A5A34" stroke-width="8" stroke-linecap="round"/><path d="M7 -28 L4 -20 L-6 -23" stroke="#9A5A34" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="-37" r="5.500" fill="#9A5A34"/><path d="M8 -36 Q7 -44 15 -43.500 Q20 -43 19 -39 Q14 -40 12 -34 Z" fill="#2B1B17"/></g>`,
    "#F3D7A1",
  ),
  content: {
    en: {
      kids: {
        title: "How was the Great Pyramid built?",
        dek: "Thousands of workers moved huge stones with ramps, sledges, and teamwork.",
        body: "The Great Pyramid of Giza was built about 4,500 years ago as a tomb for the pharaoh Khufu. It is made of millions of stone blocks, some weighing as much as a few elephants.\n\nWorkers cut limestone nearby and floated heavier granite on the Nile. They likely dragged blocks on sledges, perhaps wetting the sand to make it slide more easily. Ramps helped lift stones higher as the pyramid grew. It was a giant project of planning, food, and skill, not magic.",
        keyTakeaways: [
          "The Great Pyramid was a royal tomb for Khufu.",
          "Workers moved stone with sledges, boats, and ramps.",
          "The project needed organization as much as muscle.",
        ],
        didYouKnow: "The pyramid was the tallest human-made structure for more than 3,800 years.",
        quiz: {
          question: "Who was the Great Pyramid built for?",
          choices: ["A Roman emperor", "The pharaoh Khufu", "A Greek astronomer"],
          correctIndex: 1,
          explanation: "The Great Pyramid is Khufu's tomb, built in Egypt's Old Kingdom.",
        },
      },
      explorer: {
        title: "Building Khufu's pyramid",
        dek: "Quarries, the Nile, copper tools, and a workforce of skilled laborers.",
        body: "The Great Pyramid contains roughly 2.3 million blocks. Most are local limestone. Fine Tura limestone once cased the outside, and granite from Aswan was used in the King's Chamber. Copper chisels, dolerite pounders, and wooden tools did the cutting and dressing.\n\nA harbor and canals likely brought stone close to the plateau. Worker villages, bakeries, and cattle bones show a paid or rationed workforce, not a mass of enslaved people as older stories claimed. Teams with names painted in hidden chambers suggest organized crews.\n\nHow the stones rose is still debated. Straight ramps, zigzag ramps, and internal ramps have all been proposed. Whatever the exact path, surveyors kept the base nearly level and the sides aligned with remarkable precision.",
        keyTakeaways: [
          "Local limestone made up most of the mass, with granite for key chambers.",
          "Archaeology points to organized laborers supported by a supply system.",
          "Ramps are the leading idea, but the exact lifting method is unsettled.",
        ],
        didYouKnow: "The base of the pyramid is level to within a few centimeters across 230 meters.",
        quiz: {
          question: "What do worker villages at Giza suggest?",
          choices: [
            "The pyramid was built in a single year",
            "A supported workforce lived and ate near the site",
            "Aliens delivered the stones",
          ],
          correctIndex: 1,
          explanation: "Bakeries, housing, and food remains show a large organized labor force.",
        },
      },
      adult: {
        title: "How the Great Pyramid was built",
        dek: "A state-scale logistics project of quarrying, transport, and precision setting.",
        body: "Khufu's pyramid is best understood as logistics. Old Kingdom Egypt mobilized quarry crews, boatmen, surveyors, and builders over roughly two decades. The Wadi al-Jarf papyri, including the diary of the inspector Merer, record limestone deliveries by boat during Khufu's reign. That is direct evidence of Nile transport into the Giza supply chain.\n\nStone was dressed with copper tools and harder pounding stones. Blocks were hauled on sledges. Experiments show that wetting sand in front of a sledge can cut friction. Once on the plateau, builders had to raise blocks while keeping faces true. Casing stones were fitted so tightly that a knife blade barely enters some joints.\n\nNo surviving text gives the ramp design. Internal ramps, external ramps, and levering systems remain hypotheses constrained by the monument's geometry and by leftover ramp traces elsewhere in Egypt. The secure conclusion is narrower: the pyramid was built by human labor, careful surveying, and a powerful state that could feed and organize thousands of people.",
        keyTakeaways: [
          "Papyri document boat transport of stone in Khufu's time.",
          "Wet sand and sledges are a plausible hauling method.",
          "The ramp debate continues, but human organization is not in doubt.",
        ],
        didYouKnow: "Merer's diary is one of the oldest known papyri and mentions the pyramid project.",
        quiz: {
          question: "What do the Wadi al-Jarf papyri record?",
          choices: [
            "A spell for levitating granite",
            "Boat deliveries of limestone during Khufu's reign",
            "Roman repairs to the Sphinx",
          ],
          correctIndex: 1,
          explanation: "Merer's log describes transporting limestone by boat for Khufu's building works.",
        },
      },
      deep_dive: {
        title: "Giza logistics, surveying, and ramp hypotheses",
        dek: "From Merer's diary to casing joints, stellar alignment, and unresolved lifting schemes.",
        body: "The monument's original height was about 146.6 meters. Its sides align to the cardinal directions within a small fraction of a degree, implying systematic stellar or solar surveying. The core is not a neat stack of identical cubes. Blocks vary, and the interior includes relieving chambers above the King's Chamber that redirect load.\n\nMerer's papyri place boat crews on a seasonal schedule moving Tura limestone. Aswan granite required longer Nile hauls. On site, a harbor and basin system is inferred from geology and remains. Tool marks, unfinished casing, and quarry faces constrain cutting rates. Population estimates for the workforce range widely, but cemeteries and bakeries show specialists, overseers, and support staff.\n\nRamp hypotheses must satisfy volume, slope, and the need to finish the apex. An external straight ramp long enough for a gentle slope would itself be enormous. An internal ramp could reuse the pyramid's mass, and some microgravimetry and architectural clues have been argued both ways. Until a construction text or unambiguous ramp remnant appears, the lifting path stays the main open engineering question. The closed question is authorship: this was a pharaonic state project of the Fourth Dynasty.",
        keyTakeaways: [
          "Cardinal alignment and chamber architecture show high surveying skill.",
          "Textual and archaeological evidence reconstruct a Nile-fed supply chain.",
          "Ramp geometry remains debated. Human authorship does not.",
        ],
        didYouKnow: "The pyramid's core masonry is less perfect than the vanished Tura casing that once made it shine.",
        quiz: {
          question: "Which claim about the Great Pyramid is best supported?",
          choices: [
            "Its construction method is fully described in a surviving manual",
            "It was a Fourth Dynasty state project using quarried stone and organized labor",
            "It was cast in place from poured concrete",
          ],
          correctIndex: 1,
          explanation: "Archaeology and texts support a Khufu-era building program. A complete construction manual does not survive.",
        },
      },
    },
    vi: {
      kids: {
        title: "Kim tự tháp lớn được xây thế nào?",
        dek: "Hàng nghìn người thợ cùng nhau chuyển những khối đá khổng lồ nhờ đường dốc và xe trượt.",
        body: "Kim tự tháp lớn ở Giza được xây khoảng 4.500 năm trước để làm lăng mộ cho vua Khufu. Vua Ai Cập thời ấy gọi là pharaoh. Kim tự tháp gồm hàng triệu khối đá, có khối nặng bằng vài con voi.\n\nThợ đẽo đá vôi ở gần đó và chở đá granite, loại đá nặng hơn, bằng thuyền trên sông Nile. Có lẽ họ đặt đá lên xe trượt rồi kéo, và có thể còn làm ướt cát cho dễ trượt. Kim tự tháp càng cao, họ càng cần đường dốc để đưa đá lên. Công trình khổng lồ ấy cần kế hoạch, lương thực và tay nghề, chứ không cần phép thuật.",
        keyTakeaways: [
          "Kim tự tháp lớn là lăng mộ của vua Khufu.",
          "Thợ chuyển đá bằng xe trượt, thuyền và đường dốc.",
          "Muốn xây được, tổ chức giỏi cũng quan trọng như sức người.",
        ],
        didYouKnow: "Suốt hơn 3.800 năm, đây là công trình cao nhất do con người xây nên.",
        quiz: {
          question: "Kim tự tháp lớn được xây cho ai?",
          choices: ["Một hoàng đế La Mã", "Pharaoh Khufu", "Một nhà thiên văn Hy Lạp"],
          correctIndex: 1,
          explanation: "Kim tự tháp lớn là lăng mộ của Khufu, được xây vào thời Cổ Vương quốc của Ai Cập.",
        },
      },
      explorer: {
        title: "Xây kim tự tháp của Khufu",
        dek: "Mỏ đá, sông Nile, dụng cụ bằng đồng và những người thợ lành nghề.",
        body: "Kim tự tháp lớn có khoảng 2,3 triệu khối đá. Phần lớn là đá vôi lấy ngay tại chỗ. Lớp ốp bên ngoài ngày xưa là đá vôi mịn từ Tura, còn Phòng Vua dùng đá granite từ Aswan. Thợ cắt và đẽo đá bằng đục đồng, chày đá dolerite rất cứng và dụng cụ bằng gỗ.\n\nCó lẽ một bến cảng và các con kênh đã đưa đá tới sát cao nguyên. Dấu tích làng thợ, lò bánh và xương gia súc cho thấy người thợ được trả công hoặc cấp lương thực, chứ không phải đám đông nô lệ như các câu chuyện cũ vẫn kể. Tên các đội thợ được sơn trong những căn phòng kín, một dấu hiệu cho thấy họ làm việc theo đội hẳn hoi.\n\nĐá được đưa lên cao bằng cách nào thì các nhà khoa học vẫn còn tranh luận. Có người nghĩ tới đường dốc thẳng, có người nghĩ tới đường dốc gấp khúc hoặc đường dốc bên trong. Dù bằng cách nào, những người đo đạc đã giữ cho nền gần như phẳng tuyệt đối và các mặt thẳng hàng, chính xác đến kinh ngạc.",
        keyTakeaways: [
          "Phần lớn kim tự tháp là đá vôi tại chỗ, còn đá granite dành cho những phòng quan trọng.",
          "Dấu tích khảo cổ cho thấy thợ làm việc có tổ chức và được cung cấp lương thực đều đặn.",
          "Nhiều người tin là thợ dùng đường dốc, nhưng cách nâng đá chính xác vẫn chưa rõ.",
        ],
        didYouKnow: "Nền kim tự tháp dài 230 mét mà chỗ cao chỗ thấp chỉ chênh nhau vài xăng-ti-mét.",
        quiz: {
          question: "Làng thợ ở Giza cho ta biết điều gì?",
          choices: [
            "Kim tự tháp được xây trong một năm",
            "Thợ được ăn ở ngay gần công trường",
            "Người ngoài hành tinh chở đá đến",
          ],
          correctIndex: 1,
          explanation: "Lò bánh, nhà ở và dấu vết thức ăn cho thấy có rất nhiều thợ làm việc có tổ chức.",
        },
      },
      adult: {
        title: "Người Ai Cập đã xây Kim tự tháp lớn ra sao",
        dek: "Một công trình cấp nhà nước: khai thác, vận chuyển rồi đặt từng khối đá thật chính xác.",
        body: "Muốn hiểu kim tự tháp của Khufu, tốt nhất hãy coi đó là một bài toán hậu cần. Trong khoảng hai thập kỷ, Ai Cập thời Cổ Vương quốc đã huy động thợ khai thác đá, người chèo thuyền, người đo đạc và thợ xây. Các cuộn giấy cói tìm thấy ở Wadi al-Jarf, trong đó có nhật ký của viên thanh tra Merer, ghi lại những chuyến thuyền chở đá vôi dưới triều Khufu. Đó là bằng chứng trực tiếp cho thấy sông Nile là đường vận chuyển đá tới Giza.\n\nThợ đẽo đá bằng dụng cụ đồng và những hòn đá cứng hơn. Các khối đá được kéo trên xe trượt. Thí nghiệm cho thấy làm ướt cát trước xe trượt có thể giảm ma sát. Khi đá đã lên tới cao nguyên, thợ phải nâng từng khối mà vẫn giữ các mặt kim tự tháp thật thẳng. Đá ốp khít đến mức có những khe mà lưỡi dao cũng khó lọt.\n\nKhông văn bản nào còn lại cho biết đường dốc được thiết kế ra sao. Đường dốc bên trong, đường dốc bên ngoài hay hệ đòn bẩy đều mới là giả thuyết, và giả thuyết nào cũng phải khớp với hình dạng kim tự tháp cùng dấu vết đường dốc còn lại ở những nơi khác tại Ai Cập. Điều ta biết chắc thì ít hơn: kim tự tháp được dựng nên nhờ sức người, nhờ đo đạc cẩn thận và nhờ một nhà nước đủ mạnh để nuôi và tổ chức hàng nghìn người.",
        keyTakeaways: [
          "Giấy cói ghi lại việc chở đá bằng thuyền thời Khufu.",
          "Kéo đá bằng xe trượt trên cát ướt là cách làm hợp lý.",
          "Chuyện đường dốc vẫn còn tranh luận, nhưng chắc chắn đây là công trình do con người tổ chức và xây nên.",
        ],
        didYouKnow: "Nhật ký của Merer là một trong những cuộn giấy cói cổ nhất từng được biết, và có nhắc tới việc xây kim tự tháp.",
        quiz: {
          question: "Giấy cói ở Wadi al-Jarf ghi lại điều gì?",
          choices: [
            "Một thần chú làm granite bay lên",
            "Việc chở đá vôi bằng thuyền dưới triều Khufu",
            "Người La Mã sửa tượng Sphinx",
          ],
          correctIndex: 1,
          explanation: "Nhật ký của Merer kể lại việc chở đá vôi bằng thuyền tới công trình của Khufu.",
        },
      },
      deep_dive: {
        title: "Giza: hậu cần, đo đạc và các giả thuyết về đường dốc",
        dek: "Từ nhật ký của Merer đến khe đá ốp, cách ngắm sao định hướng và những cách nâng đá còn chưa ngã ngũ.",
        body: "Chiều cao gốc của công trình khoảng 146,6 mét. Các cạnh hướng đúng bốn phương đông, tây, nam, bắc, chỉ lệch một phần nhỏ của một độ, cho thấy người xưa đã đo đạc theo sao hoặc Mặt Trời rất bài bản. Phần lõi không phải là chồng khối lập phương đều tăm tắp. Các khối đá to nhỏ khác nhau, và phía trên Phòng Vua có những khoang giảm tải giúp dồn sức nặng sang hai bên.\n\nGiấy cói của Merer cho thấy các đội thuyền chở đá vôi Tura theo lịch từng mùa. Đá granite từ Aswan phải đi đường sông Nile dài hơn. Tại Giza, người ta suy ra có một hệ thống bến cảng và vũng nước nhờ địa chất và các di tích. Vết dụng cụ, những phiến đá ốp làm dở và vách mỏ đá giúp ước tính thợ cắt đá nhanh đến đâu. Các ước tính về số người lao động chênh nhau nhiều, nhưng nghĩa trang và lò bánh cho thấy có thợ chuyên môn, người giám sát và người phục vụ.\n\nGiả thuyết nào về đường dốc cũng phải trả lời được ba điều: tốn bao nhiêu vật liệu, dốc bao nhiêu và làm sao xây xong phần đỉnh. Một đường dốc thẳng bên ngoài, nếu đủ dài để dốc thoải, thì bản thân nó đã khổng lồ. Đường dốc bên trong có thể tận dụng chính khối đá của kim tự tháp. Một số manh mối từ kiến trúc và từ phép đo những chênh lệch trọng lực rất nhỏ đã được cả hai phía đem ra lập luận. Chừng nào chưa có văn bản thi công hoặc tàn tích đường dốc rõ ràng, cách nâng đá vẫn là câu hỏi kỹ thuật lớn nhất còn bỏ ngỏ. Còn ai đã xây thì không phải bàn nữa: đây là công trình của nhà nước pharaoh thời Vương triều thứ Tư.",
        keyTakeaways: [
          "Các cạnh hướng đúng bốn phương và kiến trúc các phòng cho thấy tay nghề đo đạc rất cao.",
          "Văn bản và dấu tích khảo cổ giúp dựng lại con đường tiếp tế dọc sông Nile.",
          "Đường dốc có hình dạng ra sao thì còn tranh luận. Chuyện con người xây nên kim tự tháp thì không.",
        ],
        didYouKnow: "Phần lõi được xây không hoàn hảo bằng lớp đá ốp Tura nay đã mất, lớp đá từng làm kim tự tháp sáng rực.",
        quiz: {
          question: "Khẳng định nào về Kim tự tháp lớn có bằng chứng vững nhất?",
          choices: [
            "Một cuốn sổ tay còn sót lại mô tả đầy đủ cách xây",
            "Đó là công trình của nhà nước thời Vương triều thứ Tư, dùng đá từ mỏ và lao động có tổ chức",
            "Nó được đổ tại chỗ bằng bê tông",
          ],
          correctIndex: 1,
          explanation: "Dấu tích khảo cổ và văn bản đều cho thấy đây là công trình thời Khufu. Không có cuốn sổ tay thi công đầy đủ nào còn lại.",
        },
      },
    },
  },
});
