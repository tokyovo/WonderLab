import { defineWonder, t } from "../wonder.ts";

export const howBatteriesWork = defineWonder({
  slug: "how-batteries-work",
  color: "forest",
  icon: "🔋",
  title: t("Build the First Battery", "Làm chiếc pin đầu tiên"),
  hook: t("Two metals, some salty water, and a lamp. Can you light it?", "Hai kim loại, chút nước muối và một bóng đèn. Bạn thắp sáng được không?"),
  guess: {
    question: t("Which of these can make electricity?", "Bộ nào dưới đây tạo ra được điện?"),
    choices: [t("Two different metals, kept dry", "Hai kim loại khác nhau, để khô"), t("Two pieces of one metal in salty water", "Hai miếng cùng kim loại trong nước muối"), t("Two different metals in salty water", "Hai kim loại khác nhau trong nước muối")],
    correct: 2,
    why: t("A battery needs two different metals or materials, plus something wet or special between them.", "Pin cần hai chất khác nhau, và ở giữa phải có một chất đặc biệt như nước muối."),
  },
  lab: {
    engine: "mix",
    config: {
      vessel: "beaker",
      baseColor: "#E8F1F2",
      ingredients: [
        { icon: "🩶", name: t("Zinc plate", "Miếng kẽm") },
        { icon: "🟠", name: t("Copper plate", "Miếng đồng") },
        { icon: "💡", name: t("Wire and lamp", "Dây và đèn") },
        { icon: "🥞", name: t("Many more layers", "Thêm nhiều lớp nữa") },
        { icon: "🧤", name: t("Rubber between the layers", "Miếng cao su chèn giữa các lớp") },
        { icon: "🧂", name: t("Salty water", "Nước muối") },
      ],
      results: [
        { needs: [0, 1, 5], name: t("A battery at rest: the path isn't closed", "Pin đang nghỉ: đường đi chưa khép kín"), effect: "calm", color: "#BFD8D2" },
        { needs: [0, 1, 2, 5], name: t("It works! But one layer is too weak for the lamp", "Có điện rồi! Nhưng một lớp quá yếu, đèn chưa sáng"), effect: "bubbles", color: "#9FD3C7" },
        { needs: [0, 1, 3, 5], name: t("A tall pile, waiting for a path", "Một chồng cao đang chờ đường đi"), effect: "calm", color: "#A9CFC4" },
        { needs: [0, 1, 2, 3, 5], name: t("The lamp shines! All the pushes add up", "Đèn sáng rồi! Các lớp cùng góp sức đẩy"), effect: "glow", color: "#FFD95A" },
        { needs: [0, 1, 2], name: t("Too dry: the metals can't react", "Khô quá: hai kim loại chưa phản ứng được"), effect: "calm", color: "#D9D4CC" },
        { needs: [0, 1, 2, 3], name: t("A tall pile, but dry: still no electricity", "Chồng cao nhưng khô: vẫn không có điện"), effect: "calm", color: "#D9D4CC" },
        { needs: [0, 2, 5], name: t("Only one metal: nothing takes the electrons", "Chỉ có một kim loại: không ai nhận electron"), effect: "calm", color: "#D5DEE3" },
        { needs: [1, 2, 5], name: t("Only copper: nothing gives electrons away", "Chỉ có đồng: không ai cho electron"), effect: "calm", color: "#E8D3C2" },
      ],
      otherwise: t("No electricity yet. What is missing?", "Chưa có điện. Còn thiếu gì nhỉ?"),
    },
    missions: [
      { text: t("Build one battery layer and let it rest", "Làm một lớp pin và để nó nghỉ"), goal: { kind: "result", index: 0 } },
      { text: t("Give the electricity a path", "Tạo đường đi cho dòng điện"), goal: { kind: "result", index: 1 } },
      { text: t("Make the lamp shine", "Làm bóng đèn sáng lên"), goal: { kind: "result", index: 3 } },
    ],
    kids: [
      { text: t("Stack two metals with salty water", "Xếp hai kim loại cùng nước muối"), goal: { kind: "result", index: 0 } },
      { text: t("Add a wire so electricity can run", "Thêm dây cho dòng điện chạy"), goal: { kind: "result", index: 1 } },
      { text: t("Make the lamp shine", "Làm bóng đèn sáng lên"), goal: { kind: "result", index: 3 } },
    ],
    shots: [
      null,
      { added: [0, 1, 2, 5] },
      { added: [0, 1, 2, 3, 5] },
      null,
    ],
  },
  story: [
    { icon: "🎁", title: t("A giver and a taker", "Bên cho và bên nhận"), body: t("Everything is made of atoms, and atoms hold tiny electrons. Zinc gives electrons away easily. The copper side takes them in. That makes a push.", "Mọi vật đều làm từ nguyên tử, trong nguyên tử có các electron tí hon. Kẽm dễ cho electron đi. Phía miếng đồng thì nhận lấy. Thế là có sức đẩy.") },
    { icon: "🔁", title: t("Two roads, one loop", "Hai con đường, một vòng kín"), body: t("Electrons can't swim through the salty water, so they run along the wire and through the lamp. In the water, charged bits called ions move and finish the loop.", "Electron không đi qua nước muối được, nên chúng chạy theo dây dẫn qua bóng đèn. Trong nước, những hạt mang điện gọi là ion di chuyển để khép kín vòng.") },
    { icon: "🥞", title: t("Volta's tall pile", "Chồng pin của Volta"), body: t("In 1800, Alessandro Volta stacked zinc, copper and cloth soaked in salt water. Each layer added a little push. It was the first battery that kept a current flowing.", "Năm 1800, Alessandro Volta xếp chồng kẽm, đồng và vải thấm nước muối. Mỗi lớp góp thêm một chút sức đẩy. Đó là chiếc pin đầu tiên cho dòng điện chạy liên tục.") },
    { icon: "🪫", title: t("Why batteries run out", "Vì sao pin hết"), body: t("A battery doesn't hold a pool of electricity. It holds chemicals that slowly change as you use it. In a phone, charging pushes the change backwards.", "Pin không chứa sẵn điện như bình chứa nước. Nó chứa các chất hóa học biến đổi dần khi ta dùng. Với pin điện thoại, sạc điện sẽ đẩy sự biến đổi ấy quay ngược lại.") },
  ],
  prove: [
    {
      question: t("A torch is switched off. What stops the battery's electrons?", "Đèn pin đang tắt. Vì sao electron trong pin không chạy?"),
      choices: [t("The loop has a gap in it", "Vòng dây bị hở một chỗ"), t("The electrons are asleep", "Electron đang ngủ ngon lành"), t("The battery is empty", "Pin đã hết sạch")],
      correct: 0,
      why: t("The switch opens a gap. With no complete path, no current flows.", "Công tắc tạo ra một chỗ hở. Không có đường đi kín thì không có dòng điện."),
    },
    {
      question: t("Your battery pile is too weak. What gives it more push?", "Chồng pin của bạn yếu quá. Làm sao để nó đẩy mạnh hơn?"),
      choices: [t("Drying out the cloth", "Làm khô miếng vải"), t("Adding more layers", "Xếp thêm nhiều lớp"), t("Taking out the zinc", "Bỏ kẽm ra")],
      correct: 1,
      why: t("The pushes from all the layers add up, just as in Volta's pile.", "Sức đẩy của các lớp cộng lại với nhau, giống như chồng pin của Volta."),
    },
  ],
  badge: t("Battery Builder", "Thợ chế tạo pin"),
  together: t("Count the things at home that run on batteries. No need to open them! Grown-ups: check that every button battery is behind a screwed-on cover. If a child may have swallowed one, go to hospital right away.", "Cùng đếm những đồ trong nhà chạy bằng pin. Không cần mở ra đâu! Bố mẹ hãy kiểm tra nắp của đồ dùng pin cúc áo đã bắt vít chặt. Nếu nghi trẻ nuốt pin, hãy đưa đến bệnh viện ngay."),
  sources: [
    { title: "Washington State University: How do batteries work?", url: "https://askdruniverse.wsu.edu/2019/03/14/how-batteries-work/" },
    { title: "University of Washington: How do Batteries Work?", url: "https://depts.washington.edu/matseed/batteries/MSE/work.html" },
    { title: "The Nobel Prize: Lithium-ion batteries", url: "https://www.nobelprize.org/prizes/chemistry/2019/popular-information/" },
    { title: "Wikipedia: Voltaic pile", url: "https://en.wikipedia.org/wiki/Voltaic_pile" },
    { title: "Wikipedia: Lemon battery", url: "https://en.wikipedia.org/wiki/Lemon_battery" },
    { title: "Poison Control: Swallowed a button battery?", url: "https://www.poison.org/battery" },
    { title: "Wikipedia: Alkaline battery", url: "https://en.wikipedia.org/wiki/Alkaline_battery" },
  ],
});
