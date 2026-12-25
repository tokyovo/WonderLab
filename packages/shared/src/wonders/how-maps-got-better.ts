import { defineWonder, t } from "../wonder.ts";

export const howMapsGotBetter = defineWonder({
  slug: "how-maps-got-better",
  color: "sky",
  icon: "🗺️",
  title: t("Better and Better Maps", "Bản đồ ngày một tốt hơn"),
  hook: t("One of the best map tools ever made was a clock. How can that be?", "Một trong những dụng cụ làm bản đồ hay nhất lại là chiếc đồng hồ. Sao thế nhỉ?"),
  guess: {
    question: t("Long ago, sailors on the open sea could not tell exactly how far east or west they were. What fixed that?", "Ngày xưa, thủy thủ giữa biển không biết chính xác mình đã đi xa về phía đông hay tây bao nhiêu. Thứ gì giúp họ?"),
    choices: [t("A very good clock", "Một chiếc đồng hồ thật chuẩn"), t("A taller mast", "Một cột buồm cao hơn"), t("A faster ship", "Một con tàu chạy nhanh hơn trước")],
    correct: 0,
    why: t("Earth turns. If you know the time back home and the time where you are, the gap tells you how far around you have gone.", "Trái Đất quay. Biết giờ ở nhà và giờ nơi mình đứng, ta tính được mình đã đi vòng quanh bao xa."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Oldest", "Xưa nhất"),
      last: t("Newest", "Mới nhất"),
      items: [
        { icon: "🧱", name: t("World drawn on clay", "Thế giới vẽ trên đất sét"), note: t("About 2,600 years ago in Babylon. The world is a circle with sea all around.", "Khoảng 2.600 năm trước ở Babylon. Thế giới là một hình tròn, chung quanh là biển.") },
        { icon: "#️⃣", name: t("A grid of lines", "Mạng lưới các đường kẻ"), note: t("Ptolemy, about the year 140. Every place gets two numbers, like an address.", "Ptolemy, khoảng năm 140. Mỗi nơi có hai con số, giống như địa chỉ.") },
        { icon: "🧭", name: t("Compass charts for sailors", "Bản đồ đi biển nhờ la bàn"), note: t("About 1300. A compass showed directions, so coasts came out much truer.", "Khoảng năm 1300. La bàn chỉ hướng nên bờ biển vẽ đúng hơn hẳn.") },
        { icon: "📐", name: t("Mercator's flat map", "Bản đồ phẳng của Mercator"), note: t("1569. A straight line on it is one steady compass direction. But the far north looks huge.", "Năm 1569. Đường thẳng trên bản đồ là một hướng la bàn không đổi. Nhưng vùng gần cực bị phóng to.") },
        { icon: "⏱️", name: t("Harrison's sea clock", "Đồng hồ đi biển của Harrison"), note: t("His best one was tested at sea in 1761. It kept good time on a rocking ship, so sailors could find east and west.", "Chiếc tốt nhất được thử trên biển năm 1761. Tàu lắc lư mà nó vẫn chạy đúng, giúp biết vị trí đông tây.") },
        { icon: "🛰️", name: t("Clocks in space: GPS", "Đồng hồ trên vũ trụ: GPS"), note: t("From 1978. Satellites send the time by radio, and your phone works out where it is.", "Từ năm 1978. Vệ tinh gửi giờ qua sóng vô tuyến, điện thoại tính ra mình đang ở đâu.") },
      ],
    },
    missions: [
      { text: t("Put 3 map ideas in the right place", "Đặt đúng chỗ 3 ý tưởng"), goal: { kind: "right", count: 3 } },
      { text: t("Put all 6 ideas in order", "Xếp đúng cả 6 ý tưởng"), goal: { kind: "all" } },
      { text: t("Get all 6 right with only 2 checks", "Xếp đúng cả 6, chỉ kiểm tra tối đa 2 lần"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Put 2 maps where they belong", "Đặt 2 tấm thẻ vào đúng chỗ"), goal: { kind: "right", count: 2 } },
      { text: t("Now place 4 cards correctly", "Giờ đặt đúng 4 tấm thẻ nhé"), goal: { kind: "right", count: 4 } },
      { text: t("Go from the oldest map to the newest", "Đi từ bản đồ xưa nhất đến mới nhất"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, 2, 3, 4, null], checks: 1 },
      { slots: [0, 1, 2, 3, null, null], checks: 1 },
      { slots: [0, 1, 2, 3, 4, 5], checks: 1 },
    ],
  },
  story: [
    { icon: "📍", title: t("Two numbers for every place", "Hai con số cho mỗi nơi"), body: t("One number says how far north or south you are. That is latitude. The other says how far east or west. That is longitude. With both, anyone can find the same spot.", "Một số cho biết bạn ở xa về phía bắc hay nam bao nhiêu. Đó là vĩ độ. Số kia cho biết về phía đông hay tây. Đó là kinh độ. Có cả hai, ai cũng tìm ra đúng chỗ.") },
    { icon: "⏰", title: t("Time tells you where", "Giờ giấc cho biết vị trí"), body: t("Earth turns 15 degrees every hour. Say it is noon where you are, but your clock from home says 2 o'clock. You are 30 degrees west of home!", "Mỗi giờ Trái Đất quay 15 độ. Giả sử chỗ bạn là 12 giờ trưa, còn đồng hồ giữ giờ ở nhà chỉ 2 giờ chiều. Vậy là bạn đang ở phía tây nhà mình 30 độ!") },
    { icon: "🍊", title: t("No flat map is perfect", "Không bản đồ phẳng nào hoàn hảo"), body: t("Try to press orange peel flat. It tears or stretches. Flat maps have the same trouble. On Mercator's map Greenland looks as big as Africa. Africa is really 14 times bigger.", "Thử ép vỏ cam cho phẳng xem. Nó sẽ rách hoặc bị kéo giãn. Bản đồ phẳng cũng vậy. Trên bản đồ Mercator, Greenland to như châu Phi. Thật ra châu Phi lớn gấp 14 lần.") },
    { icon: "📱", title: t("Still about clocks", "Vẫn nhờ đồng hồ"), body: t("Each GPS satellite carries a super exact clock. Your phone checks how long the signals took to arrive. A few satellites together pin down your spot.", "Mỗi vệ tinh GPS mang một đồng hồ cực kỳ chính xác. Điện thoại xem tín hiệu bay tới mất bao lâu. Vài vệ tinh cùng lúc là đủ để tìm ra chỗ bạn đứng.") },
  ],
  prove: [
    {
      question: t("You want to compare how big countries really are. What should you use?", "Bạn muốn so xem nước nào thật sự lớn hơn. Nên dùng gì?"),
      choices: [t("Mercator's flat map", "Bản đồ phẳng Mercator"), t("A globe", "Quả địa cầu"), t("A sailor's compass", "La bàn đi biển")],
      correct: 1,
      why: t("A globe is round like Earth, so nothing has to be stretched.", "Quả địa cầu tròn như Trái Đất nên không phải kéo giãn chỗ nào."),
    },
    {
      question: t("It is noon on your ship. Your clock from home says 3 in the afternoon. Where are you?", "Trên tàu đang là 12 giờ trưa. Đồng hồ giữ giờ ở nhà chỉ 3 giờ chiều. Bạn ở đâu?"),
      choices: [t("East of home", "Phía đông của nhà"), t("Right at home", "Ngay tại nhà"), t("West of home", "Phía tây của nhà")],
      correct: 2,
      why: t("The Sun reaches the east first. Your noon came later than home's, so you are to the west.", "Phía đông đón nắng trước. Buổi trưa của bạn đến muộn hơn ở nhà, nên bạn ở phía tây."),
    },
  ],
  badge: t("Map Maker", "Nhà vẽ bản đồ"),
  together: t("Draw a map of your home from memory. Then measure the rooms in footsteps and draw it again. What changed?", "Vẽ bản đồ ngôi nhà theo trí nhớ. Rồi đo các phòng bằng bước chân và vẽ lại. Có gì khác không?"),
  sources: [
    { title: "University of St Andrews: The history of cartography", url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Cartography/" },
    { title: "Royal Museums Greenwich: Longitude found, the story of Harrison's timekeepers", url: "https://www.rmg.co.uk/stories/topics/harrisons-clocks-longitude-problem" },
    { title: "USGS: How are different map projections used?", url: "https://www.usgs.gov/faqs/how-are-different-map-projections-used" },
    { title: "NOAA: The Global Positioning System", url: "https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html" },
    { title: "Wikipedia: Mercator projection", url: "https://en.wikipedia.org/wiki/Mercator_projection" },
    { title: "Wikipedia: Babylonian Map of the World", url: "https://en.wikipedia.org/wiki/Babylonian_Map_of_the_World" },
  ],
});
