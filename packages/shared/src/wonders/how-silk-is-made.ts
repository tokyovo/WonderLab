import { defineWonder, t } from "../wonder.ts";

export const howSilkIsMade = defineWonder({
  slug: "how-silk-is-made",
  color: "berry",
  icon: "🧵",
  title: t("One Long Thread", "Một sợi tơ thật dài"),
  hook: t("Put the steps in order and turn a tiny egg into a silk scarf.", "Xếp đúng thứ tự để quả trứng bé xíu thành chiếc khăn lụa."),
  guess: {
    question: t("A silkworm spins a cocoon as big as a peanut. What is the cocoon made of?", "Con tằm nhả tơ làm cái kén to bằng củ lạc (đậu phộng). Cái kén ấy làm từ gì?"),
    choices: [t("One very long thread", "Một sợi tơ rất dài"), t("Hundreds of short threads", "Hàng trăm sợi tơ ngắn"), t("Chewed-up leaves", "Lá cây nhai nát")],
    correct: 0,
    why: t("It is one thread, often hundreds of meters long. Silk makers must keep it in one piece.", "Đó là một sợi duy nhất, thường dài mấy trăm mét. Người làm lụa phải giữ cho sợi tơ không đứt."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Start", "Bắt đầu"),
      last: t("Silk!", "Thành lụa!"),
      items: [
        { icon: "🥚", name: t("Tiny eggs", "Trứng tằm"), note: t("Each is as small as a dot. Keep them warm.", "Mỗi quả nhỏ như dấu chấm. Phải giữ ấm.") },
        { icon: "🍃", name: t("Eating time", "Tằm ăn lá dâu"), note: t("Munch, munch! Mulberry leaves for almost a month.", "Rào rào! Ăn lá dâu gần một tháng trời.") },
        { icon: "🐛", name: t("Spinning", "Nhả tơ kết kén"), note: t("The full-grown worm wraps itself in a single thread.", "Con tằm lớn hết cỡ, tự quấn mình trong một sợi tơ.") },
        { icon: "♨️", name: t("Hot water bath", "Nhúng nước nóng"), note: t("Heat softens the glue that holds the thread shut.", "Hơi nóng làm mềm lớp keo giữ chặt sợi tơ.") },
        { icon: "🧵", name: t("Reeling", "Ươm tơ"), note: t("With the glue soft, find the loose end and pull. Join about ten threads.", "Keo đã mềm, tìm đầu mối rồi kéo ra. Chập khoảng mười sợi làm một.") },
        { icon: "🧣", name: t("Weaving", "Dệt lụa"), note: t("Strong thread crosses over and under on a loom.", "Sợi tơ chắc đan lên đan xuống trên khung cửi.") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Make the silk: get all 6 steps in order", "Làm ra lụa: xếp đúng cả 6 bước"), goal: { kind: "all" } },
      { text: t("Think like a silk maker: all 6 right on the first check", "Nghĩ như thợ lụa: đúng cả 6 ngay lần kiểm tra đầu tiên"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Put 2 pictures in the right box", "Đặt 2 hình vào đúng ô"), goal: { kind: "right", count: 2 } },
      { text: t("Get 4 silk steps right", "Xếp đúng 4 bước làm lụa"), goal: { kind: "right", count: 4 } },
      { text: t("Turn tiny eggs into silk", "Biến trứng tằm tí xíu thành lụa"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, 2, null, null, null], checks: 1 },
      { slots: [0, 1, 2, 3, null, null], checks: 1 },
      null,
    ],
  },
  story: [
    { icon: "🐛", title: t("A very hungry baby", "Em bé háu ăn"), body: t("A silkworm is not a worm. It is a baby moth, a caterpillar. It eats mulberry leaves and sheds its skin four times. Then it stops eating and starts to spin.", "Con tằm không phải là giun. Nó là sâu non của một loài bướm đêm gọi là ngài. Tằm ăn lá dâu và lột xác bốn lần. Rồi nó ngừng ăn và bắt đầu nhả tơ.") },
    { icon: "🧴", title: t("Thread from its mouth", "Sợi tơ từ miệng"), body: t("Silk starts as a thick liquid. It comes out near the mouth and turns solid as the silkworm pulls on it. For two or three days the silkworm swings its head and wraps itself up. A little glue holds the thread in place.", "Lúc đầu tơ là chất lỏng đặc. Nó chảy ra gần miệng, được tằm kéo dài thì cứng lại thành sợi. Suốt hai, ba ngày, tằm lắc đầu qua lại và quấn kín mình. Một chút keo giữ sợi tơ dính chặt.") },
    { icon: "🤍", title: t("The honest part", "Điều cần nói thật"), body: t("Inside, the silkworm is resting and turning into a moth. In most silk making, the heat ends its life. If the moth came out, it would make a hole and break the long thread.", "Trong kén, tằm hóa thành nhộng rồi sẽ thành ngài. Khi làm lụa theo cách thường thấy, hơi nóng làm nhộng chết. Nếu ngài chui ra, kén sẽ thủng và sợi tơ dài bị đứt.") },
    { icon: "🦋", title: t("Another way", "Một cách khác"), body: t("Some makers wait until the moth has left. This is called peace silk. Its threads are shorter, so the cloth feels different. Whatever kind we have, we can care for it and use it for a long time.", "Có nơi chờ ngài chui ra rồi mới lấy tơ, gọi là lụa hòa bình. Sợi tơ khi ấy ngắn hơn nên vải cũng khác. Dù là loại nào, ta hãy giữ gìn để dùng được thật lâu.") },
  ],
  prove: [
    {
      question: t("Why must the hot water come before the reeling?", "Vì sao phải nhúng nước nóng trước rồi mới ươm tơ?"),
      choices: [t("To dye the thread blue", "Để nhuộm tơ thành màu xanh"), t("To make the cocoon bigger", "Để cái kén to ra"), t("To soften the glue", "Để làm mềm lớp keo")],
      correct: 2,
      why: t("The glue holds the thread to itself. Once it is soft, the thread can unwind.", "Keo làm các vòng tơ dính vào nhau. Keo mềm thì sợi tơ mới gỡ ra được."),
    },
    {
      question: t("A cocoon has a hole where a moth came out. What is different about its silk?", "Một cái kén bị thủng vì ngài đã chui ra. Tơ của nó khác ở chỗ nào?"),
      choices: [t("It is now many shorter pieces", "Nó thành nhiều đoạn ngắn"), t("It has turned into cotton", "Nó biến thành bông mềm mại"), t("It is longer than before", "Nó dài hơn trước")],
      correct: 0,
      why: t("The hole cuts through many loops of the one long thread.", "Lỗ thủng cắt qua nhiều vòng của sợi tơ dài."),
    },
  ],
  badge: t("Silk Master", "Nghệ nhân tơ lụa"),
  together: t("Wrap a peanut or a small stone with one long piece of sewing thread until you can't see it. Then find the end and unwind it without a knot. How long is your thread?", "Lấy một sợi chỉ may thật dài quấn quanh củ lạc hoặc hòn sỏi đến khi kín hẳn. Rồi tìm đầu chỉ, gỡ ra sao cho không bị rối. Sợi chỉ dài bao nhiêu?"),
  sources: [
    { title: "Animal Diversity Web, University of Michigan: Bombyx mori", url: "https://animaldiversity.org/accounts/Bombyx_mori/" },
    { title: "EBSCO Research Starters: Sericulture", url: "https://www.ebsco.com/research-starters/agriculture-and-agribusiness/sericulture-silk-farming" },
    { title: "Tạp chí Công Thương: Vạn tằm tự dệt chăn tơ ở Phùng Xá", url: "https://tapchicongthuong.vn/magazine/den-phung-xa-xem-van-tam-tu-det-chan-to-112600.htm" },
    { title: "Vietnamtourism.com: Làng lụa Việt Nam", url: "https://www.vietnamtourism.com/vi/lang-lua-viet-nam-van-phuc-hoi-an-va-nghe-thu-cong-ang-sau-t" },
    { title: "Wikipedia: Sericulture", url: "https://en.wikipedia.org/wiki/Sericulture" },
    { title: "Wikipedia: Bombyx mori", url: "https://en.wikipedia.org/wiki/Bombyx_mori" },
  ],
});
