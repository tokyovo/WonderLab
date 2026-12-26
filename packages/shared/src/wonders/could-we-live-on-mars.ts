import { defineWonder, t } from "../wonder.ts";

export const couldWeLiveOnMars = defineWonder({
  slug: "could-we-live-on-mars",
  color: "ember",
  icon: "👩‍🚀",
  title: t("Build a Home on Mars", "Xây nhà trên Sao Hỏa"),
  hook: t("Mars has ice, dust and a pink sky. Can you make air to live in?", "Sao Hỏa có băng, bụi và bầu trời hồng. Bạn tạo được không khí để sống không?"),
  guess: {
    question: t("You melt all the ice at the poles of Mars to make more air. Can you take off your suit?", "Bạn làm tan hết băng ở hai cực Sao Hỏa để có thêm khí. Bạn cởi bộ đồ phi hành gia được chưa?"),
    choices: [t("Yes, and breathe deeply", "Được, hít thở thoải mái"), t("Yes, but only at noon", "Được, nhưng chỉ buổi trưa"), t("No, not even close", "Chưa, còn lâu mới được")],
    correct: 2,
    why: t("Mars would still have only about one hundredth of the air pressure on Earth.", "Khi đó áp suất khí quyển Sao Hỏa vẫn chỉ bằng khoảng một phần trăm của Trái Đất."),
  },
  lab: {
    engine: "tune",
    // Percent of Earth's sea-level pressure, from NASA's 2018 terraforming study: 0.6 today,
    // 0.6 more from the polar ice and up to 4 from the soil. Rocks could add a little more, to about 7
    // in all. Body water boils below 6.2 (the Armstrong limit); 70 is like a mountain 3,000 m high.
    config: {
      scene: "mars",
      icon: "🏠",
      sliders: [
        { name: t("Polar ice turned to gas", "Băng ở cực biến thành khí"), icon: "🧊", unit: "%", min: 0, max: 100, step: 10, start: 0 },
        { name: t("Soil baked to free its gas", "Đất được nung để nhả khí"), icon: "🔥", unit: "%", min: 0, max: 100, step: 10, start: 0 },
        { name: t("Air pumped into your dome", "Không khí bơm vào nhà vòm"), icon: "💨", unit: "%", min: 0, max: 100, step: 5, start: 0 },
      ],
      formula: { kind: "sum", base: 0.6, factors: [0.006, 0.04, 1] },
      output: { name: t("Air pressure around you (Earth = 100)", "Áp suất quanh bạn (Trái Đất = 100)"), unit: "%", digits: 1 },
      bands: [
        { below: 6.2, name: t("Keep your suit on! Water in your mouth would boil", "Mặc kín đồ bảo hộ! Nước bọt trong miệng sẽ sôi"), mood: "low" },
        { below: 70, name: t("Better, but still too thin for a cozy home", "Khá hơn, nhưng vẫn quá loãng để ở thoải mái"), mood: "low" },
        { below: null, name: t("Like a high mountain on Earth. Suit off!", "Như trên núi cao ở Trái Đất. Cởi đồ bảo hộ thôi!"), mood: "good" },
      ],
    },
    missions: [
      { text: t("Use all the ice and soil, with no pump. Is it enough?", "Dùng hết băng và đất, không bơm. Đã đủ chưa?"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 100 }, { slider: 1, min: 100 }, { slider: 2, max: 0 }] } },
      { text: t("Make a home where the suit can come off", "Tạo một ngôi nhà mà bạn cởi được đồ bảo hộ"), goal: { kind: "band", index: 2 } },
      { text: t("Do it again, but leave Mars just as it is", "Làm lại, nhưng giữ Sao Hỏa y nguyên"), goal: { kind: "band", index: 2, where: [{ slider: 0, max: 0 }, { slider: 1, max: 0 }] } },
    ],
    kids: [
      { text: t("Melt all the ice on Mars. What happens?", "Làm tan hết băng trên Sao Hỏa xem sao"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 100 }] } },
      { text: t("Pump some air into your little house", "Bơm chút không khí vào ngôi nhà nhỏ"), goal: { kind: "band", index: 1, where: [{ slider: 2, min: 10 }] } },
      { text: t("Make enough air to take off your suit", "Bơm đủ không khí để cởi đồ bảo hộ"), goal: { kind: "band", index: 2 } },
    ],
    shots: [
      null,
      { values: [100, 100, 0] },
      null,
      { values: [0, 0, 90] },
    ],
  },
  story: [
    { icon: "🎈", title: t("The missing push", "Thiếu một sức ép"), body: t("Earth's air presses on you all day, and your body is used to it. On Mars that push is over 100 times weaker, so you need a suit or a sealed home.", "Không khí Trái Đất ép lên bạn suốt ngày và cơ thể đã quen. Trên Sao Hỏa, sức ép đó yếu hơn trên 100 lần, nên bạn cần bộ đồ kín hoặc ngôi nhà kín.") },
    { icon: "🏜️", title: t("Not enough gas", "Không đủ khí"), body: t("Could we give all of Mars new air? A study paid for by NASA added it up. Gas from ice and soil gives about 5 percent of Earth's pressure, as in the lab. Adding rocks makes only about 7.", "Ta có thể tạo khí quyển mới cho cả Sao Hỏa không? Một nghiên cứu do NASA tài trợ đã tính thử. Khí từ băng và đất cho khoảng 5% áp suất Trái Đất, như trong trò chơi. Thêm cả đá cũng chỉ được khoảng 7%.") },
    { icon: "🫁", title: t("Making oxygen works!", "Tạo oxygen thì được!"), body: t("Mars air is mostly carbon dioxide, which we can't live on. A box called MOXIE, riding on a rover, turned some of it into oxygen. In total it made about what a small dog breathes in 10 hours.", "Khí trên Sao Hỏa phần lớn là carbon dioxide, thở vào không sống được. Chiếc hộp MOXIE trên xe tự hành đã biến một ít thành khí oxygen (khí oxy). Tổng cộng, nó tạo ra lượng oxygen đủ cho một chú chó nhỏ thở trong 10 giờ.") },
    { icon: "🛖", title: t("Small homes first", "Bắt đầu từ nhà nhỏ"), body: t("So the first people would live in small sealed homes, maybe covered with soil or ice to block harmful rays. Nobody has gone yet. The whole trip would take about three years.", "Vì vậy những người đầu tiên sẽ ở trong nhà kín nhỏ, có thể phủ đất hoặc băng để chắn tia có hại. Chưa ai tới đó cả. Cả chuyến đi về mất khoảng ba năm.") },
  ],
  prove: [
    {
      question: t("Your Mars dome gets a hole. What is the most urgent danger?", "Nhà vòm trên Sao Hỏa bị thủng. Nguy hiểm gấp nhất là gì?"),
      choices: [t("The air rushes out", "Không khí ùa ra ngoài"), t("Dust gets on your bed", "Bụi bay vào giường"), t("It gets too noisy", "Ồn ào quá")],
      correct: 0,
      why: t("Outside there is almost no air pressure, so the air inside would escape fast.", "Bên ngoài hầu như không có áp suất, nên không khí trong nhà sẽ thoát ra rất nhanh."),
    },
    {
      question: t("Where could people on Mars get oxygen to breathe?", "Con người trên Sao Hỏa có thể lấy oxygen để thở từ đâu?"),
      choices: [t("From the wind, just as it is", "Hít thẳng từ gió"), t("From a machine that splits Mars air", "Từ máy tách khí Sao Hỏa"), t("From red dust in a bag", "Từ bụi đỏ trong túi")],
      correct: 1,
      why: t("MOXIE showed that a machine can pull oxygen out of carbon dioxide on Mars.", "MOXIE đã chứng minh máy móc có thể tách oxygen từ carbon dioxide trên Sao Hỏa."),
    },
  ],
  badge: t("Mars Home Builder", "Kỹ sư nhà Sao Hỏa"),
  together: t("Build a Mars home from boxes and blankets. You can bring only 10 things from your real house. Which 10 do you choose, and why?", "Dựng một ngôi nhà Sao Hỏa bằng thùng giấy và chăn. Bạn chỉ được mang 10 món từ nhà thật. Cả nhà chọn 10 món nào, vì sao?"),
  sources: [
    { title: "NASA: Mars Terraforming Not Possible Using Present-Day Technology", url: "https://www.nasa.gov/news-release/mars-terraforming-not-possible-using-present-day-technology" },
    { title: "NASA SVS: Terraforming the Martian Atmosphere", url: "https://svs.gsfc.nasa.gov/20282/" },
    { title: "NASA: MOXIE Completes Mars Mission", url: "https://www.nasa.gov/missions/mars-2020-perseverance/perseverance-rover/nasas-oxygen-generating-experiment-moxie-completes-mars-mission/" },
    { title: "NASA: Mars Facts", url: "https://science.nasa.gov/mars/facts/" },
    { title: "NASA: 5 Hazards of Human Spaceflight", url: "https://www.nasa.gov/hrp/hazards/" },
    { title: "Wikipedia: Armstrong limit", url: "https://en.wikipedia.org/wiki/Armstrong_limit" },
    { title: "Wikipedia: Mars habitat", url: "https://en.wikipedia.org/wiki/Mars_habitat" },
    { title: "NASA: Radiation Exposure Comparisons with Mars Trip Calculation", url: "https://science.nasa.gov/photojournal/radiation-exposure-comparisons-with-mars-trip-calculation/" },
  ],
});
