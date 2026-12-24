import { defineWonder, t } from "../wonder.ts";

export const whyDoCatsPurr = defineWonder({
  slug: "why-do-cats-purr",
  color: "ember",
  icon: "🐱",
  title: t("The Secret in the Purr", "Bí mật trong tiếng gừ gừ"),
  hook: t("Tune a cat's voice and find the trick hungry cats use.", "Chỉnh giọng mèo và tìm ra mẹo của những chú mèo đói."),
  guess: {
    question: t("A hungry cat wants breakfast. What may it hide inside its purr?", "Mèo đói muốn ăn sáng. Nó có thể giấu gì trong tiếng gừ gừ?"),
    choices: [t("A deeper, slower rumble", "Tiếng rù rù trầm và chậm hơn"), t("A cry, a bit like a baby's", "Tiếng khóc hơi giống em bé"), t("A tiny bark", "Một tiếng sủa nho nhỏ")],
    correct: 1,
    why: t("Scientists found a higher, cry-like sound inside some hungry purrs. People find it hard to ignore.", "Các nhà khoa học tìm thấy một âm cao như tiếng khóc trong tiếng gừ gừ của vài chú mèo đói. Người nghe khó mà làm ngơ."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "sound",
      rate: { name: t("Vibrations each second", "Số lần rung mỗi giây"), unit: "Hz", min: 20, max: 520, step: 10, start: 60 },
      strength: { name: t("Loudness", "Độ to"), start: 4 },
      landmarks: [
        { from: 20, to: 30, icon: "🐱", name: t("A cat's purr", "Tiếng mèo gừ gừ") },
        { from: 90, to: 250, icon: "🗣️", name: t("Grown-ups talking", "Người lớn nói chuyện") },
        { from: 340, to: 420, icon: "👶", name: t("A cry: a baby, or a hungry cat", "Tiếng khóc: em bé, hoặc mèo đói") },
      ],
    },
    missions: [
      { text: t("Slow down until you find the purr", "Rung chậm lại đến khi gặp tiếng gừ gừ"), goal: { kind: "landmark", index: 0 } },
      { text: t("Now talk like a grown-up", "Giờ hãy nói như người lớn"), goal: { kind: "landmark", index: 1 } },
      { text: t("You're a hungry cat: add a high cry, softly", "Bạn là mèo đói: thêm tiếng khóc cao, thật khẽ"), goal: { kind: "landmark", index: 2, maxStrength: 2 } },
    ],
    kids: [
      { text: t("Purr like a happy cat", "Kêu gừ gừ như chú mèo vui"), goal: { kind: "landmark", index: 0 } },
      { text: t("Cry high, like a baby", "Khóc cao như em bé"), goal: { kind: "landmark", index: 2 } },
      { text: t("Now cry very softly, like a hungry cat", "Giờ khóc thật khẽ, như mèo đói bụng"), goal: { kind: "landmark", index: 2, maxStrength: 2 } },
    ],
    shots: [
      null,
      null,
      { rate: 380, strength: 3 },
      null,
    ],
  },
  story: [
    { icon: "🎚️", title: t("A very low sound", "Âm thanh rất trầm"), body: t("A cat's voice box flutters about 25 times a second. That is much lower than your voice. You can often feel a purr with your hand.", "Thanh quản của mèo rung khoảng 25 lần mỗi giây, trầm hơn giọng bạn nhiều. Áp nhẹ tay lên mình mèo, bạn thường thấy rung rung.") },
    { icon: "🌬️", title: t("In and out", "Hít vào, thở ra"), body: t("Try humming while you breathe in. Tricky! A cat purrs as it breathes in and as it breathes out, so the sound hardly stops.", "Bạn thử vừa hít vào vừa ngân “ưm” xem. Khó nhỉ! Mèo gừ gừ được cả lúc hít vào lẫn thở ra, nên tiếng kêu gần như không ngắt.") },
    { icon: "🥣", title: t("The breakfast trick", "Mẹo đòi ăn sáng"), body: t("Some cats asking for food mix in a cry of about 380 vibrations a second, close to a baby's cry. Even people who never had a cat found those purrs more urgent.", "Vài chú mèo khi đòi ăn trộn thêm một tiếng khóc rung khoảng 380 lần mỗi giây, gần giống tiếng em bé. Cả người chưa từng nuôi mèo cũng thấy tiếng ấy gấp gáp hơn.") },
    { icon: "😿", title: t("Not always happy", "Không phải lúc nào cũng vui"), body: t("Cats purr when they are cosy. They may also purr when hurt or scared. Look at the whole cat, not just the sound. Scientists still study how a purr is made.", "Mèo gừ gừ khi dễ chịu, nhưng có khi cả lúc đau hay sợ. Hãy nhìn cả chú mèo chứ đừng chỉ nghe tiếng. Các nhà khoa học vẫn đang tìm hiểu tiếng gừ gừ được tạo ra thế nào.") },
  ],
  prove: [
    {
      question: t("Which sound has the slowest vibrations?", "Âm thanh nào rung chậm nhất?"),
      choices: [t("A baby's cry", "Tiếng em bé khóc"), t("A grown-up's voice", "Giọng người lớn"), t("A cat's purr", "Tiếng mèo gừ gừ")],
      correct: 2,
      why: t("A purr flutters about 25 times a second. Slow vibrations make low sounds.", "Tiếng gừ gừ rung khoảng 25 lần mỗi giây. Rung chậm thì âm trầm."),
    },
    {
      question: t("A cat at the vet is hiding and purring. What could that mean?", "Ở phòng khám thú y, một chú mèo vừa trốn vừa gừ gừ. Điều đó có thể nghĩa là gì?"),
      choices: [t("It may be scared", "Có thể nó đang sợ"), t("It must be very happy", "Chắc chắn nó rất vui"), t("It has turned into a kitten", "Nó đã biến thành mèo con")],
      correct: 0,
      why: t("Cats also purr when they are frightened or hurt. The hiding is a clue.", "Mèo cũng gừ gừ khi sợ hay đau. Việc nó trốn là một manh mối."),
    },
  ],
  badge: t("Purr Translator", "Phiên dịch viên tiếng mèo"),
  together: t("Put your fingers on your throat and hum as low as you can, then as high as you can. Which one buzzes more?", "Đặt ngón tay lên cổ rồi ngân thật trầm, sau đó ngân thật cao. Lúc nào bạn thấy cổ rung nhiều hơn?"),
  sources: [
    { title: "National Geographic: A cry embedded in a purr", url: "https://www.nationalgeographic.com/science/article/cats-manipulate-their-owners-with-a-cry-embedded-in-a-purr" },
    { title: "University of Sussex: Communicating with cats and dogs", url: "https://www.sussex.ac.uk/research/labs/mammal-communication-and-cognition/research/cats-and-dogs-communication" },
    { title: "Scientific American: Why do cats purr?", url: "https://www.scientificamerican.com/article/why-do-cats-purr/" },
    { title: "Wikipedia: Voice frequency", url: "https://en.wikipedia.org/wiki/Voice_frequency" },
  ],
});
