import { defineWonder, t } from "../wonder.ts";

export const whyDidLakeNyosExplode = defineWonder({
  slug: "why-did-lake-nyos-explode",
  color: "sky",
  icon: "🫧",
  title: t("The Lake Full of Fizz", "Hồ nước chứa đầy ga"),
  hook: t("How can calm water hide a huge amount of gas?", "Làm sao mặt nước yên ả lại giấu được rất nhiều khí?"),
  guess: {
    question: t("A closed bottle of fizzy water has almost no bubbles. You open it and bubbles race up. Why?", "Chai nước có ga đóng kín hầu như không thấy bọt. Mở nắp ra, bọt chạy lên ào ào. Vì sao?"),
    choices: [t("Air rushes in and makes the bubbles", "Không khí ùa vào tạo thành bọt"), t("The water suddenly gets warm", "Nước bỗng nhiên ấm lên"), t("The squeeze on the water is gone", "Nước không còn bị nén nữa")],
    correct: 2,
    why: t("The gas was in the water all along. Squeezing kept it hidden. Open the cap and the squeeze stops.", "Khí đã ở sẵn trong nước. Sức nén giữ cho khí không thoát ra. Mở nắp là hết bị nén."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "lake",
      icon: "🫧",
      sliders: [
        { name: t("How deep the water is", "Nước ở sâu bao nhiêu"), icon: "⬇️", unit: "m", min: 20, max: 200, step: 20, start: 200 },
        { name: t("Gas in each liter", "Khí trong mỗi lít nước"), icon: "💨", unit: "g", min: 1, max: 20, step: 1, start: 8 },
      ],
      formula: { kind: "product", base: 279, factors: [-0.845, 1] },
      output: { name: t("How full of gas", "Nước đã “no” khí"), unit: "%", digits: 0 },
      bands: [
        { below: 70, name: t("Calm: the gas stays hidden in the water", "Yên ả: khí nằm im trong nước"), mood: "good" },
        { below: 100, name: t("Nearly full: hardly any room for more gas", "Sắp đầy: gần như hết chỗ chứa khí"), mood: "low" },
        { below: null, name: t("Fizz! Bubbles form and rush up", "Sủi bọt! Khí thoát ra ào ào"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make the water fizz", "Làm cho nước sủi bọt"), goal: { kind: "band", index: 2 } },
      { text: t("Hide 15 g of gas or more in calm water", "Giấu từ 15 g khí trở lên mà nước vẫn yên ả"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 15 }] } },
      { text: t("Bring water up to 20 m and keep it calm", "Đưa nước lên độ sâu 20 m mà vẫn yên ả"), goal: { kind: "band", index: 0, where: [{ slider: 0, max: 20 }] } },
    ],
    kids: [
      { text: t("Make the water fizz with bubbles", "Làm nước sủi bọt ào ào"), goal: { kind: "band", index: 2 } },
      { text: t("Hide lots of gas in calm water", "Giấu thật nhiều khí mà nước vẫn yên ả"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 12 }] } },
      { text: t("Bring water near the top. Keep it calm", "Đưa nước lên gần mặt hồ mà vẫn yên ả"), goal: { kind: "band", index: 0, where: [{ slider: 0, max: 60 }] } },
    ],
    shots: [
      { values: [200, 8] },
      { values: [20, 8] },
      null,
      null,
    ],
  },
  story: [
    { icon: "🌋", title: t("Gas from below", "Khí từ lòng đất"), body: t("Lake Nyos in Cameroon fills an old volcano's crater. Carbon dioxide, the gas in fizzy drinks, seeps into the bottom. The weight of all the water above squeezes it, so it stays dissolved.", "Hồ Nyos ở Cameroon nằm trong miệng một núi lửa cũ. Khí carbon dioxide (khí carbonic), thứ làm nước có ga sủi bọt, rỉ vào đáy hồ. Khối nước phía trên đè nặng nên khí cứ tan trong nước.") },
    { icon: "⬆️", title: t("Up means less squeeze", "Lên cao thì bớt bị nén"), body: t("If deep water is lifted, the squeeze gets weaker and bubbles form. Bubbly water is light, so it rises faster and pulls more water up behind it. Our lab uses rounded numbers.", "Khi nước sâu bị đẩy lên, sức nén giảm và bọt khí xuất hiện. Nước đầy bọt thì nhẹ, nên dâng lên càng nhanh và kéo theo nước bên dưới. Các con số trong trò chơi đã được làm tròn.") },
    { icon: "🕯️", title: t("A sad night in 1986", "Một đêm buồn năm 1986"), body: t("In August 1986 the gas came out all at once and spread into nearby valleys. About 1,700 people died. We remember them, and scientists went to work so it would not happen again.", "Tháng 8 năm 1986, khí thoát ra cùng một lúc và tràn xuống các thung lũng gần đó. Khoảng 1.700 người đã mất. Mọi người tưởng nhớ họ, và các nhà khoa học bắt tay tìm cách để chuyện ấy không lặp lại.") },
    { icon: "⛲", title: t("A fountain that keeps people safe", "Vòi phun giữ an toàn"), body: t("Since 2001, long pipes have brought deep water up a little at a time. A pump starts it, then the bubbles do the lifting. The gas leaves slowly and safely. By 2015 most of it was gone.", "Từ năm 2001, những ống dài đưa nước sâu lên từng chút một. Máy bơm chỉ khởi động, sau đó bọt khí tự đẩy nước lên. Khí thoát ra chậm và an toàn. Đến năm 2015, phần lớn khí đã hết.") },
  ],
  prove: [
    {
      question: t("Where can water hold the most gas without fizzing?", "Ở đâu nước chứa được nhiều khí nhất mà không sủi bọt?"),
      choices: [t("At the bottom of a deep lake", "Dưới đáy hồ sâu"), t("At the top of the lake", "Trên mặt hồ"), t("In an open glass on the table", "Trong cốc không đậy")],
      correct: 0,
      why: t("The deeper the water, the harder it is squeezed. Squeezed water can hold more gas.", "Nước càng sâu càng bị nén mạnh. Nước bị nén chứa được nhiều khí hơn."),
    },
    {
      question: t("How do the pipes make Lake Nyos safer?", "Những đường ống giúp hồ Nyos an toàn hơn bằng cách nào?"),
      choices: [t("They fill the lake with cold air", "Bơm không khí lạnh vào hồ"), t("They let the gas out little by little", "Cho khí thoát ra từng chút một"), t("They close the lake with a lid", "Đậy nắp cái hồ lại")],
      correct: 1,
      why: t("With less gas in the deep water, there is not enough left for a big burst.", "Nước sâu còn ít khí thì không đủ để bùng lên dữ dội."),
    },
  ],
  badge: t("Lake Guardian", "Người canh giữ hồ"),
  together: t("Look at a closed bottle of fizzy water. Ask a grown-up to open it slowly over the sink. When do the bubbles start?", "Quan sát một chai nước có ga còn đóng nắp. Nhờ người lớn mở thật chậm trên bồn rửa. Bọt bắt đầu xuất hiện lúc nào?"),
  togetherGrownUp: t("Look at a closed bottle of fizzy water, then open it slowly over the sink. When do the bubbles start?", "Quan sát một chai nước có ga còn đóng nắp, rồi mở thật chậm trên bồn rửa. Bọt bắt đầu xuất hiện lúc nào?"),
  sources: [
    { title: "Frontiers in Earth Science: lakes Monoun and Nyos and their degassing pipes", url: "https://www.frontiersin.org/journals/earth-science/articles/10.3389/feart.2022.766791/full" },
    { title: "University of Bristol: The Causes of Lake Overturn", url: "https://www.chm.bris.ac.uk/~paulmay/webprojects2002/whitehouse/cont.htm" },
    { title: "Wikipedia: Limnic eruption", url: "https://en.wikipedia.org/wiki/Limnic_eruption" },
    { title: "Wikipedia: Lake Nyos disaster", url: "https://en.wikipedia.org/wiki/Lake_Nyos_disaster" },
  ],
});
