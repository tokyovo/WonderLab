import { defineWonder, t } from "../wonder.ts";

export const whyPlutoIsADwarfPlanet = defineWonder({
  slug: "why-pluto-is-a-dwarf-planet",
  color: "night",
  icon: "🩶",
  title: t("The Planet Detective", "Thám tử hành tinh"),
  hook: t("Is Pluto a planet? Sort six worlds and crack the case!", "Sao Diêm Vương có phải hành tinh? Phân loại sáu thiên thể để phá án nhé!"),
  guess: {
    question: t("Pluto is round and goes around the Sun. Why is it not called a planet anymore?", "Sao Diêm Vương tròn và quay quanh Mặt Trời. Vì sao nó không còn được gọi là hành tinh?"),
    choices: [t("Other icy worlds share its path", "Có thiên thể khác đi chung đường"), t("It broke into pieces a long time ago", "Nó đã vỡ thành nhiều mảnh từ lâu rồi"), t("It is too cold", "Nó lạnh quá")],
    correct: 0,
    why: t("A planet must be the boss of its own path. Pluto's path is full of neighbors.", "Hành tinh phải làm chủ đường đi của mình. Đường đi của Sao Diêm Vương thì đầy hàng xóm băng giá."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Planet: it rules its path around the Sun", "Hành tinh: làm chủ đường đi quanh Mặt Trời"), t("Dwarf planet: it shares its path around the Sun", "Hành tinh lùn: đi chung đường quanh Mặt Trời"), t("Moon: it circles a planet", "Vệ tinh: quay quanh một hành tinh")],
      items: [
        { icon: "🩶", name: t("Pluto", "Sao Diêm Vương"), note: t("Round. It travels among thousands of icy worlds beyond Neptune.", "Tròn. Nó đi giữa hàng nghìn thiên thể băng ở phía ngoài Sao Hải Vương."), bin: 1 },
        { icon: "🌑", name: t("Mercury", "Sao Thủy"), note: t("Small and round. Nothing of a similar size is near its path around the Sun.", "Nhỏ và tròn. Gần đường đi của nó quanh Mặt Trời không có vật nào lớn tương tự."), bin: 0 },
        { icon: "🌕", name: t("Earth's Moon", "Mặt Trăng"), note: t("Round and wider than Pluto. It keeps going around Earth.", "Tròn và rộng hơn Sao Diêm Vương. Nó quay mãi quanh Trái Đất."), bin: 2 },
        { icon: "🪨", name: t("Ceres", "Ceres"), note: t("Round. It travels around the Sun in a belt full of space rocks.", "Tròn. Nó quay quanh Mặt Trời trong một vành đai đầy đá vũ trụ."), bin: 1 },
        { icon: "🪐", name: t("Jupiter", "Sao Mộc"), note: t("Huge and round. Its pull controls everything near its path around the Sun.", "Khổng lồ và tròn. Lực hút của nó chi phối mọi thứ gần đường đi quanh Mặt Trời."), bin: 0 },
        { icon: "❄️", name: t("Eris", "Eris"), note: t("Round and almost as big as Pluto. It has many icy neighbors far from the Sun.", "Tròn và gần bằng Sao Diêm Vương. Nó có nhiều hàng xóm băng ở rất xa Mặt Trời."), bin: 1 },
      ],
    },
    missions: [
      { text: t("Sort at least 4 worlds correctly", "Xếp đúng ít nhất 4 thiên thể"), goal: { kind: "right", count: 4 } },
      { text: t("Sort all 6 worlds correctly", "Xếp đúng cả 6 thiên thể"), goal: { kind: "all" } },
      { text: t("Read the clues and get all 6 in one check", "Đọc kỹ manh mối và đúng cả 6 ngay lần kiểm tra đầu"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Find the right home for 2 worlds", "Tìm đúng nhà cho 2 thiên thể"), goal: { kind: "right", count: 2 } },
      { text: t("Sort 4 worlds into the right basket", "Xếp 4 thiên thể vào đúng giỏ"), goal: { kind: "right", count: 4 } },
      { text: t("Sort them all. Where does Pluto go?", "Xếp đúng hết. Sao Diêm Vương ở đâu nhỉ?"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [1, null, null, null, null, null], checks: 1 },
      { slots: [null, null, null, null, null, 1], checks: 1 },
      null,
    ],
  },
  story: [
    { icon: "📏", title: t("Three planet rules", "Ba quy tắc của hành tinh"), body: t("In 2006, astronomers agreed on three rules. A planet goes around the Sun. It is round. And it has cleared away other things of similar size near its path.", "Năm 2006, các nhà thiên văn thống nhất ba quy tắc. Hành tinh phải quay quanh Mặt Trời. Nó phải tròn. Và nó phải dọn sạch những vật lớn tương tự ở gần đường đi.") },
    { icon: "🧊", title: t("Pluto lives in a crowd", "Sao Diêm Vương sống giữa đám đông"), body: t("Pluto passes the first two rules. But it lives in the Kuiper Belt, a ring of thousands of icy worlds. So it fails the third rule and is a dwarf planet.", "Sao Diêm Vương đạt hai quy tắc đầu. Nhưng nó sống trong vành đai Kuiper, nơi có hàng nghìn thiên thể băng. Vì trượt quy tắc thứ ba, nó là hành tinh lùn.") },
    { icon: "🔎", title: t("Eris started the fuss", "Eris khơi mào tất cả"), body: t("In 2005, astronomers announced Eris, a world about as big as Pluto. Is it planet number ten? What about the next one? They needed a clear rule.", "Năm 2005, các nhà thiên văn công bố Eris, một thiên thể to gần bằng Sao Diêm Vương. Nó là hành tinh thứ mười ư? Thế còn những cái sau? Họ cần một quy tắc rõ ràng.") },
    { icon: "🤍", title: t("Still a wonderful world", "Vẫn là một thế giới tuyệt vời"), body: t("Nothing happened to Pluto itself. It still has five moons, tall mountains of water ice and a big pale heart. Only its label changed, and some scientists still argue about it.", "Bản thân Sao Diêm Vương không hề thay đổi. Nó vẫn có năm vệ tinh, những ngọn núi băng cao và một “trái tim” lớn màu nhạt. Chỉ tên gọi thay đổi, và vài nhà khoa học vẫn còn tranh luận.") },
  ],
  prove: [
    {
      question: t("You find a round world circling the Sun in a crowd of similar worlds. What is it?", "Bạn tìm thấy một thiên thể tròn quay quanh Mặt Trời giữa rất nhiều bạn cùng cỡ. Nó là gì?"),
      choices: [t("A proper planet", "Hành tinh"), t("A moon", "Vệ tinh"), t("A dwarf planet", "Hành tinh lùn")],
      correct: 2,
      why: t("It is round and circles the Sun, but it has not cleared its path.", "Nó tròn và quay quanh Mặt Trời, nhưng chưa dọn sạch đường đi."),
    },
    {
      question: t("Our Moon is wider than Pluto. Why isn't the Moon a dwarf planet?", "Mặt Trăng rộng hơn Sao Diêm Vương. Vì sao nó không phải hành tinh lùn?"),
      choices: [t("It is not round", "Nó không tròn"), t("It circles a planet", "Nó quay quanh một hành tinh"), t("It is too bright", "Nó sáng quá, nhìn chói cả mắt")],
      correct: 1,
      why: t("Size does not decide it. A world that circles a planet is a moon.", "Kích thước không quyết định. Thiên thể quay quanh một hành tinh thì là vệ tinh."),
    },
  ],
  badge: t("Planet Detective", "Thám tử hành tinh"),
  together: t("Tip out a box of buttons or toys. Each of you makes a secret rule and sorts them. Can the other guess the rule? Then change the rule. The toys stay the same, just like Pluto!", "Đổ một hộp cúc áo hoặc đồ chơi ra. Mỗi người nghĩ một quy tắc bí mật rồi phân loại cho người kia đoán. Sau đó đổi quy tắc. Đồ chơi vẫn y nguyên, giống như Sao Diêm Vương vậy!"),
  sources: [
    { title: "NASA: What Is a Planet?", url: "https://science.nasa.gov/solar-system/planets/what-is-a-planet/" },
    { title: "NASA: Pluto Facts", url: "https://science.nasa.gov/dwarf-planets/pluto/facts/" },
    { title: "NASA: Dwarf Planets", url: "https://science.nasa.gov/dwarf-planets/" },
    { title: "NASA: Eris", url: "https://science.nasa.gov/dwarf-planets/eris/" },
    { title: "NASA: Ceres Facts", url: "https://science.nasa.gov/dwarf-planets/ceres/facts/" },
    { title: "Wikipedia: Clearing the neighbourhood", url: "https://en.wikipedia.org/wiki/Clearing_the_neighbourhood" },
  ],
});
