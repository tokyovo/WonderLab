import { defineWonder, t } from "../wonder.ts";

export const midAutumnMoonTides = defineWonder({
  slug: "mid-autumn-moon-tides",
  color: "night",
  icon: "🌕",
  title: t("Move the Moon", "Dời Mặt Trăng"),
  hook: t("Can you make a full Moon for the lantern festival?", "Bạn có tạo được trăng tròn cho đêm rước đèn không?"),
  guess: {
    question: t("Why does the Moon seem to change shape?", "Vì sao Mặt Trăng dường như thay đổi hình dạng?"),
    choices: [t("Earth's shadow slides over it every night", "Đêm nào bóng Trái Đất cũng che lên nó"), t("Clouds cover part of it", "Mây che mất một phần"), t("We see more or less of its sunny side", "Ta thấy phần sáng lúc nhiều lúc ít")],
    correct: 2,
    why: t("The Sun always lights half of the Moon. How much we see depends on where the Moon is.", "Mặt Trời luôn chiếu sáng một nửa Mặt Trăng. Ta thấy bao nhiêu là tùy vị trí của Mặt Trăng."),
  },
  lab: {
    engine: "orbit",
    config: {
      view: "phase",
      startDeg: 50,
      arcs: [
        { from: 347, to: 13, name: t("New Moon", "Trăng mới (không trăng)") },
        { from: 14, to: 77, name: t("Crescent Moon", "Trăng lưỡi liềm") },
        { from: 78, to: 102, name: t("Half Moon", "Trăng bán nguyệt") },
        { from: 103, to: 166, name: t("More than half", "Trăng khuyết") },
        { from: 167, to: 193, name: t("Full Moon", "Trăng tròn") },
        { from: 194, to: 257, name: t("More than half", "Trăng khuyết") },
        { from: 258, to: 282, name: t("Half Moon", "Trăng bán nguyệt") },
        { from: 283, to: 346, name: t("Crescent Moon", "Trăng lưỡi liềm") },
      ],
    },
    missions: [
      { text: t("Make a full Moon for the lantern festival", "Tạo trăng tròn cho đêm rước đèn"), goal: { kind: "arc", arcs: [4] } },
      { text: t("Make a half Moon", "Tạo trăng bán nguyệt"), goal: { kind: "arc", arcs: [2, 6] } },
      { text: t("Make the Moon disappear", "Làm Mặt Trăng biến mất"), goal: { kind: "arc", arcs: [0] } },
    ],
    shots: [
      { deg: 90 },
      { deg: 180 },
      { deg: 0 },
      null,
    ],
  },
  story: [
    { icon: "☀️", title: t("Always half lit", "Luôn sáng một nửa"), body: t("The Moon makes no light of its own. Sunlight falls on one half of it, all the time.", "Mặt Trăng không tự phát sáng. Ánh nắng luôn chiếu vào một nửa của nó.") },
    { icon: "🌕", title: t("Full Moon", "Trăng tròn"), body: t("When Earth is between the Sun and the Moon, we see the whole sunny half.", "Khi Trái Đất ở giữa Mặt Trời và Mặt Trăng, ta thấy trọn nửa được chiếu sáng.") },
    { icon: "🌑", title: t("New Moon", "Trăng mới"), body: t("When the Moon is on the Sun's side, its sunny half faces away from us. The Moon is still there!", "Khi Mặt Trăng ở phía Mặt Trời, nửa sáng của nó quay về phía khác. Mặt Trăng vẫn còn đó!") },
    { icon: "🏮", title: t("The Moon is a calendar", "Mặt Trăng là cuốn lịch"), body: t("The shapes repeat about every 29 and a half days. Mid-Autumn Festival is on day 15 of a lunar month, close to the full Moon.", "Các hình dạng lặp lại sau khoảng 29 ngày rưỡi. Tết Trung thu vào ngày 15 âm lịch, gần đúng lúc trăng tròn.") },
  ],
  prove: [
    {
      question: t("On a full Moon night, where is Earth?", "Vào đêm trăng tròn, Trái Đất ở đâu?"),
      choices: [t("Between the Sun and the Moon", "Giữa Mặt Trời và Mặt Trăng"), t("Hiding on the far side of the Sun", "Trốn tít phía sau Mặt Trời"), t("Behind the Moon", "Phía sau Mặt Trăng")],
      correct: 0,
      why: t("From there we look straight at the sunny side of the Moon.", "Từ đó ta nhìn thẳng vào nửa được chiếu sáng của Mặt Trăng."),
    },
    {
      question: t("At new Moon, how much of the Moon does the Sun light?", "Vào ngày trăng mới, Mặt Trời chiếu sáng bao nhiêu phần Mặt Trăng?"),
      choices: [t("None", "Không phần nào"), t("Half", "Một nửa"), t("All of it", "Toàn bộ")],
      correct: 1,
      why: t("Still half. We just can't see that half from Earth.", "Vẫn là một nửa. Chỉ là từ Trái Đất ta không nhìn thấy nửa đó."),
    },
  ],
  badge: t("Moon Keeper", "Người giữ trăng"),
  together: t("Look for the Moon tonight. Draw its shape, then look again in three days.", "Tối nay hãy tìm Mặt Trăng. Vẽ lại hình của nó rồi ba ngày sau nhìn lại."),
  sources: [
    { title: "NASA: Moon Phases", url: "https://science.nasa.gov/moon/moon-phases/" },
    { title: "NASA: Eclipses and the Moon", url: "https://science.nasa.gov/moon/eclipses/" },
  ],
});
