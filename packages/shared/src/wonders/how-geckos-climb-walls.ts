import { defineWonder, t } from "../wonder.ts";

// About 500,000 hairs on a foot, each holding up to about 194 micronewtons:
// near 100 N per foot, so one hair in 10,000 on one foot holds about 1 gram.
// The game gecko weighs 50 g and the mango 300 g.
export const howGeckosClimbWalls = defineWonder({
  slug: "how-geckos-climb-walls",
  color: "earth",
  icon: "🦎",
  title: t("Half a Million Hairs", "Nửa triệu sợi lông"),
  hook: t("Hang a gecko from a wall. How few of its hairs can do the job?", "Treo tắc kè lên tường. Chỉ cần bao nhiêu sợi lông bám là đủ?"),
  guess: {
    question: t("A gecko runs up smooth glass. What holds its feet on?", "Tắc kè chạy trên mặt kính nhẵn. Thứ gì giữ chân nó lại?"),
    choices: [t("Glue on its toes", "Keo dính ở ngón chân"), t("Masses of tiny hairs", "Vô số sợi lông tí hon"), t("Little suction cups", "Những giác hút nhỏ")],
    correct: 1,
    why: t("Each foot has nearly 500,000 hairs. Their split tips get so close to the wall that the two pull on each other.", "Mỗi bàn chân có gần 500.000 sợi lông. Đầu lông chẻ nhỏ áp sát tường đến mức hai bên hút lấy nhau."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "gecko",
      icon: "🦎",
      sliders: [
        { name: t("Feet on the wall", "Số chân bám tường"), icon: "🐾", unit: "", min: 1, max: 4, step: 1, start: 4 },
        { name: t("Hairs that grip, out of every 10,000", "Số lông bám được trong mỗi 10.000 sợi"), icon: "🪥", unit: "", min: 0, max: 200, step: 10, start: 10 },
      ],
      formula: { kind: "product", base: 1, factors: [1, 1] },
      output: { name: t("Weight the feet can hold", "Khối lượng các chân giữ được"), unit: "g", digits: 0 },
      bands: [
        { below: 50, name: t("Whoops! The gecko slides off", "Ối! Tắc kè tuột xuống"), mood: "low" },
        { below: 350, name: t("It holds! A 50 g gecko stays up", "Bám được rồi! Tắc kè 50 g ở yên trên tường"), mood: "good" },
        { below: null, name: t("Wow! It could hold a 300 g mango too", "Oa! Giữ được thêm cả quả xoài 300 g"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Hold on with exactly two feet", "Bám tường bằng đúng hai chân"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 2, max: 2 }] } },
      { text: t("Hang on by just one foot", "Treo mình bằng đúng một chân"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 1 }] } },
      { text: t("Hold the mango too, with 100 hairs or fewer in every 10,000", "Giữ thêm quả xoài mà chỉ dùng tối đa 100 sợi trong mỗi 10.000"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 100 }] } },
    ],
    kids: [
      { text: t("Hold on with just two feet", "Bám tường chỉ bằng hai chân"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 2, max: 2 }] } },
      { text: t("Now hang on by one foot!", "Giờ treo mình bằng một chân thôi!"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 1 }] } },
      { text: t("Help the gecko hold a mango too", "Giúp tắc kè giữ thêm một quả xoài"), goal: { kind: "band", index: 2 } },
    ],
    shots: [
      null,
      { values: [4, 200] },
      { values: [2, 30] },
      { values: [1, 200] },
    ],
  },
  story: [
    { icon: "🪮", title: t("Hairs with split ends", "Lông chẻ ngọn"), body: t("One gecko hair is about ten times thinner than your hair. Its tip splits into hundreds of tiny flat ends. They fit into the smallest bumps on a wall.", "Một sợi lông ở chân tắc kè mảnh hơn tóc bạn khoảng mười lần. Ngọn lông chẻ thành hàng trăm đầu dẹt tí hon, áp khít vào cả những chỗ gồ ghề nhỏ nhất.") },
    { icon: "🧲", title: t("A pull between near things", "Lực hút khi ở thật gần"), body: t("When two things get super close, their tiniest pieces pull a little on each other. One pull is weak. Millions of pulls together hold up a gecko.", "Khi hai vật ở cực kỳ gần nhau, những hạt nhỏ nhất của chúng hút nhau một chút. Một lực hút thì yếu. Hàng triệu lực hút gộp lại giữ được cả con tắc kè.") },
    { icon: "🩹", title: t("How to get unstuck", "Làm sao để gỡ chân ra"), body: t("A gecko curls its toes up from the tips, like peeling off tape. When a hair tilts past about 30 degrees, it lets go. So a gecko can stick, peel and run!", "Tắc kè cong ngón chân lên từ đầu ngón, giống như bóc băng dính. Sợi lông nghiêng quá khoảng 30 độ là nhả ra. Nhờ vậy nó dính, bóc rồi chạy thoăn thoắt!") },
    { icon: "🏠", title: t("Strong for a reason", "Khỏe là có lý do"), body: t("If every hair gripped at once, one foot could hold about 10 kg. That never really happens. Walls are bumpy and dusty, so spare hairs are useful.", "Nếu mọi sợi lông cùng bám, một chân có thể giữ khoảng 10 kg. Thực tế không bao giờ được vậy. Tường gồ ghề và bám bụi, nên có lông dự phòng là rất tốt.") },
  ],
  prove: [
    {
      question: t("A gecko wants to lift its foot fast. What should it do?", "Tắc kè muốn nhấc chân thật nhanh. Nó nên làm gì?"),
      choices: [t("Peel its toes up from the tips", "Cong ngón chân lên từ đầu ngón"), t("Wash off the glue", "Rửa sạch keo"), t("Pull straight with all its might", "Kéo thẳng ra bằng hết sức")],
      correct: 0,
      why: t("Peeling tilts the hairs until they let go, a few at a time.", "Bóc lên làm các sợi lông nghiêng đi và nhả ra, mỗi lúc một ít."),
    },
    {
      question: t("Engineers want gecko tape. What should they copy?", "Kỹ sư muốn làm băng dính kiểu tắc kè. Họ nên bắt chước điều gì?"),
      choices: [t("The gecko's green color", "Màu da của tắc kè"), t("A thick layer of slime", "Một lớp nhớt dày như keo dán"), t("Lots of tiny split hairs", "Những sợi lông nhỏ chẻ ngọn")],
      correct: 2,
      why: t("The size and shape of the tips do the work, not a sticky liquid.", "Kích thước và hình dạng đầu lông tạo nên độ bám, chứ không phải chất lỏng dính."),
    },
  ],
  badge: t("Wall Climber", "Siêu nhân leo tường"),
  together: t("Weave the pages of two notebooks together, page over page. Now each of you pull on one. Why do many small grips hold so tightly?", "Xen từng trang của hai quyển vở vào nhau. Mỗi người cầm một quyển và kéo. Vì sao nhiều chỗ giữ nhỏ gộp lại mà chắc thế?"),
  sources: [
    { title: "Nature: Adhesive force of a single gecko foot-hair", url: "https://people.eecs.berkeley.edu/~ronf/PAPERS/00-AutumnNature.pdf" },
    { title: "Scientific American: How do gecko lizards unstick themselves?", url: "https://www.scientificamerican.com/article/how-do-gecko-lizards-unst/" },
    { title: "PNAS: Evidence for van der Waals adhesion in gecko setae", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC129431/" },
    { title: "Wikipedia: Gecko", url: "https://en.wikipedia.org/wiki/Gecko" },
    { title: "Wikipedia: Tokay gecko", url: "https://en.wikipedia.org/wiki/Tokay_gecko" },
  ],
});
