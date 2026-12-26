import { defineTopic, svg } from "../../define.ts";

export const bermudaTriangleMyths = defineTopic({
  slug: "bermuda-triangle-myths",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<rect y="92" width="320" height="108" fill="#1F7A8C"/>
     <path d="M0 96 q20 -9 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V120 H0 Z" fill="#2A9BB0"/>
     <path d="M0 150 Q80 138 160 150 T320 148 V200 H0 Z" fill="#155E6E"/>
     <polygon points="46,176 160,74 286,170" fill="#FFD166" opacity="0.16"/>
     <polygon points="46,176 160,74 286,170" fill="none" stroke="#FFD166" stroke-width="2.4" stroke-dasharray="7 6"/>
     <g fill="#2E3A59"><ellipse cx="252" cy="34" rx="44" ry="17"/><ellipse cx="226" cy="28" rx="24" ry="16"/><ellipse cx="270" cy="24" rx="26" ry="15"/></g>
     <polygon points="250,46 240,66 249,66 242,84 262,60 252,60 260,46" fill="#FFE066"/>
     <path d="M222 54 l-5 13 M234 55 l-5 13 M276 54 l-5 13 M288 50 l-5 13" stroke="#BFE3F0" stroke-width="2" stroke-linecap="round"/>
     <circle cx="44" cy="34" r="17" fill="#FFD166"/><path d="M44 10 v-6 M44 58 v6 M20 34 h-6 M68 34 h6 M27 17 l-4 -4 M61 17 l4 -4" stroke="#FFD166" stroke-width="3" stroke-linecap="round"/>
     <g><path d="M34 118 h46 l-7 14 h-32 z" fill="#C1121F"/><rect x="46" y="106" width="20" height="12" fill="#fff"/><rect x="52" y="97" width="7" height="9" fill="#2B2D42"/></g>
     <g transform="translate(214 104) scale(0.8)"><path d="M0 14 h46 l-7 14 h-32 z" fill="#F4A261"/><rect x="8" y="2" width="8" height="12" fill="#2A9D8F"/><rect x="17" y="2" width="8" height="12" fill="#E63946"/><rect x="26" y="2" width="8" height="12" fill="#F1FAEE"/></g>
     <path d="M96 44 l30 -6 l4 5 l-13 4 l-5 12 l-4 0 l2 -11 l-9 2 l-3 5 l-3 0 l0 -8 z" fill="#F1FAEE"/>
     <path d="M94 136 q4 -8 18 -7 q12 -3 18 7 z" fill="#E9C46A"/><path d="M112 130 q3 -9 0 -15 M112 115 q-9 -4 -12 3 M112 115 q8 -5 13 2 M112 115 q2 -7 9 -6" stroke="#2D6A4F" stroke-width="2.6" fill="none" stroke-linecap="round"/>
     <path d="M126 186 l6 -13 h34 l10 10 l-8 5 z" fill="#6B4F3A"/><path d="M143 173 l6 -15" stroke="#6B4F3A" stroke-width="3"/><path d="M138 178 h5 M152 178 h5" stroke="#0E3F4A" stroke-width="3"/>
     <circle cx="160" cy="140" r="34" fill="#DDF6FF" opacity="0.22"/><circle cx="160" cy="140" r="34" fill="none" stroke="#F1FAEE" stroke-width="6"/><circle cx="160" cy="140" r="34" fill="none" stroke="#8D5A2B" stroke-width="2"/>
     <path d="M184 165 L210 191" stroke="#8D5A2B" stroke-width="10" stroke-linecap="round"/>
     <path d="M144 138 l11 12 l21 -23" stroke="#FFD166" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    "#7FB7D6",
  ),
  relatedSlugs: ["how-typhoons-form", "why-the-titanic-sank", "why-did-lake-nyos-explode"],
  vocabulary: [
    { id: "evidence", term: { en: "evidence", vi: "bằng chứng" }, explanation: { en: "Something we can check that helps show whether an idea is true.", vi: "Điều ta kiểm tra được, giúp biết một ý kiến đúng hay sai." } },
    { id: "rate", term: { en: "rate", vi: "tỉ lệ" }, explanation: { en: "How often something happens compared with how many chances it had. Losses per 1,000 trips is a rate.", vi: "Một việc xảy ra bao nhiêu lần so với số lần có thể xảy ra. Số tàu gặp nạn trên 1.000 chuyến là một tỉ lệ." } },
    { id: "gulf-stream", term: { en: "Gulf Stream", vi: "dòng Gulf Stream" }, explanation: { en: "A strong, warm ocean current that runs along the east coast of North America.", vi: "Dòng biển ấm và mạnh chảy dọc bờ đông Bắc Mỹ." } },
    { id: "legend", term: { en: "legend", vi: "lời đồn, huyền thoại" }, explanation: { en: "A story told again and again until many people think it is fact.", vi: "Câu chuyện được kể đi kể lại đến khi nhiều người tưởng là thật." } },
  ],
  mythReality: {
    en: { myth: "Ships and planes vanish in the Bermuda Triangle far more than anywhere else.", reality: "NOAA, the US ocean agency, says there is no evidence of that. Losses are no more frequent there than in any other large, busy part of the ocean, and storms, currents and human error explain accidents at sea." },
    vi: { myth: "Tàu và máy bay biến mất ở Tam giác Bermuda nhiều hơn hẳn nơi khác.", reality: "Cơ quan khí quyển và đại dương Hoa Kỳ (NOAA) nói không có bằng chứng nào như vậy. Tai nạn ở đây không thường xuyên hơn những vùng biển rộng, đông tàu khác. Bão, dòng biển và sai sót của con người giải thích được các tai nạn trên biển." },
  },
  prediction: {
    en: { question: "Guess first: what do we need to know to say a sea is extra dangerous?", choices: ["How many ships were lost and how many sailed", "Only how many ships and planes were ever lost there", "How many films and books were made about it"], correctIndex: 0, explanation: "A count of losses means little until you compare it with the number of trips." },
    vi: { question: "Đoán trước nhé: muốn nói một vùng biển nguy hiểm hơn nơi khác, ta cần biết gì?", choices: ["Số tàu gặp nạn và số tàu đã đi qua", "Chỉ cần đếm đủ số tàu từng gặp nạn ở đó", "Số bộ phim và cuốn sách kể về nơi đó"], correctIndex: 0, explanation: "Số tàu gặp nạn chẳng nói lên nhiều nếu chưa so với tổng số chuyến đi." },
  },
  coReadPrompts: {
    en: ["Have you heard a story that turned out not to be true? How did you find out?", "Why are mysteries more fun to tell than ordinary answers?", "When someone says “everyone knows that”, what could you ask?"],
    vi: ["Con đã từng nghe chuyện gì mà sau mới biết là không đúng chưa? Sao con biết?", "Vì sao kể chuyện bí ẩn lại vui hơn kể một câu trả lời bình thường?", "Khi ai đó nói “ai mà chẳng biết”, con có thể hỏi lại câu gì?"],
  },
  content: {
    en: {
      kids: {
        title: "Do ships really vanish by magic?",
        dek: "There is a spooky story about one part of the sea. Let's check it!",
        body: "Some people say a part of the Atlantic Ocean makes ships and planes disappear. They call it the Bermuda Triangle.\n\nScientists checked. Ships do not get lost there more than in other busy seas. When they did get into trouble, there was often a plain reason: a big storm, a strong current, shallow water, or a mistake.\n\nSo it is a story, not magic. When you hear something spooky, ask: “How do we know?”",
        keyTakeaways: ["The Bermuda Triangle is no more dangerous than other busy seas.", "Storms and mistakes can explain lost ships.", "“How do we know?” is a very good question."],
        didYouKnow: "You won't find the Bermuda Triangle on an official map. Different writers draw it in different places.",
        quiz: { question: "What is a real reason ships got into trouble there?", choices: ["Sea monsters", "Big storms", "A magic door"], correctIndex: 1, explanation: "Many hurricanes and storms pass through that part of the ocean." },
        previewQuestion: "Guess: do more ships get lost there than in other seas?",
        tryAtHome: { title: "The missing sock case", materials: ["Paper", "A pencil", "Your laundry basket"], steps: ["Write down a small mystery, such as a missing sock.", "List three reasons it could have happened. One can be silly.", "Look for clues for each reason.", "Cross out the reasons that do not fit the clues. What is left?"] },
      },
      explorer: {
        title: "Testing the Triangle",
        dek: "A mystery is a claim, and a claim can be checked.",
        body: "In 1964 a magazine writer gave the name “Bermuda Triangle” to a patch of sea between Florida, Bermuda and Puerto Rico. Books and films soon spoke of strange forces.\n\nHow could you test that? First, compare. A busy sea will have more accidents, just as a busy road does. What counts is losses compared with trips. NOAA, the US ocean agency, says ships do not vanish more often here than in any other large, busy part of the ocean.\n\nNext, look for ordinary causes. Most Atlantic hurricanes and tropical storms pass through. The Gulf Stream can change the weather fast. Islands make shallow water.\n\nLast, check the stories. The ship Cotopaxi was said to have vanished in 1925. In fact she had radioed for help in a storm. Her wreck, known to divers for years, was identified in 2020.",
        keyTakeaways: ["Compare losses with the number of trips.", "Look for ordinary causes first.", "Check whether the story itself is true."],
        didYouKnow: "One ship named in the stories, the V. A. Fogg, sank off Texas. That is nowhere near the Triangle.",
        quiz: { question: "Sea A lost 6 ships out of 60,000 trips. Sea B lost 3 out of 300. Which is riskier?", choices: ["Sea A", "They are the same", "Sea B"], correctIndex: 2, explanation: "Sea B lost 1 in 100. Sea A lost only 1 in 10,000." },
        previewQuestion: "How would you find out whether a place is truly unlucky?",
        tryAtHome: { title: "Is it really unlucky?", materials: ["Two dice of different colors", "Paper", "A pencil"], steps: ["Call one die “cursed”. A six means bad luck.", "Roll the cursed die 40 times and the other 10 times. Count the sixes.", "The cursed die probably has more sixes. Is it unlucky?", "Divide the sixes by the rolls for each die. Now compare again."] },
      },
      adult: {
        title: "How a legend was made, and how it falls apart",
        dek: "The Bermuda Triangle is a lesson in base rates, and in going back to the original record.",
        body: "Reports of odd losses near Bermuda appeared in newspapers in 1950. Vincent Gaddis named the “Deadly Bermuda Triangle” in Argosy magazine in 1964, and best-selling books followed. Writers could not agree on its borders, so which losses count depends on whom you read.\n\nThe central claim is that losses there are unusually common. It has been checked. When a British television team asked Lloyd's of London, the insurance market reported no unusually large number of sinkings. NOAA says the same: there is no evidence that disappearances happen more often there than in any other large, well-traveled area of ocean.\n\nAccidents there do have known causes, including hurricanes, sudden changes over the Gulf Stream, and shoals. The best-known case, Flight 19, involved five US Navy aircraft lost on 5 December 1945 with 14 men. The records show an instructor who believed he was over the Florida Keys when he was somewhere quite different. Dark, bad weather and low fuel did the rest. It was a human tragedy, and it needs no magic.\n\nIn 1975 Larry Kusche went back to the original reports. He found storms left out, wrong places, and some events he could not confirm at all. A few losses will never be fully explained, because the sea keeps few records. “Unexplained” is not the same as “unexplainable”.",
        keyTakeaways: ["There is no evidence of an unusual rate of losses.", "Flight 19 was lost through navigation error, darkness and bad weather.", "Many popular accounts left out key facts."],
        didYouKnow: "The US Board on Geographic Names does not recognize the Bermuda Triangle as an official name.",
        quiz: { question: "What did Larry Kusche do that many earlier writers had not?", choices: ["He checked the original reports", "He sailed a submarine through the area", "He drew the first official map of it"], correctIndex: 0, explanation: "Going back to first-hand records showed errors that later books had copied." },
        previewQuestion: "Why do some mysteries last long after they are solved?",
      },
      deep_dive: {
        title: "Base rates, selection and the Bermuda Triangle",
        dek: "The legend fails three separate tests: the rate, the mechanism, and the quality of its sources.",
        body: "A claim that a region is dangerous is a claim about a rate. The number on top is losses. The number below is traffic. Triangle books gave only the first, and picked cases after the fact. With no fixed border, the area in print ranges from 1.3 to 3.9 million square kilometers, and a loss can be moved inside by redrawing the line. Statisticians call this selection bias. When outside bodies looked at the whole picture, the effect disappeared. Lloyd's of London found no excess of sinkings. NOAA reports no greater frequency than in other large, well-traveled seas.\n\nThe second test is mechanism. Some proposed causes are at least physical. In the laboratory, gas bubbles can lower the density of water enough to sink a model hull, so methane from the sea floor was suggested. It is a possible process without evidence that it caused any of these losses. NOAA places it among ideas more grounded in science, “if not in evidence”. The compass story is similar. A compass can point to true north in some places, but navigators correct for such differences all the time.\n\nThe third test is the sources. Kusche's 1975 study compared books with weather records, inquiries and newspapers. A tanker, the V. A. Fogg, was described as found with no crew except the captain at his desk. The US Coast Guard had photographed the wreck and recovered several of the dead, and it lay off Texas. In Flight 19's case, the Navy's own investigation recorded confused navigation and a forced landing at sea after dark. A rescue aircraft was also lost, and the Navy blamed a faulty fuel system. Twenty-seven men died in all.\n\nOne result deserves care. A lack of evidence for an unusual rate does not explain every single loss. Some cases stay open because no wreck has been found. A few open cases are what we expect in deep water, with or without a legend.",
        keyTakeaways: ["A loss count without traffic data cannot show danger.", "A possible mechanism is not evidence that it happened.", "Checking primary records removed much of the mystery."],
        didYouKnow: "Quotations linked to Flight 19, such as “the ocean doesn't look as it should”, entered the story in a 1962 magazine article, long after the event.",
        quiz: { question: "Why does the lack of a fixed border matter for the claim?", choices: ["Ships are not allowed to sail without borders", "The area can be redrawn to fit more losses", "It makes the storms there much weaker"], correctIndex: 1, explanation: "If the area can change to fit the cases, a cluster can always be found." },
        previewQuestion: "What would the evidence look like if the legend were true?",
        openQuestions: ["How complete are older records of shipping traffic, which any rate depends on?", "Which wrecks still unidentified in the region match ships listed as missing?", "Why do corrections spread more slowly than the myths they correct?"],
      },
    },
    vi: {
      kids: {
        title: "Tàu có thật sự biến mất vì phép thuật?",
        dek: "Có một câu chuyện rờn rợn về một vùng biển. Cùng kiểm tra nào!",
        body: "Có người kể rằng một vùng biển ở Đại Tây Dương làm tàu và máy bay biến mất. Họ gọi nơi đó là Tam giác Bermuda.\n\nCác nhà khoa học đã kiểm tra. Tàu ở đó không gặp nạn nhiều hơn những vùng biển đông tàu khác. Khi có tàu gặp nạn, thường có lý do rất bình thường: bão lớn, dòng nước mạnh, chỗ nước nông, hoặc ai đó nhầm lẫn.\n\nVậy đó chỉ là lời đồn, không phải phép thuật. Lần sau nghe chuyện rờn rợn, bạn hãy hỏi: “Sao ta biết điều đó?”",
        keyTakeaways: ["Tam giác Bermuda không nguy hiểm hơn những vùng biển đông tàu khác.", "Bão và nhầm lẫn có thể giải thích vì sao tàu gặp nạn.", "“Sao ta biết điều đó?” là một câu hỏi rất hay."],
        didYouKnow: "Không có Tam giác Bermuda trên bản đồ chính thức. Mỗi người kể lại vẽ nó một chỗ.",
        quiz: { question: "Đâu là lý do có thật khiến tàu gặp nạn ở đó?", choices: ["Quái vật biển", "Bão lớn", "Cánh cửa thần kỳ"], correctIndex: 1, explanation: "Có nhiều cơn bão đi qua vùng biển ấy." },
        previewQuestion: "Đoán xem: ở đó có nhiều tàu gặp nạn hơn nơi khác không?",
        tryAtHome: { title: "Vụ án chiếc tất mất tích", materials: ["Giấy", "Bút chì", "Giỏ quần áo nhà mình"], steps: ["Viết ra một bí ẩn nhỏ, ví dụ mất một chiếc tất.", "Nghĩ ra ba lý do có thể xảy ra. Một lý do buồn cười cũng được.", "Tìm manh mối cho từng lý do.", "Gạch bỏ lý do không khớp với manh mối. Còn lại gì nào?"] },
      },
      explorer: {
        title: "Kiểm tra Tam giác Bermuda",
        dek: "Một điều bí ẩn cũng là một lời khẳng định, và lời khẳng định thì kiểm tra được.",
        body: "Năm 1964, một người viết báo đặt tên “Tam giác Bermuda” cho vùng biển nằm giữa Florida, Bermuda và Puerto Rico. Sau đó sách và phim thi nhau kể về những sức mạnh kỳ lạ.\n\nLàm sao kiểm tra chuyện này? Trước hết, hãy so sánh. Biển đông tàu thì có nhiều tai nạn hơn, giống như đường đông xe vậy. Điều cần xem là số vụ so với số chuyến đi. Cơ quan đại dương Hoa Kỳ (NOAA) nói tàu ở đây không mất tích thường xuyên hơn những vùng biển rộng và đông tàu khác.\n\nTiếp theo, hãy tìm nguyên nhân bình thường. Phần lớn các cơn bão Đại Tây Dương đi qua đây. Dòng Gulf Stream có thể làm thời tiết đổi rất nhanh. Quanh các đảo có nhiều chỗ nước nông.\n\nCuối cùng, hãy kiểm tra chính câu chuyện. Người ta đồn tàu Cotopaxi biến mất năm 1925. Thật ra tàu đã gọi cầu cứu trong bão. Thợ lặn biết xác tàu từ nhiều năm trước, và đến năm 2020 thì xác định được đó là tàu nào.",
        keyTakeaways: ["Hãy so số vụ tai nạn với số chuyến đi.", "Tìm nguyên nhân bình thường trước.", "Kiểm tra xem chính câu chuyện có đúng không."],
        didYouKnow: "Tàu V. A. Fogg hay được nhắc trong các câu chuyện này thật ra chìm ngoài khơi Texas, rất xa Tam giác Bermuda.",
        quiz: { question: "Biển A mất 6 tàu trong 60.000 chuyến. Biển B mất 3 tàu trong 300 chuyến. Biển nào nguy hiểm hơn?", choices: ["Biển A", "Như nhau", "Biển B"], correctIndex: 2, explanation: "Biển B cứ 100 chuyến mất 1 tàu. Biển A phải 10.000 chuyến mới mất 1 tàu." },
        previewQuestion: "Làm sao biết một nơi có thật sự xui xẻo hay không?",
        tryAtHome: { title: "Có xui thật không?", materials: ["Hai con xúc xắc khác màu", "Giấy", "Bút chì"], steps: ["Gọi một con xúc xắc là “bị nguyền rủa”. Ra mặt sáu là xui.", "Tung con bị nguyền rủa 40 lần, con kia 10 lần. Đếm số lần ra sáu.", "Con bị nguyền rủa chắc sẽ ra sáu nhiều hơn. Nó có xui thật không?", "Với mỗi con, lấy số lần ra sáu chia cho số lần tung rồi so lại."] },
      },
      adult: {
        title: "Một huyền thoại ra đời và sụp đổ như thế nào",
        dek: "Tam giác Bermuda là bài học về tỉ lệ nền và về việc tìm lại hồ sơ gốc.",
        body: "Tin về những vụ mất tích lạ gần Bermuda xuất hiện trên báo năm 1950. Năm 1964, Vincent Gaddis đặt tên “Tam giác Bermuda chết chóc” trên tạp chí Argosy, rồi nhiều cuốn sách bán chạy ra đời. Các tác giả không thống nhất được ranh giới, nên vụ nào được tính vào là tùy bạn đọc sách của ai.\n\nLời khẳng định chính là tai nạn ở đây nhiều bất thường. Điều đó đã được kiểm tra. Khi một đoàn làm phim truyền hình Anh hỏi Lloyd's of London, thị trường bảo hiểm này cho biết số tàu chìm ở đây không hề nhiều bất thường. NOAA cũng nói vậy: không có bằng chứng cho thấy các vụ mất tích xảy ra thường xuyên hơn ở những vùng biển rộng, đông tàu khác.\n\nTai nạn ở đây có những nguyên nhân đã biết, như bão lớn, thời tiết đổi đột ngột trên dòng Gulf Stream và các bãi cạn. Vụ nổi tiếng nhất là Chuyến bay 19: năm máy bay Hải quân Hoa Kỳ chở 14 người mất tích ngày 5 tháng 12 năm 1945. Hồ sơ cho thấy sĩ quan huấn luyện tin rằng mình đang bay trên quần đảo Florida Keys, trong khi thực tế ở một nơi khác hẳn. Trời tối, thời tiết xấu và nhiên liệu cạn đã dẫn đến kết cục. Đó là một bi kịch của con người, không cần đến phép thuật nào.\n\nNăm 1975, Larry Kusche tìm lại các báo cáo gốc. Ông thấy có vụ bị bỏ sót chi tiết bão, có vụ ghi sai địa điểm, có vụ không thể xác nhận là từng xảy ra. Vài vụ có lẽ sẽ không bao giờ được giải thích trọn vẹn, vì biển giữ lại rất ít dấu vết. Nhưng “chưa giải thích được” không có nghĩa là “không thể giải thích”.",
        keyTakeaways: ["Không có bằng chứng nào cho thấy tỉ lệ tai nạn ở đây cao bất thường.", "Chuyến bay 19 mất tích vì nhầm hướng, trời tối và thời tiết xấu.", "Nhiều cuốn sách ăn khách đã bỏ qua những chi tiết quan trọng."],
        didYouKnow: "Ủy ban Địa danh Hoa Kỳ không công nhận Tam giác Bermuda là tên gọi chính thức.",
        quiz: { question: "Larry Kusche đã làm điều gì mà nhiều tác giả trước đó không làm?", choices: ["Kiểm tra các báo cáo gốc", "Lái tàu ngầm qua khu vực này", "Vẽ bản đồ chính thức đầu tiên của nó"], correctIndex: 0, explanation: "Đọc lại hồ sơ gốc giúp lộ ra những lỗi mà các cuốn sách sau cứ chép lại." },
        previewQuestion: "Vì sao có những bí ẩn đã được giải mà người ta vẫn kể mãi?",
      },
      deep_dive: {
        title: "Tỉ lệ nền, sự chọn lọc và Tam giác Bermuda",
        dek: "Huyền thoại này trượt cả ba phép thử: tỉ lệ, cơ chế và chất lượng nguồn tin.",
        body: "Nói một vùng nguy hiểm tức là nói về một tỉ lệ. Tử số là số vụ tai nạn, mẫu số là lượng tàu bè qua lại. Sách về Tam giác Bermuda chỉ đưa ra tử số, lại còn chọn các vụ sau khi chúng đã xảy ra. Vì không có ranh giới cố định, diện tích trong các cuốn sách dao động từ 1,3 đến 3,9 triệu km², và chỉ cần vẽ lại đường biên là một vụ tai nạn lọt vào trong. Giới thống kê gọi đó là thiên lệch chọn mẫu. Khi các tổ chức bên ngoài xem xét toàn cảnh, hiện tượng bất thường ấy biến mất. Lloyd's of London không thấy số tàu chìm vượt trội. NOAA cho biết tần suất ở đây không cao hơn những vùng biển rộng, đông tàu khác.\n\nPhép thử thứ hai là cơ chế. Một số nguyên nhân được đề xuất ít ra cũng có cơ sở vật lý. Trong phòng thí nghiệm, bọt khí có thể làm nước nhẹ đi đến mức mô hình tàu bị chìm, nên có người nghĩ tới khí methane từ đáy biển. Đó là một quá trình khả dĩ, nhưng không có bằng chứng nào cho thấy nó gây ra vụ nào ở đây. NOAA xếp nó vào nhóm ý tưởng có dáng dấp khoa học hơn, nhưng vẫn thiếu bằng chứng. Chuyện la bàn cũng tương tự. Ở một số nơi, kim la bàn có thể chỉ đúng hướng bắc thật, nhưng người đi biển vẫn thường xuyên hiệu chỉnh những sai khác như vậy.\n\nPhép thử thứ ba là nguồn tin. Nghiên cứu năm 1975 của Kusche đối chiếu sách với hồ sơ thời tiết, kết quả điều tra và báo chí. Có sách kể tàu chở dầu V. A. Fogg được tìm thấy không còn ai, trừ thuyền trưởng ngồi bên bàn. Thực ra Tuần duyên Hoa Kỳ đã chụp ảnh xác tàu và tìm được thi thể của nhiều người, và con tàu nằm ngoài khơi Texas. Với Chuyến bay 19, cuộc điều tra của chính Hải quân ghi nhận việc nhầm hướng và phải hạ cánh xuống biển khi trời đã tối. Một máy bay cứu hộ cũng gặp nạn, và Hải quân kết luận do hệ thống nhiên liệu bị lỗi. Tổng cộng 27 người đã mất.\n\nCó một điểm cần nói cho cẩn thận. Không có bằng chứng về tỉ lệ bất thường không có nghĩa là mọi vụ đều đã được giải thích. Một số vụ còn bỏ ngỏ vì chưa tìm thấy xác tàu. Ở vùng nước sâu, có vài vụ như vậy là điều dễ hiểu, dù có huyền thoại hay không.",
        keyTakeaways: ["Chỉ có số vụ mà không có lượng tàu qua lại thì không chứng minh được nguy hiểm.", "Một cơ chế khả dĩ chưa phải là bằng chứng rằng nó đã xảy ra.", "Kiểm tra hồ sơ gốc xóa đi phần lớn vẻ bí ẩn."],
        didYouKnow: "Những câu gắn với Chuyến bay 19, như “biển trông không giống bình thường”, chỉ xuất hiện trong một bài tạp chí năm 1962, rất lâu sau sự việc.",
        quiz: { question: "Vì sao việc không có ranh giới cố định lại quan trọng?", choices: ["Tàu không thể chạy nếu thiếu ranh giới", "Có thể vẽ lại vùng để gom thêm các vụ đã xảy ra", "Nó làm bão yếu đi"], correctIndex: 1, explanation: "Nếu vùng được vẽ theo các vụ có sẵn thì lúc nào cũng tìm ra một “cụm” tai nạn." },
        previewQuestion: "Nếu huyền thoại là thật thì bằng chứng phải trông như thế nào?",
        openQuestions: ["Hồ sơ về lượng tàu bè thời trước đầy đủ đến đâu, khi mọi tỉ lệ đều dựa vào đó?", "Những xác tàu chưa rõ tên trong vùng khớp với con tàu nào từng báo mất tích?", "Vì sao lời đính chính lan chậm hơn lời đồn mà nó đính chính?"],
      },
    },
  },
});
