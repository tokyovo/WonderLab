import { defineWonder, t } from "../wonder.ts";

// Simplified: the real reaction also needs magnesium, and a lab swab breaks
// germs open to free their ATP.
export const whyFirefliesGlow = defineWonder({
  slug: "why-fireflies-glow",
  color: "night",
  icon: "🪲",
  title: t("The Cold Lamp", "Ngọn đèn không nóng"),
  hook: t("Build a firefly's lamp. Then use it to catch germs you can't see!", "Lắp ngọn đèn của đom đóm. Rồi dùng nó tóm lũ vi khuẩn vô hình!"),
  guess: {
    question: t("A firefly's lamp is loaded and ready. What does it let in to switch the light on?", "Đèn của đom đóm đã sẵn sàng. Nó cho thứ gì vào để bật sáng?"),
    choices: [t("Warm sunshine from the day", "Ánh nắng ấm ban ngày"), t("Water", "Nước"), t("Oxygen from the air", "Khí oxygen")],
    correct: 2,
    why: t("Everything else waits in the lamp. When oxygen reaches it, the light comes on.", "Mọi thứ khác đã chờ sẵn trong đèn. Oxygen vừa tới là đèn sáng."),
  },
  lab: {
    engine: "mix",
    config: {
      vessel: "cell",
      baseColor: "#24343D",
      ingredients: [
        { icon: "🟡", name: t("Glow fuel (luciferin)", "Chất phát sáng (luciferin)") },
        { icon: "🔧", name: t("Helper (luciferase)", "Chất giúp việc (luciferase)") },
        { icon: "🦠", name: t("Germs from a dirty spoon", "Vi khuẩn từ chiếc thìa bẩn") },
        { icon: "🔋", name: t("Energy pack (ATP)", "Gói năng lượng (ATP)") },
        { icon: "💨", name: t("Oxygen", "Khí oxygen") },
      ],
      results: [
        { needs: [0, 1, 3], name: t("Loaded, but dark. It is waiting for air", "Đủ đồ nhưng vẫn tối. Đèn đang chờ không khí"), effect: "calm", color: "#33474F" },
        { needs: [0, 1, 3, 4], name: t("Flash! Yellow-green light, and it is not hot", "Lóe sáng! Ánh vàng xanh mà không hề nóng"), effect: "glow", color: "#D4F25A" },
        { needs: [0, 1, 2, 4], name: t("It glows! The germs brought their own energy packs. Caught!", "Sáng rồi! Vi khuẩn tự mang gói năng lượng đến. Tóm được nhé!"), effect: "glow", color: "#A8F06A" },
        { needs: [0, 1, 2, 3, 4], name: t("It glows, but would it glow without the germs too?", "Có sáng, nhưng không có vi khuẩn thì đèn cũng sáng mà?"), effect: "glow", color: "#E2F58A" },
        { needs: [0, 1, 4], name: t("Dark. No energy anywhere here", "Tối om. Ở đây chẳng có chút năng lượng nào"), effect: "calm", color: "#2B3C45" },
        { needs: [0, 3, 4], name: t("Dark. Without the helper, nothing gets going", "Tối om. Thiếu chất giúp việc thì chẳng có gì xảy ra"), effect: "calm", color: "#3A3F2E" },
        { needs: [1, 3, 4], name: t("Dark. There is no fuel to light up", "Tối om. Không có chất nào để phát sáng"), effect: "calm", color: "#2A3340" },
      ],
      otherwise: t("Still dark. Something is missing or in the way.", "Vẫn tối. Còn thiếu hoặc thừa thứ gì đó."),
    },
    missions: [
      { text: t("Load the lamp with 3 things, but keep it dark", "Nạp 3 thứ vào đèn mà đèn vẫn tối"), goal: { kind: "result", index: 0 } },
      { text: t("Switch the lamp on", "Bật đèn lên"), goal: { kind: "result", index: 1 } },
      { text: t("Is the spoon dirty? Make light that could only come from the germs", "Thìa có bẩn không? Tạo ánh sáng mà chỉ vi khuẩn mới làm ra được"), goal: { kind: "result", index: 2 } },
    ],
    kids: [
      { text: t("Load the lamp, but leave out the air", "Nạp đủ đồ cho đèn, trừ không khí"), goal: { kind: "result", index: 0 } },
      { text: t("Switch the firefly's lamp on", "Bật đèn cho chú đom đóm"), goal: { kind: "result", index: 1 } },
      { text: t("Let germs give the lamp its energy", "Để vi khuẩn tiếp năng lượng cho đèn"), goal: { kind: "result", index: 2 } },
    ],
    shots: [
      null,
      null,
      null,
      { added: [0, 1, 2, 4] },
    ],
  },
  story: [
    { icon: "🧊", title: t("Light without heat", "Sáng mà không nóng"), body: t("An old-style light bulb wastes most of its energy as heat. A firefly's glow makes hardly any. That is lucky, because the lamp is inside its body!", "Bóng đèn dây tóc kiểu cũ phí phần lớn năng lượng thành hơi nóng. Ánh sáng đom đóm hầu như không tỏa nhiệt. May thật, vì ngọn đèn nằm ngay trong bụng nó!") },
    { icon: "💌", title: t("Winking for love", "Nháy đèn tìm bạn"), body: t("Every kind of flashing firefly has its own pattern. Often a male flashes as he flies. A female sitting below answers with a flash of her own.", "Mỗi loài đom đóm nhấp nháy theo một kiểu riêng. Thường thì con đực vừa bay vừa nháy. Con cái đậu bên dưới nháy đèn trả lời.") },
    { icon: "🐸", title: t("Don't eat me", "Đừng ăn tôi"), body: t("Baby fireflies glow too. Many fireflies taste nasty or are poisonous. The light tells hunters: “You won't like me!”", "Ấu trùng đom đóm cũng phát sáng. Nhiều loài đom đóm có vị rất tệ hoặc có độc. Ánh sáng nhắn kẻ săn mồi: “Tôi không ngon đâu!”") },
    { icon: "🧪", title: t("A firefly in the kitchen", "Đom đóm trong nhà bếp"), body: t("All living cells carry ATP, the energy pack. Food factories wipe a table, then add firefly helper. More light means more leftovers or germs.", "Mọi tế bào sống đều mang gói năng lượng ATP. Nhà máy thực phẩm quệt mặt bàn rồi thêm chất giúp việc của đom đóm. Càng sáng thì càng còn nhiều vụn thức ăn hoặc vi khuẩn.") },
  ],
  prove: [
    {
      question: t("A wiped kitchen board makes the firefly test glow brightly. What should the cook do?", "Tấm thớt vừa lau làm phép thử đom đóm sáng rực. Người nấu ăn nên làm gì?"),
      choices: [t("Clean it again", "Rửa lại lần nữa"), t("Use it, it's shining clean", "Dùng luôn, nó sạch bóng mà"), t("Put it in the sun to charge", "Đem phơi nắng để sạc")],
      correct: 0,
      why: t("The glow means that cells or food bits, with their ATP, are still there.", "Ánh sáng cho biết tế bào hoặc vụn thức ăn có ATP vẫn còn ở đó."),
    },
    {
      question: t("You want to help fireflies find each other. What is best?", "Bạn muốn giúp đom đóm tìm thấy nhau. Cách nào tốt nhất?"),
      choices: [t("Shine a torch at them", "Rọi đèn pin vào chúng"), t("Turn off garden lights", "Tắt bớt đèn ngoài vườn"), t("Keep them in a jar", "Nhốt chúng vào lọ")],
      correct: 1,
      why: t("Bright lights drown out their small signals.", "Đèn sáng quá sẽ làm chìm mất tín hiệu nhỏ bé của chúng."),
    },
  ],
  badge: t("Lamp Maker", "Thợ làm đèn đom đóm"),
  together: t("Make a secret flash code in a dark room with two torches. Try one long and two short. Never shine it into eyes. Can your partner answer?", "Trong phòng tối, dùng hai đèn pin đặt mật mã nháy đèn, ví dụ một dài hai ngắn. Không chiếu vào mắt nhau. Người kia có trả lời đúng không?"),
  sources: [
    { title: "Scientific American: How and why do fireflies light up?", url: "https://www.scientificamerican.com/article/how-and-why-do-fireflies/" },
    { title: "US National Park Service: Synchronous Fireflies", url: "https://www.nps.gov/grsm/learn/nature/fireflies.htm" },
    { title: "Government of Manitoba: Luminometers for hygiene monitoring", url: "https://manitoba.ca/agriculture/food-safety/education-resources/luminometers.html" },
    { title: "Live Science: How do fireflies light up?", url: "https://www.livescience.com/animals/insects/how-do-fireflies-light-up" },
    { title: "Wikipedia: Firefly", url: "https://en.wikipedia.org/wiki/Firefly" },
  ],
});
