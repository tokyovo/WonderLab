import { defineWonder, t } from "../wonder.ts";

export const whyWeGetGoosebumps = defineWonder({
  slug: "why-we-get-goosebumps",
  color: "sky",
  icon: "🐈",
  title: t("Puff Up the Fur", "Xù lông lên nào"),
  hook: t("Raise the hairs and build a coat made of air.", "Dựng lông lên và may một chiếc áo bằng không khí."),
  guess: {
    question: t("A cold wind gives you goosebumps. How much do they warm you up?", "Gió lạnh làm bạn nổi da gà. Da gà giúp bạn ấm lên bao nhiêu?"),
    choices: [t("As much as a thick jacket", "Ấm như mặc áo khoác dày"), t("Hardly at all", "Hầu như không ấm thêm"), t("Enough to make you sweat", "Ấm đến toát mồ hôi")],
    correct: 1,
    why: t("The trick needs thick fur. Our body hair is too short and thin to hold much air.", "Mẹo này cần bộ lông dày. Lông trên người ta quá ngắn và mảnh nên giữ được rất ít không khí."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "hair",
      icon: "🐈",
      sliders: [
        { name: t("Hair length", "Độ dài lông"), icon: "📏", unit: "mm", min: 1, max: 40, step: 1, start: 20 },
        { name: t("How far hairs stand up", "Lông dựng lên"), icon: "⬆️", unit: "%", min: 10, max: 100, step: 10, start: 20 },
      ],
      formula: { kind: "product", base: 0.01, factors: [1, 1] },
      output: { name: t("Coat of still air", "Lớp không khí giữ lại"), unit: "mm", digits: 1 },
      bands: [
        { below: 2, name: t("Brrr! Hardly any air is trapped", "Brrr! Gần như không giữ được không khí"), mood: "low" },
        { below: 15, name: t("A thin coat of air", "Áo không khí còn mỏng"), mood: "low" },
        { below: null, name: t("Cosy! A thick coat of air", "Ấm quá! Áo không khí thật dày"), mood: "good" },
      ],
    },
    missions: [
      { text: t("Make a cosy coat of air", "Tạo một chiếc áo không khí ấm áp"), goal: { kind: "band", index: 2 } },
      { text: t("Stay cosy with hair of 20 mm or less", "Vẫn ấm với bộ lông dài nhiều nhất 20 mm"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 20 }] } },
      { text: t("Hairs fully up, yet still cold: make human goosebumps", "Lông dựng hết cỡ mà vẫn lạnh: tạo da gà của người"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 100 }] } },
    ],
    kids: [
      { text: t("Make a cosy coat of air", "Khoác lên một lớp áo không khí thật ấm"), goal: { kind: "band", index: 2 } },
      { text: t("Lose the air and make it shiver", "Để lớp không khí bay mất, lạnh run"), goal: { kind: "band", index: 0 } },
      { text: t("Raise the hairs high, but stay cold", "Cho lông dựng cao mà vẫn lạnh"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 80 }] } },
    ],
    shots: [
      null,
      { values: [40, 100] },
      null,
      { values: [1, 100] },
    ],
  },
  story: [
    { icon: "💪", title: t("A tiny muscle for hairs", "Cơ tí hon kéo lông"), body: t("Tiny muscles sit beside the hairs in your skin. When you are cold, they squeeze. The hair stands up and the skin around it makes a little bump.", "Trong da có những cơ tí hon nằm cạnh sợi lông. Khi bạn lạnh, chúng co lại. Sợi lông dựng lên và da quanh đó nhô thành một nốt nhỏ.") },
    { icon: "🧥", title: t("Air is the real blanket", "Không khí mới là chăn ấm"), body: t("Raised fur traps a thicker layer of still air. Still air keeps heat in. Your puffy jacket works the same way! Our lab uses simple sums to show the idea.", "Lông dựng lên giữ được lớp không khí đứng yên dày hơn. Lớp khí ấy giữ hơi ấm lại. Áo phao của bạn cũng vậy đó! Phòng thí nghiệm này dùng phép tính đơn giản cho dễ hiểu.") },
    { icon: "🙀", title: t("Bigger and scarier", "To hơn, đáng sợ hơn"), body: t("A frightened cat puffs up too. Now it looks bigger, and a dog may think twice.", "Mèo bị dọa cũng xù lông. Trông nó to hơn hẳn, và chú chó có khi phải ngần ngại.") },
    { icon: "🎵", title: t("A leftover from long ago", "Món quà sót lại từ xưa"), body: t("Our ancestors were much hairier. We lost the thick fur but kept the little muscles. Fear or a beautiful song can still set them off.", "Tổ tiên loài người nhiều lông hơn ta nhiều. Bộ lông dày không còn, nhưng các cơ tí hon vẫn ở lại. Nỗi sợ hay một bài hát hay vẫn làm chúng co lên.") },
  ],
  prove: [
    {
      question: t("A cat fluffs its fur in the cold. What keeps the heat in?", "Trời lạnh, mèo xù lông. Thứ gì giữ hơi ấm lại?"),
      choices: [t("Air trapped in the fur", "Không khí nằm trong lông"), t("Fur that makes its own heat", "Bộ lông tự tỏa nhiệt"), t("The wind blowing through", "Gió thổi xuyên qua lông")],
      correct: 0,
      why: t("Fur doesn't make heat. It holds still air, and still air slows heat from leaving.", "Lông không tự sinh nhiệt. Nó giữ không khí đứng yên, nhờ đó hơi ấm thoát ra chậm hơn."),
    },
    {
      question: t("Why don't you get goosebumps on your palms?", "Vì sao lòng bàn tay không nổi da gà?"),
      choices: [t("Palms are always warm", "Lòng bàn tay lúc nào cũng ấm"), t("Palms never feel anything", "Lòng bàn tay không có cảm giác"), t("Palms have no hairs", "Lòng bàn tay không có lông")],
      correct: 2,
      why: t("A goosebump forms around a hair. No hair, no bump!", "Nốt da gà nổi lên quanh sợi lông. Không có lông thì không có da gà!"),
    },
  ],
  badge: t("Fluff Master", "Bậc thầy xù lông"),
  together: t("Put on a puffy jacket or hug a fluffy blanket. Squash it flat, then fluff it up. Which one feels warmer?", "Mặc áo phao hoặc ôm một chiếc chăn bông. Ép cho nó xẹp xuống rồi giũ phồng lên. Lúc nào ấm hơn?"),
  sources: [
    { title: "Scientific American: Why do humans get goosebumps?", url: "https://www.scientificamerican.com/article/why-do-humans-get-goosebu/" },
    { title: "Wikipedia: Goose bumps", url: "https://en.wikipedia.org/wiki/Goose_bumps" },
  ],
});
