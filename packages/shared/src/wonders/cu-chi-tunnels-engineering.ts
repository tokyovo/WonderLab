import { defineWonder, t } from "../wonder.ts";

export const cuChiTunnelsEngineering = defineWonder({
  slug: "cu-chi-tunnels-engineering",
  color: "earth",
  icon: "🕳️",
  title: t("A Town Under the Ground", "Ngôi làng dưới lòng đất"),
  hook: t("Dig a safe, deep room, and keep the air fresh for everyone in it.", "Đào căn phòng thật sâu mà mọi người vẫn có không khí để thở."),
  guess: {
    question: t("Deep rooms were the best shelter. So why couldn't everyone just live in the deepest one?", "Phòng càng sâu càng dễ trú ẩn. Vậy sao không cho tất cả mọi người ở phòng sâu nhất?"),
    choices: [t("It snows down there", "Dưới đó có tuyết rơi"), t("The sun is too bright", "Nắng quá chói"), t("The air gets stale", "Không khí bị ngột ngạt")],
    correct: 2,
    why: t("Fresh air has a long way to travel to a deep room, and every person uses some of it.", "Không khí trong lành phải đi đường dài mới xuống tới phòng sâu, mà ai cũng cần thở."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "tunnel",
      icon: "🌬️",
      sliders: [
        { name: t("How deep the room is", "Độ sâu của phòng"), icon: "⛏️", unit: "m", min: 2, max: 12, step: 1, start: 6 },
        { name: t("Air holes to the surface", "Số lỗ thông hơi lên mặt đất"), icon: "🌬️", unit: "", min: 1, max: 10, step: 1, start: 2 },
        { name: t("People in the room", "Số người trong phòng"), icon: "🧑", unit: "", min: 2, max: 10, step: 1, start: 8 },
      ],
      formula: { kind: "product", base: 28, factors: [-0.5, 1, -1] },
      output: { name: t("Fresh air score", "Điểm không khí"), unit: "/100", digits: 0 },
      bands: [
        { below: 8, name: t("Stuffy! Everyone feels sleepy", "Ngột ngạt! Ai cũng lờ đờ"), mood: "low" },
        { below: 20, name: t("Fresh enough for everyone", "Đủ thoáng cho mọi người"), mood: "good" },
        { below: null, name: t("Very airy: there is room for more people", "Rất thoáng: còn chỗ cho thêm người"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Go 8 m down or deeper and keep the air fresh enough", "Xuống sâu từ 8 m mà không khí vẫn đủ thoáng"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 8 }] } },
      { text: t("Ten people need shelter. Keep their air fresh", "Mười người cần chỗ trú. Giữ cho họ đủ không khí"), goal: { kind: "band", index: 1, where: [{ slider: 2, min: 10 }] } },
      { text: t("Go 10 m deep or more, with 4 air holes at most", "Xuống sâu từ 10 m, chỉ dùng tối đa 4 lỗ thông hơi"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 10 }, { slider: 1, max: 4 }] } },
    ],
    kids: [
      { text: t("Open air holes until it's just fresh enough", "Mở thêm lỗ thông hơi cho vừa đủ thoáng"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 3 }] } },
      { text: t("Dig deep down and keep the air fresh", "Đào thật sâu mà vẫn đủ thoáng"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 9 }] } },
      { text: t("Fill the room with people. Keep it fresh", "Cho phòng đông kín người mà vẫn đủ thoáng"), goal: { kind: "band", index: 1, where: [{ slider: 2, min: 10 }] } },
    ],
    shots: [
      null,
      { values: [6, 10, 4] },
      null,
      { values: [9, 1, 10] },
    ],
  },
  story: [
    { icon: "🧱", title: t("Soil that sets like brick", "Đất cứng như gạch"), body: t("Củ Chi stands on old clay full of iron. It is soft enough to dig when damp and turns hard as it dries. The ground is also high, so diggers can go down before they reach water.", "Củ Chi nằm trên nền đất sét pha đá ong, giàu sắt. Đất ẩm thì đào được, khô lại thì rất cứng. Vùng này lại cao, nên phải xuống khá sâu mới gặp nước ngầm.") },
    { icon: "🌬️", title: t("Slanted air holes", "Lỗ thông hơi đào xiên"), body: t("Air holes were dug at a slant to help keep rain out. Many faced the wind, and some faced east to catch the morning light. On top, they looked like termite mounds.", "Lỗ thông hơi được đào xiên để mưa khó rơi vào. Nhiều lỗ hướng về phía gió, có lỗ quay về hướng đông để đón nắng sớm. Nhìn bên trên chúng giống như ụ mối.") },
    { icon: "🍚", title: t("Cooking without a cloud", "Nấu ăn không tỏa khói"), body: t("The Hoàng Cầm stove, named after an army cook, sent smoke through long, covered trenches. It cooled and spread out until only a thin mist was left. There were wells and sleeping rooms too.", "Bếp Hoàng Cầm mang tên người lính nấu ăn nghĩ ra nó. Khói đi qua những rãnh dài phủ kín rồi tỏa ra chỉ còn như làn sương mỏng. Trong địa đạo còn có giếng nước và chỗ ngủ.") },
    { icon: "🕯️", title: t("Why people went below", "Vì sao phải xuống lòng đất"), body: t("There was a long war, and bombs fell on this land. People went underground to stay alive. It was dark, hot and crowded. The air score in our game is made up, but the problem was real.", "Ngày ấy có chiến tranh kéo dài, bom rơi xuống vùng đất này. Người ta xuống lòng đất để được sống. Dưới đó tối, nóng và chật. Điểm không khí là do trò chơi đặt ra, còn khó khăn thì có thật.") },
  ],
  prove: [
    {
      question: t("Rain is pouring into an air hole. What is the clever fix?", "Mưa rơi thẳng vào lỗ thông hơi. Cách sửa nào thông minh?"),
      choices: [t("Close every hole for good", "Bịt kín hết các lỗ mãi mãi"), t("Dig the hole at a slant", "Đào lỗ xiên đi"), t("Dig the room deeper", "Đào phòng sâu thêm")],
      correct: 1,
      why: t("A slanted hole still lets air through, but rain can't fall straight down it.", "Lỗ xiên vẫn cho không khí đi qua, mà mưa không rơi thẳng xuống được."),
    },
    {
      question: t("Why were tunnels not dug in the low, wet Mekong Delta?", "Vì sao người ta không đào địa đạo ở vùng trũng ngập nước của Đồng bằng sông Cửu Long?"),
      choices: [t("They would fill with water", "Nước sẽ tràn đầy địa đạo"), t("The soil there is solid gold", "Đất ở đó toàn là vàng"), t("Nobody lived there", "Không ai sống ở đó")],
      correct: 0,
      why: t("In the delta, water lies just under the surface. Củ Chi is higher and drier.", "Ở đồng bằng, nước ngầm nằm ngay dưới mặt đất. Củ Chi thì cao và khô hơn."),
    },
  ],
  badge: t("Underground Engineer", "Kỹ sư lòng đất"),
  together: t("Build a pillow fort with a blanket roof and sit inside with a grown-up. Is it getting warm? Open a gap low on one side and another high on the other. What changes?", "Dựng cái lều bằng gối và chăn rồi cùng người lớn chui vào ngồi. Có thấy nóng dần không? Mở một khe thấp ở bên này và một khe cao ở bên kia. Có gì thay đổi?"),
  togetherGrownUp: t("Build a pillow fort with a blanket roof and sit inside together. Is it getting warm? Open a gap low on one side and another high on the other. What changes?", "Dựng cái lều bằng gối và chăn rồi cùng chui vào ngồi. Có thấy nóng dần không? Mở một khe thấp ở bên này và một khe cao ở bên kia. Có gì thay đổi?"),
  sources: [
    { title: "Open Journal of Soil Science: Why were the soil tunnels of Cu Chi so resilient?", url: "https://file.scirp.org/Html/2-1660400_74005.htm" },
    { title: "VnExpress: 'Mạng nhện' dưới lòng đất thép Củ Chi", url: "https://vnexpress.net/mang-nhen-duoi-long-dat-thep-cu-chi-2161369.html" },
    { title: "History.com: Cu Chi Tunnels", url: "https://www.history.com/topics/vietnam-war/cu-chi-tunnels" },
    { title: "Wikipedia tiếng Việt: Địa đạo Củ Chi", url: "https://vi.wikipedia.org/wiki/%C4%90%E1%BB%8Ba_%C4%91%E1%BA%A1o_C%E1%BB%A7_Chi" },
    { title: "Wikipedia tiếng Việt: Bếp Hoàng Cầm", url: "https://vi.wikipedia.org/wiki/B%E1%BA%BFp_Ho%C3%A0ng_C%E1%BA%A7m" },
  ],
});
