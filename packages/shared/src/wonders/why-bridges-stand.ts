import { defineWonder, t } from "../wonder.ts";

export const whyBridgesStand = defineWonder({
  slug: "why-bridges-stand",
  color: "sky",
  icon: "🌉",
  title: t("Don't Let It Sag!", "Đừng để cầu võng!"),
  hook: t("Five friends, one plank, one stream. Can everyone cross?", "Năm người bạn, một tấm ván, một con rạch. Ai cũng qua được chứ?"),
  guess: {
    question: t("A plank bridge bends too much. You swap it for one twice as thick. How much harder is it to bend?", "Cầu ván võng quá. Bạn thay bằng tấm ván dày gấp đôi. Nó khó uốn cong hơn mấy lần?"),
    choices: [t("2 times", "2 lần"), t("4 times", "4 lần"), t("8 times", "8 lần")],
    correct: 2,
    why: t("Thickness counts three times over: 2 × 2 × 2 is 8. A little extra thickness helps a lot!", "Độ dày được tính tới ba lần: 2 × 2 × 2 bằng 8. Dày thêm một chút là khỏe hơn nhiều!"),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "bridge",
      icon: "🧒",
      sliders: [
        { name: t("Gap between supports", "Khoảng cách hai trụ"), icon: "↔️", unit: "m", min: 2, max: 6, step: 0.5, start: 4 },
        { name: t("Thickness of the plank", "Độ dày tấm ván"), icon: "📏", unit: "cm", min: 2, max: 12, step: 1, start: 2 },
        { name: t("Children in the middle", "Số bạn đứng giữa cầu"), icon: "🧒", unit: "", min: 1, max: 5, step: 1, start: 1 },
      ],
      formula: { kind: "product", base: 3.33, factors: [3, -3, 1] },
      output: { name: t("How far it sags", "Cầu võng xuống"), unit: "cm", digits: 1 },
      bands: [
        { below: 2, name: t("Firm! Everyone can cross", "Vững chắc! Ai cũng qua được"), mood: "good" },
        { below: 10, name: t("Bouncy! Knees are wobbling", "Nhún nhảy! Run cả chân"), mood: "low" },
        { below: null, name: t("Far too saggy. Nobody should cross!", "Võng quá! Đừng ai bước lên!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make a bridge that stays firm under 3 children or more", "Làm cây cầu vẫn vững khi có từ 3 bạn đứng trên"), goal: { kind: "band", index: 0, where: [{ slider: 2, min: 3 }] } },
      { text: t("Keep it firm over a gap of 5 meters or more", "Giữ cầu vững khi hai trụ cách nhau từ 5 mét"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 5 }] } },
      { text: t("Hold 4 children on a plank of 4 cm or thinner", "Đỡ 4 bạn trên tấm ván dày không quá 4 cm"), goal: { kind: "band", index: 0, where: [{ slider: 1, max: 4 }, { slider: 2, min: 4 }] } },
    ],
    kids: [
      { text: t("Make the bridge nice and firm", "Làm cây cầu thật vững chắc"), goal: { kind: "band", index: 0 } },
      { text: t("Let five children stand on it safely", "Cho năm bạn đứng lên mà cầu vẫn vững"), goal: { kind: "band", index: 0, where: [{ slider: 2, min: 5 }] } },
      { text: t("Hold all five over a wide gap", "Đỡ cả năm bạn khi hai trụ cách xa"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 5 }, { slider: 2, min: 5 }] } },
    ],
    shots: [
      { values: [4, 4, 2] },
      { values: [2, 4, 2] },
      null,
      null,
    ],
  },
  story: [
    { icon: "🪵", title: t("Squeezed on top, stretched below", "Trên bị nén, dưới bị kéo"), body: t("Stand on a plank and it bends. The top gets squeezed and the bottom gets stretched. A bridge stands when its parts can take it. Our lab only shows the bend. Real builders also check that nothing snaps.", "Đứng lên tấm ván, nó cong xuống. Mặt trên bị nén lại, mặt dưới bị kéo giãn ra. Cầu đứng vững khi các bộ phận chịu được cả hai. Trò chơi này chỉ cho xem độ võng. Kỹ sư thật còn phải tính để cầu không gãy.") },
    { icon: "🏛️", title: t("The magic of a short gap", "Bí quyết: nhịp ngắn"), body: t("Halve the gap and the same load bends the plank 8 times less. So builders add a pillar in the middle. A long bridge can be many short ones in a row.", "Khoảng cách giảm một nửa thì cùng sức nặng ấy, ván võng ít hơn 8 lần. Vì thế người ta dựng thêm trụ ở giữa. Cầu dài có thể là nhiều nhịp ngắn nối nhau.") },
    { icon: "🧱", title: t("Arches love a squeeze", "Cầu vòm thích bị nén"), body: t("An arch passes the weight along its curve and into the ground. Every stone just gets pressed. Stone is great at that, so some Roman arches still stand.", "Vòm cầu truyền sức nặng theo đường cong xuống đất. Viên đá nào cũng chỉ bị ép lại. Đá chịu ép rất giỏi, nên nhiều vòm cầu La Mã vẫn còn đứng.") },
    { icon: "🌉", title: t("Hanging from cables", "Treo trên dây cáp"), body: t("Bridges with the longest gaps hang from steel cables, because steel is great at being pulled. Mỹ Thuận Bridge in Vietnam crosses the Tiền River with cables like the strings of a harp.", "Những cây cầu có nhịp dài nhất treo trên cáp thép, vì thép chịu kéo rất tốt. Cầu Mỹ Thuận bắc qua sông Tiền có những sợi cáp xòe ra như dây đàn.") },
  ],
  prove: [
    {
      question: t("You can't get a thicker plank. How do you stop the sag?", "Bạn không có ván dày hơn. Làm sao cho cầu bớt võng?"),
      choices: [t("Paint the plank a stronger color", "Sơn tấm ván"), t("Put a pillar in the middle", "Dựng một cây trụ ở giữa"), t("Use a longer plank", "Dùng tấm ván dài hơn")],
      correct: 1,
      why: t("The pillar cuts one long gap into two short ones, and short gaps sag far less.", "Cây trụ chia một khoảng dài thành hai khoảng ngắn. Khoảng ngắn thì võng ít hơn nhiều."),
    },
    {
      question: t("Why is stone good for an arch bridge?", "Vì sao đá hợp để xây cầu vòm?"),
      choices: [t("Stone is strong when squeezed", "Đá chịu nén rất khỏe"), t("Stone stretches like rubber", "Đá co giãn như cao su"), t("Stone is lighter than wood", "Đá nhẹ hơn gỗ")],
      correct: 0,
      why: t("In an arch, each stone is pressed against the next. Stone handles that well.", "Trong vòm cầu, viên đá này ép vào viên đá kia. Đá chịu ép rất tốt."),
    },
  ],
  badge: t("Bridge Builder", "Kỹ sư xây cầu"),
  together: t("Lay a sheet of paper across two books and add coins. Then fold the same sheet into a zigzag, like a paper fan. How many coins can it hold now?", "Bắc một tờ giấy qua hai chồng sách rồi đặt đồng xu hoặc cúc áo lên. Sau đó gấp tờ giấy ấy thành nếp như quạt giấy. Giờ nó đỡ được bao nhiêu?"),
  sources: [
    { title: "University of Manchester: Span and Deflection", url: "https://www.sites.se.manchester.ac.uk/structural-concepts/?p=996" },
    { title: "UC Santa Barbara Physics: Bending boards", url: "https://web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/32.30.html" },
    { title: "Golden Gate Bridge: Types of Bridges", url: "https://www.goldengate.org/exhibits/types-of-bridges/" },
    { title: "NOVA: Build a Bridge", url: "https://www.pbs.org/wgbh/nova/tech/build-bridge-p3.html" },
    { title: "Wikipedia: Mỹ Thuận Bridge", url: "https://en.wikipedia.org/wiki/M%E1%BB%B9_Thu%E1%BA%ADn_Bridge" },
    { title: "Wikipedia: List of longest suspension bridge spans", url: "https://en.wikipedia.org/wiki/List_of_longest_suspension_bridge_spans" },
    { title: "Wikipedia: Long Biên Bridge", url: "https://en.wikipedia.org/wiki/Long_Bi%C3%AAn_Bridge" },
    { title: "Wikipedia: Tacoma Narrows Bridge (1940)", url: "https://en.wikipedia.org/wiki/Tacoma_Narrows_Bridge_(1940)" },
    { title: "Wikipedia tiếng Việt: Cầu khỉ", url: "https://vi.wikipedia.org/wiki/C%E1%BA%A7u_kh%E1%BB%89" },
  ],
});
