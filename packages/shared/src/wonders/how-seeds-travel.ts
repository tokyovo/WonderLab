import { defineWonder, t } from "../wonder.ts";

export const howSeedsTravel = defineWonder({
  slug: "how-seeds-travel",
  color: "forest",
  icon: "🌰",
  title: t("Seed Airport", "Sân bay hạt giống"),
  hook: t("Six seeds want to leave home. Who gets which ride?", "Sáu loại hạt muốn đi xa. Hạt nào đi chuyến nào?"),
  guess: {
    question: t("A wild chilli holds seeds that need a ride. Which traveler is it best suited to?", "Quả ớt dại có hạt cần đi nhờ. Nó hợp với ai nhất?"),
    choices: [t("A mouse", "Chú chuột"), t("The wind", "Cơn gió"), t("A bird", "Chú chim")],
    correct: 2,
    why: t("The burn bothers most mammals, but birds don't feel it. They eat the fruit and drop the seeds far away.", "Vị cay làm hầu hết thú khó chịu, còn chim thì không thấy cay. Chim ăn quả rồi thả hạt ở nơi xa."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Rides the wind", "Đi nhờ gió"), t("Floats on water", "Trôi theo nước"), t("Travels with animals", "Đi cùng con vật"), t("Shoots itself out", "Tự bắn ra")],
      items: [
        { icon: "🌼", name: t("Dandelion", "Bồ công anh"), note: t("Very light, with a ring of soft hairs on top.", "Nhẹ bẫng, trên đầu có chùm lông mềm."), bin: 0 },
        { icon: "🥥", name: t("Wild coconut", "Dừa mọc dại"), note: t("Big, and wrapped in a thick, airy husk. It grows by the beach.", "To, bọc lớp xơ dày và xốp. Cây mọc ngay bãi biển."), bin: 1 },
        { icon: "🌶️", name: t("Wild chilli", "Ớt dại"), note: t("Small, bright red and tasty to anyone who can't feel the burn.", "Nhỏ, đỏ tươi, ngon với ai không thấy cay."), bin: 2 },
        { icon: "🪴", name: t("Garden balsam", "Cây bóng nước"), note: t("Its ripe pod is as tight as a spring. Touch it and see!", "Quả chín căng như lò xo. Chạm thử mà xem!"), bin: 3 },
        { icon: "🦔", name: t("Burr", "Quả ké"), note: t("Covered in tiny hooks that love fur and socks.", "Đầy móc tí hon, rất thích bám lông và tất."), bin: 2 },
        { icon: "🚁", name: t("Dipterocarp fruit", "Quả chò"), note: t("It hangs high in a tall tree and has two long wings.", "Treo trên ngọn cây cao, có hai cánh dài."), bin: 0 },
      ],
    },
    missions: [
      { text: t("Send 4 seeds on the right ride", "Cho 4 loại hạt đi đúng chuyến"), goal: { kind: "right", count: 4 } },
      { text: t("Get all 6 seeds on their way", "Đưa cả 6 loại hạt lên đường"), goal: { kind: "all" } },
      { text: t("Read the clues and get all 6 right on your first check", "Đọc kỹ gợi ý, đúng cả 6 ngay lần kiểm tra đầu tiên"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Give 2 seeds the right ride", "Cho 2 loại hạt đi đúng chuyến"), goal: { kind: "right", count: 2 } },
      { text: t("Send 4 seeds the right way", "Tiễn 4 loại hạt đi đúng đường"), goal: { kind: "right", count: 4 } },
      { text: t("Help every seed find its ride", "Giúp mọi hạt tìm đúng chuyến đi"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, null, null, null, null, null], checks: 1 },
      { slots: [null, null, 2, null, null, null], checks: 1 },
      { slots: [null, null, null, 3, null, null], checks: 1 },
    ],
  },
  story: [
    { icon: "🏡", title: t("Why leave home?", "Sao phải đi xa?"), body: t("Under the parent plant it's dark and crowded. A young plant there has to share sun, water and food from the soil. A seed that travels may find a better spot.", "Dưới gốc cây mẹ vừa tối vừa chật. Cây con ở đó phải chia nhau nắng, nước và chất khoáng. Hạt nào đi xa thì có thể gặp chỗ tốt hơn.") },
    { icon: "🪂", title: t("A secret ring of air", "Vòng không khí bí mật"), body: t("As a dandelion seed falls, a tiny ring of spinning air forms just above its hairs. It helps the seed stay up. Scientists only described it in 2018.", "Khi hạt bồ công anh rơi, một vòng không khí xoáy tí hon hiện ra ngay trên chùm lông. Nó giúp hạt lơ lửng lâu hơn. Mãi đến năm 2018 các nhà khoa học mới mô tả được nó.") },
    { icon: "🐦", title: t("The poop express", "Chuyến tàu phân chim"), body: t("Fruit is a snack with a job. An animal eats it, walks or flies away, and drops the seeds in its poop. Many rainforest trees travel this way.", "Quả ngọt là món quà có nhiệm vụ. Con vật ăn quả, đi hoặc bay chỗ khác, rồi thả hạt ra theo phân. Rất nhiều cây rừng nhiệt đới đi xa bằng cách này.") },
    { icon: "💥", title: t("The dynamite tree", "Cây thuốc nổ"), body: t("The sandbox tree of tropical America has pods that burst with a bang. Its seeds shoot out at up to about 250 km an hour, faster than a car on a highway!", "Cây vông đồng ở châu Mỹ nhiệt đới có quả nổ đánh đoàng. Hạt bắn ra nhanh tới khoảng 250 km một giờ, nhanh hơn ô tô trên đường cao tốc!") },
  ],
  prove: [
    {
      question: t("You find a new seed. It's heavy, floats well and grows beside a river. How does it probably travel?", "Bạn tìm thấy một loại hạt lạ. Nó nặng, nổi tốt, mọc cạnh sông. Chắc nó đi bằng cách nào?"),
      choices: [t("On the water", "Trôi theo nước"), t("On the wind", "Bay theo gió"), t("Stuck to a cat", "Bám vào lông mèo")],
      correct: 0,
      why: t("Its shape and its home are the clues. A floating seed by a river can ride downstream.", "Hình dạng và nơi ở chính là gợi ý. Hạt nổi được ở bờ sông sẽ trôi xuôi dòng."),
    },
    {
      question: t("Why does a dandelion make so many seeds?", "Vì sao bồ công anh làm ra thật nhiều hạt?"),
      choices: [t("So that they keep each other warm", "Để chúng sưởi ấm cho nhau"), t("Most will land in bad places", "Vì phần lớn sẽ rơi vào chỗ xấu"), t("To make the flower heavier", "Để bông hoa nặng hơn")],
      correct: 1,
      why: t("The wind can't aim. With lots of seeds, a few are likely to land somewhere good.", "Gió không biết nhắm. Có nhiều hạt thì may ra vài hạt rơi đúng chỗ tốt."),
    },
  ],
  badge: t("Seed Pilot", "Phi công hạt giống"),
  together: t("After a walk in the grass, check your socks and shoes together. Did any seeds catch a ride? Look at one closely and find its hooks.", "Sau khi đi dạo qua bãi cỏ, cả nhà cùng xem tất và giày. Có hạt nào đi nhờ không? Nhìn thật gần và tìm những cái móc của nó."),
  sources: [
    { title: "Science Learning Hub New Zealand: Seed dispersal", url: "https://www.sciencelearn.org.nz/resources/103-seed-dispersal" },
    { title: "New York Botanical Garden: How do plants disperse their seeds?", url: "https://libanswers.nybg.org/faq/223425" },
    { title: "Nature: A separated vortex ring underlies the flight of the dandelion", url: "https://www.nature.com/articles/s41586-018-0604-2" },
    { title: "Nature: Directed deterrence by capsaicin in chillies", url: "https://www.nature.com/articles/35086653" },
    { title: "Wikipedia: Seed dispersal", url: "https://en.wikipedia.org/wiki/Seed_dispersal" },
    { title: "Wikipedia: Hura crepitans (sandbox tree)", url: "https://en.wikipedia.org/wiki/Hura_crepitans" },
    { title: "Wikipedia: Coconut", url: "https://en.wikipedia.org/wiki/Coconut" },
    { title: "Hura crepitans seed flight study (NSF public access)", url: "https://par.nsf.gov/servlets/purl/10206558" },
  ],
});
