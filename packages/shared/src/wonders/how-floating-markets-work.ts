import { defineWonder, t } from "../wonder.ts";

export const howFloatingMarketsWork = defineWonder({
  slug: "how-floating-markets-work",
  color: "ocean",
  icon: "🍍",
  title: t("Load the Market Boat", "Chất hàng lên ghe"),
  hook: t("How many loads of pineapples can one boat carry to market?", "Một chiếc ghe chở được bao nhiêu sọt dứa (thơm) ra chợ?"),
  guess: {
    question: t("A solid log and a hollow boat are the same size on the outside. Which carries more pineapples?", "Khúc gỗ đặc và chiếc ghe rỗng to bằng nhau. Cái nào chở được nhiều dứa hơn?"),
    choices: [t("The solid log, because it is stronger", "Khúc gỗ đặc, vì nó chắc hơn"), t("They carry the same", "Hai cái chở bằng nhau"), t("The hollow boat", "Chiếc ghe rỗng")],
    correct: 2,
    why: t("The hollow boat is mostly air, so it starts out light. That leaves more room for the weight of the fruit.", "Trong ghe rỗng phần lớn là không khí nên nó rất nhẹ. Nhờ vậy nó còn gánh thêm được nhiều dứa."),
  },
  lab: {
    engine: "float",
    config: {
      liquid: { name: t("River water", "Nước sông"), kgPerM3: 1000 },
      materials: [
        { name: t("Solid log", "Khúc gỗ đặc"), kgPerM3: 750, color: "#A9744F" },
        { name: t("Hollow boat", "Ghe rỗng lòng"), kgPerM3: 150, color: "#E9B872" },
        { name: t("Boat full of water", "Ghe ngập nước"), kgPerM3: 950, color: "#6BA3BE" },
      ],
      cargo: { name: t("100 kg load of pineapples", "sọt dứa 100 kg"), icon: "🍍", kg: 100 },
      start: { material: 0, cubicMetres: 2, cargo: 1 },
    },
    missions: [
      { text: t("Load the solid log until it goes under", "Chất dứa lên khúc gỗ đặc đến khi nó chìm"), goal: { kind: "sink", material: 0 } },
      { text: t("Carry 10 loads to market without sinking", "Chở 10 sọt dứa ra chợ mà không chìm"), goal: { kind: "carry", count: 10 } },
      { text: t("Now carry 14 loads with only 2 m³ or less", "Giờ hãy chở 14 sọt mà chỉ dùng cỡ 2 m³ trở xuống"), goal: { kind: "carry", count: 14, maxCubicMetres: 2 } },
    ],
    kids: [
      { text: t("Load the solid log until it sinks", "Chất dứa lên khúc gỗ đặc cho đến khi chìm"), goal: { kind: "sink", material: 0 } },
      { text: t("Carry 5 loads and stay afloat", "Chở 5 sọt dứa mà vẫn nổi"), goal: { kind: "carry", count: 5 } },
      { text: t("Carry 10 loads in the hollow boat", "Chở 10 sọt dứa bằng ghe rỗng lòng"), goal: { kind: "carry", count: 10, material: 1 } },
    ],
    shots: [
      { material: 1, cubicMetres: 3, cargo: 9 },
      null,
      null,
      null,
    ],
  },
  story: [
    { icon: "🛶", title: t("Why hollow wins", "Vì sao rỗng lại thắng"), body: t("A boat sinks into the river until it has pushed aside water that weighs as much as the boat and its load. A hollow boat is light, so it can take on much more.", "Ghe chìm xuống đến khi phần nước nó đẩy ra nặng bằng cả ghe lẫn hàng. Ghe rỗng thì nhẹ nên chở thêm được rất nhiều. Trò chơi dùng các con số làm tròn.") },
    { icon: "🎋", title: t("A shop sign on a pole", "Biển hiệu trên cây sào"), body: t("Voices get lost on a wide, noisy river. So sellers hang a pumpkin or a cabbage on a tall pole called a cây bẹo. You can see from far away what each boat sells.", "Sông rộng, máy nổ ồn, gọi nhau khó nghe. Vì thế người bán treo quả bí, bắp cải lên cây sào cao gọi là cây bẹo. Từ xa nhìn là biết ghe nào bán gì.") },
    { icon: "🌅", title: t("Awake before the sun", "Dậy trước Mặt Trời"), body: t("Cái Răng market in Cần Thơ starts at 2 or 3 in the morning. Big boats sell in bulk to small ones, which take the fruit to markets on land. Many families live on their boats.", "Chợ nổi Cái Răng ở Cần Thơ họp từ 2, 3 giờ sáng. Ghe lớn bán sỉ cho ghe nhỏ, rồi ghe nhỏ chở trái cây về các chợ trên bờ. Nhiều gia đình sống luôn trên ghe.") },
    { icon: "🚚", title: t("Fewer boats each year", "Ghe thưa dần"), body: t("Markets grew where rivers and canals meet, because boats were the easiest way to travel. Today trucks and bridges carry most fruit, and the markets are getting smaller.", "Chợ nổi mọc lên ở nơi sông rạch gặp nhau, vì ngày xưa đi ghe là tiện nhất. Nay xe tải và cầu đường chở phần lớn trái cây, nên chợ nhỏ dần.") },
  ],
  prove: [
    {
      question: t("Two boats look the same. One sits much deeper in the river. What does that tell you?", "Hai chiếc ghe giống hệt nhau, một chiếc chìm sâu hơn hẳn. Bạn đoán được điều gì?"),
      choices: [t("It carries more weight", "Nó đang chở nặng hơn"), t("Its paint is older", "Nước sơn của nó cũ hơn"), t("It is going faster", "Nó đang chạy nhanh hơn")],
      correct: 0,
      why: t("More weight must push more water aside, so the boat sits lower.", "Càng nặng thì càng phải đẩy ra nhiều nước, nên ghe chìm sâu hơn."),
    },
    {
      question: t("Rain is filling your boat. Why should you scoop the water out?", "Mưa làm nước đọng đầy ghe. Vì sao phải tát nước ra?"),
      choices: [t("Rain makes wood shrink", "Nước mưa làm gỗ co lại"), t("Water is much heavier than air", "Nước nặng hơn không khí nhiều"), t("Fish may move in and never leave", "Cá có thể vào ở rồi không chịu đi")],
      correct: 1,
      why: t("Air weighs almost nothing. When water replaces it, the boat gets heavy and can carry very little.", "Không khí gần như chẳng nặng gì. Nước chiếm chỗ thì ghe nặng trĩu, chở chẳng được bao nhiêu."),
    },
  ],
  badge: t("River Trader", "Thương hồ nhí"),
  together: t("Make a ball and then a bowl from the same lump of clay or foil. Float both in a basin with a grown-up. How many coins can the bowl carry?", "Lấy cùng một miếng đất nặn hoặc giấy bạc, vo thành viên rồi nặn lại thành cái bát. Cùng người lớn thả vào chậu nước. Cái bát chở được mấy đồng xu?"),
  togetherGrownUp: t("Make a ball and then a bowl from the same lump of clay or foil. Float both in a basin. How many coins can the bowl carry? Keep coins away from small children.", "Lấy cùng một miếng đất nặn hoặc giấy bạc, vo thành viên rồi nặn lại thành cái bát. Thả vào chậu nước. Cái bát chở được mấy đồng xu? Để đồng xu xa tầm tay trẻ nhỏ."),
  sources: [
    { title: "Al Jazeera: Vietnam's floating markets dwindle as economy soars", url: "https://www.aljazeera.com/features/2025/2/28/vietnams-floating-markets-face-uncertain-future-as-life-moves-onshore" },
    { title: "VnExpress: Mekong Delta at risk of losing largest floating market", url: "https://e.vnexpress.net/news/news/mekong-delta-at-risk-of-losing-largest-floating-market-4577978.html" },
    { title: "Tuổi Trẻ News: Sellers abandon boats at Cái Răng", url: "https://news.tuoitre.vn/mekong-deltas-iconic-floating-market-goes-lifeless-as-sellers-abandon-boats-10369300.htm" },
    { title: "NASA Glenn: Buoyancy and Archimedes' principle", url: "https://www.grc.nasa.gov/www/k-12/WindTunnel/Activities/buoy_Archimedes.html" },
    { title: "VnExpress: Nhộn nhịp chợ nổi Cái Răng (cây bẹo)", url: "https://vnexpress.net/nhon-nhip-cho-noi-cai-rang-2955908.html" },
    { title: "Wikipedia: Cái Răng Floating Market", url: "https://en.wikipedia.org/wiki/C%C3%A1i_R%C4%83ng_Floating_Market" },
    { title: "Wikipedia tiếng Việt: Chợ nổi Cái Răng", url: "https://vi.wikipedia.org/wiki/Ch%E1%BB%A3_n%E1%BB%95i_C%C3%A1i_R%C4%83ng" },
  ],
});
