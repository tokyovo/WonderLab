import { defineWonder, t } from "../wonder.ts";

export const howDoRocketsLaunch = defineWonder({
  slug: "how-do-rockets-launch",
  color: "space",
  icon: "🚀",
  title: t("Reach for Space", "Bay tới vũ trụ"),
  hook: t("Build a rocket that crosses the edge of space.", "Lắp một tên lửa vượt qua ranh giới vũ trụ."),
  guess: {
    question: t("A small rocket has one engine. You give it lots more fuel. What happens?", "Tên lửa nhỏ có một động cơ. Bạn đổ thêm thật nhiều nhiên liệu. Điều gì xảy ra?"),
    choices: [t("It always flies higher", "Luôn bay cao hơn"), t("It may not take off at all", "Có thể không cất cánh nổi"), t("Nothing changes", "Không có gì thay đổi")],
    correct: 1,
    why: t("Fuel is heavy. With too much of it, one engine can't lift the rocket.", "Nhiên liệu rất nặng. Nếu quá nhiều, một động cơ không nhấc nổi tên lửa."),
  },
  lab: {
    engine: "launch",
    config: { gravity: 9.81, payloadKg: 12_000, spaceKm: 100 },
    missions: [
      { text: t("Load so much fuel that the rocket can't take off", "Chất nhiều nhiên liệu đến mức tên lửa không cất cánh nổi"), goal: { kind: "stuck" } },
      { text: t("Cross the edge of space at 100 km", "Vượt ranh giới vũ trụ ở 100 km"), goal: { kind: "reach", km: 100 } },
      { text: t("Reach space with only 4 parts", "Tới vũ trụ chỉ với 4 bộ phận"), goal: { kind: "reach", km: 100, maxParts: 4 } },
    ],
    kids: [
      // Every new player starts here, so the first star is the launch itself.
      { text: t("Launch your rocket!", "Phóng tên lửa của bạn nào!"), goal: { kind: "liftoff" } },
      { text: t("Add fuel until it's too heavy to fly", "Thêm nhiên liệu đến khi nặng quá, hết bay"), goal: { kind: "stuck" } },
      { text: t("Fly all the way to space", "Bay lên tận vũ trụ"), goal: { kind: "reach", km: 100 } },
    ],
    shots: [
      null,
      { engines: 1, tanks: 4, launched: true },
      { engines: 2, tanks: 2, launched: true },
      null,
    ],
  },
  story: [
    { icon: "🔥", title: t("Push down, go up", "Đẩy xuống, bay lên"), body: t("The engine throws hot gas down very fast. The gas pushes back and the rocket goes up.", "Động cơ phụt khí nóng xuống rất nhanh. Khí đẩy ngược lại và tên lửa bay lên.") },
    { icon: "🛢️", title: t("Fuel is heavy", "Nhiên liệu rất nặng"), body: t("More fuel burns for longer, but the engines must lift it first. Rocket builders look for the right balance. (Our lab leaves out the drag of the air.)", "Nhiều nhiên liệu thì cháy lâu hơn, nhưng động cơ phải nhấc được nó trước đã. Người chế tạo phải tìm sự cân bằng. (Trò chơi này bỏ qua sức cản của không khí.)") },
    { icon: "🪶", title: t("Lighter every second", "Nhẹ dần từng giây"), body: t("As fuel burns away, the rocket gets lighter and speeds up. Big rockets drop their empty parts too.", "Nhiên liệu cháy dần, tên lửa nhẹ đi và tăng tốc. Tên lửa lớn còn thả bỏ những phần đã cạn.") },
    { icon: "🛰️", title: t("Up is not enough", "Bay lên thôi chưa đủ"), body: t("To stay in space, a rocket must also race sideways at about 28,000 km an hour. Then it keeps falling around the Earth.", "Muốn ở lại vũ trụ, tên lửa còn phải lao ngang khoảng 28.000 km mỗi giờ. Khi đó nó cứ rơi vòng quanh Trái Đất.") },
  ],
  prove: [
    {
      question: t("Your rocket roars but stays on the ground. What would help?", "Tên lửa gầm vang nhưng vẫn nằm trên mặt đất. Cách nào giúp được?"),
      choices: [t("Add another fuel tank", "Thêm một bình nhiên liệu"), t("Paint it red", "Sơn màu đỏ"), t("Add another engine", "Thêm một động cơ")],
      correct: 2,
      why: t("The push must be stronger than the rocket's weight.", "Lực đẩy phải lớn hơn trọng lượng của tên lửa."),
    },
    {
      question: t("What pushes a rocket when it is already in space?", "Khi đã ở ngoài vũ trụ, cái gì đẩy tên lửa đi?"),
      choices: [t("Its own gas shooting out", "Khí của chính nó phụt ra"), t("The air behind it, pushing hard", "Không khí phía sau đẩy nó tới"), t("The launch pad", "Bệ phóng")],
      correct: 0,
      why: t("A rocket pushes on its own gas, so it doesn't need any air.", "Tên lửa đẩy vào chính luồng khí của mình nên không cần không khí."),
    },
  ],
  badge: t("Space Engineer", "Kỹ sư vũ trụ"),
  together: t("Ask a grown-up to blow up a balloon, then let it go. Which way does the air go, and which way does the balloon go?", "Nhờ người lớn thổi một quả bóng bay rồi bạn thả ra. Không khí bay về phía nào, còn quả bóng bay về phía nào?"),
  togetherGrownUp: t("Blow up a balloon, then let it go. Which way does the air go, and which way does the balloon go? Keep balloons away from small children, who can choke on them.", "Thổi một quả bóng bay rồi thả ra. Không khí bay về phía nào, còn quả bóng bay về phía nào? Để bóng bay xa tầm tay trẻ nhỏ vì trẻ có thể bị hóc."),
  sources: [
    { title: "NASA Glenn: Rocket Principles", url: "https://www.grc.nasa.gov/www/k-12/rocket/TRCRocket/rocket_principles.html" },
    { title: "NASA Glenn: Ideal Rocket Equation", url: "https://www.grc.nasa.gov/www/k-12/rocket/rktpow.html" },
  ],
});
