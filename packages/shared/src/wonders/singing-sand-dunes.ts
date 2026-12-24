import { defineWonder, t } from "../wonder.ts";

export const singingSandDunes = defineWonder({
  slug: "singing-sand-dunes",
  color: "ember",
  icon: "🏜️",
  title: t("The Dune's Song", "Bài ca của cồn cát"),
  hook: t("Slide down a giant dune and find the note it sings.", "Trượt xuống cồn cát khổng lồ và tìm nốt nhạc nó hát."),
  guess: {
    question: t("Sand grains are tiny. When a whole dune sings, what does it sound like?", "Hạt cát thì bé tí. Khi cả cồn cát cất tiếng hát, nghe giống gì?"),
    choices: [t("A deep hum, like a far-off plane", "Tiếng ù trầm như máy bay ở xa"), t("A high whistle, like a bird", "Tiếng huýt cao như chim"), t("A soft tinkle, like a bell", "Tiếng leng keng như chuông nhỏ")],
    correct: 0,
    why: t("The sliding grains make one deep note, near the lowest notes of a cello.", "Những hạt cát trượt xuống tạo ra một nốt trầm, gần với nốt thấp nhất của đàn cello."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "sound",
      rate: { name: t("Shakes each second", "Số lần rung mỗi giây"), unit: "Hz", min: 40, max: 1000, step: 10, start: 600 },
      strength: { name: t("How much sand slides", "Lượng cát trượt xuống"), start: 2 },
      landmarks: [
        { from: 70, to: 110, icon: "🏜️", name: t("A booming dune", "Cồn cát đang hát") },
        { from: 250, to: 270, icon: "🎹", name: t("Middle C on a piano", "Nốt Đô giữa trên đàn piano") },
        { from: 430, to: 450, icon: "🎻", name: t("The note an orchestra tunes to", "Nốt La để dàn nhạc lên dây") },
        { from: 800, to: 1000, icon: "🏖️", name: t("Beach sand squeaking underfoot", "Cát biển kêu chít chít dưới chân") },
      ],
    },
    missions: [
      { text: t("Find the squeak of beach sand", "Tìm tiếng chít chít của cát biển"), goal: { kind: "landmark", index: 3 } },
      { text: t("Find the song of the dune", "Tìm bài ca của cồn cát"), goal: { kind: "landmark", index: 0 } },
      { text: t("Slide the most sand, but keep the dune's note", "Cho thật nhiều cát trượt mà vẫn giữ nốt của cồn cát"), goal: { kind: "landmark", index: 0, minStrength: 5 } },
    ],
    kids: [
      { text: t("Squeak like sand under your feet", "Kêu chít chít như cát dưới chân"), goal: { kind: "landmark", index: 3 } },
      { text: t("Find the dune's deep song", "Tìm bài hát trầm của cồn cát"), goal: { kind: "landmark", index: 0 } },
      { text: t("Slide lots of sand. Keep the dune singing", "Cho thật nhiều cát trượt mà cồn cát vẫn hát"), goal: { kind: "landmark", index: 0, minStrength: 4 } },
    ],
    shots: [
      null,
      { rate: 100, strength: 5 },
      null,
      null,
    ],
  },
  story: [
    { icon: "🎢", title: t("It starts with a slide", "Bắt đầu từ cú trượt"), body: t("Wind piles sand up until the steep side gives way. A sheet of sand slides down, and the dune begins to hum. People can start it by sliding too.", "Gió dồn cát lên cao đến khi sườn dốc không giữ nổi. Cả lớp cát trượt xuống và cồn cát bắt đầu ngân vang. Người trượt xuống cũng làm nó hát được.") },
    { icon: "🥁", title: t("Millions keep the beat", "Hàng triệu hạt cùng nhịp"), body: t("The grains rub and bump about 70 to 110 times a second. Together they make one low note. More sand doesn't turn it into a squeak. The note stays deep.", "Các hạt cát cọ và va vào nhau khoảng 70 đến 110 lần mỗi giây. Cùng nhau, chúng tạo ra một nốt trầm. Thêm cát thì tiếng cũng không hóa chít chít. Nốt vẫn trầm.") },
    { icon: "☔", title: t("Rain stops the music", "Mưa làm tắt nhạc"), body: t("The sand must be very dry. A little damp makes the grains stick, and the dune goes quiet.", "Cát phải thật khô. Chỉ hơi ẩm một chút là các hạt cát dính vào nhau và cồn cát im tiếng.") },
    { icon: "🔍", title: t("A mystery you could solve", "Bí ẩn đang chờ bạn"), body: t("What picks the note? Some scientists say it is the size of the grains. Others say it is the dry top layer of the dune. They are still arguing!", "Điều gì chọn ra nốt nhạc? Có nhà khoa học nói là kích thước hạt cát. Người khác nói là lớp cát khô trên mặt cồn. Họ vẫn đang tranh luận!") },
  ],
  prove: [
    {
      question: t("You visit a singing dune the day after rain. What will you probably hear?", "Bạn đến thăm cồn cát biết hát sau hôm trời mưa. Có lẽ bạn sẽ nghe thấy gì?"),
      choices: [t("A louder song", "Bài hát to hơn"), t("Nothing", "Không nghe thấy gì"), t("A higher song", "Bài hát cao hơn")],
      correct: 1,
      why: t("Damp grains stick together, so they can't slide freely.", "Hạt cát ẩm dính vào nhau nên không trượt dễ dàng được."),
    },
    {
      question: t("Sound A shakes 90 times a second. Sound B shakes 900 times. Which one is the dune?", "Âm A rung 90 lần mỗi giây. Âm B rung 900 lần. Đâu là tiếng cồn cát?"),
      choices: [t("Sound B, the high one", "Âm B, âm cao"), t("Both of them", "Cả hai âm"), t("Sound A, the deep one", "Âm A, âm trầm")],
      correct: 2,
      why: t("Slow shaking makes a deep sound. The high one is more like squeaky beach sand.", "Rung chậm cho âm trầm. Âm cao giống tiếng cát biển chít chít hơn."),
    },
  ],
  badge: t("Dune Musician", "Nhạc công sa mạc"),
  together: t("Put your hand on your chest. Hum as low as you can, then as high as you can. Which hum can your hand feel more?", "Đặt tay lên ngực. Ngân giọng trầm hết mức, rồi cao hết mức. Lần nào tay bạn thấy rung rõ hơn?"),
  sources: [
    { title: "Caltech: Solving the Mystery of Booming Sand Dunes", url: "https://authors.library.caltech.edu/records/s0m0a-cyg09" },
    { title: "US National Park Service: Eureka Dunes", url: "https://www.nps.gov/deva/planyourvisit/eureka-dunes.htm" },
    { title: "National Geographic: Singing Sand Dunes Explained", url: "https://www.nationalgeographic.com/science/article/121031-singing-sand-dunes-physics-science-whistling" },
    { title: "Scientific American: What Are Booming Sands?", url: "https://www.scientificamerican.com/article/what-are-quotbooming-sand/" },
  ],
});
