import { defineWonder, t } from "../wonder.ts";

export const whatIsASolarEclipse = defineWonder({
  slug: "what-is-a-solar-eclipse",
  color: "night",
  icon: "🌘",
  title: t("Hide the Sun", "Che khuất Mặt Trời"),
  hook: t("Slide the little Moon and turn day into darkness!", "Đẩy Mặt Trăng bé nhỏ để ban ngày hóa tối!"),
  guess: {
    question: t("The Sun is about 400 times wider than the Moon. How can the Moon hide it?", "Mặt Trời rộng gấp khoảng 400 lần Mặt Trăng. Sao Mặt Trăng che được nó?"),
    choices: [t("The Moon is much closer to us", "Mặt Trăng ở gần ta hơn nhiều"), t("The Moon swells up like a balloon", "Mặt Trăng phồng to như quả bóng"), t("The Sun shrinks for a while", "Mặt Trời co lại một lúc")],
    correct: 0,
    why: t("The Sun is 400 times wider, but also about 400 times farther away. In the sky they look the same size!", "Mặt Trời rộng gấp 400 lần, nhưng cũng ở xa hơn khoảng 400 lần. Nhìn từ đây, trông hai bên to bằng nhau!"),
  },
  lab: {
    engine: "orbit",
    config: {
      view: "eclipse",
      startDeg: 60,
      arcs: [
        { from: 358, to: 2, name: t("Total solar eclipse: the Moon covers the whole Sun", "Nhật thực toàn phần: Mặt Trăng che kín Mặt Trời") },
        { from: 343, to: 17, name: t("Partial solar eclipse: the Moon takes a bite", "Nhật thực một phần: Mặt Trời như bị cắn một miếng") },
        { from: 18, to: 165, name: t("No eclipse: the shadows miss", "Không có nhật thực hay nguyệt thực: bóng trượt ra ngoài") },
        { from: 166, to: 194, name: t("Lunar eclipse: the Moon is in Earth's shadow", "Nguyệt thực: Mặt Trăng đi vào bóng Trái Đất") },
        { from: 195, to: 342, name: t("No eclipse: the shadows miss", "Không có nhật thực hay nguyệt thực: bóng trượt ra ngoài") },
      ],
    },
    missions: [
      { text: t("Take a bite out of the Sun", "Cắn một miếng Mặt Trời"), goal: { kind: "arc", arcs: [1] } },
      { text: t("Cover the whole Sun", "Che kín cả Mặt Trời"), goal: { kind: "arc", arcs: [0] } },
      { text: t("Now let Earth's shadow fall on the Moon", "Giờ hãy cho bóng Trái Đất phủ lên Mặt Trăng"), goal: { kind: "arc", arcs: [3] } },
    ],
    kids: [
      { text: t("Take a bite out of the Sun", "Cắn một miếng Mặt Trời"), goal: { kind: "arc", arcs: [1] } },
      { text: t("Hide the Moon in Earth's shadow", "Giấu Mặt Trăng vào bóng Trái Đất"), goal: { kind: "arc", arcs: [3] } },
      { text: t("Cover the whole Sun", "Che kín cả Mặt Trời"), goal: { kind: "arc", arcs: [0] } },
    ],
    shots: [
      null,
      { deg: 0 },
      null,
      { deg: 0 },
    ],
  },
  story: [
    { icon: "🕶️", title: t("Protect your eyes!", "Bảo vệ đôi mắt!"), body: t("Never look at the Sun without proper eclipse glasses, even when it is partly covered. It can hurt your eyes forever. Sunglasses are not safe. Always watch with a grown-up.", "Tuyệt đối không nhìn Mặt Trời nếu không có kính xem nhật thực đạt chuẩn, kể cả khi nó bị che một phần. Mắt có thể hỏng vĩnh viễn. Kính râm không an toàn. Luôn xem cùng người lớn.") },
    { icon: "🌑", title: t("A shadow with a path", "Chiếc bóng biết chạy"), body: t("The Moon's dark shadow makes a small spot on Earth, and the spot races along. Only people in its path see the Sun fully covered, for a few minutes at most.", "Bóng tối của Mặt Trăng in một đốm nhỏ lên Trái Đất và chạy rất nhanh. Chỉ ai ở trên đường nó đi mới thấy Mặt Trời bị che kín, lâu lắm là vài phút.") },
    { icon: "🌘", title: t("Why not every month?", "Sao không phải tháng nào cũng có?"), body: t("Our lab is flat, but the Moon's real path is tilted by about 5 degrees. Most months the new Moon passes above or below the Sun, and its shadow misses Earth.", "Trong trò chơi, mọi thứ nằm trên một mặt phẳng. Thật ra đường đi của Mặt Trăng nghiêng khoảng 5 độ. Đa số các tháng, nó đi chệch lên trên hoặc xuống dưới Mặt Trời.") },
    { icon: "🇻🇳", title: t("The day Phan Thiết went dark", "Ngày Phan Thiết tối giữa trưa"), body: t("On October 24, 1995, the Moon's shadow crossed southern Vietnam. In Phan Thiết the Sun was fully covered for almost two minutes, a little after 11 in the morning.", "Ngày 24/10/1995, bóng Mặt Trăng quét qua miền Nam Việt Nam. Ở Phan Thiết, Mặt Trời bị che kín gần hai phút, lúc hơn 11 giờ trưa.") },
  ],
  prove: [
    {
      question: t("A solar eclipse is starting. What do you do?", "Nhật thực sắp bắt đầu. Bạn làm gì?"),
      choices: [t("Look quickly, just once", "Nhìn thật nhanh một cái"), t("Wear dark sunglasses", "Đeo chiếc kính râm đen nhất trong nhà"), t("Use proper eclipse glasses", "Dùng kính xem nhật thực đạt chuẩn")],
      correct: 2,
      why: t("Eclipse glasses are thousands of times darker than sunglasses. A quick peek can still hurt you.", "Kính xem nhật thực tối hơn kính râm hàng nghìn lần. Chỉ liếc một cái cũng có thể hại mắt."),
    },
    {
      question: t("Which order makes a solar eclipse?", "Xếp thế nào thì có nhật thực?"),
      choices: [t("Sun, Earth, Moon", "Mặt Trời, Trái Đất, Mặt Trăng"), t("Sun, Moon, Earth", "Mặt Trời, Mặt Trăng, Trái Đất"), t("Moon, Sun, Earth", "Mặt Trăng, Mặt Trời, Trái Đất")],
      correct: 1,
      why: t("The Moon must stand between the Sun and us to cast its shadow on Earth.", "Mặt Trăng phải ở giữa Mặt Trời và ta thì bóng của nó mới rơi xuống Trái Đất."),
    },
  ],
  badge: t("Shadow Master", "Bậc thầy bóng tối"),
  together: t("At night, use a lamp as the Sun. Close one eye and hide the lamp behind your thumb. Move your thumb closer and farther. Do this with a lamp, never with the real Sun.", "Buổi tối, lấy đèn bàn làm Mặt Trời. Nhắm một mắt, giơ ngón cái che bóng đèn, rồi đưa ngón tay lại gần, ra xa. Chỉ chơi với đèn, không bao giờ làm với Mặt Trời thật."),
  sources: [
    { title: "NASA: Eclipse Safety", url: "https://science.nasa.gov/eclipses/safety/" },
    { title: "NASA: Eclipse Geometry", url: "https://science.nasa.gov/eclipses/geometry/" },
    { title: "NASA Space Place: Lunar and Solar Eclipses", url: "https://spaceplace.nasa.gov/eclipses/en/" },
    { title: "Wikipedia: Solar eclipse of October 24, 1995", url: "https://en.wikipedia.org/wiki/Solar_eclipse_of_October_24,_1995" },
    { title: "Wikipedia: Solar eclipse", url: "https://en.wikipedia.org/wiki/Solar_eclipse" },
  ],
});
