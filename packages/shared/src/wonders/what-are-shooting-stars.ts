import { defineWonder, t } from "../wonder.ts";

export const whatAreShootingStars = defineWonder({
  slug: "what-are-shooting-stars",
  color: "night",
  icon: "🌠",
  title: t("Build a Shooting Star", "Tạo một ngôi sao băng"),
  hook: t("How can a crumb of rock light up the sky?", "Làm sao một mẩu đá vụn lại thắp sáng được bầu trời?"),
  guess: {
    question: t("A shooting star flashes across the sky. How big is the rock that made it?", "Một ngôi sao băng vụt qua bầu trời. Hòn đá tạo ra nó to cỡ nào?"),
    choices: [t("From a sand grain to a pea", "Từ hạt cát đến hạt đậu"), t("As big as a car", "To bằng chiếc ô tô"), t("As big as a two-story house", "To bằng ngôi nhà hai tầng")],
    correct: 0,
    why: t("Most are tiny. They shine because they are incredibly fast.", "Hầu hết đều bé tí. Chúng sáng được là nhờ bay cực kỳ nhanh."),
  },
  lab: {
    engine: "tune",
    // Kinetic energy of a solid rock ball, 2,500 kg per cubic metre:
    // 0.0006545 * (mm across)^3 * (km/s)^2 kilojoules. A 1 tonne car at 90 km/h has about 310.
    config: {
      scene: "meteor",
      icon: "☄️",
      sliders: [
        { name: t("Rock size", "Bề ngang mẩu đá"), icon: "🪨", unit: "mm", min: 1, max: 10, step: 0.5, start: 1 },
        { name: t("Speed", "Tốc độ"), icon: "💨", unit: "km/s", min: 12, max: 72, step: 4, start: 20 },
      ],
      formula: { kind: "product", base: 0.0006545, factors: [3, 2] },
      output: { name: t("Energy", "Năng lượng"), unit: "kJ", digits: 1 },
      bands: [
        { below: 10, name: t("A tiny zap", "Lóe lên một chút"), mood: "low" },
        { below: 310, name: t("A strong flash", "Lóe sáng thật mạnh"), mood: "good" },
        { below: null, name: t("The energy of a speeding car!", "Năng lượng bằng cả chiếc ô tô đang phóng nhanh!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make a strong flash with a rock of 2 mm or less", "Tạo cú lóe sáng mạnh bằng mẩu đá không quá 2 mm"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 2 }] } },
      { text: t("Match a speeding car with a slow rock, under 30 km/s", "Mạnh bằng ô tô phóng nhanh, với mẩu đá chậm dưới 30 km/s"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 29 }] } },
      { text: t("Match a speeding car with a rock of 5 mm or less", "Mạnh bằng ô tô phóng nhanh, với mẩu đá không quá 5 mm"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 5 }] } },
    ],
    kids: [
      { text: t("Make a strong flash in the sky", "Làm bầu trời lóe sáng thật mạnh"), goal: { kind: "band", index: 1 } },
      { text: t("Make it as strong as a speeding car", "Làm nó mạnh bằng ô tô đang phóng nhanh"), goal: { kind: "band", index: 2 } },
      { text: t("Make a strong flash with a tiny rock", "Làm lóe sáng mạnh bằng hòn đá tí hon"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 2 }] } },
    ],
    shots: [
      null,
      { values: [3, 40] },
      null,
      { values: [1, 60] },
    ],
  },
  story: [
    { icon: "🫛", title: t("Small rock, huge punch", "Đá nhỏ, sức mạnh lớn"), body: t("Twice the speed gives four times the energy. So a solid rock the size of a pea can carry as much energy as a car racing down the road.", "Nhanh gấp đôi thì năng lượng gấp bốn. Vì thế một mẩu đá đặc chỉ bằng hạt đậu có thể mang năng lượng bằng chiếc ô tô đang phóng nhanh.") },
    { icon: "✨", title: t("Crash into the air", "Lao sầm vào không khí"), body: t("The rock slams into air about 100 kilometers up. It gets so hot that it boils away. You see the rock and the air around it glowing.", "Mẩu đá lao sầm vào không khí ở độ cao khoảng 100 kilômét. Nó nóng đến mức bốc hơi. Bạn thấy cả mẩu đá lẫn không khí quanh nó phát sáng.") },
    { icon: "⭐", title: t("Not a star at all", "Không phải ngôi sao"), body: t("Real stars are giant balls of hot gas, very far away. None of them fell. Scientists call the streak of light a meteor.", "Sao thật là những quả cầu khí nóng khổng lồ ở rất xa. Chẳng ngôi sao nào rơi cả. Vệt sáng ấy chỉ là một mẩu đá bụi đang cháy sáng.") },
    { icon: "☄️", title: t("Crumbs from comets", "Vụn rơi từ sao chổi"), body: t("Comets leave trails of dust. When Earth passes through a trail, many shooting stars come on one night. That is a meteor shower.", "Sao chổi để lại những dải bụi. Khi Trái Đất đi qua một dải bụi, cả đêm có rất nhiều sao băng. Đó là mưa sao băng.") },
  ],
  prove: [
    {
      question: t("Two rocks are the same size. One flies twice as fast. How much more energy does it have?", "Hai mẩu đá to bằng nhau. Một mẩu bay nhanh gấp đôi. Năng lượng của nó gấp mấy lần?"),
      choices: [t("Exactly the same amount", "Bằng nhau"), t("Twice as much", "Gấp đôi"), t("Four times as much", "Gấp bốn")],
      correct: 2,
      why: t("Energy grows with speed times speed. Two times two is four.", "Năng lượng tăng theo tốc độ nhân tốc độ. Hai nhân hai bằng bốn."),
    },
    {
      question: t("Why don't most shooting stars hit the ground?", "Vì sao hầu hết sao băng không rơi xuống đất?"),
      choices: [t("The Moon catches them", "Mặt Trăng bắt lấy chúng"), t("They burn up high in the air", "Chúng cháy hết ở trên cao"), t("They turn around and fly back into space", "Chúng quay đầu bay trở lại vũ trụ")],
      correct: 1,
      why: t("The tiny rock is gone in a second or so. Only rare big ones land.", "Mẩu đá tí hon biến mất chỉ trong chừng một giây. Hiếm lắm mới có mẩu lớn rơi tới đất."),
    },
  ],
  badge: t("Meteor Maker", "Bậc thầy sao băng"),
  together: t("Drop a marble into a tray of flour from knee height, then from shoulder height. Which one hits faster? Which one makes the bigger hole?", "Thả một viên bi vào khay bột mì từ ngang đầu gối, rồi từ ngang vai. Lần nào bi rơi nhanh hơn? Lần nào tạo hố to hơn?"),
  sources: [
    { title: "NASA: Meteors and Meteorites Facts", url: "https://science.nasa.gov/solar-system/meteors-meteorites/facts/" },
    { title: "Wikipedia: Meteor", url: "https://en.wikipedia.org/wiki/Meteor" },
    { title: "NASA: Tiny Meteors Leave Smoke in the Atmosphere", url: "https://www.nasa.gov/feature/goddard/2021/tiny-meteors-leave-smoke-in-atmosphere-nasa-studying-it" },
    { title: "American Meteor Society: Fireball FAQs", url: "https://www.amsmeteors.org/fireballs/faqf/" },
  ],
});
