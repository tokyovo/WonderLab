import { defineTopic, svg } from "../../define.ts";

export const howMapsGotBetter = defineTopic({
  slug: "how-maps-got-better",
  category: "history",
  widgetId: null,
  // The islands are invented, so the drawing shows no real coast or border.
  illustrationSvg: svg(
    `<circle cx="28" cy="22" r="1.4" fill="#fff"/><circle cx="96" cy="14" r="1.6" fill="#fff"/><circle cx="150" cy="30" r="1.2" fill="#fff"/><circle cx="212" cy="12" r="1.6" fill="#fff"/><circle cx="300" cy="54" r="1.4" fill="#fff"/><circle cx="64" cy="44" r="1.1" fill="#fff"/>
     <g stroke="#FFD166" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.9"><path d="M252 40 L172 112"/><path d="M118 34 L172 112"/></g>
     <g transform="translate(252 36) rotate(28)"><rect x="-7" y="-6" width="14" height="12" rx="2" fill="#E9ECEF"/><rect x="-28" y="-5" width="18" height="10" fill="#4895EF"/><rect x="10" y="-5" width="18" height="10" fill="#4895EF"/><path d="M-22 -5 v10 M-16 -5 v10 M16 -5 v10 M22 -5 v10" stroke="#1D3557"/><circle cy="9" r="3" fill="#FFD166"/></g>
     <g transform="translate(118 30) rotate(-20) scale(0.8)"><rect x="-7" y="-6" width="14" height="12" rx="2" fill="#E9ECEF"/><rect x="-28" y="-5" width="18" height="10" fill="#4895EF"/><rect x="10" y="-5" width="18" height="10" fill="#4895EF"/><circle cy="9" r="3" fill="#FFD166"/></g>
     <path d="M26 84 L98 72 L172 86 L244 72 L300 84 L300 180 L244 168 L172 182 L98 168 L26 180 Z" fill="#F4E1B0"/>
     <path d="M98 72 L172 86 L172 182 L98 168 Z M244 72 L300 84 L300 180 L244 168 Z" fill="#E6CB8B"/>
     <g stroke="#8FB8C9" stroke-width="1" fill="none" opacity="0.9">
       <path d="M26 108 L98 96 L172 110 L244 96 L300 108 M26 132 L98 120 L172 134 L244 120 L300 132 M26 156 L98 144 L172 158 L244 144 L300 156"/>
       <path d="M62 78 V174 M135 79 V175 M208 79 V175 M272 78 V174"/>
     </g>
     <path d="M112 104 Q126 92 142 102 Q160 98 170 110 Q178 124 164 132 Q160 146 144 142 Q128 150 120 136 Q104 122 112 104 Z" fill="#74A57F" stroke="#3F6B4D" stroke-width="1.6"/>
     <path d="M204 126 Q216 116 230 124 Q240 136 228 146 Q210 152 204 140 Z" fill="#74A57F" stroke="#3F6B4D" stroke-width="1.6"/>
     <path d="M126 124 l8 -14 l7 10 l5 -7 l8 13 z" fill="#8D6E4F"/><path d="M134 110 l3 5 l-5 1 z" fill="#fff"/>
     <path d="M172 112 q-7 -10 0 -16 q8 6 0 16" fill="#E63946"/><circle cx="172" cy="102" r="2.4" fill="#fff"/>
     <path d="M178 138 q12 14 26 -2" stroke="#E63946" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
     <path d="M184 154 l14 0 l-3 6 h-8 z" fill="#6B4226"/><path d="M191 153 V140 L200 150 Z" fill="#fff"/>
     <g transform="translate(56 130)"><circle r="21" fill="#C98B2B"/><circle r="17" fill="#FFF8E7"/><path d="M0 -14 L4 0 L0 14 L-4 0 Z" fill="#457B9D"/><path d="M0 -14 L4 0 L-4 0 Z" fill="#E63946"/><path d="M-14 0 h4 M10 0 h4" stroke="#6B4226" stroke-width="1.6"/><circle r="2" fill="#2B2D42"/></g>
     <g transform="translate(272 132)"><rect x="-3" y="-27" width="6" height="7" fill="#C98B2B"/><circle cy="-29" r="4" fill="none" stroke="#C98B2B" stroke-width="2"/><circle r="20" fill="#C98B2B"/><circle r="16" fill="#FFF8E7"/><path d="M0 -13 v3 M0 10 v3 M-13 0 h3 M10 0 h3" stroke="#2B2D42" stroke-width="1.6"/><path d="M0 0 V-9 M0 0 L7 4" stroke="#2B2D42" stroke-width="2.2" stroke-linecap="round"/></g>`,
    "#1D3557",
  ),
  relatedSlugs: ["polynesian-wayfinding", "how-writing-began", "how-telescopes-see-the-past"],
  vocabulary: [
    { id: "latitude", term: { en: "latitude", vi: "vĩ độ" }, explanation: { en: "How far north or south of the equator a place is, in degrees.", vi: "Số độ cho biết một nơi nằm xa xích đạo về phía bắc hay phía nam bao nhiêu." } },
    { id: "longitude", term: { en: "longitude", vi: "kinh độ" }, explanation: { en: "How far east or west of a chosen line through Greenwich a place is, in degrees.", vi: "Số độ cho biết một nơi nằm về phía đông hay phía tây đường kinh tuyến gốc đi qua Greenwich." } },
    { id: "projection", term: { en: "map projection", vi: "phép chiếu bản đồ" }, explanation: { en: "A set of rules for drawing the round Earth on a flat sheet. Every projection stretches something.", vi: "Quy tắc để vẽ Trái Đất tròn lên mặt phẳng. Phép chiếu nào cũng làm méo một thứ gì đó." } },
    { id: "triangulation", term: { en: "triangulation", vi: "phép đo tam giác" }, explanation: { en: "Measuring land with a chain of triangles: one side and the angles give you the other sides.", vi: "Cách đo đất bằng một chuỗi tam giác: biết một cạnh và các góc thì tính được những cạnh còn lại." } },
  ],
  mythReality: {
    en: { myth: "A modern flat world map shows every country at its true size.", reality: "No flat map can keep everything true. On Mercator's map, Greenland looks about as big as Africa, which is really 14 times larger. Only a globe keeps shapes, sizes and distances together." },
    vi: { myth: "Bản đồ thế giới phẳng ngày nay vẽ nước nào cũng đúng kích thước thật.", reality: "Không bản đồ phẳng nào giữ đúng được mọi thứ. Trên bản đồ Mercator, Greenland trông to ngang châu Phi, trong khi châu Phi lớn gấp 14 lần. Chỉ quả địa cầu mới giữ đúng cả hình dạng, kích thước lẫn khoảng cách." },
  },
  prediction: {
    en: { question: "Guess first: what did an 18th-century sailor need most to find how far east or west the ship was?", choices: ["A bigger map", "A longer rope", "An accurate clock"], correctIndex: 2, explanation: "Earth turns at a steady rate, so a difference in time is a difference in longitude." },
    vi: { question: "Đoán trước nhé: ở thế kỷ 18, thủy thủ cần gì nhất để biết tàu đang ở xa về phía đông hay tây bao nhiêu?", choices: ["Một tấm bản đồ to và đẹp hơn", "Một sợi dây thừng dài hơn", "Một chiếc đồng hồ thật đúng"], correctIndex: 2, explanation: "Trái Đất quay đều, nên chênh lệch về giờ cũng là chênh lệch về kinh độ." },
  },
  coReadPrompts: {
    en: ["How would you explain the way to school without a map?", "What would you leave off a map of our street, and why?", "Look at a globe and a flat map together. Which land changes size the most?"],
    vi: ["Không có bản đồ, con sẽ chỉ đường đến trường thế nào?", "Nếu vẽ bản đồ khu phố mình, con sẽ bỏ bớt thứ gì? Vì sao?", "Cùng xem quả địa cầu và bản đồ phẳng. Vùng đất nào thay đổi kích thước nhiều nhất?"],
  },
  content: {
    en: {
      kids: {
        title: "How did maps get so good?",
        dek: "Lines, compasses, clocks and satellites each made maps better.",
        body: "One very old map of the world is a small piece of clay from Babylon. It shows the land as a circle with sea around it. Pretty, but not much help on a trip!\n\nThen people drew lines across maps, so every place had two numbers. Sailors used a compass to draw coasts. A clock that worked on a rocking ship told them how far east or west they had gone. Today, satellites with clocks inside tell your phone where you are.",
        keyTakeaways: ["Two numbers can name any place on Earth.", "A good clock helps you find east and west.", "Satellites help your phone find where you are."],
        didYouKnow: "Earth turns, so when it is lunchtime for you, it is bedtime for someone else.",
        quiz: { question: "What helped sailors know how far east or west they were?", choices: ["A parrot", "A clock", "A bigger sail"], correctIndex: 1, explanation: "They compared the time at home with the time where they were." },
        previewQuestion: "Guess: how can a clock help you make a map?",
        tryAtHome: { title: "Treasure on a grid", materials: ["Paper", "A ruler", "Pencils"], steps: ["Draw an island. Draw lines across and down to make squares.", "Put numbers along the bottom and letters up the side.", "Hide a treasure in one square, but keep it secret.", "Tell a friend only the letter and the number. Can they find it?"] },
      },
      explorer: {
        title: "Grids, compasses and a very good clock",
        dek: "Better maps came from better measuring, and the hardest thing to measure was east and west.",
        body: "About the year 140, Ptolemy listed some 8,000 places with two numbers each, much like latitude and longitude today. His idea was excellent, but his numbers were often wrong. Travellers could only tell him things like “ten days north”.\n\nAround 1300, sailors with compasses drew charts with far better coastlines. In 1569 Gerardus Mercator made a flat map on which a straight line keeps one compass direction. The price is size: lands near the poles look huge.\n\nLatitude can be found from the Sun or stars. Longitude needs time. Earth turns 15 degrees an hour, so if your clock from home is two hours ahead of local noon, you are 30 degrees west. No clock worked well on a rolling ship until John Harrison built one. His best, H4, was tested at sea in 1761. GPS uses the same idea: exact clocks, now in space.",
        keyTakeaways: ["Ptolemy gave places two numbers nearly 1,900 years ago.", "Mercator's map keeps directions but stretches sizes.", "Longitude was solved with an accurate clock."],
        didYouKnow: "Harrison's prize-winning sea clock, called H4, looked like a big pocket watch.",
        quiz: { question: "Your home clock says 2 in the afternoon, but it is noon where you are. Where are you?", choices: ["30 degrees west of home", "30 degrees east of home", "15 degrees north of home"], correctIndex: 0, explanation: "Two hours is 2 × 15 = 30 degrees. Your noon comes later than home's, so you are west." },
        previewQuestion: "Why was it harder to find longitude than latitude?",
        tryAtHome: { title: "Flatten a peel", materials: ["An orange", "A marker", "A table"], steps: ["Draw a few shapes on the orange: one in the middle and one near the top.", "Peel it with a grown-up in as few pieces as you can.", "Press the peel flat on the table.", "Look where it tears and stretches. A mapmaker has to choose how to fill those gaps."] },
      },
      adult: {
        title: "Better maps, one measurement at a time",
        dek: "Accuracy came from solving separate problems: position, direction, flattening the globe, and time.",
        body: "A Babylonian tablet of about the 6th century BC shows the world as a disc ringed by water. It is a picture of an idea. Greek scholars made maps a matter of measurement. Eratosthenes estimated Earth's size around 250 BC, and Ptolemy, about AD 140, gave coordinates for roughly 8,000 places. He used too small an Earth, so his Mediterranean spans 62 degrees instead of 42.\n\nKnowledge kept moving. In the 9th century al-Khwarizmi listed latitudes and longitudes for 2,402 places, and his maps improved on Ptolemy's. From about 1300, compass-based portolan charts showed coasts with new accuracy.\n\nMercator's 1569 projection answered one need. A line of constant compass bearing is straight on it. Areas swell toward the poles, however, so it is a poor choice for comparing countries. As the US Geological Survey puts it, every flat map misrepresents Earth in some way. The right question is what a map is for.\n\nLongitude was the last great gap. Gemma Frisius proposed in 1530 that a clock could give it, but no clock was good enough at sea. John Harrison spent decades on the problem. His fourth timekeeper passed its trials in the 1760s. Today, GPS receivers time radio signals from satellites whose clocks are good to about 40 billionths of a second.",
        keyTakeaways: ["A map can be right about position and still wrong about size.", "Scholars writing in Arabic improved on Ptolemy's coordinates.", "Clocks solved longitude in the 1760s, and they run GPS today."],
        didYouKnow: "On a test voyage in 1736, Harrison's first sea clock showed that the ship was 60 miles off course, closer to danger than the officers believed.",
        quiz: { question: "Why is Mercator's map still useful for navigation?", choices: ["It shows the size of every country correctly", "It was drawn from satellite photos", "A straight line keeps one direction"], correctIndex: 2, explanation: "On this map, a straight line follows one compass direction. That lets a navigator rule a line and steer by its bearing." },
        previewQuestion: "What makes one map better than another?",
      },
      deep_dive: {
        title: "Coordinates, projections and time: a history of map error",
        dek: "Each advance in mapping removed one kind of error and made the next one visible.",
        body: "It helps to ask where a map's errors come from. Ptolemy's Geography, about AD 140, set out the theory well. It used a grid of degrees and discussed projections. Its data were weak. Few places had been fixed by astronomy, and most distances came from travelers' reports. He also took a value for Earth's circumference that was too small. His error is systematic: the Mediterranean covers 62 degrees of longitude in place of 42.\n\nBetter data came by several routes. In the 9th century al-Khwarizmi's tables gave 2,402 places. Around the year 1000 al-Biruni used triangulation and found an Earth radius often converted as about 6,340 km. Today's figure is about 6,371 km, though nobody is sure of the exact length of his unit. In Europe, Gemma Frisius described surveying by triangulation in 1533. Measure one baseline and many angles, and trigonometry supplies the rest. Later in the 17th century Picard and the Cassini family began covering France with a network of such triangles.\n\nProjection is a different kind of error, because no skill removes it. A sphere cannot be flattened without distortion. A map may keep angles, or areas, or some distances, but never all of them. Mercator kept angles. The cost is that area at latitude φ is stretched by 1/cos²φ, which is 4 times at 60 degrees. So Greenland seems to rival Africa, although Africa is about 14 times larger.\n\nLongitude turned mapping into a problem of time. Earth turns one degree in four minutes, so a clock wrong by four minutes puts a ship at the equator about 111 km off. Rivals to the clock, such as measuring the Moon against the stars or watching Jupiter's moons, worked but were hard to use on deck. In the Barbados trial of 1764, Harrison's H4 stayed within the strictest limit of the 1714 Longitude Act. GPS repeats the logic at the speed of light. An error of 40 billionths of a second is about 12 meters.",
        keyTakeaways: ["Ptolemy's method was sound, but his data and Earth size were not.", "Projection error can be chosen, never removed.", "Four minutes of clock error equals one degree of longitude."],
        didYouKnow: "Accuracy is not only about tools. Ptolemy knew that hand-copied maps would drift, so he published the coordinates and instructions to let readers redraw them.",
        quiz: { question: "How much does Mercator's projection enlarge areas at 60 degrees latitude?", choices: ["2 times", "4 times", "14 times"], correctIndex: 1, explanation: "The stretch is 1/cos²(60°) = 1/0.25 = 4." },
        previewQuestion: "Which map errors can be fixed, and which can only be moved around?",
        openQuestions: ["Did Ptolemy's own book include a world map, or were the maps added later?", "How much did European mapmakers owe to Islamic tables and maps?", "Which projection should schools use when they teach the sizes of continents?"],
      },
    },
    vi: {
      kids: {
        title: "Vì sao bản đồ ngày nay tốt đến thế?",
        dek: "Đường kẻ, la bàn, đồng hồ và vệ tinh đã giúp bản đồ tốt dần lên.",
        body: "Có một tấm bản đồ thế giới rất cổ, chỉ là một miếng đất sét nhỏ ở Babylon. Trên đó, đất liền là hình tròn, chung quanh là biển. Đẹp thật, nhưng mang đi đường thì chẳng giúp được mấy!\n\nRồi người ta kẻ các đường lên bản đồ, để mỗi nơi có hai con số. Thủy thủ dùng la bàn để vẽ bờ biển. Có chiếc đồng hồ chạy đúng trên tàu lắc lư, họ biết mình đã đi xa về phía đông hay phía tây bao nhiêu. Ngày nay, các vệ tinh mang đồng hồ giúp điện thoại của bố mẹ biết mình đang ở đâu.",
        keyTakeaways: ["Chỉ cần hai con số là chỉ được mọi nơi trên Trái Đất.", "Đồng hồ chuẩn giúp biết mình ở xa về phía đông hay phía tây.", "Vệ tinh giúp điện thoại biết mình đang ở đâu."],
        didYouKnow: "Trái Đất quay, nên khi bạn ăn trưa thì ở nơi khác có bạn nhỏ đang đi ngủ.",
        quiz: { question: "Thứ gì giúp thủy thủ biết mình ở xa về phía đông hay tây bao nhiêu?", choices: ["Một chú vẹt", "Một chiếc đồng hồ", "Một cánh buồm to hơn"], correctIndex: 1, explanation: "Họ so giờ ở nhà với giờ ở nơi con tàu đang đứng." },
        previewQuestion: "Đoán xem: đồng hồ giúp vẽ bản đồ bằng cách nào?",
        tryAtHome: { title: "Kho báu trên ô vuông", materials: ["Giấy", "Thước kẻ", "Bút chì"], steps: ["Vẽ một hòn đảo. Kẻ các đường ngang dọc thành ô vuông.", "Ghi số dọc cạnh dưới và chữ cái dọc cạnh bên.", "Giấu kho báu vào một ô và giữ bí mật.", "Chỉ nói cho bạn chữ và số của ô đó. Bạn có tìm ra không?"] },
      },
      explorer: {
        title: "Đường kẻ, la bàn và một chiếc đồng hồ thật chuẩn",
        dek: "Muốn bản đồ tốt hơn thì phải đo tốt hơn, và khó đo nhất là đông với tây.",
        body: "Khoảng năm 140, Ptolemy liệt kê chừng 8.000 địa điểm, mỗi nơi hai con số, rất giống vĩ độ và kinh độ ngày nay. Ý tưởng thì tuyệt vời, nhưng nhiều con số lại sai. Người đi đường chỉ kể được những điều như “đi về phía bắc mười ngày thì tới”.\n\nKhoảng năm 1300, thủy thủ dùng la bàn vẽ được bờ biển đúng hơn hẳn. Năm 1569, Gerardus Mercator làm một bản đồ phẳng mà đường thẳng trên đó giữ đúng một hướng la bàn. Đổi lại, kích thước bị sai: những vùng gần hai cực trông to khổng lồ.\n\nVĩ độ tìm được nhờ Mặt Trời hay các ngôi sao. Còn kinh độ thì cần biết giờ. Mỗi giờ Trái Đất quay 15 độ, nên nếu chỗ bạn đang là giữa trưa mà đồng hồ giữ giờ ở nhà đã chỉ 2 giờ chiều, bạn đang ở phía tây nhà mình 30 độ. Trước đây không đồng hồ nào chạy đúng trên con tàu lắc lư, cho đến khi John Harrison chế tạo được. Chiếc tốt nhất của ông, H4, được thử trên biển năm 1761. GPS cũng dùng ý tưởng đó, chỉ khác là đồng hồ nay ở trên vũ trụ.",
        keyTakeaways: ["Gần 1.900 năm trước, Ptolemy đã gán cho mỗi nơi hai con số.", "Bản đồ Mercator giữ đúng hướng nhưng làm sai kích thước.", "Bài toán kinh độ được giải bằng một chiếc đồng hồ chính xác."],
        didYouKnow: "Chiếc đồng hồ đi biển nổi tiếng của Harrison, tên là H4, trông như một chiếc đồng hồ bỏ túi cỡ lớn.",
        quiz: { question: "Đồng hồ giữ giờ ở nhà chỉ 2 giờ chiều, nhưng chỗ bạn đang là 12 giờ trưa. Bạn ở đâu?", choices: ["30 độ về phía tây của nhà", "30 độ về phía đông của nhà", "15 độ về phía bắc của nhà"], correctIndex: 0, explanation: "Hai giờ là 2 × 15 = 30 độ. Buổi trưa của bạn đến sau ở nhà, nên bạn ở phía tây." },
        previewQuestion: "Vì sao tìm kinh độ khó hơn tìm vĩ độ?",
        tryAtHome: { title: "Ép phẳng vỏ cam", materials: ["Một quả cam", "Bút dạ", "Mặt bàn"], steps: ["Vẽ vài hình lên quả cam: một hình ở giữa, một hình gần cuống.", "Cùng người lớn bóc vỏ, cố để càng ít mảnh càng tốt.", "Ép vỏ cam xuống mặt bàn cho phẳng.", "Xem chỗ nào bị rách, chỗ nào bị giãn. Người vẽ bản đồ phải chọn cách lấp những chỗ hở ấy."] },
      },
      adult: {
        title: "Bản đồ tốt dần lên sau mỗi phép đo",
        dek: "Độ chính xác đến từ việc giải từng bài toán: vị trí, hướng, cách trải phẳng quả cầu và thời gian.",
        body: "Một tấm đất sét Babylon khoảng thế kỷ 6 trước Công nguyên vẽ thế giới như chiếc đĩa có nước bao quanh. Đó là hình ảnh của một ý niệm. Các học giả Hy Lạp thì biến bản đồ thành chuyện đo đạc. Eratosthenes ước tính kích thước Trái Đất vào khoảng năm 250 trước Công nguyên. Ptolemy, khoảng năm 140, ghi tọa độ của chừng 8.000 địa điểm. Vì dùng số đo Trái Đất quá nhỏ, ông vẽ Địa Trung Hải trải dài 62 độ thay vì 42.\n\nTri thức tiếp tục được truyền đi. Thế kỷ 9, al-Khwarizmi lập bảng vĩ độ và kinh độ cho 2.402 địa điểm, và bản đồ của ông chính xác hơn của Ptolemy. Từ khoảng năm 1300, hải đồ portolan vẽ nhờ la bàn thể hiện bờ biển chính xác hơn bao giờ hết.\n\nPhép chiếu năm 1569 của Mercator đáp ứng một nhu cầu cụ thể: đường đi giữ nguyên một hướng la bàn sẽ là đường thẳng. Nhưng diện tích phình ra khi càng gần hai cực, nên không nên dùng nó để so sánh các nước. Như Cục Khảo sát Địa chất Hoa Kỳ nói, bản đồ phẳng nào cũng thể hiện sai Trái Đất theo một cách nào đó. Câu hỏi đúng là: bản đồ này dùng để làm gì?\n\nKinh độ là lỗ hổng lớn cuối cùng. Năm 1530, Gemma Frisius đề xuất dùng đồng hồ để tìm kinh độ, nhưng khi ấy chưa có đồng hồ nào đủ tốt trên biển. John Harrison dành hàng chục năm cho bài toán này, và chiếc thứ tư của ông vượt qua các cuộc thử trong thập niên 1760. Ngày nay, máy thu GPS đo thời gian tín hiệu vô tuyến bay từ những vệ tinh có đồng hồ chính xác đến khoảng 40 phần tỉ giây.",
        keyTakeaways: ["Bản đồ có thể đúng về vị trí mà vẫn sai về kích thước.", "Các học giả viết bằng tiếng Ả Rập đã cải tiến tọa độ của Ptolemy.", "Đồng hồ giải bài toán kinh độ ở thập niên 1760 và nay vận hành GPS."],
        didYouKnow: "Trong chuyến thử năm 1736, chiếc đồng hồ đi biển đầu tiên của Harrison cho thấy tàu đã lệch 60 dặm, gần chỗ nguy hiểm hơn các sĩ quan tưởng.",
        quiz: { question: "Vì sao bản đồ Mercator vẫn hữu ích cho việc đi biển?", choices: ["Nó thể hiện đúng diện tích mọi nước", "Nó được vẽ lại từ ảnh vệ tinh", "Đường thẳng giữ nguyên một hướng"], correctIndex: 2, explanation: "Trên bản đồ này, đường thẳng giữ nguyên một hướng la bàn. Người đi biển kẻ một đường thẳng rồi lái theo đúng hướng đó." },
        previewQuestion: "Điều gì khiến một tấm bản đồ tốt hơn tấm khác?",
      },
      deep_dive: {
        title: "Tọa độ, phép chiếu và thời gian: lịch sử của sai số bản đồ",
        dek: "Mỗi bước tiến của ngành bản đồ xóa đi một loại sai số và làm lộ ra loại tiếp theo.",
        body: "Nên bắt đầu bằng câu hỏi: sai số của bản đồ từ đâu ra? Cuốn Địa lý của Ptolemy, khoảng năm 140, trình bày lý thuyết rất tốt, có lưới độ và có bàn về phép chiếu. Dữ liệu của ông thì yếu. Rất ít nơi được xác định bằng thiên văn, còn phần lớn khoảng cách lấy từ lời kể của người đi đường. Ông lại dùng một số đo chu vi Trái Đất quá nhỏ. Vì thế sai số của ông có quy luật: Địa Trung Hải trải 62 độ kinh thay vì 42.\n\nDữ liệu tốt hơn đến từ nhiều con đường. Thế kỷ 9, bảng của al-Khwarizmi có 2.402 địa điểm. Khoảng năm 1000, al-Biruni dùng phép đo tam giác và tìm được bán kính Trái Đất, thường được quy đổi thành khoảng 6.340 km. Con số ngày nay là khoảng 6.371 km, tuy không ai biết chắc đơn vị đo của ông dài đúng bao nhiêu. Ở châu Âu, Gemma Frisius mô tả cách đo đất bằng tam giác vào năm 1533. Chỉ cần đo một cạnh đáy và nhiều góc, lượng giác sẽ cho biết phần còn lại. Đến thế kỷ 17, Picard và dòng họ Cassini bắt đầu phủ lên nước Pháp một mạng lưới tam giác như vậy.\n\nPhép chiếu gây ra một loại sai số khác, vì khéo đến mấy cũng không xóa được nó. Không thể trải phẳng mặt cầu mà không làm méo. Bản đồ có thể giữ đúng góc, hoặc diện tích, hoặc một số khoảng cách, nhưng không bao giờ giữ được tất cả. Mercator chọn giữ góc. Cái giá là diện tích ở vĩ độ φ bị phóng to 1/cos²φ lần, tức là 4 lần ở vĩ độ 60. Vì vậy Greenland trông ngang ngửa châu Phi, dù châu Phi lớn gấp khoảng 14 lần.\n\nKinh độ biến việc làm bản đồ thành bài toán thời gian. Trái Đất quay một độ trong bốn phút, nên đồng hồ sai bốn phút sẽ khiến con tàu ở xích đạo lệch khoảng 111 km. Những cách cạnh tranh với đồng hồ, như đo Mặt Trăng so với các ngôi sao hay quan sát vệ tinh của Sao Mộc, đều dùng được nhưng rất khó làm trên boong tàu. Trong cuộc thử ở Barbados năm 1764, chiếc H4 của Harrison đạt mức sai số khắt khe nhất của Đạo luật Kinh độ năm 1714. GPS lặp lại đúng lối nghĩ ấy ở tốc độ ánh sáng: sai 40 phần tỉ giây tương đương khoảng 12 mét.",
        keyTakeaways: ["Phương pháp của Ptolemy đúng, nhưng dữ liệu và kích thước Trái Đất ông dùng thì sai.", "Sai số do phép chiếu có thể chọn, chứ không thể xóa.", "Đồng hồ sai bốn phút tương đương lệch một độ kinh."],
        didYouKnow: "Độ chính xác không chỉ nằm ở dụng cụ. Ptolemy biết bản đồ chép tay sẽ sai dần, nên ông công bố tọa độ kèm cách vẽ để người đọc tự vẽ lại.",
        quiz: { question: "Ở vĩ độ 60, phép chiếu Mercator phóng to diện tích lên mấy lần?", choices: ["2 lần", "4 lần", "14 lần"], correctIndex: 1, explanation: "Độ phóng đại là 1/cos²(60°) = 1/0,25 = 4." },
        previewQuestion: "Sai số nào của bản đồ sửa được, sai số nào chỉ có thể dời sang chỗ khác?",
        openQuestions: ["Sách của Ptolemy vốn có bản đồ thế giới, hay bản đồ được thêm vào về sau?", "Các nhà bản đồ châu Âu đã học được bao nhiêu từ bảng tọa độ và bản đồ Hồi giáo?", "Nhà trường nên dùng phép chiếu nào khi dạy về độ lớn của các châu lục?"],
      },
    },
  },
});
