import { defineWonder, t } from "../wonder.ts";

export const muCangChaiRiceTerraces = defineWonder({
  slug: "mu-cang-chai-rice-terraces",
  color: "forest",
  icon: "🪜",
  title: t("Water on a Mountain", "Giữ nước trên núi"),
  hook: t("Keep a rice field wet on a steep mountain, in dry days and in storms.", "Giữ nước cho ruộng lúa trên núi dốc, cả ngày khô lẫn ngày mưa to."),
  guess: {
    question: t("Water keeps leaking down through the floor of a rice field. What do farmers do?", "Nước cứ thấm mất xuống đáy ruộng. Bà con làm gì?"),
    choices: [t("Stir the wet soil into soft mud", "Cày bừa đất ướt cho nhuyễn thành bùn"), t("Cover the floor with stones", "Lát đá kín đáy ruộng"), t("Dig the field much deeper", "Đào ruộng sâu hơn nhiều")],
    correct: 0,
    why: t("Stirring breaks the soil into very fine bits. They settle and block the tiny holes where water leaks out.", "Bừa kỹ làm đất tơi thành hạt rất mịn. Hạt mịn lắng xuống, bịt các lỗ nhỏ khiến nước khó thấm đi."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "terraces",
      icon: "🌾",
      sliders: [
        { name: t("Water from the stream", "Nước suối chảy vào"), icon: "🏞️", unit: "/10", min: 1, max: 10, step: 1, start: 3 },
        { name: t("Stirring the mud", "Bừa bùn cho nhuyễn"), icon: "🐃", unit: "/5", min: 1, max: 5, step: 1, start: 1 },
        { name: t("Gap in the mud wall", "Khe thoát nước trên bờ"), icon: "🚪", unit: "/5", min: 1, max: 5, step: 1, start: 1 },
      ],
      formula: { kind: "product", base: 0.8, factors: [1, 0.7, -0.7] },
      output: { name: t("Water in the field", "Nước trong ruộng"), unit: "cm", digits: 1 },
      bands: [
        { below: 3, name: t("Too dry: the rice is thirsty", "Khô quá: lúa khát nước"), mood: "low" },
        { below: 10, name: t("Just right: happy rice", "Vừa đẹp: lúa tươi tốt"), mood: "good" },
        { below: null, name: t("Too full: the mud wall may break!", "Đầy quá: bờ ruộng có thể vỡ!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Open the gap all the way, yet give the rice just enough water", "Mở khe thoát nước hết cỡ mà lúa vẫn vừa đủ nước"), goal: { kind: "band", index: 1, where: [{ slider: 2, min: 5 }] } },
      { text: t("Dry days: the stream gives 2 or less. Keep the rice happy", "Ngày khô: suối chỉ còn mức 2 trở xuống. Giữ cho lúa tươi tốt"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 2 }] } },
      { text: t("Storm! The stream is at 10 and the mud is fully stirred. Save the wall", "Mưa to! Suối ở mức 10, bùn đã bừa kỹ mức 5. Hãy cứu bờ ruộng"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 10 }, { slider: 1, min: 5 }] } },
    ],
    kids: [
      { text: t("Stir the mud until the rice is happy", "Bừa bùn thật nhuyễn cho lúa tươi tốt"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 3 }] } },
      { text: t("Use only a little water. Keep rice happy", "Suối ít nước thôi mà lúa vẫn tươi tốt"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 2 }] } },
      { text: t("Let the stream rush in. Keep rice happy", "Suối chảy ào vào mà lúa vẫn tươi tốt"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 8 }] } },
    ],
    shots: [
      null,
      { values: [3, 5, 2] },
      { values: [10, 3, 5] },
      null,
    ],
  },
  story: [
    { icon: "🌲", title: t("It starts in the forest", "Bắt đầu từ rừng"), body: t("Streams run down from the forest above. Farmers lead the water through ditches and split bamboo to the highest field. Water runs downhill by itself, so nobody needs a pump.", "Suối chảy xuống từ khu rừng trên cao. Bà con dẫn nước theo mương và máng tre vào thửa ruộng cao nhất. Nước tự chảy xuống dốc nên không cần máy bơm.") },
    { icon: "🐃", title: t("Mud that holds water", "Lớp bùn giữ nước"), body: t("Farmers, often with buffalo, stir the wet soil again and again. The finest bits settle into a smooth layer. Water can pass through it only slowly.", "Bà con cày bừa đất ướt nhiều lần, thường có trâu giúp sức. Những hạt mịn nhất lắng xuống thành một lớp nhẵn. Nước chỉ thấm qua lớp ấy rất chậm.") },
    { icon: "🚪", title: t("One gap, many fields", "Một khe nhỏ, nhiều thửa ruộng"), body: t("Each field has a small gap in its wall. Extra water slips through to the field below, then the next one. The gap feeds the neighbors and keeps the wall safe.", "Trên bờ mỗi thửa ruộng có một khe nhỏ. Nước thừa theo khe chảy xuống thửa dưới, rồi thửa dưới nữa. Khe nước vừa nuôi ruộng bên dưới, vừa giữ cho bờ khỏi vỡ.") },
    { icon: "🏔️", title: t("Built by many families", "Công sức của nhiều gia đình"), body: t("Mostly Hmong farmers made these terraces, and grandparents teach the work to their grandchildren. Rice grows well in shallow water, often up to 10 cm deep. Our lab is a simple model.", "Phần lớn ruộng ở đây do bà con người Mông làm nên, ông bà dạy lại cho con cháu. Cây lúa ưa nước nông, thường không quá 10 cm. Trò chơi này chỉ là mô hình đơn giản.") },
  ],
  prove: [
    {
      question: t("A big storm fills the top field. What should the farmer do?", "Mưa to làm thửa ruộng trên cùng đầy nước. Bác nông dân nên làm gì?"),
      choices: [t("Close every gap", "Bịt kín mọi khe nước"), t("Open the gap wider", "Mở khe thoát nước rộng hơn"), t("Add more water", "Cho thêm nước vào")],
      correct: 1,
      why: t("Extra water must have a way out, or it pushes on the wall and may break it.", "Nước thừa phải có lối ra, nếu không nó ép vào bờ và có thể làm vỡ bờ."),
    },
    {
      question: t("How does water get from the top field to the bottom one?", "Nước đi từ thửa ruộng trên cùng xuống thửa dưới cùng bằng cách nào?"),
      choices: [t("People carry it in buckets", "Người ta gánh từng xô"), t("Buffalo drink it and walk down", "Trâu uống rồi đi xuống"), t("It flows down, step by step", "Nước chảy xuống từng bậc một")],
      correct: 2,
      why: t("Water flows downhill by itself. The steps just slow it down.", "Nước tự chảy xuống chỗ thấp. Các bậc ruộng chỉ làm nó chảy chậm lại."),
    },
  ],
  badge: t("Terrace Builder", "Người đắp ruộng bậc thang"),
  together: t("Outside, build a hill of damp sand with flat steps and little walls. Pour water on top. Which step holds it best?", "Ra sân, vun một quả đồi cát ẩm có những bậc phẳng và bờ nhỏ. Rót nước lên đỉnh. Bậc nào giữ nước tốt nhất?"),
  sources: [
    { title: "FAO Irrigation Water Management: water for paddy rice", url: "https://www.fao.org/4/t7202e/t7202e07.htm" },
    { title: "Wikipedia: Mù Cang Chải district", url: "https://en.wikipedia.org/wiki/M%C3%B9_Cang_Ch%E1%BA%A3i_district" },
    { title: "Wikipedia: Puddling (agriculture)", url: "https://en.wikipedia.org/wiki/Puddling_(agriculture)" },
  ],
});
