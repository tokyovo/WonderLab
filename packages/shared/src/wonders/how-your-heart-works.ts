import { defineWonder, t } from "../wonder.ts";

export const howYourHeartWorks = defineWonder({
  slug: "how-your-heart-works",
  color: "berry",
  icon: "❤️",
  title: t("Heart Pump Driver", "Người lái máy bơm tim"),
  hook: t("Take the controls of a heart and feed two running legs.", "Cầm lái một trái tim và tiếp sức cho đôi chân đang chạy."),
  guess: {
    question: t("You start to run and your legs need more blood. What does your heart do?", "Bạn bắt đầu chạy, đôi chân cần nhiều máu hơn. Tim làm gì?"),
    choices: [t("Only beats faster", "Chỉ đập nhanh hơn"), t("Beats faster and harder", "Đập nhanh và mạnh hơn"), t("Stops for a moment to fill up first", "Dừng lại để chứa đầy máu đã")],
    correct: 1,
    why: t("A heart has two tricks: more beats, and a stronger squeeze that sends out more blood each time.", "Tim có hai mẹo: đập nhiều nhịp hơn, và bóp mạnh hơn để mỗi nhịp đẩy ra nhiều máu hơn."),
  },
  lab: {
    engine: "tune",
    // Cardiac output = heart rate x stroke volume, with rounded adult values.
    // At rest 4 to 8 L each minute is normal, and a healthy heart can reach 4 to 5 times its resting value.
    config: {
      scene: "heart",
      icon: "❤️",
      sliders: [
        { name: t("Beats each minute", "Số nhịp mỗi phút"), icon: "💓", unit: "", min: 40, max: 180, step: 10, start: 70 },
        { name: t("Blood in each beat", "Lượng máu mỗi nhịp"), icon: "🩸", unit: "mL", min: 50, max: 130, step: 10, start: 70 },
      ],
      formula: { kind: "product", base: 0.001, factors: [1, 1] },
      output: { name: t("Blood pumped each minute", "Lượng máu bơm mỗi phút"), unit: "L", digits: 1 },
      bands: [
        { below: 4, name: t("Too little, even for resting", "Quá ít, nghỉ ngơi cũng chưa đủ"), mood: "low" },
        { below: 7, name: t("Good for sitting and reading", "Vừa đủ để ngồi đọc sách"), mood: "good" },
        { below: 14, name: t("Good for a busy walk", "Vừa đủ để đi bộ thật nhanh"), mood: "good" },
        { below: null, name: t("Enough for a hard run!", "Đủ sức chạy hết mình!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Pump enough blood for a hard run", "Bơm đủ máu để chạy hết mình"), goal: { kind: "band", index: 3 } },
      { text: t("Sit and read with a heart that beats 50 times or less", "Ngồi đọc sách với trái tim đập nhiều nhất 50 nhịp"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 50 }] } },
      { text: t("Run hard with 120 beats or fewer", "Chạy hết mình mà tim đập nhiều nhất 120 nhịp"), goal: { kind: "band", index: 3, where: [{ slider: 0, max: 120 }] } },
    ],
    kids: [
      { text: t("Pump enough blood for a busy walk", "Bơm vừa đủ máu để đi bộ nhanh"), goal: { kind: "band", index: 2 } },
      { text: t("Now run as hard as you can", "Giờ thì chạy hết mình nào"), goal: { kind: "band", index: 3 } },
      { text: t("Sit and read with a very slow heartbeat", "Ngồi đọc sách, cho tim đập thật chậm"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 50 }] } },
    ],
    shots: [
      null,
      { values: [150, 120] },
      null,
      null,
    ],
  },
  story: [
    { icon: "✊", title: t("A pump as big as your fist", "Máy bơm to bằng nắm tay"), body: t("Your heart is a muscle about the size of your fist. It squeezes, and blood shoots out. It relaxes, and blood flows in. It does this about 100,000 times a day!", "Tim là một khối cơ to cỡ nắm tay bạn. Tim bóp lại thì máu phun ra. Tim giãn ra thì máu chảy vào. Mỗi ngày nó làm vậy khoảng 100.000 lần!") },
    { icon: "🎛️", title: t("Two ways to pump more", "Hai cách để bơm nhiều hơn"), body: t("More beats, or more blood in each beat. Trained runners often have slow hearts at rest, because each strong beat sends out a lot. Our lab uses rounded numbers for a grown-up's heart.", "Đập nhiều nhịp hơn, hoặc mỗi nhịp đẩy nhiều máu hơn. Vận động viên thường có tim đập chậm khi nghỉ, vì mỗi nhịp đẩy ra rất nhiều máu. Phòng thí nghiệm này dùng số làm tròn của tim người lớn.") },
    { icon: "🚪", title: t("Lub-dub is the sound of doors", "Thình thịch là tiếng cửa đóng"), body: t("Your heart has four little doors called valves. They let blood go one way only. “Lub” is two doors closing. “Dub” is the other two.", "Tim có bốn cánh cửa nhỏ gọi là van tim. Chúng chỉ cho máu đi một chiều. “Thình” là hai van đóng lại. “Thịch” là hai van kia đóng lại.") },
    { icon: "🫁", title: t("One heart, two trips", "Một trái tim, hai chuyến đi"), body: t("The right side sends blood to your lungs to pick up oxygen. The left side sends that fresh blood to your whole body, from your brain to your toes.", "Nửa phải của tim đưa máu tới phổi để lấy oxygen. Nửa trái đưa máu giàu oxygen ấy đi khắp cơ thể, từ não đến ngón chân.") },
  ],
  prove: [
    {
      question: t("Two hearts pump the same blood each minute. One beats slower. What must be true?", "Hai trái tim bơm cùng lượng máu mỗi phút. Một tim đập chậm hơn. Điều gì phải đúng?"),
      choices: [t("The slow one is broken", "Tim đập chậm đã bị hỏng mất rồi"), t("The slow one has lost all its valves", "Tim đập chậm không có van"), t("The slow one pushes more each beat", "Tim đập chậm bơm nhiều hơn mỗi nhịp")],
      correct: 2,
      why: t("Fewer beats can do the same job when each beat carries more blood.", "Ít nhịp hơn vẫn xong việc, nếu mỗi nhịp đẩy được nhiều máu hơn."),
    },
    {
      question: t("What makes the “lub-dub” sound?", "Tiếng “thình thịch” từ đâu ra?"),
      choices: [t("Valves closing", "Các van tim đóng lại"), t("Blood hitting your ribs", "Máu đập vào xương sườn"), t("Air bubbles popping", "Bọt khí vỡ ra")],
      correct: 0,
      why: t("The valves shut in two pairs, one pair just after the other.", "Các van đóng thành hai đôi, đôi này ngay sau đôi kia."),
    },
  ],
  badge: t("Heart Captain", "Thuyền trưởng trái tim"),
  together: t("Rest two fingers on the inside of your wrist, below the thumb. Count the taps for 30 seconds. Dance to one song and count again. Everyone's number is different, and that's fine.", "Đặt nhẹ hai ngón tay ở mặt trong cổ tay, phía dưới ngón cái. Đếm số nhịp trong 30 giây. Nhảy hết một bài hát rồi đếm lại. Mỗi người một con số khác nhau, và thế là bình thường."),
  sources: [
    { title: "NHLBI (NIH): How the Heart Beats", url: "https://www.nhlbi.nih.gov/health/heart/heart-beats" },
    { title: "NHLBI (NIH): How Blood Flows through the Heart", url: "https://www.nhlbi.nih.gov/health/heart/blood-flow" },
    { title: "Wikipedia: Cardiac output", url: "https://en.wikipedia.org/wiki/Cardiac_output" },
    { title: "Wikipedia: Cardiac reserve", url: "https://en.wikipedia.org/wiki/Cardiac_reserve" },
    { title: "Wikipedia: Stroke volume", url: "https://en.wikipedia.org/wiki/Stroke_volume" },
    { title: "NHLBI (NIH): The Heart", url: "https://www.nhlbi.nih.gov/health/heart" },
    { title: "Cleveland Clinic: Facts About the Heart", url: "https://health.clevelandclinic.org/facts-about-the-heart" },
  ],
});
