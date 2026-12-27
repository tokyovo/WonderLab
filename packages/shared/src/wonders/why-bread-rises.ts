import { defineWonder, t } from "../wonder.ts";

export const whyBreadRises = defineWonder({
  slug: "why-bread-rises",
  color: "ember",
  icon: "🍞",
  title: t("Wake Up the Dough", "Đánh thức cục bột"),
  hook: t("Billions of tiny helpers live in the dough. Keep them cosy!", "Hàng tỉ người thợ tí hon sống trong cục bột. Hãy giữ ấm cho chúng!"),
  guess: {
    question: t("Bread dough puffs up in a warm place. What if you heat it to 70 °C to make it hurry?", "Bột bánh mì nở phồng ở chỗ ấm. Nếu làm nóng bột đến 70 °C cho nhanh thì sao?"),
    choices: [t("It puffs up twice as fast", "Bột nở nhanh gấp đôi bình thường"), t("The helpers in it die", "Những người thợ trong bột chết"), t("It freezes solid", "Bột đông cứng lại")],
    correct: 1,
    why: t("Yeast makes the gas in dough, and yeast is alive. At about 60 °C it dies.", "Men nở tạo ra khí trong bột, mà men là sinh vật sống. Khoảng 60 °C là men chết."),
  },
  lab: {
    engine: "particles",
    config: {
      place: "loaf",
      control: { name: t("Heat inside the dough", "Độ nóng bên trong bột"), unit: "°C", min: 4, max: 97, step: 1, start: 15 },
      stages: [
        { from: 4, name: t("Fridge cold: the yeast is dozing", "Lạnh như tủ lạnh: men ngủ gật"), look: "packed", color: "#F3E3C3" },
        { from: 11, name: t("Cool: the yeast works slowly", "Mát: men làm việc chậm chạp"), look: "packed", color: "#F2DDB4" },
        { from: 24, name: t("Cosy: gas bubbles puff up the dough", "Ấm áp: bọt khí làm bột phồng lên"), look: "spread", color: "#EFCF97" },
        { from: 47, name: t("Too hot: the yeast almost stops", "Nóng quá: men gần như ngừng làm"), look: "loose", color: "#EBC07C" },
        { from: 60, name: t("The yeast is dead, and the dough is setting", "Men đã chết, bột đang đông cứng lại"), look: "loose", color: "#DFA860" },
        { from: 91, name: t("Bread! The bubbles are locked in", "Thành bánh rồi! Các lỗ khí được giữ lại"), look: "packed", color: "#C98A45" },
      ],
    },
    missions: [
      { text: t("Wake the yeast and puff up the dough", "Đánh thức men cho bột phồng lên"), goal: { kind: "stage", index: 2 } },
      { text: t("Bake it all the way through", "Nướng cho bánh chín hẳn bên trong"), goal: { kind: "stage", index: 5 } },
      { text: t("Find the yeast's favorite: just cooler than your body", "Tìm độ ấm men thích nhất: mát hơn cơ thể bạn một chút"), goal: { kind: "between", from: 30, to: 35 } },
    ],
    kids: [
      { text: t("Puff up the dough", "Làm cho cục bột phồng lên"), goal: { kind: "stage", index: 2 } },
      { text: t("Kill the yeast, but stop before it's bread", "Làm men chết, nhưng dừng trước khi thành bánh"), goal: { kind: "stage", index: 4 } },
      { text: t("Bake it into real bread", "Nướng thành ổ bánh mì thật"), goal: { kind: "stage", index: 5 } },
    ],
    shots: [
      null,
      { value: 35 },
      { value: 95 },
      { value: 15 },
    ],
  },
  story: [
    { icon: "🦠", title: t("Tiny living helpers", "Những người thợ tí hon"), body: t("Yeast is a fungus, a cousin of mushrooms. Each yeast is a single cell, far too small to see. It eats sugar and gives off a gas called carbon dioxide.", "Men nở là một loại nấm, họ hàng với nấm ta ăn. Mỗi con men chỉ là một tế bào, nhỏ đến mức mắt không thấy. Nó ăn đường và nhả ra khí carbon dioxide (khí carbonic).") },
    { icon: "🕸️", title: t("A stretchy net", "Tấm lưới co giãn"), body: t("Wet flour makes gluten, a stretchy web. Kneading makes the web strong. It catches the gas like lots of tiny balloons, so the dough grows.", "Bột mì gặp nước tạo thành gluten, một tấm lưới dẻo dai. Nhào bột làm lưới chắc hơn. Lưới giữ khí lại như vô số bong bóng nhỏ, nên bột phồng lên.") },
    { icon: "🔥", title: t("One last big puff", "Cú phồng cuối cùng"), body: t("In the oven, the dough jumps up fast. Hot gas swells and some water turns to steam. Then the yeast dies, the dough sets, and the holes stay for good.", "Trong lò, bột phồng vọt lên. Khí nóng nở ra, một phần nước biến thành hơi. Rồi men chết, bột cứng lại và các lỗ nhỏ còn mãi.") },
    { icon: "🥖", title: t("Bakers play with time", "Thợ làm bánh chơi với thời gian"), body: t("Hotter isn't always better. A bit cooler takes longer, but the bread tastes better. In our lab the changes are instant. Real dough needs an hour or more.", "Nóng hơn chưa chắc đã tốt. Để mát hơn một chút thì lâu hơn, nhưng bánh ngon hơn. Trò chơi đổi ngay lập tức, còn bột thật cần một giờ hoặc hơn.") },
  ],
  prove: [
    {
      question: t("What are the holes in a slice of bread?", "Những lỗ nhỏ trong lát bánh mì là gì?"),
      choices: [t("Homes of tiny insects", "Nhà của côn trùng nhỏ"), t("Places where sugar melted", "Chỗ đường bị tan ra"), t("Marks left by gas bubbles", "Dấu vết của bọt khí")],
      correct: 2,
      why: t("Yeast filled the dough with gas. Baking set the dough around the bubbles.", "Men làm bột đầy khí. Nướng lên, bột cứng lại quanh các bọt khí."),
    },
    {
      question: t("You put dough in the fridge for the night. What does the yeast do?", "Bạn để cục bột trong tủ lạnh qua đêm. Men sẽ thế nào?"),
      choices: [t("It slows right down", "Làm việc chậm hẳn lại"), t("It works faster than ever", "Làm nhanh hơn bao giờ hết"), t("It turns into flour", "Biến thành bột mì")],
      correct: 0,
      why: t("Cold makes yeast sleepy. It gets going again when the dough warms up.", "Lạnh làm men lờ đờ. Khi bột ấm lên, men lại làm việc."),
    },
  ],
  badge: t("Dough Whisperer", "Bạn thân của men nở"),
  together: t("With a grown-up, stir a spoon of baker's yeast and a spoon of sugar into half a glass of lukewarm water. Wait 10 minutes. What grows on top?", "Cùng người lớn khuấy một thìa men nở và một thìa đường vào nửa cốc nước hơi âm ấm. Chờ 10 phút. Có gì mọc lên trên mặt nước?"),
  togetherGrownUp: t("Stir a spoon of baker's yeast and a spoon of sugar into half a glass of lukewarm water. Wait 10 minutes. What grows on top?", "Khuấy một thìa men nở và một thìa đường vào nửa cốc nước hơi âm ấm. Chờ 10 phút. Có gì mọc lên trên mặt nước?"),
  sources: [
    { title: "Washington State University: Why does bread expand in the oven?", url: "https://askdruniverse.wsu.edu/2026/04/30/bread-expand-oven/" },
    { title: "Hamelman, Bread: Requirements of Yeast", url: "https://app.ckbk.com/section/brea32715c02s009ss001/requirements-of-yeast" },
    { title: "Iowa State University Extension: Yeast bread baking", url: "https://blogs.extension.iastate.edu/answerline/tag/yeast-bread" },
    { title: "Utah State University Extension: Enjoy Yeast Breads", url: "https://extension.usu.edu/boxelder/files/fn283.pdf" },
    { title: "Nicolet College: Yeast Doughs", url: "https://nicoletcollege.pressbooks.pub/professionalbaking/chapter/yeast-doughs/" },
    { title: "Campden BRI: What causes bread dough to rise?", url: "https://www.campdenbri.co.uk/blogs/bread-dough-rise-causes.php" },
    { title: "Wikipedia: Bread", url: "https://en.wikipedia.org/wiki/Bread" },
    { title: "Wikipedia: Starch gelatinization", url: "https://en.wikipedia.org/wiki/Starch_gelatinization" },
    { title: "Wikipedia: Bánh mì", url: "https://en.wikipedia.org/wiki/B%C3%A1nh_m%C3%AC" },
  ],
});
