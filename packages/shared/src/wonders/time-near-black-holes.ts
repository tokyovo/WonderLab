import { defineWonder, t } from "../wonder.ts";

export const timeNearBlackHoles = defineWonder({
  slug: "time-near-black-holes",
  color: "space",
  icon: "🕳️",
  title: t("Black Hole Time Trip", "Du hành cạnh hố đen"),
  hook: t("Stay a few hours near a black hole. How long do they wait at home?", "Ở cạnh hố đen vài giờ. Người ở nhà phải đợi bao lâu?"),
  guess: {
    question: t("You park your spaceship close to a black hole for one hour. How long do people at home wait?", "Bạn đậu tàu vũ trụ sát hố đen trong một giờ. Người ở nhà phải đợi bao lâu?"),
    choices: [t("Exactly one hour, like you", "Đúng một giờ, như bạn"), t("Less than one hour", "Chưa tới một giờ"), t("Many hours", "Nhiều giờ")],
    correct: 2,
    why: t("Strong gravity slows your clock. More time goes by at home than on your ship.", "Lực hấp dẫn mạnh làm đồng hồ của bạn chạy chậm. Ở nhà, thời gian trôi qua nhiều hơn trên tàu."),
  },
  lab: {
    engine: "tune",
    // The exact rule for a ship d km above an edge 100 km from the centre is
    // home = ship * sqrt((d + 100) / d). This power law stays within 6 percent of it.
    config: {
      scene: "blackhole",
      icon: "🕳️",
      sliders: [
        { name: t("Distance from the black hole's edge", "Khoảng cách tới rìa hố đen"), icon: "🚀", unit: "km", min: 1, max: 40, step: 1, start: 40 },
        { name: t("Time on your ship", "Thời gian trên tàu của bạn"), icon: "⌚", unit: "h", min: 1, max: 12, step: 1, start: 2 },
      ],
      formula: { kind: "product", base: 10, factors: [-0.47, 1] },
      output: { name: t("Time that passes at home", "Thời gian trôi qua ở nhà"), unit: "h", digits: 0 },
      bands: [
        { below: 24, name: t("Less than a day passes at home", "Ở nhà chưa qua một ngày"), mood: "low" },
        { below: 72, name: t("Home is more than a day older", "Ở nhà đã qua hơn một ngày"), mood: "good" },
        { below: null, name: t("Three days or more pass at home!", "Ở nhà đã qua ba ngày trở lên!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Let one to three days pass at home", "Để ở nhà trôi qua từ một đến ba ngày"), goal: { kind: "band", index: 1 } },
      { text: t("Make home wait three days or more", "Để ở nhà phải đợi ba ngày trở lên"), goal: { kind: "band", index: 2 } },
      { text: t("Skip a whole day at home in 5 ship hours or less", "Ở nhà qua hơn một ngày mà trên tàu không quá 5 giờ"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 5 }] } },
    ],
    kids: [
      { text: t("Make home wait one to three days", "Để cả nhà đợi từ một đến ba ngày"), goal: { kind: "band", index: 1 } },
      { text: t("Do it again, very near the black hole", "Làm lại lần nữa, sát bên hố đen"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 5 }] } },
      { text: t("Make home wait three days or more", "Để cả nhà đợi ba ngày trở lên"), goal: { kind: "band", index: 2 } },
    ],
    shots: [
      null,
      { values: [1, 12] },
      null,
      { values: [2, 2] },
    ],
  },
  story: [
    { icon: "⏳", title: t("Gravity slows clocks", "Lực hấp dẫn hãm đồng hồ"), body: t("Where gravity is stronger, time goes slower. Near a black hole gravity is so strong that the difference becomes huge.", "Nơi nào lực hấp dẫn mạnh hơn, thời gian trôi chậm hơn. Gần hố đen, lực hấp dẫn mạnh đến nỗi sự chênh lệch trở nên khổng lồ.") },
    { icon: "😊", title: t("You feel normal", "Bạn vẫn thấy bình thường"), body: t("On your ship a minute still feels like a minute. You only find out when you come home and compare clocks.", "Trên tàu, một phút vẫn là một phút. Chỉ khi về nhà và so đồng hồ, bạn mới phát hiện ra điều lạ.") },
    { icon: "🪜", title: t("It happens on Earth too", "Trên Trái Đất cũng vậy"), body: t("Scientists lifted a very exact clock by just 33 centimeters. It ran a tiny bit faster! GPS satellites must correct their clocks as well.", "Các nhà khoa học nâng một chiếc đồng hồ cực kỳ chính xác lên cao thêm 33 centimét. Nó chạy nhanh hơn một chút xíu! Vệ tinh GPS cũng phải chỉnh lại đồng hồ.") },
    { icon: "🛸", title: t("A pretend ship", "Con tàu tưởng tượng"), body: t("Our black hole is as heavy as 34 Suns, and its edge is 100 kilometers from its center. No real ship could park so close. But the clock numbers are close to real.", "Hố đen này nặng bằng 34 Mặt Trời, rìa của nó cách tâm 100 kilômét. Không con tàu thật nào đậu gần thế được. Nhưng các con số về thời gian thì gần đúng.") },
  ],
  prove: [
    {
      question: t("Three clocks are exactly alike. Which one runs slowest?", "Ba chiếc đồng hồ giống hệt nhau. Chiếc nào chạy chậm nhất?"),
      choices: [t("The one on a high mountain", "Chiếc trên núi cao"), t("The one near a black hole", "Chiếc ở gần hố đen"), t("The one on a beach", "Chiếc trên bãi biển")],
      correct: 1,
      why: t("Gravity is by far the strongest there, so time runs slowest.", "Ở đó lực hấp dẫn mạnh hơn hẳn, nên thời gian trôi chậm nhất."),
    },
    {
      question: t("You look at your own watch while you are close to the black hole. What do you notice?", "Đang ở gần hố đen, bạn nhìn đồng hồ của chính mình. Bạn thấy gì?"),
      choices: [t("It ticks as usual", "Nó chạy như mọi khi"), t("It ticks in slow motion", "Nó chạy chậm rì"), t("It runs backwards", "Nó chạy ngược")],
      correct: 0,
      why: t("Your body and your thoughts slow down together with your watch, so nothing seems strange.", "Cơ thể và suy nghĩ của bạn chậm lại cùng với đồng hồ, nên chẳng thấy gì lạ."),
    },
  ],
  badge: t("Time Traveller", "Nhà du hành thời gian"),
  together: t("Sing the same song together. One of you sings at half speed, like a clock near a black hole. Where is the other one when you finish the first line?", "Cùng hát một bài. Một người hát chậm bằng một nửa, như đồng hồ gần hố đen. Khi người đó hát xong câu đầu, người kia đã hát đến đâu?"),
  sources: [
    { title: "NASA: Black Holes", url: "https://imagine.gsfc.nasa.gov/science/objects/black_holes1.html" },
    { title: "Wikipedia: Black hole", url: "https://en.wikipedia.org/wiki/Black_hole" },
    { title: "Ohio State University: GPS and Relativity", url: "https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html" },
    { title: "NIST: Atomic Clocks Reveal Einstein's Relativity at a Personal Scale", url: "https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale" },
    { title: "Wikipedia: Gravitational time dilation", url: "https://en.wikipedia.org/wiki/Gravitational_time_dilation" },
    { title: "Wikipedia: Schwarzschild radius", url: "https://en.wikipedia.org/wiki/Schwarzschild_radius" },
  ],
});
