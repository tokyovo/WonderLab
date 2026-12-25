import { defineWonder, t } from "../wonder.ts";

export const whyWeSleep = defineWonder({
  slug: "why-we-sleep",
  color: "night",
  icon: "🌙",
  title: t("The Sleepy Meter", "Đồng hồ buồn ngủ"),
  hook: t("Something builds up in your head all day. Only sleep clears it.", "Có thứ gì đó tích dần trong đầu bạn suốt ngày. Ngủ mới làm nó tan."),
  guess: {
    question: t("You feel sleepy at bedtime. What has been building up since morning?", "Đến giờ đi ngủ, bạn buồn ngủ. Thứ gì đã tích dần từ sáng?"),
    choices: [t("Heavy air in your eyes", "Không khí nặng trong mắt"), t("Dreams waiting to get out", "Những giấc mơ chờ được ra"), t("A sleepy signal in your brain", "Một tín hiệu buồn ngủ trong não")],
    correct: 2,
    why: t("While you're awake, a chemical called adenosine rises in your brain. It tells you to sleep.", "Khi bạn thức, một chất tên là adenosine tăng dần trong não. Nó nhắc bạn đi ngủ."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "sleep",
      icon: "😴",
      sliders: [
        { name: t("Hours since waking up", "Số giờ đã thức"), icon: "⏰", unit: "h", min: 0, max: 16, step: 1, start: 3 },
        { name: t("Hours slept last night", "Số giờ ngủ đêm qua"), icon: "🛏️", unit: "h", min: 5, max: 12, step: 1, start: 10 },
      ],
      formula: { kind: "sum", base: 60, factors: [4, -5] },
      output: { name: t("Sleepiness (game points)", "Độ buồn ngủ (điểm trò chơi)"), unit: "", digits: 0 },
      bands: [
        { below: 50, name: t("Wide awake and ready to play", "Tỉnh táo, sẵn sàng chơi"), mood: "good" },
        { below: 60, name: t("Yawning and grumpy", "Ngáp dài và hay cáu"), mood: "low" },
        { below: null, name: t("Time for bed!", "Đến giờ đi ngủ rồi!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("After a night of 9 hours or more, get this child ready for bed", "Đêm qua ngủ từ 9 giờ trở lên. Làm bạn nhỏ này sẵn sàng đi ngủ"), goal: { kind: "band", index: 2, where: [{ slider: 1, min: 9 }] } },
      { text: t("Find a night so short that yawns come within 5 hours", "Tìm một đêm ngủ ngắn đến mức mới thức 5 giờ đã ngáp"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 5 }] } },
      { text: t("Awake for 8 hours and still ready to play. How long was the night?", "Thức 8 giờ mà vẫn tỉnh táo. Đêm qua phải ngủ bao lâu?"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] } },
    ],
    kids: [
      { text: t("Make the child ready for bed", "Làm bạn nhỏ sẵn sàng đi ngủ"), goal: { kind: "band", index: 2 } },
      { text: t("Give a short night. Make the child yawn", "Cho ngủ ít thôi, để bạn nhỏ ngáp dài"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 7 }] } },
      { text: t("Stay up long, but still want to play", "Thức thật lâu mà vẫn còn muốn chơi"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] } },
    ],
    shots: [
      null,
      null,
      null,
      { values: [2, 10] },
    ],
  },
  story: [
    { icon: "⏳", title: t("Two clocks, one bedtime", "Hai chiếc đồng hồ"), body: t("One clock counts how long you've been awake. The other follows day and night, and light helps to set it. When both say “sleep”, your eyes get heavy.", "Một chiếc đếm xem bạn đã thức bao lâu. Chiếc kia chạy theo ngày và đêm, nhờ ánh sáng chỉnh giờ. Khi cả hai cùng báo “ngủ thôi”, mắt bạn díp lại.") },
    { icon: "🧩", title: t("Night shift in the brain", "Ca đêm trong não"), body: t("You lie still, but your brain keeps working. It sorts the day and helps you hold on to new things you learned.", "Bạn nằm yên nhưng não vẫn làm việc. Nó sắp xếp lại một ngày và giúp bạn nhớ những điều mới học.") },
    { icon: "🌱", title: t("Repair and grow", "Sửa chữa và lớn lên"), body: t("In deep sleep your heart and breathing slow down. Your body repairs itself and sends out signals that help children grow.", "Khi ngủ sâu, tim và hơi thở chậm lại. Cơ thể tự sửa chữa và gửi đi những tín hiệu giúp trẻ em lớn lên.") },
    { icon: "🛏️", title: t("How much is enough?", "Ngủ bao nhiêu thì đủ?"), body: t("The points in this game are made up. The real advice: children aged 6 to 12 need 9 to 12 hours each day. Everyone is a little different. Is sleep often hard for you? Tell a grown-up.", "Điểm trong trò chơi là do chúng tôi đặt ra. Lời khuyên thật: trẻ 6 đến 12 tuổi cần ngủ 9 đến 12 giờ mỗi ngày. Mỗi người khác nhau một chút. Nếu bạn hay khó ngủ, hãy nói với người lớn.") },
  ],
  prove: [
    {
      question: t("Lan and Minh both woke up at 6. At 11, only Minh is yawning. Why might that be?", "Lan và Minh cùng dậy lúc 6 giờ. Đến 11 giờ chỉ có Minh ngáp. Vì sao nhỉ?"),
      choices: [t("Minh had a shorter night", "Đêm qua Minh ngủ ít hơn"), t("Minh is lazier", "Minh lười hơn"), t("Minh has more brain cells", "Minh có nhiều tế bào não hơn")],
      correct: 0,
      why: t("A short night leaves sleepiness behind, so it starts high the next day. It isn't laziness.", "Ngủ ít thì cơn buồn ngủ còn sót lại, nên hôm sau nó đã cao sẵn. Đó không phải là lười."),
    },
    {
      question: t("Why can a bright screen at bedtime make it harder to fall asleep?", "Vì sao nhìn màn hình sáng trước giờ ngủ lại khó ngủ hơn?"),
      choices: [t("It uses up your dreams", "Nó dùng hết giấc mơ"), t("Its light tells the brain it's still day", "Ánh sáng làm não tưởng còn ban ngày"), t("It makes the room as cold as the South Pole", "Nó làm phòng ngủ lạnh như Nam Cực vậy")],
      correct: 1,
      why: t("Bright light can stop the brain releasing melatonin, its night-time signal.", "Ánh sáng mạnh có thể khiến não không tiết melatonin, tín hiệu báo đêm."),
    },
  ],
  badge: t("Sleep Scientist", "Nhà khoa học giấc ngủ"),
  together: t("Keep a sleep diary for one week. Each morning, write how long you slept and draw a face for how you feel. What do you notice?", "Cả nhà ghi nhật ký giấc ngủ trong một tuần. Mỗi sáng viết số giờ đã ngủ và vẽ khuôn mặt cảm xúc. Bạn nhận ra điều gì?"),
  sources: [
    { title: "NHLBI: Your Sleep/Wake Cycle", url: "https://www.nhlbi.nih.gov/health/sleep/sleep-wake-cycle" },
    { title: "NHLBI: How Much Sleep Is Enough", url: "https://www.nhlbi.nih.gov/health/sleep-deprivation/how-much-sleep" },
    { title: "NHLBI: Why Is Sleep Important?", url: "https://www.nhlbi.nih.gov/health/sleep/why-sleep-important" },
    { title: "NICHD: What happens during sleep?", url: "https://www.nichd.nih.gov/health/topics/sleep/conditioninfo/what-happens" },
    { title: "Nemours KidsHealth: Kids and Sleep", url: "https://kidshealth.org/en/kids/not-tired.html" },
    { title: "Wikipedia: Adenosine", url: "https://en.wikipedia.org/wiki/Adenosine" },
    { title: "Wikipedia: Sleep", url: "https://en.wikipedia.org/wiki/Sleep" },
    { title: "Xie et al. 2013: Sleep Drives Metabolite Clearance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3880190/" },
    { title: "Nature Neuroscience 2024: Brain clearance is reduced during sleep", url: "https://www.nature.com/articles/s41593-024-01638-y" },
  ],
});
