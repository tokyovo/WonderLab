import { defineWonder, t } from "../wonder.ts";

// One second of waggling is roughly one kilometre for the western honey bee.
// The dance angle does not change the distance, so its factor is 0.
const straightUp = { slider: 1, min: 0, max: 0 } as const;

export const whyBeesDance = defineWonder({
  slug: "why-bees-dance",
  color: "ember",
  icon: "🐝",
  title: t("Dance Me a Map", "Điệu nhảy chỉ đường"),
  hook: t("Be a bee. Tell your sisters where the flowers are, without a word.", "Hãy làm một cô ong và chỉ cho chị em chỗ có hoa mà không nói lời nào."),
  guess: {
    question: t("It is dark inside the hive. A bee dances straight up the wall of honeycomb. What is she saying?", "Trong tổ tối om. Một cô ong nhảy thẳng lên trên vách tổ. Cô đang nói gì?"),
    choices: [t("“The flowers are up in a tree”", "“Hoa ở tít trên ngọn cây cao”"), t("“I'm happy to be home”", "“Về nhà vui quá”"), t("“Fly toward the Sun”", "“Hãy bay về phía Mặt Trời”")],
    correct: 2,
    why: t("Inside the hive, “up” stands for “toward the Sun”. The bees outside then follow the real Sun.", "Trong tổ, “lên trên” có nghĩa là “về phía Mặt Trời”. Ra ngoài, ong sẽ nhìn Mặt Trời thật để bay."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "bee",
      icon: "🐝",
      sliders: [
        { name: t("How long you waggle", "Lắc mình trong bao lâu"), icon: "⏱️", unit: "s", min: 0.5, max: 5, step: 0.5, start: 0.5 },
        { name: t("Turn from straight up: + right, − left", "Góc lệch so với hướng lên: + phải, − trái"), icon: "🧭", unit: "°", min: -165, max: 180, step: 15, start: -45 },
      ],
      formula: { kind: "sum", base: 0, factors: [1000, 0] },
      output: { name: t("Your sisters will fly", "Các chị em sẽ bay"), unit: "m", digits: 0 },
      bands: [
        { below: 900, name: t("A short trip", "Một chuyến ngắn"), mood: "low" },
        { below: 3100, name: t("A good long trip for nectar", "Chuyến đi lấy mật khá xa"), mood: "good" },
        { below: null, name: t("Very far! The flowers had better be sweet", "Xa lắm! Hoa phải thật ngọt mới đáng đi"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Longan flowers: 1 km away, straight toward the Sun", "Hoa nhãn: cách 1 km, thẳng về phía Mặt Trời"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 1, max: 1 }, straightUp] } },
      { text: t("Lychee flowers: 2 km away, a quarter turn right of the Sun", "Hoa vải: cách 2 km, lệch phải một góc vuông so với Mặt Trời"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 2, max: 2 }, { slider: 1, min: 90, max: 90 }] } },
      { text: t("Coffee flowers: 3 km away, with the Sun right behind you", "Hoa cà phê: cách 3 km, bay sao cho Mặt Trời ở ngay sau lưng"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 3, max: 3 }, { slider: 1, min: 180, max: 180 }] } },
    ],
    kids: [
      { text: t("Send bees on a good trip toward the Sun", "Rủ ong bay khá xa về phía Mặt Trời"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: -15, max: 15 }] } },
      { text: t("Now dance to the right for a good trip", "Giờ múa sang phải, rủ ong bay khá xa"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 60, max: 120 }] } },
      { text: t("Dance to the left. Send them very far!", "Múa sang trái, rủ ong bay thật xa!"), goal: { kind: "band", index: 2, where: [{ slider: 1, min: -120, max: -60 }] } },
    ],
    shots: [
      null,
      { values: [1, -45] },
      null,
      null,
    ],
  },
  story: [
    { icon: "8️⃣", title: t("A dance shaped like an 8", "Điệu nhảy hình số 8"), body: t("The bee runs forward, shaking her tail and buzzing. She circles back and runs again. The shaking part is the message. Longer shaking means farther flowers.", "Cô ong chạy tới, vừa lắc bụng vừa vo ve. Rồi cô vòng lại và chạy tiếp. Đoạn lắc chính là lời nhắn. Lắc càng lâu, hoa càng xa.") },
    { icon: "⏱️", title: t("One second, one kilometer", "Một giây, một kilômét"), body: t("For the western honey bee, one second of waggling means about one kilometer. For flowers very near the hive, the bee just runs in little circles: “Look close to home!”", "Với ong mật phương Tây, lắc một giây nghĩa là khoảng một kilômét. Nếu hoa ở ngay gần tổ, ong chỉ chạy thành vòng tròn nhỏ: “Tìm quanh nhà nhé!”") },
    { icon: "👃", title: t("Smell finishes the job", "Mùi hương dẫn nốt đường"), body: t("The dance brings bees to the right area, not to one flower. The dancer carries the flower's smell, and she shares a taste. Then noses do the rest.", "Điệu nhảy đưa ong đến đúng khu vực, chứ không đến tận từng bông. Cô ong nhảy mang theo mùi hoa và cho chị em nếm thử mật. Đến nơi, ong tìm theo mùi.") },
    { icon: "🎓", title: t("Dance school", "Trường dạy nhảy"), body: t("Young bees follow older dancers before they try. Scientists raised bees with no teacher. Those bees still danced, but they made more mistakes.", "Ong trẻ đi theo các cô ong lớn trước khi tự nhảy. Các nhà khoa học thử nuôi ong không có cô giáo. Chúng vẫn nhảy, nhưng sai nhiều hơn.") },
  ],
  prove: [
    {
      question: t("The flowers have not moved, but it is now afternoon. What must the bee change?", "Hoa vẫn ở chỗ cũ, nhưng giờ đã sang chiều. Cô ong phải đổi điều gì?"),
      choices: [t("The angle of her dance", "Góc của điệu nhảy"), t("How long she waggles", "Thời gian lắc mình"), t("Nothing at all", "Không đổi gì cả")],
      correct: 0,
      why: t("The angle is measured from the Sun, and the Sun has moved across the sky.", "Góc được tính từ Mặt Trời, mà Mặt Trời đã dời chỗ trên bầu trời."),
    },
    {
      question: t("Bee A waggles for 1 second, Bee B for 4 seconds. What do you know?", "Ong A lắc 1 giây, ong B lắc 4 giây. Bạn biết được gì?"),
      choices: [t("Bee B is more tired", "Ong B mệt hơn"), t("Bee B's flowers are farther away", "Hoa của ong B ở xa hơn"), t("Bee B's flowers are taller", "Hoa của ong B cao hơn")],
      correct: 1,
      why: t("A longer waggle run points to a longer flight.", "Đoạn lắc càng dài thì đường bay càng dài."),
    },
  ],
  badge: t("Bee Navigator", "Hoa tiêu nhà ong"),
  together: t("Hide a snack. Agree that one waggle means one step and “up” means the window. Dance the way! Can your partner find it?", "Giấu một món ăn vặt. Quy ước: mỗi lần lắc là một bước, “lên trên” là hướng cửa sổ. Hãy nhảy để chỉ đường! Người kia có tìm ra không?"),
  sources: [
    { title: "NC State Extension: The Honey Bee Dance Language", url: "https://content.ces.ncsu.edu/honey-bee-dance-language" },
    { title: "University of Sussex: The Honey Bee Dance Language", url: "https://www.sussex.ac.uk/lasi/documents/pamphlet-dancelanguage-a4-1page-2011.pdf" },
    { title: "Arizona State University: Bee dances", url: "https://askabiologist.asu.edu/bee-dance-game/introduction.html" },
    { title: "UC San Diego: Learning in the bee's waggle dance", url: "https://today.ucsd.edu/story/complex-learned-social-behavior-discovered-in-bees-waggle-dance" },
    { title: "Wikipedia: Waggle dance", url: "https://en.wikipedia.org/wiki/Waggle_dance" },
  ],
});
