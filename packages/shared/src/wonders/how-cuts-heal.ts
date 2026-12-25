import { defineWonder, t } from "../wonder.ts";

export const howCutsHeal = defineWonder({
  slug: "how-cuts-heal",
  color: "ember",
  icon: "🩹",
  title: t("The Skin Repair Clock", "Đồng hồ vá da"),
  hook: t("Zoom from seconds to a year and catch the repair crew.", "Đi từ vài giây đến cả năm để bắt gặp đội vá da."),
  guess: {
    question: t("A cut leaves a small scar, and the scab falls off. When is the repair really finished?", "Vết đứt để lại sẹo nhỏ và lớp vảy đã bong. Khi nào da mới thật sự sửa xong?"),
    choices: [t("The moment the scab falls off", "Ngay khi vảy bong"), t("The next morning", "Sáng hôm sau"), t("Many months later", "Nhiều tháng sau")],
    correct: 2,
    why: t("Under the scar, your body keeps making the skin stronger for months, sometimes for more than a year.", "Bên dưới vết sẹo, cơ thể còn gia cố da suốt nhiều tháng, có khi hơn một năm."),
  },
  lab: {
    engine: "scale",
    config: {
      measure: "seconds",
      startPower: 4.5,
      objects: [
        { icon: "🩸", name: t("Platelets stick", "Tiểu cầu dính lại"), power: 1, note: t("About 10 seconds: tiny blood bits begin to grab the torn edge.", "Khoảng 10 giây: những mảnh tế bào tí hon trong máu bắt đầu bám vào chỗ rách.") },
        { icon: "🕸️", name: t("A net stops the leak", "Tấm lưới bịt chỗ chảy"), power: 2.5, note: t("About 5 minutes: sticky threads catch blood cells and make a clot.", "Khoảng 5 phút: các sợi dính bắt tế bào máu, tạo thành cục máu đông.") },
        { icon: "🚓", name: t("Germ fighters arrive", "Đội diệt vi khuẩn đến"), power: 3.5, note: t("Within about an hour: the first white blood cells hunt for germs.", "Trong khoảng một giờ: những bạch cầu đầu tiên đến tìm vi khuẩn.") },
        { icon: "🧹", name: t("Big cleaners take over", "Đội dọn dẹp lớn vào ca"), power: 5.25, note: t("About 2 days: large white blood cells eat dirt and dead cells, and call the builders.", "Khoảng 2 ngày: những bạch cầu to ăn bụi bẩn, tế bào chết và gọi thợ xây đến.") },
        { icon: "🧱", name: t("New skin closes the gap", "Da mới khép kín vết đứt"), power: 6, note: t("About 12 days: builders are busy, and a small cut has new skin on top.", "Khoảng 12 ngày: thợ xây đang bận rộn, và vết đứt nhỏ đã có da mới che lên.") },
        { icon: "💪", name: t("The scar is at its strongest", "Vết sẹo chắc nhất"), power: 7.5, note: t("About a year: the scar has about 80% of the strength of normal skin.", "Khoảng một năm: vết sẹo chắc bằng khoảng 80% da bình thường.") },
      ],
    },
    missions: [
      { text: t("Find when a sticky net stops the leak", "Tìm lúc tấm lưới dính bịt được chỗ chảy máu"), goal: { kind: "find", index: 1 } },
      { text: t("Find when new skin closes a small cut", "Tìm lúc da mới khép kín vết đứt nhỏ"), goal: { kind: "find", index: 4 } },
      { text: t("The scab is long gone. When is the scar strongest?", "Vảy đã bong từ lâu. Khi nào vết sẹo chắc nhất?"), goal: { kind: "find", index: 5 } },
    ],
    kids: [
      { text: t("Find the net that stops the leak", "Tìm tấm lưới bịt chỗ chảy máu"), goal: { kind: "find", index: 1 } },
      { text: t("Wait until new skin closes the gap", "Đợi đến lúc da mới khép kín"), goal: { kind: "find", index: 4 } },
      { text: t("Find when the scar is strongest", "Tìm lúc vết sẹo chắc nhất"), goal: { kind: "find", index: 5 } },
    ],
    shots: [
      null,
      { power: 5.25 },
      { power: 6 },
      { power: 7.5 },
    ],
  },
  story: [
    { icon: "🕸️", title: t("First, plug the leak", "Trước hết, bịt chỗ chảy"), body: t("Tiny blood bits called platelets stick together. Then sticky threads trap blood cells like a fishing net. The clot dries into a scab.", "Những mảnh nhỏ trong máu gọi là tiểu cầu dính vào nhau. Rồi các sợi dính giữ tế bào máu lại như lưới bắt cá. Cục máu đông khô đi thành lớp vảy.") },
    { icon: "🧹", title: t("Then clean up", "Rồi dọn dẹp"), body: t("White blood cells eat germs and dirt. The skin near a cut may turn a little pink and warm while they work.", "Bạch cầu ăn vi khuẩn và bụi bẩn. Trong lúc chúng làm việc, da quanh vết đứt có thể hơi hồng và hơi ấm.") },
    { icon: "🧱", title: t("Build new skin", "Xây da mới"), body: t("New skin cells creep in from the edges. Below them, builder cells spin tough threads called collagen.", "Tế bào da mới bò dần vào từ hai mép. Bên dưới, các tế bào thợ xây nhả ra những sợi dai gọi là collagen.") },
    { icon: "⏳", title: t("The long, secret job", "Công việc dài và thầm lặng"), body: t("A deeper cut leaves a scar. Your body rebuilds it for months. Times differ from cut to cut, and a tiny scratch may leave no mark. Always show a grown-up a cut.", "Vết đứt sâu hơn sẽ để lại sẹo. Cơ thể còn sửa nó nhiều tháng. Mỗi vết lành nhanh chậm khác nhau, vết xước nhỏ có thể không để lại dấu. Bị đứt da thì nhớ báo người lớn nhé.") },
  ],
  prove: [
    {
      question: t("Which job comes first after a cut?", "Sau khi bị đứt da, việc nào được làm trước?"),
      choices: [t("Making the scar stronger", "Gia cố vết sẹo"), t("Stopping the blood", "Cầm máu"), t("Growing new skin", "Mọc da mới")],
      correct: 1,
      why: t("The leak must be plugged first. Platelets start within seconds.", "Phải bịt chỗ chảy trước đã. Tiểu cầu bắt tay vào việc chỉ sau vài giây."),
    },
    {
      question: t("Why is it better not to pick a scab?", "Vì sao không nên cạy vảy?"),
      choices: [t("It covers the new skin growing below", "Nó che cho lớp da mới"), t("It is glued to the bone", "Nó dính liền với xương"), t("It will turn into a fingernail", "Nó sẽ biến thành móng tay")],
      correct: 0,
      why: t("A scab is your body's own bandage. Picking it can slow the healing and leave a scar.", "Vảy là miếng băng do cơ thể tự làm, che cho da mới mọc bên dưới. Cạy ra có thể khiến vết thương lâu lành và để lại sẹo."),
    },
  ],
  badge: t("Repair Crew Chief", "Đội trưởng vá da"),
  together: t("Pour a cup of water with a few beans in it through a sieve. The holes let water out, but what gets caught? A blood clot's net works like that.", "Đổ một cốc nước có vài hạt đậu qua cái rây. Nước chảy qua lỗ, còn thứ gì bị giữ lại? Tấm lưới trong cục máu đông cũng làm như vậy."),
  sources: [
    { title: "MedlinePlus: How wounds heal", url: "https://medlineplus.gov/ency/patientinstructions/000741.htm" },
    { title: "Wikipedia: Wound healing", url: "https://en.wikipedia.org/wiki/Wound_healing" },
    { title: "American Society of Hematology: Blood Clots", url: "https://www.hematology.org/resources/patients/blood-clots" },
  ],
});
