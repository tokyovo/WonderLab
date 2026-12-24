import { defineWonder, t } from "../wonder.ts";

export const whyJupiterHasAGiantStorm = defineWonder({
  slug: "why-jupiter-has-a-giant-storm",
  color: "berry",
  icon: "🌀",
  title: t("The Storm That Won't Stop", "Cơn bão không chịu tan"),
  hook: t("Build a storm that spins for hundreds of years!", "Hãy tạo một cơn bão xoáy suốt mấy trăm năm!"),
  guess: {
    question: t("What helps Jupiter's giant red storm live so long?", "Điều gì giúp cơn bão đỏ khổng lồ trên Sao Mộc sống lâu đến thế?"),
    choices: [t("A volcano under it keeps blowing", "Núi lửa bên dưới thổi lên mãi"), t("It is stuck on a tall mountain", "Nó mắc vào một ngọn núi cao"), t("It has no solid ground to slow it", "Bên dưới không có đất liền cản nó lại")],
    correct: 2,
    why: t("Jupiter has no solid surface. A typhoon dies over land, but this storm never meets any land.", "Sao Mộc không có mặt đất rắn. Bão ở Trái Đất vào đất liền thì tan, còn cơn bão này không bao giờ gặp đất liền."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "storm",
      icon: "🌀",
      sliders: [
        { name: t("Rough ground below (1 = only gas)", "Mặt đất cản bên dưới (1 = chỉ có khí)"), icon: "⛰️", unit: "", min: 1, max: 10, step: 1, start: 4 },
        { name: t("Wind belts on each side", "Các dải gió hai bên"), icon: "💨", unit: "km/h", min: 100, max: 500, step: 50, start: 200 },
      ],
      formula: { kind: "product", base: 0.9, factors: [-3, 1] },
      output: { name: t("Years the storm lasts", "Số năm bão kéo dài"), unit: "", digits: 1 },
      bands: [
        { below: 1, name: t("It fades fast, like a typhoon over land", "Tan nhanh, như bão đổ bộ vào đất liền"), mood: "low" },
        { below: 20, name: t("It spins for some years, then dies", "Xoáy được vài năm rồi tan"), mood: "low" },
        { below: 150, name: t("A long life: about as long as a person's", "Sống lâu: cỡ một đời người"), mood: "good" },
        { below: null, name: t("Hundreds of years: a Great Red Spot!", "Mấy trăm năm: Vết Đỏ Lớn đây rồi!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Use winds of 400 km/h or more, yet make the storm fade in under a year", "Dùng gió từ 400 km/h mà bão vẫn tan trước một năm"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 400 }] } },
      { text: t("Build a storm that lasts hundreds of years", "Tạo cơn bão kéo dài mấy trăm năm"), goal: { kind: "band", index: 3 } },
      { text: t("Use the weakest winds, yet live as long as a person", "Dùng gió yếu nhất mà bão vẫn sống bằng một đời người"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 100 }] } },
    ],
    kids: [
      { text: t("Make the storm fade away fast", "Làm cơn bão tan thật nhanh"), goal: { kind: "band", index: 0 } },
      { text: t("Make a storm that lives a person's lifetime", "Tạo cơn bão sống lâu bằng một đời người"), goal: { kind: "band", index: 2 } },
      { text: t("Make a storm that lasts hundreds of years", "Tạo cơn bão kéo dài mấy trăm năm"), goal: { kind: "band", index: 3 } },
    ],
    shots: [
      null,
      { values: [8, 200] },
      { values: [1, 400] },
      null,
    ],
  },
  story: [
    { icon: "🟥", title: t("Bigger than Earth", "To hơn cả Trái Đất"), body: t("The Great Red Spot is a storm wider than our whole planet. Its winds blow at more than 400 km/h, stronger than any typhoon on Earth.", "Vết Đỏ Lớn là cơn bão rộng hơn cả hành tinh của chúng ta. Gió trong đó thổi hơn 400 km/h, mạnh hơn mọi cơn bão trên Trái Đất.") },
    { icon: "🏝️", title: t("Nothing to trip on", "Chẳng vấp vào đâu cả"), body: t("Typhoons feed on warm sea water. Over land they lose their food and rub against the ground, so they fade. Jupiter's storms float in deep gas, with no coast to hit.", "Bão trên Trái Đất sống nhờ nước biển ấm. Vào đất liền, bão hết thức ăn lại bị mặt đất cản nên tan. Bão Sao Mộc trôi trong biển khí sâu, không có bờ để đổ bộ.") },
    { icon: "🎡", title: t("Rolling between winds", "Lăn giữa hai luồng gió"), body: t("Jupiter spins once in about 10 hours. Its winds blow in long belts, some east and some west. The storm rolls between two of them, like a ball between your hands.", "Sao Mộc quay một vòng chỉ hết khoảng 10 giờ. Gió ở đó thổi thành dải dài, dải sang đông, dải sang tây. Cơn bão lăn giữa hai dải gió như viên bi giữa hai bàn tay.") },
    { icon: "🔭", title: t("A toy, and a mystery", "Trò chơi và điều bí ẩn"), body: t("Our lab is a simple toy, not a real forecast. The real storm has been watched since 1831. It is shrinking, and nobody knows how long it will last.", "Trò chơi này chỉ là mô hình đơn giản, không phải dự báo thật. Người ta theo dõi cơn bão từ năm 1831. Nó đang nhỏ dần, và chưa ai biết nó còn sống bao lâu.") },
  ],
  prove: [
    {
      question: t("A typhoon moves from the sea onto land. What usually happens?", "Bão từ biển đi vào đất liền. Thường thì sao?"),
      choices: [t("It gets weaker", "Nó yếu dần"), t("It gets stronger", "Nó mạnh lên"), t("It turns red", "Nó hóa đỏ")],
      correct: 0,
      why: t("It loses the warm sea water that feeds it.", "Nó mất nguồn nước biển ấm nuôi nó."),
    },
    {
      question: t("Imagine Jupiter grew tall, solid mountains under the storm. What would you expect?", "Giả sử dưới cơn bão Sao Mộc mọc lên núi đá cao. Bạn đoán điều gì?"),
      choices: [t("Nothing would change", "Chẳng có gì thay đổi"), t("The storm would slow down and fade", "Cơn bão chậm lại rồi tan"), t("The storm would spin even longer", "Cơn bão xoáy còn lâu hơn")],
      correct: 1,
      why: t("The mountains would drag on the wind, just like in our lab.", "Núi sẽ cản gió lại, y như trong trò chơi."),
    },
  ],
  badge: t("Storm Keeper", "Người giữ bão"),
  together: t("Stir a big bowl of water in a circle, then lift the spoon out. Count how long it spins. Now put a cup in the middle and try again.", "Khuấy tròn một bát nước to rồi nhấc thìa ra. Đếm xem nước xoáy bao lâu. Giờ đặt một cái cốc vào giữa rồi thử lại."),
  sources: [
    { title: "NASA: Jupiter Facts", url: "https://science.nasa.gov/jupiter/jupiter-facts/" },
    { title: "NASA JPL: Juno Probes the Depths of the Great Red Spot", url: "https://www.jpl.nasa.gov/news/nasas-juno-probes-the-depths-of-jupiters-great-red-spot/" },
    { title: "NASA Space Place: How Do Hurricanes Form?", url: "https://spaceplace.nasa.gov/hurricanes/en/" },
    { title: "Wikipedia: Great Red Spot", url: "https://en.wikipedia.org/wiki/Great_Red_Spot" },
    { title: "NASA JPL: First 3D view of Jupiter's atmosphere", url: "https://www.jpl.nasa.gov/news/nasas-juno-science-results-offer-first-3d-view-of-jupiter-atmosphere/" },
  ],
});
