import { defineWonder, t } from "../wonder.ts";

export const howEvolutionWorks = defineWonder({
  slug: "how-evolution-works",
  color: "earth",
  icon: "🦋",
  title: t("Moth Hide-and-Seek", "Bướm đêm chơi trốn tìm"),
  hook: t("Change the forest, and watch the moths change with it.", "Đổi khu rừng, rồi xem đàn bướm đêm đổi theo."),
  guess: {
    question: t("Factory soot turned the trees black. Years later, most moths there were dark. Why?", "Muội than nhà máy nhuộm đen cây. Nhiều năm sau, hầu hết bướm đêm ở đó màu sẫm. Vì sao?"),
    choices: [t("Birds missed the dark ones, so they had more young", "Chim bỏ sót con sẫm nên chúng đẻ nhiều hơn"), t("Each moth changed its color to match the trees", "Từng con tự đổi màu cho giống thân cây"), t("The soot stuck to their wings and painted them", "Muội than bám vào cánh, nhuộm đen chúng")],
    correct: 0,
    why: t("No moth changed color. Dark ones were harder to see, and their young were dark too.", "Chẳng con nào đổi màu cả. Con sẫm khó bị thấy hơn, và con của chúng cũng màu sẫm."),
  },
  lab: {
    engine: "grow",
    config: {
      place: "bark",
      kinds: [
        { icon: "⚪", name: t("Pale moths", "Bướm màu nhạt"), start: 60, color: "#D9D2C0", art: "moth-pale" },
        { icon: "⚫", name: t("Dark moths", "Bướm màu sẫm"), start: 10, color: "#4A4E69", art: "moth-dark" },
        { icon: "🟠", name: t("Bright moths (pretend)", "Bướm sặc sỡ (tưởng tượng)"), start: 5, color: "#F4802A", art: "moth-bright" },
      ],
      environments: [
        { icon: "🌳", name: t("Clean woods, pale bark, birds", "Rừng sạch, vỏ cây nhạt, có chim"), growth: [1.15, 0.7, 0.6] },
        { icon: "🏭", name: t("Sooty woods, black bark, birds", "Rừng đầy muội, vỏ cây đen, có chim"), growth: [0.7, 1.25, 0.6] },
        { icon: "🕊️", name: t("Woods with no birds at all", "Rừng không có con chim nào"), growth: [1.1, 1.1, 1.5] },
      ],
      rounds: 15,
      roundName: t("Year", "Năm"),
    },
    missions: [
      { text: t("Help the dark moths take over", "Giúp bướm sẫm chiếm gần hết khu rừng"), goal: { kind: "share", of: 1, atLeast: 0.9 } },
      { text: t("Find the woods where dark moths vanish", "Tìm khu rừng khiến bướm sẫm biến mất"), goal: { kind: "gone", of: 1 } },
      { text: t("Bright moths lay the most eggs. Let them win!", "Bướm sặc sỡ đẻ nhiều trứng nhất. Hãy giúp chúng thắng!"), goal: { kind: "share", of: 2, atLeast: 0.75 } },
    ],
    kids: [
      { text: t("Help the dark moths win", "Giúp đàn bướm sẫm thắng"), goal: { kind: "share", of: 1, atLeast: 0.7 } },
      { text: t("Make the dark moths disappear", "Làm đàn bướm sẫm biến mất"), goal: { kind: "gone", of: 1 } },
      { text: t("Now let the bright moths win", "Giờ hãy để đàn bướm sặc sỡ thắng"), goal: { kind: "share", of: 2, atLeast: 0.6 } },
    ],
    shots: [
      null,
      { environment: 0, round: 8 },
      { environment: 1, round: 14 },
      { environment: 0, round: 4 },
    ],
  },
  story: [
    { icon: "🎲", title: t("Everyone is a bit different", "Mỗi con mỗi khác"), body: t("In every group of animals, some are paler, faster or bigger. Many of these differences pass from parents to young. New ones appear now and then by chance.", "Trong đàn nào cũng có con nhạt hơn, nhanh hơn hay to hơn. Nhiều nét khác nhau ấy được truyền từ bố mẹ sang con. Thỉnh thoảng lại có nét mới xuất hiện do tình cờ.") },
    { icon: "🐦", title: t("Some leave more young", "Có con để lại nhiều con hơn"), body: t("Birds eat the moths they can see. The hidden ones live and lay eggs. After many years, their color is everywhere. This is natural selection.", "Chim ăn những con bướm nó nhìn thấy. Con nào trốn giỏi thì sống và đẻ trứng. Sau nhiều năm, màu của chúng có ở khắp nơi. Đó là chọn lọc tự nhiên.") },
    { icon: "🏭", title: t("It really happened", "Chuyện có thật"), body: t("Near Manchester in England, dark peppered moths were rare in 1848. By 1895 about 98 of every 100 were dark. Our lab runs faster than real life, and the bright moth is made up.", "Gần Manchester ở nước Anh, năm 1848 bướm sẫm rất hiếm. Đến năm 1895, cứ 100 con thì có khoảng 98 con sẫm. Trò chơi chạy nhanh hơn đời thật, còn bướm sặc sỡ là tưởng tượng.") },
    { icon: "🌤️", title: t("Then it turned around", "Rồi mọi thứ quay ngược"), body: t("When the air got cleaner, pale bark came back, and so did the pale moths. Evolution has no goal. What works depends on the place.", "Khi không khí sạch hơn, vỏ cây nhạt màu trở lại, và bướm nhạt cũng thế. Tiến hóa không có đích đến. Nét nào có lợi còn tùy vào nơi sống.") },
  ],
  prove: [
    {
      question: t("White and brown rabbits live where snow has stopped falling. Which group will probably grow?", "Thỏ trắng và thỏ nâu sống ở nơi tuyết không còn rơi nữa. Nhóm nào chắc sẽ đông lên?"),
      choices: [t("White, because they try so much harder", "Thỏ trắng, vì chúng cố gắng hơn"), t("Brown, because they are harder to spot", "Thỏ nâu, vì chúng khó bị phát hiện"), t("Both, because they turn green", "Cả hai, vì chúng đổi sang màu xanh")],
      correct: 1,
      why: t("On bare ground brown fur hides better, so more brown rabbits live to have young.", "Trên đất trống, lông nâu dễ lẫn hơn, nên nhiều thỏ nâu sống sót để sinh con."),
    },
    {
      question: t("What changes when evolution happens?", "Khi tiến hóa diễn ra, cái gì thay đổi?"),
      choices: [t("One animal, during its life", "Một con vật, trong đời nó"), t("Only the weather", "Chỉ có thời tiết"), t("The group, over many generations", "Cả nhóm, qua nhiều thế hệ")],
      correct: 2,
      why: t("One moth keeps its color for life. The mix of colors in the group is what shifts.", "Một con bướm giữ nguyên màu suốt đời. Tỉ lệ các màu trong cả nhóm mới thay đổi."),
    },
  ],
  badge: t("Moth Watcher", "Nhà quan sát bướm đêm"),
  together: t("Hide 10 bits of green paper and 10 bits of white paper in the grass. Give someone 20 seconds to grab as many as they can. Which color survived? Pick them all up after.", "Giấu 10 mẩu giấy xanh và 10 mẩu giấy trắng trong bãi cỏ. Cho một người 20 giây nhặt thật nhiều. Màu nào sống sót? Chơi xong nhớ nhặt hết nhé."),
  sources: [
    { title: "UC Berkeley Understanding Evolution: Natural selection", url: "https://evolution.berkeley.edu/evolution-101/mechanisms-the-processes-of-evolution/natural-selection/" },
    { title: "UC Berkeley Understanding Evolution: Misconceptions about natural selection", url: "https://evolution.berkeley.edu/evolution-101/mechanisms-the-processes-of-evolution/misconceptions-about-natural-selection/" },
    { title: "Natural History Museum: What is natural selection?", url: "https://www.nhm.ac.uk/discover/what-is-natural-selection.html" },
    { title: "Arizona State University: Peppered moths and natural selection", url: "https://askabiologist.asu.edu/peppered-moths-game/natural-selection.html" },
    { title: "Communications Biology: The survival value of peppered moth camouflage", url: "https://www.nature.com/articles/s42003-018-0126-3" },
    { title: "Nature: The industrial melanism mutation in British peppered moths", url: "https://www.nature.com/articles/nature17951" },
    { title: "EurekAlert: A microRNA solves a mystery of butterfly and moth wing color", url: "https://www.eurekalert.org/news-releases/1067340" },
    { title: "Wikipedia: Peppered moth evolution", url: "https://en.wikipedia.org/wiki/Peppered_moth_evolution" },
    { title: "Wikipedia: Industrial melanism", url: "https://en.wikipedia.org/wiki/Industrial_melanism" },
  ],
});
