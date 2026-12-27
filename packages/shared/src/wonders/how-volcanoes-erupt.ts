import { defineWonder, t } from "../wonder.ts";

export const howVolcanoesErupt = defineWonder({
  slug: "how-volcanoes-erupt",
  color: "ember",
  icon: "🌋",
  title: t("Volcano Mixer", "Bếp trưởng núi lửa"),
  hook: t("Runny or sticky? Mix the magma and see what the volcano does.", "Loãng hay đặc? Pha magma rồi xem núi lửa làm gì."),
  guess: {
    question: t("Two volcanoes hold the same amount of gas. Which one goes boom?", "Hai núi lửa có lượng khí bằng nhau. Núi nào nổ to?"),
    choices: [t("The one with runny magma", "Núi có magma loãng"), t("The one with sticky magma", "Núi có magma đặc quánh"), t("Both, just the same", "Cả hai nổ như nhau")],
    correct: 1,
    why: t("Gas slips out of runny magma easily. Sticky magma traps it, so the push grows and grows.", "Khí dễ thoát ra khỏi magma loãng. Magma đặc quánh giữ khí lại, nên sức đẩy cứ tăng dần."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "volcano",
      icon: "🌋",
      sliders: [
        { name: t("Gas in the magma", "Khí trong magma"), icon: "🫧", unit: "/10", min: 1, max: 10, step: 1, start: 4 },
        { name: t("How sticky the magma is", "Magma đặc quánh cỡ nào"), icon: "🍯", unit: "/10", min: 1, max: 10, step: 1, start: 5 },
      ],
      formula: { kind: "product", base: 1, factors: [1, 1] },
      output: { name: t("Trapped push", "Sức đẩy bị nhốt"), unit: "/100", digits: 0 },
      bands: [
        { below: 15, name: t("Calm: lava pours out in glowing rivers", "Êm: dung nham chảy thành dòng đỏ rực"), mood: "good" },
        { below: 45, name: t("Pop! Blobs of lava jump into the air", "Bụp! Những cục dung nham bắn lên"), mood: "low" },
        { below: null, name: t("Boom! A tall cloud of ash shoots up", "Bùm! Cột tro bụi phun lên cao"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Send a tall ash cloud into the sky", "Phun một cột tro cao lên trời"), goal: { kind: "band", index: 2 } },
      { text: t("Make a boom with gas at 5 or less", "Tạo tiếng bùm khi khí chỉ từ 5 trở xuống"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 5 }] } },
      { text: t("Gas is at 10. Make the lava flow calmly", "Khí ở mức 10. Làm cho dung nham chảy êm"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 10 }] } },
    ],
    kids: [
      { text: t("Let the lava flow out calmly", "Cho dung nham chảy ra êm êm"), goal: { kind: "band", index: 0 } },
      { text: t("Make the volcano go boom!", "Làm núi lửa nổ bùm!"), goal: { kind: "band", index: 2 } },
      { text: t("Use less gas, but still go boom", "Bớt khí đi mà vẫn nổ bùm"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 6 }] } },
    ],
    shots: [
      null,
      { values: [7, 4] },
      { values: [10, 9] },
      { values: [2, 1] },
    ],
  },
  story: [
    { icon: "🔥", title: t("Rock soup", "Món súp bằng đá"), body: t("Deep down it is so hot that some rock melts. Melted rock under the ground is called magma. It is lighter than the solid rock around it, so it creeps upward.", "Sâu dưới lòng đất nóng đến mức một phần đá chảy ra. Đá nóng chảy dưới đất gọi là magma. Magma nhẹ hơn lớp đá rắn xung quanh nên từ từ dâng lên.") },
    { icon: "🥤", title: t("Bubbles do the pushing", "Bọt khí lo việc đẩy"), body: t("Gas hides inside magma, like the gas in a closed soda bottle. Near the top there is less squeeze. Bubbles pop out, swell and push the magma up.", "Khí trốn trong magma, giống khí trong chai nước ngọt đóng kín. Gần mặt đất, sức nén giảm. Bọt khí hiện ra, phình to và đẩy magma lên.") },
    { icon: "🍯", title: t("Soup or honey?", "Như súp hay như mật ong?"), body: t("In runny magma, bubbles escape and lava flows. In sticky magma, bubbles get stuck until everything bursts into ash. Our lab is simple. Real volcanoes can do both, one after the other.", "Trong magma loãng, bọt khí thoát ra và dung nham chảy. Trong magma đặc, bọt khí bị kẹt đến khi tất cả vỡ tung thành tro. Trò chơi này đơn giản thôi. Núi lửa thật có thể lần lượt làm cả hai.") },
    { icon: "🇻🇳", title: t("Lava caves in Vietnam", "Hang núi lửa ở Việt Nam"), body: t("Đắk Nông in Vietnam has long caves made by old lava. The outside of a lava river cooled into a roof. The hot lava inside ran on and left an empty tunnel.", "Lâm Đồng (vùng Đắk Nông cũ) có những hang dài do dung nham thời xưa tạo ra. Mặt ngoài dòng dung nham nguội đi thành mái hang. Phần nóng bên trong chảy tiếp, để lại đường hầm rỗng.") },
  ],
  prove: [
    {
      question: t("A volcano has thin, runny lava. What will you most likely see?", "Một núi lửa có dung nham loãng. Bạn dễ thấy cảnh gì nhất?"),
      choices: [t("Glowing rivers of lava", "Những dòng dung nham đỏ rực"), t("One giant explosion", "Một vụ nổ khổng lồ rung trời"), t("A snowstorm", "Một trận bão tuyết")],
      correct: 0,
      why: t("Gas leaves runny lava without a fight, so the lava pours out.", "Khí thoát khỏi dung nham loãng rất dễ, nên dung nham cứ thế chảy ra."),
    },
    {
      question: t("Why do bubbles grow as magma gets near the surface?", "Vì sao bọt khí lớn lên khi magma gần tới mặt đất?"),
      choices: [t("The Sun starts to warm them", "Mặt Trời sưởi ấm chúng"), t("Rain gets in", "Nước mưa lọt vào"), t("Less rock presses on them", "Ít đá đè lên chúng hơn")],
      correct: 2,
      why: t("It is like opening a soda. When the squeeze drops, gas comes out as bubbles.", "Giống như mở chai nước ngọt. Sức nén giảm thì khí thoát ra thành bọt."),
    },
  ],
  badge: t("Volcano Tamer", "Người hiểu núi lửa"),
  together: t("Put water in one cup and honey in another. With a grown-up, blow gently through a straw into each. Where do bubbles escape more easily? Use a fresh straw each, and don't sip.", "Rót nước vào một cốc, mật ong vào cốc kia. Cùng người lớn thổi nhẹ ống hút vào từng cốc. Ở đâu bọt thoát ra dễ hơn? Mỗi người một ống hút riêng và chỉ thổi, đừng hút nhé."),
  togetherGrownUp: t("Put water in one cup and honey in another. Blow gently through a straw into each. Where do bubbles escape more easily? Use a fresh straw each, and don't sip.", "Rót nước vào một cốc, mật ong vào cốc kia. Thổi nhẹ ống hút vào từng cốc. Ở đâu bọt thoát ra dễ hơn? Mỗi người một ống hút riêng và chỉ thổi, đừng hút nhé."),
  sources: [
    { title: "USGS: The Nature of Volcanoes", url: "https://pubs.usgs.gov/gip/volc/nature.html" },
    { title: "USGS: Types of Volcanic Eruptions", url: "https://pubs.usgs.gov/gip/volc/eruptions.html" },
    { title: "British Geological Survey: How volcanoes form", url: "https://www.bgs.ac.uk/discovering-geology/earth-hazards/volcanoes/how-volcanoes-form-2/" },
    { title: "Vietnam nature conservation agency: Đắk Nông UNESCO Global Geopark", url: "https://en.nbca.gov.vn/cong-vien-dia-chat-toan-cau-unesco-dak-nong/" },
    { title: "Wikipedia: Volcanic gas", url: "https://en.wikipedia.org/wiki/Volcanic_gas" },
    { title: "Wikipedia: Magma", url: "https://en.wikipedia.org/wiki/Magma" },
    { title: "Wikipedia: Prediction of volcanic activity", url: "https://en.wikipedia.org/wiki/Prediction_of_volcanic_activity" },
    { title: "VnExpress International: Southeast Asia's largest volcanic caves", url: "https://e.vnexpress.net/news/travel/places/vietnam-s-well-kept-secret-southeast-asia-s-largest-volcanic-caves-3896756.html" },
  ],
});
