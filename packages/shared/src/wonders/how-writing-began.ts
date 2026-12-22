import { defineWonder, t } from "../wonder.ts";

export const howWritingBegan = defineWonder({
  slug: "how-writing-began",
  color: "earth",
  icon: "✍️",
  title: t("The First Writing", "Chữ viết đầu tiên"),
  hook: t("Follow a lump of clay on its long trip to the letters in your name.", "Theo một cục đất sét đi đến tận những chữ cái trong tên bạn."),
  guess: {
    question: t("In Iraq, people pressed the oldest writing we know into clay. What was it for?", "Ở Iraq, người xưa ấn những chữ viết cổ nhất ta biết lên đất sét. Để làm gì nhỉ?"),
    choices: [t("Telling bedtime stories", "Kể chuyện trước khi ngủ"), t("Keeping count of things like grain", "Ghi số lượng những thứ như thóc lúa"), t("Sending secret messages", "Gửi tin nhắn bí mật")],
    correct: 1,
    why: t("The first writers were counting goods, a bit like a shop's receipt. Stories came hundreds of years later.", "Những người viết đầu tiên ghi chép hàng hóa, hơi giống hóa đơn. Mấy trăm năm sau mới có truyện."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Long, long ago", "Xưa thật là xưa"),
      last: t("Closer to today", "Gần với ngày nay"),
      items: [
        { icon: "🏺", name: t("Clay pieces for counting", "Đếm bằng mẩu đất sét"), note: t("About 10,000 years ago. One egg-shaped piece stood for one jar of oil.", "Khoảng 10.000 năm trước. Một mẩu hình quả trứng nghĩa là một vò dầu.") },
        { icon: "🌾", name: t("Marks for grain and oil", "Dấu ghi thóc và dầu"), note: t("About 5,200 years ago. Pressing a mark was easier than keeping a pile of pieces.", "Khoảng 5.200 năm trước. Ấn một dấu tiện hơn giữ cả đống mẩu đất.") },
        { icon: "👂", name: t("Signs for sounds", "Dấu ghi âm thanh"), note: t("About 5,000 years ago. Clerks needed to write people's names, so signs began to stand for sounds.", "Khoảng 5.000 năm trước. Cần ghi tên người, nên người ta dùng dấu để ghi âm thanh.") },
        { icon: "🐂", name: t("The first alphabet", "Bảng chữ cái đầu tiên"), note: t("About 3,500 years ago. An ox head stood for the sound at the start of its name. It became our A!", "Khoảng 3.500 năm trước. Hình đầu bò ghi âm đầu của từ “bò” thời ấy. Nó thành chữ A ngày nay!") },
        { icon: "🖌️", name: t("Chữ Nôm", "Chữ Nôm"), note: t("In use by about 800 years ago. Vietnamese people built new characters for their own words.", "Đã có từ ít nhất khoảng 800 năm trước. Người Việt tạo chữ mới để ghi tiếng của mình.") },
        { icon: "🔤", name: t("Chữ Quốc ngữ", "Chữ Quốc ngữ"), note: t("About 400 years ago. Vietnamese in Latin letters, with marks for the tones.", "Khoảng 400 năm trước. Tiếng Việt viết bằng chữ cái Latinh, có dấu thanh.") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Put all 6 steps in order", "Xếp đúng cả 6 bước"), goal: { kind: "all" } },
      { text: t("Get all 6 right with only 2 checks", "Xếp đúng cả 6 bước, chỉ kiểm tra tối đa 2 lần"), goal: { kind: "all", maxChecks: 2 } },
    ],
  },
  story: [
    { icon: "🧾", title: t("Writing began with counting", "Chữ viết bắt đầu từ việc đếm"), body: t("Farmers and traders needed to remember who owed what. First they kept small clay pieces. Then they pressed marks into wet clay. For hundreds of years, writing was only used for lists of goods.", "Nhà nông và người buôn cần nhớ ai nợ gì. Ban đầu họ giữ những mẩu đất sét nhỏ. Rồi họ ấn dấu lên đất sét ướt. Suốt mấy trăm năm, chữ viết chỉ dùng để ghi hàng hóa.") },
    { icon: "🧩", title: t("The big trick: sounds", "Mẹo hay nhất: ghi âm thanh"), body: t("You can draw a jar, but how do you draw a name? People used a picture for its sound. In English, a picture of an eye could stand for “I”. Now anything you could say, you could write.", "Vẽ cái vò thì dễ, còn vẽ một cái tên thì sao? Người ta mượn hình để ghi âm. Giống như vẽ quả na để ghi tên bạn Na. Từ đó, nói được gì là viết được nấy.") },
    { icon: "🌏", title: t("More than one birthplace", "Không chỉ một nơi"), body: t("People in Iraq, China and Central America each came up with writing on their own. In China, some of the oldest writing is on ox bones and turtle shells.", "Người ở Iraq, Trung Quốc và Trung Mỹ mỗi nơi tự nghĩ ra chữ viết. Ở Trung Quốc, một số chữ cổ nhất được khắc trên xương bò và mai rùa.") },
    { icon: "🌙", title: t("Writing the Moon in chữ Nôm", "Viết chữ “trăng” bằng chữ Nôm"), body: t("The Nôm character for “trăng” joins two parts. One means Moon. The other sounds like “lăng”, close to how the word was said. Nguyễn Du wrote The Tale of Kiều in chữ Nôm.", "Chữ Nôm “trăng” ghép hai phần. Một phần có nghĩa là mặt trăng. Phần kia đọc là “lăng”, gần với tiếng cần viết. Nguyễn Du viết Truyện Kiều bằng chữ Nôm.") },
    { icon: "📖", title: t("The letters you use", "Những chữ bạn đang dùng"), body: t("In the 1600s, priests from Europe and the Vietnamese people who worked with them wrote Vietnamese in Latin letters. A dictionary came out in 1651. Everyone took it up only in the 1900s.", "Vào thế kỷ 17, các giáo sĩ châu Âu cùng những người Việt cộng tác ghi tiếng Việt bằng chữ Latinh. Năm 1651 có một cuốn từ điển. Đến thế kỷ 20, chữ này mới được dùng rộng rãi.") },
  ],
  prove: [
    {
      question: t("Why was writing down sounds such a big step?", "Vì sao ghi được âm thanh lại là một bước tiến lớn?"),
      choices: [t("It made the clay softer", "Đất sét trở nên mềm hơn"), t("It used up fewer sheep", "Tốn ít cừu hơn"), t("You could write any word, even a name", "Viết được mọi từ, kể cả tên người")],
      correct: 2,
      why: t("A picture can show a thing. Signs for sounds can catch everything we say.", "Hình vẽ chỉ cho thấy đồ vật. Dấu ghi âm giữ lại được mọi điều ta nói."),
    },
    {
      question: t("A new alphabet has only about 20 signs. Another script has 400. Which is quicker to learn?", "Một bảng chữ cái chỉ có khoảng 20 dấu. Loại chữ kia có 400 dấu. Loại nào học nhanh hơn?"),
      choices: [t("The one with 20", "Loại có 20 dấu"), t("The one with 400", "Loại có 400 dấu"), t("Both take the same time", "Hai loại như nhau")],
      correct: 0,
      why: t("Every language uses only a few sounds, so a few letters can do the whole job.", "Tiếng nói nào cũng chỉ có một số ít âm, nên vài chục chữ cái là đủ dùng."),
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
    { title: "Wikipedia: History of writing in Vietnam", url: "https://en.wikipedia.org/wiki/History_of_writing_in_Vietnam" },
  ],
});
