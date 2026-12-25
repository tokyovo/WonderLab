import { defineWonder, t } from "../wonder.ts";

export const howMemoryWorks = defineWonder({
  slug: "how-memory-works",
  color: "berry",
  icon: "🧠",
  title: t("The Memory Garden", "Khu vườn ký ức"),
  hook: t("Memories fade. Can you make one last for a whole week?", "Ký ức phai dần. Bạn giữ được một ký ức suốt cả tuần không?"),
  guess: {
    question: t("You will practice a poem four times. Which plan helps you know it next week?", "Bạn sẽ ôn một bài thơ bốn lần. Cách nào giúp tuần sau vẫn thuộc?"),
    choices: [t("Four times in a row tonight", "Ôn liền bốn lần tối nay"), t("Both plans work the same", "Hai cách như nhau"), t("Once a day for four days", "Mỗi ngày ôn một lần")],
    correct: 2,
    why: t("Practice with gaps makes memories last longer than practice all at once.", "Ôn cách quãng giúp nhớ lâu hơn ôn dồn một lúc."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "memory",
      icon: "🧠",
      sliders: [
        { name: t("Days since you last practiced", "Số ngày từ lần ôn cuối"), icon: "📅", unit: "", min: 1, max: 30, step: 1, start: 7 },
        { name: t("Times you practiced again", "Số lần ôn lại"), icon: "🔁", unit: "×", min: 1, max: 6, step: 1, start: 2 },
        { name: t("Gap between practices", "Khoảng cách giữa các lần ôn"), icon: "⏳", unit: "h", min: 1, max: 24, step: 1, start: 1 },
      ],
      formula: { kind: "product", base: 32, factors: [-0.4, 0.6, 0.25] },
      output: { name: t("Memory score (game points)", "Điểm trí nhớ (điểm trò chơi)"), unit: "", digits: 0 },
      bands: [
        { below: 20, name: t("Fading away. What was it again?", "Đang phai dần. Là gì nhỉ?"), mood: "low" },
        { below: 50, name: t("Almost! A hint would help", "Gần nhớ ra rồi! Cần một gợi ý"), mood: "low" },
        { below: null, name: t("Got it! It pops right up", "Nhớ rồi! Bật ra ngay"), mood: "good" },
      ],
    },
    missions: [
      { text: t("Practice 4 times or more, yet let the memory fade away", "Ôn từ 4 lần trở lên mà ký ức vẫn phai đi"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 4 }] } },
      { text: t("Remember it well 3 days later", "Nhớ thật rõ sau 3 ngày"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 3 }] } },
      { text: t("Remember it a week later with only 3 practices", "Nhớ rõ sau một tuần mà chỉ ôn 3 lần"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 7 }, { slider: 1, max: 3 }] } },
    ],
    kids: [
      { text: t("Practice more until you remember well", "Ôn thêm đến khi nhớ thật rõ"), goal: { kind: "band", index: 2, where: [{ slider: 1, min: 3 }] } },
      { text: t("Wait a long, long time and forget", "Đợi thật lâu cho ký ức phai đi"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 20 }] } },
      { text: t("Wait many days and still remember well", "Đợi nhiều ngày mà vẫn nhớ thật rõ"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 7 }] } },
    ],
    shots: [
      null,
      { values: [20, 1, 1] },
      { values: [3, 4, 24] },
      null,
    ],
  },
  story: [
    { icon: "🌱", title: t("Paths between cells", "Lối mòn giữa các tế bào"), body: t("A memory is a group of brain cells that light up together. Each time you use it, the links between them can grow stronger, like a path in the grass that many feet have walked.", "Mỗi ký ức là một nhóm tế bào não cùng hoạt động. Mỗi lần bạn nhớ lại, mối nối giữa chúng có thể chắc hơn, như lối mòn trên cỏ có nhiều người đi.") },
    { icon: "🍂", title: t("Forgetting is fast, then slow", "Quên nhanh, rồi chậm lại"), body: t("New things fade most in the first day. After that, forgetting slows down. Everyone forgets. It doesn't mean you're bad at learning!", "Điều mới học phai nhanh nhất trong ngày đầu. Sau đó ta quên chậm dần. Ai cũng quên, và quên không có nghĩa là bạn học kém!") },
    { icon: "⏳", title: t("Give it a rest", "Nghỉ một chút"), body: t("Practice, stop, then come back tomorrow. The gap helps the memory settle. The score in this game is made up, but real studies show that spaced practice wins.", "Ôn, nghỉ, rồi mai ôn tiếp. Khoảng nghỉ giúp ký ức bám chắc. Điểm trong trò chơi là do chúng tôi đặt ra, nhưng nghiên cứu thật cho thấy ôn cách quãng tốt hơn.") },
    { icon: "🌙", title: t("Your brain replays the day", "Não chiếu lại một ngày"), body: t("While you sleep, some brain cells replay what happened that day. This helps new memories find a lasting home.", "Khi bạn ngủ, một số tế bào não “chiếu lại” những việc trong ngày. Nhờ vậy ký ức mới tìm được chỗ ở lâu dài.") },
  ],
  prove: [
    {
      question: t("You have a spelling test on Friday. It's Monday. What is the best plan?", "Thứ Sáu kiểm tra chính tả, hôm nay là thứ Hai. Nên ôn thế nào?"),
      choices: [t("A little every day", "Mỗi ngày một ít"), t("Everything on Thursday night", "Dồn hết vào tối thứ Năm"), t("Read it once today", "Hôm nay đọc một lần là đủ")],
      correct: 0,
      why: t("Short practices with days between them give the memory time to settle.", "Ôn ngắn, cách ngày, thì ký ức có thời gian bám chắc."),
    },
    {
      question: t("What happens in your brain when you use a memory again and again?", "Khi bạn nhớ lại một điều nhiều lần, trong não có gì thay đổi?"),
      choices: [t("The brain fills up like a suitcase", "Não đầy ắp như chiếc va li chật"), t("Links in the brain get stronger", "Các mối nối trong não chắc hơn"), t("The memory gets used up", "Ký ức bị dùng hết")],
      correct: 1,
      why: t("Links between brain cells get stronger when they are used often. Links that aren't used get weaker.", "Mối nối giữa các tế bào não hay dùng thì chắc lên. Mối nối ít dùng thì yếu đi."),
    },
  ],
  badge: t("Memory Gardener", "Người làm vườn ký ức"),
  together: t("Put ten small things on a tray. Look for 30 seconds, then cover it. How many can each of you name? Try again tomorrow without looking first.", "Đặt mười món đồ nhỏ lên khay. Nhìn 30 giây rồi che lại. Mỗi người kể được mấy món? Mai thử kể lại mà không nhìn trước."),
  sources: [
    { title: "Queensland Brain Institute: How are memories formed?", url: "https://qbi.uq.edu.au/brain-basics/memory/how-are-memories-formed" },
    { title: "Queensland Brain Institute: Where are memories stored?", url: "https://qbi.uq.edu.au/brain-basics/memory/where-are-memories-stored" },
    { title: "Smolen et al. 2016: The right time to learn", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5126970/" },
    { title: "Murre and Dros 2015: Ebbinghaus' Forgetting Curve", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4492928/" },
    { title: "OpenStax Psychology: How Memory Functions", url: "https://openstax.org/books/psychology-2e/pages/8-1-how-memory-functions" },
    { title: "OpenStax Psychology: Problems with Memory", url: "https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory" },
  ],
});
