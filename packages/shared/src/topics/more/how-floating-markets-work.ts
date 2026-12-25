import { defineTopic, svg } from "../../define.ts";

export const howFloatingMarketsWork = defineTopic({
  slug: "how-floating-markets-work",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="96" fill="#FFD9A8"/><rect width="320" height="40" fill="#FFC48A"/><circle cx="246" cy="70" r="24" fill="#FF8C5A"/><circle cx="246" cy="70" r="32" fill="#FFB07A" opacity="0.4"/>
     <path d="M0 84 q20 -16 44 -8 q18 -14 40 -2 q24 -12 46 2 q22 -10 42 2 q30 -14 52 0 q30 -12 50 0 q26 -10 46 0 V104 H0 Z" fill="#4F7F5B"/>
     <g stroke="#3A5E42" stroke-width="3" fill="none"><path d="M24 90 q2 -26 -2 -44 M300 90 q-2 -24 4 -42"/></g><g fill="#3F7A50"><path d="M22 46 q-16 -8 -22 4 q12 -4 22 -4 q-8 -14 -18 -12 q12 2 18 12 q2 -16 14 -16 q-8 6 -14 16 q14 -8 22 4 q-12 -4 -22 -4 Z M304 48 q-14 -8 -20 4 q10 -4 20 -4 q-6 -14 -16 -12 q12 2 16 12 q2 -14 14 -16 q-8 6 -14 16 q10 -6 16 0 q-8 -2 -16 0 Z"/></g>
     <rect y="96" width="320" height="104" fill="#5C93A3"/><path d="M216 96 h60 l14 104 h-88 Z" fill="#FFB07A" opacity="0.35"/>
     <path d="M0 112 q12 -4 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#A8CDD6" stroke-width="2"/>
     <g><path d="M30 100 V22" stroke="#8A6A3A" stroke-width="3.500"/><path d="M30 28 H52 M30 44 H50" stroke="#8A6A3A" stroke-width="2"/><g><circle cx="52" cy="35" r="7" fill="#F28C28"/><path d="M52 28 v14 M48 29 q-3 6 0 12 M56 29 q3 6 0 12" stroke="#C96A12" stroke-width="1" fill="none"/></g><g><path d="M46 48 h8 l-2 12 h-4 Z" fill="#E9B949"/><path d="M50 48 l-5 -6 M50 48 l0 -7 M50 48 l5 -6" stroke="#4F8A4B" stroke-width="2"/></g></g>
     <path d="M8 104 Q90 122 172 102 L160 136 Q90 146 22 136 Z" fill="#8C4A2F"/><path d="M8 104 Q90 122 172 102 L170 109 Q90 129 11 111 Z" fill="#C1442E"/><circle cx="24" cy="116" r="4.500" fill="#FFF"/><circle cx="24" cy="116" r="2.200" fill="#1D2338"/>
     <path d="M96 100 q28 -34 62 -2 l0 8 q-30 8 -62 6 Z" fill="#C9A66B"/><path d="M100 98 q27 -24 54 0" stroke="#A07D42" stroke-width="2" fill="none"/>
     <g fill="#E9B949" stroke="#B98A1E" stroke-width="1"><ellipse cx="46" cy="104" rx="6" ry="8"/><ellipse cx="58" cy="106" rx="6" ry="8"/><ellipse cx="70" cy="107" rx="6" ry="8"/><ellipse cx="82" cy="107" rx="6" ry="8"/><ellipse cx="52" cy="94" rx="6" ry="8"/><ellipse cx="64" cy="95" rx="6" ry="8"/><ellipse cx="76" cy="96" rx="6" ry="8"/></g><path d="M52 86 l-4 -6 M52 86 v-7 M52 86 l4 -6 M64 87 l-4 -6 M64 87 v-7 M64 87 l4 -6 M76 88 l-4 -6 M76 88 v-7 M76 88 l4 -6" stroke="#4F8A4B" stroke-width="2"/>
     <path d="M14 136 q14 5 28 2 t30 4 t30 2 t30 -3 t34 -5 Q150 152 90 153 Q30 152 14 136 Z" fill="#4A7F90"/><path d="M10 136 q20 8 40 5 t44 3 t40 -3 t32 -5" stroke="#CFE6EB" stroke-width="2" fill="none"/>
     <g><path d="M186 142 Q240 160 302 140 L286 164 Q240 172 202 164 Z" fill="#A9744F"/><path d="M186 142 Q240 160 302 140 L299 146 Q240 166 190 148 Z" fill="#D09A6A"/>
     <g fill="#5FA05A"><circle cx="258" cy="142" r="8"/><circle cx="272" cy="140" r="8"/><circle cx="265" cy="131" r="8"/></g><g stroke="#3F7A3F" fill="none" stroke-width="1.200"><path d="M254 136 q4 6 0 12 M268 134 q4 6 0 12 M261 125 q4 6 0 12"/></g>
     <path d="M216 146 q0 -20 11 -20 q11 0 11 20 Z" fill="#6D597A"/><circle cx="227" cy="119" r="6.500" fill="#E8B98F"/><path d="M212 117 L227 104 L242 117 Z" fill="#F0DDAE" stroke="#C9A95E" stroke-width="1"/><path d="M234 130 L250 122" stroke="#6D597A" stroke-width="5" stroke-linecap="round"/><path d="M252 104 L200 176" stroke="#7A5230" stroke-width="3.500" stroke-linecap="round"/><path d="M204 170 l-9 14 l6 3 l8 -13 Z" fill="#7A5230"/></g>
     <path d="M184 166 q16 6 32 3 t34 3 t32 -3 t24 -4 M20 178 q16 5 32 0 t32 0 t32 0 M150 188 q16 5 32 0 t32 0 t32 0" stroke="#CFE6EB" stroke-width="2" fill="none"/>`,
    "#FFD9A8",
  ),
  relatedSlugs: ["mekong-delta-floods", "why-ice-floats", "how-ships-of-steel-float"],
  vocabulary: [
    { id: "delta", term: { en: "delta", vi: "đồng bằng châu thổ" }, explanation: { en: "Low, flat land that a river builds from mud where it meets the sea.", vi: "Vùng đất thấp và phẳng do phù sa sông bồi lên ở gần biển." } },
    { id: "beo-pole", term: { en: "bẹo pole", vi: "cây bẹo" }, explanation: { en: "A tall pole on a boat that holds up samples of what is for sale.", vi: "Cây sào cao trên ghe, treo món hàng mà ghe đang bán." } },
    { id: "wholesale", term: { en: "wholesale", vi: "bán sỉ" }, explanation: { en: "Selling large amounts to people who will sell them again.", vi: "Bán số lượng lớn cho người mua về bán lại." } },
    { id: "buoyancy", term: { en: "buoyancy", vi: "lực đẩy của nước (lực đẩy Archimedes)" }, explanation: { en: "The upward push that water gives to things in it.", vi: "Lực nước đẩy lên những vật ở trong nước." } },
    { id: "draft", term: { en: "draft", vi: "mớn nước" }, explanation: { en: "How deep the bottom of a boat sits below the surface.", vi: "Độ sâu của phần ghe chìm dưới mặt nước." } },
  ],
  mythReality: {
    en: { myth: "Floating markets are only a show for tourists.", reality: "Cái Răng grew as a real wholesale market. Big boats still sell fruit and vegetables there in bulk, though there are far fewer than before and tour boats now share the river." },
    vi: { myth: "Chợ nổi chỉ dựng lên cho khách du lịch xem.", reality: "Cái Răng vốn là chợ đầu mối thật sự. Đến nay ghe lớn vẫn bán sỉ rau quả ở đó, dù số ghe ít hơn trước nhiều và có thêm ghe chở khách tham quan." },
  },
  prediction: {
    en: { question: "Guess first: how do buyers at a floating market know what a boat sells?", choices: ["They look up at a tall pole", "They read a big painted sign", "They stop and ask at every boat"], correctIndex: 0, explanation: "Sellers hang samples of their goods at the top of a pole called a cây bẹo." },
    vi: { question: "Đoán trước nhé: ở chợ nổi, làm sao biết ghe nào bán gì?", choices: ["Nhìn lên ngọn cây sào cao", "Đọc biển hiệu sơn chữ", "Đến từng ghe để hỏi"], correctIndex: 0, explanation: "Người bán treo hàng mẫu lên cây sào gọi là cây bẹo." },
  },
  coReadPrompts: {
    en: ["If our family sold something from a boat, what would hang on our pole?", "What would be fun about living on a boat? What would be hard?", "How did the fruit in our kitchen travel to us?"],
    vi: ["Nếu nhà mình bán hàng trên ghe, con sẽ treo gì lên cây bẹo?", "Sống trên ghe thì vui ở chỗ nào, vất vả ở chỗ nào?", "Trái cây trong bếp nhà mình đã đi đường nào để đến đây?"],
  },
  content: {
    en: {
      kids: {
        title: "A market on the water",
        dek: "Boats full of fruit meet on the river before the sun is up.",
        body: "Shh, it is still dark. But the river is already awake! In Cần Thơ, boats full of pineapples, pumpkins and cabbages come together at Cái Răng market.\n\nHow do you know what a boat sells? Look up! A pumpkin hangs on a tall pole. That boat sells pumpkins.\n\nThe boats carry heavy loads and still float. That's because a boat is hollow. It is full of light air, and the water pushes it up. Put too much in it, though, and the river comes over the side!",
        keyTakeaways: ["People buy and sell from boats.", "A pole shows what each boat sells.", "A hollow boat can carry a lot."],
        didYouKnow: "Some families live on their boats, with flower pots, pets and even a motorbike on board!",
        quiz: { question: "A cabbage hangs on a boat's pole. What does the boat sell?", choices: ["Motorbikes", "Cabbages", "Umbrellas"], correctIndex: 1, explanation: "The pole shows a sample of what is for sale." },
        previewQuestion: "How can a boat full of pineapples float?",
        tryAtHome: { title: "Foil boat race", materials: ["Two equal pieces of kitchen foil", "A basin of water", "Coins"], steps: ["Ask a grown-up to sit with you by the water.", "Crush one piece into a tight ball. Shape the other into a boat.", "Float the boat and add coins one by one. How many can it carry?"] },
      },
      explorer: {
        title: "How a river becomes a market",
        dek: "Water for roads, poles for signs and air for cargo.",
        body: "In the Mekong Delta, rivers and canals run almost everywhere. For a long time they were the main roads. Traders met where waterways joined, and floating markets grew there. Ngã Bảy, for example, sits where seven waterways meet.\n\nCái Răng, near Cần Thơ, is a wholesale market. It opens at 2 or 3 in the morning. Large boats arrive with tons of one or two crops. Small boats buy from them, then carry the goods to markets on land. A pole called a cây bẹo holds up a sample of what each boat sells.\n\nWhy do heavy boats float? A boat pushes water aside. When the water it has pushed aside weighs as much as the boat and its cargo, the boat stops sinking. A hollow hull pushes aside a lot of water but weighs little, so most of that lifting power is left for fruit.\n\nToday roads and bridges reach most villages. Trucks are faster, so fewer boats come.",
        keyTakeaways: ["Markets grew where waterways met.", "Big boats sell in bulk to small boats.", "A hull floats by pushing aside water as heavy as itself and its load."],
        didYouKnow: "Vietnam named Cái Răng market a national intangible cultural heritage in 2016.",
        quiz: { question: "A boat takes on 500 kg of melons. How much more water must it push aside?", choices: ["None", "50 kg", "500 kg"], correctIndex: 2, explanation: "A floating boat always pushes aside water that weighs as much as it does with its load." },
        previewQuestion: "Why did markets grow on the water and not on land?",
        tryAtHome: { title: "Mark the waterline", materials: ["A plastic food box", "A basin of water", "A marker", "A cup of rice"], steps: ["With a grown-up nearby, float the empty box and mark the water level on its side.", "Add half a cup of rice, spread it flat and mark again.", "Add another half cup. Is the new gap about the same size?"] },
      },
      adult: {
        title: "Cái Răng and the logic of a floating market",
        dek: "Why trade moved onto the water, and why it is now moving off.",
        body: "Before the Mekong Delta had a dense road network, boats were the main way to move goods. Trade gathered where channels met. Cái Răng, on the Cần Thơ River about 7 kilometers from the city center, dates back to the early 20th century and became the biggest of the delta's floating markets.\n\nIt is above all a wholesale market. Large boats bring pineapples, yams, onions or pumpkins, often after days of travel, and stay until the hold is empty. Smaller boats buy in bulk and supply markets on land. Trading begins at two or three in the morning, is busiest around dawn and thins out as the morning goes on. The cây bẹo, a pole hung with samples, does the work of a shop sign that everyone can read at a distance. For many traders the boat is also home.\n\nThe physics is as practical as the custom. A wide wooden hull displaces much water for its own weight, so it can carry tons in shallow channels.\n\nThe market is shrinking. A trader told VnExpress that 500 to 600 boats used to come each morning. In 2025 Al Jazeera counted about 200 vessels, and other reports give far lower daily numbers. Trucks are quicker, a flood wall has made landing goods harder, and many young people choose other work. Cái Răng became national intangible heritage in 2016, but a living market needs trade as well as a title.",
        keyTakeaways: ["Floating markets were a sensible answer to a land of waterways.", "Cái Răng is a wholesale market with its own signs and hours.", "Roads, embankments and new jobs are drawing traders ashore."],
        didYouKnow: "One couple told a reporter that for 25 years they sailed every week to Long An to refill their boat with yams. The round trip took several days.",
        quiz: { question: "What is the main reason given for the market's decline?", choices: ["People there stopped eating fruit", "Trucks became faster and cheaper", "The river dried up completely"], correctIndex: 1, explanation: "As roads and bridges improved, moving goods by land became quicker." },
        previewQuestion: "Can a market survive when its reason for being on the water is gone?",
      },
      deep_dive: {
        title: "Hulls, hubs and the future of river trade",
        dek: "Archimedes explains the boat. Transport costs explain the market.",
        body: "Take the boat first. A floating hull displaces its own weight of water, so capacity equals the weight of water the hull can push aside before the river reaches its rim, minus the weight of the hull. In this app's game, a hollow boat of 2 cubic meters has an average density of 150 kilograms per cubic meter. It weighs 300 kilograms and could carry 1,700 before going under. A solid log of the same size, at 750 kilograms per cubic meter, has only 500 to spare. Fill the hollow boat with water and nearly all of its capacity is gone. Real skippers keep a safety margin, because waves, a shifting load or a passing engine can swamp a boat long before that limit. Stability matters too, and the game leaves it out.\n\nNow the market. In a landscape cut by thousands of canals, moving a ton by water once cost far less effort than moving it over soft, flooded ground. A junction reduces the search for buyers and sellers, so trade collects there. Wholesalers hold stock on board, which means the boat serves as transport, warehouse, shop and house, with no market rent to pay. The pole with samples lowers the cost of searching even more.\n\nChange one term and the system shifts. Roads, bridges and phones let trucks collect produce at the farm gate. An embankment built to reduce flooding and erosion at Cần Thơ also made it harder to move goods between boat and bank. Al Jazeera reports that only two of the delta's ten major markets keep any significant presence, and that Cái Bè closed for good in 2021.\n\nBoat counts vary widely between reports because some count vessels at anchor, some count daily traders and some include tour boats. They agree on the direction. Heritage status and tourism can support a market, but they also change it. A place that exists mainly to be photographed is no longer doing the same job.",
        keyTakeaways: ["Capacity is the weight of displaced water minus the weight of the hull.", "River junctions cut transport and search costs, so trade gathered there.", "Counts differ by method, but all show decline."],
        didYouKnow: "In the game, a hull that is 80 percent air and 20 percent wood carries more than three times as much as a solid log of the same size.",
        quiz: { question: "A hull displaces 2,000 kg of water at its limit and weighs 300 kg. What is its most cargo in still water?", choices: ["2,300 kg", "300 kg", "1,700 kg"], correctIndex: 2, explanation: "Subtract the hull's own weight from the water it can displace." },
        previewQuestion: "What does Archimedes have to do with the price of pineapples?",
        openQuestions: ["Can tourism support a market without turning it into a stage?", "Could low-carbon river transport make boats competitive again?", "Which skills of boat families should be recorded before they fade?"],
      },
    },
    vi: {
      kids: {
        title: "Phiên chợ trên sông",
        dek: "Những chiếc ghe đầy trái cây gặp nhau khi Mặt Trời còn chưa mọc.",
        body: "Suỵt, trời còn tối. Vậy mà dòng sông đã thức dậy rồi! Ở Cần Thơ, những chiếc ghe chở đầy dứa, bí đỏ và bắp cải tụ về chợ nổi Cái Răng.\n\nLàm sao biết ghe nào bán gì? Bạn hãy nhìn lên cao! Một quả bí treo trên cây sào dài. Ghe ấy bán bí đấy. Cây sào đó gọi là cây bẹo.\n\nGhe chở nặng mà vẫn nổi. Đó là nhờ lòng ghe rỗng, chứa đầy không khí rất nhẹ, và nước đẩy ghe lên. Nhưng nếu chất nhiều hàng quá, nước sông sẽ tràn vào ghe mất!",
        keyTakeaways: ["Người ta mua bán ngay trên ghe.", "Cây bẹo cho biết ghe bán gì.", "Ghe rỗng lòng chở được rất nhiều."],
        didYouKnow: "Có gia đình sống luôn trên ghe, có cả chậu hoa, thú nuôi và xe máy nữa!",
        quiz: { question: "Trên cây bẹo treo một cái bắp cải. Ghe đó bán gì?", choices: ["Xe máy", "Bắp cải", "Ô che mưa"], correctIndex: 1, explanation: "Cây bẹo treo món hàng mà ghe đang bán." },
        previewQuestion: "Vì sao ghe chở đầy dứa mà vẫn nổi?",
        tryAtHome: { title: "Thuyền giấy bạc", materials: ["Hai miếng giấy bạc bằng nhau", "Một chậu nước", "Đồng xu hoặc cúc áo"], steps: ["Rủ người lớn ngồi cạnh chậu nước cùng bạn.", "Vo chặt một miếng thành viên tròn. Nặn miếng kia thành chiếc thuyền.", "Thả thuyền rồi đặt từng đồng xu lên. Thuyền chở được mấy đồng?"] },
      },
      explorer: {
        title: "Khi dòng sông thành cái chợ",
        dek: "Nước làm đường đi, cây sào làm biển hiệu, còn không khí giúp chở hàng.",
        body: "Ở Đồng bằng sông Cửu Long, sông rạch có mặt gần như khắp nơi. Suốt một thời gian dài, đó là đường đi chính. Người buôn bán gặp nhau ở chỗ các dòng nước giao nhau, và chợ nổi hình thành từ đó. Chẳng hạn, chợ Ngã Bảy nằm ở nơi bảy nhánh sông kênh gặp nhau.\n\nCái Răng, gần trung tâm Cần Thơ, là chợ đầu mối chuyên bán sỉ. Chợ họp từ 2, 3 giờ sáng. Ghe lớn chở đến hàng tấn nông sản, thường chỉ một hai loại. Ghe nhỏ mua lại rồi chở về các chợ trên bờ. Cây sào gọi là cây bẹo treo món hàng mẫu để ai cũng biết ghe bán gì.\n\nVì sao ghe nặng mà vẫn nổi? Ghe đẩy nước sang hai bên. Khi phần nước bị đẩy ra nặng bằng cả ghe lẫn hàng, ghe không chìm thêm nữa. Lòng ghe rỗng nên đẩy ra được nhiều nước mà bản thân lại nhẹ. Phần sức nâng còn dư dành cho trái cây.\n\nNgày nay đường và cầu đã đến hầu hết các làng. Xe tải chạy nhanh hơn, nên mỗi năm ghe đến chợ một ít đi.",
        keyTakeaways: ["Chợ nổi hình thành ở nơi các dòng nước gặp nhau.", "Ghe lớn bán sỉ cho ghe nhỏ.", "Ghe nổi được vì đẩy ra lượng nước nặng bằng ghe và hàng."],
        didYouKnow: "Năm 2016, chợ nổi Cái Răng được công nhận là Di sản văn hóa phi vật thể quốc gia.",
        quiz: { question: "Ghe chất thêm 500 kg dưa hấu. Ghe phải đẩy ra thêm bao nhiêu nước?", choices: ["Không thêm chút nào", "50 kg", "500 kg"], correctIndex: 2, explanation: "Ghe đang nổi luôn đẩy ra lượng nước nặng bằng cả ghe và hàng." },
        previewQuestion: "Vì sao người ta họp chợ trên sông chứ không phải trên bờ?",
        tryAtHome: { title: "Vạch mớn nước", materials: ["Một hộp nhựa đựng thức ăn", "Một chậu nước", "Bút dạ", "Một cốc gạo"], steps: ["Khi có người lớn ở bên, thả hộp rỗng xuống nước rồi vạch mực nước lên thành hộp.", "Đổ nửa cốc gạo vào, dàn đều rồi vạch lần nữa.", "Đổ thêm nửa cốc. Khoảng cách giữa các vạch có gần bằng nhau không?"] },
      },
      adult: {
        title: "Cái Răng và cái lý của chợ nổi",
        dek: "Vì sao việc mua bán xuống sông, và vì sao nay lại lên bờ.",
        body: "Khi Đồng bằng sông Cửu Long chưa có mạng lưới đường bộ dày đặc, ghe xuồng là phương tiện chở hàng chính. Việc mua bán tụ lại ở những ngã sông. Chợ nổi Cái Răng nằm trên sông Cần Thơ, cách trung tâm thành phố khoảng 7 km, hình thành từ đầu thế kỷ 20 và trở thành chợ nổi lớn nhất vùng.\n\nTrước hết, đây là chợ đầu mối. Ghe lớn chở dứa, khoai, hành tỏi hay bí đỏ, nhiều khi đi mấy ngày đường mới tới, rồi neo lại cho đến khi bán hết. Ghe nhỏ mua sỉ để cung cấp cho các chợ trên bờ. Chợ họp từ hai, ba giờ sáng, đông nhất lúc tờ mờ sáng rồi vãn dần. Cây bẹo treo hàng mẫu làm nhiệm vụ của tấm biển hiệu mà từ xa ai cũng đọc được. Với nhiều người thương hồ, chiếc ghe cũng là nhà.\n\nVật lý ở đây cũng thiết thực như tập quán. Thân ghe gỗ rộng đẩy ra nhiều nước so với trọng lượng của chính nó, nên chở được hàng tấn ngay cả trong kênh nông.\n\nChợ đang thưa dần. Một người bán kể với VnExpress rằng trước đây mỗi sáng có 500 đến 600 ghe. Năm 2025, Al Jazeera ghi nhận khoảng 200 chiếc, còn có nơi đưa ra con số mỗi ngày thấp hơn nhiều. Xe tải đi nhanh hơn, bờ kè chống ngập khiến việc đưa hàng lên bờ khó hơn, và nhiều người trẻ chọn nghề khác. Cái Răng trở thành di sản phi vật thể quốc gia năm 2016, nhưng muốn sống được, chợ cần người mua kẻ bán chứ không chỉ cần danh hiệu.",
        keyTakeaways: ["Chợ nổi là lời giải hợp lý cho một vùng đất đầy sông rạch.", "Cái Răng là chợ bán sỉ, có cách treo biển và giờ họp riêng.", "Đường bộ, bờ kè và việc làm mới đang kéo người bán lên bờ."],
        didYouKnow: "Một cặp vợ chồng kể với phóng viên rằng suốt 25 năm, tuần nào họ cũng chạy ghe lên Long An (nay thuộc tỉnh Tây Ninh) lấy khoai. Mỗi chuyến đi về mất mấy ngày.",
        quiz: { question: "Lý do chính khiến chợ nổi thu hẹp là gì?", choices: ["Người ta không còn ăn trái cây nữa", "Xe tải chở hàng nhanh và rẻ hơn", "Con sông đã cạn khô từ lâu"], correctIndex: 1, explanation: "Khi có thêm đường và cầu, chở hàng bằng đường bộ nhanh hơn." },
        previewQuestion: "Chợ nổi có tồn tại được không khi lý do phải họp trên sông đã mất?",
      },
      deep_dive: {
        title: "Thân ghe, ngã sông và tương lai của việc buôn bán trên nước",
        dek: "Archimedes giải thích chiếc ghe. Chi phí vận chuyển giải thích cái chợ.",
        body: "Hãy bắt đầu từ chiếc ghe. Vật nổi đẩy ra lượng nước nặng đúng bằng nó. Vì vậy, sức chở bằng trọng lượng lượng nước mà thân ghe đẩy ra được trước khi nước chạm mép, trừ đi trọng lượng của chính chiếc ghe. Trong trò chơi của ứng dụng, chiếc ghe rỗng 2 mét khối có khối lượng riêng trung bình 150 kg trên mét khối. Nó nặng 300 kg và chở được 1.700 kg trước khi chìm. Khúc gỗ đặc cùng kích thước, 750 kg trên mét khối, chỉ còn dư 500 kg. Đổ đầy nước vào chiếc ghe rỗng thì gần như chẳng còn sức chở. Người lái ghe thật luôn chừa một khoảng an toàn, vì sóng, hàng bị xô lệch hay một chiếc tàu máy chạy ngang có thể làm nước tràn vào từ rất lâu trước giới hạn đó. Độ ổn định cũng quan trọng, và trò chơi đã bỏ qua yếu tố này.\n\nGiờ đến cái chợ. Ở vùng đất có hàng nghìn kênh rạch, chở một tấn hàng bằng đường nước từng đỡ tốn sức hơn rất nhiều so với đi qua nền đất mềm và ngập. Ngã sông giúp người mua, người bán dễ tìm thấy nhau, nên việc buôn bán dồn về đó. Người bán sỉ giữ hàng ngay trên ghe, thành ra chiếc ghe vừa là xe chở, vừa là kho, là quầy và là nhà, lại không mất tiền thuê sạp. Cây bẹo treo hàng mẫu càng giúp đỡ mất công tìm.\n\nChỉ cần một yếu tố thay đổi là cả hệ thống chuyển dịch. Đường, cầu và điện thoại cho phép xe tải đến tận vườn gom hàng. Bờ kè xây để giảm ngập và sạt lở ở Cần Thơ cũng khiến việc chuyển hàng giữa ghe và bờ khó hơn. Theo Al Jazeera, trong mười chợ nổi lớn của vùng, chỉ còn hai chợ hoạt động đáng kể, còn chợ Cái Bè đã đóng hẳn từ năm 2021.\n\nSố ghe trong các bài báo chênh nhau nhiều vì có nơi đếm ghe đang neo, có nơi đếm người bán mỗi ngày, có nơi tính cả ghe du lịch. Nhưng tất cả đều cho thấy chợ đang nhỏ đi. Danh hiệu di sản và du lịch có thể nâng đỡ một ngôi chợ, song cũng làm nó đổi khác. Một nơi tồn tại chủ yếu để chụp ảnh thì không còn làm công việc của cái chợ ngày xưa nữa.",
        keyTakeaways: ["Sức chở bằng trọng lượng nước bị đẩy ra trừ trọng lượng thân ghe.", "Ngã sông giảm công chở và công tìm người mua bán, nên chợ mọc lên ở đó.", "Mỗi nơi đếm ghe một cách, nhưng đều cho thấy số ghe giảm."],
        didYouKnow: "Trong trò chơi, thân ghe gồm 80 phần trăm không khí và 20 phần trăm gỗ chở được gấp hơn ba lần khúc gỗ đặc cùng cỡ.",
        quiz: { question: "Thân ghe nặng 300 kg, đẩy ra được tối đa 2.000 kg nước. Khi nước lặng, ghe chở được nhiều nhất bao nhiêu?", choices: ["2.300 kg", "300 kg", "1.700 kg"], correctIndex: 2, explanation: "Lấy lượng nước đẩy ra trừ đi trọng lượng của chính thân ghe." },
        previewQuestion: "Archimedes thì liên quan gì đến giá quả dứa?",
        openQuestions: ["Du lịch có thể nâng đỡ chợ nổi mà không biến nó thành sân khấu không?", "Vận tải đường sông ít khí thải có giúp ghe cạnh tranh trở lại không?", "Những kỹ năng nào của người thương hồ cần được ghi lại trước khi mai một?"],
      },
    },
  },
});
