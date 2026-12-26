import { defineWonder, t } from "../wonder.ts";

export const vaccinesTrainImmunity = defineWonder({
  slug: "vaccines-train-immunity",
  color: "berry",
  icon: "🛡️",
  title: t("Train the Defenders", "Luyện đội bảo vệ"),
  hook: t("Two germs are coming. Which training will stop them both?", "Hai loại vi trùng đang tới. Bài tập nào chặn được cả hai?"),
  guess: {
    question: t("Your body has trained to fight round germs. Then spiky germs arrive. What happens?", "Cơ thể đã tập chống vi trùng tròn. Rồi vi trùng gai kéo đến. Chuyện gì xảy ra?"),
    choices: [t("Both kinds are stopped at once", "Cả hai loại bị chặn ngay"), t("The training makes spiky germs stronger", "Bài tập làm vi trùng gai mạnh lên"), t("Spiky germs still get a head start", "Vi trùng gai vẫn được chạy trước")],
    correct: 2,
    why: t("Each defender learns one shape. Training for round germs usually doesn't help against a very different germ.", "Mỗi chiến binh chỉ học một hình dạng. Tập với vi trùng tròn thường không giúp chống một loại khác hẳn."),
  },
  lab: {
    engine: "grow",
    config: {
      place: "body",
      kinds: [
        { icon: "🟠", name: t("Round germs", "Vi trùng tròn"), start: 100, color: "#F4A261", art: "germ-round" },
        { icon: "🟣", name: t("Spiky germs", "Vi trùng gai"), start: 100, color: "#9B5DE5", art: "germ-spiky" },
        { icon: "🛡️", name: t("Defenders", "Chiến binh bảo vệ"), start: 20, color: "#4CC9F0" },
      ],
      environments: [
        { icon: "🚪", name: t("No training yet", "Chưa tập lần nào"), growth: [1.8, 1.8, 1.2] },
        { icon: "🟠", name: t("Vaccine for round germs", "Vắc xin chống vi trùng tròn"), growth: [0.5, 1.8, 1.4] },
        { icon: "🟣", name: t("Vaccine for spiky germs", "Vắc xin chống vi trùng gai"), growth: [1.8, 0.5, 1.4] },
        { icon: "🛡️", name: t("Vaccine for both", "Vắc xin chống cả hai"), growth: [0.5, 0.5, 1.7] },
      ],
      rounds: 10,
      roundName: t("Day", "Ngày"),
    },
    missions: [
      { text: t("Clear out every round germ", "Dọn sạch mọi vi trùng tròn"), goal: { kind: "gone", of: 0 } },
      { text: t("Pick training that lets spiky germs take over", "Chọn bài tập khiến vi trùng gai chiếm gần hết chỗ"), goal: { kind: "share", of: 1, atLeast: 0.9 } },
      { text: t("Leave almost nobody but defenders", "Làm sao để gần như chỉ còn chiến binh bảo vệ"), goal: { kind: "share", of: 2, atLeast: 0.95 } },
    ],
    kids: [
      { text: t("Clear away every round germ", "Dọn sạch mọi vi trùng tròn"), goal: { kind: "gone", of: 0 } },
      { text: t("Let the spiky germs fill nearly everything", "Để vi trùng gai chiếm gần hết chỗ"), goal: { kind: "share", of: 1, atLeast: 0.9 } },
      { text: t("Clear out both kinds of germs", "Dọn sạch cả hai loại vi trùng"), goal: { kind: "share", of: 2, atLeast: 1 } },
    ],
    shots: [
      null,
      null,
      { environment: 3, round: 8 },
      { environment: 1, round: 8 },
    ],
  },
  story: [
    { icon: "🔎", title: t("The first meeting is slow", "Lần đầu gặp thì chậm"), body: t("When a new germ arrives, your body needs time to make defenders that fit it. While it learns, you can get sick. The germs and numbers in our lab are made up.", "Khi một vi trùng lạ đến, cơ thể cần thời gian tạo ra chiến binh vừa khớp với nó. Trong lúc đó, bạn có thể bị ốm. Vi trùng và các con số trong phòng thí nghiệm này đều là tưởng tượng.") },
    { icon: "🥋", title: t("A vaccine is practice", "Vắc xin là buổi tập"), body: t("A vaccine shows your body a harmless piece or a weakened form of a germ, or instructions for making a piece. Your body practices without facing the full disease.", "Vắc xin cho cơ thể xem một mảnh vô hại hoặc dạng đã làm yếu của vi trùng, hay bản hướng dẫn để tạo ra một mảnh. Cơ thể được tập mà không phải gặp bệnh thật.") },
    { icon: "🧠", title: t("Cells that remember", "Những tế bào biết nhớ"), body: t("After practice, some cells stay on guard. They are called memory cells. If the real germ comes, they send out the right defenders fast.", "Tập xong, một số tế bào ở lại canh gác. Chúng được gọi là tế bào nhớ. Nếu vi trùng thật đến, chúng nhanh chóng gọi đúng chiến binh ra.") },
    { icon: "🧩", title: t("One shape, one match", "Mỗi hình một mảnh khớp"), body: t("Defenders called antibodies fit one germ like puzzle pieces. That's why there are different vaccines. Some, like the measles, mumps and rubella vaccine, train for several germs at once.", "Những chiến binh tên là kháng thể khớp với một loại vi trùng như mảnh ghép hình. Vì thế có nhiều loại vắc xin. Có loại tập chống vài bệnh cùng lúc, như vắc xin sởi, quai bị và rubella.") },
  ],
  prove: [
    {
      question: t("Why is the body faster the second time it meets a germ?", "Vì sao lần thứ hai gặp vi trùng, cơ thể phản ứng nhanh hơn?"),
      choices: [t("Memory cells are ready", "Tế bào nhớ đã sẵn sàng"), t("The germ has become tired", "Vi trùng đã mệt lử từ lần trước"), t("The blood has changed color", "Máu đã đổi màu")],
      correct: 0,
      why: t("Memory cells already know the germ's shape, so the right defenders come quickly.", "Tế bào nhớ đã biết hình dạng của vi trùng nên đúng chiến binh sẽ ra rất nhanh."),
    },
    {
      question: t("Tí had a measles vaccine. Which germ is his body trained for?", "Tí đã tiêm vắc xin sởi. Cơ thể Tí đã tập chống lại gì?"),
      choices: [t("Every germ in the world", "Mọi vi trùng trên đời"), t("The measles virus", "Virus sởi"), t("The flu virus", "Virus cúm")],
      correct: 1,
      why: t("Practice works for the germ that was shown. Flu has its own vaccine.", "Tập với loại nào thì giỏi chống loại đó. Bệnh cúm có vắc xin riêng."),
    },
  ],
  badge: t("Defender Coach", "Huấn luyện viên chiến binh"),
  together: t("Find a hidden picture in a busy book and time it. Close the book, then find it again. Did memory make you faster?", "Tìm một hình nhỏ trong trang sách có thật nhiều hình và bấm giờ. Gấp sách lại rồi tìm lần nữa. Trí nhớ có giúp bạn nhanh hơn không?"),
  sources: [
    { title: "WHO: How do vaccines work?", url: "https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work" },
    { title: "WHO: Measles", url: "https://www.who.int/news-room/fact-sheets/detail/measles" },
  ],
});
