import { defineWonder, t } from "../wonder.ts";

// The 3% and 5% marks are measured. The stages between are simplified.
export const tardigradesInSpace = defineWonder({
  slug: "tardigrades-in-space",
  color: "space",
  icon: "🐻",
  title: t("Pack a Water Bear", "Gấu nước du hành"),
  hook: t("Get the world's toughest tiny animal ready for space.", "Chuẩn bị cho con vật tí hon sống dai nhất thế giới bay vào vũ trụ."),
  guess: {
    question: t("A water bear is going into space. How should it get ready?", "Một chú gấu nước sắp bay vào vũ trụ. Chú nên chuẩn bị thế nào?"),
    choices: [t("Drink as much as it can", "Uống thật nhiều nước"), t("Grow thick fur", "Mọc bộ lông dày"), t("Dry out almost completely", "Khô đi gần như hoàn toàn")],
    correct: 2,
    why: t("Drying out would kill most animals. A water bear just goes on pause.", "Khô như thế thì đa số loài vật sẽ chết. Gấu nước chỉ tạm dừng thôi."),
  },
  lab: {
    engine: "particles",
    config: {
      place: "waterbear",
      control: { name: t("Water left in its body", "Lượng nước còn trong cơ thể"), unit: "%", min: 1, max: 100, step: 1, start: 60 },
      stages: [
        { from: 1, name: t("On pause: a dry little barrel called a tun", "Tạm dừng: cuộn khô như cái thùng nhỏ, gọi là tun"), look: "packed", color: "#B98B5E" },
        { from: 6, name: t("Pulling in its head and legs", "Đang rụt đầu và chân vào"), look: "packed", color: "#C9A36B" },
        { from: 40, name: t("Drying and slowing down", "Khô dần và chậm lại"), look: "loose", color: "#8FBF8A" },
        { from: 80, name: t("Awake and walking about", "Tỉnh táo và đi loanh quanh"), look: "spread", color: "#5CB8D6" },
      ],
    },
    missions: [
      { text: t("Wake it up so it can walk", "Đánh thức để chú đi lại được"), goal: { kind: "stage", index: 3 } },
      { text: t("Dry it until it pulls in its legs", "Làm khô đến khi chú rụt chân vào"), goal: { kind: "stage", index: 1 } },
      { text: t("Get it ready for the trip into space", "Chuẩn bị cho chú sẵn sàng bay vào vũ trụ"), goal: { kind: "stage", index: 0 } },
    ],
    kids: [
      { text: t("Wake it up for a walk", "Đánh thức chú dậy đi dạo"), goal: { kind: "stage", index: 3 } },
      { text: t("Make it pull in its head and legs", "Làm chú rụt đầu và chân vào"), goal: { kind: "stage", index: 1 } },
      { text: t("Dry it up for its trip to space", "Làm chú khô queo để bay vào vũ trụ"), goal: { kind: "stage", index: 0 } },
    ],
    shots: [
      null,
      { value: 3 },
      null,
      { value: 85 },
    ],
  },
  story: [
    { icon: "🌿", title: t("A bear in the moss", "Chú gấu trong đám rêu"), body: t("Water bears are smaller than a grain of rice, with eight stubby legs. They live in thin films of water on moss and soil.", "Gấu nước nhỏ hơn hạt gạo và có tám cái chân ngắn ngủn. Chúng sống trong lớp nước mỏng trên rêu và đất.") },
    { icon: "🛢️", title: t("Press pause", "Bấm nút tạm dừng"), body: t("When the moss dries, the bear pulls in its legs and loses about 95 to 97 parts of every 100 parts of its water. Its body almost stops.", "Khi rêu khô, gấu nước rụt chân lại và mất khoảng 95 đến 97 phần trong mỗi 100 phần nước. Cơ thể chú gần như ngừng hoạt động.") },
    { icon: "🚀", title: t("A real space trip", "Chuyến bay có thật"), body: t("In 2007 about 3,000 dried water bears rode into orbit, and some were opened to empty space. Many survived it. The Sun's strongest rays killed most of the unshielded ones.", "Năm 2007, khoảng 3.000 gấu nước đã khô bay lên quỹ đạo, một số được phơi ra giữa khoảng không. Nhiều con sống sót. Còn tia nắng gay gắt nhất làm chết phần lớn những con không được che.") },
    { icon: "💧", title: t("Just add water", "Chỉ cần thêm nước"), body: t("Give a dry water bear a drop of water and it may plump up and walk away. In our lab the in-between steps are simplified.", "Nhỏ một giọt nước cho gấu nước đang khô, chú có thể phồng lên rồi bước đi. Trong phòng thí nghiệm này, các bước ở giữa đã được làm đơn giản.") },
  ],
  prove: [
    {
      question: t("Which water bear is most likely to survive in empty space?", "Gấu nước nào dễ sống sót nhất trong khoảng không vũ trụ?"),
      choices: [t("A dry one, kept in the shade", "Con đã khô, được che nắng"), t("A wet one, walking about", "Con còn ướt, đang đi lại"), t("A dry one in full sunlight", "Con đã khô, phơi nắng gắt")],
      correct: 0,
      why: t("Being on pause protects it from the emptiness. Shade protects it from the Sun's harsh rays.", "Trạng thái tạm dừng giúp chú chịu được khoảng không. Bóng che giúp chú tránh tia nắng gay gắt."),
    },
    {
      question: t("What is a water bear doing while it is a dry tun?", "Khi là một cái tun khô, gấu nước đang làm gì?"),
      choices: [t("Hunting for a tasty snack", "Đi săn một bữa thật ngon"), t("Almost nothing at all", "Gần như không làm gì"), t("Laying eggs", "Đẻ trứng")],
      correct: 1,
      why: t("Its body has nearly stopped. That is how it can wait for water.", "Cơ thể chú gần như ngừng hẳn. Nhờ vậy chú chờ được đến khi có nước."),
    },
  ],
  badge: t("Water Bear Trainer", "Huấn luyện viên gấu nước"),
  together: t("Put a dried mushroom or a raisin in a cup of water. Draw it now and again in one hour. What did the water change?", "Thả một cái nấm khô hoặc quả nho khô vào cốc nước. Vẽ nó bây giờ và vẽ lại sau một giờ. Nước đã làm thay đổi điều gì?"),
  sources: [
    { title: "ESA: Tiny Animals Survive Exposure to Space", url: "https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/tiny-animals-survive-exposure-to-space" },
    { title: "University of Montpellier: The Mystery of Tardigrades' Extreme Resilience", url: "https://www.umontpellier.fr/en/articles/le-mystere-de-la-resistance-extreme-des-tardigrades-enfin-resolu" },
    { title: "Carolina Knowledge Center: Tardigrades, Little Water Bears", url: "https://knowledge.carolina.com/timeless-tips/tardigrades-little-water-bears/" },
    { title: "Wikipedia: Tardigrade", url: "https://en.wikipedia.org/wiki/Tardigrade" },
  ],
});
