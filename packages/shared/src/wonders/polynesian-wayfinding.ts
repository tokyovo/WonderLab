import { defineWonder, t } from "../wonder.ts";

export const polynesianWayfinding = defineWonder({
  slug: "polynesian-wayfinding",
  color: "night",
  icon: "🛶",
  title: t("Find the Hidden Island", "Tìm hòn đảo giấu mình"),
  hook: t("No map, no compass. Can you read the sky, the waves and the birds?", "Không bản đồ, không la bàn. Bạn có đọc được trời, sóng và chim không?"),
  guess: {
    question: t("It is evening, far out at sea. A white tern has finished fishing and flies over your canoe. Where is land?", "Chiều tối, giữa biển khơi. Một chú chim nhàn trắng ăn cá xong bay ngang qua thuyền bạn. Đất liền ở đâu?"),
    choices: [t("Where the bird came from", "Phía chú chim vừa bay tới"), t("Where the bird is going", "Phía chú chim đang bay đi"), t("The bird can't tell you", "Nhìn chim không biết được")],
    correct: 1,
    why: t("White terns fly home to land to sleep. In the evening, follow the bird. In the morning, go the opposite way!", "Chim nhàn trắng bay về đất liền để ngủ. Buổi chiều, hãy đi theo chim. Buổi sáng thì đi ngược lại!"),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Keeps us going the right way", "Giúp giữ đúng hướng"), t("Tells us land is near", "Báo hiệu gần có đảo")],
      items: [
        { icon: "🌟", name: t("A star coming up", "Ngôi sao đang mọc"), note: t("It comes up at the same place on the horizon every night.", "Đêm nào nó cũng mọc ở đúng một chỗ nơi chân trời."), bin: 0 },
        { icon: "🐦", name: t("Terns at sunset", "Đàn chim nhàn lúc hoàng hôn"), note: t("They fish at sea all day, then fly off to sleep.", "Chúng bắt cá ngoài biển cả ngày, rồi bay về chỗ ngủ."), bin: 1 },
        { icon: "🌊", name: t("One long, steady swell", "Một dòng sóng dài, đều"), note: t("A far storm made it. It rolls the same way for days.", "Cơn bão ở xa tạo ra nó. Suốt nhiều ngày nó chỉ đi một hướng."), bin: 0 },
        { icon: "☁️", name: t("Clouds piled in one spot", "Mây chất đống một chỗ"), note: t("Other clouds drift past, but these stay.", "Mây khác trôi qua, còn đám này cứ ở yên."), bin: 1 },
        { icon: "🌅", name: t("The rising Sun", "Mặt Trời mọc"), note: t("You know which side of the sky this is.", "Bạn biết đây là phía nào của bầu trời."), bin: 0 },
        { icon: "🌀", name: t("Swells that bend and cross", "Sóng bị bẻ cong, đan chéo"), note: t("Something ahead is in the way of the waves.", "Phía trước có thứ gì đó chắn đường sóng."), bin: 1 },
      ],
    },
    missions: [
      { text: t("Put 4 clues in the right place", "Xếp đúng 4 dấu hiệu"), goal: { kind: "right", count: 4 } },
      { text: t("Put all 6 clues in the right place", "Xếp đúng cả 6 dấu hiệu"), goal: { kind: "all" } },
      { text: t("Get all 6 right on your very first check", "Xếp đúng cả 6 ngay lần kiểm tra đầu tiên"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Put 3 clues in the right basket", "Bỏ 3 dấu hiệu vào đúng giỏ"), goal: { kind: "right", count: 3 } },
      { text: t("Read 5 clues the right way", "Đọc đúng 5 dấu hiệu trên biển"), goal: { kind: "right", count: 5 } },
      { text: t("Sort every clue and find the island", "Xếp đúng hết để tìm ra hòn đảo"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [null, null, 0, null, null, null], checks: 1 },
      { slots: [null, 1, null, 1, null, 1], checks: 1 },
      null,
    ],
  },
  story: [
    { icon: "✨", title: t("A compass made of stars", "La bàn bằng sao"), body: t("Each star comes up at its own place on the horizon. Navigators learned those places by heart. When one star climbed too high, they steered by the next one coming up there.", "Mỗi ngôi sao mọc ở một chỗ riêng nơi chân trời. Người dẫn đường học thuộc những chỗ ấy. Khi một ngôi sao lên quá cao, họ nhìn theo ngôi sao kế tiếp mọc ở đó.") },
    { icon: "🌊", title: t("Feeling the sea", "Cảm nhận mặt biển"), body: t("Under clouds, navigators felt long swells rocking the canoe. If the rocking stayed the same, the canoe was still on course.", "Khi mây che kín trời, người dẫn đường cảm nhận những con sóng dài đung đưa thuyền. Nhịp đung đưa không đổi nghĩa là thuyền vẫn đi đúng hướng.") },
    { icon: "🏝️", title: t("Islands look bigger than they are", "Đảo “to” hơn ta tưởng"), body: t("A low island can be seen from only about 15 km away. But terns fly much farther out, clouds pile up above it, and it bends the waves. All these clues make a tiny island easier to find.", "Đảo thấp chỉ nhìn thấy được từ khoảng 15 km. Nhưng chim nhàn bay ra xa hơn nhiều, mây tụ phía trên, và đảo làm sóng đổi hướng. Nhờ những dấu hiệu ấy, đảo nhỏ dễ tìm hơn.") },
    { icon: "🛶", title: t("It still works", "Cách xưa vẫn dùng được"), body: t("In 1976 the canoe Hōkūleʻa sailed from Hawaiʻi to Tahiti without instruments. Mau Piailug, a master navigator from Micronesia, led the way.", "Năm 1976, thuyền Hōkūleʻa đi từ Hawaiʻi đến Tahiti mà không dùng dụng cụ nào. Người dẫn đường là bậc thầy Mau Piailug, đến từ vùng đảo Micronesia.") },
  ],
  prove: [
    {
      question: t("It is early morning. Terns fly out from land to fish. Which way is the island?", "Sáng sớm, đàn chim nhàn từ đảo bay ra biển bắt cá. Hòn đảo ở phía nào?"),
      choices: [t("Where the birds are going", "Phía đàn chim đang bay đi"), t("Straight up", "Ngay trên đầu"), t("Where the birds came from", "Phía đàn chim vừa bay tới")],
      correct: 2,
      why: t("In the morning they are leaving home, so home is behind them.", "Buổi sáng chúng rời tổ, nên tổ ở phía sau chúng."),
    },
    {
      question: t("Clouds hide all the stars. What can still keep you on course?", "Mây che hết sao. Điều gì vẫn giúp bạn đi đúng hướng?"),
      choices: [t("The steady swells under the canoe", "Những con sóng dài và đều"), t("The color of your sail", "Màu của cánh buồm"), t("The number of fish you have caught", "Số cá mà bạn đã câu được hôm đó")],
      correct: 0,
      why: t("Long swells keep the same direction for days, even when you can't see the sky.", "Sóng dài giữ nguyên hướng nhiều ngày, kể cả khi bạn không thấy bầu trời."),
    },
  ],
  badge: t("Ocean Navigator", "Người dẫn đường trên biển"),
  together: t("At sunset, note where the Sun goes down behind your street. Look again tomorrow. Is it nearly the same place? Never stare at the Sun.", "Lúc hoàng hôn, nhớ xem Mặt Trời lặn ở chỗ nào gần nhà. Mai xem lại. Có gần như cùng một chỗ không? Đừng nhìn thẳng vào Mặt Trời nhé."),
  sources: [
    { title: "Polynesian Voyaging Society: Locating Land", url: "https://archive.hokulea.com/ike/hookele/locating_land.html" },
    { title: "Polynesian Voyaging Society: Star Compasses", url: "https://archive.hokulea.com/ike/hookele/star_compasses.html" },
    { title: "Wikipedia: Polynesian navigation", url: "https://en.wikipedia.org/wiki/Polynesian_navigation" },
  ],
});
