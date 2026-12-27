import { defineWonder, t } from "../wonder.ts";

export const howYourEyesSee = defineWonder({
  slug: "how-your-eyes-see",
  color: "sky",
  icon: "👁️",
  title: t("Window of the Eye", "Ô cửa sổ của mắt"),
  hook: t("Open and close the eye's little window. Can you see in the dark?", "Mở rồi khép ô cửa nhỏ của mắt. Bạn có nhìn được trong tối không?"),
  guess: {
    question: t("In the dark, your pupil can open 4 times as wide. How much more light gets in?", "Trong tối, đồng tử có thể mở rộng gấp 4 lần. Ánh sáng lọt vào nhiều hơn bao nhiêu?"),
    choices: [t("4 times as much", "Gấp 4 lần"), t("16 times as much", "Gấp 16 lần"), t("Twice as much", "Gấp 2 lần")],
    correct: 1,
    why: t("The hole gets 4 times as wide and 4 times as tall. 4 × 4 = 16!", "Lỗ này rộng gấp 4 theo cả chiều ngang lẫn chiều dọc. 4 × 4 = 16!"),
  },
  lab: {
    engine: "tune",
    // Light through a round hole grows with brightness x width squared. The units are game points.
    config: {
      scene: "eye",
      icon: "👁️",
      sliders: [
        { name: t("Light around you", "Ánh sáng xung quanh"), icon: "💡", unit: "", min: 1, max: 40, step: 1, start: 10 },
        { name: t("Pupil width", "Độ rộng đồng tử"), icon: "⚫", unit: "mm", min: 2, max: 8, step: 0.5, start: 4 },
      ],
      formula: { kind: "product", base: 1, factors: [1, 2] },
      output: { name: t("Light score (game points)", "Điểm ánh sáng (điểm trò chơi)"), unit: "", digits: 0 },
      bands: [
        { below: 50, name: t("Too dark to see well", "Tối quá, khó nhìn"), mood: "low" },
        { below: 200, name: t("Just right!", "Vừa đẹp!"), mood: "good" },
        { below: null, name: t("Dazzling! Squint!", "Chói quá! Nheo mắt lại!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Dazzle the eye with light at 5 or less", "Làm mắt bị chói khi ánh sáng chỉ từ 5 trở xuống"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 5 }] } },
      { text: t("Set the light to 40 and make it just right", "Đặt ánh sáng ở mức 40 mà vẫn vừa đẹp"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 40 }] } },
      { text: t("Now set the light to 1 and still see well", "Giờ đặt ánh sáng ở mức 1 mà vẫn nhìn rõ"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 1 }] } },
    ],
    kids: [
      { text: t("Turn the light up until the eye squints", "Tăng đèn sáng đến khi mắt phải nheo"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 20 }] } },
      { text: t("Help the eye see well in the dark", "Giúp mắt nhìn rõ trong bóng tối"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 5 }] } },
      { text: t("Make it very bright. Keep the eye happy", "Bật đèn thật sáng mà mắt không chói"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 30 }] } },
    ],
    shots: [
      { values: [10, 4] },
      null,
      null,
      { values: [1, 6] },
    ],
  },
  story: [
    { icon: "⚫", title: t("The black dot is a hole", "Chấm đen là một cái lỗ"), body: t("The black dot in your eye is an opening called the pupil. The colored ring around it, the iris, makes it bigger or smaller. You don't even have to think about it.", "Chấm đen giữa mắt là một cái lỗ, gọi là đồng tử. Vòng có màu quanh nó là mống mắt, làm lỗ ấy to ra hay nhỏ lại. Bạn chẳng cần phải nghĩ gì cả.") },
    { icon: "🔍", title: t("Light gets bent", "Ánh sáng bị bẻ cong"), body: t("The clear front of your eye and the lens behind the pupil bend the light. Together they make a small, sharp picture on the back wall of the eye, the retina.", "Lớp trong suốt phía trước mắt và thủy tinh thể sau đồng tử cùng bẻ hướng ánh sáng. Chúng tạo một bức hình nhỏ, rõ nét ở đáy mắt, trên võng mạc.") },
    { icon: "🙃", title: t("The picture is upside down", "Bức hình bị lộn ngược"), body: t("The picture on your retina is the wrong way up! Your eye sends it as signals along a nerve, and your brain works out which way is up.", "Hình trên võng mạc bị lộn ngược! Mắt gửi nó đi thành tín hiệu theo dây thần kinh, còn não tính ra đâu là phía trên.") },
    { icon: "🌙", title: t("Gray at night", "Đêm về, màu biến mất"), body: t("Some cells see color but need plenty of light. Others work in the dark but see only gray. They help even more than the pupil does. Our light score is made up for the game.", "Có tế bào nhìn được màu nhưng cần nhiều ánh sáng. Có tế bào làm việc trong tối nhưng chỉ thấy màu xám. Chúng còn giúp nhiều hơn cả đồng tử. Điểm ánh sáng ở đây do trò chơi nghĩ ra.") },
  ],
  prove: [
    {
      question: t("You walk from a dark room into bright sun. What do your pupils do?", "Bạn từ phòng tối bước ra nắng. Đồng tử của bạn làm gì?"),
      choices: [t("Shrink", "Thu nhỏ lại"), t("Open wider", "Mở rộng ra"), t("Change color", "Đổi màu")],
      correct: 0,
      why: t("A smaller hole lets in less light, so the picture isn't too bright.", "Lỗ nhỏ hơn thì ít ánh sáng lọt vào hơn, nên hình không bị chói."),
    },
    {
      question: t("A pupil goes from 2 mm to 6 mm wide. How much more light gets in?", "Đồng tử mở từ 2 mm lên 6 mm. Ánh sáng lọt vào nhiều hơn bao nhiêu?"),
      choices: [t("3 times as much", "Gấp 3 lần"), t("6 times as much", "Gấp 6 lần"), t("9 times as much", "Gấp 9 lần")],
      correct: 2,
      why: t("It is 3 times as wide and 3 times as tall, so 3 × 3 = 9.", "Lỗ rộng gấp 3 theo cả chiều ngang lẫn chiều dọc, nên 3 × 3 = 9."),
    },
  ],
  badge: t("Keeper of the Light", "Người gác ánh sáng"),
  together: t("Sit face to face in a dim room for a minute. Then a grown-up turns on the room light. Watch each other's pupils. Never look at the Sun or shine a light into anyone's eyes.", "Ngồi đối diện nhau trong phòng hơi tối một phút. Rồi người lớn bật đèn phòng lên. Quan sát đồng tử của nhau. Đừng bao giờ nhìn thẳng Mặt Trời hay chiếu đèn vào mắt ai."),
  togetherGrownUp: t("Sit face to face in a dim room for a minute. Then turn on the room light and watch each other's pupils. Never look at the Sun or shine a light into anyone's eyes.", "Ngồi đối diện nhau trong phòng hơi tối một phút. Rồi bật đèn phòng lên và quan sát đồng tử của nhau. Đừng bao giờ nhìn thẳng Mặt Trời hay chiếu đèn vào mắt ai."),
  sources: [
    { title: "National Eye Institute (NIH): How the Eyes Work", url: "https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work" },
    { title: "University of Southern Queensland: Do we see upside down?", url: "https://www.unisq.edu.au/news/2025/05/the-conversation-curious-kids" },
    { title: "Wikipedia: Color vision", url: "https://en.wikipedia.org/wiki/Color_vision" },
    { title: "Wikipedia: Adaptation (eye)", url: "https://en.wikipedia.org/wiki/Adaptation_(eye)" },
    { title: "American Academy of Ophthalmology: Why are my pupils so naturally large?", url: "https://www.aao.org/eye-health/ask-ophthalmologist-q/why-are-my-pupils-large" },
  ],
});
