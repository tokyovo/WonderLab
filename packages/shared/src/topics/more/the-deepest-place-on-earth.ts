import { defineTopic, svg } from "../../define.ts";

export const theDeepestPlaceOnEarth = defineTopic({
  slug: "the-deepest-place-on-earth",
  category: "nature",
  widgetId: null,
  // One plate dives under the other. A dashed Everest stands on the trench
  // floor and does not reach the surface: 163 px for 10,935 m, 132 for 8,849.
  illustrationSvg: svg(
    `<rect y="20" width="320" height="180" fill="#2E9CCA"/>
     <rect y="32" width="320" height="168" fill="#1B6A9C"/>
     <rect y="56" width="320" height="144" fill="#124A78"/>
     <rect y="96" width="320" height="104" fill="#0B2F57"/>
     <rect y="140" width="320" height="60" fill="#071D3B"/>
     <path d="M0 21 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#E3F6FF" stroke-width="2.4" fill="none"/>
     <path d="M0 78 Q60 74 96 86 Q126 98 146 150 L156 183 L166 183 L172 200 L0 200 Z" fill="#6B4F3A"/>
     <path d="M0 78 Q60 74 96 86 Q126 98 146 150 L156 183" stroke="#C9A06C" stroke-width="4" fill="none"/>
     <path d="M0 96 Q56 92 88 103 Q112 114 130 158 L142 200 L128 200 Q112 144 82 122 Q50 110 0 113 Z" fill="#8A6748"/>
     <path d="M156 183 L166 183 Q178 128 200 104 Q214 88 236 92 Q252 60 268 78 Q290 90 320 84 V200 H170 Z" fill="#4F3B32"/>
     <path d="M166 183 Q178 128 200 104 Q214 88 236 92 Q252 60 268 78 Q290 90 320 84" stroke="#A98563" stroke-width="4" fill="none"/>
     <path d="M30 136 q26 0 44 18 M66 154 l10 2 l-3 -10" stroke="#FFD166" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M96 183 L120 142 L134 122 L148 82 L161 51 L172 78 L184 104 L200 130 L226 183 Z" fill="#DDEFF7" opacity="0.18"/>
     <path d="M96 183 L120 142 L134 122 L148 82 L161 51 L172 78 L184 104 L200 130 L226 183 Z" stroke="#EAF6FB" stroke-width="1.8" stroke-dasharray="4 3" fill="none"/>
     <path d="M148 82 L161 51 L172 78 L165 74 L160 82 L154 76 Z" fill="#fff" opacity="0.85"/>
     <path d="M196 8 h26 l-5 9 h-16 z" fill="#E63946"/><rect x="203" y="2" width="9" height="6" fill="#fff"/>
     <path d="M36 46 q14 -12 34 -4 q8 -8 12 -6 q-3 7 -2 11 q4 5 0 8 q-6 -1 -10 -4 q-22 7 -34 -5 z" fill="#7FA6BF"/><circle cx="43" cy="46" r="1.5" fill="#071D3B"/>
     <g><circle cx="118" cy="70" r="7" fill="#FFD166"/><rect x="106" y="58" width="24" height="7" rx="3" fill="#F1FAEE"/><circle cx="118" cy="70" r="3" fill="#0B2F57"/><path d="M118 78 L108 98 H128 Z" fill="#FFF3B0" opacity="0.35"/></g>
     <g fill="#F4C6D7" transform="translate(8 16)"><path d="M138 128 q6 -5 13 -1 l7 -3 l-2 5 l2 4 l-7 -2 q-7 3 -13 -3 z"/></g><circle cx="150" cy="143" r="1" fill="#071D3B"/>
     <g fill="#8EF6E4"><circle cx="196" cy="70" r="1.5"/><circle cx="90" cy="60" r="1.2"/><circle cx="284" cy="62" r="1.4"/><circle cx="218" cy="60" r="1.2"/><circle cx="184" cy="98" r="1.3"/></g>
     <path d="M308 22 V183 M303 22 h10 M303 52 h6 M303 81 h6 M303 111 h6 M303 140 h6 M303 170 h6 M303 183 h10" stroke="#FFD166" stroke-width="1.8"/>`,
    "#BFE6F7",
  ),
  relatedSlugs: ["why-do-earthquakes-happen", "glowing-oceans", "why-is-the-ocean-blue"],
  vocabulary: [
    { id: "trench", term: { en: "ocean trench", vi: "rãnh đại dương" }, explanation: { en: "A long, narrow, very deep valley in the sea floor.", vi: "Thung lũng dài, hẹp và rất sâu dưới đáy biển." } },
    { id: "pressure", term: { en: "pressure", vi: "áp suất" }, explanation: { en: "How hard something pushes on each bit of a surface. Water pressure grows as you go deeper.", vi: "Độ mạnh của lực ép lên mỗi phần của bề mặt. Càng xuống sâu, áp suất nước càng lớn." } },
    { id: "subduction", term: { en: "subduction", vi: "sự hút chìm" }, explanation: { en: "When one of Earth's plates bends and slides down under another.", vi: "Hiện tượng một mảng của vỏ Trái Đất uốn cong và trượt xuống dưới mảng khác." } },
    { id: "sonar", term: { en: "sonar", vi: "máy dò bằng sóng âm" }, explanation: { en: "A way to measure depth by sending sound down and timing the echo.", vi: "Cách đo độ sâu: phát âm thanh xuống rồi đo thời gian tiếng vọng quay về." } },
  ],
  mythReality: {
    en: { myth: "Nothing can live at the bottom of the deepest trench.", reality: "Samples of mud from Challenger Deep hold hundreds of kinds of tiny living things. Fish have been filmed down to 8,336 meters in another trench, near Japan." },
    vi: { myth: "Không gì sống nổi dưới đáy rãnh sâu nhất.", reality: "Trong bùn lấy từ vực thẳm Challenger có hàng trăm loài sinh vật tí hon. Ở một rãnh khác gần Nhật Bản, người ta quay được cá sống ở độ sâu 8.336 mét." },
  },
  prediction: {
    en: { question: "Guess first: how much of the deep sea floor has been mapped in detail?", choices: ["Nearly all of it", "About a quarter", "None of it"], correctIndex: 1, explanation: "By June 2024, about 26 percent of the sea floor had been mapped in high resolution." },
    vi: { question: "Đoán trước nhé: con người đã vẽ bản đồ chi tiết được bao nhiêu phần đáy biển?", choices: ["Gần hết", "Khoảng một phần tư", "Chưa được chút nào"], correctIndex: 1, explanation: "Đến tháng 6 năm 2024, khoảng 26 phần trăm đáy biển đã có bản đồ độ phân giải cao." },
  },
  coReadPrompts: {
    en: ["If we could ride down for five hours to the deepest place, what would you bring?", "What do you feel in your ears at the bottom of a swimming pool? Why?", "Why do you think we know so little about the deep sea?"],
    vi: ["Nếu được ngồi tàu lặn năm tiếng xuống nơi sâu nhất, con sẽ mang theo gì?", "Khi lặn xuống đáy bể bơi, tai con thấy thế nào? Vì sao?", "Theo con, vì sao ta còn biết ít về biển sâu như vậy?"],
  },
  content: {
    en: {
      kids: {
        title: "How deep is the deepest sea?",
        dek: "There is a place so deep that the highest mountain would vanish in it.",
        body: "In the Pacific Ocean there is a very deep valley called the Mariana Trench. Its deepest spot is Challenger Deep. It is almost 11 kilometers down!\n\nIf you put Mount Everest in there, the top would still be under 2 kilometers of water.\n\nIt is always dark and cold at the bottom, and the water squeezes very hard. But even there, tiny creatures live in the mud. People have visited in special, extra strong submarines.",
        keyTakeaways: ["Challenger Deep is almost 11 km deep.", "Mount Everest would fit inside with room to spare.", "Tiny living things are found even there."],
        didYouKnow: "On the first trip to the bottom, the ride down took almost five hours.",
        quiz: { question: "What is it like at the very bottom?", choices: ["Warm and sunny", "Windy", "Dark and cold"], correctIndex: 2, explanation: "Sunlight cannot get that far down." },
        previewQuestion: "Guess: is the deepest sea deeper than the highest mountain is tall?",
        tryAtHome: { title: "Feel the push of water", materials: ["A plastic bottle", "Sticky tape", "A pin and a grown-up", "Water and a sink"], steps: ["Ask a grown-up to make three small holes in the bottle: high, middle and low.", "Cover the holes with tape and fill the bottle with water.", "Stand it by the sink and pull off the tape.", "Which stream comes out hardest? The low one has the most water pushing on it."] },
      },
      explorer: {
        title: "Down into Challenger Deep",
        dek: "Light runs out, pressure climbs, and life goes on.",
        body: "The average depth of the ocean is about 3,700 meters. Challenger Deep, in the Mariana Trench, is about three times deeper: 10,935 meters.\n\nWhy so deep? Earth's shell is broken into plates. Here the old Pacific Plate bends and slides down beneath its neighbor. The bend forms a trench.\n\nGoing down, plants run out of light by 200 meters. Below 1,000 meters there is no sunlight at all. Every 10 meters of water adds as much pressure as the whole air above you. At the bottom the push is over 1,000 times what you feel now.\n\nIn 1960 Jacques Piccard and Don Walsh went down in the Trieste, inside a thick steel ball. It took nearly five hours. One outer window cracked on the way, but they carried on and stayed about 20 minutes.",
        keyTakeaways: ["A trench forms where one plate slides under another.", "Sunlight is gone below 1,000 meters.", "Pressure rises by one atmosphere every 10 meters."],
        didYouKnow: "A Cuvier's beaked whale once dived to 2,992 meters. That is deep, but still less than a third of the way to Challenger Deep.",
        quiz: { question: "Why is the Mariana Trench so deep?", choices: ["One plate bends under another", "Rivers dug it out long ago", "A giant meteorite hit it"], correctIndex: 0, explanation: "The Pacific Plate dives under its neighbor, and the sea floor dips where it bends." },
        previewQuestion: "What would change as you sank from the waves to the sea floor?",
        tryAtHome: { title: "A sea on a paper strip", materials: ["Paper strips taped to 110 cm", "A ruler", "Pencils"], steps: ["Let 1 cm stand for 100 meters of water.", "Mark the end of plants' light at 2 cm and of all sunlight at 10 cm.", "Mark the beaked whale at 30 cm and the average sea floor at 37 cm.", "Mark Challenger Deep at 109 cm. Color each part and hang it on the wall."] },
      },
      adult: {
        title: "The deepest place we know",
        dek: "Challenger Deep is a product of plate tectonics, and measuring it exactly is harder than it sounds.",
        body: "Challenger Deep lies at the southern end of the Mariana Trench, southwest of Guam. The usual figure for its depth is about 10,935 meters, roughly three times the ocean's average of 3,682. Mount Everest, at 8,849 meters, would be covered by some 2 kilometers of water.\n\nTrenches form at subduction zones. The Pacific Plate, old and dense, sinks beneath the Philippine Sea Plate and pulls the sea floor down with it. The Mariana Trench is about 2,500 kilometers long but only some 70 wide on average.\n\nConditions change in steps. Photosynthesis stops at about 200 meters, and sunlight is gone by 1,000. Pressure rises by one atmosphere about every 10 meters. A sensor near the bottom recorded about 1,127 bar, more than 1,100 times the pressure at the surface. The water is only a little above freezing.\n\nLife adapts, up to a point. The deepest fish ever filmed, a young snailfish, was at 8,336 meters in the Izu-Ogasawara Trench near Japan. Scientists think fish cannot live much beyond 8,000 to 8,500 meters. Below that, smaller life goes on, including single-celled foraminifera in the mud.\n\nThe first crew to reach the bottom, Jacques Piccard and Don Walsh, did so in 1960. By July 2022, 22 people had made the trip.",
        keyTakeaways: ["Challenger Deep is about 10,935 m deep, three times the ocean average.", "The Pacific Plate sinking under its neighbor makes the trench.", "Fish seem to reach a limit near 8,000 to 8,500 m."],
        didYouKnow: "The trench was first sounded in 1875 by HMS Challenger with a weighted line. The crew measured 4,475 fathoms, or 8,184 meters.",
        quiz: { question: "Which statement is correct?", choices: ["Fish have been filmed at the bottom of Challenger Deep", "The deepest filmed fish was at about 8,300 m", "No animals live below 1,000 m"], correctIndex: 1, explanation: "The record is 8,336 m, in a trench near Japan. Smaller life exists deeper." },
        previewQuestion: "What sets a limit on how deep fish can live?",
      },
      deep_dive: {
        title: "Measuring and living with eleven kilometers of water",
        dek: "How deep Challenger Deep is depends on how well we know the speed of sound in sea water.",
        body: "Quoted depths for Challenger Deep differ. A 2011 study gave 10,920 ± 9 meters. A later analysis gave 10,984, which other teams have questioned. A 2021 study found 10,935 ± 6 meters. The sea floor did not move that much. The method did. A sonar times an echo, and the result depends on the speed of sound along the whole path. That speed changes with temperature, salt and pressure, so a small error in the profile adds meters at the bottom. A pressure sensor on a lander or submarine offers a second route, but it needs a good model of how sea water is squeezed.\n\nHistory shows the same steady gain. HMS Challenger's weighted line reached 4,475 fathoms, or 8,184 meters, in 1875. In 1951 HMS Challenger II found far greater depths by timing sound. The feature carries the name of both ships.\n\nThe setting is the subduction of the Pacific Plate beneath the Philippine Sea Plate. Challenger Deep itself is a slot of three basins, each 6 to 10 kilometers long and about 2 wide, with their deepest points within some tens of meters of each other.\n\nPressure shapes life there. A probe recorded about 1,127 bar at 10,928 meters. Fish build up molecules in their cells that protect proteins from pressure. These also raise the salt balance of their tissues. In theory, a fish at about 8,000 to 8,500 meters would match sea water, and could go no deeper without taking in water. The record of 8,336 meters fits. Reports of a flatfish by the crew of Trieste are therefore doubted today.\n\nEven at the bottom there is life. Mud collected by the Japanese probe Kaiko held hundreds of species of foraminifera, most with soft shells. Even so, by June 2024 only about 26 percent of the sea floor had been mapped in high resolution, and satellites see the rest only in outline.",
        keyTakeaways: ["Depth estimates differ mainly because of sound-speed corrections.", "Challenger Deep has three basins of almost equal depth.", "The balance of protective molecules may set the depth limit for fish."],
        didYouKnow: "On the scale of the planet, the trench is a scratch. Its 11 kilometers are less than 0.2 percent of the way to Earth's center.",
        quiz: { question: "Why can two good sonar surveys give different depths?", choices: ["They assume different sound speeds", "The trench gets deeper every day", "Sonar works only at night"], correctIndex: 0, explanation: "Depth is worked out from travel time, so the sound-speed profile matters." },
        previewQuestion: "How do you measure something eleven kilometers away through water?",
        openQuestions: ["Which of the three basins holds the true deepest point?", "Is the limit near 8,200 to 8,500 meters fixed for all fish, or could some species pass it?", "How do communities at the bottom get enough food?"],
      },
    },
    vi: {
      kids: {
        title: "Chỗ sâu nhất của biển sâu bao nhiêu?",
        dek: "Có một nơi sâu đến mức ngọn núi cao nhất cũng chìm mất tăm.",
        body: "Ở Thái Bình Dương có một thung lũng rất sâu dưới đáy biển, tên là rãnh Mariana. Chỗ sâu nhất của nó gọi là vực thẳm Challenger. Nơi ấy sâu gần 11 kilômét!\n\nNếu đặt núi Everest vào đó, đỉnh núi vẫn còn nằm dưới 2 kilômét nước.\n\nDưới đáy lúc nào cũng tối và lạnh, nước ép rất mạnh. Vậy mà trong bùn vẫn có những sinh vật tí hon sinh sống. Con người đã xuống tận nơi bằng những chiếc tàu lặn đặc biệt, cực kỳ chắc chắn.",
        keyTakeaways: ["Vực thẳm Challenger sâu gần 11 km.", "Đặt cả núi Everest vào vẫn còn thừa chỗ.", "Ngay cả ở đó vẫn có sinh vật tí hon."],
        didYouKnow: "Trong chuyến đầu tiên xuống đáy, chỉ riêng lượt đi xuống đã mất gần năm tiếng.",
        quiz: { question: "Dưới đáy sâu nhất thì thế nào?", choices: ["Ấm áp và nhiều nắng", "Nhiều gió", "Tối và lạnh"], correctIndex: 2, explanation: "Ánh nắng không xuống được sâu đến thế." },
        previewQuestion: "Đoán xem: chỗ biển sâu nhất có sâu hơn chiều cao của ngọn núi cao nhất không?",
        tryAtHome: { title: "Xem nước đẩy mạnh thế nào", materials: ["Một chai nhựa", "Băng dính", "Một cái đinh ghim và một người lớn", "Nước và bồn rửa"], steps: ["Nhờ người lớn chọc ba lỗ nhỏ trên chai: cao, giữa và thấp.", "Dán băng dính bịt các lỗ rồi đổ đầy nước.", "Đặt chai cạnh bồn rửa và bóc băng dính ra.", "Tia nước nào phun mạnh nhất? Lỗ thấp nhất bị nhiều nước đè lên nhất."] },
      },
      explorer: {
        title: "Xuống vực thẳm Challenger",
        dek: "Ánh sáng tắt dần, áp suất tăng vọt, mà sự sống vẫn tiếp diễn.",
        body: "Đại dương sâu trung bình khoảng 3.700 mét. Vực thẳm Challenger trong rãnh Mariana sâu gấp khoảng ba lần: 10.935 mét.\n\nVì sao sâu đến vậy? Vỏ Trái Đất chia thành nhiều mảng. Ở đây, mảng Thái Bình Dương già nua uốn cong rồi trượt xuống dưới mảng bên cạnh. Chỗ uốn cong ấy tạo thành rãnh.\n\nCàng xuống sâu, xung quanh càng khác. Đến 200 mét, ánh sáng không còn đủ cho cây cỏ. Dưới 1.000 mét thì hoàn toàn không có nắng. Cứ thêm 10 mét nước, áp suất lại tăng thêm bằng cả lớp không khí phía trên đầu bạn. Ở dưới đáy, sức ép gấp hơn 1.000 lần lúc này.\n\nNăm 1960, Jacques Piccard và Don Walsh ngồi trong quả cầu thép dày của tàu lặn Trieste để xuống đó. Họ mất gần năm tiếng. Giữa đường, một lớp cửa sổ bên ngoài bị nứt, nhưng họ vẫn đi tiếp và ở dưới đáy khoảng 20 phút.",
        keyTakeaways: ["Rãnh đại dương hình thành nơi một mảng trượt xuống dưới mảng khác.", "Dưới 1.000 mét không còn ánh nắng.", "Cứ sâu thêm 10 mét, áp suất tăng thêm khoảng 1 atm, tức bằng áp suất không khí ở mặt biển."],
        didYouKnow: "Một con cá voi mõm khoằm Cuvier từng lặn tới 2.992 mét. Sâu thật đấy, nhưng vẫn chưa bằng một phần ba đường tới vực thẳm Challenger.",
        quiz: { question: "Vì sao rãnh Mariana sâu đến thế?", choices: ["Một mảng uốn xuống dưới mảng khác", "Những dòng sông cổ đã đào nên nó", "Một thiên thạch khổng lồ rơi trúng"], correctIndex: 0, explanation: "Mảng Thái Bình Dương chui xuống dưới mảng bên cạnh, và đáy biển trũng xuống ở chỗ uốn cong." },
        previewQuestion: "Nếu chìm dần từ mặt sóng xuống đáy biển, bạn sẽ thấy gì thay đổi?",
        tryAtHome: { title: "Đại dương trên dải giấy", materials: ["Các dải giấy dán lại dài 110 cm", "Thước kẻ", "Bút màu"], steps: ["Quy ước 1 cm là 100 mét nước.", "Đánh dấu nơi cây không còn đủ ánh sáng ở 2 cm, nơi tắt hẳn nắng ở 10 cm.", "Đánh dấu cá voi mõm khoằm ở 30 cm, đáy biển trung bình ở 37 cm.", "Đánh dấu vực thẳm Challenger ở 109 cm. Tô màu từng tầng rồi treo lên tường."] },
      },
      adult: {
        title: "Nơi sâu nhất mà ta biết",
        dek: "Vực thẳm Challenger là sản phẩm của kiến tạo mảng, và đo nó cho thật chính xác thì khó hơn ta tưởng.",
        body: "Vực thẳm Challenger nằm ở đầu phía nam rãnh Mariana, về phía tây nam đảo Guam. Con số thường dùng cho độ sâu của nó là khoảng 10.935 mét, gấp chừng ba lần độ sâu trung bình 3.682 mét của đại dương. Nếu đặt núi Everest cao 8.849 mét vào đó, đỉnh núi vẫn nằm dưới khoảng 2 km nước.\n\nRãnh đại dương hình thành ở các đới hút chìm. Mảng Thái Bình Dương vừa già vừa nặng chìm xuống dưới mảng Biển Philippines và kéo đáy biển trũng theo. Rãnh Mariana dài khoảng 2.500 km nhưng trung bình chỉ rộng chừng 70 km.\n\nĐiều kiện thay đổi theo từng tầng. Quang hợp dừng lại ở khoảng 200 mét, ánh nắng tắt hẳn ở 1.000 mét. Cứ khoảng 10 mét, áp suất tăng thêm khoảng 1 atm, tức bằng áp suất không khí ở mặt biển. Một cảm biến gần đáy ghi được khoảng 1.127 bar, gấp hơn 1.100 lần áp suất trên mặt biển. Nước ở đó chỉ ấm hơn điểm đóng băng một chút.\n\nSự sống thích nghi được, nhưng có giới hạn. Con cá ở sâu nhất từng được quay phim là một con cá ốc non ở độ sâu 8.336 mét trong rãnh Izu-Ogasawara gần Nhật Bản. Các nhà khoa học cho rằng cá khó sống sâu hơn mức 8.000 đến 8.500 mét. Dưới nữa vẫn còn những dạng sống nhỏ hơn, trong đó có trùng lỗ, sinh vật đơn bào sống trong bùn.\n\nHai người đầu tiên chạm đáy là Jacques Piccard và Don Walsh, vào năm 1960. Đến tháng 7 năm 2022, đã có 22 người thực hiện chuyến đi này.",
        keyTakeaways: ["Vực thẳm Challenger sâu khoảng 10.935 m, gấp ba lần độ sâu trung bình của đại dương.", "Mảng Thái Bình Dương chìm xuống dưới mảng bên cạnh tạo nên rãnh.", "Cá dường như có giới hạn ở khoảng 8.000 đến 8.500 m."],
        didYouKnow: "Tàu HMS Challenger đo rãnh này lần đầu năm 1875, bằng một sợi dây buộc vật nặng. Kết quả là 4.475 sải, tức 8.184 mét.",
        quiz: { question: "Câu nào đúng?", choices: ["Người ta đã quay được cá dưới đáy vực thẳm Challenger", "Con cá ở sâu nhất từng được quay phim sống ở khoảng 8.300 m", "Không con vật nào sống dưới 1.000 m"], correctIndex: 1, explanation: "Kỷ lục là 8.336 m, trong một rãnh gần Nhật Bản. Sâu hơn nữa vẫn có những dạng sống nhỏ hơn." },
        previewQuestion: "Điều gì đặt ra giới hạn cho độ sâu mà cá sống được?",
      },
      deep_dive: {
        title: "Đo đạc và sinh sống dưới mười một kilômét nước",
        dek: "Vực thẳm Challenger sâu bao nhiêu còn tùy ta hiểu tốc độ âm thanh trong nước biển rõ đến đâu.",
        body: "Các con số về độ sâu của vực thẳm Challenger không giống nhau. Một nghiên cứu năm 2011 cho kết quả 10.920 ± 9 mét. Một phân tích sau đó đưa ra 10.984 mét, nhưng bị các nhóm khác nghi ngờ. Nghiên cứu năm 2021 tìm được 10.935 ± 6 mét. Đáy biển không hề dịch chuyển nhiều đến thế. Cái thay đổi là phương pháp. Máy đo bằng sóng âm tính thời gian tiếng vọng, nên kết quả phụ thuộc vào tốc độ âm thanh trên suốt quãng đường. Tốc độ ấy thay đổi theo nhiệt độ, độ mặn và áp suất, vì vậy chỉ một sai lệch nhỏ cũng thành nhiều mét ở dưới đáy. Đặt cảm biến áp suất trên thiết bị lặn là một cách khác, nhưng cách này đòi hỏi mô hình tốt về việc nước biển bị nén ra sao.\n\nLịch sử cũng cho thấy phép đo tiến bộ dần. Năm 1875, sợi dây buộc vật nặng của tàu HMS Challenger xuống tới 4.475 sải, tức 8.184 mét. Năm 1951, tàu HMS Challenger II đo thời gian âm thanh truyền đi và tìm ra những độ sâu lớn hơn nhiều. Nơi này mang tên của cả hai con tàu.\n\nBối cảnh địa chất là mảng Thái Bình Dương chìm xuống dưới mảng Biển Philippines. Bản thân vực thẳm Challenger là một khe gồm ba lòng chảo, mỗi lòng chảo dài 6 đến 10 km, rộng khoảng 2 km, và điểm sâu nhất của chúng chỉ chênh nhau vài chục mét.\n\nÁp suất định hình sự sống ở đây. Một thiết bị ghi được khoảng 1.127 bar ở độ sâu 10.928 mét. Cá tích lũy trong tế bào những phân tử giúp bảo vệ protein trước áp suất. Các phân tử này cũng làm dịch cơ thể đậm đặc hơn. Theo lý thuyết, ở khoảng 8.000 đến 8.500 mét, dịch cơ thể cá sẽ đậm đặc ngang nước biển, và xuống sâu hơn nữa thì nước sẽ ngấm vào cơ thể. Kỷ lục 8.336 mét khớp với dự đoán đó. Vì vậy, ngày nay người ta nghi ngờ lời kể của đoàn Trieste rằng họ thấy một con cá dẹt dưới đáy.\n\nNgay cả dưới đáy vẫn có sự sống. Bùn do thiết bị Kaiko của Nhật Bản lấy lên chứa hàng trăm loài trùng lỗ, phần lớn có vỏ mềm. Dù vậy, đến tháng 6 năm 2024, chỉ khoảng 26 phần trăm đáy biển được vẽ bản đồ ở độ phân giải cao. Phần còn lại, vệ tinh chỉ cho thấy những nét lớn.",
        keyTakeaways: ["Các ước tính độ sâu khác nhau chủ yếu do cách hiệu chỉnh tốc độ âm thanh.", "Vực thẳm Challenger có ba lòng chảo sâu gần như nhau.", "Sự cân bằng của các phân tử bảo vệ có thể quyết định giới hạn độ sâu của cá."],
        didYouKnow: "So với cả hành tinh, rãnh này chỉ là một vết xước. Độ sâu 11 km chưa bằng 0,2 phần trăm quãng đường tới tâm Trái Đất.",
        quiz: { question: "Vì sao hai cuộc đo bằng sóng âm đều cẩn thận lại cho kết quả khác nhau?", choices: ["Chúng tính tốc độ âm thanh khác nhau", "Rãnh cứ sâu thêm sau từng ngày", "Máy đo chỉ chạy được vào ban đêm"], correctIndex: 0, explanation: "Độ sâu tính từ thời gian âm thanh truyền trong nước, nên phải biết tốc độ âm thanh ở từng độ sâu." },
        previewQuestion: "Làm sao đo một thứ nằm cách ta mười một kilômét nước?",
        openQuestions: ["Điểm sâu nhất thật sự nằm trong lòng chảo nào trong ba lòng chảo?", "Giới hạn khoảng 8.200 đến 8.500 mét có đúng với mọi loài cá, hay có loài vượt qua được?", "Các quần xã dưới đáy lấy đâu ra đủ thức ăn?"],
      },
    },
  },
});
