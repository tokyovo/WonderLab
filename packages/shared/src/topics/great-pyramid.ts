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
        dek: "Hàng nghìn thợ chuyển đá khổng lồ bằng đường dốc, xe trượt và làm việc nhóm.",
        body: "Kim tự tháp lớn ở Giza được xây khoảng 4.500 năm trước làm lăng cho pharaoh Khufu. Nó gồm hàng triệu khối đá, một số nặng bằng vài con voi.\n\nThợ đẽo đá vôi gần đó và chở đá granite nặng hơn trên sông Nile. Họ có lẽ kéo khối đá trên xe trượt, có thể làm ướt cát để đá trượt dễ hơn. Đường dốc giúp nâng đá lên cao khi kim tự tháp lớn dần. Đó là công trình khổng lồ của kế hoạch, lương thực và tay nghề, không phải phép thuật.",
        keyTakeaways: [
          "Kim tự tháp lớn là lăng hoàng gia của Khufu.",
          "Thợ chuyển đá bằng xe trượt, thuyền và đường dốc.",
          "Công trình cần tổ chức không kém sức người.",
        ],
        didYouKnow: "Kim tự tháp từng là công trình cao nhất do người xây trong hơn 3.800 năm.",
        quiz: {
          question: "Kim tự tháp lớn được xây cho ai?",
          choices: ["Một hoàng đế La Mã", "Pharaoh Khufu", "Một nhà thiên văn Hy Lạp"],
          correctIndex: 1,
          explanation: "Kim tự tháp lớn là lăng của Khufu, xây thời Cổ Vương quốc Ai Cập.",
        },
      },
      explorer: {
        title: "Xây kim tự tháp của Khufu",
        dek: "Mỏ đá, sông Nile, dụng cụ đồng, và lực lượng thợ lành nghề.",
        body: "Kim tự tháp lớn chứa khoảng 2,3 triệu khối. Phần lớn là đá vôi địa phương. Đá vôi Tura mịn từng ốp bên ngoài, và granite từ Aswan dùng trong Phòng Vua. Đục đồng, chày dolerite và dụng cụ gỗ dùng để cắt và hoàn thiện.\n\nMột bến cảng và kênh có lẽ đưa đá sát cao nguyên. Làng thợ, lò bánh và xương gia súc cho thấy lực lượng được trả công hoặc cấp khẩu phần, không phải đám nô lệ như chuyện cũ kể. Đội có tên sơn trong phòng kín gợi các kíp được tổ chức.\n\nĐá lên cao bằng cách nào vẫn còn tranh luận. Đường dốc thẳng, đường dốc zigzag và đường dốc bên trong đều từng được đề xuất. Dù lối đi chính xác là gì, người đo đạc giữ nền gần như phẳng và các mặt thẳng hàng với độ chính xác đáng kinh ngạc.",
        keyTakeaways: [
          "Đá vôi địa phương chiếm phần lớn khối lượng, granite dùng cho phòng then chốt.",
          "Khảo cổ chỉ về lao động có tổ chức được hệ thống cung ứng nuôi.",
          "Đường dốc là ý tưởng hàng đầu, nhưng cách nâng chính xác vẫn chưa chốt.",
        ],
        didYouKnow: "Nền kim tự tháp phẳng trong vài centimet trên chiều dài 230 mét.",
        quiz: {
          question: "Làng thợ ở Giza gợi điều gì?",
          choices: [
            "Kim tự tháp được xây trong một năm",
            "Một lực lượng được nuôi sống ở gần công trường",
            "Người ngoài hành tinh giao đá",
          ],
          correctIndex: 1,
          explanation: "Lò bánh, nhà ở và dấu thức ăn cho thấy lực lượng lao động lớn có tổ chức.",
        },
      },
      adult: {
        title: "Kim tự tháp lớn được xây thế nào",
        dek: "Một dự án hậu cần cấp nhà nước về khai thác, vận chuyển và đặt đá chính xác.",
        body: "Kim tự tháp của Khufu được hiểu rõ nhất khi coi đó là một bài toán hậu cần. Ai Cập Cổ Vương quốc huy động thợ mỏ, người chèo thuyền, người đo đạc và thợ xây trong khoảng hai thập kỷ. Giấy cói Wadi al-Jarf, gồm nhật ký của thanh tra Merer, ghi việc giao đá vôi bằng thuyền dưới triều Khufu. Đó là bằng chứng trực tiếp về vận tải Nile trong chuỗi cung ứng Giza.\n\nĐá được hoàn thiện bằng dụng cụ đồng và đá đập cứng hơn. Khối được kéo trên xe trượt. Thí nghiệm cho thấy làm ướt cát trước xe trượt có thể giảm ma sát. Khi đã lên cao nguyên, thợ phải nâng khối mà vẫn giữ mặt đúng. Đá ốp khít đến mức lưỡi dao khó lọt một số mạch.\n\nKhông văn bản còn lại nào cho thiết kế đường dốc. Đường dốc trong, đường dốc ngoài và hệ đòn bẩy vẫn là giả thuyết bị hình học công trình và dấu đường dốc nơi khác ở Ai Cập ràng buộc. Kết luận chắc hẹp hơn: kim tự tháp do sức người, đo đạc cẩn thận, và một nhà nước đủ mạnh để nuôi và tổ chức hàng nghìn người.",
        keyTakeaways: [
          "Giấy cói ghi vận chuyển đá bằng thuyền thời Khufu.",
          "Cát ướt và xe trượt là cách kéo hợp lý.",
          "Tranh luận đường dốc còn tiếp, nhưng tổ chức của con người thì không còn nghi.",
        ],
        didYouKnow: "Nhật ký Merer là một trong những giấy cói cổ nhất được biết và nhắc tới công trình kim tự tháp.",
        quiz: {
          question: "Giấy cói Wadi al-Jarf ghi gì?",
          choices: [
            "Một thần chú làm granite bay lên",
            "Giao đá vôi bằng thuyền dưới triều Khufu",
            "Người La Mã sửa tượng Sphinx",
          ],
          correctIndex: 1,
          explanation: "Nhật ký Merer mô tả chở đá vôi bằng thuyền cho công trình của Khufu.",
        },
      },
      deep_dive: {
        title: "Hậu cần Giza, đo đạc, và giả thuyết đường dốc",
        dek: "Từ nhật ký Merer đến mạch đá ốp, hướng sao, và các sơ đồ nâng chưa ngã ngũ.",
        body: "Chiều cao gốc của công trình khoảng 146,6 mét. Các cạnh hướng đúng bốn phương đông, tây, nam, bắc, chỉ lệch một phần nhỏ của một độ, cho thấy người xưa đã đo đạc theo sao hoặc Mặt Trời rất bài bản. Lõi không phải chồng khối lập phương giống hệt. Khối đá thay đổi, và bên trong có các phòng giảm tải phía trên Phòng Vua để chuyển hướng lực.\n\nGiấy cói Merer đặt đội thuyền theo lịch mùa chuyển đá vôi Tura. Granite Aswan cần hành trình Nile dài hơn. Tại chỗ, hệ cảng và lưu vực được suy từ địa chất và di tích. Vết dụng cụ, đá ốp chưa xong và mặt mỏ ràng buộc tốc độ cắt. Ước lượng dân số lao động dao động rộng, nhưng nghĩa trang và lò bánh cho thấy thợ chuyên, giám sát và nhân sự hỗ trợ.\n\nGiả thuyết đường dốc phải thỏa thể tích, độ dốc, và nhu cầu hoàn thiện đỉnh. Một đường dốc thẳng bên ngoài đủ dài cho độ dốc thoải sẽ tự nó khổng lồ. Đường dốc trong có thể dùng lại khối kim tự tháp, và một số manh mối vi trọng lực cùng kiến trúc từng được lập luận theo cả hai hướng. Đến khi có văn bản thi công hoặc tàn tích đường dốc rõ ràng, lối nâng vẫn là câu hỏi kỹ thuật mở chính. Còn ai đã xây thì không phải bàn nữa: đây là công trình của nhà nước pharaoh thời Vương triều thứ Tư.",
        keyTakeaways: [
          "Hướng bốn phương và kiến trúc phòng cho thấy tay nghề đo đạc cao.",
          "Bằng chứng văn bản và khảo cổ dựng lại chuỗi cung ứng nuôi bằng sông Nile.",
          "Hình học đường dốc còn tranh luận. Chuyện con người xây nên nó thì không.",
        ],
        didYouKnow: "Khối xây lõi kém hoàn hảo hơn lớp ốp Tura đã biến mất, lớp từng làm kim tự tháp sáng lên.",
        quiz: {
          question: "Khẳng định nào về kim tự tháp lớn được hỗ trợ tốt nhất?",
          choices: [
            "Cách xây được mô tả đầy đủ trong một sổ tay còn sót lại",
            "Đó là dự án nhà nước thời Vương triều thứ Tư, dùng đá khai thác và lao động có tổ chức",
            "Nó được đổ tại chỗ bằng bê tông",
          ],
          correctIndex: 1,
          explanation: "Khảo cổ và văn bản hỗ trợ chương trình xây thời Khufu. Không còn sổ tay thi công đầy đủ.",
        },
      },
    },
  },
});
