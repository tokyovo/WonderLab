import { defineWonder, t } from "../wonder.ts";

// Real lives were lost, so the lab is an empty model in a test tank and every
// mission is won by staying afloat. One flooded room is 190 kg of water, picked
// so the normal load at 3 m³ floats with four flooded rooms and not with five,
// as the real ship was designed to do with her first four compartments.
export const whyTheTitanicSank = defineWonder({
  slug: "why-the-titanic-sank",
  color: "night",
  icon: "🚢",
  title: t("Keep the Model Afloat", "Giữ tàu mô hình nổi"),
  hook: t("Test an empty, make-believe model ship. How much water can it take and still float?", "Thử một tàu mô hình tưởng tượng, không có người. Nước vào bao nhiêu thì vẫn nổi?"),
  guess: {
    question: t("The Titanic was split by walls into 16 parts. If the front parts filled with water, how many could fill with the ship still floating?", "Tàu Titanic có các vách chia thành 16 khoang. Nếu các khoang phía trước ngập nước, tàu chịu được mấy khoang mà vẫn nổi?"),
    choices: [t("None at all", "Không khoang nào"), t("The first 4", "4 khoang đầu"), t("Any 12 of them", "12 khoang bất kỳ")],
    correct: 1,
    why: t("She was designed to stay up with the first 4 flooded. The iceberg let water into 6.", "Tàu được thiết kế để vẫn nổi khi 4 khoang đầu ngập. Tảng băng làm nước tràn vào 6 khoang."),
  },
  lab: {
    engine: "float",
    config: {
      liquid: { name: t("Sea water in a test tank", "Nước biển trong bể thử"), kgPerM3: 1025 },
      materials: [
        { name: t("Model, light load", "Mô hình chở nhẹ"), kgPerM3: 500, color: "#F2CC8F" },
        { name: t("Model, normal load", "Mô hình chở vừa"), kgPerM3: 750, color: "#E07A5F" },
        { name: t("Model, heavy load", "Mô hình chở nặng"), kgPerM3: 900, color: "#6D6875" },
      ],
      cargo: { name: t("flooded room", "khoang ngập nước"), icon: "💧", kg: 190 },
      start: { material: 1, cubicMetres: 3, cargo: 0 },
    },
    missions: [
      { text: t("Flood 2 rooms of the normal model and keep it floating", "Cho nước vào 2 khoang của mô hình chở vừa mà vẫn nổi"), goal: { kind: "carry", count: 2, material: 1 } },
      { text: t("Flood 4 rooms, with the model no bigger than 3 m³. Still floating?", "Cho ngập 4 khoang, mô hình không quá 3 m³. Còn nổi không?"), goal: { kind: "carry", count: 4, material: 1, maxCubicMetres: 3 } },
      { text: t("Stay afloat with 8 flooded rooms at 3 m³. What must change?", "Vẫn nổi khi 8 khoang bị ngập, cỡ 3 m³. Phải đổi điều gì?"), goal: { kind: "carry", count: 8, maxCubicMetres: 3 } },
    ],
    kids: [
      { text: t("Flood rooms until the model sinks", "Cho nước vào khoang đến khi mô hình chìm"), goal: { kind: "sink" } },
      { text: t("Flood 2 rooms, but stay afloat", "Cho nước vào 2 khoang mà vẫn nổi"), goal: { kind: "carry", count: 2 } },
      { text: t("Flood 5 rooms and still stay afloat", "Cho nước vào 5 khoang mà vẫn chưa chìm"), goal: { kind: "carry", count: 5 } },
    ],
    shots: [
      null,
      { material: 1, cubicMetres: 3, cargo: 5 },
      null,
      null,
      { material: 1, cubicMetres: 3, cargo: 4 },
    ],
  },
  story: [
    { icon: "🧱", title: t("Walls that hold back water", "Những bức vách chặn nước"), body: t("Walls called bulkheads split a ship into parts. If one part leaks, the wall stops the water there. The rest stays full of air and keeps the ship up.", "Các bức vách chia con tàu thành nhiều khoang. Một khoang bị rò thì vách giữ nước lại ở đó. Các khoang khác vẫn đầy không khí và giữ cho tàu nổi.") },
    { icon: "🌊", title: t("Too many at once", "Quá nhiều khoang cùng lúc"), body: t("On 14 April 1912 the Titanic scraped an iceberg. Six parts began to fill. The front dipped, and water spilled over the tops of the walls into the next part, and the next.", "Ngày 14 tháng 4 năm 1912, tàu Titanic quệt vào một tảng băng trôi. Sáu khoang bắt đầu ngập. Mũi tàu chúi xuống, nước tràn qua đỉnh vách sang khoang kế tiếp, rồi kế tiếp nữa.") },
    { icon: "🕯️", title: t("We remember them", "Chúng ta tưởng nhớ họ"), body: t("About 1,500 people lost their lives. There were lifeboat places for only about half of those on board. A ship named Carpathia came and saved about 700 people.", "Khoảng 1.500 người đã mất. Xuồng cứu sinh chỉ đủ chỗ cho khoảng một nửa số người trên tàu. Con tàu Carpathia đến và cứu được khoảng 700 người.") },
    { icon: "🛟", title: t("Safer seas after", "Biển an toàn hơn"), body: t("Countries met and agreed on new safety rules in 1914. There had to be more lifeboats, and practice in using them. A patrol began to watch for icebergs. It still does.", "Năm 1914, các nước họp lại và thống nhất luật an toàn mới. Tàu phải có thêm xuồng cứu sinh và phải tập dùng chúng. Một đội tuần tra băng trôi ra đời và nay vẫn làm việc.") },
    { icon: "🔬", title: t("Our model is simple", "Mô hình của ta đơn giản"), body: t("We made up the numbers. Each flooded room holds 190 kg of water, so that four are fine and five are too many, as on the real ship. Our model sinks down flat. The real ship tipped at the front, and that made the flooding worse.", "Các con số ở đây do chúng tôi tự đặt. Mỗi khoang ngập chứa 190 kg nước. Ngập bốn khoang thì còn nổi, năm khoang là quá nhiều, giống tàu thật. Mô hình chìm xuống đều. Tàu thật thì chúi mũi, làm nước tràn vào thêm.") },
  ],
  prove: [
    {
      question: t("Two ships are the same size. One rides high in the water, one rides low. Which can take in more water and still float?", "Hai con tàu to bằng nhau. Một tàu nổi cao, một tàu nằm thấp. Tàu nào chịu được nhiều nước tràn vào hơn?"),
      choices: [t("The one riding high", "Tàu nổi cao"), t("The one riding low", "Tàu nằm thấp"), t("Both the same", "Hai tàu như nhau")],
      correct: 0,
      why: t("It has more dry hull above the water, so it can sit much lower before it goes under.", "Nó còn nhiều phần thân khô trên mặt nước, nên còn hạ thấp được nhiều mà chưa chìm."),
    },
    {
      question: t("What would have helped the Titanic's walls do their job better?", "Điều gì sẽ giúp các bức vách của Titanic chặn nước tốt hơn?"),
      choices: [t("Painting them white", "Sơn chúng màu trắng"), t("Making them of glass", "Làm bằng kính"), t("Building them taller", "Xây chúng cao hơn")],
      correct: 2,
      why: t("Water spilled over the tops. Taller walls were later built into her sister ship.", "Nước đã tràn qua đỉnh vách. Sau này, con tàu chị em của Titanic được nâng vách cao hơn."),
    },
  ],
  badge: t("Ship Safety Engineer", "Kỹ sư an toàn tàu"),
  together: t("With a grown-up, float a plastic ice cube tray in a sink. Fill one corner cup, then the next. How does it tip?", "Cùng người lớn thả khay nhựa làm đá vào chậu nước. Rót đầy một ô ở góc, rồi ô kế bên. Khay nghiêng thế nào?"),
  togetherGrownUp: t("Float a plastic ice cube tray in a sink. Fill one corner cup, then the next. How does it tip?", "Thả khay nhựa làm đá vào chậu nước. Rót đầy một ô ở góc, rồi ô kế bên. Khay nghiêng thế nào?"),
  sources: [
    { title: "NOAA: R.M.S. Titanic, History and Significance", url: "https://www.noaa.gov/office-of-general-counsel/gc-international-section/rms-titanic-history-and-significance" },
    { title: "Royal Museums Greenwich: RMS Titanic facts", url: "https://www.rmg.co.uk/stories/topics/rms-titanic-facts" },
    { title: "Penn State: Causes and Effects of the Rapid Sinking of the Titanic", url: "https://writing.engr.psu.edu/uer/bassett.html" },
    { title: "International Maritime Organization: SOLAS", url: "https://www.imo.org/en/KnowledgeCentre/ConferencesMeetings/Pages/SOLAS.aspx" },
    { title: "Titanic Inquiry Project: evidence of Edward Wilding", url: "https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php" },
    { title: "Wikipedia: Sinking of the Titanic", url: "https://en.wikipedia.org/wiki/Sinking_of_the_Titanic" },
    { title: "NIST: Metallurgy of the RMS Titanic", url: "https://www.nist.gov/publications/metallurgy-rms-titanic" },
    { title: "Physics World: The perfect storm", url: "https://physicsworld.com/a/the-perfect-storm/" },
    { title: "Wikipedia: International Ice Patrol", url: "https://en.wikipedia.org/wiki/International_Ice_Patrol" },
  ],
});
