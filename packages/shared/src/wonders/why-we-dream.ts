import { defineWonder, t } from "../wonder.ts";

export const whyWeDream = defineWonder({
  slug: "why-we-dream",
  color: "night",
  icon: "💤",
  title: t("Dream Wave Detective", "Thám tử sóng não"),
  hook: t("Draw brain waves and find the one that hides a dream.", "Vẽ sóng não và tìm ra làn sóng giấu một giấc mơ."),
  guess: {
    question: t("Someone is fast asleep and dreaming. What are their brain waves like?", "Có người đang ngủ say và nằm mơ. Sóng não của họ trông thế nào?"),
    choices: [t("Almost like an awake brain's", "Gần giống não đang thức"), t("Flat, because the brain is off", "Phẳng lì, vì não đã tắt"), t("Slow and very tall", "Chậm và rất cao")],
    correct: 0,
    why: t("In dreamy REM sleep the brain is busy. Its waves look much like the waves of someone awake.", "Trong giấc ngủ REM hay có mơ, não rất bận rộn. Sóng não khi đó trông gần giống lúc thức."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "sound",
      rate: { name: t("Waves each second", "Số sóng mỗi giây"), unit: "Hz", min: 1, max: 30, step: 1, start: 20 },
      strength: { name: t("Wave height", "Độ cao của sóng"), start: 3 },
      landmarks: [
        { from: 1, to: 3, icon: "😴", name: t("Deep sleep", "Ngủ sâu") },
        { from: 4, to: 7, icon: "🥱", name: t("Drifting off to sleep", "Đang thiu thiu ngủ") },
        { from: 8, to: 12, icon: "😌", name: t("Awake and very relaxed", "Thức và rất thư giãn") },
        { from: 13, to: 30, icon: "💭", name: t("Wide awake, or dreaming!", "Tỉnh táo, hoặc đang mơ!") },
      ],
    },
    missions: [
      { text: t("Make the slow, tall waves of deep sleep", "Tạo sóng chậm và cao của giấc ngủ sâu"), goal: { kind: "landmark", index: 0, minStrength: 4 } },
      { text: t("Calm an awake brain until it relaxes", "Làm bộ não đang thức dịu xuống, thư giãn"), goal: { kind: "landmark", index: 2 } },
      { text: t("The sleeper's eyes dart about: a dream! Make those waves, as low as they go", "Mắt người ngủ đảo qua đảo lại: đang mơ! Tạo sóng ấy, thấp hết mức"), goal: { kind: "landmark", index: 3, maxStrength: 1 } },
    ],
    kids: [
      { text: t("Make the slow waves of deep sleep", "Tạo sóng thật chậm của giấc ngủ sâu"), goal: { kind: "landmark", index: 0 } },
      { text: t("Relax the brain, but stay awake", "Cho não thư giãn mà vẫn còn thức"), goal: { kind: "landmark", index: 2 } },
      { text: t("Make dream waves: quick and very low", "Tạo sóng giấc mơ: thật nhanh, thật thấp"), goal: { kind: "landmark", index: 3, maxStrength: 1 } },
    ],
    shots: [
      null,
      { rate: 2, strength: 5 },
      { rate: 20, strength: 2 },
      null,
    ],
  },
  story: [
    { icon: "📈", title: t("Your brain makes waves", "Não tạo ra sóng"), body: t("Brain cells send tiny electric signals. Doctors can stick small sensors on the head and see the signals as wavy lines.", "Tế bào não gửi đi những tín hiệu điện rất nhỏ. Bác sĩ dán các miếng cảm biến lên đầu và thấy tín hiệu hiện thành đường lượn sóng.") },
    { icon: "🌊", title: t("Slow waves, deep sleep", "Sóng chậm, ngủ sâu"), body: t("In deep sleep, many brain cells work in step, like a crowd clapping together. That makes slow, tall waves.", "Khi ngủ sâu, rất nhiều tế bào não hoạt động cùng nhịp, như cả đám đông cùng vỗ tay. Vì thế sóng chậm và cao.") },
    { icon: "👀", title: t("Then the dreams come", "Rồi giấc mơ kéo đến"), body: t("In REM sleep, your eyes dart about under closed lids and your brain speeds up again. Most dreams happen here. Your arms and legs stay still, so you don't act them out.", "Trong giấc ngủ REM, mắt bạn đảo qua đảo lại dưới mí mắt nhắm và não lại nhanh lên. Phần lớn giấc mơ đến lúc này. Tay chân thì nằm yên, nên bạn không làm theo giấc mơ.") },
    { icon: "❓", title: t("Still a mystery", "Vẫn còn là bí ẩn"), body: t("Why do we dream? Maybe to sort memories, maybe to practice feelings. Scientists don't agree yet. Someone your age may find out one day!", "Vì sao ta nằm mơ? Có thể để sắp xếp ký ức, có thể để luyện tập cảm xúc. Các nhà khoa học vẫn chưa thống nhất. Biết đâu sau này bạn sẽ tìm ra!") },
  ],
  prove: [
    {
      question: t("You see slow, tall brain waves. What is this person doing?", "Bạn thấy sóng não chậm và cao. Người này đang làm gì?"),
      choices: [t("Doing a puzzle", "Chơi xếp hình"), t("Sleeping deeply", "Ngủ rất sâu"), t("Having a lively, busy dream", "Mơ một giấc mơ sôi động")],
      correct: 1,
      why: t("Slow, tall waves are the sign of deep sleep.", "Sóng chậm và cao là dấu hiệu của giấc ngủ sâu."),
    },
    {
      question: t("Dream waves look like awake waves. What else tells you the person is dreaming?", "Sóng lúc mơ giống lúc thức. Dấu hiệu nào khác cho biết người đó đang mơ?"),
      choices: [t("They are running around the bedroom", "Họ chạy nhảy khắp phòng ngủ"), t("Their ears turn red", "Tai họ đỏ lên"), t("Their eyes dart under closed lids", "Mắt họ đảo dưới mí mắt nhắm")],
      correct: 2,
      why: t("REM is short for rapid eye movement. The eyes move while the body lies still.", "REM là viết tắt tiếng Anh của “mắt chuyển động nhanh”. Mắt đảo còn cơ thể thì nằm yên."),
    },
  ],
  badge: t("Dream Detective", "Thám tử giấc mơ"),
  together: t("Put paper by your beds tonight. In the morning, draw your dreams right away, before they fade. Then swap stories.", "Tối nay hãy để giấy bút cạnh giường. Sáng dậy, cả nhà vẽ ngay giấc mơ trước khi quên, rồi kể cho nhau nghe."),
  sources: [
    { title: "NINDS: Understanding Sleep", url: "https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep" },
    { title: "NICHD (NIH): What happens during sleep?", url: "https://www.nichd.nih.gov/health/topics/sleep/conditioninfo/what-happens" },
    { title: "Wikipedia: Electroencephalography", url: "https://en.wikipedia.org/wiki/Electroencephalography" },
    { title: "Wikipedia: Slow-wave sleep", url: "https://en.wikipedia.org/wiki/Slow-wave_sleep" },
    { title: "Wikipedia: Dream", url: "https://en.wikipedia.org/wiki/Dream" },
    { title: "University of Iowa: Sleep and EEG", url: "https://pressbooks.uiowa.edu/inb/chapter/sleep-and-eeg/" },
  ],
});
