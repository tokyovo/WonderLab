import { defineWonder, t } from "../wonder.ts";

export const glowingOceans = defineWonder({
  slug: "glowing-oceans",
  color: "night",
  icon: "✨",
  title: t("Light Up the Sea", "Thắp sáng biển đêm"),
  hook: t("Millions of tiny lights hide in the dark sea. Wake them up!", "Hàng triệu đốm sáng tí hon trốn trong biển đêm. Hãy đánh thức chúng!"),
  guess: {
    question: t("A dark sea is full of tiny glowing plankton. What makes them flash?", "Biển đêm đầy sinh vật phù du biết phát sáng. Điều gì làm chúng lóe lên?"),
    choices: [t("Something bumps them", "Có thứ chạm vào chúng"), t("The Moon shines on them", "Mặt Trăng chiếu vào chúng"), t("The water gets hot", "Nước nóng lên")],
    correct: 0,
    why: t("Still water stays dark. A wave, a fish or a boat bumps them, and they flash.", "Nước lặng thì vẫn tối. Khi sóng, cá hay thuyền chạm vào, chúng mới lóe sáng."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "nightsea",
      vessel: "pond",
      baseColor: "#2C6E91",
      ingredients: [
        { icon: "🦠", name: t("Glowing plankton", "Tảo phát sáng") },
        { icon: "🌙", name: t("Night", "Ban đêm") },
        { icon: "🦐", name: t("A hungry copepod", "Giáp xác chân chèo đói bụng") },
        { icon: "🌊", name: t("A wave", "Một con sóng") },
        { icon: "🐟", name: t("A fish", "Một chú cá") },
      ],
      results: [
        { needs: [0, 1], name: t("Still and dark. They are waiting", "Lặng và tối. Chúng đang chờ"), effect: "calm", color: "#0B1E3A" },
        { needs: [0, 1, 3], name: t("The wave glows blue!", "Con sóng phát sáng xanh!"), effect: "glow", color: "#35C8FF" },
        { needs: [0, 1, 4], name: t("The fish leaves a trail of light", "Chú cá để lại một vệt sáng"), effect: "glow", color: "#4FE0E8" },
        { needs: [0, 1, 2], name: t("Flash! The copepod is caught in the light", "Lóe! Chân chèo bị lộ trong ánh sáng"), effect: "glow", color: "#62B8FF" },
        { needs: [0, 1, 2, 4], name: t("The fish sees the copepod and eats it. Plankton saved!", "Cá thấy chân chèo và đớp gọn. Tảo thoát rồi!"), effect: "burst", color: "#7CF3FF" },
        { needs: [0, 3], name: t("A wave by day: no glow", "Sóng ban ngày: không phát sáng"), effect: "swirl", color: "#4AA3C7" },
        { needs: [1, 3], name: t("A dark wave: nobody here to glow", "Sóng tối om: chẳng có ai để phát sáng"), effect: "swirl", color: "#12294A" },
      ],
      otherwise: t("No clear glow here. Change one thing.", "Chưa thấy rõ ánh sáng nào. Thử đổi một thứ."),
    },
    missions: [
      { text: t("Make a wave glow blue", "Làm con sóng phát sáng xanh"), goal: { kind: "result", index: 1 } },
      { text: t("Draw a trail of light with a fish", "Dùng chú cá vẽ một vệt sáng"), goal: { kind: "result", index: 2 } },
      { text: t("A copepod is eating the plankton. Save them!", "Một con chân chèo đang ăn tảo. Hãy cứu tảo!"), goal: { kind: "result", index: 4 } },
    ],
    kids: [
      { text: t("Make a wave glow blue", "Làm con sóng phát sáng xanh"), goal: { kind: "result", index: 1 } },
      { text: t("Draw a trail of light with a fish", "Nhờ chú cá vẽ một vệt sáng"), goal: { kind: "result", index: 2 } },
      { text: t("Save the plankton from the hungry copepod", "Cứu tảo khỏi bạn chân chèo đói bụng"), goal: { kind: "result", index: 4 } },
    ],
    shots: [
      null,
      null,
      { added: [0, 1, 2, 4] },
      { added: [0, 3] },
    ],
  },
  story: [
    { icon: "🦠", title: t("Tiny lamps", "Những ngọn đèn tí hon"), body: t("The glow comes from living things too small to see one by one. They are called dinoflagellates. Bump one and it flashes for less than a second.", "Ánh sáng đến từ những sinh vật nhỏ xíu, mắt thường khó thấy, gọi là tảo hai roi. Chạm vào là chúng lóe sáng chưa đầy một giây.") },
    { icon: "🧪", title: t("Light without heat", "Sáng mà không nóng"), body: t("The flash is not fire. Chemicals inside the tiny body mix and give off blue-green light. Fireflies use chemicals to glow too.", "Tia lóe không phải là lửa. Các chất trong cơ thể tí hon gặp nhau và tỏa ra ánh sáng xanh. Đom đóm cũng phát sáng nhờ các chất hóa học.") },
    { icon: "🚨", title: t("A burglar alarm", "Chuông báo trộm"), body: t("A copepod is a tiny cousin of the shrimp, and it eats this plankton. The flash can scare it. Scientists think it can also call a fish to eat the copepod!", "Chân chèo là họ hàng tí hon của tôm và ăn loài tảo này. Tia lóe có thể làm nó giật mình. Các nhà khoa học cho rằng ánh sáng còn gọi cá đến ăn chân chèo!") },
    { icon: "🌙", title: t("Lights off by day", "Ban ngày tắt đèn"), body: t("Most of these plankton have a body clock. They get their light ready for the night and hardly glow by day, when nobody would see it.", "Phần lớn loài tảo này có đồng hồ sinh học. Chúng chuẩn bị ánh sáng cho ban đêm và hầu như không sáng vào ban ngày, khi chẳng ai nhìn thấy.") },
  ],
  prove: [
    {
      question: t("You sit by a sea full of this plankton at night. It is dark. What could you do to see the glow?", "Đêm, bạn ngồi bên vùng biển đầy loài tảo này mà mặt nước tối om. Làm gì để thấy sáng?"),
      choices: [t("Wait for the Moon", "Chờ trăng lên"), t("Stir the water with a stick", "Lấy que khuấy nước"), t("Shine a bright torch on the water", "Rọi đèn pin xuống nước")],
      correct: 1,
      why: t("Stirring bumps the plankton, and bumped plankton flash.", "Khuấy nước là chạm vào tảo, và tảo bị chạm sẽ lóe sáng."),
    },
    {
      question: t("How does a flash help plankton that is being eaten?", "Tia lóe giúp gì cho tảo khi đang bị ăn?"),
      choices: [t("It cooks the enemy", "Nó nấu chín kẻ thù"), t("It makes the plankton swim faster", "Nó giúp tảo bơi nhanh hơn"), t("It shows the enemy to a bigger hunter", "Nó làm kẻ thù bị lộ")],
      correct: 2,
      why: t("It works like an alarm: now the hunter can be hunted.", "Nó giống chuông báo động: kẻ thù lộ ra trước một kẻ săn mồi lớn hơn, và đến lượt nó có thể bị săn."),
    },
  ],
  badge: t("Sea Light Keeper", "Người giữ ánh sáng biển"),
  together: t("Play burglar alarm in a dark room. One person creeps up on a teddy. The other turns on a torch at the first sound. Who gets caught?", "Chơi trò báo trộm trong phòng tối. Một người rón rén đến gần gấu bông. Người kia nghe tiếng động là bật đèn pin. Ai bị bắt?"),
  sources: [
    { title: "University of Texas Marine Science Institute: A Living Light in the Dark", url: "https://utmsi.utexas.edu/science-and-the-sea/print-article/a-living-light-in-the-dark/" },
    { title: "University of Hamburg: Dinoflagellate Bioluminescence", url: "https://www-archiv.fdm.uni-hamburg.de/b-online/library/bioluminescence/Dino_bl.html" },
    { title: "NOAA Ocean Service: What Is Bioluminescence?", url: "https://oceanservice.noaa.gov/facts/biolum.html" },
  ],
});
