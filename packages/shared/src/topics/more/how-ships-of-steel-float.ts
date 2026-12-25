import { defineTopic, svg } from "../../define.ts";

export const howShipsOfSteelFloat = defineTopic({
  slug: "how-ships-of-steel-float",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="288" cy="30" r="15" fill="#FFD166"/>
     <g fill="#fff" opacity="0.85"><ellipse cx="60" cy="28" rx="24" ry="7"/><ellipse cx="72" cy="22" rx="14" ry="8"/><ellipse cx="232" cy="20" rx="18" ry="5"/></g>
     <rect y="104" width="320" height="96" fill="#2477A6"/>
     <path d="M0 160 Q80 150 160 160 T320 156 V200 H0 Z" fill="#17597F"/>
     <path d="M0 186 Q70 178 150 188 T320 184 V200 H0 Z" fill="#C9A66B"/>
     <path d="M20 78 H214 L200 140 H44 Q28 134 20 78 Z" fill="#5C677D"/>
     <path d="M20 78 H214 L208 104 H25 Z" fill="#D62828"/>
     <path d="M30 84 H204 L193 132 H48 Q36 128 30 84 Z" fill="#E8F6FB"/>
     <path d="M88 84 V132 M144 84 V132" stroke="#5C677D" stroke-width="3"/>
     <g fill="none" stroke="#F4A261" stroke-width="2.4" stroke-linecap="round"><path d="M46 104 h18 q8 -1 7 -7 q-2 -5 -7 -3"/><path d="M49 111 h26 q7 1 6 7 q-2 5 -7 3"/><path d="M46 118 h14"/><path d="M98 104 h18 q8 -1 7 -7 q-2 -5 -7 -3"/><path d="M101 111 h26 q7 1 6 7 q-2 5 -7 3"/><path d="M98 118 h14"/><path d="M152 104 h18 q8 -1 7 -7 q-2 -5 -7 -3"/><path d="M155 111 h26 q7 1 6 7 q-2 5 -7 3"/><path d="M152 118 h14"/></g>
     <g stroke="#1D3557" stroke-width="1"><rect x="42" y="62" width="22" height="11" fill="#F4A261"/><rect x="64" y="62" width="22" height="11" fill="#2A9D8F"/><rect x="86" y="62" width="22" height="11" fill="#E9C46A"/><rect x="108" y="62" width="22" height="11" fill="#E76F51"/><rect x="130" y="62" width="22" height="11" fill="#457B9D"/><rect x="42" y="51" width="22" height="11" fill="#457B9D"/><rect x="64" y="51" width="22" height="11" fill="#E9C46A"/><rect x="86" y="51" width="22" height="11" fill="#E76F51"/><rect x="108" y="51" width="22" height="11" fill="#2A9D8F"/><rect x="64" y="40" width="22" height="11" fill="#F4A261"/><rect x="86" y="40" width="22" height="11" fill="#457B9D"/></g>
     <rect x="36" y="73" width="122" height="5" fill="#495057"/>
     <rect x="164" y="44" width="30" height="34" fill="#F8F9FA"/><rect x="168" y="49" width="22" height="6" fill="#1D3557"/><rect x="174" y="32" width="10" height="12" fill="#D62828"/>
     <g fill="#FFD166"><path d="M66 172 v-16 h-7 l11 -13 l11 13 h-7 v16 z"/><path d="M112 172 v-16 h-7 l11 -13 l11 13 h-7 v16 z"/><path d="M158 172 v-16 h-7 l11 -13 l11 13 h-7 v16 z"/></g>
     <path d="M0 105 q10 -5 20 0 M214 105 q10 -5 20 0 t20 0 t20 0 t20 0 t26 0" stroke="#CDEBF7" stroke-width="2.4" fill="none"/>
     <path d="M250 158 l26 -4 l10 8 l0 22 l-26 4 l-10 -8 z" fill="#343A40"/><path d="M250 158 l26 -4 l10 8 l-26 4 z" fill="#6C757D"/><path d="M260 166 v22" stroke="#6C757D" stroke-width="1.4"/>
     <path d="M266 118 V142 M260 136 l6 8 l6 -8" stroke="#CDEBF7" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <g fill="none" stroke="#CDEBF7" stroke-width="1.6"><circle cx="290" cy="146" r="3"/><circle cx="296" cy="132" r="2.2"/><circle cx="287" cy="122" r="1.8"/></g>`,
    "#BFE3F5",
  ),
  relatedSlugs: ["why-ice-floats", "why-the-titanic-sank", "why-bridges-stand"],
  vocabulary: [
    { id: "buoyancy", term: { en: "buoyant force", vi: "lực đẩy Archimedes" }, explanation: { en: "The upward push of water on anything in it. It equals the weight of the water pushed aside.", vi: "Lực nước đẩy lên trên một vật nằm trong nước. Lực này bằng trọng lượng phần nước bị vật chiếm chỗ." } },
    { id: "density", term: { en: "density", vi: "khối lượng riêng" }, explanation: { en: "How much mass fits in a given space. Steel is almost 8 times as dense as water.", vi: "Khối lượng chứa trong một thể tích nhất định. Thép có khối lượng riêng lớn gần gấp 8 lần nước." } },
    { id: "hull", term: { en: "hull", vi: "thân tàu, vỏ tàu" }, explanation: { en: "The main body of a ship, a shell that keeps water out and air in.", vi: "Phần thân chính của con tàu, là lớp vỏ ngăn nước ở ngoài và giữ không khí ở trong." } },
    { id: "displacement", term: { en: "displacement", vi: "lượng choán nước" }, explanation: { en: "The water a floating ship pushes aside. Its weight equals the weight of the ship.", vi: "Phần nước mà con tàu đang nổi đẩy ra. Phần nước ấy nặng đúng bằng con tàu." } },
  ],
  mythReality: {
    en: { myth: "Heavy things sink and light things float.", reality: "Weight alone does not decide. A tiny steel nail sinks while a ship of many thousand tonnes floats. What counts is whether the whole thing, air included, weighs less than the same volume of water." },
    vi: { myth: "Vật nặng thì chìm, vật nhẹ thì nổi.", reality: "Chỉ nặng hay nhẹ thì chưa đủ. Cây đinh thép bé xíu chìm, còn con tàu hàng nghìn tấn lại nổi. Điều quyết định là cả vật, tính luôn không khí bên trong, có nhẹ hơn cùng thể tích nước hay không." },
  },
  prediction: {
    en: { question: "Guess first: a ball of clay sinks. You press the same clay into a bowl shape. What does it do?", choices: ["It can float", "It sinks faster", "It melts"], correctIndex: 0, explanation: "The bowl pushes aside more water than the ball, so the water can hold it up." },
    vi: { question: "Đoán trước nhé: viên đất nặn thả xuống nước thì chìm. Nặn chính cục đất ấy thành cái bát thì sao?", choices: ["Có thể nổi", "Chìm nhanh hơn", "Tan ra"], correctIndex: 0, explanation: "Cái bát đẩy ra nhiều nước hơn viên tròn, nên nước nâng nổi nó." },
  },
  coReadPrompts: {
    en: ["Which things in our kitchen are made of metal and could float? Shall we test them?", "Why do you feel lighter in a swimming pool?", "Look at a picture of a cargo ship. How can you tell if it is full or empty?"],
    vi: ["Trong bếp nhà mình, món nào bằng kim loại mà có thể nổi? Mình thử nhé?", "Vì sao xuống bể bơi con thấy người nhẹ hơn?", "Nhìn ảnh một con tàu hàng, làm sao biết tàu đang đầy hay đang trống?"],
  },
  content: {
    en: {
      kids: {
        title: "Why doesn't a steel ship sink?",
        dek: "The secret is the shape, and the air inside it.",
        body: "Drop a steel nail in water and it sinks. So how can a giant steel ship float?\n\nA ship is not solid. It is a thin steel shell with lots of air inside, a bit like a bowl. When it sits in the sea, it pushes water out of the way. The water pushes back up and holds the ship.\n\nA solid lump of steel is small. It can't push much water aside, so down it goes. Same steel, different shape!",
        keyTakeaways: ["A ship is a steel shell full of air.", "Water pushes up on things that push it aside.", "The right shape can make steel float."],
        didYouKnow: "Your body does it too. Take a deep breath in the pool and you float a little higher.",
        quiz: { question: "What is inside a ship that helps it float?", choices: ["Lots of steel", "Lots of air", "Lots of water"], correctIndex: 1, explanation: "Air weighs very little, so the whole ship is light for its size." },
        previewQuestion: "Guess: why does a nail sink when a ship doesn't?",
        tryAtHome: { title: "Clay boat", materials: ["Modelling clay that does not dissolve", "A bowl of water", "Some coins"], steps: ["Roll the clay into a ball and drop it in the water. It sinks.", "Take it out and press it into a bowl shape with thin sides.", "Set it gently on the water.", "Add coins one at a time. How many can it carry?"] },
      },
      explorer: {
        title: "How to make steel float",
        dek: "Steel is almost eight times as dense as water, but a ship is mostly not steel.",
        body: "Any object in water gets a push upward. Archimedes worked out how strong it is over 2,200 years ago. The push equals the weight of the water the object moves out of the way.\n\nTake a solid block of steel. One cubic meter weighs about 7.8 tonnes, but it pushes aside only about 1 tonne of water. It sinks. Now roll that steel into thin plates and build a hull. The same steel can push aside many times more water. As the hull settles, the push grows until it matches the ship's weight. Then the ship floats.\n\nAnother way to see it is density. Steel and air together weigh less than the same volume of water. Add cargo and the ship sits lower, pushing more water aside. Add too much and the sea comes over the side. That is why ships carry a load line, named after Samuel Plimsoll.",
        keyTakeaways: ["The upward push equals the weight of water moved aside.", "Shaping steel into a hull lets it move much more water.", "Cargo makes a ship sit lower."],
        didYouKnow: "A ship floats a bit lower in a river than in the sea, because fresh water is less dense than salt water.",
        quiz: { question: "What happens when a floating ship takes on cargo?", choices: ["It rises higher out of the water", "Nothing, because water is strong", "It sinks a little lower"], correctIndex: 2, explanation: "It sits lower and pushes aside more water, until that extra water weighs as much as the cargo." },
        previewQuestion: "How can the same piece of steel both sink and float?",
        tryAtHome: { title: "Foil boat contest", materials: ["Two sheets of kitchen foil of the same size", "A bowl of water", "Coins, all the same kind", "Paper"], steps: ["Each player folds one sheet into a boat.", "Guess how many coins each boat will hold. Write it down.", "Add coins one by one, spread out, until each boat sinks.", "Compare the shapes. Did tall sides or a wide floor help more?"] },
      },
      adult: {
        title: "Why ten thousand tonnes of steel can float",
        dek: "Archimedes' principle turns a puzzle about weight into a question about volume.",
        body: "The rule is short. The upward force on an object in a fluid equals the weight of the fluid it displaces. An object floats if it can displace its own weight before it is fully under.\n\nA college physics example shows the scale. Ten thousand tonnes of solid steel takes up about 1,280 cubic meters. Under water, it gets a lift of only about 1,280 tonnes, so it sinks. Shape the same steel into a hull that can displace 100,000 cubic meters, and the greatest possible lift is about 100,000 tonnes. That holds up the steel with some 90,000 tonnes to spare.\n\nIn terms of density, a ship's average is its total mass divided by the volume of its hull. Most of that volume is air. If the hull is breached, water takes the air's place, the average rises, and the ship may sink.\n\nLoading matters for the same reason. Ships need freeboard, the height of dry hull between the waterline and the deck. In the 1870s Samuel Plimsoll campaigned against overloaded ships, and a mark on the hull became law in Britain. Several lines are used today because water differs. A ship loaded in cold, salty sea will float lower in warm or fresh water, where each cubic meter weighs a little less.",
        keyTakeaways: ["Lift depends on the volume of water displaced, not on the material.", "Average density, air included, decides whether a hull floats.", "Load lines keep a reserve of dry hull above the water."],
        didYouKnow: "The famous bath story is about a gold crown and its volume, and may be a legend. The principle of buoyancy itself is Archimedes' own.",
        quiz: { question: "A ship sails from the sea into a freshwater river. What changes?", choices: ["It floats slightly lower", "It floats slightly higher", "It weighs more"], correctIndex: 0, explanation: "Fresh water is less dense, so the ship must displace more of it to match its weight." },
        previewQuestion: "If weight does not decide what floats, what does?",
      },
      deep_dive: {
        title: "Displacement, average density and reserve buoyancy",
        dek: "A closer look at the numbers behind a floating hull, and at how safety is built into them.",
        body: "Buoyancy comes from pressure. Pressure grows with depth, so water presses harder on the bottom of a hull than on any part above it. Add up these pushes and the result is an upward force equal to the weight of the displaced water. You can see why without any sums. Imagine the hull's underwater shape filled with water. That water would hang at rest, so the pressure around it must exactly carry its weight.\n\nFor a floating body, the share under water equals its average density divided by that of the fluid. Ice at 917 kg/m³ in sea water at 1,025 sits about 89% under. A solid steel block at about 7,850 would need 766% and cannot float. Now build a box in which steel fills a share s of the volume. Ignoring the air's tiny mass, the average density is 7,850 × s. In sea water it floats empty when s is below about 13%. At 3% the average is about 236 kg/m³, and only 23% sits under water. The rest is room for cargo.\n\nThat unused part is reserve buoyancy, seen from outside as freeboard. It is what absorbs waves, flooding and mistakes. Britain required load marks from the 1870s. International conventions followed in 1930 and 1966. The marks allow for season and water type. From sea water at 1,025 to fresh water at 1,000 kg/m³, a ship must displace about 2.5% more volume to carry the same mass.\n\nFloating is only the first requirement. A hull must also stay upright, resist bending in waves and limit flooding when it is holed. Air gives a ship its lift, and keeping that air inside is the purpose of much of its structure. Once water replaces it, the ship's mass goes up while its outer volume stays the same.",
        keyTakeaways: ["Buoyancy is the sum of water pressure over the hull.", "A closed steel box floats in sea water if steel fills less than about 13% of it.", "Freeboard is the visible sign of reserve buoyancy."],
        didYouKnow: "“Displacement tonnage” is a ship's actual weight. Weigh the water it pushes aside and you have weighed the ship.",
        quiz: { question: "An empty steel box is 10% steel by volume. What does it do in sea water?", choices: ["It sinks, because steel is dense", "It floats with about three quarters under water", "It floats with almost none under water"], correctIndex: 1, explanation: "Its average density is about 785 kg/m³, and 785 / 1,025 is about 77%." },
        previewQuestion: "How little air could a steel ship get away with?",
        openQuestions: ["How light can hulls be made before bending or metal fatigue becomes the limit?", "How should load rules change as storms and shipping routes shift?", "Could bubbles rising through the sea ever reduce lift enough to endanger a real ship?"],
      },
    },
    vi: {
      kids: {
        title: "Vì sao tàu thép không chìm?",
        dek: "Bí mật nằm ở hình dạng và ở không khí bên trong.",
        body: "Thả cây đinh thép xuống nước, nó chìm ngay. Vậy sao con tàu thép khổng lồ lại nổi được?\n\nCon tàu không đặc ruột. Nó là lớp vỏ thép mỏng, bên trong có rất nhiều không khí, hơi giống một cái bát. Khi nằm trên biển, tàu đẩy nước ra chỗ khác. Nước đẩy ngược lên và nâng con tàu.\n\nCòn khối thép đặc thì nhỏ xíu. Nó không đẩy được bao nhiêu nước nên chìm nghỉm. Vẫn là thép ấy thôi, chỉ khác hình dạng!",
        keyTakeaways: ["Tàu là lớp vỏ thép chứa đầy không khí.", "Nước đẩy lên những vật chiếm chỗ của nó.", "Có hình dạng phù hợp thì thép cũng nổi."],
        didYouKnow: "Cơ thể bạn cũng vậy đấy. Ở bể bơi, hít một hơi thật sâu là bạn nổi cao hơn một chút.",
        quiz: { question: "Trong tàu có gì giúp tàu nổi?", choices: ["Rất nhiều thép nặng", "Rất nhiều không khí", "Rất nhiều nước biển"], correctIndex: 1, explanation: "Không khí rất nhẹ, nên cả con tàu nhẹ so với độ to của nó." },
        previewQuestion: "Đoán xem: vì sao cây đinh chìm mà con tàu lại không?",
        tryAtHome: { title: "Thuyền đất nặn", materials: ["Đất nặn không tan trong nước", "Một chậu nước", "Vài đồng xu"], steps: ["Vo đất nặn thành viên tròn rồi thả vào nước. Nó chìm.", "Vớt lên, nặn thành cái bát có thành mỏng.", "Đặt nhẹ lên mặt nước.", "Thêm từng đồng xu. Thuyền chở được mấy đồng?"] },
      },
      explorer: {
        title: "Cách làm cho thép nổi",
        dek: "Thép nặng gần gấp tám lần cùng thể tích nước, nhưng phần lớn con tàu không phải là thép.",
        body: "Vật nào nằm trong nước cũng được đẩy lên. Hơn 2.200 năm trước, Archimedes đã tìm ra lực đẩy ấy mạnh bao nhiêu. Nó đúng bằng trọng lượng phần nước bị vật chiếm chỗ.\n\nHãy lấy một khối thép đặc. Một mét khối thép nặng khoảng 7,8 tấn, nhưng chỉ đẩy ra khoảng 1 tấn nước. Thế là nó chìm. Giờ cán chỗ thép ấy thành tấm mỏng rồi ghép thành vỏ tàu. Vẫn chừng ấy thép, nhưng đẩy được nhiều nước hơn gấp bội. Vỏ tàu hạ xuống đến đâu, lực đẩy tăng đến đó, tới khi bằng trọng lượng con tàu. Lúc ấy tàu nổi.\n\nCũng có thể nghĩ theo khối lượng riêng. Thép cộng với không khí nhẹ hơn cùng thể tích nước. Chất thêm hàng, tàu nằm thấp hơn và đẩy thêm nước ra. Chất quá nhiều thì nước biển tràn qua mạn. Vì vậy tàu nào cũng có vạch báo mức chở, gọi là vạch Plimsoll, theo tên ông Samuel Plimsoll.",
        keyTakeaways: ["Lực đẩy bằng trọng lượng phần nước bị chiếm chỗ.", "Làm thép thành vỏ tàu thì đẩy được nhiều nước hơn hẳn.", "Chở thêm hàng thì tàu nằm thấp hơn."],
        didYouKnow: "Cùng một con tàu, vào sông thì nằm thấp hơn ngoài biển một chút, vì nước ngọt nhẹ hơn nước mặn.",
        quiz: { question: "Con tàu đang nổi được chất thêm hàng. Chuyện gì xảy ra?", choices: ["Tàu nhô cao hơn", "Không có gì, vì nước rất khỏe", "Tàu nằm thấp hơn và đẩy thêm nước ra"], correctIndex: 2, explanation: "Tàu hạ xuống đến khi phần nước bị đẩy thêm nặng bằng số hàng." },
        previewQuestion: "Vì sao cùng một miếng thép lúc thì chìm, lúc lại nổi?",
        tryAtHome: { title: "Thi thuyền giấy bạc", materials: ["Hai tờ giấy bạc bằng nhau", "Một chậu nước", "Nhiều đồng xu cùng loại", "Giấy"], steps: ["Mỗi người gấp một tờ thành chiếc thuyền.", "Đoán xem mỗi thuyền chở được bao nhiêu đồng xu. Ghi lại.", "Thêm từng đồng, xếp rải đều, đến khi thuyền chìm.", "So hai kiểu thuyền. Thành cao hay đáy rộng có ích hơn?"] },
      },
      adult: {
        title: "Vì sao mười nghìn tấn thép có thể nổi",
        dek: "Định luật Archimedes biến câu đố về cân nặng thành câu hỏi về thể tích.",
        body: "Quy tắc rất ngắn gọn: lực đẩy lên một vật trong chất lỏng bằng trọng lượng phần chất lỏng bị vật chiếm chỗ. Vật sẽ nổi nếu nó đẩy ra được lượng nước nặng bằng chính nó trước khi chìm hẳn.\n\nMột ví dụ trong giáo trình vật lý đại học cho thấy con số cụ thể. Mười nghìn tấn thép đặc chiếm khoảng 1.280 mét khối. Khi ngập trong nước, nó chỉ được nâng một lực tương đương khoảng 1.280 tấn, nên nó chìm. Cũng chỗ thép ấy mà làm thành vỏ tàu có thể choán 100.000 mét khối nước thì sức nâng tối đa lên tới khoảng 100.000 tấn. Đủ để nâng phần thép, còn dư chừng 90.000 tấn.\n\nNói theo khối lượng riêng, giá trị trung bình của con tàu bằng tổng khối lượng chia cho thể tích thân tàu, mà phần lớn thể tích ấy là không khí. Nếu vỏ tàu bị thủng, nước chiếm chỗ của không khí, khối lượng riêng trung bình tăng lên và tàu có thể chìm.\n\nViệc chất hàng quan trọng cũng vì lẽ đó. Tàu cần có mạn khô, tức phần thân khô từ mực nước lên đến boong. Vào thập niên 1870, Samuel Plimsoll vận động chống nạn chở quá tải, và vạch dấu trên thân tàu trở thành quy định bắt buộc ở Anh. Ngày nay có nhiều vạch khác nhau vì nước mỗi nơi mỗi khác. Tàu chất hàng ở vùng biển lạnh và mặn sẽ nằm thấp hơn khi vào vùng nước ấm hoặc nước ngọt, nơi mỗi mét khối nước nhẹ hơn một chút.",
        keyTakeaways: ["Lực đẩy phụ thuộc vào thể tích nước bị chiếm chỗ, không phụ thuộc vật liệu.", "Khối lượng riêng trung bình, tính cả không khí, quyết định tàu có nổi không.", "Vạch mức chở giúp luôn còn một phần thân khô trên mặt nước."],
        didYouKnow: "Chuyện nổi tiếng trong bồn tắm nói về chiếc vương miện vàng và thể tích của nó, và có thể chỉ là giai thoại. Còn định luật về lực đẩy thì đúng là của Archimedes.",
        quiz: { question: "Con tàu đi từ biển vào sông nước ngọt. Điều gì thay đổi?", choices: ["Tàu nằm thấp hơn một chút", "Tàu nổi cao hơn một chút", "Tàu nặng thêm"], correctIndex: 0, explanation: "Nước ngọt có khối lượng riêng nhỏ hơn, nên tàu phải choán nhiều nước hơn mới cân bằng được trọng lượng." },
        previewQuestion: "Nếu cân nặng không quyết định vật nào nổi, vậy điều gì quyết định?",
      },
      deep_dive: {
        title: "Lượng choán nước, khối lượng riêng trung bình và sức nổi dự trữ",
        dek: "Nhìn kỹ hơn vào những con số đằng sau một thân tàu đang nổi, và cách sự an toàn được tính sẵn vào đó.",
        body: "Lực đẩy bắt nguồn từ áp suất. Càng xuống sâu áp suất càng lớn, nên nước ép lên đáy tàu mạnh hơn mọi chỗ phía trên. Cộng tất cả những lực ép ấy lại, ta được một lực hướng lên, bằng trọng lượng phần nước bị chiếm chỗ. Có thể hiểu điều này mà không cần tính toán. Hãy tưởng tượng phần thân tàu dưới nước được thay bằng nước. Khối nước ấy sẽ đứng yên, vậy áp suất xung quanh phải vừa đủ để đỡ trọng lượng của nó.\n\nVới một vật đang nổi, tỉ lệ phần chìm bằng khối lượng riêng trung bình của vật chia cho khối lượng riêng của chất lỏng. Băng 917 kg/m³ trong nước biển 1.025 kg/m³ chìm khoảng 89%. Khối thép đặc khoảng 7.850 kg/m³ thì cần tới 766%, nên không thể nổi. Giờ hãy làm một chiếc hộp mà thép chiếm phần s của thể tích. Bỏ qua khối lượng rất nhỏ của không khí, khối lượng riêng trung bình là 7.850 × s. Trong nước biển, hộp rỗng nổi được khi s nhỏ hơn khoảng 13%. Với s là 3%, con số trung bình chỉ khoảng 236 kg/m³, và chỉ 23% hộp nằm dưới nước. Phần còn lại dành cho hàng hóa.\n\nPhần chưa dùng đến ấy là sức nổi dự trữ, nhìn từ ngoài chính là mạn khô. Nó dùng để chống chọi với sóng, với nước tràn và với sai sót. Anh bắt buộc kẻ vạch mức chở từ thập niên 1870, rồi có các công ước quốc tế năm 1930 và 1966. Các vạch có tính đến mùa và loại nước. Từ nước biển 1.025 kg/m³ sang nước ngọt 1.000 kg/m³, tàu phải choán thêm khoảng 2,5% thể tích để đỡ cùng một khối lượng.\n\nNổi được mới chỉ là yêu cầu đầu tiên. Thân tàu còn phải đứng thẳng, chịu được lực uốn của sóng và hạn chế nước tràn khi bị thủng. Không khí cho con tàu sức nâng, và phần lớn kết cấu của tàu là để giữ không khí ấy ở lại bên trong. Khi nước chiếm chỗ không khí, khối lượng con tàu tăng lên, còn thể tích bên ngoài thì vẫn như cũ.",
        keyTakeaways: ["Lực đẩy là tổng các lực do áp suất nước ép lên thân tàu.", "Hộp thép kín nổi trong nước biển nếu thép chiếm chưa đến khoảng 13% thể tích.", "Mạn khô là dấu hiệu nhìn thấy được của sức nổi dự trữ."],
        didYouKnow: "“Lượng choán nước” tính bằng tấn chính là cân nặng thật của con tàu. Cân phần nước bị đẩy ra là cân được cả con tàu.",
        quiz: { question: "Một hộp thép rỗng có thép chiếm 10% thể tích. Trong nước biển nó sẽ ra sao?", choices: ["Chìm, vì thép rất nặng", "Nổi, khoảng ba phần tư nằm dưới nước", "Nổi, gần như không chìm chút nào"], correctIndex: 1, explanation: "Khối lượng riêng trung bình khoảng 785 kg/m³, mà 785 / 1.025 là khoảng 77%." },
        previewQuestion: "Tàu thép cần ít nhất bao nhiêu không khí để còn nổi?",
        openQuestions: ["Vỏ tàu có thể làm nhẹ đến đâu trước khi lực uốn hay hiện tượng mỏi kim loại trở thành giới hạn?", "Quy định về mức chở nên thay đổi thế nào khi bão và tuyến hàng hải thay đổi?", "Bọt khí nổi lên từ đáy biển có bao giờ làm giảm lực đẩy đến mức gây nguy hiểm cho tàu thật không?"],
      },
    },
  },
});
