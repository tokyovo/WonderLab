import { defineWonder, t } from "../wonder.ts";

export const howWritingBegan = defineWonder({
  slug: "how-writing-began",
  color: "earth",
  icon: "✍️",
  title: t("The First Writing", "Chữ viết đầu tiên"),
  hook: t("Follow a lump of clay on its long trip to the letters in your name.", "Theo chân một cục đất sét đến tận những chữ cái trong tên bạn."),
  guess: {
    question: t("In Iraq, people pressed the oldest writing we know into clay. What was it for?", "Ở Iraq, người xưa ấn những chữ viết cổ nhất ta biết lên đất sét. Để làm gì nhỉ?"),
    choices: [t("Telling bedtime stories", "Kể chuyện trước khi ngủ"), t("Counting things like grain", "Ghi sổ những thứ như thóc lúa"), t("Sending secret messages to spies", "Gửi mật thư cho các điệp viên")],
    correct: 1,
    why: t("The first writers we know of were counting goods, a bit like a shop's receipt. Stories came hundreds of years later.", "Những người viết đầu tiên ta biết ghi chép hàng hóa, hơi giống hóa đơn. Mấy trăm năm sau mới có truyện."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Long, long ago", "Xưa thật là xưa"),
      last: t("Closer to today", "Gần với ngày nay"),
      items: [
        { icon: "🏺", name: t("Clay pieces for counting", "Đếm bằng mẩu đất sét"), note: t("About 10,000 years ago. Many experts think pieces like these led to writing.", "Khoảng 10.000 năm trước. Nhiều nhà nghiên cứu cho rằng chữ viết bắt nguồn từ đây.") },
        { icon: "🌾", name: t("Marks for grain and oil", "Dấu ghi thóc và dầu"), note: t("About 5,200 years ago. Pressing a mark was easier than keeping a pile of pieces.", "Khoảng 5.200 năm trước. Ấn một dấu tiện hơn giữ cả đống mẩu đất.") },
        { icon: "👂", name: t("Signs for sounds", "Dấu ghi âm thanh"), note: t("About 5,000 years ago. Clerks needed to write people's names, so signs began to stand for sounds.", "Khoảng 5.000 năm trước. Cần ghi tên người, nên người ta dùng dấu để ghi âm thanh.") },
        { icon: "🐂", name: t("The first alphabet", "Bảng chữ cái đầu tiên"), note: t("At least 3,500 years ago. An ox head stood for the sound at the start of its name. It became our A!", "Ít nhất 3.500 năm trước. Hình đầu bò ghi âm đầu của từ “bò” thời ấy. Nó thành chữ A ngày nay!") },
        { icon: "🖌️", name: t("Chữ Nôm", "Chữ Nôm"), note: t("In use by about 800 years ago. Vietnamese people built new characters for their own words.", "Đã có từ ít nhất khoảng 800 năm trước. Người Việt tạo chữ mới để ghi tiếng của mình.") },
        { icon: "🔤", name: t("Chữ Quốc ngữ", "Chữ Quốc ngữ"), note: t("About 400 years ago. Vietnamese in Latin letters, with marks for the tones.", "Khoảng 400 năm trước. Tiếng Việt viết bằng chữ cái Latinh, có dấu thanh.") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Put all 6 steps in order", "Xếp đúng cả 6 bước"), goal: { kind: "all" } },
      { text: t("Get all 6 right with only 2 checks", "Xếp đúng cả 6 bước, chỉ kiểm tra tối đa 2 lần"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Put 2 cards in the right place", "Đặt 2 thẻ vào đúng chỗ"), goal: { kind: "right", count: 2 } },
      { text: t("Find the place for 4 cards", "Tìm đúng chỗ cho 4 thẻ"), goal: { kind: "right", count: 4 } },
      { text: t("Go from clay pieces to today's letters", "Đi từ mẩu đất sét đến chữ ngày nay"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, 2, null, null, null], checks: 1 },
      null,
      { slots: [0, 1, 2, 3, 4, null], checks: 1 },
      { slots: [0, 1, 2, 3, 4, 5], checks: 1 },
    ],
  },
  story: [
    { icon: "🧾", title: t("Writing began with counting", "Chữ viết bắt đầu từ việc đếm"), body: t("Farmers and traders needed to remember who owed what. First they kept small clay pieces. Then they pressed marks into wet clay. Many experts think one led to the other. For hundreds of years, writing was mostly lists.", "Nhà nông và người buôn cần nhớ ai nợ gì. Ban đầu họ giữ những mẩu đất sét nhỏ. Rồi họ ấn dấu lên đất sét ướt. Nhiều nhà nghiên cứu cho rằng chữ viết ra đời từ đó. Suốt mấy trăm năm, chữ viết chủ yếu dùng để ghi sổ.") },
    { icon: "🧩", title: t("The big trick: sounds", "Mẹo hay nhất: ghi âm thanh"), body: t("You can draw a jar, but how do you draw a name? People used a picture for its sound. In English, a picture of an eye could stand for “I”. Now anything you could say, you could write.", "Vẽ cái vò thì dễ, còn vẽ một cái tên thì sao? Người ta mượn hình để ghi âm. Giống như vẽ quả na để ghi tên bạn Na. Từ đó, nói được gì là viết được nấy.") },
    { icon: "🌏", title: t("More than one birthplace", "Không chỉ một nơi"), body: t("People in Iraq, China and Central America each came up with writing on their own. In China, some of the oldest writing is on ox bones and turtle shells.", "Người ở Iraq, Trung Quốc và Trung Mỹ mỗi nơi tự nghĩ ra chữ viết. Ở Trung Quốc, một số chữ cổ nhất được khắc trên xương bò và mai rùa.") },
    { icon: "🌙", title: t("Writing the Moon in chữ Nôm", "Viết chữ “trăng” bằng chữ Nôm"), body: t("One Nôm character for “trăng” joins two parts. One means Moon. The other sounds like “lăng”, close to how the word was said. Nguyễn Du wrote The Tale of Kiều in chữ Nôm.", "Có một chữ Nôm “trăng” ghép hai phần. Một phần có nghĩa là Mặt Trăng. Phần kia đọc là “lăng”, gần với tiếng cần viết. Nguyễn Du viết Truyện Kiều bằng chữ Nôm.") },
    { icon: "📖", title: t("The letters you use", "Những chữ bạn đang dùng"), body: t("In the 1600s, priests from Europe and the Vietnamese people who worked with them wrote Vietnamese in Latin letters. A dictionary came out in 1651. Everyone took it up only in the 1900s.", "Vào thế kỷ 17, các giáo sĩ châu Âu cùng những người Việt cộng tác ghi tiếng Việt bằng chữ Latinh. Năm 1651 có một cuốn từ điển. Đến thế kỷ 20, chữ này mới được dùng rộng rãi.") },
  ],
  prove: [
    {
      question: t("Why was writing down sounds such a big step?", "Vì sao ghi được âm thanh lại là một bước tiến lớn?"),
      choices: [t("It made the clay softer", "Đất sét trở nên mềm hơn"), t("It used up far fewer sheep", "Tốn ít cừu hơn"), t("You could write any word", "Viết được mọi từ")],
      correct: 2,
      why: t("A picture can show a thing. Signs for sounds can catch everything we say, even a name.", "Hình vẽ chỉ cho thấy đồ vật. Dấu ghi âm giữ lại được mọi điều ta nói, kể cả tên người."),
    },
    {
      question: t("A new alphabet has only about 20 signs. Another script has 400. Which is quicker to learn?", "Một bảng chữ cái chỉ có khoảng 20 dấu. Loại chữ kia có 400 dấu. Loại nào học nhanh hơn?"),
      choices: [t("The one with 20", "Loại có 20 dấu"), t("The one with 400", "Loại có 400 dấu"), t("Both take the same time", "Hai loại như nhau")],
      correct: 0,
      why: t("A language uses only a few dozen sounds, so a few letters can do the whole job.", "Mỗi thứ tiếng chỉ dùng vài chục âm, nên vài chục chữ cái là đủ dùng."),
    },
  ],
  badge: t("Young Scribe", "Nhà chép chữ nhí"),
  together: t("Make up a sign for each person at home, then write a shopping list with no letters. Can someone else read it?", "Nghĩ ra một ký hiệu cho mỗi người trong nhà, rồi viết danh sách đi chợ mà không dùng chữ cái. Người khác có đọc được không?"),
  sources: [
    { title: "University of Texas: The Evolution of Writing", url: "https://sites.utexas.edu/dsb/tokens/the-evolution-of-writing/" },
    { title: "Utah State University: The Origins and Invention of Writing", url: "https://artsci.usu.edu/history-cultures-ideas/classics/course-resources/hist-1100/section-16" },
    { title: "Jesuit Educational Quarterly: the forming of the Romanized Vietnamese script", url: "https://web.bc.edu/jsdc/jsl/jeq_2025v1n2_p313.pdf" },
    { title: "Wikipedia: Chữ Nôm", url: "https://en.wikipedia.org/wiki/Ch%E1%BB%AF_N%C3%B4m" },
    { title: "Wikipedia: Vietnamese alphabet", url: "https://en.wikipedia.org/wiki/Vietnamese_alphabet" },
    { title: "Wikipedia: Oracle bone script", url: "https://en.wikipedia.org/wiki/Oracle_bone_script" },
    { title: "Nguyễn Quang Hồng, Thời Đại Mới: sự hình thành chữ Nôm", url: "https://tapchithoidai.diendan.org/ThoiDai5/200505_NguyenQuangHong_1.pdf" },
    { title: "Từ điển Hán Nôm: trăng, with entries from Tự điển Chữ Nôm dẫn giải", url: "https://hvdic.thivien.net/nom/tr%C4%83ng" },
    { title: "Thang Long Journal of Science: The final classical Chinese examination", url: "https://science.thanglong.edu.vn/index.php/volb/article/download/301/195/1175" },
    { title: "Wikipedia: Proto-Sinaitic script", url: "https://en.wikipedia.org/wiki/Proto-Sinaitic_script" },
  ],
});
