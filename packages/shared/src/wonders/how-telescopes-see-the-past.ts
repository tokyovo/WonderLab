import { defineWonder, t } from "../wonder.ts";

export const howTelescopesSeeThePast = defineWonder({
  slug: "how-telescopes-see-the-past",
  color: "space",
  icon: "🔭",
  title: t("Catch Very Old Light", "Săn ánh sáng cổ xưa"),
  hook: t("Every light in the sky is a letter from the past. How old is yours?", "Mỗi đốm sáng trên trời là một lá thư từ quá khứ. Thư của bạn bao nhiêu tuổi?"),
  guess: {
    question: t("You look at a star tonight. When did its light leave the star?", "Tối nay bạn ngắm một ngôi sao. Ánh sáng ấy rời ngôi sao từ khi nào?"),
    choices: [t("Right now", "Ngay lúc này"), t("Years ago", "Từ nhiều năm trước"), t("This morning", "Từ lúc sáng sớm hôm nay")],
    correct: 1,
    why: t("Light is the fastest thing there is, but stars are so far away that it still travels for years.", "Ánh sáng nhanh nhất vũ trụ, nhưng các ngôi sao ở quá xa nên nó vẫn phải đi nhiều năm."),
  },
  lab: {
    engine: "scale",
    // Powers of ten of the light travel time in years.
    config: {
      measure: "years",
      startPower: 2,
      objects: [
        { icon: "🌕", name: t("The Moon", "Mặt Trăng"), power: -7.4, note: t("Its light is 1.3 seconds old. Say “hello, Moon” and it is here.", "Ánh sáng của nó 1,3 giây tuổi. Bạn vừa nói “chào Mặt Trăng” là nó đã tới.") },
        { icon: "☀️", name: t("The Sun", "Mặt Trời"), power: -4.8, note: t("Its light is about 8 minutes old. You never see the Sun as it is right now.", "Ánh sáng của nó khoảng 8 phút tuổi. Ta không bao giờ thấy Mặt Trời đúng lúc này.") },
        { icon: "🔵", name: t("Neptune", "Sao Hải Vương"), power: -3.3, note: t("Its light is about 4 hours old, and Neptune is still one of our own planets!", "Ánh sáng của nó khoảng 4 giờ tuổi, mà đây vẫn là hành tinh trong hệ Mặt Trời của ta!") },
        { icon: "⭐", name: t("The nearest star after the Sun", "Ngôi sao gần nhất sau Mặt Trời"), power: 0.6, note: t("Its light left a little over 4 years ago. How old were you then?", "Ánh sáng của nó lên đường hơn 4 năm trước. Khi đó bạn mấy tuổi?") },
        { icon: "🌸", name: t("The Orion Nebula, where stars are born", "Tinh vân Lạp Hộ, nơi các ngôi sao ra đời"), power: 3.2, note: t("Its light is about 1,500 years old. You can spot it without a telescope in a dark place.", "Ánh sáng của nó khoảng 1.500 tuổi. Ở nơi thật tối, bạn thấy nó bằng mắt thường.") },
        { icon: "🌀", name: t("The Andromeda Galaxy", "Thiên hà Tiên Nữ"), power: 6.4, note: t("Its light is about 2.5 million years old. It is our nearest big neighbor galaxy.", "Ánh sáng của nó khoảng 2,5 triệu tuổi. Đây là thiên hà lớn gần ta nhất.") },
        { icon: "🦖", name: t("The Virgo Cluster of galaxies", "Cụm thiên hà Xử Nữ"), power: 7.7, note: t("Its light left more than 50 million years ago, some time after the age of dinosaurs ended.", "Ánh sáng của nó lên đường hơn 50 triệu năm trước, một thời gian sau khi thời khủng long kết thúc.") },
        { icon: "✨", name: t("One of the first galaxies", "Một trong những thiên hà đầu tiên"), power: 10.1, note: t("Its light is about 13.5 billion years old. It is older than Earth itself!", "Ánh sáng của nó khoảng 13,5 tỉ tuổi. Nó già hơn cả Trái Đất!") },
      ],
    },
    missions: [
      { text: t("Find light that left a star about 4 years ago", "Tìm ánh sáng rời một ngôi sao khoảng 4 năm trước"), goal: { kind: "find", index: 3 } },
      { text: t("Find light that left after the dinosaurs died out", "Tìm ánh sáng lên đường sau khi khủng long tuyệt chủng"), goal: { kind: "find", index: 6 } },
      { text: t("Find light that set off only minutes ago", "Tìm ánh sáng mới lên đường vài phút trước"), goal: { kind: "find", index: 1 } },
    ],
    kids: [
      { text: t("Visit the nearest star after the Sun", "Ghé ngôi sao gần nhất sau Mặt Trời"), goal: { kind: "find", index: 3 } },
      { text: t("Come home to light from our Sun", "Quay về với ánh sáng của Mặt Trời"), goal: { kind: "find", index: 1 } },
      { text: t("Find the oldest light of all", "Tìm ánh sáng già nhất trong tất cả"), goal: { kind: "find", index: 7 } },
    ],
    shots: [
      null,
      { power: 0.5 },
      { power: 7.75 },
      { power: 10 },
    ],
  },
  story: [
    { icon: "💌", title: t("Light is a letter", "Ánh sáng là một lá thư"), body: t("Light needs time to travel, like a letter in the post. When it lands in your eye, it shows how things were on the day it was sent.", "Ánh sáng cần thời gian để đi, giống như lá thư gửi bưu điện. Khi tới mắt bạn, nó kể chuyện của ngày nó được gửi đi.") },
    { icon: "⚡", title: t("Fast, but space is huge", "Rất nhanh, nhưng vũ trụ quá rộng"), body: t("Light covers 300,000 km every second. In one year it goes about 9.5 trillion km. We call that distance a light-year.", "Mỗi giây ánh sáng đi được 300.000 km. Trong một năm, nó đi khoảng 9,5 nghìn tỉ km. Quãng đường ấy gọi là một năm ánh sáng.") },
    { icon: "⏳", title: t("Farther means older", "Càng xa càng xưa"), body: t("Look at something farther away and you look deeper into the past. That's why a telescope works a bit like a time machine. It can only look, not visit!", "Nhìn vật càng xa là nhìn về quá khứ càng sâu. Vì thế kính thiên văn hơi giống cỗ máy thời gian. Nhưng nó chỉ nhìn được thôi, không đưa ta về đó được!") },
    { icon: "👶", title: t("Baby pictures of the universe", "Ảnh sơ sinh của vũ trụ"), body: t("The Webb telescope catches light from some of the first galaxies. It shows them as babies, more than 13 billion years ago.", "Kính Webb bắt được ánh sáng từ vài thiên hà đầu tiên. Nó cho ta thấy chúng lúc còn “sơ sinh”, hơn 13 tỉ năm trước.") },
  ],
  prove: [
    {
      question: t("A star is 100 light-years away. A new spot appears on it today. When could we see it?", "Một ngôi sao cách ta 100 năm ánh sáng. Hôm nay nó có một đốm mới. Bao giờ ta thấy được?"),
      choices: [t("Today, with a big telescope", "Ngay hôm nay, nếu có kính thật to"), t("Never", "Không bao giờ"), t("In 100 years", "Sau 100 năm nữa")],
      correct: 2,
      why: t("No telescope can hurry light. The news needs 100 years to get here.", "Không chiếc kính nào giục ánh sáng đi nhanh hơn được. Tin ấy cần 100 năm để tới đây."),
    },
    {
      question: t("You want to see the oldest light. Where do you point the telescope?", "Bạn muốn thấy ánh sáng cổ xưa nhất. Bạn hướng kính vào đâu?"),
      choices: [t("At the farthest galaxies", "Những thiên hà xa nhất"), t("At the brightest star", "Ngôi sao sáng nhất"), t("At the Moon", "Mặt Trăng")],
      correct: 0,
      why: t("The farther the light has come, the older it is.", "Ánh sáng đi quãng đường càng xa thì càng già."),
    },
  ],
  badge: t("Old Light Hunter", "Thợ săn ánh sáng cổ"),
  together: t("On a clear night, pick a star and make up its letter together. What was your family doing 10 years ago, when its light may have been on the way?", "Vào đêm trời quang, cùng chọn một ngôi sao và nghĩ ra lá thư của nó. Mười năm trước, khi ánh sáng ấy có thể đang trên đường, cả nhà mình đang làm gì?"),
  sources: [
    { title: "NASA: How Does Webb See Back in Time?", url: "https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/" },
    { title: "NASA Space Place: What Is a Light-Year?", url: "https://spaceplace.nasa.gov/light-year/en/" },
    { title: "NASA: Messier 42, the Orion Nebula", url: "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/" },
    { title: "NASA: Webb and the Early Universe", url: "https://science.nasa.gov/mission/webb/early-universe/" },
    { title: "Wikipedia: JADES-GS-z14-0", url: "https://en.wikipedia.org/wiki/JADES-GS-z14-0" },
  ],
});
