import { defineWonder, t } from "../wonder.ts";

// Densities are the whole block, air included: solid steel 7,850; a box that is
// 10% steel is 785; a hull that is 3% steel is about 236. Wood is a dry softwood.
export const howShipsOfSteelFloat = defineWonder({
  slug: "how-ships-of-steel-float",
  color: "ember",
  icon: "⚓",
  title: t("Make Steel Float", "Làm cho thép nổi"),
  hook: t("A steel block sinks like a stone. So how can a steel ship carry a town's worth of boxes?", "Khối thép chìm nghỉm. Vậy sao tàu thép chở được cả núi thùng hàng?"),
  guess: {
    question: t("Steel is almost 8 times heavier than the same amount of water. What lets a steel ship float?", "Thép nặng gần gấp 8 lần cùng thể tích nước. Nhờ đâu tàu thép nổi được?"),
    choices: [t("A special light kind of steel", "Một loại thép đặc biệt nhẹ"), t("Its engine pushes it up", "Động cơ đẩy tàu lên"), t("The air inside its shape", "Không khí bên trong thân tàu")],
    correct: 2,
    why: t("A ship is a thin steel shell around a lot of air. Steel and air together weigh less than the water they push aside.", "Con tàu là lớp vỏ thép mỏng bọc rất nhiều không khí. Cả thép lẫn không khí nhẹ hơn phần nước bị đẩy ra."),
  },
  lab: {
    engine: "float",
    config: {
      liquid: { name: t("Sea water", "Nước biển"), kgPerM3: 1025 },
      materials: [
        { name: t("Solid steel", "Thép đặc"), kgPerM3: 7850, color: "#5C677D" },
        { name: t("Solid wood", "Gỗ đặc"), kgPerM3: 600, color: "#B08968" },
        { name: t("Thick steel box", "Hộp thép dày"), kgPerM3: 785, color: "#8D99AE" },
        { name: t("Thin steel hull", "Vỏ thép mỏng"), kgPerM3: 236, color: "#D62828" },
      ],
      cargo: { name: t("crate", "thùng hàng"), icon: "📦", kg: 150 },
      start: { material: 1, cubicMetres: 3, cargo: 1 },
    },
    missions: [
      { text: t("Overload the thin steel hull until it sinks", "Chất hàng lên vỏ thép mỏng cho đến khi chìm"), goal: { kind: "sink", material: 3 } },
      { text: t("Now make a thick steel box float with 4 crates", "Giờ cho hộp thép dày nổi khi chở 4 thùng hàng"), goal: { kind: "carry", count: 4, material: 2 } },
      { text: t("Carry 14 crates on 3 m³ or less. Which one can do it?", "Chở 14 thùng hàng với cỡ không quá 3 m³. Loại nào làm được?"), goal: { kind: "carry", count: 14, maxCubicMetres: 3 } },
    ],
    kids: [
      { text: t("Drop in the solid steel. Watch it sink", "Thả khối thép đặc xuống xem nó chìm"), goal: { kind: "sink", material: 0 } },
      { text: t("Float the thick steel box with 2 crates", "Cho hộp thép dày chở 2 thùng mà vẫn nổi"), goal: { kind: "carry", count: 2, material: 2 } },
      { text: t("Carry 10 crates in the thin steel hull", "Chở 10 thùng bằng vỏ thép mỏng"), goal: { kind: "carry", count: 10, material: 3 } },
    ],
    shots: [
      null,
      { material: 2, cubicMetres: 3, cargo: 2 },
      { material: 3, cubicMetres: 3, cargo: 12 },
      { material: 3, cubicMetres: 2, cargo: 10 },
    ],
  },
  story: [
    { icon: "🥣", title: t("Shape beats stuff", "Hình dạng mới là bí quyết"), body: t("Squash clay into a ball and it sinks. Press the same clay into a bowl and it floats. Nothing was added. The bowl just pushes more water aside.", "Vo đất nặn thành viên tròn, nó chìm. Nặn chính cục đất ấy thành cái bát, nó nổi. Chẳng thêm gì cả. Cái bát chỉ đẩy được nhiều nước hơn.") },
    { icon: "💪", title: t("Water pushes back", "Nước đẩy ngược lại"), body: t("When a ship settles in, it pushes water out of the way. That water pushes back up, just as hard as its own weight. The ship stops sinking when the two match.", "Khi tàu hạ xuống, nó đẩy nước ra chỗ khác. Nước đẩy ngược lên, mạnh đúng bằng trọng lượng phần nước bị đẩy ra. Khi hai bên bằng nhau, tàu không chìm thêm nữa.") },
    { icon: "🪶", title: t("Steel can beat wood", "Thép còn hơn cả gỗ"), body: t("Steel is strong, so its walls can be thin. In our lab the thin hull is only about 3% steel. The rest is air. That is why it lifts more than a solid block of wood.", "Thép rất chắc nên vỏ tàu có thể làm mỏng. Trong phòng thí nghiệm này, vỏ mỏng chỉ có khoảng 3% là thép, còn lại là không khí. Vì thế nó chở được nhiều hơn khối gỗ đặc.") },
    { icon: "📏", title: t("A line that says stop", "Vạch báo “đủ rồi”"), body: t("Look for a circle with a line through it on the side of a cargo ship. If that line goes under the water, the ship is too full. It is named after Samuel Plimsoll.", "Hãy tìm hình tròn có vạch ngang bên hông tàu hàng. Nếu vạch chìm dưới nước thì tàu chở quá nặng. Vạch này mang tên ông Samuel Plimsoll.") },
  ],
  prove: [
    {
      question: t("You have a flat sheet of foil. How can it carry the most coins on water?", "Bạn có một tờ giấy bạc phẳng. Làm sao để nó chở được nhiều đồng xu nhất trên nước?"),
      choices: [t("Fold it into a wide boat", "Gấp thành chiếc thuyền rộng"), t("Roll it into a tight ball", "Vo thành viên thật chặt"), t("Fold it into a small, thick square", "Gấp thành ô vuông nhỏ và dày")],
      correct: 0,
      why: t("A wide boat holds more air and pushes aside more water, so it can hold up more coins.", "Thuyền rộng chứa nhiều không khí và đẩy nhiều nước hơn, nên nâng được nhiều xu hơn."),
    },
    {
      question: t("Water gets in and takes the place of the air in a hull. What happens?", "Nước tràn vào, chiếm chỗ của không khí trong thân tàu. Chuyện gì xảy ra?"),
      choices: [t("The ship floats higher", "Tàu nổi cao hơn"), t("The ship sits lower", "Tàu nằm thấp hơn"), t("Nothing changes", "Không có gì thay đổi")],
      correct: 1,
      why: t("Water is much heavier than air. The whole ship gets heavier but no bigger.", "Nước nặng hơn không khí rất nhiều. Cả con tàu nặng thêm mà không to ra."),
    },
  ],
  badge: t("Shipbuilder", "Thợ đóng tàu"),
  together: t("Make two foil boats from sheets of the same size. Float them in a bowl and add coins one by one. Whose boat holds more?", "Mỗi người gấp một chiếc thuyền từ hai tờ giấy bạc bằng nhau. Thả vào chậu nước rồi thêm từng đồng xu. Thuyền của ai chở được nhiều hơn?"),
  sources: [
    { title: "Gard: Why do ships float?", url: "https://gard.no/en/insights/why-do-ships-float" },
    { title: "University of Illinois Physics Van: Floating Steel", url: "https://van.physics.illinois.edu/ask/listing/2149" },
    { title: "University of Iowa: Archimedes' Principle", url: "https://pressbooks.uiowa.edu/clonedbook/chapter/archimedes-principle/" },
    { title: "NOAA: What is a Plimsoll line?", url: "https://oceanservice.noaa.gov/facts/plimsoll-line.html" },
    { title: "Scientific American: How Metal “Boats” Float", url: "https://www.scientificamerican.com/article/bring-science-home-how-metal-boats-float/" },
    { title: "McGill University: Archimedes and the bath", url: "https://www.mcgill.ca/oss/node/9042" },
  ],
});
