import { defineWonder, t } from "../wonder.ts";

// An adult male panther chameleon. Wavelengths stand for the light its crystal
// layer sends back; the exact colours vary between animals.
export const howChameleonsChangeColor = defineWonder({
  slug: "how-chameleons-change-color",
  color: "forest",
  icon: "🦎",
  title: t("The Crystal Skin", "Làn da pha lê"),
  hook: t("Slide tiny crystals apart and turn a calm lizard into a show-off.", "Giãn các tinh thể tí hon để chú tắc kè hoa hiền lành rực lên khoe màu."),
  guess: {
    question: t("You put a chameleon on a red cloth with white dots. What does it do?", "Bạn đặt tắc kè hoa lên tấm vải đỏ chấm trắng. Nó sẽ làm gì?"),
    choices: [t("It does not copy the cloth", "Nó không bắt chước tấm vải"), t("It turns red with white dots", "Nó thành màu đỏ chấm trắng"), t("It turns see-through", "Nó trở nên trong suốt")],
    correct: 0,
    why: t("A chameleon has its own set of colors. It uses them mostly to show mood and to talk to other chameleons.", "Tắc kè hoa có bộ màu riêng. Nó đổi màu chủ yếu để tỏ tâm trạng và nhắn nhủ đồng loại."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "light",
      rate: { name: t("Spread the crystals: wider gaps send back longer waves", "Giãn tinh thể: khe càng rộng, sóng dội lại càng dài"), unit: "nm", min: 450, max: 650, step: 10, start: 520 },
      strength: { name: t("Skin brightness", "Độ sáng của da"), start: 2 },
      landmarks: [
        { from: 450, to: 490, icon: "😌", name: t("Calm: crystals close, blue light. Yellow skin on top makes it look green", "Bình tĩnh: tinh thể sát nhau, dội ánh lam. Lớp da vàng ở trên làm nó trông xanh lá") },
        { from: 570, to: 590, icon: "😠", name: t("Excited: crystals apart, yellow light", "Hăng lên: tinh thể giãn ra, dội ánh vàng") },
        { from: 600, to: 650, icon: "🔥", name: t("Very excited: orange and red light", "Rất hăng: dội ánh cam và đỏ") },
      ],
    },
    missions: [
      { text: t("Calm down. Pack the crystals close together", "Bình tĩnh nào. Xếp các tinh thể sát lại"), goal: { kind: "landmark", index: 0, minStrength: 2 } },
      { text: t("A rival! Turn yellow and shine at 4 or more", "Có đối thủ! Chuyển sang vàng, sáng từ 4 trở lên"), goal: { kind: "landmark", index: 1, minStrength: 4 } },
      { text: t("You lost. Say “I give up”: calm crystals, darkest skin", "Bạn thua rồi. Hãy nói “tôi chịu thua”: tinh thể bình tĩnh, da tối nhất"), goal: { kind: "landmark", index: 0, maxStrength: 1 } },
    ],
    kids: [
      { text: t("Calm the chameleon down", "Dỗ chú tắc kè hoa bình tĩnh lại"), goal: { kind: "landmark", index: 0 } },
      { text: t("Get it excited until it turns yellow", "Làm chú hăng lên, hóa màu vàng"), goal: { kind: "landmark", index: 1 } },
      { text: t("Make it glow bright orange or red", "Cho da chú rực lên màu cam, đỏ"), goal: { kind: "landmark", index: 2, minStrength: 4 } },
    ],
    shots: [
      null,
      { rate: 470, strength: 2 },
      { rate: 580, strength: 5 },
      null,
    ],
  },
  story: [
    { icon: "💎", title: t("Crystals, not paint", "Tinh thể, không phải sơn"), body: t("Under the skin sit cells full of crystals far too small to see. When they are close together, they bounce back blue light. Pull them apart, and they bounce back yellow or red.", "Dưới da có những tế bào chứa đầy tinh thể nhỏ đến mức không nhìn thấy. Khi ở sát nhau, chúng dội lại ánh sáng xanh lam. Khi giãn ra, chúng dội lại ánh vàng hoặc đỏ.") },
    { icon: "💚", title: t("Why calm is green", "Vì sao lúc bình tĩnh lại xanh"), body: t("The crystals send up blue light. It passes through a yellow layer of skin. Blue and yellow together look green, a good color for sitting quietly among leaves.", "Tinh thể dội lại ánh xanh lam. Ánh sáng ấy đi qua một lớp da màu vàng. Xanh lam và vàng gặp nhau trông thành xanh lá, rất hợp để ngồi yên giữa tán lá.") },
    { icon: "💬", title: t("Color is talk", "Màu sắc là lời nói"), body: t("A bright male says “Look at me!” or “Go away!” A male that loses often turns dull and dark. Chameleons also darken to soak up warm sunshine.", "Con đực rực rỡ muốn nói “Nhìn tôi đây!” hoặc “Tránh ra!” Con thua cuộc thường xỉn và tối màu. Tắc kè hoa còn sẫm màu lại để hứng hơi ấm của nắng.") },
    { icon: "⛱️", title: t("A built-in sunshade", "Tấm che nắng có sẵn"), body: t("A deeper layer has bigger crystals. It does not change color. It bounces back a lot of the Sun's heat rays, which may help keep the animal cool.", "Lớp sâu hơn có những tinh thể to hơn. Lớp này không đổi màu. Nó dội lại nhiều tia nhiệt của Mặt Trời, có lẽ giúp con vật đỡ nóng.") },
  ],
  prove: [
    {
      question: t("Scientists make the crystals in a piece of skin move closer. Which way does its color go?", "Nhà khoa học làm các tinh thể trong mẩu da xích lại gần nhau. Màu da đổi về phía nào?"),
      choices: [t("Toward red", "Về phía đỏ"), t("Toward blue", "Về phía xanh lam"), t("It stays the same", "Màu vẫn y như cũ")],
      correct: 1,
      why: t("Smaller gaps send back shorter waves, and blue waves are short.", "Khe hẹp hơn thì dội lại sóng ngắn hơn, mà ánh xanh lam có sóng ngắn."),
    },
    {
      question: t("Two males meet. One is bright yellow, the other turns dark. What is likely?", "Hai con đực gặp nhau. Một con vàng rực, con kia sẫm lại. Điều gì dễ xảy ra?"),
      choices: [t("The dark one is about to win", "Con sẫm màu sắp thắng"), t("Both are asleep", "Cả hai đang ngủ"), t("The dark one is giving up", "Con sẫm màu đang chịu thua")],
      correct: 2,
      why: t("Dull, dark colors often mean “I don't want to fight.”", "Màu xỉn và tối thường có nghĩa “tôi không muốn đánh nhau”."),
    },
  ],
  badge: t("Crystal Tuner", "Người chỉnh tinh thể"),
  together: t("Blow soap bubbles and watch the colors slide. Bubbles have no paint either! Which colors can you both find before one pops?", "Cùng thổi bong bóng xà phòng và xem các màu trôi đi. Bong bóng cũng chẳng có chút sơn nào! Trước khi nó vỡ, hai người tìm được những màu gì?"),
  sources: [
    { title: "Nature Communications: Photonic crystals cause active colour change in chameleons", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4366488/" },
    { title: "San Diego Zoo: Chameleon", url: "https://animals.sandiegozoo.org/animals/chameleon" },
    { title: "Live Science: Chameleons' color-changing secret", url: "https://www.livescience.com/50096-chameleons-color-change.html" },
    { title: "PLOS Biology: Social signalling drives chameleon colour change", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2214820/" },
    { title: "Wikipedia: Chameleon", url: "https://en.wikipedia.org/wiki/Chameleon" },
  ],
});
