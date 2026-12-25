import { defineWonder, t } from "../wonder.ts";

export const whyYouYawn = defineWonder({
  slug: "why-you-yawn",
  color: "night",
  icon: "🥱",
  title: t("The Yawn Mystery", "Vụ án cái ngáp"),
  hook: t("Be the detective. Try not to yawn on the job!", "Hãy làm thám tử. Cố đừng ngáp khi phá án nhé!"),
  guess: {
    question: t("Why do people yawn?", "Vì sao người ta ngáp?"),
    choices: [t("To get more oxygen", "Để lấy thêm oxygen"), t("To give a tired mouth a little rest", "Để cái miệng mệt được nghỉ"), t("Scientists are still not sure", "Các nhà khoa học vẫn chưa chắc")],
    correct: 2,
    why: t("Many people say oxygen, but a test in 1987 did not back that up. The real reason is still being worked out.", "Nhiều người nói là để lấy oxygen, nhưng một thí nghiệm năm 1987 không ủng hộ ý đó. Lý do thật vẫn đang được tìm hiểu."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Seen for real", "Đã thấy tận mắt"), t("Tests say no", "Thử rồi, không phải"), t("Still a puzzle", "Vẫn còn bí ẩn")],
      items: [
        { icon: "🫁", name: t("We yawn because we need oxygen", "Ta ngáp vì thiếu oxygen"), note: t("People breathed pure oxygen and yawned just as much.", "Người ta thở oxygen tinh khiết mà vẫn ngáp như thường."), bin: 1 },
        { icon: "👶", name: t("Babies yawn before they are born", "Em bé ngáp từ trong bụng mẹ"), note: t("Ultrasound videos show it.", "Video siêu âm cho thấy điều đó."), bin: 0 },
        { icon: "🧊", name: t("A yawn cools a warm brain", "Cái ngáp làm mát bộ não đang nóng"), note: t("Some tests fit. Scientists still argue.", "Vài thí nghiệm khớp. Các nhà khoa học còn tranh luận."), bin: 2 },
        { icon: "👀", name: t("Seeing a yawn can make you yawn", "Thấy người khác ngáp, ta dễ ngáp theo"), note: t("About half of grown-ups catch a yawn.", "Khoảng một nửa người lớn bị “lây” ngáp."), bin: 0 },
        { icon: "🏃", name: t("Hard breathing in sport brings yawns", "Chơi thể thao thở gấp thì sẽ ngáp nhiều"), note: t("Exercise doubled breathing but did not change yawns.", "Tập làm nhịp thở tăng gấp đôi mà số lần ngáp vẫn vậy."), bin: 1 },
        { icon: "⏰", name: t("A yawn wakes up a sleepy brain", "Cái ngáp đánh thức bộ não buồn ngủ"), note: t("The heart speeds up a little. Does the brain wake? Not sure.", "Tim đập nhanh lên một chút. Não có tỉnh ra không? Chưa chắc."), bin: 2 },
      ],
    },
    missions: [
      { text: t("Put at least 4 clues in the right box", "Đặt đúng ít nhất 4 manh mối"), goal: { kind: "right", count: 4 } },
      { text: t("Sort all 6 clues", "Xếp đúng cả 6 manh mối"), goal: { kind: "all" } },
      { text: t("Crack the whole case in 2 checks or fewer", "Phá xong cả vụ với nhiều nhất 2 lần kiểm tra"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Put 2 cards in the right basket", "Bỏ 2 thẻ vào đúng giỏ"), goal: { kind: "right", count: 2 } },
      { text: t("Sort 4 yawn cards correctly", "Xếp đúng 4 thẻ về cái ngáp"), goal: { kind: "right", count: 4 } },
      { text: t("Sort them all. Try not to yawn!", "Xếp đúng hết. Đừng ngáp nhé!"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [1, null, null, null, null, null], checks: 1 },
      { slots: [null, null, 2, null, null, 2], checks: 1 },
      { slots: [null, null, null, 0, null, null], checks: 1 },
    ],
  },
  story: [
    { icon: "🥱", title: t("One yawn, step by step", "Một cái ngáp diễn ra thế nào"), body: t("Your jaw opens very wide and you take a long, deep breath in. There is a tiny pause, then the air goes out. The whole thing lasts about 5 seconds.", "Hàm mở thật rộng và bạn hít vào một hơi dài, sâu. Dừng một chút xíu, rồi hơi thở ra. Tất cả chỉ khoảng 5 giây.") },
    { icon: "🧪", title: t("How to test an idea", "Cách kiểm tra một ý tưởng"), body: t("If yawns fetch oxygen, extra oxygen should stop them. Scientists tried it. People yawned just as often! A good test can knock down an idea everyone believes.", "Nếu ngáp để lấy oxygen thì thở thêm oxygen phải hết ngáp. Các nhà khoa học đã thử. Mọi người vẫn ngáp y như cũ! Một thí nghiệm tốt có thể đánh đổ điều ai cũng tin.") },
    { icon: "🐟", title: t("Yawning runs in the family", "Cả họ nhà động vật đều ngáp"), body: t("Mammals, birds, reptiles and even fish yawn. Something so common is probably useful. The big question is how.", "Thú, chim, bò sát và cả cá cũng ngáp. Chuyện phổ biến đến vậy hẳn là có ích. Câu hỏi lớn là có ích thế nào.") },
    { icon: "👥", title: t("Yawns that spread", "Cái ngáp biết lây"), body: t("In one study, a grown-up yawned while reading stories to children. Most toddlers did not yawn back. From about age 4, many more did. Not everyone catches yawns, and that's fine.", "Trong một nghiên cứu, người lớn vừa đọc truyện vừa ngáp. Hầu hết các bé dưới 4 tuổi không ngáp theo. Từ khoảng 4 tuổi, nhiều bạn ngáp theo hơn hẳn. Có người không bị lây ngáp, và thế cũng bình thường.") },
  ],
  prove: [
    {
      question: t("People breathed pure oxygen and still yawned as often. What does that tell us?", "Người ta thở oxygen tinh khiết mà vẫn ngáp nhiều như cũ. Điều đó cho biết gì?"),
      choices: [t("Oxygen makes you sleepy", "Oxygen làm người ta buồn ngủ"), t("Yawning is probably not about oxygen", "Ngáp có lẽ không phải vì oxygen"), t("The people were only pretending to yawn", "Những người đó giả vờ")],
      correct: 1,
      why: t("If oxygen were the reason, more oxygen should mean fewer yawns.", "Nếu oxygen là lý do, có thêm oxygen thì phải bớt ngáp."),
    },
    {
      question: t("A friend says: “It's proven that yawns cool the brain.” What is a good answer?", "Một người bạn nói: “Đã chứng minh ngáp là để làm mát não.” Câu trả lời nào hay?"),
      choices: [t("“Some tests fit, but it's not settled.”", "“Có thí nghiệm khớp, nhưng chưa ngã ngũ.”"), t("“Yes, every scientist in the world agrees.”", "“Đúng, ai cũng đồng ý.”"), t("“No, brains are never warm.”", "“Không, não chẳng bao giờ ấm cả.”")],
      correct: 0,
      why: t("Good detectives say how sure they are.", "Thám tử giỏi luôn nói rõ mình chắc đến đâu."),
    },
  ],
  badge: t("Yawn Detective", "Thám tử cái ngáp"),
  together: t("At dinner, do one big pretend yawn and say nothing. Watch for 90 seconds. Who catches it? Try again tomorrow and compare.", "Trong bữa tối, hãy giả vờ ngáp một cái thật to và đừng nói gì. Quan sát trong 90 giây. Ai bị lây? Mai thử lại và so sánh nhé."),
  sources: [
    { title: "Frontiers for Young Minds: Yawns Are Cool", url: "https://kids.frontiersin.org/articles/10.3389/frym.2017.00052" },
    { title: "Provine et al. 1987: Yawning, no effect of CO2, O2 and exercise", url: "https://europepmc.org/article/MED/3120687" },
    { title: "Gupta and Mittal 2013: Yawning and its physiological significance", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3678674/" },
    { title: "Corey et al. 2012: Changes in physiology before, during and after yawning", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3251816/" },
    { title: "PLOS ONE: Development of Fetal Yawn", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0050569" },
    { title: "University of Connecticut: When Yawning Isn't Contagious", url: "https://today.uconn.edu/2010/09/when-yawning-isnt-contagious" },
  ],
});
