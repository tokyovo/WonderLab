import { defineWonder, t } from "../wonder.ts";

export const auroraLights = defineWonder({
  slug: "aurora-lights",
  color: "forest",
  icon: "🌌",
  title: t("Mix the Northern Lights", "Pha màu cực quang"),
  hook: t("Hang a glowing curtain in the night sky.", "Treo một tấm rèm phát sáng giữa trời đêm."),
  guess: {
    question: t("Green light dances in the night sky near the North Pole. What is shining?", "Ánh sáng xanh nhảy múa trên trời đêm gần Bắc Cực. Cái gì đang phát sáng?"),
    choices: [t("Sunlight bouncing off the ice", "Ánh nắng hắt lên từ băng"), t("The air itself", "Chính không khí"), t("Clouds lit by the Moon", "Mây sáng lên nhờ ánh trăng")],
    correct: 1,
    why: t("Tiny particles from space hit the air high up, and the air glows.", "Các hạt tí hon từ vũ trụ va vào không khí trên cao, làm không khí phát sáng."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "sky",
      vessel: "beaker",
      baseColor: "#0B1030",
      ingredients: [
        { icon: "☀️", name: t("Fast particles from the Sun", "Hạt bay nhanh từ Mặt Trời") },
        { icon: "🌬️", name: t("Nitrogen, about 100 km up", "Khí nitrogen, cao khoảng 100 km") },
        { icon: "🎈", name: t("Oxygen, above 200 km", "Khí oxygen, cao trên 200 km") },
        { icon: "🫧", name: t("Oxygen, 100 to 200 km up", "Khí oxygen, cao 100 đến 200 km") },
      ],
      results: [
        { needs: [0], name: t("Particles, but no air to hit", "Có hạt, nhưng chưa có khí để va vào"), effect: "swirl", color: "#1B2350" },
        { needs: [0, 3], name: t("A green glow", "Ánh sáng xanh lục"), effect: "glow", color: "#4DE38A" },
        { needs: [0, 2], name: t("A deep red glow", "Ánh sáng đỏ thẫm"), effect: "glow", color: "#D7263D" },
        { needs: [0, 1], name: t("A pink glow", "Ánh sáng hồng"), effect: "glow", color: "#E26BC0" },
        { needs: [0, 2, 3], name: t("A green curtain with a red top", "Rèm xanh lục, đỉnh đỏ"), effect: "glow", color: "#8FCB5A" },
        { needs: [0, 1, 3], name: t("A green curtain with a pink hem", "Rèm xanh lục, viền dưới hồng"), effect: "glow", color: "#6FD9A8" },
        { needs: [0, 1, 2], name: t("Red up high, pink down low", "Trên cao đỏ, dưới thấp hồng"), effect: "glow", color: "#D9488B" },
        { needs: [0, 1, 2, 3], name: t("Red, green and pink: the full show!", "Đỏ, xanh lục và hồng: đủ cả bộ!"), effect: "glow", color: "#7BE0B0" },
      ],
      otherwise: t("Still dark. What gives the air its energy?", "Trời vẫn tối. Cái gì tiếp năng lượng cho không khí?"),
    },
    missions: [
      { text: t("Make the sky glow green", "Làm bầu trời sáng xanh lục"), goal: { kind: "result", index: 1 } },
      { text: t("Make it glow only red", "Làm bầu trời chỉ sáng đỏ"), goal: { kind: "result", index: 2 } },
      { text: t("Hang a green curtain with a pink hem and no red", "Treo rèm xanh lục, viền dưới hồng, không có màu đỏ"), goal: { kind: "result", index: 5 } },
    ],
    kids: [
      { text: t("Make the sky glow green", "Làm bầu trời sáng xanh lục"), goal: { kind: "result", index: 1 } },
      { text: t("Paint the sky deep red", "Tô bầu trời màu đỏ thẫm"), goal: { kind: "result", index: 2 } },
      { text: t("Hang a green curtain with a red top", "Treo tấm rèm xanh lục có đỉnh đỏ"), goal: { kind: "result", index: 4 } },
    ],
    shots: [
      null,
      { added: [0, 3] },
      { added: [0, 2, 3] },
      null,
    ],
  },
  story: [
    { icon: "☀️", title: t("A wind from the Sun", "Cơn gió từ Mặt Trời"), body: t("The Sun blows out tiny particles all the time. Some of them reach Earth and crash into the air high above us.", "Mặt Trời lúc nào cũng thổi ra những hạt tí hon. Một số hạt tới Trái Đất và va vào không khí ở rất cao phía trên ta.") },
    { icon: "💡", title: t("The air lights up", "Không khí bừng sáng"), body: t("Each hit gives the gas some extra energy. The gas lets it go again as a tiny flash of light. Billions of flashes make a curtain.", "Mỗi cú va cho khí thêm chút năng lượng. Khí nhả năng lượng ấy ra thành một đốm sáng nhỏ. Hàng tỉ đốm sáng tạo nên tấm rèm.") },
    { icon: "🎨", title: t("Height changes the color", "Độ cao đổi màu"), body: t("The same oxygen glows green lower down and red above about 200 kilometers. Nitrogen can add blue, and a pink edge at the bottom.", "Cùng là oxygen, nhưng ở thấp thì sáng xanh lục, còn trên khoảng 200 kilômét thì sáng đỏ. Nitrogen góp thêm màu xanh lam và viền hồng ở dưới cùng.") },
    { icon: "🧲", title: t("Earth steers them", "Trái Đất dẫn đường"), body: t("Earth is like a giant magnet. It guides many particles toward the far north and the far south. So that is where the lights dance most.", "Trái Đất giống như một nam châm khổng lồ. Nó dẫn nhiều hạt về phía hai cực. Vì thế cực quang hay xuất hiện nhất ở đó.") },
  ],
  prove: [
    {
      question: t("Why do we see these lights mostly near the poles?", "Vì sao cực quang hay xuất hiện gần hai cực?"),
      choices: [t("Earth's magnet guides particles there", "Từ trường dẫn các hạt tới đó"), t("The ice there makes its own light", "Băng ở đó tự phát ra ánh sáng"), t("The poles are closest to the Sun", "Hai cực ở gần Mặt Trời nhất")],
      correct: 0,
      why: t("The particles follow Earth's magnetic field, which leads down toward the poles.", "Các hạt đi theo từ trường Trái Đất, mà từ trường thì dẫn xuống phía hai cực."),
    },
    {
      question: t("One curtain is red and green. Where is the red part?", "Một tấm rèm có cả đỏ và xanh lục. Phần đỏ ở đâu?"),
      choices: [t("At the bottom", "Ở dưới cùng"), t("In the middle", "Ở giữa"), t("At the top", "Ở trên cùng")],
      correct: 2,
      why: t("Oxygen needs very thin air to glow red, and the air is thinnest up high.", "Oxygen cần không khí thật loãng mới sáng đỏ, mà càng lên cao không khí càng loãng."),
    },
  ],
  badge: t("Aurora Artist", "Họa sĩ cực quang"),
  together: t("Look up photos of auroras with a grown-up. Find green, red and pink. Then draw your own curtain and put each color at its right height.", "Cùng người lớn tìm ảnh cực quang. Hãy tìm màu xanh lục, đỏ và hồng. Rồi vẽ tấm rèm của bạn, đặt mỗi màu đúng độ cao."),
  togetherGrownUp: t("Look up photos of auroras. Find green, red and pink. Then draw your own curtain and put each color at its right height.", "Tìm ảnh cực quang và chỉ ra màu xanh lục, đỏ và hồng. Rồi vẽ một tấm rèm, đặt mỗi màu đúng độ cao."),
  sources: [
    { title: "NASA: Auroras", url: "https://science.nasa.gov/sun/auroras/" },
    { title: "NOAA Space Weather Prediction Center: Aurora Tutorial", url: "https://www.spaceweather.gov/content/aurora-tutorial" },
    { title: "NASA Space Place: What Is an Aurora?", url: "https://spaceplace.nasa.gov/aurora/en/" },
  ],
});
