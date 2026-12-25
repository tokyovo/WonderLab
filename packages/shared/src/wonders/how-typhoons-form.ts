import { defineWonder, t } from "../wonder.ts";

export const howTyphoonsForm = defineWonder({
  slug: "how-typhoons-form",
  color: "sky",
  icon: "🌀",
  title: t("Storm Forecaster", "Nhà dự báo bão"),
  hook: t("Be a scientist: find out what feeds a typhoon and what makes it fade.", "Làm nhà khoa học: tìm xem điều gì nuôi cơn bão và điều gì làm nó tan."),
  guess: {
    question: t("A strong typhoon moves from the sea onto land. What usually happens to its wind?", "Một cơn bão mạnh đi từ biển vào đất liền. Gió bão thường thay đổi thế nào?"),
    choices: [t("It gets stronger and stronger", "Càng lúc càng mạnh"), t("It never changes", "Không thay đổi gì"), t("It gets weaker", "Yếu dần đi")],
    correct: 2,
    why: t("Warm sea water is the typhoon's food. Over land it goes hungry and fades, though it can still bring heavy rain.", "Nước biển ấm là thức ăn của bão. Vào đất liền, bão bị đói nên yếu dần, dù vẫn có thể gây mưa to."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "typhoon",
      icon: "🌀",
      sliders: [
        { name: t("Warmth of the sea", "Nước biển ấm bao nhiêu"), icon: "🌡️", unit: "°C", min: 22, max: 31, step: 1, start: 26 },
        { name: t("High winds that tilt the storm", "Gió trên cao làm bão nghiêng"), icon: "💨", unit: "km/h", min: 5, max: 40, step: 5, start: 20 },
        { name: t("Part of the storm over the sea", "Phần cơn bão nằm trên biển"), icon: "🌊", unit: "%", min: 0, max: 100, step: 10, start: 100 },
      ],
      // Warmth^9.3 passes about 60 km/h near 26.5 °C and 270 km/h at 31 °C in calm high winds.
      formula: { kind: "product", base: 9.574e-14, factors: [9.3, -0.6, 1] },
      output: { name: t("Wind near the center", "Gió gần tâm bão"), unit: "km/h", digits: 0 },
      bands: [
        { below: 63, name: t("Clouds and rain, not a storm yet", "Mây và mưa, chưa thành bão"), mood: "good" },
        { below: 119, name: t("A tropical storm is spinning", "Đã thành bão, mây xoáy tròn"), mood: "low" },
        { below: null, name: t("Typhoon! A calm eye opens in the middle", "Bão rất mạnh! Mắt bão hiện ra ở giữa"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Find out when an eye opens", "Tìm xem khi nào mắt bão hiện ra"), goal: { kind: "band", index: 2 } },
      { text: t("Get an eye with the sea at 29 °C or less", "Tạo mắt bão khi biển từ 29 °C trở xuống"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 29 }] } },
      { text: t("Sea at 31, high winds at 5. Now make it fade", "Biển 31 °C, gió trên cao 5. Giờ hãy làm bão tan"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 31 }, { slider: 1, max: 5 }] } },
    ],
    kids: [
      { text: t("Make a storm that spins", "Tạo một cơn bão biết xoay tròn"), goal: { kind: "band", index: 1 } },
      { text: t("Make it so strong that an eye opens", "Làm bão mạnh đến khi mở mắt"), goal: { kind: "band", index: 2 } },
      { text: t("Push it from a warm sea onto land", "Đẩy bão từ biển ấm vào đất liền cho tan"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 28 }, { slider: 2, max: 20 }] } },
    ],
    shots: [
      null,
      { values: [31, 5, 100] },
      null,
      null,
    ],
  },
  story: [
    { icon: "♨️", title: t("The sea is the fuel", "Biển là nhiên liệu"), body: t("Over sea water of about 27 °C or more, warm, damp air rises. Up high it cools into clouds and lets out heat. That heat lifts more air, and new air rushes in below. That is the wind.", "Trên mặt biển ấm từ khoảng 27 °C, không khí ấm và ẩm bốc lên. Lên cao, nó lạnh đi thành mây và tỏa nhiệt. Nhiệt ấy đẩy thêm không khí lên, không khí mới ùa vào bên dưới. Đó là gió.") },
    { icon: "🌍", title: t("Earth gives it a spin", "Trái Đất làm bão xoay"), body: t("Because Earth turns, the rushing air curves. North of the equator, storms spin counterclockwise. In a strong storm a calm eye opens in the middle. Our lab uses simple numbers. Real storms are trickier.", "Vì Trái Đất tự quay, luồng gió bị uốn cong. Ở phía bắc xích đạo, bão xoáy ngược chiều kim đồng hồ. Bão mạnh có mắt bão lặng gió ở giữa. Trò chơi dùng con số đơn giản. Bão thật phức tạp hơn nhiều.") },
    { icon: "🛰️", title: t("People watch over us", "Có người canh bão"), body: t("Satellites see a storm days before it arrives. Forecasters share the news so families can get ready. That is why listening to the forecast is so useful.", "Vệ tinh nhìn thấy bão từ nhiều ngày trước khi bão đến. Các nhà dự báo báo tin để mọi nhà kịp chuẩn bị. Vì thế nghe dự báo thời tiết rất có ích.") },
    { icon: "🏠", title: t("Ready and calm", "Sẵn sàng và bình tĩnh"), body: t("Help pack water, food and a flashlight. Stay indoors, away from windows. If the wind suddenly stops, it may be the eye, so stay in until the all-clear. If officials say move, go early together.", "Hãy giúp nhà mình chuẩn bị nước, đồ ăn và đèn pin. Ở trong nhà, tránh xa cửa sổ. Gió bỗng lặng có thể là mắt bão, nên chờ báo an toàn mới ra. Nếu được yêu cầu sơ tán, cả nhà đi sớm cùng nhau.") },
  ],
  prove: [
    {
      question: t("The wind was howling. Suddenly it is quiet and the sky clears. What should you do?", "Gió đang gào rít. Bỗng nhiên im lặng và trời quang. Bạn nên làm gì?"),
      choices: [t("Stay inside and wait", "Cứ ở yên trong nhà"), t("Run out to play", "Chạy ra ngoài chơi"), t("Go and look at the waves", "Chạy ra biển xem sóng")],
      correct: 0,
      why: t("It may be the eye. The wind comes back soon, blowing from the other side. Stay in until officials say it is over.", "Đó có thể là mắt bão. Gió sẽ sớm trở lại và thổi từ hướng ngược lại. Hãy ở trong nhà đến khi có thông báo bão tan."),
    },
    {
      question: t("Where is a typhoon most likely to grow stronger?", "Ở đâu bão dễ mạnh lên nhất?"),
      choices: [t("Over a mountain forest", "Trên rừng núi"), t("Over a warm sea", "Trên vùng biển ấm"), t("Over a cold sea", "Trên vùng biển lạnh")],
      correct: 1,
      why: t("Warm water feeds it, and gentle high winds let it stand up straight.", "Nước ấm nuôi bão, và gió trên cao nhẹ giúp bão không bị nghiêng."),
    },
  ],
  badge: t("Storm Watcher", "Người canh bão"),
  together: t("Make a family storm bag together: water, dry food, a flashlight, batteries, a first-aid kit and copies of important papers. Agree where everyone will meet. Who will look after the pets?", "Cả nhà cùng chuẩn bị một túi phòng bão: nước uống, đồ ăn khô, đèn pin, pin, bộ sơ cứu và giấy tờ quan trọng. Thống nhất chỗ gặp nhau. Ai sẽ lo cho thú cưng?"),
  sources: [
    { title: "NOAA JetStream: Tropical Cyclone Introduction", url: "https://www.noaa.gov/jetstream/tropical/tropical-cyclone-introduction" },
    { title: "NOAA JetStream: Tropical Cyclone Structure", url: "https://www.noaa.gov/jetstream/tropical/tropical-cyclone-introduction/tropical-cyclone-structure" },
    { title: "NASA Space Place: How Do Hurricanes Form?", url: "https://spaceplace.nasa.gov/hurricanes/en/" },
    { title: "NOAA Ocean Service: How do hurricanes form?", url: "https://oceanservice.noaa.gov/facts/how-hurricanes-form.html" },
    { title: "UNICEF Việt Nam: Hướng dẫn an toàn trước bão", url: "https://www.unicef.org/vietnam/vi/huong-dan-an-toan-truoc-bao" },
    { title: "NOAA Geophysical Fluid Dynamics Laboratory: Global Warming and Hurricanes", url: "https://www.gfdl.noaa.gov/global-warming-and-hurricanes/" },
    { title: "Wikipedia: Rapid intensification", url: "https://en.wikipedia.org/wiki/Rapid_intensification" },
    { title: "Wikipedia: Typhoon Yagi", url: "https://en.wikipedia.org/wiki/Typhoon_Yagi" },
  ],
});
