import { defineWonder, t } from "../wonder.ts";

export const howYourStomachDigests = defineWonder({
  slug: "how-your-stomach-digests",
  color: "ember",
  icon: "🥣",
  title: t("The Stomach Kitchen", "Căn bếp trong bụng"),
  hook: t("Mix spit, acid and tiny cutters. What happens to lunch?", "Trộn nước bọt, acid và những chiếc kéo tí hon. Bữa trưa sẽ ra sao?"),
  guess: {
    question: t("You swallow a bite of egg. What cuts up its protein in your stomach?", "Bạn nuốt một miếng trứng. Trong dạ dày, thứ gì cắt nhỏ protein của trứng?"),
    choices: [t("Strong acid, all by itself", "Acid mạnh, một mình nó thôi"), t("Tiny teeth in the stomach", "Răng tí hon trong dạ dày"), t("Acid and a tiny cutter", "Acid và chiếc kéo tí hon")],
    correct: 2,
    why: t("The two work as a team. The cutter is called pepsin, and it only wakes up when there is acid around.", "Hai thứ cùng làm việc. Chiếc kéo ấy tên là pepsin, và nó chỉ thức dậy khi có acid ở quanh."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "stomach",
      vessel: "beaker",
      baseColor: "#FBE3D0",
      ingredients: [
        { icon: "🍚", name: t("Rice", "Cơm") },
        { icon: "🥚", name: t("Egg", "Trứng") },
        { icon: "💦", name: t("Spit", "Nước bọt") },
        { icon: "🍋", name: t("Stomach acid", "Acid dạ dày") },
        { icon: "✂️", name: t("Pepsin, the cutter", "Pepsin, chiếc kéo") },
      ],
      results: [
        { needs: [0, 2], name: t("Spit starts turning rice into sugars", "Nước bọt bắt đầu biến cơm thành đường"), effect: "swirl", color: "#FFF0C2" },
        { needs: [1, 3, 4], name: t("Snip, snip! The egg protein is in pieces", "Xoẹt xoẹt! Protein của trứng đứt thành mảnh"), effect: "bubbles", color: "#F9C74F" },
        { needs: [0, 2, 3], name: t("The acid stops the spit. The rice must wait", "Acid làm nước bọt ngừng việc. Cơm phải chờ"), effect: "calm", color: "#F3D9B1" },
        { needs: [1, 3], name: t("Acid loosens the egg protein, but nobody is cutting", "Acid làm protein của trứng bung ra, nhưng chưa ai cắt"), effect: "calm", color: "#F7DC9A" },
        { needs: [1, 4], name: t("The cutter is asleep. What could wake it?", "Chiếc kéo đang ngủ. Cái gì đánh thức nó nhỉ?"), effect: "calm", color: "#F5E1B8" },
        { needs: [0, 3, 4], name: t("Pepsin leaves rice alone. It only cuts protein", "Pepsin bỏ qua cơm. Nó chỉ cắt protein"), effect: "calm", color: "#F1E3D3" },
        { needs: [1, 2], name: t("Spit can't cut egg protein", "Nước bọt không cắt được protein của trứng"), effect: "calm", color: "#F8E6B5" },
        { needs: [0, 1, 2], name: t("Like in your mouth: work starts on rice, egg waits", "Giống trong miệng: cơm được xử lý trước, trứng chờ"), effect: "swirl", color: "#FBE7A8" },
        { needs: [3, 4], name: t("The cutter is awake, but there's no food", "Chiếc kéo đã thức, nhưng chưa có thức ăn"), effect: "bubbles", color: "#E9F5A8" },
        { needs: [0, 1, 3, 4], name: t("The egg is in pieces. The rice waits for the gut", "Trứng đã đứt nhỏ. Cơm chờ xuống ruột non"), effect: "bubbles", color: "#EFC27B" },
        { needs: [0, 1, 2, 3, 4], name: t("Lunch is now a thick soup, ready for the gut", "Bữa trưa thành món súp đặc, sẵn sàng xuống ruột"), effect: "foam", color: "#E5B07A" },
      ],
      otherwise: t("Nothing much yet. Add some food or a helper.", "Chưa có gì xảy ra. Thêm thức ăn hoặc một trợ thủ nhé."),
    },
    missions: [
      { text: t("Start work on the rice, as your mouth does", "Bắt đầu xử lý cơm như trong miệng"), goal: { kind: "result", index: 0 } },
      { text: t("Wake the cutter and snip the egg protein", "Đánh thức chiếc kéo để cắt protein của trứng"), goal: { kind: "result", index: 1 } },
      { text: t("Spit is working on rice. Add one thing to stop it", "Nước bọt đang xử lý cơm. Thêm một thứ để nó ngừng lại"), goal: { kind: "result", index: 2 } },
    ],
    kids: [
      { text: t("Turn rice into sugar with spit", "Nhờ nước bọt biến cơm thành đường"), goal: { kind: "result", index: 0 } },
      { text: t("Wake the sleepy cutter with acid", "Đánh thức chiếc kéo bằng acid"), goal: { kind: "result", index: 8 } },
      { text: t("Snip the egg into pieces", "Cắt trứng thành từng mảnh nhỏ"), goal: { kind: "result", index: 1 } },
    ],
    shots: [
      null,
      { added: [0, 1, 2, 3, 4] },
      null,
      null,
    ],
  },
  story: [
    { icon: "👄", title: t("It starts in your mouth", "Bắt đầu từ trong miệng"), body: t("Teeth crush food into small bits. Spit has a helper that begins to turn starchy foods, like rice, into sugars. The helper stops when it meets stomach acid.", "Răng nghiền thức ăn thành mẩu nhỏ. Nước bọt có một trợ thủ bắt đầu biến tinh bột, như cơm, thành đường. Gặp acid dạ dày thì trợ thủ ấy ngừng việc.") },
    { icon: "🌊", title: t("Squeeze and swirl", "Bóp và nhào"), body: t("Your stomach is a stretchy bag of muscle. A wave squeezes it about every 20 seconds and mixes food with juice. The game takes seconds. Your real stomach needs 2 to 4 hours for a meal.", "Dạ dày là chiếc túi cơ co giãn. Cứ khoảng 20 giây lại có một đợt co bóp, trộn thức ăn với dịch vị. Trò chơi chỉ mất vài giây, còn dạ dày thật cần 2 đến 4 giờ cho một bữa ăn.") },
    { icon: "🛡️", title: t("A slimy shield", "Tấm khiên nhầy"), body: t("Why doesn't your stomach digest itself? Thick slime covers the inside and keeps the acid away. The lining is also replaced with new cells every few days.", "Sao dạ dày không tự tiêu hóa chính nó? Một lớp nhầy dày phủ mặt trong, ngăn acid chạm vào. Cứ vài ngày, lớp lót ấy lại được thay bằng tế bào mới.") },
    { icon: "🩸", title: t("The gut does the rest", "Ruột non làm nốt"), body: t("The soup drips into your small intestine. There, more juices finish the job, and most of the goodness passes into your blood. Your body uses it for energy, growing and repairs.", "Món súp chảy từng chút một xuống ruột non. Ở đó, nhiều dịch khác làm nốt công việc, và phần lớn chất dinh dưỡng ngấm vào máu. Cơ thể dùng chúng để có năng lượng, để lớn và để sửa chữa.") },
  ],
  prove: [
    {
      question: t("Where does most of the goodness in food pass into your blood?", "Phần lớn chất dinh dưỡng ngấm vào máu ở đâu?"),
      choices: [t("In the stomach", "Ở dạ dày"), t("In the small intestine", "Ở ruột non"), t("In the mouth, while you chew", "Ở miệng, lúc đang nhai")],
      correct: 1,
      why: t("The small intestine is long and covered in tiny fingers that soak up food.", "Ruột non rất dài và phủ đầy những “ngón tay” tí hon hút chất dinh dưỡng."),
    },
    {
      question: t("Pepsin and egg sit in plain water. Nothing happens. What is missing?", "Pepsin và trứng nằm trong nước thường, không có gì xảy ra. Còn thiếu gì?"),
      choices: [t("Acid", "Acid"), t("Rice", "Cơm"), t("More spit", "Thêm nước bọt")],
      correct: 0,
      why: t("Acid switches the cutter on.", "Acid là thứ bật chiếc kéo lên."),
    },
  ],
  badge: t("Stomach Chef", "Bếp trưởng dạ dày"),
  together: t("Each of you chews a small bite of plain rice for a full minute. Does it start to taste sweeter? That's spit at work on the starch.", "Mỗi người nhai kỹ một miếng cơm trắng nhỏ trong một phút. Bạn có thấy ngọt dần không? Đó là nước bọt đang xử lý tinh bột."),
  sources: [
    { title: "NIDDK: Your Digestive System & How it Works", url: "https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works" },
    { title: "Nemours KidsHealth: Digestive System", url: "https://kidshealth.org/en/kids/digestive-system.html" },
    { title: "OpenStax Anatomy and Physiology: The Stomach", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-4-the-stomach" },
    { title: "OpenStax Anatomy and Physiology: Chemical Digestion", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-7-chemical-digestion-and-absorption-a-closer-look" },
    { title: "OpenStax Anatomy and Physiology: The Small and Large Intestines", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines" },
  ],
});
