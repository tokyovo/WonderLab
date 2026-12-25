import { defineWonder, t } from "../wonder.ts";

export const romanConcrete = defineWonder({
  slug: "roman-concrete",
  color: "ember",
  icon: "🏛️",
  title: t("The Wall That Heals", "Bức tường tự lành"),
  hook: t("Mix a concrete so good that it can mend its own cracks.", "Trộn loại bê tông giỏi đến mức tự vá được vết nứt."),
  guess: {
    question: t("Waves have hit Roman harbor walls for 2,000 years. What did the sea water do to the concrete inside?", "Sóng biển vỗ vào cảng La Mã suốt 2.000 năm. Nước biển đã làm gì bê tông bên trong?"),
    choices: [t("It made it stronger", "Làm nó chắc hơn"), t("It turned it into sand", "Biến nó thành cát"), t("Nothing at all", "Chẳng làm gì cả")],
    correct: 0,
    why: t("Sea water seeped in and helped new crystals grow. They lock the concrete together like tiny plates.", "Nước biển thấm vào và giúp những tinh thể mới mọc lên. Chúng đan vào nhau, giữ bê tông thật chặt."),
  },
  lab: {
    engine: "mix",
    config: {
      vessel: "beaker",
      baseColor: "#D8CBB8",
      ingredients: [
        { icon: "⚪", name: t("Lumps of lime", "Vôi cục") },
        { icon: "🌋", name: t("Volcanic ash", "Tro núi lửa") },
        { icon: "🪨", name: t("Chunks of rock", "Đá cục") },
        { icon: "⚡", name: t("A crack", "Một vết nứt") },
        { icon: "🔩", name: t("Steel bars", "Thanh thép") },
        { icon: "🌊", name: t("Sea water", "Nước biển") },
      ],
      results: [
        { needs: [0, 5], name: t("Hot, bubbling lime paste. Weak on its own.", "Vôi sôi lên, nóng rực. Chỉ có vôi thì tường rất yếu."), effect: "bubbles", color: "#F2EEE4" },
        { needs: [1, 5], name: t("Just gray mud", "Chỉ là bùn xám"), effect: "calm", color: "#8D8A86" },
        { needs: [0, 1, 2], name: t("A dry pile. Nothing sticks yet.", "Một đống khô. Chưa có gì dính lại."), effect: "calm", color: "#B5A999" },
        { needs: [0, 1, 5], name: t("Strong rock glue!", "Keo dán đá siêu chắc!"), effect: "swirl", color: "#B9AFA2" },
        { needs: [0, 1, 2, 5], name: t("Roman concrete! It sets hard, even under the sea.", "Bê tông La Mã! Đông cứng ngay cả dưới biển."), effect: "harden", color: "#A39786" },
        { needs: [0, 1, 2, 3, 5], name: t("Water wakes the lime. New stone fills the crack!", "Nước đánh thức vôi. Đá mới lấp đầy vết nứt!"), effect: "glow", color: "#C7BBA6" },
        { needs: [0, 1, 2, 4, 5], name: t("In time the steel rusts, swells and cracks the wall.", "Lâu dần thép gỉ, phồng lên và làm nứt tường."), effect: "burst", color: "#A65F3E" },
      ],
      otherwise: t("That does not make a wall. Try another mix.", "Thế này chưa thành tường được. Thử cách trộn khác nhé."),
    },
    missions: [
      { text: t("Make a glue that can hold rocks together", "Tạo ra thứ keo dính được đá"), goal: { kind: "result", index: 3 } },
      { text: t("Build a harbor wall that sets under the sea", "Xây tường cảng đông cứng dưới biển"), goal: { kind: "result", index: 4 } },
      { text: t("Show that a broken wall can mend itself", "Chứng minh bức tường nứt có thể tự lành"), goal: { kind: "result", index: 5 } },
    ],
    kids: [
      { text: t("Mix some strong rock glue", "Trộn keo dán đá thật chắc"), goal: { kind: "result", index: 3 } },
      { text: t("Build a wall in the sea", "Xây bức tường đứng dưới biển"), goal: { kind: "result", index: 4 } },
      { text: t("Crack the wall, then let it heal", "Làm tường nứt rồi để nó tự lành"), goal: { kind: "result", index: 5 } },
    ],
    shots: [
      null,
      { added: [0, 1, 2, 3, 5] },
      null,
      { added: [0, 1, 2, 4, 5] },
    ],
  },
  story: [
    { icon: "🌋", title: t("Ash from volcanoes", "Tro của núi lửa"), body: t("Roman builders mixed volcanic ash with lime and water. The mix turned into a strong glue. Then they packed in chunks of rock to make a wall.", "Thợ xây La Mã trộn tro núi lửa với vôi và nước. Hỗn hợp biến thành thứ keo rất chắc. Rồi họ cho thêm đá cục vào để làm tường.") },
    { icon: "🩹", title: t("White lumps are helpers", "Đốm trắng là trợ thủ"), body: t("Roman concrete is full of small white lumps of lime. People once thought it was badly mixed. In a test, water ran through cracks, the lime dissolved and new stone closed them within two weeks.", "Bê tông La Mã có nhiều đốm vôi trắng. Trước đây người ta tưởng do trộn ẩu. Khi thử cho nước chảy qua vết nứt, vôi tan ra rồi thành đá mới, bịt kín vết nứt trong hai tuần.") },
    { icon: "🌊", title: t("The sea helps build", "Biển cũng góp sức xây"), body: t("In harbor walls, sea water slowly changes the ash. New crystals grow for hundreds of years. The old walls are stronger now than when they were built.", "Trong tường cảng, nước biển từ từ làm tro biến đổi. Tinh thể mới mọc thêm suốt hàng trăm năm. Tường cổ nay chắc hơn cả lúc mới xây.") },
    { icon: "🏗️", title: t("Is ours worse, then?", "Vậy bê tông ngày nay kém hơn?"), body: t("Not really. Modern concrete gets strong fast, and steel bars help it carry big loads. But salty water can rust the steel. Each kind is good at a different job.", "Không hẳn. Bê tông ngày nay cứng rất nhanh, và cốt thép giúp nó chịu tải lớn. Nhưng nước mặn có thể làm thép gỉ. Mỗi loại giỏi một việc khác nhau.") },
  ],
  prove: [
    {
      question: t("A Roman wall gets a tiny crack and rain runs in. What can happen?", "Tường La Mã có vết nứt nhỏ và nước mưa chảy vào. Điều gì có thể xảy ra?"),
      choices: [t("The wall melts away", "Bức tường tan chảy"), t("Ash turns back into a volcano", "Tro biến lại thành núi lửa"), t("New stone grows and fills the crack", "Đá mới mọc ra lấp vết nứt")],
      correct: 2,
      why: t("Water dissolves some lime. The lime then hardens again inside the crack.", "Nước hòa tan một ít vôi. Rồi vôi cứng lại ngay trong vết nứt."),
    },
    {
      question: t("Why can steel be a problem in a sea wall?", "Vì sao thép có thể gây rắc rối trong tường biển?"),
      choices: [t("Steel floats up and drifts out to sea", "Thép nổi lên rồi trôi mất ra biển"), t("Rust swells and cracks the concrete", "Gỉ thép phồng lên làm nứt bê tông"), t("Fish eat the steel", "Cá ăn mất thép")],
      correct: 1,
      why: t("Rust takes up more room than steel, so it pushes the concrete apart.", "Gỉ chiếm nhiều chỗ hơn thép nên đẩy bê tông nứt ra."),
    },
  ],
  badge: t("Roman Builder", "Thợ xây La Mã"),
  together: t("Make one ball from sand and water, and one from sand, flour and water. Let them dry. Which one is harder to break?", "Nặn một viên từ cát với nước, một viên từ cát, bột mì và nước. Để khô. Viên nào khó vỡ hơn?"),
  sources: [
    { title: "MIT News: Why was Roman concrete so durable?", url: "https://news.mit.edu/2023/roman-concrete-durability-lime-casts-0106" },
    { title: "University of Utah: How seawater strengthens ancient Roman concrete", url: "https://unews.utah.edu/articles/roman-concrete/" },
    { title: "PBS NOVA: Mystery of Ultrastrong Roman Concrete Solved", url: "https://www.pbs.org/wgbh/nova/article/mystery-of-ultrastrong-roman-concrete-solved" },
  ],
});
