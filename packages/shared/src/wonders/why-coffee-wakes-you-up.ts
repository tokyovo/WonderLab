import { defineWonder, t } from "../wonder.ts";

export const whyCoffeeWakesYouUp = defineWonder({
  slug: "why-coffee-wakes-you-up",
  color: "earth",
  icon: "☕",
  title: t("The Parking Spot Trick", "Mẹo chiếm chỗ đậu"),
  hook: t("Look inside a grown-up's sleepy brain and block the signal.", "Nhìn vào bộ não buồn ngủ của người lớn và chặn tín hiệu lại."),
  guess: {
    question: t("A sleepy grown-up drinks coffee and perks up. Where did the sleepiness go?", "Một người lớn buồn ngủ uống cà phê rồi thấy tỉnh. Cơn buồn ngủ đã đi đâu?"),
    choices: [t("It is still there, but hidden", "Vẫn còn đó, chỉ bị che đi"), t("Coffee washed it all down the drain", "Cà phê đã rửa trôi nó"), t("It turned into energy", "Nó đã biến thành năng lượng")],
    correct: 0,
    why: t("Coffee only blocks the sleepy message. The sleepy stuff stays until the person sleeps.", "Cà phê chỉ chặn lời nhắn buồn ngủ. Chất gây buồn ngủ vẫn còn đó cho đến khi người ấy ngủ."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "brain",
      icon: "🧠",
      sliders: [
        { name: t("Hours since waking up", "Số giờ đã thức"), icon: "⏰", unit: "h", min: 0, max: 20, step: 1, start: 11 },
        { name: t("Spots caffeine leaves open", "Chỗ đậu caffeine chưa chiếm"), icon: "🅿️", unit: "%", min: 50, max: 100, step: 5, start: 100 },
      ],
      formula: { kind: "product", base: 0.01, factors: [1, 1] },
      output: { name: t("Feels like hours awake", "Cảm giác như đã thức"), unit: "h", digits: 1 },
      bands: [
        { below: 9, name: t("Feels wide awake", "Thấy tỉnh táo"), mood: "good" },
        { below: 14, name: t("Starting to yawn", "Bắt đầu ngáp"), mood: "low" },
        { below: null, name: t("So sleepy!", "Buồn ngủ díu mắt!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make this grown-up very sleepy", "Làm người lớn này buồn ngủ díu mắt"), goal: { kind: "band", index: 2 } },
      { text: t("Awake for 16 hours, yet not feeling sleepy", "Đã thức 16 giờ mà vẫn thấy tỉnh"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 16 }] } },
      { text: t("Feel awake with no caffeine at all", "Thấy tỉnh táo mà không cần chút caffeine nào"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 100 }] } },
    ],
    kids: [
      { text: t("Make this grown-up very sleepy", "Làm người lớn này buồn ngủ díu mắt"), goal: { kind: "band", index: 2 } },
      { text: t("Hide the sleepiness with caffeine", "Nhờ caffeine che cơn buồn ngủ đi"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 10 }] } },
      { text: t("Use no caffeine, but feel wide awake", "Không cần caffeine mà vẫn tỉnh như sáo"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 100 }] } },
    ],
    shots: [
      { values: [16, 100] },
      { values: [12, 60] },
      { values: [18, 95] },
      null,
    ],
  },
  story: [
    { icon: "⏳", title: t("Sleepiness piles up", "Cơn buồn ngủ chất dần lên"), body: t("While you are awake, your brain collects a chemical called adenosine. It lands in tiny parking spots on brain cells and says: slow down, time to rest.", "Khi bạn thức, một chất tên là adenosine dồn dần trong não. Nó đậu vào những chỗ nhỏ xíu trên tế bào não và nhắn: chậm lại nào, đến giờ nghỉ rồi.") },
    { icon: "🅿️", title: t("Caffeine steals the spot", "Caffeine giành mất chỗ"), body: t("Caffeine has a similar shape, so it fits the same spots. But it doesn't pass on the message. Even a few cups leave many spots open. Our lab makes the sums simple.", "Caffeine có hình dạng gần giống nên vào vừa đúng những chỗ ấy. Nhưng nó không chuyển lời nhắn. Uống vài ly thì vẫn còn nhiều chỗ trống. Phòng thí nghiệm này tính đơn giản cho dễ hiểu.") },
    { icon: "🛏️", title: t("Only sleep clears the pile", "Chỉ giấc ngủ mới dọn sạch"), body: t("After some hours the caffeine leaves, and the sleepy message comes back. Sleep is what really clears it.", "Sau vài giờ, caffeine rời đi và lời nhắn buồn ngủ quay lại. Chỉ có giấc ngủ mới thật sự dọn sạch nó.") },
    { icon: "🧒", title: t("Not a drink for kids", "Không phải đồ uống cho trẻ em"), body: t("Children's doctors advise against regular caffeine for kids under 12, and against energy drinks for all children and teens. Growing bodies need real sleep.", "Bác sĩ nhi khuyên trẻ dưới 12 tuổi không nên dùng caffeine thường xuyên, còn nước tăng lực thì mọi trẻ em và thiếu niên đều nên tránh. Cơ thể đang lớn cần ngủ thật.") },
  ],
  prove: [
    {
      question: t("The caffeine wears off at night. How does the grown-up feel?", "Đến tối, caffeine hết tác dụng. Người lớn ấy thấy thế nào?"),
      choices: [t("Fresh, as if after a long night's sleep", "Khỏe như vừa ngủ một giấc dài"), t("Never sleepy again", "Không bao giờ buồn ngủ nữa"), t("Sleepy, because the pile is still there", "Buồn ngủ, vì chất ấy vẫn còn đó")],
      correct: 2,
      why: t("The spots are free again, and all that waiting adenosine can land.", "Chỗ đậu trống trở lại, và adenosine chờ sẵn lại đậu vào được."),
    },
    {
      question: t("Why can caffeine fit into adenosine's spots?", "Vì sao caffeine vào vừa chỗ của adenosine?"),
      choices: [t("It is much hotter", "Nó nóng hơn adenosine nhiều"), t("It has a similar shape", "Nó có hình dạng gần giống"), t("It pushes with great force", "Nó đẩy rất mạnh")],
      correct: 1,
      why: t("It's like a key that fits the lock but can't turn it.", "Nó giống chiếc chìa tra vừa ổ khóa mà không vặn được."),
    },
  ],
  badge: t("Sleep Signal Expert", "Chuyên gia tín hiệu ngủ"),
  together: t("For three mornings, everyone scores how rested they feel from 1 to 5. Write down bedtimes too. What do you notice?", "Trong ba buổi sáng, cả nhà tự chấm mức khỏe khoắn từ 1 đến 5. Ghi cả giờ đi ngủ nữa. Bạn nhận ra điều gì?"),
  sources: [
    { title: "NINDS: Understanding Sleep", url: "https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep" },
    { title: "Sleep Foundation: Caffeine and Sleep", url: "https://www.sleepfoundation.org/nutrition/caffeine-and-sleep" },
    { title: "Journal of Nuclear Medicine: caffeine in the human brain", url: "https://jnm.snmjournals.org/content/53/11/1723" },
    { title: "AACAP: Caffeine and Children", url: "https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Caffeine_and_Children-131.aspx" },
  ],
});
