import { defineTopic, svg } from "../../define.ts";

export const whyTheTitanicSank = defineTopic({
  slug: "why-the-titanic-sank",
  category: "history",
  widgetId: null,
  // A cutaway of the hull under the stars: six forward parts hold water. The
  // ship is level and calm, and no people are shown.
  illustrationSvg: svg(
    `<circle cx="24" cy="18" r="1.4" fill="#fff"/><circle cx="58" cy="34" r="1.1" fill="#fff"/><circle cx="96" cy="14" r="1.6" fill="#fff"/><circle cx="142" cy="26" r="1.2" fill="#fff"/><circle cx="188" cy="12" r="1.5" fill="#fff"/><circle cx="230" cy="30" r="1.1" fill="#fff"/><circle cx="266" cy="14" r="1.5" fill="#fff"/><circle cx="302" cy="36" r="1.2" fill="#fff"/><circle cx="36" cy="58" r="1.1" fill="#fff"/><circle cx="288" cy="62" r="1.2" fill="#fff"/>
     <rect y="112" width="320" height="88" fill="#14506E"/>
     <path d="M262 112 L272 86 L282 92 L290 74 L302 90 L310 86 L320 112 Z" fill="#E3F4FB"/>
     <path d="M290 74 L302 90 L296 112 L284 112 Z" fill="#BFE0EE"/>
     <path d="M254 112 H320 V170 Q300 182 282 166 Q262 150 254 112 Z" fill="#A8D5E5" opacity="0.55"/>
     <g fill="#D9912B"><path d="M66 62 l15 -3 l2 27 h-15 z"/><path d="M100 62 l15 -3 l2 27 h-15 z"/><path d="M134 62 l15 -3 l2 27 h-15 z"/><path d="M168 62 l15 -3 l2 27 h-15 z"/></g>
     <g fill="#1B1B1E"><path d="M66 62 l15 -3 l.6 7 l-15.4 2 z"/><path d="M100 62 l15 -3 l.6 7 l-15.4 2 z"/><path d="M134 62 l15 -3 l.6 7 l-15.4 2 z"/><path d="M168 62 l15 -3 l.6 7 l-15.4 2 z"/></g>
     <path d="M222 92 V50 M44 92 V54 M222 50 L44 54" stroke="#C9B79C" stroke-width="1.4" fill="none"/>
     <rect x="52" y="80" width="150" height="9" fill="#F8F4EA"/><rect x="42" y="88" width="172" height="9" fill="#F8F4EA"/>
     <g fill="#FFD166"><rect x="58" y="83" width="4" height="3"/><rect x="72" y="83" width="4" height="3"/><rect x="86" y="83" width="4" height="3"/><rect x="100" y="83" width="4" height="3"/><rect x="114" y="83" width="4" height="3"/><rect x="128" y="83" width="4" height="3"/><rect x="142" y="83" width="4" height="3"/><rect x="156" y="83" width="4" height="3"/><rect x="170" y="83" width="4" height="3"/><rect x="184" y="83" width="4" height="3"/><rect x="50" y="91" width="4" height="3"/><rect x="66" y="91" width="4" height="3"/><rect x="82" y="91" width="4" height="3"/><rect x="98" y="91" width="4" height="3"/><rect x="114" y="91" width="4" height="3"/><rect x="130" y="91" width="4" height="3"/><rect x="146" y="91" width="4" height="3"/><rect x="162" y="91" width="4" height="3"/><rect x="178" y="91" width="4" height="3"/><rect x="194" y="91" width="4" height="3"/></g>
     <path d="M18 97 H248 L236 146 H40 Q22 140 18 97 Z" fill="#23262F"/>
     <path d="M26 106 H238 L231 139 H43 Q30 134 26 106 Z" fill="#E9D8B4"/>
     <path d="M163 117 H236 L231 139 H163 Z" fill="#4BA3C7"/>
     <path d="M163 117 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t13 0" stroke="#DFF3FA" stroke-width="1.6" fill="none"/>
     <path d="M51 111 V139 M64 111 V139 M77 111 V139 M90 111 V139 M103 111 V139 M116 111 V139 M129 111 V139 M142 111 V139 M155 111 V139 M163 111 V139 M175 111 V139 M187 111 V139 M199 111 V139 M211 111 V139 M223 111 V139" stroke="#7A2E2E" stroke-width="2.2"/>
     <path d="M36 146 H236 L234 152 H46 Z" fill="#8C2F39"/>
     <path d="M0 114 q10 -5 20 0 M248 113 q8 -5 16 0" stroke="#9BD1E5" stroke-width="2" fill="none"/>
     <g stroke="#2F7596" stroke-width="2" fill="none" stroke-linecap="round"><path d="M30 170 q14 -6 28 0 t28 0"/><path d="M130 180 q14 -6 28 0 t28 0"/><path d="M212 168 q12 -5 24 0"/></g>`,
    "#0B1D3A",
  ),
  relatedSlugs: ["how-ships-of-steel-float", "why-ice-floats", "the-deepest-place-on-earth"],
  vocabulary: [
    { id: "bulkhead", term: { en: "bulkhead", vi: "vách ngăn" }, explanation: { en: "A strong wall across the inside of a ship.", vi: "Bức tường vững chãi ngăn ngang bên trong thân tàu." } },
    { id: "compartment", term: { en: "compartment", vi: "khoang tàu" }, explanation: { en: "One of the parts between two bulkheads. If it floods, the others can stay dry.", vi: "Phần nằm giữa hai vách ngăn. Một khoang ngập thì các khoang khác vẫn có thể khô." } },
    { id: "iceberg", term: { en: "iceberg", vi: "tảng băng trôi" }, explanation: { en: "A big piece of ice that broke off a glacier and floats in the sea.", vi: "Khối băng lớn vỡ ra từ sông băng và trôi trên biển." } },
    { id: "rivet", term: { en: "rivet", vi: "đinh tán" }, explanation: { en: "A metal pin that holds two plates together. The Titanic had about three million.", vi: "Chốt kim loại giữ hai tấm thép dính vào nhau. Tàu Titanic có khoảng ba triệu chiếc." } },
    { id: "solas", term: { en: "SOLAS", vi: "Công ước SOLAS" }, explanation: { en: "The international agreement on safety of life at sea. The first version was made in 1914.", vi: "Công ước quốc tế về an toàn sinh mạng trên biển. Bản đầu tiên ra đời năm 1914." } },
  ],
  mythReality: {
    en: { myth: "The iceberg tore one giant hole along the side of the Titanic.", reality: "Surveys of the wreck found six narrow openings with a total area of only about 1.1 square meters. They mattered so much because they were spread over six compartments." },
    vi: { myth: "Tảng băng xé một lỗ khổng lồ dọc thân tàu Titanic.", reality: "Khảo sát xác tàu cho thấy có sáu khe hẹp, tổng diện tích chỉ khoảng 1,1 mét vuông. Chúng nguy hiểm vì trải dài qua tới sáu khoang." },
  },
  prediction: {
    en: { question: "Guess first: how big were all the openings in the Titanic's side, added together?", choices: ["As big as a football pitch", "As big as a bus", "About as big as a door"], correctIndex: 2, explanation: "The total was only a little over 1 square meter, but it let water into six compartments." },
    vi: { question: "Đoán trước nhé: cộng tất cả các khe hở bên thân tàu Titanic lại thì rộng bằng chừng nào?", choices: ["Bằng sân bóng đá", "Bằng chiếc xe buýt", "Gần bằng một cánh cửa"], correctIndex: 2, explanation: "Tổng cộng chỉ hơn 1 mét vuông một chút, nhưng nước vào được tới sáu khoang." },
  },
  coReadPrompts: {
    en: ["How do you feel when you hear about the Titanic? Is there someone you would have liked to thank?", "What safety rule do we follow at home or in the car? What might have led to it?", "Why is it hard to be ready for something everyone thinks will never happen?"],
    vi: ["Nghe chuyện tàu Titanic, con cảm thấy thế nào? Con muốn cảm ơn ai trong câu chuyện này?", "Ở nhà hay trên xe, mình có quy tắc an toàn nào? Theo con vì sao có quy tắc ấy?", "Vì sao người ta khó chuẩn bị cho một chuyện mà ai cũng nghĩ sẽ không xảy ra?"],
  },
  content: {
    en: {
      kids: {
        title: "What happened to the Titanic?",
        dek: "Walls inside the ship held back water, but only up to a point.",
        body: "In 1912 a huge new ship called the Titanic scraped an iceberg at night. Water came in through small gaps in her side.\n\nThe ship had strong walls inside, making 16 parts. She could float with the first four parts full of water. But six parts were filling. That was too many, and the ship sank.\n\nMany people died, and we remember them with care. Because of that night, ships now carry enough lifeboats, and people watch for icebergs.",
        keyTakeaways: ["Walls inside a ship can stop water from spreading.", "Too many parts filled with water.", "New safety rules have helped protect people ever since."],
        didYouKnow: "People still watch the Atlantic for icebergs and warn ships about them.",
        quiz: { question: "What do the walls inside a ship do?", choices: ["They stop water from spreading", "They make the ship go faster", "They keep fish out"], correctIndex: 0, explanation: "If one part leaks, the walls keep the other parts dry." },
        previewQuestion: "Guess: why does a ship have walls deep inside?",
        tryAtHome: { title: "The ice cube tray test", materials: ["A plastic ice cube tray", "A sink or bowl of water", "A small cup", "A grown-up"], steps: ["Float the empty tray on the water.", "Pour water into one middle cup of the tray. It still floats.", "Fill the cups at one end, one by one.", "Watch the tray tip. Water starts to run from cup to cup."] },
      },
      explorer: {
        title: "Sixteen compartments, six leaks",
        dek: "The Titanic was built to survive a leak. This one was spread too wide.",
        body: "Late on 14 April 1912, the Titanic sideswiped an iceberg in the North Atlantic. The gaps in her side added up to little more than a square meter. The trouble was where they were.\n\nFifteen bulkheads split the lower part of the ship into 16 compartments. She was designed to float with the first four flooded. The iceberg opened six. As they filled, the bow went down. The bulkheads were not sealed at the top, so water ran over them into the next compartment, like water in a tipped ice cube tray. The ship sank in 2 hours and 40 minutes.\n\nAbout 1,500 of some 2,200 people died. There were lifeboat places for only 1,178. After this loss, countries agreed on new rules for lifeboats, drills and radio, and began an ice patrol that still works today.",
        keyTakeaways: ["The leak was small but reached six compartments.", "Water spilled over the tops of the bulkheads as the bow sank.", "The disaster led to the first international safety rules in 1914."],
        didYouKnow: "The builders never promised that the Titanic was “unsinkable”. They said “practically unsinkable”.",
        quiz: { question: "Why did water reach compartments that were not damaged?", choices: ["The iceberg came back and hit again", "It spilled over the inner walls", "Heavy rain slowly filled them up"], correctIndex: 1, explanation: "The walls, called bulkheads, stopped not far above the waterline. The sinking bow brought their tops under." },
        previewQuestion: "How can a small leak be worse than a big one?",
        tryAtHome: { title: "Design a safer hull", materials: ["A plastic food box", "Modelling clay", "Coins", "A bowl of water", "A small cup"], steps: ["Use clay to build two low walls across the inside of the box.", "Float it with a few coins inside. Pour water into the end part and see when it spills over.", "Empty and dry the box. Build the walls taller and try again.", "Which design holds more water before the box goes under?"] },
      },
      adult: {
        title: "Why a ship designed to survive did not",
        dek: "The Titanic had real protection against flooding. The damage went past its limits, and the evacuation had limits of its own.",
        body: "A ship floats while the water she pushes aside weighs as much as she does. Flooding uses up her spare buoyancy. Bulkheads ration that loss by holding water in one place.\n\nThe Titanic had 15 of them, and she could survive with the first four compartments open. At 11:40 pm on 14 April 1912, the iceberg opened six over about 90 meters of her length. Edward Wilding, a naval architect from her builders, told the British inquiry that the openings must have added up to about 12 square feet. Surveys of the wreck later found narrow gaps very close to his figure. As the bow went down, water passed over the tops of the bulkheads, some of which ended about 3.4 meters above the waterline.\n\nMaterials may have played a part. The US National Institute of Standards and Technology found that the steel was brittle in icy water and that iron rivets held a lot of slag, a glassy impurity. How much this changed the outcome is still discussed.\n\nThe number of deaths, about 1,500, had other causes too. The ship was traveling at about 22 knots despite ice warnings. Lifeboats could hold 1,178 people, and many left with empty seats. In 1914, nations adopted the first SOLAS convention. Later versions still set the rules for ship safety.",
        keyTakeaways: ["Compartments limit flooding only while water stays below the tops of the walls.", "Openings of about 1.1 square meters were enough, because they crossed six compartments.", "SOLAS, first adopted in 1914, grew directly from the disaster."],
        didYouKnow: "The wreck was found on 1 September 1985, about 3,800 meters down. A plaque left there in 1986 asks that it be left undisturbed in memory of those who died.",
        quiz: { question: "What did Edward Wilding work out for the inquiry?", choices: ["The exact weight of the iceberg", "The number of rivets that were lost", "The total size of the openings"], correctIndex: 2, explanation: "He worked backwards from how fast the forward compartments had filled, and got only about 12 square feet." },
        previewQuestion: "What does it take to sink a ship that is built to survive leaks?",
      },
      deep_dive: {
        title: "Reserve buoyancy, bulkheads and evidence from the wreck",
        dek: "The loss of the Titanic can be read as a problem in subdivision, in materials, and in how institutions prepare for rare events.",
        body: "Naval architects speak of reserve buoyancy: the watertight volume above the waterline. Every tonne of water that enters uses some of it. Subdivision sets how much can enter from one wound. The Titanic could stay afloat with any two compartments flooded, or with the first four. The iceberg damaged the forepeak, three holds, boiler room 6 and a small part of boiler room 5. That was six in a row at one end, the worst place for trim.\n\nTrim is the key to what followed. Flooding at the bow turned the ship nose down and brought the tops of the bulkheads under water. Each compartment then fed the next. About 13,500 long tons of water entered in the first 45 minutes, while all the pumps together could move about 1,700 an hour. Some writers have argued that a ship without bulkheads would have settled level and lasted longer. That claim is disputed, and it leaves out the risk of capsizing.\n\nThe wreck supplied new evidence. Sonar surveys showed separate slits along the plate seams, not a single gash. That fits rivets failing and seams opening. Tests at the US National Institute of Standards and Technology found steel that turned brittle at a high temperature for its type, and wrought-iron rivets rich in slag. Records from the shipyard, studied by Jennifer Hooper McCarty and Timothy Foecke, suggest that a cheaper grade of iron was used in part of the hull. A small sample cannot show how typical those rivets were, so this is a contributing factor, not a proven cause.\n\nInstitutions failed as well. The lifeboat rules were met, yet the boats had room for 1,178 of about 2,200 people on board. The White Star Line later raised the bulkheads and extended the double hull of her sister ship. The first SOLAS convention followed in 1914, with new versions in 1929, 1948, 1960 and 1974. For the families of about 1,500 people this came too late. It has protected travelers ever since.",
        keyTakeaways: ["Six adjoining compartments at one end were beyond what the design allowed.", "Wreck evidence points to opened seams, not one long tear.", "Rivet quality is a plausible factor whose weight is not settled."],
        didYouKnow: "At least 35,000 long tons of water are thought to have entered before the end. The pumps would have needed more than 20 hours to move that much.",
        quiz: { question: "Why was flooding at the bow worse than the same flooding spread along the ship?", choices: ["It tipped the ship forward", "The bow held all of the lifeboats", "Seawater is heavier at the bow"], correctIndex: 0, explanation: "Trim by the bow put the tops of the bulkheads under water, so each flooded compartment could spill into the next." },
        previewQuestion: "Can a design meet every rule and still not be safe enough?",
        openQuestions: ["How much did weak rivets widen the damage, compared with the force of the blow alone?", "Would different bulkheads have kept the ship afloat until help came?", "How should designers decide which rare accidents a ship must survive?"],
      },
    },
    vi: {
      kids: {
        title: "Chuyện gì đã xảy ra với tàu Titanic?",
        dek: "Các bức vách trong tàu chặn được nước, nhưng chỉ đến một mức nào đó.",
        body: "Năm 1912, một con tàu mới rất lớn tên là Titanic quệt vào tảng băng trôi giữa đêm. Nước tràn vào qua những khe nhỏ bên thân tàu.\n\nBên trong tàu có những bức vách chắc chắn, chia thành 16 khoang. Nếu bốn khoang đầu đầy nước, tàu vẫn nổi được. Nhưng lần này có tới sáu khoang bị ngập. Như thế là quá nhiều, và con tàu đã chìm.\n\nRất nhiều người đã mất, và chúng ta luôn trân trọng tưởng nhớ họ. Từ đêm ấy, tàu biển phải có đủ xuồng cứu sinh, và luôn có người canh chừng băng trôi.",
        keyTakeaways: ["Vách ngăn trong tàu giúp nước không lan ra.", "Có quá nhiều khoang bị ngập nước.", "Nhờ quy tắc an toàn mới, mọi người đi biển an toàn hơn."],
        didYouKnow: "Đến nay vẫn có người theo dõi băng trôi ở Đại Tây Dương để báo cho các con tàu.",
        quiz: { question: "Các bức vách bên trong tàu để làm gì?", choices: ["Chặn không cho nước lan ra", "Giúp tàu chạy nhanh hơn", "Không cho cá vào"], correctIndex: 0, explanation: "Nếu một khoang bị rò, các bức vách giữ cho những khoang khác được khô." },
        previewQuestion: "Đoán xem: vì sao sâu trong lòng tàu lại có những bức vách?",
        tryAtHome: { title: "Thử với khay làm đá", materials: ["Một khay làm đá bằng nhựa", "Chậu nước", "Một cái cốc nhỏ", "Một người lớn"], steps: ["Thả khay không lên mặt nước.", "Rót nước vào một ô ở giữa. Khay vẫn nổi.", "Rót đầy các ô ở một đầu, từng ô một.", "Xem khay nghiêng đi. Nước bắt đầu chảy từ ô này sang ô khác."] },
      },
      explorer: {
        title: "Mười sáu khoang, sáu chỗ rò",
        dek: "Tàu Titanic được đóng để chịu được rò nước. Nhưng lần này nước vào ở quá nhiều khoang.",
        body: "Khuya ngày 14 tháng 4 năm 1912, tàu Titanic quệt hông vào một tảng băng trôi ở Bắc Đại Tây Dương. Các khe hở cộng lại chỉ hơn một mét vuông. Điều tai hại là vị trí của chúng.\n\nMười lăm vách ngăn chia phần dưới con tàu thành 16 khoang. Tàu được thiết kế để vẫn nổi khi bốn khoang đầu bị ngập. Tảng băng làm hở tới sáu khoang. Khi các khoang này đầy nước, mũi tàu chúi xuống. Vách ngăn lại không kín ở phía trên, nên nước tràn qua đỉnh vách sang khoang kế tiếp, giống như nước trong khay đá bị nghiêng. Con tàu chìm sau 2 giờ 40 phút.\n\nTrong khoảng 2.200 người, chừng 1.500 người đã mất. Xuồng cứu sinh chỉ đủ chỗ cho 1.178 người. Sau mất mát ấy, các nước thống nhất quy tắc mới về xuồng cứu sinh, việc tập dượt và liên lạc vô tuyến, đồng thời lập đội tuần tra băng trôi vẫn còn làm việc đến ngày nay.",
        keyTakeaways: ["Chỗ rò nhỏ nhưng trải dài qua tới sáu khoang.", "Mũi tàu chúi xuống làm nước tràn qua đỉnh vách ngăn.", "Thảm họa dẫn tới bộ quy tắc an toàn quốc tế đầu tiên năm 1914."],
        didYouKnow: "Hãng đóng tàu chưa từng hứa Titanic “không thể chìm”. Họ chỉ nói “gần như không thể chìm”.",
        quiz: { question: "Vì sao nước vào được cả những khoang không bị hỏng?", choices: ["Tảng băng quay lại và đâm lần nữa", "Nước tràn qua đỉnh các vách ngăn", "Mưa to rơi vào làm đầy khoang"], correctIndex: 1, explanation: "Vách chỉ cao hơn mực nước một chút, mũi tàu chúi xuống nên đỉnh vách cũng chìm dưới nước." },
        previewQuestion: "Vì sao một chỗ rò nhỏ lại có thể tệ hơn một chỗ rò lớn?",
        tryAtHome: { title: "Thiết kế thân tàu an toàn hơn", materials: ["Một hộp nhựa đựng thức ăn", "Đất nặn", "Vài đồng xu", "Chậu nước", "Một cái cốc nhỏ"], steps: ["Dùng đất nặn đắp hai bức vách thấp chắn ngang trong hộp.", "Bỏ vài đồng xu vào rồi thả nổi. Rót nước vào khoang ở đầu, xem khi nào nước tràn sang khoang khác.", "Đổ nước ra, lau khô. Đắp vách cao hơn rồi thử lại.", "Kiểu nào chứa được nhiều nước hơn trước khi hộp chìm?"] },
      },
      adult: {
        title: "Vì sao con tàu được thiết kế để sống sót lại không qua khỏi",
        dek: "Titanic thật sự có hệ thống chống ngập. Nhưng hư hại vượt quá giới hạn, và việc sơ tán cũng có những giới hạn riêng.",
        body: "Tàu nổi khi phần nước nó đẩy ra nặng bằng chính nó. Nước tràn vào sẽ ăn dần phần sức nổi dự trữ. Vách ngăn hạn chế mất mát ấy bằng cách giữ nước ở một chỗ.\n\nTitanic có 15 vách như thế và có thể sống sót khi bốn khoang đầu bị thủng. Lúc 23 giờ 40 ngày 14 tháng 4 năm 1912, tảng băng làm hở sáu khoang trên chiều dài khoảng 90 mét. Edward Wilding, kỹ sư thiết kế của hãng đóng tàu, nói với ủy ban điều tra của Anh rằng tổng diện tích các khe hở chỉ chừng 12 foot vuông, tức khoảng 1,1 mét vuông. Các cuộc khảo sát xác tàu về sau tìm thấy những khe hẹp có tổng diện tích rất gần con số ấy. Khi mũi tàu chúi xuống, nước vượt qua đỉnh vách, có vách chỉ cao hơn mực nước khoảng 3,4 mét.\n\nVật liệu có thể cũng góp phần. Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ thấy thép vỏ tàu trở nên giòn trong nước lạnh gần đóng băng, còn đinh tán bằng sắt chứa nhiều xỉ, một loại tạp chất giống thủy tinh. Điều này ảnh hưởng đến kết cục bao nhiêu thì vẫn còn được bàn luận.\n\nSố người mất, khoảng 1.500, còn do những nguyên nhân khác. Tàu vẫn chạy khoảng 22 hải lý một giờ dù đã nhận cảnh báo có băng. Xuồng cứu sinh chở được 1.178 người, vậy mà nhiều chiếc rời tàu khi còn chỗ trống. Năm 1914, các nước thông qua Công ước SOLAS đầu tiên. Những bản sau này của công ước vẫn là khuôn khổ cho an toàn tàu biển.",
        keyTakeaways: ["Các khoang chỉ chặn được nước khi mực nước còn thấp hơn đỉnh vách.", "Khe hở tổng cộng khoảng 1,1 mét vuông là đủ gây chìm, vì chúng trải dài qua sáu khoang.", "Công ước SOLAS, thông qua lần đầu năm 1914, ra đời trực tiếp từ thảm họa này."],
        didYouKnow: "Xác tàu được tìm thấy ngày 1 tháng 9 năm 1985, ở độ sâu khoảng 3.800 mét. Tấm biển đặt tại đó năm 1986 kêu gọi giữ nguyên nơi này để tưởng nhớ những người đã mất.",
        quiz: { question: "Edward Wilding đã tính ra điều gì cho cuộc điều tra?", choices: ["Cân nặng chính xác của tảng băng", "Số đinh tán đã bị bật mất", "Tổng diện tích các khe hở"], correctIndex: 2, explanation: "Ông tính ngược từ tốc độ ngập của các khoang phía trước và ra kết quả chỉ khoảng 12 foot vuông." },
        previewQuestion: "Điều gì có thể làm chìm một con tàu được đóng để chịu rò nước?",
      },
      deep_dive: {
        title: "Sức nổi dự trữ, vách ngăn và bằng chứng từ xác tàu",
        dek: "Có thể đọc vụ chìm tàu Titanic như một bài toán về chia khoang, về vật liệu, và về cách các tổ chức chuẩn bị cho những sự cố hiếm gặp.",
        body: "Kỹ sư đóng tàu có khái niệm sức nổi dự trữ, tức phần thể tích kín nước nằm phía trên mực nước. Mỗi tấn nước tràn vào lại lấy đi một phần. Cách chia khoang quyết định một vết thủng cho bao nhiêu nước vào. Titanic có thể nổi khi hai khoang bất kỳ bị ngập, hoặc khi bốn khoang đầu bị ngập. Tảng băng làm hỏng khoang mũi, ba hầm hàng, phòng nồi hơi số 6 và một phần nhỏ phòng nồi hơi số 5. Đó là sáu khoang liền nhau ở cùng một đầu, vị trí bất lợi nhất cho sự cân bằng dọc của tàu.\n\nChính độ chúi mũi giải thích những gì xảy ra sau đó. Nước dồn ở mũi làm tàu chúi xuống và đưa đỉnh các vách ngăn xuống dưới mặt nước. Khoang này đầy lại đổ sang khoang kế. Khoảng 13.500 tấn nước (tấn Anh) tràn vào trong 45 phút đầu, trong khi toàn bộ máy bơm cộng lại chỉ hút được chừng 1.700 tấn mỗi giờ. Có tác giả cho rằng nếu không có vách ngăn, tàu sẽ chìm đều và trụ được lâu hơn. Nhận định này còn bị tranh cãi, và nó bỏ qua nguy cơ lật tàu.\n\nXác tàu cung cấp bằng chứng mới. Khảo sát bằng sóng âm cho thấy những khe riêng rẽ chạy dọc mối ghép các tấm thép, chứ không phải một vết rách duy nhất. Điều đó phù hợp với việc đinh tán bị hỏng làm mối ghép bung ra. Thử nghiệm của Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ cho thấy loại thép này đã trở nên giòn ở nhiệt độ khá cao so với thép cùng loại, còn đinh tán sắt rèn chứa nhiều xỉ. Hồ sơ của xưởng đóng tàu, do Jennifer Hooper McCarty và Timothy Foecke nghiên cứu, gợi ý rằng một phần thân tàu dùng loại sắt rẻ hơn. Số mẫu ít ỏi không cho biết những đinh tán ấy có tiêu biểu hay không, nên đây là yếu tố góp phần, chưa phải nguyên nhân đã được chứng minh.\n\nCác tổ chức cũng có thiếu sót. Số xuồng cứu sinh đúng quy định thời đó, nhưng chỉ đủ chỗ cho 1.178 trong khoảng 2.200 người trên tàu. Về sau, hãng White Star nâng cao vách ngăn và mở rộng lớp vỏ kép cho con tàu chị em. Công ước SOLAS đầu tiên ra đời năm 1914, rồi có các bản mới năm 1929, 1948, 1960 và 1974. Với gia đình của khoảng 1.500 người, điều đó đã quá muộn. Nhưng từ ấy đến nay, công ước vẫn bảo vệ những người đi biển.",
        keyTakeaways: ["Sáu khoang liền nhau ở một đầu bị ngập là vượt quá mức thiết kế cho phép.", "Bằng chứng từ xác tàu cho thấy các mối ghép bị bung, không phải một vết rách dài.", "Chất lượng đinh tán là yếu tố hợp lý, nhưng ảnh hưởng đến đâu thì chưa ngã ngũ."],
        didYouKnow: "Người ta ước tính ít nhất 35.000 tấn nước (tấn Anh) đã tràn vào tàu. Để hút hết chừng ấy, các máy bơm phải chạy hơn 20 giờ.",
        quiz: { question: "Vì sao ngập ở mũi lại tệ hơn cùng lượng nước rải đều khắp tàu?", choices: ["Vì tàu bị chúi về phía trước", "Vì mũi tàu chứa hết xuồng cứu sinh", "Vì nước biển ở mũi tàu nặng hơn"], correctIndex: 0, explanation: "Tàu chúi mũi đưa đỉnh vách ngăn xuống dưới mặt nước, khiến khoang đã ngập đổ nước sang khoang kế tiếp." },
        previewQuestion: "Một thiết kế đúng mọi quy định có thể vẫn chưa đủ an toàn không?",
        openQuestions: ["So với riêng lực va chạm, đinh tán yếu đã làm hư hại lan rộng thêm bao nhiêu?", "Nếu vách ngăn được làm khác đi, tàu có nổi được đến khi tàu cứu hộ tới không?", "Nhà thiết kế nên chọn thế nào những tai nạn hiếm mà con tàu phải chịu đựng được?"],
      },
    },
  },
});
