import { defineWonder, t } from "../wonder.ts";

export const whySaturnHasFlatRings = defineWonder({
  slug: "why-saturn-has-flat-rings",
  color: "space",
  icon: "🪐",
  title: t("Flatten Saturn's Rings", "Làm phẳng vành đai Sao Thổ"),
  hook: t("Calm a wild cloud of ice until it is as thin as a house.", "Làm dịu đám mây băng đến khi nó chỉ dày bằng một ngôi nhà."),
  guess: {
    question: t("Saturn's rings are wider than 20 Earths in a row. How thick are they in most places?", "Vành đai Sao Thổ rộng hơn 20 Trái Đất xếp hàng. Ở hầu hết các chỗ, nó dày bao nhiêu?"),
    choices: [t("Like a three-storey house", "Bằng ngôi nhà ba tầng"), t("Like a tall mountain", "Bằng một ngọn núi cao"), t("Like the whole Moon", "Bằng cả Mặt Trăng")],
    correct: 0,
    why: t("Most of the main rings are only about 10 meters thick.", "Phần lớn các vành chính chỉ dày khoảng 10 mét."),
  },
  lab: {
    engine: "tune",
    // An orbit tilted by a small vertical speed v rises v * lap / 2π each way.
    // For v in mm/s and the lap in hours, the layer is 1.146 * v * lap metres thick.
    config: {
      scene: "rings",
      icon: "🧊",
      sliders: [
        { name: t("Speed of bobbing up and down", "Tốc độ nhấp nhô lên xuống"), icon: "↕️", unit: "mm/s", min: 0.5, max: 20, step: 0.5, start: 15 },
        { name: t("Time for one lap around Saturn", "Thời gian bay một vòng quanh Sao Thổ"), icon: "🪐", unit: "h", min: 6, max: 14, step: 1, start: 10 },
      ],
      formula: { kind: "product", base: 1.146, factors: [1, 1] },
      output: { name: t("Ring thickness", "Độ dày vành đai"), unit: "m", digits: 0 },
      bands: [
        { below: 15, name: t("As thin as a three-storey house", "Mỏng như ngôi nhà ba tầng"), mood: "good" },
        { below: 100, name: t("As thick as a tall building", "Dày như tòa nhà cao tầng"), mood: "low" },
        { below: null, name: t("A puffy cloud of ice", "Đám mây băng phồng to"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Calm the cloud until it is under 100 meters thick", "Làm dịu đám mây đến khi dày chưa tới 100 mét"), goal: { kind: "band", index: 1 } },
      { text: t("Make rings as thin as a three-storey house", "Tạo vành đai mỏng như ngôi nhà ba tầng"), goal: { kind: "band", index: 0 } },
      { text: t("Make them that thin with bobbing of 1.5 mm/s or more", "Vẫn mỏng như thế, nhưng nhấp nhô từ 1,5 mm/s trở lên"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 1.5 }] } },
    ],
    kids: [
      { text: t("Make the rings as thick as a tower", "Làm vành đai dày như tòa nhà cao tầng"), goal: { kind: "band", index: 1 } },
      { text: t("Squash them as thin as a house", "Ép vành đai mỏng như một ngôi nhà"), goal: { kind: "band", index: 0 } },
      { text: t("Go around slowly. Keep the rings that thin", "Bay vòng thật chậm mà vành đai vẫn mỏng thế"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 12 }] } },
    ],
    shots: [
      null,
      { values: [6, 10] },
      { values: [1, 10] },
      { values: [5, 6] },
    ],
  },
  story: [
    { icon: "🧊", title: t("Not one solid hoop", "Không phải một chiếc vòng liền"), body: t("The rings are countless pieces of ice. Some are like dust and some are as big as a house. Each one circles Saturn by itself.", "Vành đai gồm vô số mẩu băng. Có mẩu nhỏ như bụi, có mẩu to bằng ngôi nhà. Mẩu nào cũng tự bay quanh Sao Thổ.") },
    { icon: "💥", title: t("Bumps calm the bobbing", "Va chạm làm bớt nhấp nhô"), body: t("Pieces that bob up and down bump into others. Each bump takes away a little of the bobbing. But the ice keeps circling, so it settles into a flat sheet.", "Mẩu nào nhấp nhô thì hay va vào mẩu khác. Mỗi cú va làm nó bớt nhấp nhô một chút. Nhưng băng vẫn bay vòng quanh, nên cả đám dẹt dần thành một lớp phẳng.") },
    { icon: "🐌", title: t("Fast laps, snail-slow bobbing", "Bay thì nhanh, nhấp nhô thì chậm"), body: t("The ice races around Saturn at about 20 kilometers every second. Yet it bobs up and down only a few millimeters a second, like a crawling snail.", "Băng lao vòng quanh Sao Thổ khoảng 20 kilômét mỗi giây. Vậy mà nó chỉ nhấp nhô vài milimét mỗi giây, chậm như ốc sên bò.") },
    { icon: "⏱️", title: t("Short laps help", "Vòng ngắn thì mỏng hơn"), body: t("Pieces close to Saturn finish a lap sooner. They have less time to drift up before they come back down. Our lab is simple: real pieces also pull on each other.", "Mẩu băng gần Sao Thổ bay hết một vòng sớm hơn. Nó có ít thời gian trôi lên trước khi hạ xuống. Phòng thí nghiệm này đã làm đơn giản: băng thật còn hút lẫn nhau.") },
  ],
  prove: [
    {
      question: t("What would happen if the ice pieces never bumped into each other?", "Nếu các mẩu băng không bao giờ va vào nhau thì sao?"),
      choices: [t("They would all fall into Saturn", "Chúng sẽ rơi hết vào Sao Thổ"), t("They would keep bobbing up and down", "Chúng sẽ cứ nhấp nhô mãi"), t("They would stop moving", "Chúng sẽ đứng yên")],
      correct: 1,
      why: t("Bumps are what use up the bobbing. Without them the cloud would stay puffy.", "Chính các cú va làm mất dần sự nhấp nhô. Không có chúng, đám mây băng vẫn phồng to."),
    },
    {
      question: t("Bumps stop the bobbing. Why does the ice keep going around Saturn?", "Va chạm làm hết nhấp nhô. Vì sao băng vẫn bay vòng quanh Sao Thổ?"),
      choices: [t("Wind blows it along", "Có gió thổi nó đi"), t("The ice has tiny engines", "Băng có gắn những động cơ tí hon"), t("They all circle the same way", "Tất cả cùng bay về một chiều")],
      correct: 2,
      why: t("Up and down cancel out in the bumps. Circling the same way does not.", "Khi va nhau, lên và xuống triệt tiêu nhau. Còn bay vòng cùng chiều thì không."),
    },
  ],
  badge: t("Ring Maker", "Thợ làm vành đai"),
  together: t("Stir a cup of water with a pinch of tea leaves in it. Take the spoon out and watch. Which motion lasts longest, up and down or round and round?", "Khuấy một cốc nước có chút lá trà, rồi nhấc thìa ra và quan sát. Chuyển động nào kéo dài lâu hơn: lên xuống hay xoay vòng?"),
  sources: [
    { title: "NASA: Cassini at Saturn, Rings", url: "https://science.nasa.gov/mission/cassini/science/rings/" },
    { title: "NASA: Saturn Facts", url: "https://science.nasa.gov/saturn/facts/" },
    { title: "Charnoz and others: Origin and Evolution of Saturn's Ring System", url: "https://arxiv.org/pdf/0912.3017" },
    { title: "Wikipedia: Cornu aspersum (snail speed)", url: "https://en.wikipedia.org/wiki/Cornu_aspersum" },
  ],
});
