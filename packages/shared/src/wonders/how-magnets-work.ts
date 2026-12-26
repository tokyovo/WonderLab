import { defineWonder, t } from "../wonder.ts";

export const howMagnetsWork = defineWonder({
  slug: "how-magnets-work",
  color: "berry",
  icon: "🧲",
  title: t("The Paper Clip Jump", "Kẹp giấy nhảy lên"),
  hook: t("Can the weakest magnet beat the strongest one?", "Nam châm yếu nhất có thắng được nam châm mạnh nhất không?"),
  guess: {
    question: t("A strong magnet is held high above some paper clips. A weak one almost touches them. Which lifts more?", "Một nam châm mạnh ở cao phía trên đám kẹp giấy. Một nam châm yếu ở sát ngay chúng. Cái nào hút được nhiều hơn?"),
    choices: [t("The strong one, far away", "Cái mạnh ở xa"), t("The weak one, very close", "Cái yếu ở sát"), t("Both lift the same", "Hai cái bằng nhau")],
    correct: 1,
    why: t("A magnet's pull fades very fast as you move away. Being close can beat being strong.", "Càng ra xa, lực hút của nam châm càng yếu đi rất nhanh. Ở gần có thể thắng cả nam châm mạnh."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "magnet",
      icon: "🧲",
      sliders: [
        { name: t("Magnet strength", "Độ mạnh của nam châm"), icon: "💪", unit: "", min: 1, max: 5, step: 1, start: 3 },
        { name: t("Distance to the clips", "Khoảng cách tới kẹp giấy"), icon: "📏", unit: "mm", min: 1, max: 10, step: 1, start: 9 },
      ],
      formula: { kind: "product", base: 40, factors: [1, -2] },
      output: { name: t("Clips it can lift", "Số kẹp hút được"), unit: "", digits: 0 },
      bands: [
        { below: 3, name: t("Too far: the clips hardly stir", "Xa quá: kẹp giấy gần như nằm im"), mood: "low" },
        { below: 20, name: t("A few clips jump up", "Vài chiếc kẹp nhảy lên"), mood: "good" },
        { below: null, name: t("Snap! A whole bunch", "Tách! Hút cả chùm"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make a few clips jump up", "Làm vài chiếc kẹp nhảy lên"), goal: { kind: "band", index: 1 } },
      { text: t("Lift a bunch with the weakest magnet", "Hút cả chùm bằng nam châm yếu nhất"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 1 }] } },
      { text: t("Use the strongest magnet, but leave the clips lying still", "Dùng nam châm mạnh nhất mà kẹp vẫn nằm im"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 5 }] } },
    ],
    kids: [
      { text: t("Make a few clips jump up", "Làm vài chiếc kẹp nhảy lên"), goal: { kind: "band", index: 1 } },
      { text: t("Grab a whole bunch of clips", "Hút lên cả một chùm kẹp giấy"), goal: { kind: "band", index: 2 } },
      { text: t("Grab a bunch with a weak magnet", "Hút cả chùm bằng một nam châm yếu"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 2 }] } },
    ],
    shots: [
      null,
      null,
      { values: [4, 3] },
      null,
    ],
  },
  story: [
    { icon: "📏", title: t("Close is powerful", "Càng gần càng khỏe"), body: t("In our lab, twice as far means only a quarter of the pull. This is a simple model. Between two real magnets that are far apart, the force fades even faster.", "Trong trò chơi, xa gấp đôi thì lực hút chỉ còn một phần tư. Đây là cách tính đơn giản. Với hai nam châm thật ở xa nhau, lực còn yếu đi nhanh hơn nữa.") },
    { icon: "🧭", title: t("Tiny teams inside", "Những đội tí hon bên trong"), body: t("Iron is full of tiny magnets. They stand in teams called domains. In plain iron the teams point every which way. In a magnet, most of them point the same way.", "Trong sắt có vô số nam châm tí hon, đứng thành từng đội. Ở miếng sắt thường, mỗi đội quay một hướng. Ở nam châm, phần lớn các đội cùng quay về một hướng.") },
    { icon: "📎", title: t("The clip joins in", "Kẹp giấy cũng thành nam châm"), body: t("Bring a magnet near a steel clip, and the teams inside the clip turn to line up. For a moment the clip is a magnet too. That's why it jumps!", "Khi nam châm đến gần, các đội bên trong chiếc kẹp thép quay lại thẳng hàng. Lúc đó chiếc kẹp cũng thành nam châm. Vì thế nó nhảy lên!") },
    { icon: "🧲", title: t("Two ends, always", "Lúc nào cũng có hai cực"), body: t("Every magnet has a north and a south pole. Different poles pull together. Same poles push apart. Cut a magnet in half, and each piece has two poles again.", "Nam châm nào cũng có cực Bắc và cực Nam. Hai cực khác tên hút nhau, hai cực cùng tên đẩy nhau. Cắt đôi nam châm, mỗi nửa lại có đủ hai cực.") },
  ],
  prove: [
    {
      question: t("A magnet is too weak to lift a clip. What helps most?", "Nam châm chưa hút nổi chiếc kẹp. Cách nào giúp nhiều nhất?"),
      choices: [t("Move it much closer", "Đưa nó lại thật gần"), t("Paint it red", "Sơn nó màu đỏ"), t("Hold it very still for an hour", "Giữ yên nó một tiếng đồng hồ")],
      correct: 0,
      why: t("Halve the distance and the pull grows by a lot more than double.", "Khoảng cách còn một nửa thì lực hút tăng lên nhiều hơn gấp đôi."),
    },
    {
      question: t("You break a bar magnet in the middle. What do you get?", "Bạn bẻ đôi một thanh nam châm thẳng. Bạn được gì?"),
      choices: [t("One north piece and one south piece", "Một nửa cực Bắc, một nửa cực Nam"), t("Two bits of plain iron", "Hai mẩu sắt thường"), t("Two smaller magnets", "Hai nam châm nhỏ hơn")],
      correct: 2,
      why: t("The teams inside still line up, so each piece has its own north and south.", "Các đội bên trong vẫn thẳng hàng, nên mỗi mẩu vẫn có cực Bắc và cực Nam."),
    },
  ],
  badge: t("Magnet Master", "Bậc thầy nam châm"),
  together: t("Hunt for hidden helpers: a fridge door, a bag clasp, a speaker. Which ones use a magnet? Grown-ups: keep small, strong magnets away from children. Two swallowed magnets can badly hurt the tummy. If a child may have swallowed any, go to hospital right away.", "Cùng đi tìm nam châm giấu trong nhà: cửa tủ lạnh, khóa túi, loa. Cái nào có nam châm? Bố mẹ nhớ cất nam châm nhỏ mà mạnh xa tầm tay trẻ. Nuốt phải hai viên có thể gây tổn thương nặng trong bụng. Nếu nghi trẻ nuốt nam châm, dù chỉ một viên, hãy đưa đến bệnh viện ngay."),
  sources: [
    { title: "National MagLab: Magnetic Domains", url: "https://nationalmaglab.org/magnet-academy/watch-play/interactive-tutorials/magnetic-domains/" },
    { title: "UCF College Physics: Ferromagnets and Electromagnets", url: "https://pressbooks.online.ucf.edu/phy2053bc/chapter/ferromagnets-and-electromagnets/" },
    { title: "National Geographic Education: Magnetism", url: "https://education.nationalgeographic.org/resource/magnetism/" },
    { title: "Wikipedia: Magnetic dipole–dipole interaction", url: "https://en.wikipedia.org/wiki/Magnetic_dipole%E2%80%93dipole_interaction" },
    { title: "American Academy of Pediatrics: Dangers of Magnetic Toys", url: "https://www.healthychildren.org/English/safety-prevention/at-home/Pages/Dangers-of-Magnetic-Toys-and-Fake-Piercings.aspx" },
    { title: "Wikipedia: Magnetic domain", url: "https://en.wikipedia.org/wiki/Magnetic_domain" },
    { title: "Wikipedia: Neodymium magnet", url: "https://en.wikipedia.org/wiki/Neodymium_magnet" },
  ],
});
