import { defineWonder, t } from "../wonder.ts";

export const howGermsSpread = defineWonder({
  slug: "how-germs-spread",
  color: "forest",
  icon: "🧼",
  title: t("Germ Hitchhikers", "Vi trùng đi nhờ"),
  hook: t("Germs can't walk. So how do they get around a school?", "Vi trùng không có chân. Vậy chúng đi khắp trường bằng cách nào?"),
  guess: {
    question: t("You rinse your hands with water but no soap. Do any germs come off?", "Bạn rửa tay bằng nước, không có xà phòng. Vi trùng có trôi đi không?"),
    choices: [t("None at all", "Không trôi chút nào"), t("Some, but soap does better", "Có, nhưng dùng xà phòng sạch hơn"), t("Just as many as with soap", "Trôi nhiều y như dùng xà phòng")],
    correct: 1,
    why: t("Water carries some germs away. Soap and rubbing loosen many more.", "Nước cuốn đi một phần vi trùng. Xà phòng và động tác chà giúp nhiều vi trùng bong ra hơn."),
  },
  lab: {
    engine: "grow",
    config: {
      place: "playroom",
      kinds: [
        { icon: "🦠", name: t("Germs on hands", "Vi trùng trên tay"), start: 30, color: "#8AC926", art: "germ-green" },
        { icon: "🚪", name: t("Germs on door handles and toys", "Vi trùng trên tay nắm cửa, đồ chơi"), start: 30, color: "#F4A261", art: "germ-round" },
        { icon: "✨", name: t("Clean spots", "Chỗ sạch"), start: 40, color: "#4CC9F0" },
      ],
      environments: [
        { icon: "🤷", name: t("Nobody washes", "Không ai rửa tay"), growth: [1.2, 1.15, 0.8] },
        { icon: "💧", name: t("Wash with water only", "Rửa tay chỉ bằng nước"), growth: [0.9, 0.98, 1.04] },
        { icon: "🧼", name: t("Wash with soap", "Rửa tay bằng xà phòng"), growth: [0.5, 0.9, 1.05] },
        { icon: "🧽", name: t("Soap, and wipe handles and toys", "Xà phòng, lau cả tay nắm và đồ chơi"), growth: [0.45, 0.5, 1.1] },
      ],
      rounds: 8,
      roundName: t("Playtime", "Giờ chơi"),
    },
    missions: [
      { text: t("See what happens if nobody washes: half of all spots have hand germs", "Thử xem nếu không ai rửa tay: vi trùng trên tay chiếm một nửa"), goal: { kind: "share", of: 0, atLeast: 0.5 } },
      { text: t("Clear every germ off the hands", "Làm sạch hết vi trùng trên tay"), goal: { kind: "gone", of: 0 } },
      { text: t("Clean hands are not enough. Make 95% of everything clean", "Chỉ sạch tay thì chưa đủ. Hãy làm sạch 95% mọi thứ"), goal: { kind: "share", of: 2, atLeast: 0.95 } },
    ],
    kids: [
      { text: t("Skip washing. Watch hand germs spread", "Thử không rửa tay, xem vi trùng lan ra"), goal: { kind: "share", of: 0, atLeast: 0.45 } },
      { text: t("Wash every germ off the hands", "Rửa sạch hết vi trùng trên tay"), goal: { kind: "gone", of: 0 } },
      { text: t("Clean nearly everything, even the toys", "Làm sạch gần hết, cả đồ chơi nữa"), goal: { kind: "share", of: 2, atLeast: 0.9 } },
    ],
    shots: [
      null,
      { environment: 0, round: 5 },
      { environment: 2, round: 6 },
      null,
    ],
  },
  story: [
    { icon: "🚪", title: t("Germs hitch a ride", "Vi trùng đi nhờ"), body: t("Germs are too small to see. Many travel in tiny drops from coughs and sneezes. Others ride from a hand to a door handle, then to the next hand.", "Vi trùng nhỏ đến mức mắt không thấy. Nhiều loại đi theo giọt nhỏ li ti khi ta ho, hắt hơi. Loại khác đi từ bàn tay sang tay nắm cửa, rồi sang bàn tay kế tiếp.") },
    { icon: "🔬", title: t("A real test", "Một thí nghiệm thật"), body: t("The game's numbers are made up, but scientists did a real test. They looked for gut bacteria on hands that had touched rails and handles. With no washing, 44 checks in 100 found some. Water: 23. Soap: 8.", "Số trong trò chơi là tự đặt ra, nhưng có thí nghiệm thật. Người ta tìm vi khuẩn đường ruột trên những bàn tay vừa sờ tay vịn, tay nắm cửa. Không rửa: 100 lần thì 44 lần thấy. Rửa nước: 23. Có xà phòng: 8.") },
    { icon: "🎵", title: t("Sing it twice", "Hát hai lần"), body: t("Rub with soap for about 20 seconds. That's as long as singing “Happy Birthday” twice. Don't forget thumbs, fingertips and between your fingers.", "Hãy chà tay với xà phòng khoảng 20 giây, bằng hai lần hát “Chúc mừng sinh nhật”. Đừng quên ngón cái, đầu ngón tay và các kẽ ngón.") },
    { icon: "💚", title: t("Nobody's fault", "Không phải lỗi của ai"), body: t("Everyone catches a cold sometimes. It doesn't mean someone was dirty or bad. Your body has defenders that fight germs, and a kind word helps a sick friend feel better.", "Ai cũng có lúc bị cảm. Như vậy không có nghĩa là bạn ấy bẩn hay hư. Cơ thể có đội bảo vệ chống lại vi trùng, và một lời hỏi thăm sẽ làm bạn đang ốm thấy vui hơn.") },
  ],
  prove: [
    {
      question: t("You need to sneeze and have no tissue. What stops germs riding on your hands?", "Bạn sắp hắt hơi mà không có khăn giấy. Làm sao để vi trùng không bám vào tay?"),
      choices: [t("Sneeze into your elbow", "Hắt hơi vào khuỷu tay"), t("Sneeze into your palms", "Hắt hơi vào lòng bàn tay"), t("Turn toward a friend", "Quay sang phía bạn bên cạnh")],
      correct: 0,
      why: t("You touch things with your hands all day, but hardly ever with the inside of your elbow.", "Cả ngày bạn sờ mọi thứ bằng tay, nhưng hiếm khi chạm bằng mặt trong khuỷu tay."),
    },
    {
      question: t("Everyone in class has clean hands. Why wipe the door handle too?", "Cả lớp đã rửa tay sạch. Sao vẫn nên lau tay nắm cửa?"),
      choices: [t("To make it shine", "Để nó sáng bóng"), t("Germs grow legs on metal and run away", "Vi trùng mọc chân trên kim loại rồi chạy mất"), t("Germs may be waiting there for a ride", "Vi trùng có thể đang chờ đi nhờ ở đó")],
      correct: 2,
      why: t("Some germs last for hours or days on things. A clean hand can pick them up again.", "Một số vi trùng tồn tại hàng giờ, hàng ngày trên đồ vật. Bàn tay sạch chạm vào lại dính."),
    },
  ],
  badge: t("Handwashing Hero", "Siêu nhân rửa tay"),
  together: t("With a grown-up, rub a few drops of cooking oil and a pinch of cinnamon on your hands. Skip the cinnamon if anyone is allergic or has sore skin, and keep hands away from eyes. Rinse with water, then wash with soap for two songs. Which one gets the “germs” off? Wipe up drips, because oil is slippery.", "Cùng người lớn xoa vài giọt dầu ăn và một nhúm bột quế lên tay. Ai dị ứng hoặc đang đau rát da thì đừng dùng quế, và đừng đưa tay lên mắt. Thử tráng nước trước, rồi rửa bằng xà phòng trong hai lần hát. Cách nào làm “vi trùng” trôi hết? Nhớ lau giọt dầu rơi kẻo trơn."),
  togetherGrownUp: t("Rub a few drops of cooking oil and a pinch of cinnamon on your hands. Skip the cinnamon if anyone is allergic or has sore skin, and keep hands away from eyes. Rinse with water, then wash with soap for two songs. Which one gets the “germs” off? Wipe up drips, because oil is slippery. Children: only with a grown-up.", "Xoa vài giọt dầu ăn và một nhúm bột quế lên tay. Ai dị ứng hoặc đang đau rát da thì đừng dùng quế, và đừng đưa tay lên mắt. Thử tráng nước trước, rồi rửa bằng xà phòng trong hai lần hát. Cách nào làm “vi trùng” trôi hết? Nhớ lau giọt dầu rơi kẻo trơn. Trẻ em chỉ làm cùng người lớn."),
  sources: [
    { title: "Burton et al. 2011: The Effect of Handwashing with Water or Soap", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3037063/" },
    { title: "NHS: How to wash your hands", url: "https://www.nhs.uk/live-well/best-way-to-wash-your-hands/" },
    { title: "Nemours KidsHealth: Fighting Germs", url: "https://kidshealth.org/en/kids/germs.html" },
    { title: "Wikipedia: Fomite", url: "https://en.wikipedia.org/wiki/Fomite" },
    { title: "University of Arizona: How Long Do Flu Germs Live on Hard Surfaces?", url: "https://healthsciences.arizona.edu/news/how-long-do-flu-germs-live-hard-surfaces-fabric-and-skin" },
    { title: "Wikipedia: Hand washing", url: "https://en.wikipedia.org/wiki/Hand_washing" },
  ],
});
