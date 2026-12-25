import { defineWonder, t } from "../wonder.ts";

export const whyDoKnucklesCrack = defineWonder({
  slug: "why-do-knuckles-crack",
  color: "sky",
  icon: "🫧",
  title: t("Pop Goes the Bubble", "Bọt khí kêu “rắc”"),
  hook: t("Can you make a model knuckle pop, then pop again?", "Bạn có làm khớp mô hình kêu “rắc” rồi kêu lần nữa được không?"),
  guess: {
    question: t("A knuckle has just gone pop. You pull it again right away, twice as hard. What happens?", "Khớp ngón tay vừa kêu “rắc”. Kéo lại ngay, mạnh gấp đôi. Chuyện gì xảy ra?"),
    choices: [t("It pops twice as loud", "Nó kêu to gấp đôi"), t("It stays quiet", "Nó im lặng"), t("It pops many times in a row", "Nó kêu liền nhiều tiếng")],
    correct: 1,
    why: t("The gas needs about 20 minutes to be ready again. Until then, no pop.", "Khí cần khoảng 20 phút để sẵn sàng trở lại. Trước lúc đó thì không kêu được."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "joint",
      icon: "🫧",
      sliders: [
        { name: t("Pull on the model joint", "Lực kéo khớp mô hình"), icon: "↔️", unit: "", min: 1, max: 10, step: 1, start: 3 },
        { name: t("Minutes since the last pop", "Số phút từ tiếng “rắc” trước"), icon: "⏱️", unit: "", min: 0, max: 20, step: 1, start: 20 },
      ],
      formula: { kind: "product", base: 0.025, factors: [1, 2] },
      output: { name: t("Bubble power", "Sức tạo bọt khí"), unit: "%", digits: 0 },
      bands: [
        { below: 30, name: t("Quiet. No new bubble", "Im lặng. Chưa có bọt khí mới"), mood: "low" },
        { below: 58, name: t("Stretching... the wet ends still cling", "Căng dần... hai đầu ướt còn bám nhau"), mood: "low" },
        { below: null, name: t("POP! A gas bubble appears", "RẮC! Một bọt khí hiện ra"), mood: "good" },
      ],
    },
    missions: [
      { text: t("Make the model joint pop", "Làm khớp mô hình kêu “rắc”"), goal: { kind: "band", index: 2 } },
      { text: t("Pull with full power, but keep it quiet", "Kéo hết cỡ mà khớp vẫn im lặng"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 10 }] } },
      { text: t("Make it pop with a pull of 6 or less", "Làm khớp kêu với lực kéo nhiều nhất là 6"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 6 }] } },
    ],
    kids: [
      { text: t("Make the pretend joint go pop", "Làm khớp mô hình kêu “rắc”"), goal: { kind: "band", index: 2 } },
      { text: t("Pull hard, but keep it quiet", "Kéo thật mạnh mà khớp vẫn im lặng"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] } },
      { text: t("Find the smallest pull that still pops", "Tìm cú kéo nhẹ nhất vẫn kêu “rắc”"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 6 }] } },
    ],
    shots: [
      null,
      { values: [8, 20] },
      { values: [7, 10] },
      null,
    ],
  },
  story: [
    { icon: "💧", title: t("A bag of slippery juice", "Chiếc túi đựng chất trơn"), body: t("Where two finger bones meet, a small bag holds slippery liquid. Gas hides in the liquid, just like in fizzy water.", "Chỗ hai xương ngón tay gặp nhau có một túi nhỏ chứa chất lỏng trơn. Khí ẩn trong chất lỏng ấy, giống như trong nước có ga.") },
    { icon: "↔️", title: t("More room, less pressure", "Rộng hơn, áp suất giảm"), body: t("Pulling makes more room in the bag. The liquid can't stretch to fill it, so the pressure drops. A gas bubble appears in a flash.", "Khi kéo, trong túi rộng hơn. Chất lỏng không giãn ra để lấp đầy được, nên áp suất giảm xuống. Một bọt khí hiện ra trong nháy mắt.") },
    { icon: "⏱️", title: t("Wait for the gas", "Chờ khí trở lại"), body: t("After a pop, gas slowly mixes back into the liquid. It takes about 20 minutes. The numbers in our lab are a simple model, not a real finger.", "Sau tiếng “rắc”, khí từ từ hòa tan lại vào chất lỏng, mất khoảng 20 phút. Các con số ở đây chỉ là mô hình đơn giản, không phải ngón tay thật.") },
    { icon: "🔬", title: t("Scientists still argue", "Các nhà khoa học còn tranh luận"), body: t("Is the pop the bubble appearing, or partly shrinking? Nobody is sure yet. Studies haven't found that cracking causes arthritis. But never pull hard on fingers, and tell a grown-up if a joint hurts.", "Tiếng kêu đến lúc bọt hiện ra hay lúc nó xẹp bớt? Chưa ai chắc. Các nghiên cứu chưa thấy bẻ ngón tay gây viêm khớp. Nhưng đừng kéo mạnh ngón tay, và nếu khớp bị đau thì báo người lớn nhé.") },
  ],
  prove: [
    {
      question: t("You open fizzy water and bubbles appear. How is that like a knuckle?", "Mở chai nước có ga thì bọt nổi lên. Điều đó giống khớp ngón tay ở chỗ nào?"),
      choices: [t("Both liquids get as hot as boiling soup", "Cả hai chất lỏng đều nóng lên"), t("Both have sugar inside", "Cả hai đều có đường"), t("Pressure drops and gas comes out", "Áp suất giảm và khí thoát ra")],
      correct: 2,
      why: t("Gas stays hidden while the pressure is high. When the pressure drops, bubbles can form.", "Khi áp suất cao, khí nằm ẩn. Khi áp suất giảm, bọt khí hình thành được."),
    },
    {
      question: t("Why won't the same knuckle pop again right away?", "Vì sao cùng một khớp không kêu lại ngay được?"),
      choices: [t("The gas hasn't mixed back in yet", "Khí chưa kịp hòa tan trở lại"), t("The bones have grown longer", "Xương đã dài ra"), t("The bag has lost all its liquid", "Túi đã cạn hết chất lỏng")],
      correct: 0,
      why: t("The joint needs about 20 minutes before a new bubble can pop out.", "Khớp cần khoảng 20 phút thì bọt khí mới lại hình thành được."),
    },
  ],
  badge: t("Bubble Boss", "Trùm bọt khí"),
  together: t("Watch a closed bottle of fizzy water. Open it very slowly together. When do the bubbles show up?", "Cùng nhìn một chai nước có ga còn đóng nắp. Mở nắp thật chậm. Bọt khí hiện ra lúc nào?"),
  sources: [
    { title: "PLOS ONE: Real-Time Visualization of Joint Cavitation", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0119470" },
    { title: "Scientific Reports: A mathematical model of knuckle cracking", url: "https://www.nature.com/articles/s41598-018-22664-4" },
    { title: "Johns Hopkins Arthritis Center: Knuckle Cracking Q&A", url: "https://www.hopkinsarthritis.org/arthritis-news/knuckle-cracking-q-a-from/" },
  ],
});
