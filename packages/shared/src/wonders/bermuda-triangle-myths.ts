import { defineWonder, t } from "../wonder.ts";

export const bermudaTriangleMyths = defineWonder({
  slug: "bermuda-triangle-myths",
  color: "berry",
  icon: "🔍",
  title: t("Mystery Detective", "Thám tử phá bí ẩn"),
  hook: t("People say ships vanish here by magic. Let's test that like a scientist.", "Người ta đồn tàu biến mất ở đây vì phép thuật. Hãy kiểm tra như nhà khoa học!"),
  guess: {
    question: t("The Bermuda Triangle is a busy patch of the Atlantic Ocean. Do more ships get lost there than in other busy seas?", "Tam giác Bermuda là một vùng biển đông tàu ở Đại Tây Dương. Ở đó có nhiều tàu gặp nạn hơn những vùng biển đông tàu khác không?"),
    choices: [t("Yes, many more", "Có, nhiều hơn hẳn"), t("Yes, but only at night", "Có, nhưng chỉ vào ban đêm"), t("No, about the same", "Không, cũng như nơi khác")],
    correct: 2,
    why: t("Ocean scientists at NOAA say there is no evidence that ships vanish there more often than in any other large, busy sea.", "Các nhà khoa học biển ở NOAA nói: không có bằng chứng nào cho thấy tàu mất tích ở đây nhiều hơn những vùng biển rộng, đông tàu khác."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Real evidence", "Bằng chứng thật"), t("Not evidence", "Không phải bằng chứng")],
      items: [
        { icon: "🧮", bin: 0, name: t("How many ships sail there safely", "Số tàu đi qua an toàn"), note: t("You need this number! Ten lost out of a million trips is very different from ten out of twenty.", "Rất cần con số này! Mất 10 trong một triệu chuyến khác hẳn mất 10 trong 20 chuyến.") },
        { icon: "😱", bin: 1, name: t("A scary film about the place", "Một bộ phim rùng rợn"), note: t("Films are made to be exciting. They do not have to be true.", "Phim làm ra để hồi hộp. Phim không nhất thiết phải đúng sự thật.") },
        { icon: "🌀", bin: 0, name: t("Weather records for that day", "Sổ ghi thời tiết hôm đó"), note: t("Many storms and hurricanes cross this sea. A storm can explain a lost ship.", "Nhiều cơn bão đi qua vùng biển này. Một cơn bão có thể giải thích vì sao tàu bị nạn.") },
        { icon: "👽", bin: 1, name: t("“Nobody knows, so it was aliens”", "“Chẳng ai biết, vậy là người ngoài hành tinh”"), note: t("Not knowing is not a clue. It only means: keep looking.", "Chưa biết không phải là manh mối. Nó chỉ có nghĩa là phải tìm tiếp.") },
        { icon: "🗣️", bin: 1, name: t("“My friend's cousin heard it”", "“Anh họ của bạn tớ nghe kể thế”"), note: t("Stories change each time they are told. Ask who saw it, and when.", "Mỗi lần kể, câu chuyện lại khác đi. Hãy hỏi: ai thấy, thấy khi nào?") },
        { icon: "⚓", bin: 0, name: t("The wreck, found on the sea floor", "Xác tàu tìm thấy dưới đáy biển"), note: t("A wreck shows where the ship really went. Some were never in the Triangle at all!", "Xác tàu cho biết tàu thật sự đã ở đâu. Có tàu chưa hề ở trong Tam giác!") },
      ],
    },
    missions: [
      { text: t("Sort 4 clues correctly", "Xếp đúng 4 manh mối"), goal: { kind: "right", count: 4 } },
      { text: t("Sort all 6 clues", "Xếp đúng cả 6 manh mối"), goal: { kind: "all" } },
      { text: t("Sort all 6 on your very first check", "Xếp đúng cả 6 ngay lần kiểm tra đầu tiên"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Put 3 clues in the right basket", "Bỏ đúng 3 manh mối vào giỏ"), goal: { kind: "right", count: 3 } },
      { text: t("Now get 5 clues right", "Giờ xếp cho đúng 5 manh mối"), goal: { kind: "right", count: 5 } },
      { text: t("Sort every clue, like a detective", "Làm thám tử: xếp đúng hết manh mối"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, null, 0, null, null, null], checks: 1 },
      { slots: [null, null, null, null, null, 0], checks: 1 },
      { slots: [0, 1, 0, 1, 1, 0], checks: 1 },
    ],
  },
  story: [
    { icon: "✍️", title: t("The name came from a magazine", "Cái tên đến từ một tờ tạp chí"), body: t("A writer used the name “Bermuda Triangle” in a magazine in 1964. Books and films followed. The place is on no official map, and writers draw its edges in different spots.", "Năm 1964, một tác giả dùng tên “Tam giác Bermuda” trên tạp chí. Rồi sách và phim ăn theo. Không có bản đồ chính thức nào ghi nơi này, và mỗi người vẽ ranh giới một kiểu.") },
    { icon: "🌦️", title: t("Things that really happen there", "Những chuyện có thật ở đó"), body: t("Hurricanes pass through. A strong ocean river called the Gulf Stream can change the weather fast. Many islands mean shallow water. And lots of ships and planes go by.", "Bão lớn hay đi qua. Dòng biển mạnh tên là Gulf Stream có thể làm thời tiết đổi rất nhanh. Nhiều đảo nên có nhiều chỗ nước nông. Và tàu, máy bay qua lại rất đông.") },
    { icon: "🚢", title: t("The ship that was not magic", "Con tàu chẳng có phép thuật nào"), body: t("Tellers of the tale said the ship Cotopaxi vanished in 1925. But she had radioed for help in a storm. Divers knew her wreck off Florida for years. In 2020 they worked out her name.", "Người ta đồn tàu Cotopaxi biến mất năm 1925. Nhưng tàu đã gọi cầu cứu trong bão. Thợ lặn đã biết xác tàu này gần Florida từ lâu. Năm 2020, họ xác định được đó chính là Cotopaxi.") },
    { icon: "🧠", title: t("Three questions for any mystery", "Ba câu hỏi cho mọi bí ẩn"), body: t("How do we know? Compared with what? Is there a simpler reason? Ask these three and most spooky stories turn into something you can check.", "Sao ta biết điều đó? So với cái gì? Có lý do nào đơn giản hơn không? Hỏi ba câu này, hầu hết chuyện ly kỳ sẽ thành điều ta kiểm tra được.") },
  ],
  prove: [
    {
      question: t("Road A had 10 crashes. Road B had 5. Is road A more dangerous?", "Đường A có 10 vụ va chạm. Đường B có 5 vụ. Đường A nguy hiểm hơn phải không?"),
      choices: [t("Yes, 10 is more than 5", "Đúng, vì 10 lớn hơn 5"), t("First count the cars on each road", "Phải đếm số xe trên mỗi đường đã"), t("Yes, road A is cursed", "Đúng, đường A bị nguyền rủa")],
      correct: 1,
      why: t("If far more cars use road A, each trip there may even be safer. The Triangle is a busy sea too.", "Nếu đường A đông xe hơn nhiều, mỗi chuyến đi có khi còn an toàn hơn. Tam giác Bermuda cũng là vùng biển đông tàu."),
    },
    {
      question: t("We don't know why one old ship was lost. What is the best thing to say?", "Ta chưa biết vì sao một con tàu cổ gặp nạn. Nói thế nào là đúng nhất?"),
      choices: [t("“We don't know yet”", "“Chúng ta chưa biết”"), t("“So it must be magic”", "“Vậy chắc chắn là phép thuật”"), t("“So it never happened”", "“Vậy là chuyện đó không có thật”")],
      correct: 0,
      why: t("Good detectives can say “not yet”. A gap in what we know does not prove magic.", "Thám tử giỏi dám nói “chưa biết”. Chỗ còn thiếu không chứng minh có phép thuật."),
    },
  ],
  badge: t("Evidence Detective", "Thám tử bằng chứng"),
  together: t("Pick a strange story you have both heard. Ask: How do we know? Compared with what? Is there a simpler reason?", "Cùng chọn một chuyện lạ mà cả hai từng nghe. Hãy hỏi: Sao ta biết? So với cái gì? Có lý do nào đơn giản hơn không?"),
  sources: [
    { title: "NOAA: What is the Bermuda Triangle?", url: "https://oceanservice.noaa.gov/facts/bermudatri.html" },
    { title: "US National Archives: The Official Record and the Loss of Flight 19", url: "https://prologue.blogs.archives.gov/?p=26903" },
    { title: "EBSCO Research Starters: Bermuda Triangle", url: "https://www.ebsco.com/research-starters/social-sciences-and-humanities/bermuda-triangle" },
    { title: "University of North Carolina physics: The Bermuda Triangle", url: "https://users.physics.unc.edu/~gcsloan/science/bermuda.html" },
    { title: "NPR and KPBS: the wreck of the Cotopaxi identified", url: "https://www.kpbs.org/news/2020/02/09/wrecks-identification-95-years-after-ships" },
    { title: "Wikipedia: Bermuda Triangle", url: "https://en.wikipedia.org/wiki/Bermuda_Triangle" },
  ],
});
