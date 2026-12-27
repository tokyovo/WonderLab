import { defineWonder, t } from "../wonder.ts";

export const haLongBayKarstTowers = defineWonder({
  slug: "ha-long-bay-karst-towers",
  color: "ocean",
  icon: "⛰️",
  title: t("Build Hạ Long Bay", "Tạo ra vịnh Hạ Long"),
  hook: t("You have rain, rock and a rising sea. Can you make a bay full of islands?", "Bạn có mưa, đá và biển đang dâng. Tạo được một vịnh đầy đảo không?"),
  guess: {
    question: t("You travel back 20,000 years to Hạ Long Bay. What do you see?", "Bạn quay về vịnh Hạ Long 20.000 năm trước. Bạn thấy gì?"),
    choices: [t("The same islands in the same sea", "Vẫn những hòn đảo ấy giữa biển"), t("Deep sea with no islands at all", "Biển sâu, chẳng có đảo nào"), t("Dry land with tall, steep hills", "Đất liền với những ngọn núi dựng đứng")],
    correct: 2,
    why: t("In the ice age the sea was about 120 meters lower. The islands were hills, and you could walk between them.", "Vào kỷ băng hà, biển thấp hơn bây giờ khoảng 120 mét. Các đảo khi ấy là núi, và bạn có thể đi bộ giữa chúng."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "islands",
      icon: "🏝️",
      sliders: [
        { name: t("Valleys carved by rain", "Thung lũng do mưa tạo ra"), icon: "🌧️", unit: "m", min: 0, max: 120, step: 10, start: 0 },
        { name: t("Sea rise since the ice age", "Biển dâng từ kỷ băng hà"), icon: "🌊", unit: "m", min: 0, max: 120, step: 10, start: 0 },
      ],
      formula: { kind: "sum", base: 0, factors: [1, 1] },
      output: { name: t("Valley depth plus sea rise", "Thung lũng sâu cộng biển dâng"), unit: "m", digits: 0 },
      bands: [
        { below: 221, name: t("Dry land: you can walk everywhere", "Đất khô: đi bộ được khắp nơi"), mood: "low" },
        { below: null, name: t("The hilltops are islands now!", "Đỉnh núi đã thành đảo!"), mood: "good" },
      ],
    },
    missions: [
      { text: t("Ice age: carve valleys 100 m deep while the sea stays low", "Kỷ băng hà: tạo thung lũng sâu 100 m khi biển còn thấp"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 100 }, { slider: 1, max: 0 }] } },
      { text: t("Turn the hills into islands", "Biến những ngọn núi thành đảo"), goal: { kind: "band", index: 1 } },
      { text: t("Make islands even if the sea stops 10 m lower than today", "Vẫn tạo được đảo dù biển dừng thấp hơn ngày nay 10 m"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 110 }] } },
    ],
    kids: [
      { text: t("Let the rain carve deep, deep valleys", "Cho mưa khoét những thung lũng thật sâu"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 90 }] } },
      { text: t("Raise the sea, but keep the land dry", "Cho biển dâng cao mà đất vẫn khô"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 60 }] } },
      { text: t("Turn the hills into islands", "Biến những ngọn núi thành đảo"), goal: { kind: "band", index: 1 } },
    ],
    shots: [
      null,
      { values: [120, 0] },
      { values: [120, 120] },
      { values: [0, 120] },
    ],
  },
  story: [
    { icon: "🐚", title: t("Rock made of shells", "Đá làm từ vỏ sò"), body: t("Hạ Long's limestone formed under ancient seas from shells and tiny sea creatures. That was hundreds of millions of years ago. Later the Earth pushed it up into land.", "Đá vôi Hạ Long hình thành dưới đáy biển xưa, từ vỏ sò ốc và sinh vật biển tí hon. Chuyện đó cách đây hàng trăm triệu năm. Về sau, Trái Đất đẩy lớp đá ấy lên thành đất liền.") },
    { icon: "🌧️", title: t("Rain is a slow carver", "Mưa là thợ chạm khắc chậm rãi"), body: t("Rain takes in a little carbon dioxide and becomes a very weak acid. Drop by drop it dissolves limestone along the cracks. Cracks grow into valleys, and tall hills are left standing.", "Nước mưa hòa thêm chút khí carbon dioxide nên có tính acid rất nhẹ. Từng giọt một, nó hòa tan đá vôi theo các khe nứt. Khe nứt rộng dần thành thung lũng, còn lại những ngọn núi cao.") },
    { icon: "🧊", title: t("The sea came last", "Biển đến sau cùng"), body: t("When the ice age ended, huge sheets of ice melted and the sea rose. It filled the valleys. Only the hilltops stayed dry.", "Khi kỷ băng hà kết thúc, những lớp băng khổng lồ tan ra và biển dâng lên. Nước tràn vào các thung lũng. Chỉ còn đỉnh núi là không bị ngập.") },
    { icon: "🏝️", title: t("Both jobs were needed", "Thiếu một việc cũng không thành"), body: t("Sea without valleys covers nothing here. Valleys without sea are just hills. In our lab, islands appear when the two add up to more than 220 m. That is a round number: real islands all differ.", "Có biển mà không có thung lũng thì không có vịnh. Có thung lũng mà không có biển thì chỉ là núi. Trong trò chơi, đảo hiện ra khi cộng hai số được hơn 220 m. Đó là số tròn, còn đảo thật cao thấp khác nhau.") },
  ],
  prove: [
    {
      question: t("What carved the valleys between the towers?", "Điều gì đã tạo nên thung lũng giữa các ngọn núi đá?"),
      choices: [t("Slightly acidic rainwater", "Nước mưa có tính acid nhẹ"), t("People with hammers", "Con người dùng búa"), t("Big waves on the beach", "Sóng lớn vỗ vào bãi biển")],
      correct: 0,
      why: t("Rain dissolved the limestone on land, long before the sea arrived.", "Nước mưa hòa tan đá vôi khi nơi đây còn là đất liền, rất lâu trước khi biển tràn tới."),
    },
    {
      question: t("If the sea dropped 120 meters again, what would an island become?", "Nếu biển lại hạ xuống 120 mét, một hòn đảo sẽ thành gì?"),
      choices: [t("A rock floating in the air", "Một tảng đá lơ lửng giữa trời"), t("A hill you could walk to", "Một ngọn núi có thể đi bộ tới"), t("A coral reef", "Một rạn san hô")],
      correct: 1,
      why: t("The islands are the tops of hills. Take the water away and you see the rest.", "Đảo chính là đỉnh núi. Nước rút đi thì ta thấy phần còn lại."),
    },
  ],
  badge: t("Island Maker", "Người tạo đảo"),
  together: t("Shape hills from play dough in a tray. Slowly pour in water with a grown-up. When does a hill become an island?", "Nặn vài ngọn núi bằng đất nặn trong khay. Cùng người lớn từ từ rót nước vào. Lúc nào thì núi thành đảo?"),
  togetherGrownUp: t("Shape hills from play dough in a tray, then slowly pour in water. When does a hill become an island?", "Nặn vài ngọn núi bằng đất nặn trong khay, rồi từ từ rót nước vào. Lúc nào thì núi thành đảo?"),
  sources: [
    { title: "IUCN evaluation of Ha Long Bay for UNESCO", url: "https://whc.unesco.org/archive/advisory_body_evaluation/672bis.pdf" },
    { title: "Hạ Long Bay: geological and geomorphological value", url: "https://halongbay.com.vn/en/p/358-gia-tri-dia-chat-dia-mao-cua-vinh-ha-long" },
    { title: "Wikipedia: Last Glacial Maximum", url: "https://en.wikipedia.org/wiki/Last_Glacial_Maximum" },
    { title: "US National Park Service: Karst Landscapes", url: "https://www.nps.gov/subjects/caves/karst-landscapes.htm" },
  ],
});
