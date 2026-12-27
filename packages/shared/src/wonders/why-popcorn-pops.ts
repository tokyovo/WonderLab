import { defineWonder, t } from "../wonder.ts";

// 180 °C is measured. The 150 °C mark for gooey starch is a rounded guess.
export const whyPopcornPops = defineWonder({
  slug: "why-popcorn-pops",
  color: "ember",
  icon: "🍿",
  title: t("Pop the Kernel", "Hạt ngô nổ bụp"),
  hook: t("How hot must a tiny kernel get before it goes pop?", "Hạt ngô (bắp) bé xíu phải nóng đến đâu mới nổ bụp?"),
  guess: {
    question: t("Water in an open pot boils at 100 °C. When does a popcorn kernel pop?", "Nước trong nồi mở nắp sôi ở 100 °C. Hạt ngô nổ khi nào?"),
    choices: [t("At about 60 °C", "Khoảng 60 °C"), t("At 100 °C, when water boils", "Ở 100 °C, lúc nước sôi"), t("At about 180 °C", "Khoảng 180 °C")],
    correct: 2,
    why: t("The hard shell keeps the steam in. The kernel waits until the push is too strong.", "Lớp vỏ cứng nhốt hơi nước lại. Hạt ngô chờ đến khi sức đẩy quá mạnh mới nổ."),
  },
  lab: {
    engine: "particles",
    config: {
      place: "popcorn",
      control: { name: t("Heat inside the kernel", "Độ nóng trong hạt ngô"), unit: "°C", min: 20, max: 220, step: 5, start: 20 },
      stages: [
        { from: 20, name: t("Hard kernel with a little water inside", "Hạt cứng, bên trong có chút nước"), look: "packed", color: "#E0A030" },
        { from: 100, name: t("No pop! The shell traps the steam", "Chưa nổ! Vỏ nhốt hơi nước lại"), look: "loose", color: "#E8842C" },
        { from: 150, name: t("Soft and gooey inside, and pushing hard", "Bên trong mềm dẻo và đẩy rất mạnh"), look: "spread", color: "#D9502E" },
        { from: 180, name: t("POP! White fluff bursts out", "BỤP! Bỏng trắng bung ra"), look: "burst", color: "#FFF6DC" },
      ],
    },
    missions: [
      { text: t("Stop where water in a pot boils. Did it pop?", "Dừng ở độ nóng làm nước trong nồi sôi. Hạt nổ chưa?"), goal: { kind: "between", from: 95, to: 105 } },
      { text: t("Make the kernel pop", "Làm hạt ngô nổ"), goal: { kind: "stage", index: 3 } },
      { text: t("Find the lowest heat that still pops it", "Tìm độ nóng thấp nhất vẫn làm hạt nổ"), goal: { kind: "between", from: 180, to: 180 } },
    ],
    kids: [
      { text: t("Trap hot steam inside, but don't pop it", "Nhốt hơi nước trong vỏ, đừng để nổ"), goal: { kind: "stage", index: 1 } },
      { text: t("Make it soft inside, just before the pop", "Làm ruột mềm dẻo, ngay trước lúc nổ"), goal: { kind: "stage", index: 2 } },
      { text: t("Heat the kernel until it pops", "Đun nóng đến khi hạt ngô nổ bụp"), goal: { kind: "stage", index: 3 } },
    ],
    shots: [
      null,
      { value: 150 },
      { value: 200 },
      null,
    ],
  },
  story: [
    { icon: "💧", title: t("A secret drop", "Giọt nước bí mật"), body: t("Every good kernel hides a little water. When it heats up, the water wants to turn into steam, and steam needs far more room.", "Mỗi hạt ngô tốt đều giấu một chút nước. Khi nóng lên, nước muốn hóa thành hơi, mà hơi nước cần nhiều chỗ hơn hẳn.") },
    { icon: "🔒", title: t("Locked in", "Bị nhốt chặt"), body: t("The shell is tough and almost sealed. The steam can't get out, so it pushes harder and harder. The starch inside turns soft and gooey.", "Lớp vỏ rất cứng và gần như kín mít. Hơi nước không ra được nên đẩy ngày càng mạnh. Tinh bột bên trong trở nên mềm dẻo.") },
    { icon: "💥", title: t("Inside out", "Lộn trong ra ngoài"), body: t("At about 180 °C the shell breaks. The steam rushes out and puffs the starch into foam. It cools at once into crunchy white popcorn.", "Khoảng 180 °C, lớp vỏ vỡ. Hơi nước ùa ra, thổi phồng tinh bột thành bọt xốp. Bọt nguội ngay, thành bỏng ngô trắng giòn.") },
    { icon: "🌽", title: t("Kernels that never pop", "Những hạt không chịu nổ"), body: t("Some kernels are too dry, or have a tiny crack. The steam is too weak or leaks away, so they stay hard at the bottom of the bowl.", "Có hạt quá khô, có hạt bị nứt nhỏ. Hơi nước quá yếu hoặc rò ra ngoài, nên hạt vẫn cứng trơ dưới đáy bát.") },
  ],
  prove: [
    {
      question: t("A kernel has a tiny crack in its shell. What will probably happen?", "Vỏ hạt ngô có một vết nứt nhỏ. Điều gì dễ xảy ra?"),
      choices: [t("The steam leaks out and it won't pop", "Hơi nước rò ra và hạt không nổ"), t("It pops much louder", "Hạt nổ to hơn nhiều"), t("It grows into a corn plant in the pan", "Hạt mọc thành cây ngô trong chảo")],
      correct: 0,
      why: t("A pop needs trapped steam. A crack lets the steam slip away.", "Muốn nổ, hơi nước phải bị nhốt lại. Vết nứt làm hơi nước thoát mất."),
    },
    {
      question: t("What is the white, fluffy part of popcorn?", "Phần trắng xốp của bỏng ngô là gì?"),
      choices: [t("Steam that has frozen", "Hơi nước đã đông thành đá"), t("Puffed-up starch", "Tinh bột phồng lên"), t("Melted shell", "Vỏ ngô chảy ra")],
      correct: 1,
      why: t("The steam blew the soft starch inside the kernel into a foam, and the foam cooled.", "Hơi nước thổi tinh bột mềm bên trong hạt thành bọt xốp, rồi bọt nguội đi."),
    },
  ],
  badge: t("Pop Master", "Bậc thầy bỏng ngô"),
  together: t("Ask a grown-up to make popcorn with the lid on. Listen together. When do the pops come fastest, and how many kernels never pop?", "Nhờ người lớn rang bỏng ngô và đậy nắp. Cùng lắng nghe. Lúc nào tiếng nổ dồn dập nhất? Bao nhiêu hạt không nổ?"),
  togetherGrownUp: t("Make popcorn with the lid on and listen. When do the pops come fastest, and how many kernels never pop? Children: leave the stove to a grown-up.", "Rang bỏng ngô, đậy nắp và lắng nghe. Lúc nào tiếng nổ dồn dập nhất? Bao nhiêu hạt không nổ? Trẻ em hãy để người lớn dùng bếp."),
  sources: [
    { title: "Scientific American: Explore the Pop in Popcorn", url: "https://www.scientificamerican.com/article/explore-the-pop-in-popcorn/" },
    { title: "Physics Today: Popcorn Gymnastics", url: "https://physicstoday.aip.org/backscatter/popcorn-gymnastics" },
    { title: "Wikipedia: Popcorn", url: "https://en.wikipedia.org/wiki/Popcorn" },
  ],
});
