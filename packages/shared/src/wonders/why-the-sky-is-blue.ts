import { defineWonder, t } from "../wonder.ts";

export const whyTheSkyIsBlue = defineWonder({
  slug: "why-the-sky-is-blue",
  color: "sky",
  icon: "🌤️",
  title: t("Bounce the Blue", "Ánh sáng xanh nảy lung tung"),
  hook: t("One rule paints the noon sky blue and the sunset red. Find it!", "Một quy luật làm trời trưa xanh, hoàng hôn đỏ. Tìm ra nó nhé!"),
  guess: {
    question: t("At sunset the Sun looks red. Where did its blue light go?", "Lúc hoàng hôn, Mặt Trời trông đỏ. Ánh sáng xanh của nó đi đâu mất?"),
    choices: [t("The Sun stopped making it", "Mặt Trời ngừng tạo ra nó"), t("The sea soaked it up", "Biển đã hút hết"), t("The air bounced it away", "Không khí làm nó nảy đi nơi khác")],
    correct: 2,
    why: t("Low sunlight crosses a lot of air. Blue light bounces off to the sides on the way.", "Khi Mặt Trời xuống thấp, ánh nắng phải xuyên qua rất nhiều không khí. Dọc đường, ánh sáng xanh nảy tứ tung."),
  },
  lab: {
    engine: "tune",
    // Rayleigh optical depth of clean air: 0.0972 at 550 nm for the Sun overhead,
    // growing with 1 / wavelength^4 and with the air crossed. That number is also
    // how many times one ray bounces on average. At the horizon the Sun shines through about 38 times more air.
    config: {
      scene: "sky",
      icon: "☀️",
      sliders: [
        { name: t("Color: 400 violet, 460 blue, 700 red", "Màu: 400 tím, 460 xanh lam, 700 đỏ"), icon: "🌈", unit: "nm", min: 400, max: 700, step: 10, start: 680 },
        { name: t("Air to cross: 1 at noon, 38 at sunset", "Không khí phải xuyên qua: trưa 1, hoàng hôn 38"), icon: "🌅", unit: "×", min: 1, max: 38, step: 1, start: 1 },
      ],
      formula: { kind: "product", base: 8_894_400_000, factors: [-4, 1] },
      output: { name: t("Bounces per ray", "Số lần nảy của mỗi tia"), unit: "", digits: 2 },
      bands: [
        { below: 0.1, name: t("Nearly all goes straight through", "Gần như đi thẳng hết"), mood: "low" },
        { below: 2, name: t("Some bounces around the sky, some comes straight", "Một phần nảy khắp trời, một phần đi thẳng"), mood: "good" },
        { below: null, name: t("Nearly all has bounced away", "Gần như nảy đi hết"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Noon, air at 1: find light that bounces around the sky", "Giữa trưa, không khí ở mức 1: tìm màu nảy khắp bầu trời"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 1 }] } },
      { text: t("Use blue light, 450 to 480. Make nearly all of it bounce away", "Dùng ánh sáng lam, 450 đến 480. Làm nó nảy đi gần hết"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 450, max: 480 }] } },
      { text: t("Sunset, air at 30 or more: find light that still comes straight", "Hoàng hôn, không khí từ 30: tìm màu vẫn còn đi thẳng tới bạn"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 30 }] } },
    ],
    kids: [
      { text: t("Find light that bounces around at noon", "Giữa trưa, tìm màu nảy khắp bầu trời"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 1 }] } },
      { text: t("Make nearly all the blue light bounce away", "Làm ánh sáng lam nảy đi gần hết"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 450, max: 490 }] } },
      { text: t("Make a sunset. Find light that reaches you", "Đến hoàng hôn, tìm màu vẫn tới mắt bạn"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 25 }] } },
    ],
    shots: [
      null,
      { values: [460, 1] },
      { values: [460, 38] },
      { values: [400, 1] },
    ],
  },
  story: [
    { icon: "🌈", title: t("White light is a mix", "Ánh sáng trắng là hỗn hợp"), body: t("Sunlight looks white, but every color of the rainbow is inside it. Each color is a wave. Blue waves are short and red waves are long.", "Ánh nắng trông trắng, nhưng chứa đủ các màu cầu vồng. Mỗi màu là một loại sóng. Sóng ánh sáng xanh thì ngắn, sóng ánh sáng đỏ thì dài.") },
    { icon: "🏓", title: t("Blue bounces more", "Màu xanh nảy nhiều hơn"), body: t("Air bounces short waves much more than long ones. So blue light comes to your eyes from all over the sky.", "Không khí làm sóng ngắn nảy nhiều hơn hẳn sóng dài. Vì thế ánh sáng xanh đi tới mắt bạn từ khắp bầu trời.") },
    { icon: "🌅", title: t("The long way at sunset", "Đường dài lúc hoàng hôn"), body: t("When the Sun is low, its light crosses up to 38 times more air. Blue bounces away on the long trip. Orange and red reach you.", "Khi Mặt Trời xuống thấp, ánh nắng phải xuyên qua lượng không khí nhiều gấp tới 38 lần. Màu xanh nảy đi mất dọc đường. Màu cam và đỏ thì tới được mắt bạn.") },
    { icon: "💜", title: t("Why not violet?", "Sao trời không tím?"), body: t("Violet bounces even more than blue! But sunlight has less violet in it, and our eyes see violet poorly. So we see a blue sky.", "Ánh sáng tím còn nảy nhiều hơn cả xanh! Nhưng trong ánh nắng có ít tím hơn, và mắt ta nhìn màu tím kém. Vì thế ta thấy trời xanh.") },
  ],
  prove: [
    {
      question: t("The Moon has no air. What color is its sky in the daytime?", "Mặt Trăng không có không khí. Ban ngày, bầu trời ở đó màu gì?"),
      choices: [t("Blue", "Xanh"), t("Black", "Đen"), t("White", "Trắng")],
      correct: 1,
      why: t("With no air, nothing bounces the light around the sky.", "Không có không khí thì chẳng có gì làm ánh sáng nảy khắp bầu trời."),
    },
    {
      question: t("It is sunset for you. A friend far to the west still has noon. What do they see?", "Chỗ bạn đang hoàng hôn. Một người bạn ở rất xa về phía tây vẫn đang giữa trưa. Bạn ấy thấy gì?"),
      choices: [t("A blue sky", "Trời xanh"), t("A red sky too", "Trời cũng đỏ"), t("A green sky", "Trời xanh lục")],
      correct: 0,
      why: t("The Sun is the same. Only the amount of air its light crosses is different.", "Vẫn là một Mặt Trời. Chỉ khác lượng không khí mà ánh nắng phải xuyên qua."),
    },
  ],
  badge: t("Sky Painter", "Họa sĩ bầu trời"),
  together: t("In a dark room, shine a torch through a glass of water with a few drops of milk. Look from the side, then look through the glass at a wall. Which looks bluer?", "Trong phòng tối, chiếu đèn pin qua cốc nước có vài giọt sữa. Nhìn từ bên cạnh, rồi nhìn vệt sáng chiếu qua cốc lên tường. Chỗ nào xanh hơn?"),
  sources: [
    { title: "NASA Space Place: Why Is the Sky Blue?", url: "https://spaceplace.nasa.gov/blue-sky/en/" },
    { title: "Physics FAQ: Why is the sky blue?", url: "https://math.ucr.edu/home/baez/physics/General/BlueSky/blue_sky.html" },
    { title: "Wikipedia: Rayleigh scattering", url: "https://en.wikipedia.org/wiki/Rayleigh_scattering" },
    { title: "Wikipedia: Air mass (astronomy)", url: "https://en.wikipedia.org/wiki/Air_mass_(astronomy)" },
  ],
});
