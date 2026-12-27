import { defineWonder, t } from "../wonder.ts";

export const phoBrothChemistry = defineWonder({
  slug: "pho-broth-chemistry",
  color: "earth",
  icon: "🍜",
  title: t("The Soup That Turns to Jelly", "Nước phở biến thành thạch"),
  hook: t("Heat and cool a pot of phở broth. It has a wobbly secret!", "Đun nóng rồi làm lạnh nồi nước phở. Nó có một bí mật rung rinh!"),
  guess: {
    question: t("A rich phở broth spends the night in the fridge. What do you find in the morning?", "Nồi nước phở ninh kỹ nằm trong tủ lạnh một đêm. Sáng ra bạn thấy gì?"),
    choices: [t("Wobbly jelly", "Một khối thạch rung rinh"), t("Hard ice", "Một tảng đá cứng"), t("The same runny soup", "Nước vẫn lỏng như cũ")],
    correct: 0,
    why: t("Long cooking pulls gelatin out of the bones. In the cold, gelatin holds the water like jelly.", "Ninh lâu làm gelatin từ xương tan ra. Khi lạnh, gelatin giữ nước lại thành thạch."),
  },
  lab: {
    engine: "particles",
    config: {
      control: { name: t("Broth temperature", "Nhiệt độ nước dùng"), unit: "°C", min: 4, max: 100, step: 1, start: 60 },
      stages: [
        { from: 4, name: t("Jelly! Long strands hold the water still", "Thạch! Các sợi dài giữ nước đứng yên"), look: "packed", color: "#E9C46A" },
        { from: 34, name: t("Silky broth: the strands float freely", "Nước dùng sánh mượt: các sợi trôi tự do"), look: "loose", color: "#E0A458" },
        { from: 85, name: t("Gentle simmer: bones give up gelatin, broth stays clear", "Sôi lăn tăn: xương nhả gelatin, nước vẫn trong"), look: "spread", color: "#D98E3F" },
        { from: 98, name: t("Wild boil: bits break up and turn it cloudy", "Sôi sùng sục: cặn vỡ vụn làm nước đục"), look: "burst", color: "#A68A64" },
      ],
    },
    missions: [
      { text: t("Simmer gently for a clear broth", "Ninh lăn tăn cho nước dùng thật trong"), goal: { kind: "stage", index: 2 } },
      { text: t("Turn the soup into jelly", "Biến nước dùng thành thạch"), goal: { kind: "stage", index: 0 } },
      { text: t("Now melt it with just the heat of your mouth", "Giờ làm thạch tan chỉ bằng hơi ấm trong miệng"), goal: { kind: "between", from: 34, to: 37 } },
    ],
    kids: [
      { text: t("Turn the soup into wobbly jelly", "Biến nước dùng thành thạch rung rinh"), goal: { kind: "stage", index: 0 } },
      { text: t("Simmer it gently and keep it clear", "Ninh lăn tăn cho nước thật trong"), goal: { kind: "stage", index: 2 } },
      { text: t("Warm the jelly until it just melts", "Làm ấm đến khi thạch vừa chớm tan"), goal: { kind: "between", from: 34, to: 42 } },
    ],
    shots: [
      null,
      { value: 10 },
      { value: 37 },
      { value: 100 },
    ],
  },
  story: [
    { icon: "🦴", title: t("Ropes in the bones", "Dây thừng trong xương"), body: t("Bones hold collagen, which is built like tiny twisted ropes. Hours of gentle heat untwist them into long strands of gelatin.", "Xương có collagen, giống những sợi dây thừng tí hon xoắn chặt. Ninh nhỏ lửa nhiều giờ, chúng bung ra thành những sợi gelatin dài.") },
    { icon: "🍮", title: t("A net for water", "Tấm lưới giữ nước"), body: t("As the broth gets cold, the strands tangle into a net that traps water. That's jelly! A real broth needs hours in the fridge to set.", "Khi nước dùng lạnh đi, các sợi rối vào nhau thành tấm lưới giữ nước. Thế là thành thạch! Nước phở thật cần vài giờ trong tủ lạnh mới đông.") },
    { icon: "👅", title: t("It melts on your tongue", "Tan ngay trên lưỡi"), body: t("By about 34 °C this jelly has melted. Your mouth is a little warmer than that. So warm broth feels silky, and cold broth jelly melts on your tongue. (The lab's temperatures are rounded.)", "Đến khoảng 34 °C là loại thạch này tan hết, mà miệng bạn ấm hơn thế một chút. Vì vậy nước dùng ấm thì sánh mượt, còn thạch lạnh thì tan ngay trên lưỡi. (Nhiệt độ trong trò chơi được làm tròn.)") },
    { icon: "🫧", title: t("Slow bubbles, clear soup", "Sôi nhẹ, nước trong"), body: t("A wild boil smashes clumps into tiny bits that make the soup cloudy. Phở cooks keep the bubbles gentle and skim off the foam. Star anise, cinnamon, charred onion and ginger bring the smell.", "Sôi mạnh đánh cặn vỡ thành hạt li ti, làm nước đục. Vì thế người nấu phở để nồi sôi nhẹ và hớt bọt. Hoa hồi, quế, hành và gừng nướng thì tạo mùi thơm.") },
  ],
  prove: [
    {
      question: t("Your cold broth has turned to jelly. How do you get soup again?", "Nước dùng để lạnh đã đông thành thạch. Làm sao để có lại nước dùng?"),
      choices: [t("Add more salt", "Cho thêm muối"), t("Warm it up", "Hâm nóng lên"), t("Make it even colder", "Làm lạnh hơn nữa")],
      correct: 1,
      why: t("Warmth lets the strands drift apart, and the water is free to flow again.", "Hơi ấm làm các sợi rời nhau ra, và nước lại chảy được."),
    },
    {
      question: t("A cook wants phở broth you can see through. What helps?", "Người nấu muốn nước phở trong vắt. Cách nào giúp được?"),
      choices: [t("Boil it as wildly as possible", "Đun sôi thật mạnh"), t("Stir it fast all day", "Khuấy thật nhanh cả ngày"), t("Keep it at a gentle simmer", "Giữ cho nồi sôi lăn tăn")],
      correct: 2,
      why: t("Gentle bubbles don't smash the clumps, so a cook can scoop them out.", "Sôi nhẹ không đánh vỡ cặn, nên người nấu vớt ra được."),
    },
  ],
  badge: t("Broth Scientist", "Nhà khoa học nồi phở"),
  together: t("Ask a grown-up to chill a bowl of rich, long-cooked bone broth overnight. Tip it gently in the morning. Does it wobble? A grown-up can warm it back into soup.", "Nhờ người lớn để một bát nước hầm xương thật đậm trong tủ lạnh qua đêm. Sáng ra, nghiêng nhẹ cái bát. Nó có rung rinh không? Người lớn có thể hâm nóng cho nó lỏng lại."),
  togetherGrownUp: t("Chill a bowl of rich, long-cooked bone broth overnight. Tip it gently in the morning. Does it wobble? Warm it and it turns back into soup. Children: leave the stove to a grown-up.", "Để một bát nước hầm xương thật đậm trong tủ lạnh qua đêm. Sáng ra, nghiêng nhẹ cái bát. Nó có rung rinh không? Hâm nóng thì nó lỏng lại. Trẻ em hãy để người lớn dùng bếp."),
  sources: [
    { title: "America's Test Kitchen: Three Routes to Clear Broth", url: "https://www.americastestkitchen.com/how-tos/13814-three-routes-to-clear-broth" },
    { title: "Kvalifood: Gelatin Gels", url: "https://kvalifood.com/wiki/gelatin-gels/" },
    { title: "America's Test Kitchen: All About Gelatin", url: "https://www.americastestkitchen.com/how-tos/13350-all-about-gelatin" },
    { title: "Food Republic: Why You Should Never Let Pho Broth Boil", url: "https://www.foodrepublic.com/1841601/pho-broth-boil-mistake/" },
  ],
});
