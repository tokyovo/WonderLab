import { defineWonder, t } from "../wonder.ts";

export const whyStarsTwinkle = defineWonder({
  slug: "why-stars-twinkle",
  color: "night",
  icon: "✨",
  title: t("Stop the Twinkle", "Làm sao hết nhấp nháy"),
  hook: t("Stars twinkle, but not by themselves. Find out who is wiggling them!", "Sao nhấp nháy, nhưng không phải tự nó. Tìm xem ai đang làm nó rung rinh!"),
  guess: {
    question: t("An astronaut floats in space and looks at the stars. What do they do?", "Một phi hành gia trong vũ trụ nhìn ra các vì sao. Các vì sao trông thế nào?"),
    choices: [t("They shine without twinkling", "Sáng đều, không nhấp nháy"), t("They twinkle even more", "Nhấp nháy mạnh hơn"), t("They flash on and off like a toy", "Bật tắt liên tục như đèn trang trí")],
    correct: 0,
    why: t("Our moving air makes stars twinkle. In space there is no air in the way.", "Chính lớp không khí chuyển động làm sao nhấp nháy. Ngoài vũ trụ chẳng có không khí nào chắn ngang."),
  },
  lab: {
    engine: "tune",
    // A toy score, not a measurement: more air and stormier air raise it, and a wider dot averages it away.
    // Straight up is about 100 km of air and the horizon over 1,000 km, so the first slider runs to 10.
    // A star is really far narrower than 1; Jupiter is about 40 arcseconds wide.
    config: {
      scene: "twinkle",
      icon: "⭐",
      sliders: [
        { name: t("Air to cross: 0 in space, 1 overhead, 10 near the ground", "Không khí phải xuyên qua: vũ trụ 0, đỉnh đầu 1, sát chân trời 10"), icon: "🌫️", unit: "×", min: 0, max: 10, step: 1, start: 2 },
        { name: t("How wobbly the air is", "Không khí xáo động mạnh hay nhẹ"), icon: "🌬️", unit: "", min: 1, max: 5, step: 1, start: 2 },
        { name: t("Width of the dot: star 1, Jupiter 41", "Bề rộng đốm sáng: sao 1, Sao Mộc 41"), icon: "🪐", unit: "", min: 1, max: 41, step: 2, start: 1 },
      ],
      formula: { kind: "product", base: 1, factors: [1, 1, -1] },
      output: { name: t("Made-up twinkle score", "Điểm nhấp nháy tự đặt ra"), unit: "", digits: 1 },
      bands: [
        { below: 1, name: t("Calm and steady light", "Ánh sáng đều và yên"), mood: "good" },
        { below: 15, name: t("Twinkle, twinkle", "Lấp la lấp lánh"), mood: "low" },
        { below: null, name: t("Wild flashes of red and blue!", "Chớp lia lịa, lúc đỏ lúc xanh!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make a star flash wildly", "Làm một ngôi sao chớp thật dữ dội"), goal: { kind: "band", index: 2 } },
      { text: t("Calm a star. Its dot must stay at width 1", "Làm ngôi sao đứng yên. Bề rộng vẫn phải là 1"), goal: { kind: "band", index: 0, where: [{ slider: 2, max: 1 }] } },
      { text: t("Get steady light low in the sky, in very wobbly air", "Có ánh sáng đều ở sát chân trời, giữa không khí xáo động mạnh"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 8 }, { slider: 1, min: 4 }] } },
    ],
    kids: [
      { text: t("Make the star flash wildly", "Làm ngôi sao chớp lia lịa"), goal: { kind: "band", index: 2 } },
      { text: t("Fly into space to calm the light", "Bay lên vũ trụ cho ánh sáng đứng yên"), goal: { kind: "band", index: 0, where: [{ slider: 0, max: 0 }] } },
      { text: t("Look low in the sky. Find steady light", "Nhìn sát chân trời, tìm đốm sáng đứng yên"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] } },
    ],
    shots: [
      null,
      { values: [3, 3, 1] },
      { values: [2, 2, 41] },
      { values: [0, 3, 1] },
    ],
  },
  story: [
    { icon: "🌊", title: t("Under a sea of air", "Dưới biển không khí"), body: t("We live at the bottom of a deep sea of air. Warm and cool bits swirl around in it, and each one bends light a tiny bit. We made up the score in the lab for this game. The idea is real: more wobbly air, more twinkle.", "Ta sống dưới đáy một biển không khí thật dày. Những luồng ấm và lạnh cuộn quanh nhau, và mỗi luồng bẻ cong ánh sáng một chút xíu. Điểm trong trò chơi là do chúng tôi tự đặt ra. Nhưng ý thì đúng: không khí càng xáo động, sao càng nhấp nháy.") },
    { icon: "📍", title: t("A star is a tiny dot", "Ngôi sao chỉ là một chấm nhỏ"), body: t("Stars are so far away that each looks like a single point. When the air bends that thin beam away from your eye, the star dims. Then it pops back. Twinkle!", "Sao ở xa đến mức chỉ còn là một chấm. Khi không khí bẻ tia sáng mảnh ấy lệch khỏi mắt bạn, ngôi sao mờ đi. Rồi nó lại sáng lên. Thế là lấp lánh!") },
    { icon: "🪐", title: t("Planets stay calm", "Hành tinh thì sáng đều"), body: t("Planets are much closer, so we see tiny disks, not points. When one bit of the disk dims, another brightens. So a light that doesn't twinkle may be a planet!", "Hành tinh gần hơn nhiều nên trông như chiếc đĩa tí hon chứ không phải một chấm. Chỗ này mờ thì chỗ khác sáng lên. Vì thế đốm nào không nhấp nháy có thể là hành tinh!") },
    { icon: "🛰️", title: t("Above the wobble", "Bay lên trên lớp khí"), body: t("Twinkling blurs photos of space. So the Hubble telescope flies above the air. On the ground, some telescopes use bendy mirrors that undo the wobble.", "Sự nhấp nháy làm ảnh chụp vũ trụ bị nhòe. Vì vậy kính Hubble bay ở phía trên lớp không khí. Dưới mặt đất, một số kính có gương uốn được để khử rung.") },
  ],
  prove: [
    {
      question: t("Two bright dots hang side by side. One twinkles, one does not. Which is probably a planet?", "Hai đốm sáng nằm cạnh nhau. Một đốm nhấp nháy, một đốm thì không. Đốm nào có lẽ là hành tinh?"),
      choices: [t("The twinkling one", "Đốm nhấp nháy"), t("Both of them", "Cả hai"), t("The steady one", "Đốm sáng đều")],
      correct: 2,
      why: t("A planet looks like a tiny disk, so its twinkles even out.", "Hành tinh trông như chiếc đĩa nhỏ, nên các chỗ nhấp nháy bù trừ cho nhau."),
    },
    {
      question: t("Where in the sky does a star twinkle the most?", "Ngôi sao nhấp nháy mạnh nhất khi ở đâu trên bầu trời?"),
      choices: [t("Straight overhead", "Ngay trên đỉnh đầu"), t("Low, near the ground", "Thấp, gần chân trời"), t("The same everywhere", "Ở đâu cũng như nhau")],
      correct: 1,
      why: t("Low in the sky, its light has to cross much more air.", "Khi ở thấp, ánh sáng của nó phải xuyên qua nhiều không khí hơn hẳn."),
    },
  ],
  badge: t("Star Calmer", "Người giữ yên vì sao"),
  together: t("On a clear night, find a star high up and one low down. Which twinkles more? Then hunt for a bright dot that does not twinkle.", "Vào đêm trời quang, tìm một ngôi sao trên cao và một ngôi sao dưới thấp. Ngôi nào nhấp nháy hơn? Rồi cùng tìm một đốm sáng không nhấp nháy."),
  sources: [
    { title: "NASA: Why Have a Telescope in Space?", url: "https://science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/" },
    { title: "NASA StarChild: Why do stars twinkle?", url: "https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question26.html" },
    { title: "Scientific American: What Makes Stars Twinkle?", url: "https://www.scientificamerican.com/article/what-makes-stars-twinkle/" },
    { title: "EarthSky: Why don't planets twinkle as stars do?", url: "https://earthsky.org/astronomy-essentials/why-dont-planets-twinkle-as-stars-do/" },
    { title: "ESO: Adaptive Optics", url: "https://www.eso.org/public/teles-instr/technology/adaptive_optics/" },
    { title: "Wikipedia: Astronomical seeing", url: "https://en.wikipedia.org/wiki/Astronomical_seeing" },
    { title: "Wikipedia: Twinkling", url: "https://en.wikipedia.org/wiki/Twinkling" },
  ],
});
