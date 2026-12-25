import { defineWonder, t } from "../wonder.ts";

export const howFishSauceIsMade = defineWonder({
  slug: "how-fish-sauce-is-made",
  color: "ember",
  icon: "🐟",
  title: t("The Year-Long Barrel", "Thùng mắm một năm"),
  hook: t("Change the salt, and a different tiny team takes over the barrel.", "Đổi lượng muối, và một đội tí hon khác sẽ chiếm cả thùng."),
  guess: {
    question: t("Fish sauce makers have three baskets of little anchovies. How much salt do they add?", "Người làm nước mắm có ba rổ cá cơm. Họ cho vào bao nhiêu muối?"),
    choices: [t("Just a few small spoonfuls", "Vài thìa"), t("About a whole basket", "Khoảng cả một rổ"), t("None at all", "Không cho chút nào")],
    correct: 1,
    why: t("In Phú Quốc it is about three parts fish to one part salt. That much salt keeps the fish from rotting.", "Ở Phú Quốc, cứ khoảng ba phần cá thì một phần muối. Nhiều muối như thế thì cá mới không bị thối."),
  },
  lab: {
    engine: "grow",
    config: {
      place: "barrel",
      kinds: [
        { icon: "🟢", name: t("Germs that spoil fish", "Vi khuẩn làm cá thối"), start: 70, color: "#7FB069", art: "germ-green" },
        { icon: "🟣", name: t("Germs that can stand some salt", "Vi khuẩn chịu được hơi mặn"), start: 25, color: "#9B72CF", art: "germ-rod" },
        { icon: "🟠", name: t("Salt-loving germs", "Vi khuẩn ưa mặn"), start: 5, color: "#F4802A", art: "germ-cube" },
      ],
      environments: [
        { icon: "🐟", name: t("Fish and no salt", "Cá không có muối"), growth: [1.25, 0.9, 0.5] },
        { icon: "🥄", name: t("Fish and a little salt", "Cá và một ít muối"), growth: [0.75, 1.2, 0.95] },
        { icon: "🧂", name: t("Three parts fish, one part salt", "Ba phần cá, một phần muối"), growth: [0.3, 0.75, 1.25] },
      ],
      rounds: 12,
      roundName: t("Month", "Tháng"),
    },
    missions: [
      { text: t("Find the barrel where the spoiling germs vanish", "Tìm thùng làm vi khuẩn gây thối biến mất"), goal: { kind: "gone", of: 0 } },
      { text: t("Help the germs that stand some salt fill half a barrel", "Giúp nhóm chịu hơi mặn chiếm nửa thùng"), goal: { kind: "share", of: 1, atLeast: 0.5 } },
      { text: t("Fill 95% of a barrel with salt lovers. You will need patience!", "Để nhóm ưa mặn chiếm 95% thùng. Phải kiên nhẫn đấy!"), goal: { kind: "share", of: 2, atLeast: 0.95 } },
    ],
    kids: [
      { text: t("Get rid of the germs that spoil fish", "Đuổi hết vi khuẩn làm cá thối"), goal: { kind: "gone", of: 0 } },
      { text: t("Let salt lovers fill half the barrel", "Để nhóm ưa mặn chiếm nửa thùng"), goal: { kind: "share", of: 2, atLeast: 0.5 } },
      { text: t("Wait until they fill nearly all of it", "Đợi đến khi chúng chiếm gần hết thùng"), goal: { kind: "share", of: 2, atLeast: 0.9 } },
    ],
    shots: [
      null,
      { environment: 2, round: 9 },
      null,
      { environment: 0, round: 8 },
    ],
  },
  story: [
    { icon: "⛵", title: t("It starts at sea", "Bắt đầu từ ngoài khơi"), body: t("In Phú Quốc, anchovies meet the salt while the boat is still at sea. Salt pulls water out of the fish and stops most spoiling germs.", "Ở Phú Quốc, cá cơm được trộn muối ngay trên tàu. Muối rút nước trong cá ra và chặn hầu hết vi khuẩn gây thối.") },
    { icon: "✂️", title: t("Tiny scissors", "Những chiếc kéo tí hon"), body: t("Inside every fish are enzymes. They work like tiny scissors and snip its protein into small, tasty bits. Salt-loving germs help, and they add smells too.", "Trong thân cá có sẵn enzyme. Chúng giống những chiếc kéo tí hon, cắt chất đạm thành mẩu nhỏ rất ngon. Vi khuẩn ưa mặn cũng giúp một tay và tạo thêm mùi thơm.") },
    { icon: "🪵", title: t("Barrels taller than Dad", "Thùng cao hơn cả bố"), body: t("Some wooden barrels are almost 3 meters tall, held tight by rattan hoops. The fish rest there for about a year. Then a plug at the bottom is opened, and the sauce runs out.", "Có thùng gỗ cao gần 3 mét, siết chặt bằng đai mây. Cá nằm trong đó khoảng một năm. Rồi người ta mở nút lù ở đáy cho nước mắm chảy ra.") },
    { icon: "🦠", title: t("About our barrels", "Về mấy cái thùng trong trò chơi"), body: t("The three germ teams are real kinds, but we made up the numbers. In real life, fish with no salt spoils in days, not months.", "Ba nhóm vi khuẩn là có thật, còn các con số thì do trò chơi đặt ra. Ngoài đời, cá không muối hỏng chỉ sau vài ngày chứ không phải vài tháng.") },
  ],
  prove: [
    {
      question: t("Someone wants to save money and uses only a little salt. What will probably happen?", "Có người muốn tiết kiệm nên chỉ cho một ít muối. Chuyện gì dễ xảy ra?"),
      choices: [t("The wrong germs take over", "Vi khuẩn không mong muốn sẽ lấn át"), t("The sauce is ready sooner and just as good", "Nước mắm vừa nhanh vừa ngon y như cũ"), t("The fish swim again", "Cá bơi trở lại")],
      correct: 0,
      why: t("A little salt is not enough to stop them all. Lots of salt lets only salt-loving germs do well.", "Ít muối thì không chặn hết được. Phải thật mặn thì chỉ nhóm ưa mặn mới sống khỏe."),
    },
    {
      question: t("What cuts the fish protein into tasty little bits?", "Thứ gì cắt chất đạm của cá thành mẩu nhỏ ngon lành?"),
      choices: [t("A very sharp knife", "Một con dao thật sắc"), t("Boiling water", "Nước sôi"), t("Enzymes", "Enzim")],
      correct: 2,
      why: t("Enzymes from the fish and from germs do the cutting, slowly, all year long.", "Enzyme có trong cá và của vi khuẩn cắt dần dần, suốt cả năm."),
    },
  ],
  badge: t("Barrel Keeper", "Người giữ thùng mắm"),
  together: t("Put cucumber slices on two plates. Sprinkle salt on one. Wait 20 minutes and compare. Where did the water come from? Then smell and taste one drop of fish sauce.", "Xếp dưa chuột thái lát ra hai đĩa. Rắc muối lên một đĩa. Chờ 20 phút rồi so sánh. Nước ở đâu ra thế nhỉ? Sau đó cùng ngửi và nếm một giọt nước mắm."),
  sources: [
    { title: "Đại biểu Nhân dân: Bên trong những thùng gỗ khổng lồ ở Phú Quốc", url: "https://daibieunhandan.vn/ben-trong-nhung-thung-go-khong-lo-o-phu-quoc-10432411.html" },
    { title: "Food Science & Nutrition: Halophilic bacteria from Vietnamese fish sauce tanks", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7866574" },
    { title: "Bacterial community during fermentation of Chinese fish sauce", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6780869" },
    { title: "VnExpress: Cách nhận diện nước mắm Phú Quốc", url: "https://vnexpress.net/cach-nhan-dien-nuoc-mam-phu-quoc-3438700.html" },
    { title: "Wikipedia: Fish sauce", url: "https://en.wikipedia.org/wiki/Fish_sauce" },
    { title: "Wikipedia: Halotolerance", url: "https://en.wikipedia.org/wiki/Halotolerance" },
  ],
});
