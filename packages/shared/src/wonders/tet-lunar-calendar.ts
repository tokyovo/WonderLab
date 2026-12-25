import { defineWonder, t } from "../wonder.ts";

export const tetLunarCalendar = defineWonder({
  slug: "tet-lunar-calendar",
  color: "ember",
  icon: "🧧",
  title: t("Bring In Tết", "Gọi Tết về"),
  hook: t("Move the Moon and read the lunar calendar in the sky.", "Dời Mặt Trăng và đọc cuốn lịch âm trên bầu trời."),
  guess: {
    question: t("It is the first night of Tết and the sky is clear. What does the Moon look like?", "Đêm mùng Một Tết, trời quang mây. Mặt Trăng trông thế nào?"),
    choices: [t("Big and round", "Tròn vành vạnh"), t("Exactly half", "Đúng một nửa"), t("You can't see it", "Không nhìn thấy")],
    correct: 2,
    why: t("Every lunar month begins at the new Moon, when the sunny side faces away from us. Tết begins the first month.", "Tháng âm nào cũng bắt đầu lúc trăng mới, khi nửa sáng của Mặt Trăng quay về phía khác. Tết là ngày đầu của tháng Giêng."),
  },
  lab: {
    engine: "orbit",
    config: {
      view: "phase",
      startDeg: 50,
      arcs: [
        { from: 347, to: 13, name: t("Tết! The new Moon is hidden", "Tết đến! Trăng mới, trời không trăng") },
        { from: 14, to: 77, name: t("After Tết: a thin Moon grows", "Sau Tết: trăng lưỡi liềm lớn dần") },
        { from: 78, to: 102, name: t("About day 8: a half Moon", "Khoảng mùng 8: trăng bán nguyệt") },
        { from: 103, to: 166, name: t("Nearly full", "Trăng sắp tròn") },
        { from: 167, to: 193, name: t("About day 15: a full Moon", "Khoảng ngày rằm: trăng tròn") },
        { from: 194, to: 257, name: t("The Moon is shrinking", "Trăng khuyết dần") },
        { from: 258, to: 282, name: t("About day 23: a half Moon again", "Khoảng ngày 23: lại trăng bán nguyệt") },
        { from: 283, to: 346, name: t("The month's last thin Moon", "Trăng lưỡi liềm cuối tháng") },
      ],
    },
    missions: [
      { text: t("Go to the full Moon in the middle of the month", "Đến đêm rằm trăng tròn giữa tháng"), goal: { kind: "arc", arcs: [4] } },
      { text: t("Make the Moon vanish and bring in Tết", "Làm trăng biến mất để gọi Tết về"), goal: { kind: "arc", arcs: [0] } },
      { text: t("Find the Kitchen Gods' day, a week before Tết", "Tìm ngày tiễn ông Công ông Táo, một tuần trước Tết"), goal: { kind: "arc", arcs: [6] } },
    ],
    kids: [
      { text: t("Make a big, round full Moon", "Tạo vầng trăng thật tròn"), goal: { kind: "arc", arcs: [4] } },
      { text: t("Cut the Moon in half", "Làm trăng chỉ còn một nửa"), goal: { kind: "arc", arcs: [2, 6] } },
      { text: t("Hide the Moon and bring in Tết", "Giấu Mặt Trăng đi để đón Tết"), goal: { kind: "arc", arcs: [0] } },
    ],
    shots: [
      null,
      { deg: 270 },
      null,
      null,
    ],
  },
  story: [
    { icon: "🌑", title: t("Day one has no Moon", "Mùng Một không có trăng"), body: t("A lunar month starts on the day of the new Moon. So New Year's Eve is one of the darkest nights for stargazing.", "Tháng âm bắt đầu vào ngày trăng mới. Vì vậy đêm Giao thừa trời tối đen, các cụ hay nói “tối như đêm ba mươi”.") },
    { icon: "🐟", title: t("Read the date in the sky", "Đọc ngày trên bầu trời"), body: t("Families see off the Kitchen Gods on day 23 of the last lunar month. The Moon is then about half lit and shrinking. When it is gone, Tết is here!", "Ngày 23 tháng Chạp, nhà nhà tiễn ông Công ông Táo về trời. Khi ấy trăng còn khoảng một nửa và đang nhỏ dần. Trăng biến mất là Tết đến!") },
    { icon: "🌓", title: t("The 11-day problem", "Rắc rối 11 ngày"), body: t("Moon shapes repeat about every 29 and a half days. Twelve lunar months make about 354 days, 11 days shorter than a year of seasons.", "Hình trăng lặp lại sau khoảng 29 ngày rưỡi. Mười hai tháng âm dài khoảng 354 ngày, ngắn hơn một năm bốn mùa 11 ngày.") },
    { icon: "🌸", title: t("An extra month saves spring", "Tháng nhuận giữ mùa xuân"), body: t("Without a fix, Tết would drift into winter, then autumn. So some years get a whole extra month, called a leap month. Tết stays between late January and about February 20.", "Nếu cứ để vậy, Tết sẽ trôi dần về mùa đông rồi mùa thu. Vì thế có năm được thêm hẳn một tháng, gọi là tháng nhuận. Nhờ vậy Tết luôn rơi vào khoảng cuối tháng 1 đến 20 tháng 2 dương lịch.") },
  ],
  prove: [
    {
      question: t("You see a full Moon in the first lunar month. How long ago was Tết?", "Bạn thấy trăng tròn tháng Giêng. Tết đã qua bao lâu?"),
      choices: [t("About two weeks", "Khoảng hai tuần"), t("One day", "Một ngày"), t("About two months", "Khoảng hai tháng")],
      correct: 0,
      why: t("The Moon needs about two weeks to go from new to full.", "Từ trăng mới đến trăng tròn mất khoảng hai tuần."),
    },
    {
      question: t("Twelve lunar months are 11 days too short. How does the calendar catch up?", "Mười hai tháng âm bị thiếu 11 ngày. Lịch bù lại bằng cách nào?"),
      choices: [t("It makes every day a few minutes longer", "Kéo dài mỗi ngày ra thêm vài phút"), t("It adds a whole month in some years", "Thêm hẳn một tháng vào một số năm"), t("It moves Tết to summer", "Dời Tết sang mùa hè")],
      correct: 1,
      why: t("The leap month brings the lunar calendar back in step with the seasons.", "Tháng nhuận giúp lịch âm khớp lại với các mùa."),
    },
  ],
  badge: t("Tết Timekeeper", "Người canh giờ Tết"),
  together: t("Find today's lunar date on a wall calendar. Guess the Moon's shape from it, then go outside together and check.", "Tìm ngày âm hôm nay trên tờ lịch treo tường. Đoán xem trăng có hình gì rồi cùng ra ngoài kiểm tra."),
  sources: [
    { title: "NASA: Moon Phases", url: "https://science.nasa.gov/moon/moon-phases/" },
    { title: "Hồ Ngọc Đức: Rules of the Vietnamese calendar", url: "https://www.xemamlich.uhm.vn/calrules_en.html" },
    { title: "Wikipedia: Lunisolar calendar", url: "https://en.wikipedia.org/wiki/Lunisolar_calendar" },
    { title: "Wikipedia: Tết", url: "https://en.wikipedia.org/wiki/T%E1%BA%BFt" },
    { title: "Wikipedia: Ông Táo", url: "https://en.wikipedia.org/wiki/%C3%94ng_T%C3%A1o" },
  ],
});
