import { defineWonder, t } from "../wonder.ts";

export const greatPyramid = defineWonder({
  slug: "great-pyramid",
  color: "earth",
  icon: "🐪",
  title: t("Pull the Giant Stone", "Kéo tảng đá khổng lồ"),
  hook: t("Move a stone as heavy as a big car, using ropes, sand and one clever trick.", "Kéo tảng đá nặng như chiếc ô tô lớn bằng dây, cát và một mẹo hay."),
  guess: {
    question: t("Workers drag a heavy stone on a sledge. Someone pours a little water on the sand in front. What happens?", "Thợ kéo tảng đá nặng trên xe trượt. Có người rưới một ít nước lên cát phía trước. Điều gì xảy ra?"),
    choices: [t("The sledge sinks and gets stuck", "Xe trượt lún xuống và mắc kẹt"), t("Nothing changes", "Không có gì thay đổi"), t("The sledge slides more easily", "Xe trượt đi dễ hơn")],
    correct: 2,
    why: t("Damp sand is firm, so it doesn't pile up in front. With just enough water, workers need about half the pull.", "Cát ẩm chắc lại nên không dồn đống phía trước. Rưới nước vừa đủ thì chỉ cần khoảng một nửa lực kéo."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "pyramid",
      icon: "🪨",
      sliders: [
        { name: t("Slope of the ramp", "Độ dốc của đường"), icon: "📐", unit: "%", min: 5, max: 40, step: 5, start: 40 },
        { name: t("Water in the sand", "Nước trong cát"), icon: "💧", unit: "%", min: 0, max: 5, step: 1, start: 0 },
      ],
      formula: { kind: "sum", base: 30, factors: [0.6, -3] },
      output: { name: t("Workers needed", "Số thợ cần có"), unit: "", digits: 0 },
      bands: [
        { below: 25, name: t("A small team can do it!", "Một đội nhỏ là kéo được!"), mood: "good" },
        { below: 40, name: t("It moves, but you need a big team", "Đá nhúc nhích, nhưng cần đội đông"), mood: "low" },
        { below: null, name: t("Stuck! Too many workers for one rope team", "Kẹt rồi! Cần quá nhiều thợ"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Get a big team to move the stone up a ramp of 30% or steeper", "Dùng một đội đông kéo đá lên dốc từ 30% trở lên"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 30 }] } },
      { text: t("Move it with a small team, fewer than 25", "Kéo đá bằng đội nhỏ, chưa tới 25 người"), goal: { kind: "band", index: 0 } },
      { text: t("Use a small team on a ramp of 15% or steeper", "Dùng đội nhỏ trên đường dốc từ 15% trở lên"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 15 }] } },
    ],
    kids: [
      { text: t("Get a big team to move the stone", "Gọi một đội thật đông kéo đá đi"), goal: { kind: "band", index: 1 } },
      { text: t("Keep the ramp steep, but wet the sand", "Giữ đường thật dốc, tưới nước cho đá trượt"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 30 }, { slider: 1, min: 1 }] } },
      { text: t("Now let a small team pull it", "Giờ để một đội nhỏ kéo thôi nhé"), goal: { kind: "band", index: 0 } },
    ],
    shots: [
      null,
      { values: [20, 5] },
      { values: [5, 3] },
      null,
    ],
  },
  story: [
    { icon: "🪨", title: t("Millions of blocks", "Hàng triệu khối đá"), body: t("The Great Pyramid was built about 4,500 years ago as a tomb for King Khufu. It has about 2.3 million blocks. Our lab uses one of about 2.5 tonnes, and its worker numbers are simplified.", "Kim tự tháp lớn được xây khoảng 4.500 năm trước để làm lăng mộ cho vua Khufu. Nó có chừng 2,3 triệu khối đá. Trò chơi dùng một khối nặng khoảng 2,5 tấn, còn số thợ được tính đơn giản.") },
    { icon: "💧", title: t("The wet sand trick", "Mẹo rưới nước lên cát"), body: t("Water makes sand grains stick together, so the ground gets firm. An old Egyptian wall painting shows a man pouring water in front of a sledge. Too much water spoils the trick.", "Nước làm các hạt cát dính vào nhau nên mặt cát chắc lại. Một bức tranh tường Ai Cập cổ vẽ người đang rót nước trước xe trượt. Nhiều nước quá thì mẹo này lại hỏng.") },
    { icon: "📐", title: t("Gentle or steep?", "Dốc thoải hay dốc đứng?"), body: t("A gentle ramp is easier to pull on. But to reach the same height it must be longer, and that means more work to build it. Builders had to choose.", "Đường dốc thoải thì kéo nhẹ hơn. Nhưng muốn lên cùng độ cao, nó phải dài hơn, nên xây tốn công hơn. Người thợ phải lựa chọn.") },
    { icon: "🔍", title: t("The puzzle is still open", "Câu đố chưa có lời giải"), body: t("Ropes, sledges, boats and ramps all helped. But nobody has found the plan that shows exactly how the ramps looked. Scientists are still searching for clues.", "Dây kéo, xe trượt, thuyền và đường dốc đều góp sức. Nhưng chưa ai tìm thấy bản vẽ cho biết đường dốc trông thế nào. Các nhà khoa học vẫn đang tìm manh mối.") },
  ],
  prove: [
    {
      question: t("Your team can't pull the stone up. Which change makes it easier?", "Đội của bạn không kéo nổi đá lên. Thay đổi nào giúp nhẹ hơn?"),
      choices: [t("A gentler, longer ramp", "Đường dốc thoải hơn và dài hơn"), t("A steeper, shorter ramp", "Đường dốc đứng hơn và ngắn hơn"), t("A second stone on top", "Đặt thêm một tảng đá lên trên")],
      correct: 0,
      why: t("On a gentle ramp you lift the stone little by little, so each pull is lighter.", "Trên đường dốc thoải, đá được nâng lên từng chút một nên mỗi lần kéo nhẹ hơn."),
    },
    {
      question: t("Why does dry sand make a sledge hard to pull?", "Vì sao kéo xe trượt trên cát khô lại nặng?"),
      choices: [t("Dry sand is a magnet for heavy stones", "Cát khô là nam châm hút các tảng đá"), t("It piles up in front of the sledge", "Cát dồn thành đống phía trước xe"), t("Dry sand is always hot", "Cát khô lúc nào cũng nóng")],
      correct: 1,
      why: t("The team has to push through a little hill of sand all the way.", "Cả đội phải vừa kéo đá vừa đẩy một đụn cát nhỏ suốt quãng đường."),
    },
  ],
  badge: t("Pyramid Engineer", "Kỹ sư kim tự tháp"),
  together: t("Tie a string to a small box of books. Pull it up a gentle board, then a steep one. Which pull feels harder?", "Buộc dây vào một hộp sách nhỏ. Kéo nó lên tấm ván dốc thoải, rồi lên tấm ván dốc hơn. Lần nào nặng tay hơn?"),
  sources: [
    { title: "University of Amsterdam: Pyramid stones over wet sand", url: "https://iop.uva.nl/news/2014/prl-egyptian-pyramids" },
    { title: "Live Science: 4,500-year-old ramp at Hatnub", url: "https://www.livescience.com/63978-great-pyramid-ramp-discovered.html" },
    { title: "Wikipedia: Egyptian pyramid construction techniques", url: "https://en.wikipedia.org/wiki/Egyptian_pyramid_construction_techniques" },
  ],
});
