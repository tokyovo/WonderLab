import { defineWonder, t } from "../wonder.ts";

export const whyTheSunShines = defineWonder({
  slug: "why-the-sun-shines",
  color: "ember",
  icon: "☀️",
  title: t("Switch On a Star", "Bật sáng một ngôi sao"),
  hook: t("Cook gas in a magic pot until it lights up like the Sun!", "Nấu khí trong chiếc nồi thần đến khi nó sáng như Mặt Trời!"),
  guess: {
    question: t("What keeps the Sun shining?", "Điều gì giúp Mặt Trời sáng mãi?"),
    choices: [t("It burns like a giant campfire", "Nó cháy như đống lửa khổng lồ"), t("Tiny bits of hydrogen join together", "Những hạt hydrogen tí hon ghép lại với nhau"), t("It is full of hot lava", "Bên trong nó đầy dung nham nóng")],
    correct: 1,
    why: t("There is no fire on the Sun. Deep inside, hydrogen pieces join to make helium and let out energy.", "Mặt Trời không hề có lửa. Sâu bên trong, các hạt hydrogen ghép thành helium và tỏa ra năng lượng."),
  },
  lab: {
    engine: "particles",
    config: {
      place: "star",
      control: { name: t("Heat in the center (M = million)", "Nhiệt độ ở tâm (M = triệu)"), unit: "M°C", min: 0, max: 20, step: 0.5, start: 0 },
      stages: [
        { from: 0, name: t("A cool cloud of gas, dark and calm", "Đám mây khí nguội, tối và yên"), look: "loose", color: "#7B8CDE" },
        { from: 0.5, name: t("Hot! Bare bits race about but push each other away", "Nóng! Các hạt lao vun vút nhưng cứ đẩy nhau ra"), look: "spread", color: "#F4845F" },
        { from: 7, name: t("A few bits hit hard enough to join: first sparks", "Vài hạt đâm đủ mạnh để ghép lại: những tia đầu tiên"), look: "spread", color: "#F9A03F" },
        { from: 15, name: t("Like the Sun's center: a star is shining!", "Nóng như tâm Mặt Trời: ngôi sao tỏa sáng!"), look: "burst", color: "#FFD93D" },
      ],
    },
    missions: [
      { text: t("Heat the gas until the first few bits join", "Nung nóng đến khi vài hạt đầu tiên ghép lại"), goal: { kind: "stage", index: 2 } },
      { text: t("Make it as hot as the Sun's center", "Nung nóng bằng tâm Mặt Trời"), goal: { kind: "between", from: 15, to: 16 } },
      { text: t("Find the lowest heat that starts the first sparks", "Tìm mức nóng thấp nhất làm lóe những tia đầu tiên"), goal: { kind: "between", from: 7, to: 7.5 } },
    ],
    kids: [
      { text: t("Keep it hot, but let no bits join", "Giữ thật nóng mà không hạt nào ghép lại"), goal: { kind: "between", from: 3, to: 6.5 } },
      { text: t("Heat the gas until first sparks fly", "Nung khí đến khi lóe những tia đầu tiên"), goal: { kind: "stage", index: 2 } },
      { text: t("Light up a shining star", "Thắp sáng một ngôi sao"), goal: { kind: "stage", index: 3 } },
    ],
    shots: [
      null,
      null,
      { value: 16 },
      null,
    ],
  },
  story: [
    { icon: "🧲", title: t("They push apart", "Chúng đẩy nhau ra"), body: t("The bare pieces of hydrogen are called protons. They push each other away. Only when it is very hot do they crash fast enough to join.", "Hạt trần của hydrogen gọi là proton. Các proton luôn đẩy nhau ra. Phải nóng kinh khủng thì chúng mới lao vào nhau đủ nhanh để ghép lại.") },
    { icon: "🏋️", title: t("The big squeeze", "Cú ép khổng lồ"), body: t("Our lab only changes heat, and its numbers are simplified. A real star needs a crowd too. The Sun is so heavy that its gravity squeezes the center hot and tight.", "Trò chơi chỉ thay đổi độ nóng, và các con số đã được làm đơn giản. Ngôi sao thật còn cần các hạt chen chúc nhau. Mặt Trời nặng đến mức trọng lực tự ép phần tâm vừa nóng vừa chặt.") },
    { icon: "⚖️", title: t("A little goes missing", "Mất đi một chút"), body: t("The new helium weighs a tiny bit less than the hydrogen that made it. The missing part turns into energy. That energy warms your face today.", "Helium mới tạo ra nhẹ hơn số hydrogen ban đầu một chút xíu. Phần mất đi đã biến thành năng lượng. Chính năng lượng đó sưởi ấm má bạn hôm nay.") },
    { icon: "🐢", title: t("A slow way out", "Đường ra thật chậm"), body: t("Energy bounces about inside the Sun for something like 170,000 years. Once it leaves as light, it reaches us in only about 8 minutes.", "Năng lượng nảy qua nảy lại trong lòng Mặt Trời chừng 170.000 năm. Khi đã thoát ra thành ánh sáng, nó chỉ mất khoảng 8 phút để đến với ta.") },
  ],
  prove: [
    {
      question: t("Jupiter is a big ball of hydrogen too. Why doesn't it shine like a star?", "Sao Mộc cũng là quả cầu lớn chứa hydrogen. Sao nó không sáng như ngôi sao?"),
      choices: [t("It is too far from the Sun", "Nó ở quá xa Mặt Trời"), t("Its clouds hide the light", "Mây của nó che mất ánh sáng"), t("It is too small to squeeze its center enough", "Nó quá nhỏ nên không ép đủ chặt phần tâm")],
      correct: 2,
      why: t("It would take almost 1,000 Jupiters to fill the Sun. Less stuff means a weaker squeeze.", "Phải gần 1.000 Sao Mộc mới lấp đầy Mặt Trời. Ít vật chất hơn thì sức ép yếu hơn."),
    },
    {
      question: t("Will the Sun run out of hydrogen soon?", "Mặt Trời có sắp hết hydrogen không?"),
      choices: [t("No, it has about 5 billion years left", "Không, còn khoảng 5 tỉ năm nữa"), t("Yes, in about 100 years", "Có, khoảng 100 năm nữa"), t("It can never run out", "Nó không bao giờ hết")],
      correct: 0,
      why: t("The Sun is a little less than halfway through its life.", "Mặt Trời mới sống chưa đến nửa đời mình."),
    },
  ],
  badge: t("Star Lighter", "Người thắp sao"),
  together: t("Squeeze a fresh snowball or a ball of rice in your hands. Pressing from all sides packs it tight. Gravity presses on the Sun's center like that.", "Cùng nắm một nắm cơm nguội thật chặt. Ép từ mọi phía làm hạt cơm dính sát nhau. Trọng lực cũng ép vào tâm Mặt Trời như vậy."),
  sources: [
    { title: "NASA: Sun Facts", url: "https://science.nasa.gov/sun/facts/" },
    { title: "NASA Space Place: Where Does the Sun's Energy Come From?", url: "https://spaceplace.nasa.gov/sun-heat/en/" },
    { title: "US Department of Energy: Fusion Reactions", url: "https://www.energy.gov/science/doe-explainsnuclear-fusion-reactions" },
    { title: "Wikipedia: Solar core", url: "https://en.wikipedia.org/wiki/Solar_core" },
    { title: "Wikipedia: Proton–proton chain", url: "https://en.wikipedia.org/wiki/Proton%E2%80%93proton_chain" },
  ],
});
