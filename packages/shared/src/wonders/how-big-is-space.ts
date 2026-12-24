import { defineWonder, t } from "../wonder.ts";

export const howBigIsSpace = defineWonder({
  slug: "how-big-is-space",
  color: "space",
  icon: "🔭",
  title: t("Zoom Out to Everything", "Thu nhỏ cả vũ trụ"),
  hook: t("Start with you. Zoom out until whole galaxies look tiny!", "Bắt đầu từ chính bạn. Lùi xa mãi đến khi cả thiên hà bé tí!"),
  guess: {
    question: t("Sunlight takes about 8 minutes to reach us. How long does light take from the next nearest star?", "Ánh sáng Mặt Trời mất khoảng 8 phút để tới Trái Đất. Từ ngôi sao gần nhất tiếp theo thì mất bao lâu?"),
    choices: [t("About 16 minutes", "Khoảng 16 phút"), t("About 4 days", "Khoảng 4 ngày"), t("More than 4 years", "Hơn 4 năm")],
    correct: 2,
    why: t("The gap between stars is enormous. Even light, the fastest thing there is, needs over 4 years.", "Khoảng trống giữa các ngôi sao vô cùng lớn. Ngay cả ánh sáng, thứ nhanh nhất, cũng cần hơn 4 năm."),
  },
  lab: {
    engine: "scale",
    config: {
      measure: "metres",
      startPower: 0,
      objects: [
        { icon: "🧒", name: t("You", "Bạn"), power: 0.1, note: t("A bit more than 1 meter tall. Our trip starts here.", "Cao hơn 1 mét một chút. Chuyến đi bắt đầu từ đây.") },
        { icon: "🌍", name: t("Earth", "Trái Đất"), power: 7.1, note: t("About 12,756 km across. You and all your friends fit here with lots of room.", "Rộng khoảng 12.756 km. Bạn và tất cả bạn bè đều sống ở đây.") },
        { icon: "🌙", name: t("Trip to the Moon", "Đường tới Mặt Trăng"), power: 8.6, note: t("About 384,400 km. Thirty Earths could sit side by side in the gap.", "Khoảng 384.400 km. Xếp được 30 Trái Đất cạnh nhau trong khoảng trống ấy.") },
        { icon: "☀️", name: t("Trip to the Sun", "Đường tới Mặt Trời"), power: 11.2, note: t("About 150 million km. Light makes the trip in about 8 minutes.", "Khoảng 150 triệu km. Ánh sáng đi hết khoảng 8 phút.") },
        { icon: "⭐", name: t("Trip to the next star", "Đường tới ngôi sao kế tiếp"), power: 16.6, note: t("Its name is Proxima Centauri. Light needs more than 4 years to get here.", "Tên nó là Cận Tinh. Ánh sáng từ đó phải đi hơn 4 năm mới tới ta.") },
        { icon: "🌌", name: t("Milky Way", "Ngân Hà"), power: 21, note: t("Our galaxy, a giant family of stars. Light needs about 100,000 years to cross it.", "Thiên hà của chúng ta, một đại gia đình sao. Ánh sáng băng qua mất khoảng 100.000 năm.") },
        { icon: "🌀", name: t("Trip to Andromeda", "Đường tới thiên hà Tiên Nữ"), power: 22.4, note: t("The nearest large galaxy. The light we see tonight left it 2.5 million years ago.", "Thiên hà lớn gần ta nhất. Ánh sáng ta thấy đêm nay đã rời nó từ 2,5 triệu năm trước.") },
        { icon: "✨", name: t("All we could ever see", "Tất cả những gì có thể thấy"), power: 26.9, note: t("About 93 billion light-years across. There may be much more beyond it.", "Rộng khoảng 93 tỉ năm ánh sáng. Ngoài kia có thể còn nhiều hơn nữa.") },
      ],
    },
    missions: [
      { text: t("Zoom out to the Moon", "Lùi xa đến Mặt Trăng"), goal: { kind: "find", index: 2 } },
      { text: t("Cross the big empty gap to the next star", "Vượt khoảng trống mênh mông đến ngôi sao kế tiếp"), goal: { kind: "find", index: 4 } },
      { text: t("Find light that left home 2.5 million years ago", "Tìm nơi ánh sáng đã lên đường từ 2,5 triệu năm trước"), goal: { kind: "find", index: 6 } },
    ],
    kids: [
      { text: t("Zoom out until you see all of Earth", "Lùi ra xa đến khi thấy cả Trái Đất"), goal: { kind: "find", index: 1 } },
      { text: t("Keep going, all the way to the Sun", "Đi tiếp, đến tận Mặt Trời"), goal: { kind: "find", index: 3 } },
      { text: t("Cross the big gap to the next star", "Vượt khoảng trống lớn đến ngôi sao kế tiếp"), goal: { kind: "find", index: 4 } },
    ],
    shots: [
      null,
      { power: 14 },
      { power: 16.5 },
      { power: 22.5 },
    ],
  },
  story: [
    { icon: "🔟", title: t("Each step is ten times", "Mỗi bước gấp mười lần"), body: t("One step on the zoom line makes everything ten times bigger. Seven steps take you from a child to a planet. That is how a short line can hold all of space.", "Mỗi bước trên thước làm mọi thứ lớn gấp mười lần. Chỉ bảy bước là đi từ một em bé đến cả hành tinh. Nhờ vậy một cây thước ngắn chứa được cả vũ trụ.") },
    { icon: "🕳️", title: t("Mostly empty", "Gần như trống rỗng"), body: t("Did you feel the long gap after the Sun? There are planets, ice and dust out there, but almost all of it is empty. Stars live very far apart.", "Bạn có thấy quãng trống dài sau Mặt Trời không? Ở đó có hành tinh, băng và bụi, nhưng gần như toàn là khoảng không. Các ngôi sao ở rất xa nhau.") },
    { icon: "📏", title: t("Light is the ruler", "Dùng ánh sáng làm thước"), body: t("Kilometers get too long to write. So we use the light-year: how far light goes in one year. It is about 9.5 trillion km. A light-year is a distance, not a time!", "Dùng kilômét thì số dài quá. Vì thế ta dùng năm ánh sáng: quãng đường ánh sáng đi trong một năm, khoảng 9,5 nghìn tỉ km. Năm ánh sáng đo độ dài, không đo thời gian!") },
    { icon: "📮", title: t("Old light", "Ánh sáng cũ"), body: t("Light from far away is like a letter that took a long time to arrive. It shows how things looked when it was sent. Looking far means looking into the past.", "Ánh sáng từ nơi xa giống như lá thư đi đường rất lâu. Nó cho ta thấy mọi thứ vào lúc thư được gửi. Nhìn càng xa là nhìn càng sâu vào quá khứ.") },
  ],
  prove: [
    {
      question: t("What does a light-year measure?", "Năm ánh sáng dùng để đo gì?"),
      choices: [t("How far away something is", "Khoảng cách xa hay gần"), t("How old a star is", "Tuổi của một ngôi sao"), t("How bright a star is", "Độ sáng của một ngôi sao")],
      correct: 0,
      why: t("It is the distance light travels in one year.", "Đó là quãng đường ánh sáng đi được trong một năm."),
    },
    {
      question: t("Someone near Andromeda has a super telescope and sees Earth today. What could they see?", "Ai đó ở gần thiên hà Tiên Nữ có kính thiên văn siêu mạnh và đang nhìn Trái Đất. Họ thấy gì?"),
      choices: [t("You, waving", "Bạn đang vẫy tay"), t("Earth 2.5 million years ago", "Trái Đất 2,5 triệu năm trước"), t("Earth far in the future", "Trái Đất ở tương lai xa")],
      correct: 1,
      why: t("Light from Earth also needs 2.5 million years to get there. They would see our past.", "Ánh sáng từ Trái Đất cũng mất 2,5 triệu năm mới tới đó. Họ sẽ thấy quá khứ của ta."),
    },
  ],
  badge: t("Universe Zoomer", "Nhà du hành vũ trụ tí hon"),
  together: t("Hold up a ball as Earth. Walk 30 ball-widths away and hold up a smaller ball. That is how far the Moon is!", "Lấy một quả bóng làm Trái Đất. Đi xa 30 lần bề rộng quả bóng rồi giơ một quả nhỏ hơn. Mặt Trăng ở xa chừng ấy đấy!"),
  sources: [
    { title: "NASA Space Place: What Is a Light-Year?", url: "https://spaceplace.nasa.gov/light-year/en/" },
    { title: "NASA: Moon Facts", url: "https://science.nasa.gov/moon/facts/" },
    { title: "NASA: Sun Facts", url: "https://science.nasa.gov/sun/facts/" },
    { title: "NASA: Galaxies", url: "https://science.nasa.gov/universe/galaxies/" },
    { title: "Wikipedia: Observable universe", url: "https://en.wikipedia.org/wiki/Observable_universe" },
    { title: "Wikipedia: Cosmic distance ladder", url: "https://en.wikipedia.org/wiki/Cosmic_distance_ladder" },
    { title: "NASA: Universe Overview", url: "https://science.nasa.gov/universe/overview/" },
    { title: "NASA: Voyager FAQ", url: "https://science.nasa.gov/mission/voyager/frequently-asked-questions/" },
  ],
});
