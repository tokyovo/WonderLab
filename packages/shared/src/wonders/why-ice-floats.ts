import { defineWonder, t } from "../wonder.ts";

export const whyIceFloats = defineWonder({
  slug: "why-ice-floats",
  color: "ocean",
  icon: "🐧",
  title: t("Penguin Rescue", "Giải cứu chim cánh cụt"),
  hook: t("How many penguins can one piece of ice carry?", "Một tảng băng chở được bao nhiêu chim cánh cụt?"),
  guess: {
    question: t("A big piece of ice floats in the sea. How much of it is hiding under the water?", "Một tảng băng lớn nổi trên biển. Bao nhiêu phần của nó chìm dưới nước?"),
    choices: [t("Only a little", "Chỉ một chút"), t("About half", "Khoảng một nửa"), t("Nearly all of it", "Gần như toàn bộ")],
    correct: 2,
    why: t("About nine tenths of the ice is under the water.", "Khoảng chín phần mười tảng băng nằm dưới nước."),
  },
  lab: {
    engine: "float",
    config: {
      liquid: { name: t("Sea water", "Nước biển"), kgPerM3: 1025 },
      materials: [
        { name: t("Ice", "Băng"), kgPerM3: 917, color: "#E8F7FF" },
        { name: t("Wood", "Gỗ"), kgPerM3: 600, color: "#B08968" },
        { name: t("Rock", "Đá tảng"), kgPerM3: 2700, color: "#7D8597" },
      ],
      cargo: { name: t("penguin", "chim cánh cụt"), icon: "🐧", kg: 30 },
      start: { material: 0, cubicMetres: 2, cargo: 1 },
    },
    missions: [
      { text: t("Add penguins until the ice sinks", "Thêm chim cánh cụt đến khi băng chìm"), goal: { kind: "sink", material: 0 } },
      { text: t("Carry 10 penguins safely", "Chở an toàn 10 chú chim cánh cụt"), goal: { kind: "carry", count: 10, material: 0 } },
      { text: t("Carry 10 on the smallest ice you can", "Chở 10 chú trên tảng băng nhỏ nhất có thể"), goal: { kind: "carry", count: 10, material: 0, maxCubicMetres: 3 } },
    ],
    kids: [
      { text: t("Add penguins until the ice sinks", "Thêm chim cánh cụt đến khi băng chìm"), goal: { kind: "sink", material: 0 } },
      { text: t("Give 5 penguins a safe ice ride", "Cho 5 chú chim đi tàu băng an toàn"), goal: { kind: "carry", count: 5, material: 0 } },
      { text: t("Keep 10 penguins floating on ice", "Giữ 10 chú chim nổi trên tảng băng"), goal: { kind: "carry", count: 10, material: 0 } },
    ],
    shots: [
      null,
      { material: 0, cubicMetres: 2, cargo: 0 },
      { material: 0, cubicMetres: 4, cargo: 12 },
      null,
    ],
  },
  story: [
    { icon: "🧊", title: t("Ice is roomy", "Băng có nhiều khoảng trống"), body: t("When water freezes, its tiny pieces line up in rings with gaps between them. The same water now takes up more space.", "Khi nước đóng băng, các hạt nước tí hon xếp thành vòng và chừa ra khoảng trống. Vẫn lượng nước đó nhưng giờ chiếm nhiều chỗ hơn.") },
    { icon: "⚖️", title: t("Lighter than the water around it", "Nhẹ hơn phần nước xung quanh"), body: t("A block of ice weighs a little less than the same amount of sea water. So the sea can hold it up, with just the top peeking out.", "Một khối băng nhẹ hơn một chút so với cùng thể tích nước biển. Vì vậy biển nâng được nó, chỉ để ló phần đỉnh.") },
    { icon: "🐧", title: t("Every penguin pushes it down", "Mỗi chú chim lại ấn băng xuống"), body: t("Extra weight makes the ice sit lower. When it can push no more water aside, it goes under.", "Thêm sức nặng thì tảng băng chìm sâu hơn. Khi không thể đẩy thêm nước ra nữa, nó chìm hẳn.") },
    { icon: "🐟", title: t("Good news for fish", "Tin vui cho đàn cá"), body: t("Ice floats, so a pond freezes from the top. Fish can live in the water below all winter.", "Vì băng nổi nên ao đóng băng từ trên mặt. Cá có thể sống trong lớp nước bên dưới suốt mùa đông.") },
  ],
  prove: [
    {
      question: t("Rock is much heavier than the same amount of water. What does a rock raft do?", "Đá tảng nặng hơn nhiều so với cùng thể tích nước. Bè bằng đá tảng sẽ thế nào?"),
      choices: [t("Floats high", "Nổi cao"), t("Sinks", "Chìm"), t("Floats just below the top", "Lơ lửng ngay dưới mặt nước")],
      correct: 1,
      why: t("The water it pushes aside weighs less than the rock, so the sea can't hold it up.", "Phần nước bị đẩy ra nhẹ hơn khối đá, nên biển không nâng nổi."),
    },
    {
      question: t("You need to carry more penguins. What helps?", "Bạn cần chở thêm chim cánh cụt. Cách nào giúp được?"),
      choices: [t("A bigger piece of ice", "Tảng băng lớn hơn"), t("A smaller piece of ice", "Tảng băng nhỏ hơn"), t("Colder penguins", "Chim cánh cụt lạnh hơn")],
      correct: 0,
      why: t("Bigger ice can push more water aside, so it can hold up more weight.", "Băng lớn hơn đẩy được nhiều nước hơn, nên nâng được nhiều hơn."),
    },
  ],
  badge: t("Iceberg Captain", "Thuyền trưởng băng trôi"),
  together: t("Drop an ice cube in a glass of water together. How much of it pokes out?", "Cùng thả một viên nước đá vào cốc nước. Bao nhiêu phần nhô lên trên?"),
  sources: [
    { title: "NSIDC: Science of Sea Ice", url: "https://nsidc.org/learn/parts-cryosphere/sea-ice/science-sea-ice" },
    { title: "USGS: Water Density", url: "https://www.usgs.gov/special-topics/water-science-school/science/water-density" },
  ],
});
