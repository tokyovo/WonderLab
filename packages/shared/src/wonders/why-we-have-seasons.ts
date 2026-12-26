import { defineWonder, t } from "../wonder.ts";

export const whyWeHaveSeasons = defineWonder({
  slug: "why-we-have-seasons",
  color: "forest",
  icon: "🍂",
  title: t("The Leaning Planet", "Hành tinh nghiêng"),
  hook: t("Drag Earth around the Sun and hunt for summer!", "Kéo Trái Đất quanh Mặt Trời và đi tìm mùa hè!"),
  guess: {
    question: t("Hà Nội is cold in January. Where is Earth then?", "Tháng 1, Hà Nội trời rét. Lúc đó Trái Đất ở đâu?"),
    choices: [t("Far from the Sun, at its farthest", "Ở xa Mặt Trời nhất"), t("Closest to the Sun", "Ở gần Mặt Trời nhất"), t("Always the same distance away", "Lúc nào cũng cách đều như nhau")],
    correct: 1,
    why: t("Surprise! Earth is closest to the Sun in early January. So distance does not make the seasons.", "Bất ngờ chưa! Đầu tháng 1 Trái Đất ở gần Mặt Trời nhất. Vậy khoảng cách không tạo ra các mùa."),
  },
  lab: {
    engine: "orbit",
    config: {
      view: "season",
      startDeg: 60,
      arcs: [
        { from: 8, to: 17, name: t("Early July: farthest from the Sun, yet summer in the north!", "Đầu tháng 7: xa Mặt Trời nhất mà nửa bắc lại là mùa hè!") },
        { from: 188, to: 197, name: t("Early January: closest to the Sun, yet winter in the north!", "Đầu tháng 1: gần Mặt Trời nhất mà nửa bắc lại là mùa đông!") },
        { from: 315, to: 45, name: t("The north leans toward the Sun: summer in the north", "Nửa bắc ngả về phía Mặt Trời: ở đó là mùa hè") },
        { from: 46, to: 134, name: t("No side leans in: autumn in the north, spring in the south", "Không nửa nào ngả về Mặt Trời: bắc mùa thu, nam mùa xuân") },
        { from: 135, to: 225, name: t("The south leans toward the Sun: winter in the north", "Nửa nam ngả về phía Mặt Trời: nửa bắc là mùa đông") },
        { from: 226, to: 314, name: t("No side leans in: spring in the north, autumn in the south", "Không nửa nào ngả về Mặt Trời: bắc mùa xuân, nam mùa thu") },
      ],
    },
    missions: [
      { text: t("Make it summer in the northern half", "Tạo mùa hè cho nửa bắc Trái Đất"), goal: { kind: "arc", arcs: [0, 2] } },
      { text: t("Bring summer to Australia, in the south", "Mang mùa hè đến nước Úc ở nửa nam"), goal: { kind: "arc", arcs: [1, 4] } },
      { text: t("Find the days when Earth is closest to the Sun", "Tìm những ngày Trái Đất ở gần Mặt Trời nhất"), goal: { kind: "arc", arcs: [1] } },
    ],
    kids: [
      { text: t("Bring summer to the north", "Mang mùa hè đến nửa bắc"), goal: { kind: "arc", arcs: [0, 2] } },
      { text: t("Now bring summer to the south", "Giờ mang mùa hè xuống nửa nam"), goal: { kind: "arc", arcs: [1, 4] } },
      { text: t("Find where Earth is closest to the Sun", "Tìm chỗ Trái Đất ở gần Mặt Trời nhất"), goal: { kind: "arc", arcs: [1] } },
    ],
    shots: [
      null,
      null,
      { deg: 0 },
      null,
    ],
  },
  story: [
    { icon: "🌍", title: t("Earth leans over", "Trái Đất nằm nghiêng"), body: t("Earth spins like a top, but it leans about 23 and a half degrees. All year long it leans the same way, as it goes around the Sun.", "Trái Đất quay như con quay, nhưng nghiêng khoảng 23 độ rưỡi. Suốt năm, khi đi quanh Mặt Trời, nó luôn nghiêng về cùng một hướng.") },
    { icon: "🔦", title: t("High Sun, strong Sun", "Nắng đứng, nắng gắt"), body: t("Shine a flashlight straight down and you get a small bright spot. Shine it at a slant and the light spreads out, thin and weak. Sunlight does the same on the ground.", "Rọi đèn pin thẳng xuống sàn, bạn được một đốm nhỏ và sáng. Rọi xiên, ánh sáng loang rộng ra và yếu đi. Nắng chiếu xuống mặt đất cũng vậy.") },
    { icon: "⏰", title: t("Longer days", "Ngày dài hơn"), body: t("The half that leans toward the Sun also gets longer days. More hours of strong sunlight make summer hot.", "Nửa nào ngả về phía Mặt Trời thì ngày cũng dài hơn. Nắng gắt hơn, lại nắng nhiều giờ hơn, nên mùa hè nóng.") },
    { icon: "🌧️", title: t("Two seasons in the south of Vietnam", "Miền Nam có hai mùa"), body: t("Close to the equator the Sun is high all year, so it stays warm. Many places there have a rainy season and a dry season. Winds and rain make those, not cold.", "Gần xích đạo, Mặt Trời lên cao quanh năm nên trời luôn ấm. Nhiều nơi ở đó, như miền Nam Việt Nam, chỉ có mùa mưa và mùa khô. Gió và mưa làm nên hai mùa ấy.") },
  ],
  prove: [
    {
      question: t("It is December. Children in Australia are at the beach. Why?", "Tháng 12, trẻ em Úc rủ nhau ra biển. Vì sao?"),
      choices: [t("Their half leans toward the Sun", "Nửa nam đang ngả về Mặt Trời"), t("Australia is closer to the Moon", "Nước Úc ở gần Mặt Trăng hơn"), t("The Sun burns hotter in December", "Tháng 12 Mặt Trời cháy nóng hơn")],
      correct: 0,
      why: t("In December the south leans toward the Sun, so it is summer there.", "Tháng 12, nửa nam ngả về phía Mặt Trời nên ở đó là mùa hè."),
    },
    {
      question: t("What if Earth stood up straight, with no lean at all?", "Nếu Trái Đất đứng thẳng, không nghiêng chút nào thì sao?"),
      choices: [t("It would be summer everywhere, all year", "Khắp nơi là mùa hè quanh năm"), t("Day and night would stop", "Không còn ngày và đêm"), t("We would lose summer and winter", "Ta sẽ không còn mùa hè và mùa đông")],
      correct: 2,
      why: t("No half would ever get extra sunlight, so the year would hardly change.", "Không nửa nào được nhiều nắng hơn, nên thời tiết gần như không đổi theo tháng."),
    },
  ],
  badge: t("Season Maker", "Người tạo ra bốn mùa"),
  together: t("In a dark room, shine a flashlight straight at a sheet of paper. Now tilt the paper. Watch the light spread and grow dim.", "Trong phòng tối, rọi đèn pin thẳng vào một tờ giấy. Rồi nghiêng tờ giấy đi. Cùng xem đốm sáng loang ra và mờ dần."),
  sources: [
    { title: "NASA Space Place: What Causes the Seasons?", url: "https://spaceplace.nasa.gov/seasons/en/" },
    { title: "US National Weather Service: The Seasons", url: "https://www.weather.gov/lmk/seasons" },
    { title: "NASA: Earth Facts", url: "https://science.nasa.gov/earth/facts/" },
    { title: "Wikipedia: Season", url: "https://en.wikipedia.org/wiki/Season" },
    { title: "Wikipedia: Milankovitch cycles", url: "https://en.wikipedia.org/wiki/Milankovitch_cycles" },
  ],
});
