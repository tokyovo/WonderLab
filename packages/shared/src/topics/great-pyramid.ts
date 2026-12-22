import { defineCoreTopic, svg } from "../define.ts";

export const greatPyramid = defineCoreTopic({
  slug: "great-pyramid",
  category: "history",
  illustrationSvg: svg(
    `<polygon points="160,30 280,170 40,170" fill="#E6C288"/>
     <polygon points="160,30 160,170 40,170" fill="#D4A574"/>
     <rect x="0" y="170" width="320" height="30" fill="#C2A36B"/>
     <circle cx="260" cy="48" r="18" fill="#F4E1A1"/>`,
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
