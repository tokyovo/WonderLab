import { defineWonder, t } from "../wonder.ts";

export const howAngkorManagedWater = defineWonder({
  slug: "how-angkor-managed-water",
  color: "forest",
  icon: "🛕",
  title: t("Canal Builder of Angkor", "Thợ đào kênh ở Angkor"),
  hook: t("Tilt the canal just enough to carry water, but not enough to break it.", "Đào kênh dốc vừa đủ để nước chảy mà bờ kênh không vỡ."),
  guess: {
    question: t("You are digging an earth canal to carry water for years. How should it slope?", "Bạn đào con kênh đất để dẫn nước nhiều năm. Kênh nên dốc thế nào?"),
    choices: [t("Very steep, so the water rushes", "Thật dốc cho nước chảy ào ào"), t("Only a tiny bit downhill", "Chỉ hơi dốc một chút xíu"), t("Perfectly flat", "Phẳng tuyệt đối")],
    correct: 1,
    why: t("Too steep, and fast water eats the banks. Too flat, and slow water drops its sand and blocks the canal.", "Dốc quá, nước xiết sẽ khoét bờ. Phẳng quá, nước lững lờ thả cát xuống và làm kênh bị tắc."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "canal",
      icon: "🛕",
      sliders: [
        { name: t("Drop for every kilometer", "Độ dốc: mỗi km thấp xuống"), icon: "📐", unit: "cm", min: 2, max: 40, step: 2, start: 4 },
        { name: t("How deep the water is", "Mực nước trong kênh"), icon: "🌧️", unit: "m", min: 0.5, max: 4, step: 0.5, start: 1 },
      ],
      formula: { kind: "product", base: 0.1265, factors: [0.5, 0.667] },
      output: { name: t("Speed of the water", "Tốc độ dòng nước"), unit: "m/s", digits: 2 },
      bands: [
        { below: 0.3, name: t("Too slow: sand settles and blocks the canal", "Chậm quá: cát lắng xuống làm tắc kênh"), mood: "low" },
        { below: 0.8, name: t("Just right: water reaches the rice", "Vừa đẹp: nước về tới ruộng lúa"), mood: "good" },
        { below: null, name: t("Too fast: the water eats the banks!", "Nhanh quá: nước khoét vỡ bờ kênh!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Fill the canal 2 m deep or more and keep the speed just right", "Cho nước sâu từ 2 m mà tốc độ vẫn vừa đẹp"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 2 }] } },
      { text: t("Dry year: the water is only 0.5 m deep. Keep it moving", "Năm hạn: nước chỉ sâu 0,5 m. Giữ cho nước vẫn chảy"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 0.5 }] } },
      { text: t("Flood year: water 3.5 m deep or more. Save the banks", "Năm lũ: nước sâu từ 3,5 m. Hãy giữ lấy bờ kênh"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 3.5 }] } },
    ],
    kids: [
      { text: t("Make the water rush too fast", "Làm nước chảy ào ào, nhanh quá mức"), goal: { kind: "band", index: 2 } },
      { text: t("Make a steeper canal, but keep it just right", "Đào kênh dốc hơn mà nước vẫn vừa đẹp"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 10 }] } },
      { text: t("Fill the canal deep, but keep it gentle", "Cho nước thật sâu mà vẫn chảy vừa đẹp"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 3 }] } },
    ],
    shots: [
      null,
      null,
      { values: [10, 2] },
      { values: [40, 4] },
    ],
  },
  story: [
    { icon: "🌧️", title: t("Too much, then too little", "Lúc thừa, lúc thiếu"), body: t("Around Angkor in Cambodia, it rains hard for about half the year and hardly at all in the other half. The Khmer people needed to calm the floods and save water for later.", "Ở vùng Angkor của Campuchia, nửa năm mưa như trút, nửa năm gần như không mưa. Người Khmer phải vừa chế ngự lũ, vừa để dành nước cho mùa khô.") },
    { icon: "🏞️", title: t("A lake built above the ground", "Hồ nước nổi trên mặt đất"), body: t("They piled earth into long banks and let water fill the space inside. Such a lake is called a baray. The West Baray is almost 8 km long. Boats still cross it today!", "Họ đắp đất thành những bờ dài rồi cho nước đổ vào giữa. Hồ như thế gọi là baray. Hồ Tây Baray dài gần 8 km. Đến nay thuyền vẫn đi lại trên hồ!") },
    { icon: "🕸️", title: t("A web of water", "Mạng lưới nước"), body: t("Canals linked the hills, the barays, the temple moats and the big lake, Tonlé Sap. Water was slowed and spread out in the north, stored in the middle and let go in the south.", "Kênh đào nối vùng đồi, các hồ baray, hào nước quanh đền và Biển Hồ (Tonlé Sap). Nước được dàn ra ở phía bắc, trữ ở giữa rồi thoát đi ở phía nam.") },
    { icon: "⚡", title: t("One canal, two kinds of year", "Một con kênh, hai kiểu thời tiết"), body: t("Did you notice? A slope that is good in a dry year breaks in a flood. In the 1300s, long droughts and then huge rains hit Angkor. Many scientists think this damaged its water system.", "Bạn có nhận ra không? Độ dốc hợp với năm hạn lại làm vỡ bờ khi có lũ. Thế kỷ 14, Angkor gặp hạn dài rồi mưa rất lớn. Nhiều nhà khoa học cho rằng hệ thống nước đã hư hại vì thế.") },
  ],
  prove: [
    {
      question: t("Your canal works well. Then a storm makes the water four times as deep. What happens to its speed?", "Kênh đang chảy tốt thì bão đến, nước sâu gấp bốn lần. Tốc độ dòng nước sẽ ra sao?"),
      choices: [t("It goes up", "Chảy nhanh hơn"), t("It stays the same", "Giữ nguyên"), t("The water stops", "Nước ngừng chảy")],
      correct: 0,
      why: t("In deep water, less of the flow rubs against the bottom and sides, so it runs faster.", "Nước càng sâu thì phần bị đáy và bờ kênh cản lại càng ít, nên chảy nhanh hơn."),
    },
    {
      question: t("A slow canal is filling up with sand. What could help?", "Con kênh nước chảy chậm đang đầy dần cát. Cách nào giúp được?"),
      choices: [t("Make it perfectly flat", "Làm cho kênh phẳng hẳn"), t("Pour in more sand", "Đổ thêm cát vào"), t("Give it a little more slope", "Cho kênh dốc thêm một chút")],
      correct: 2,
      why: t("A little more slope makes the water faster, so it can carry the sand along.", "Dốc thêm một chút thì nước chảy nhanh hơn và cuốn cát đi theo."),
    },
  ],
  badge: t("Master of the Baray", "Người giữ hồ baray"),
  together: t("Make a long sand hill in a tray and draw a canal down it with your finger. Pour water slowly. Then tilt the tray more and pour again. When do the banks break?", "Đắp một dải cát dài trong khay rồi dùng ngón tay vạch một con kênh. Rót nước thật chậm. Kê khay dốc hơn và rót lại. Lúc nào thì bờ kênh vỡ?"),
  sources: [
    { title: "Evans and others, PNAS: A comprehensive archaeological map of Angkor", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1964867/" },
    { title: "Penn Museum: Two thousand years of engineering genius on the Angkor plain", url: "https://www.penn.museum/sites/expedition/two-thousand-years-of-engineering-genius-on-the-angkor-plain/" },
    { title: "National Geographic: Angkor Wat's collapse from climate change", url: "https://www.nationalgeographic.com/science/article/angkor-wat-civilization-collapsed-floods-drought-climate-change" },
    { title: "FAO: Water speed and roughness in open canals", url: "https://www.fao.org/fishery/static/FAO_Training/FAO_Training/General/x6708e/x6708e08.htm" },
    { title: "Remote Sensing: Water management and defense at Angkor", url: "https://mdpi.com/2072-4292/13/11/2094" },
    { title: "Wikipedia: West Baray", url: "https://en.wikipedia.org/wiki/West_Baray" },
  ],
});
