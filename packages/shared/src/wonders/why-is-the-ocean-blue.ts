import { defineWonder, t } from "../wonder.ts";

// Clear ocean water. Bands follow how fast it absorbs each colour, rounded.
export const whyIsTheOceanBlue = defineWonder({
  slug: "why-is-the-ocean-blue",
  color: "ocean",
  icon: "🐠",
  title: t("The Vanishing Red Fish", "Chú cá đỏ biến màu"),
  hook: t("Swim with a red fish and watch the sea steal its color.", "Bơi cùng một chú cá đỏ và xem biển lấy mất màu của chú."),
  guess: {
    question: t("A bright red fish swims down to 100 meters. What does it look like there?", "Một chú cá đỏ tươi bơi xuống sâu 100 mét. Ở đó trông chú thế nào?"),
    choices: [t("Still bright red", "Vẫn đỏ tươi"), t("Almost black", "Gần như đen"), t("Yellow", "Màu vàng")],
    correct: 1,
    why: t("No red sunlight gets that deep, so the fish has no red light to send to your eyes.", "Ánh sáng đỏ của Mặt Trời không xuống sâu đến thế, nên cá không còn ánh đỏ để phản chiếu vào mắt bạn."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "ocean",
      icon: "🐠",
      sliders: [
        { name: t("How deep you both are", "Độ sâu của bạn và cá"), icon: "🤿", unit: "m", min: 0, max: 80, step: 2, start: 2 },
        { name: t("How far away the fish is", "Cá cách bạn bao xa"), icon: "🐠", unit: "m", min: 1, max: 20, step: 1, start: 1 },
      ],
      formula: { kind: "sum", base: 0, factors: [1, 1] },
      output: { name: t("Water the light has crossed", "Quãng nước ánh sáng đi qua"), unit: "m", digits: 0 },
      bands: [
        { below: 5, name: t("The fish is bright red", "Cá đỏ tươi"), mood: "high" },
        { below: 15, name: t("The red is fading", "Màu đỏ nhạt dần"), mood: "good" },
        { below: 60, name: t("Red is gone: the fish looks dark", "Hết ánh đỏ: cá trông sẫm đen"), mood: "low" },
        { below: null, name: t("Mostly blue light left: the fish looks black", "Hầu như chỉ còn ánh xanh lam: cá trông đen"), mood: "low" },
      ],
    },
    missions: [
      { text: t("Make the fish look dark when it is 5 m away or closer", "Làm cá trông sẫm đen khi cách bạn không quá 5 m"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 5 }] } },
      { text: t("Find mostly blue light without going deeper than 50 m", "Tìm nơi hầu như chỉ còn ánh xanh lam mà không lặn quá 50 m"), goal: { kind: "band", index: 3, where: [{ slider: 0, max: 50 }] } },
      { text: t("Make the fish look dark without going deeper than 4 m", "Làm cá sẫm đen mà không lặn sâu quá 4 m"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 4 }] } },
    ],
    kids: [
      { text: t("Make the red fish look dark", "Làm chú cá đỏ trông sẫm đen"), goal: { kind: "band", index: 2 } },
      { text: t("Dive deep down into the blue light", "Lặn sâu xuống vùng chỉ còn ánh xanh"), goal: { kind: "band", index: 3, where: [{ slider: 0, min: 40 }] } },
      { text: t("Stay near the top. Make the fish dark", "Ở gần mặt nước mà cá vẫn sẫm đen"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 8 }] } },
    ],
    shots: [
      null,
      { values: [4, 20] },
      { values: [60, 10] },
      null,
    ],
  },
  story: [
    { icon: "🌈", title: t("Sunlight is a rainbow", "Ánh nắng là cầu vồng"), body: t("White sunlight holds all the colors. Water soaks up red light first, then orange and yellow. Blue light travels the farthest.", "Ánh nắng trắng chứa đủ mọi màu. Nước hút ánh đỏ trước, rồi đến cam và vàng. Ánh xanh lam đi được xa nhất.") },
    { icon: "🤿", title: t("Every meter counts", "Mét nước nào cũng tính"), body: t("Light goes down to the fish, then across to your eyes. It loses red all the way. So a fish far away turns dark even when you are not deep. (The lab's numbers are rounded, for very clear sea.)", "Ánh sáng đi xuống chỗ cá, rồi đi ngang đến mắt bạn. Suốt quãng đường nó mất dần ánh đỏ. Vì vậy cá ở xa trông sẫm đi dù bạn không lặn sâu. (Các con số ở đây được làm tròn, cho vùng biển rất trong.)") },
    { icon: "🌊", title: t("Blue comes back", "Ánh xanh quay về"), body: t("In deep, clear sea, the light that bounces back up to you is mostly blue. The sky's reflection adds a bit, but the water itself does most of the work.", "Ở vùng biển sâu và trong, ánh sáng quay lên mắt bạn phần lớn là xanh lam. Bầu trời phản chiếu góp thêm một ít, còn chính nước biển làm phần lớn.") },
    { icon: "🥛", title: t("So why is a glass of water clear?", "Sao cốc nước lại trong suốt?"), body: t("A glass is too small. Light crosses it in a blink and loses almost no red. You need meters of water to see the blue.", "Cốc nước quá nhỏ. Ánh sáng đi qua đó gần như chẳng mất chút ánh đỏ nào. Nước phải sâu nhiều mét thì ta mới thấy màu xanh.") },
  ],
  prove: [
    {
      question: t("A diver deep down shines a white torch on the dark fish, up close. What happens?", "Dưới biển sâu, thợ lặn rọi đèn trắng vào chú cá sẫm màu ở ngay gần. Điều gì xảy ra?"),
      choices: [t("It turns blue", "Cá hóa xanh"), t("It stays black", "Cá vẫn đen"), t("It looks red again", "Cá lại đỏ")],
      correct: 2,
      why: t("The torch brings fresh red light, and it only has to cross a little water.", "Đèn mang ánh đỏ mới đến, và ánh sáng chỉ phải đi qua một ít nước."),
    },
    {
      question: t("Which color of light does sea water soak up first?", "Nước biển hút ánh sáng màu nào trước tiên?"),
      choices: [t("Red", "Đỏ"), t("Green", "Xanh lục"), t("Blue", "Xanh lam")],
      correct: 0,
      why: t("Red goes first. Blue lasts the longest, so the sea looks blue.", "Ánh đỏ mất trước. Ánh xanh lam còn lại lâu nhất nên biển trông xanh."),
    },
  ],
  badge: t("Deep Sea Diver", "Thợ lặn biển sâu"),
  together: t("Find some clear blue plastic, like a folder or a sweet wrapper. Look through it at something red. What color is it now?", "Tìm một tấm nhựa trong màu xanh lam, như bìa hồ sơ hay giấy gói kẹo. Nhìn một vật màu đỏ qua tấm nhựa ấy. Giờ nó có màu gì?"),
  sources: [
    { title: "NOAA Ocean Service: Why Is the Ocean Blue?", url: "https://oceanservice.noaa.gov/facts/oceanblue.html" },
    { title: "NOAA Ocean Exploration: Why Are So Many Deep-Sea Animals Red?", url: "https://oceanexplorer.noaa.gov/ocean-fact/red-color/" },
    { title: "University of Delaware: Canadian Archipelago Study, Log 31", url: "https://www1.udel.edu/CATS/healy_2003/update/log31-aug9b.html" },
  ],
});
