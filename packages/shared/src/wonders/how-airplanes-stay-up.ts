import { defineWonder, t } from "../wonder.ts";

// A light plane of about 1,100 kg. Lift = half the air density x speed squared
// x wing area x 0.09 per degree of tilt, given in kg held up with speed in km/h.
// Tilt counts from the angle of no lift and stops before the wing would stall.
export const howAirplanesStayUp = defineWonder({
  slug: "how-airplanes-stay-up",
  color: "sky",
  icon: "✈️",
  title: t("Wing Pilot", "Phi công đôi cánh"),
  hook: t("Your plane weighs as much as a car. Can its wings hold it up?", "Máy bay của bạn nặng bằng một chiếc ô tô. Đôi cánh có nâng nổi không?"),
  guess: {
    question: t("A plane goes twice as fast. The wings stay the same. How much more can they lift?", "Máy bay bay nhanh gấp đôi, cánh vẫn giữ nguyên. Cánh nâng được gấp mấy lần?"),
    choices: [t("Four times as much", "Gấp bốn lần"), t("Twice as much", "Gấp hai lần"), t("Just the same as before", "Vẫn như cũ")],
    correct: 0,
    why: t("At double speed the wing meets twice as much air, and pushes it down twice as fast. Two times two is four.", "Khi nhanh gấp đôi, cánh gặp nhiều không khí gấp đôi và đẩy xuống nhanh gấp đôi. Hai nhân hai bằng bốn."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "wing",
      icon: "✈️",
      sliders: [
        { name: t("Speed", "Tốc độ"), icon: "💨", unit: "km/h", min: 60, max: 240, step: 10, start: 100 },
        { name: t("Wing tilt", "Độ nghiêng của cánh"), icon: "📐", unit: "°", min: 2, max: 14, step: 1, start: 4 },
        { name: t("Wing size", "Diện tích cánh"), icon: "🦅", unit: "m²", min: 10, max: 24, step: 2, start: 16 },
      ],
      formula: { kind: "product", base: 0.0004336, factors: [2, 1, 1] },
      output: { name: t("Weight the wings can hold", "Sức nặng cánh nâng được"), unit: "kg", digits: 0 },
      bands: [
        { below: 1050, name: t("Not enough lift: the plane sinks", "Lực nâng quá yếu: máy bay hạ xuống"), mood: "low" },
        { below: 1200, name: t("Just right: flying level", "Vừa đủ: máy bay bay ngang"), mood: "good" },
        { below: null, name: t("Extra lift: the plane climbs", "Lực nâng dư: máy bay bay lên"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make the plane climb at 120 km/h or slower", "Làm máy bay bay lên ở tốc độ không quá 120 km/h"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 120 }] } },
      { text: t("Fly level at 200 km/h or faster", "Bay ngang ở tốc độ từ 200 km/h trở lên"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 200 }] } },
      { text: t("Fly level at only 100 km/h or slower", "Bay ngang mà chỉ bay 100 km/h hoặc chậm hơn"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 100 }] } },
    ],
    kids: [
      { text: t("Make the plane climb up, up, up", "Cho máy bay bay vút lên cao"), goal: { kind: "band", index: 2 } },
      { text: t("Fly straight and level", "Bay thật thẳng, không lên cũng không xuống"), goal: { kind: "band", index: 1 } },
      { text: t("Fly slowly, but stay level", "Bay chầm chậm mà vẫn thật thẳng"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 120 }] } },
    ],
    shots: [
      null,
      { values: [240, 4, 16] },
      { values: [100, 14, 24] },
      null,
    ],
  },
  story: [
    { icon: "👇", title: t("Push the air down", "Đẩy không khí xuống"), body: t("A moving wing turns the air downward. The air pushes back up on the wing. That upward push is called lift.", "Cánh máy bay lao đi và hướng không khí xuống dưới. Không khí đẩy ngược cánh lên trên. Lực đẩy lên đó gọi là lực nâng.") },
    { icon: "💨", title: t("Speed is super strong", "Nhanh thì khỏe"), body: t("Go twice as fast and you get four times the lift. That's why a heavy plane races down the runway before it can leave the ground.", "Bay nhanh gấp đôi thì lực nâng gấp bốn. Vì vậy máy bay nặng phải chạy thật nhanh trên đường băng rồi mới rời mặt đất.") },
    { icon: "🛬", title: t("Slow needs more wing", "Bay chậm cần thêm cánh"), body: t("To land, a plane must slow down without dropping. Pilots tilt the nose up a little and slide out flaps, which give the wings more lift.", "Khi hạ cánh, máy bay phải bay chậm mà không rơi. Phi công hơi nâng mũi lên và mở cánh tà để đôi cánh có thêm lực nâng.") },
    { icon: "⚠️", title: t("Too much tilt", "Nghiêng quá đà"), body: t("Our lab stops at 14 degrees. Tilt a real wing too far and the smooth air breaks away from it. Then the lift suddenly drops. Pilots call this a stall.", "Phòng thí nghiệm này dừng ở 14 độ. Ngoài đời, nếu cánh nghiêng quá nhiều, luồng khí êm sẽ tách khỏi cánh và lực nâng giảm đột ngột. Phi công gọi đó là thất tốc.") },
  ],
  prove: [
    {
      question: t("A plane slows down to land. How can it keep enough lift?", "Máy bay giảm tốc để hạ cánh. Làm sao để vẫn đủ lực nâng?"),
      choices: [t("Make the wings smaller", "Thu cánh nhỏ lại"), t("Turn off all the lights in the cabin", "Tắt hết đèn trong khoang hành khách"), t("Open the flaps and tilt up a little", "Mở cánh tà và hơi nâng mũi lên")],
      correct: 2,
      why: t("Less speed means less lift, so the wings must turn more air downward.", "Tốc độ giảm thì lực nâng giảm, nên cánh phải đẩy không khí xuống nhiều hơn."),
    },
    {
      question: t("Could this plane fly on the Moon, where there is no air?", "Máy bay này có bay được trên Mặt Trăng, nơi không có không khí, không?"),
      choices: [t("Yes, because everything is lighter there", "Có, vì ở đó mọi vật nhẹ hơn"), t("No, its wings have nothing to push on", "Không, vì cánh chẳng có gì để đẩy"), t("Yes, but only at night", "Có, nhưng chỉ vào ban đêm")],
      correct: 1,
      why: t("Wings work by pushing air. No air means no lift.", "Cánh hoạt động nhờ đẩy không khí. Không có không khí thì không có lực nâng."),
    },
  ],
  badge: t("Lift Expert", "Chuyên gia lực nâng"),
  together: t("Fold a paper plane. Throw it gently, then a bit faster. Then bend the back edges of the wings up a tiny bit. What changes?", "Gấp một máy bay giấy. Ném nhẹ, rồi ném nhanh hơn một chút. Sau đó bẻ mép sau của cánh lên một tí. Có gì thay đổi?"),
  sources: [
    { title: "NASA Glenn: What Is Lift?", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/" },
    { title: "NASA Glenn: Velocity Effects", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/velocity-effects/" },
    { title: "NASA Glenn: Lift Equation", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/" },
    { title: "Wikipedia: Cessna 172", url: "https://en.wikipedia.org/wiki/Cessna_172" },
  ],
});
