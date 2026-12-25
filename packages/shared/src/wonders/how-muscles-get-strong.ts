import { defineWonder, t } from "../wonder.ts";

export const howMusclesGetStrong = defineWonder({
  slug: "how-muscles-get-strong",
  color: "forest",
  icon: "💪",
  title: t("Wake Up the Muscle Teams", "Đánh thức các đội cơ"),
  hook: t("Lift a heavy box without changing the muscle at all.", "Nhấc một thùng nặng mà không cần đổi bắp cơ chút nào."),
  guess: {
    question: t("A child practices monkey bars for two months and gets stronger. What changed most?", "Một bạn nhỏ tập đu xà hai tháng và khỏe hơn. Điều gì thay đổi nhiều nhất?"),
    choices: [t("Many new muscles grew", "Mọc thêm nhiều cơ mới"), t("The bones got lighter, like a bird's", "Xương nhẹ đi như xương chim"), t("Brain and muscles learned to team up", "Não và cơ học cách phối hợp")],
    correct: 2,
    why: t("Before the teen years, children get stronger mostly because their nerves learn to call more muscle at the right time.", "Trước tuổi dậy thì, trẻ khỏe lên chủ yếu vì dây thần kinh học được cách gọi nhiều cơ hơn, đúng lúc hơn."),
  },
  lab: {
    engine: "tune",
    // The pull score is a game number: share of motor units called x fiber size, 100 = everything at size 100.
    config: {
      scene: "muscle",
      icon: "💪",
      sliders: [
        { name: t("Muscle teams your brain wakes", "Số đội cơ não đánh thức"), icon: "🧠", unit: "%", min: 10, max: 100, step: 10, start: 40 },
        { name: t("Size of each tiny fiber", "Độ dày mỗi sợi cơ tí hon"), icon: "🧵", unit: "", min: 80, max: 140, step: 10, start: 100 },
      ],
      formula: { kind: "product", base: 0.01, factors: [1, 1] },
      output: { name: t("Pull score (game points)", "Điểm sức kéo (điểm trò chơi)"), unit: "", digits: 0 },
      bands: [
        { below: 30, name: t("Gentle: holds an egg", "Nhẹ nhàng: cầm quả trứng"), mood: "low" },
        { below: 70, name: t("Steady: carries a school bag", "Vững vàng: xách cặp sách"), mood: "good" },
        { below: null, name: t("Mighty: lifts a heavy box", "Mạnh mẽ: nhấc thùng nặng"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Lift the heavy box with fibers of 100 or thinner", "Nhấc thùng nặng bằng sợi cơ dày không quá 100"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 100 }] } },
      { text: t("Lift the box with the thinnest fibers (80)", "Nhấc thùng bằng những sợi cơ mảnh nhất (80)"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 80 }] } },
      { text: t("Hold an egg gently with the thickest fibers (140)", "Cầm trứng thật nhẹ bằng những sợi cơ dày nhất (140)"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 140 }] } },
    ],
    kids: [
      { text: t("Hold an egg very, very gently", "Cầm quả trứng thật nhẹ nhàng"), goal: { kind: "band", index: 0 } },
      { text: t("Lift the big, heavy box", "Nhấc chiếc thùng to và nặng"), goal: { kind: "band", index: 2 } },
      { text: t("Lift the box with thin muscle threads", "Nhấc thùng bằng những sợi cơ thật mảnh"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 90 }] } },
    ],
    shots: [
      null,
      { values: [100, 100] },
      { values: [100, 140] },
      null,
    ],
  },
  story: [
    { icon: "📣", title: t("Your brain calls the teams", "Não gọi từng đội"), body: t("A muscle is made of thin fibers sorted into teams. One nerve cell runs each team. For an egg, your brain calls a few teams. For a heavy box, it calls many.", "Bắp cơ gồm nhiều sợi mảnh chia thành từng đội. Mỗi đội do một tế bào thần kinh chỉ huy. Cầm trứng, não gọi vài đội. Nhấc thùng nặng, não gọi thật nhiều đội.") },
    { icon: "🎯", title: t("Practice trains the nerves", "Luyện tập là dạy dây thần kinh"), body: t("When children practice, nerves learn to call more teams, faster and together. In our lab, the pull score is made up for the game. A real muscle can't be measured this simply.", "Khi trẻ luyện tập, dây thần kinh học cách gọi nhiều đội hơn, nhanh hơn và cùng lúc. Trong phòng thí nghiệm này, điểm sức kéo do trò chơi nghĩ ra. Cơ thật không đo đơn giản thế.") },
    { icon: "🧵", title: t("Fibers can change too", "Sợi cơ cũng thay đổi"), body: t("In teens and grown-ups, hard work can also make each fiber thicker. The body adds tiny pulling threads inside. It doesn't make new fibers.", "Ở thiếu niên và người lớn, luyện tập còn có thể làm từng sợi cơ dày thêm. Cơ thể gắn thêm những sợi kéo tí hon vào bên trong, chứ không tạo ra sợi cơ mới.") },
    { icon: "😴", title: t("Rest is part of it", "Nghỉ ngơi cũng là luyện tập"), body: t("Hard work can leave tiny damage in muscle fibers. The body mends it afterward, while you rest. That's why sports coaches plan rest days.", "Vận động nặng có thể để lại những hư hại tí xíu trong sợi cơ. Cơ thể sửa lại sau đó, khi bạn nghỉ. Vì thế huấn luyện viên luôn xếp ngày nghỉ.") },
  ],
  prove: [
    {
      question: t("The same arm holds an egg, then a full bucket. What does the brain change?", "Cùng một cánh tay, lúc cầm trứng, lúc xách xô nước đầy. Não thay đổi điều gì?"),
      choices: [t("How many muscle teams it calls", "Số đội cơ được gọi"), t("The number of bones in the arm", "Số lượng xương"), t("The color of the muscle", "Màu của bắp cơ")],
      correct: 0,
      why: t("Few teams make a soft pull. Many teams make a strong one.", "Ít đội thì kéo nhẹ. Nhiều đội thì kéo mạnh."),
    },
    {
      question: t("A muscle can only pull. How does your elbow bend and then straighten?", "Cơ chỉ biết kéo. Vậy khuỷu tay gập vào rồi duỗi ra bằng cách nào?"),
      choices: [t("One muscle pulls, then pushes", "Một cơ kéo rồi đẩy"), t("Two muscles take turns pulling", "Hai cơ thay nhau kéo"), t("The bones move on their own", "Xương tự di chuyển")],
      correct: 1,
      why: t("One in front bends your elbow. Its partner behind straightens it.", "Cơ phía trước làm tay gập. Cơ bạn đồng hành phía sau làm tay duỗi."),
    },
  ],
  badge: t("Muscle Team Coach", "Huấn luyện viên đội cơ"),
  together: t("Stand near a wall and balance on one leg. Time it for each person. Practice a little every day for a week. Your nerves are learning! What changed?", "Đứng cạnh tường và giữ thăng bằng trên một chân. Bấm giờ cho từng người. Mỗi ngày tập một chút trong một tuần. Dây thần kinh của bạn đang học đấy! Có gì thay đổi?"),
  sources: [
    { title: "OpenStax: Nervous System Control of Muscle Tension", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension" },
    { title: "OpenStax: Exercise and Muscle Performance", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/10-6-exercise-and-muscle-performance" },
    { title: "Dahab and McCambridge 2009: Strength Training in Children", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3445252/" },
    { title: "Damas et al. 2016: Muscle protein building, damage and growth", url: "https://europepmc.org/article/MED/27219125" },
    { title: "Nemours KidsHealth: Bones, Muscles, and Joints", url: "https://kidshealth.org/en/kids/muscles.html" },
  ],
});
