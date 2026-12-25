import { defineWonder, t } from "../wonder.ts";

export const whyDinosaursDisappeared = defineWonder({
  slug: "why-dinosaurs-disappeared",
  color: "ember",
  icon: "🦖",
  title: t("The Longest Bad Day", "Ngày tồi tệ nhất"),
  hook: t("One rock hit one place. How did it reach dinosaurs everywhere?", "Tảng đá chỉ rơi một chỗ. Sao khủng long khắp nơi đều gặp nạn?"),
  guess: {
    question: t("Some dinosaurs never disappeared. Which of these is a living dinosaur?", "Có những khủng long chưa hề biến mất. Con nào sau đây là khủng long còn sống?"),
    choices: [t("A crocodile", "Cá sấu"), t("A sea turtle", "Rùa biển"), t("A hen", "Gà mái")],
    correct: 2,
    why: t("Birds are dinosaurs! Crocodiles and turtles are reptiles from other branches of the family tree.", "Chim chính là khủng long! Cá sấu và rùa là bò sát thuộc những nhánh khác."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("66 million years ago", "66 triệu năm trước"),
      last: t("The world after", "Thế giới về sau"),
      items: [
        { icon: "☄️", name: t("A giant rock hits", "Tảng đá khổng lồ lao xuống"), note: t("An asteroid 10 to 15 km wide strikes what is now Mexico.", "Một tiểu hành tinh rộng 10 đến 15 km đâm vào vùng nay là Mexico.") },
        { icon: "🌋", name: t("Dust and soot fly up", "Bụi và muội bay lên"), note: t("The blast throws them so high that they spread around the world.", "Vụ nổ hất chúng lên cao đến mức lan khắp thế giới.") },
        { icon: "🌑", name: t("Days turn dim and cold", "Ngày trở nên tối và lạnh"), note: t("Something in the sky is blocking the Sun.", "Có thứ gì đó trên trời đang che Mặt Trời.") },
        { icon: "🥀", name: t("Plants stop growing", "Cây cối ngừng lớn"), note: t("Leaves can't make sugar without enough light.", "Thiếu ánh sáng, lá không làm ra đường được.") },
        { icon: "🦕", name: t("Big animals go hungry", "Các con vật to bị đói"), note: t("Plant eaters run out of leaves. Then hunters run out of plant eaters.", "Loài ăn cỏ hết lá để ăn. Rồi loài ăn thịt hết con mồi.") },
        { icon: "🐦", name: t("Some small birds pull through", "Vài loài chim nhỏ vượt qua"), note: t("They need little food, and the world slowly turns green again.", "Chúng cần ít thức ăn, và thế giới dần xanh trở lại.") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Line up all 6 dominoes", "Xếp đúng cả 6 quân domino"), goal: { kind: "all" } },
      { text: t("Ask \"what caused this?\" and get all 6 in one check", "Tự hỏi “vì đâu mà thế?” và xếp đúng cả 6 chỉ với một lần kiểm tra"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Put 2 cards in the right spot", "Đặt đúng chỗ 2 thẻ"), goal: { kind: "right", count: 2 } },
      { text: t("Get 4 cards in the right spot", "Đặt đúng chỗ 4 thẻ"), goal: { kind: "right", count: 4 } },
      { text: t("Tell it all, from rock to bird", "Kể hết chuyện, từ tảng đá đến chú chim"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, 2, 3, 4, 5], checks: 1 },
      null,
      { slots: [0, null, null, null, null, null], checks: 1 },
    ],
  },
  story: [
    { icon: "🍽️", title: t("Hunger went around the world", "Cơn đói lan khắp thế giới"), body: t("The blast was terrible nearby. Far away, the big trouble was darkness and cold. No light, no plants. No plants, no lunch.", "Gần nơi va chạm, vụ nổ thật khủng khiếp. Còn ở xa, tai họa lớn là bóng tối và giá lạnh. Không có nắng thì không có cây. Không có cây thì không có bữa trưa.") },
    { icon: "🐔", title: t("Who really disappeared?", "Ai thật sự biến mất?"), body: t("All dinosaurs that weren't birds died out, such as T. rex and Triceratops. Many birds died out too, but some lived. Today there are at least 11,000 kinds of birds.", "Mọi khủng long không phải chim đều tuyệt chủng, như T. rex và Triceratops. Nhiều loài chim cũng mất theo, nhưng một số sống sót. Ngày nay có ít nhất 11.000 loài chim.") },
    { icon: "🦴", title: t("Not every giant was a dinosaur", "Không phải con khổng lồ nào cũng là khủng long"), body: t("Flying pterosaurs and big sea reptiles died out then too, but they weren't dinosaurs. In all, about three of every four kinds of animals and plants were lost.", "Thằn lằn bay và các bò sát biển to lớn cũng biến mất khi ấy, nhưng chúng không phải khủng long. Tính chung, cứ bốn loài động vật và thực vật thì mất khoảng ba.") },
    { icon: "🔎", title: t("Clues in the clay", "Manh mối trong lớp đất sét"), body: t("A thin layer of clay found around the world is rich in iridium, a metal common in space rocks. Its age matches a giant hidden crater in Mexico.", "Một lớp đất sét mỏng có ở khắp thế giới chứa nhiều iridium, kim loại hay gặp trong đá vũ trụ. Tuổi của nó khớp với một hố khổng lồ bị vùi kín ở Mexico.") },
  ],
  prove: [
    {
      question: t("A dinosaur lived very far from the crash. What was its biggest problem?", "Một con khủng long sống rất xa nơi va chạm. Vấn đề lớn nhất của nó là gì?"),
      choices: [t("Dark, cold months with little food", "Tối, lạnh và thiếu ăn"), t("The rock landing on its head", "Tảng đá rơi trúng đầu"), t("Too many birds in the sky", "Quá nhiều chim trên trời")],
      correct: 0,
      why: t("Dust and soot spread everywhere and dimmed the Sun, so food ran short far from the crash.", "Bụi và muội lan khắp nơi, che bớt Mặt Trời suốt nhiều tháng, nên ở rất xa thức ăn cũng cạn dần."),
    },
    {
      question: t("Which sentence is exactly right?", "Câu nào đúng hoàn toàn?"),
      choices: [t("Every dinosaur died out", "Mọi khủng long đều tuyệt chủng"), t("All dinosaurs except some birds died out", "Khủng long tuyệt chủng, trừ một số loài chim"), t("Pterosaurs are dinosaurs that lived", "Thằn lằn bay là loài khủng long sống sót")],
      correct: 1,
      why: t("Birds are the one group of dinosaurs that made it. Pterosaurs were not dinosaurs, and they are gone.", "Chim là nhóm khủng long duy nhất vượt qua được. Thằn lằn bay không phải khủng long, và đã tuyệt chủng."),
    },
  ],
  badge: t("Dino Detective", "Thám tử khủng long"),
  together: t("Watch a chicken or a pigeon walk. Look at its feet, its scaly legs and the way it stands. Which dinosaur does it remind you of?", "Cùng quan sát một con gà hay bồ câu đi lại. Nhìn bàn chân, cẳng chân có vảy và dáng đứng của nó. Nó làm bạn nhớ đến khủng long nào?"),
  sources: [
    { title: "Natural History Museum: How an asteroid ended the age of the dinosaurs", url: "https://www.nhm.ac.uk/discover/how-an-asteroid-caused-extinction-of-dinosaurs.html" },
    { title: "Natural History Museum: Why are birds the only surviving dinosaurs?", url: "https://www.nhm.ac.uk/discover/why-are-birds-the-only-surviving-dinosaurs.html" },
    { title: "UC Museum of Paleontology: The K-T extinction", url: "https://ucmp.berkeley.edu/education/events/cowen1b.html" },
    { title: "Nature: The Mesozoic terminated in boreal spring", url: "https://www.nature.com/articles/s41586-022-04446-1" },
    { title: "Nature Geoscience: Chicxulub impact winter sustained by fine silicate dust", url: "https://www.nature.com/articles/s41561-023-01290-4" },
    { title: "Wikipedia: Cretaceous–Paleogene extinction event", url: "https://en.wikipedia.org/wiki/Cretaceous%E2%80%93Paleogene_extinction_event" },
  ],
});
