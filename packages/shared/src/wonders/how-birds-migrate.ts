import { defineWonder, t } from "../wonder.ts";

// The traveller is a bar-tailed godwit of the Alaska population.
export const howBirdsMigrate = defineWonder({
  slug: "how-birds-migrate",
  color: "sky",
  icon: "🐦",
  title: t("Eleven Days in the Air", "Mười một ngày trên không"),
  hook: t("Get a godwit ready to cross the biggest ocean without one stop.", "Giúp một chú chim choắt vượt đại dương lớn nhất mà không nghỉ lần nào."),
  guess: {
    question: t("A godwit will soon fly for days with no food. What happens to its stomach just before it leaves?", "Chim choắt sắp bay nhiều ngày liền không ăn. Ngay trước khi đi, dạ dày của nó ra sao?"),
    choices: [t("It is packed full of clams", "Được nhồi đầy nghêu sò"), t("It shrinks", "Nhỏ lại"), t("It fills with sea water", "Chứa đầy nước biển")],
    correct: 1,
    why: t("There is no food over the ocean, so a big stomach would be useless weight. The bird travels on fat.", "Giữa đại dương chẳng có gì ăn, dạ dày to chỉ thêm nặng. Chim bay bằng mỡ dự trữ."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Summer in Alaska", "Mùa hè ở Alaska"),
      last: t("Safe in New Zealand", "An toàn ở New Zealand"),
      items: [
        { icon: "🐣", name: t("Raise the chicks", "Nuôi chim con"), note: t("Summer on the Alaskan tundra has plenty of insects.", "Mùa hè, đồng cỏ lạnh ở Alaska có rất nhiều côn trùng.") },
        { icon: "🐚", name: t("Eat and eat on the mud", "Ăn thật nhiều trên bãi bùn"), note: t("Clams turn into fat. By take-off, over half the bird is fat!", "Nghêu nhỏ biến thành mỡ. Lúc cất cánh, hơn nửa con chim là mỡ!") },
        { icon: "🎒", name: t("Shrink the stomach", "Thu nhỏ dạ dày"), note: t("The eating is done, so the food tools can get small and light.", "Ăn xong rồi thì bộ phận tiêu hóa có thể nhỏ và nhẹ đi.") },
        { icon: "🌬️", name: t("Leave with a storm's tailwind", "Lên đường nhờ gió sau cơn bão"), note: t("Wind behind a storm pushes the bird for the first 1,000 km or so.", "Gió phía sau cơn bão đẩy chim đi khoảng 1.000 km đầu tiên.") },
        { icon: "🌊", name: t("Flap day and night", "Vỗ cánh suốt ngày đêm"), note: t("It cannot rest on the sea. It burns fat, then some muscle.", "Chim không thể đậu xuống biển. Nó đốt mỡ, rồi đốt cả một ít cơ.") },
        { icon: "🏖️", name: t("Land thin and hungry", "Hạ cánh, gầy và đói"), note: t("Time to eat again.", "Đến lúc ăn trở lại rồi.") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Put the whole journey in order", "Xếp đúng cả chuyến đi"), goal: { kind: "all" } },
      { text: t("Plan the whole journey with only 2 checks", "Xếp đúng cả chuyến đi, chỉ kiểm tra tối đa 2 lần"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Find the right box for 2 cards", "Tìm đúng ô cho 2 thẻ"), goal: { kind: "right", count: 2 } },
      { text: t("Get 4 cards in the right box", "Đặt đúng ô cho 4 thẻ"), goal: { kind: "right", count: 4 } },
      { text: t("Take the bird all the way there", "Đưa chú chim bay tới nơi an toàn"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      null,
      null,
      null,
    ],
  },
  story: [
    { icon: "🏆", title: t("The record", "Kỷ lục"), body: t("In 2022 a young godwit called B6 flew from Alaska to Tasmania without landing. It took 11 days and covered 13,560 km. The bird was only a few months old!", "Năm 2022, một chú choắt non mang số B6 bay từ Alaska đến Tasmania không hạ cánh lần nào. Chuyến bay dài 11 ngày, 13.560 km. Khi ấy chú mới vài tháng tuổi!") },
    { icon: "⭐", title: t("A star map", "Bản đồ sao"), body: t("How do birds know the way? Indigo buntings learn it from the night sky. As chicks they find the spot the stars turn around. That spot is north.", "Sao chim biết đường? Chim sẻ chàm, một loài chim nhỏ ở châu Mỹ, học từ bầu trời đêm. Từ nhỏ chúng đã tìm ra điểm mà các ngôi sao quay quanh. Đó là hướng bắc.") },
    { icon: "🧭", title: t("More than one compass", "Không chỉ một la bàn"), body: t("Birds also use the Sun, smells, the land below and Earth's magnetic field. If clouds hide the stars, they have other clues.", "Chim còn dùng Mặt Trời, mùi, cảnh vật bên dưới và từ trường Trái Đất. Mây che mất sao thì chúng vẫn còn manh mối khác.") },
    { icon: "🐦", title: t("Guests in Vietnam", "Những vị khách ở Việt Nam"), body: t("Xuân Thủy, at the mouth of the Red River, is a rest stop on a giant bird route. Rare black-faced spoonbills come each year to feed on its mud.", "Xuân Thủy, nơi sông Hồng đổ ra biển, là trạm nghỉ trên một đường bay khổng lồ của chim. Mỗi năm, loài cò thìa mặt đen quý hiếm lại về đây kiếm ăn trên bãi bùn.") },
  ],
  prove: [
    {
      question: t("Builders cover a muddy beach where birds rest halfway. What is the danger?", "Người ta san lấp bãi bùn nơi chim nghỉ giữa đường. Điều gì đáng lo?"),
      choices: [t("The birds cannot refuel", "Chim không còn chỗ ăn"), t("The birds get too fat", "Chim bị béo quá"), t("The birds forget how to fly", "Chim quên mất cách bay")],
      correct: 0,
      why: t("Mud full of clams and worms is a filling station for birds.", "Bãi bùn đầy nghêu và giun chính là trạm tiếp sức của chim."),
    },
    {
      question: t("In a planetarium, scientists move the pretend stars. What do the buntings do?", "Trong nhà chiếu hình vũ trụ, nhà khoa học dời các ngôi sao giả. Chim sẻ chàm làm gì?"),
      choices: [t("They fall asleep", "Chúng lăn ra ngủ"), t("They fly in circles forever", "Chúng cứ bay vòng tròn mãi"), t("They turn to match the stars", "Chúng đổi hướng theo sao")],
      correct: 2,
      why: t("The birds really were steering by the star pattern.", "Đúng là chim định hướng bằng vị trí các ngôi sao."),
    },
  ],
  badge: t("Flight Planner", "Người lập đường bay"),
  together: t("Go out on a clear night with a grown-up. Pick a bright star above a roof. Look again after an hour. Which way did it move?", "Tối trời quang, cùng người lớn ra ngoài. Chọn một ngôi sao sáng ngay trên mái nhà. Một giờ sau nhìn lại. Nó đã dời về phía nào?"),
  togetherGrownUp: t("Go out on a clear night and pick a bright star above a roof. Look again after an hour. Which way did it move? Children: only with a grown-up.", "Tối trời quang, ra ngoài và chọn một ngôi sao sáng ngay trên mái nhà. Một giờ sau nhìn lại. Nó đã dời về phía nào? Trẻ em chỉ ra ngoài cùng người lớn."),
  sources: [
    { title: "University of Alaska: The bar-tailed godwit's nonstop to New Zealand", url: "https://www.gi.alaska.edu/alaska-science-forum/bar-tailed-godwits-nonstop-new-zealand" },
    { title: "USGS: Bar-tailed godwits preparing for trans-Pacific flights", url: "https://pubs.usgs.gov/publication/70221492" },
    { title: "Smithsonian National Zoo: A Stellar Migrant", url: "https://nationalzoo.si.edu/migratory-birds/news/stellar-migrant" },
    { title: "Audubon: These Mighty Shorebirds Keep Breaking Flight Records", url: "https://www.audubon.org/news/these-mighty-shorebirds-keep-breaking-flight-records-and-you-can-follow-along" },
    { title: "IUCN: Migratory waterbirds in northern Viet Nam", url: "https://www.iucn.org/news/asia/202111/strengthening-local-capacity-monitor-migratory-waterbirds-northern-viet-nam" },
    { title: "Wikipedia: Bar-tailed godwit", url: "https://en.wikipedia.org/wiki/Bar-tailed_godwit" },
  ],
});
