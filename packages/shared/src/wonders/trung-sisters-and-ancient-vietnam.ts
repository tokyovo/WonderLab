import { defineWonder, t } from "../wonder.ts";

export const trungSistersAndAncientVietnam = defineWonder({
  slug: "trung-sisters-and-ancient-vietnam",
  color: "berry",
  icon: "🐘",
  title: t("History Detective", "Thám tử lịch sử"),
  hook: t("Two sisters, one brave story. Which parts come from old records?", "Hai chị em, một câu chuyện oai hùng. Phần nào có trong sử cũ?"),
  guess: {
    question: t("The Trưng Sisters led their people in the year 40. Who wrote the oldest detailed account we still have?", "Hai Bà Trưng khởi nghĩa năm 40. Ai viết bản ghi chép kỹ và xưa nhất còn đến nay?"),
    choices: [t("The sisters themselves", "Chính Hai Bà"), t("A historian in China, much later", "Một nhà sử học Trung Quốc, rất lâu sau"), t("A Vietnamese king, exactly one year later", "Một vị vua nước Việt, đúng một năm sau đó")],
    correct: 1,
    why: t("It is the Book of the Later Han, from the 400s, about 400 years later. No writing by the sisters has survived, so we must read with care.", "Đó là sách Hậu Hán thư, viết vào thế kỷ 5, khoảng 400 năm sau. Không còn chữ nào do Hai Bà để lại, nên ta phải đọc thật cẩn thận."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("In the oldest records", "Có trong sử cũ nhất"), t("From legend and later art", "Từ truyền thuyết và tranh đời sau")],
      items: [
        { icon: "👭", name: t("Two sisters from Mê Linh", "Hai chị em ở Mê Linh"), note: t("A history book from the 400s names them both: Trưng Trắc and Trưng Nhị.", "Một cuốn sử thế kỷ 5 ghi tên cả hai: Trưng Trắc và Trưng Nhị."), bin: 0 },
        { icon: "🐯", name: t("A message on tiger skin", "Lời hịch viết trên da hổ"), note: t("Storytellers love this part. No old history book has it.", "Người kể chuyện rất thích đoạn này. Sử cũ không hề chép."), bin: 1 },
        { icon: "🏯", name: t("65 strongholds joined them", "65 thành trì theo Hai Bà"), note: t("Writers on the other side noted this number.", "Chính người chép sử bên kia đã ghi con số này."), bin: 0 },
        { icon: "🐘", name: t("Riding into battle on elephants", "Cưỡi voi ra trận"), note: t("You see it in many paintings, all made long, long after.", "Có trong rất nhiều bức tranh, đều vẽ sau đó rất, rất lâu."), bin: 1 },
        { icon: "👑", name: t("Trưng Trắc became ruler", "Trưng Trắc lên làm vua"), note: t("The Han history says she made herself queen.", "Sách sử nhà Hán chép rằng bà đã xưng vương."), bin: 0 },
        { icon: "🗿", name: t("Statues that floated down the river", "Tượng đá trôi trên sông"), note: t("People at a temple in Hanoi tell how two statues came ashore.", "Người ở một ngôi đền tại Hà Nội kể rằng có hai pho tượng dạt vào bờ."), bin: 1 },
      ],
    },
    missions: [
      { text: t("Sort 4 cards correctly", "Xếp đúng 4 thẻ"), goal: { kind: "right", count: 4 } },
      { text: t("Sort all 6 cards correctly", "Xếp đúng cả 6 thẻ"), goal: { kind: "all" } },
      { text: t("Be a careful reader: all 6 right on your first check", "Đọc thật kỹ: đúng cả 6 ngay lần kiểm tra đầu tiên"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Put 3 cards in the right basket", "Bỏ 3 thẻ vào đúng giỏ"), goal: { kind: "right", count: 3 } },
      { text: t("Now sort 5 cards correctly", "Giờ xếp đúng 5 thẻ nhé"), goal: { kind: "right", count: 5 } },
      { text: t("Tell every old record from a legend", "Phân biệt hết chuyện sử với truyền thuyết"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [null, null, 0, null, 0, null], checks: 1 },
      null,
      { slots: [0, 1, 0, 1, 0, 1], checks: 1 },
    ],
  },
  story: [
    { icon: "🌾", title: t("Two sisters stand up", "Hai chị em đứng lên"), body: t("Long ago, the Han Empire ruled the Red River Delta. Its governor, Tô Định, is remembered as greedy and harsh. In the year 40, Trưng Trắc and her younger sister Trưng Nhị led the people to drive him out.", "Ngày xưa, nhà Hán cai trị vùng châu thổ sông Hồng. Sử Việt chép Thái thú Tô Định tham lam, tàn bạo. Năm 40, Trưng Trắc cùng em gái Trưng Nhị dẫn dắt người dân nổi dậy, đuổi ông ta đi.") },
    { icon: "👑", title: t("Three years of their own", "Ba năm tự chủ"), body: t("Sixty-five strongholds joined them, and Trưng Trắc became ruler. Then the Han emperor sent General Mã Viện with a big army. In 43 the army won, and the two sisters died.", "Sáu mươi lăm thành trì theo về, Trưng Trắc lên làm vua. Sau đó vua Hán sai tướng Mã Viện đem đạo quân lớn sang. Năm 43, quân Hán thắng và Hai Bà qua đời.") },
    { icon: "📜", title: t("Two different endings", "Hai cách kể khác nhau"), body: t("The Han record says the sisters lost their lives at the hands of its army. Vietnamese tradition says they were never caught, and that they rest in the Hát River. We can't check which one is true.", "Sử nhà Hán chép rằng Hai Bà mất dưới tay quân Hán. Truyền thuyết Việt Nam kể Hai Bà không hề bị bắt, mà yên nghỉ trong dòng sông Hát. Đến nay không ai kiểm chứng được cách kể nào đúng.") },
    { icon: "🌸", title: t("Still remembered", "Vẫn được nhớ mãi"), body: t("Nearly 2,000 years later, people bring flowers and incense to their temples. Streets and schools carry their name. Legends show how much people love them, and records help us know what happened.", "Gần 2.000 năm sau, người dân vẫn dâng hoa, thắp hương ở đền thờ Hai Bà. Nhiều con đường, ngôi trường mang tên Hai Bà. Truyền thuyết cho thấy lòng yêu mến, còn sử sách giúp ta biết chuyện đã xảy ra.") },
  ],
  prove: [
    {
      question: t("You read a story about an ancient hero. What should a history detective ask first?", "Bạn đọc một câu chuyện về vị anh hùng thời xưa. Thám tử lịch sử nên hỏi gì trước?"),
      choices: [t("Is it exciting?", "Chuyện có hấp dẫn không?"), t("Is it long enough for bedtime?", "Chuyện có đủ dài không?"), t("Who wrote it, and when?", "Ai viết, và viết khi nào?")],
      correct: 2,
      why: t("Knowing the writer and the date tells you how close they were to what happened.", "Biết ai viết và viết khi nào thì mới biết họ ở gần hay xa sự việc."),
    },
    {
      question: t("The tiger-skin story is a legend. What is the best thing to do with it?", "Chuyện viết hịch trên da hổ là truyền thuyết. Ta nên làm gì với nó?"),
      choices: [t("Enjoy it, and say that it is a legend", "Cứ thưởng thức, và nói rõ đó là truyền thuyết"), t("Throw it away", "Bỏ nó đi"), t("Write it down as a proven fact", "Chép lại như một sự thật đã chứng minh")],
      correct: 0,
      why: t("Legends are treasures too. They tell us what people admired.", "Truyền thuyết cũng quý. Nó cho ta biết người xưa ngưỡng mộ điều gì."),
    },
  ],
  badge: t("History Detective", "Thám tử lịch sử"),
  together: t("Ask a grandparent for a family story from long ago. Write down who told it and when it happened. Which parts could you check with a photo or a letter?", "Hỏi ông bà một câu chuyện ngày xưa của gia đình. Ghi lại ai kể và chuyện xảy ra khi nào. Phần nào có thể kiểm tra bằng ảnh hay thư cũ?"),
  sources: [
    { title: "National Geographic: The Trung sisters", url: "https://www.nationalgeographic.com/history/history-magazine/article/warriors-for-independence-the-trung-sisters" },
    { title: "EBSCO Research Starters: Trung Sisters", url: "https://ebsco.com/research-starters/womens-studies-and-feminism/trung-sisters" },
    { title: "Vietnamtourism.com: The Trưng Sisters, records and legends", url: "https://www.vietnamtourism.com/en/the-trung-sisters-vietnam-s-first-rebellion-against-china" },
    { title: "Wikipedia: Trưng sisters (with passages from both chronicles)", url: "https://en.wikipedia.org/wiki/Tr%C6%B0ng_sisters" },
    { title: "Wikipedia tiếng Việt: Hai Bà Trưng", url: "https://vi.wikipedia.org/wiki/Hai_B%C3%A0_Tr%C6%B0ng" },
  ],
});
