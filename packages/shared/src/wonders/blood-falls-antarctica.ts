import { defineWonder, t } from "../wonder.ts";

export const bloodFallsAntarctica = defineWonder({
  slug: "blood-falls-antarctica",
  color: "ember",
  icon: "🩸",
  title: t("Make Blood Falls", "Bí mật Thác Máu"),
  hook: t("A glacier drips red, but it isn't blood. Find the recipe!", "Sông băng nhỏ giọt đỏ mà không phải máu. Hãy tìm công thức!"),
  guess: {
    question: t("Deep under the ice, before it comes out, what color is the water of Blood Falls?", "Khi còn nằm sâu dưới lớp băng, nước của Thác Máu có màu gì?"),
    choices: [t("Red as blood", "Đỏ như máu"), t("Clear", "Trong suốt"), t("Black", "Đen")],
    correct: 1,
    why: t("The iron in it is hidden while there is no air. It only turns red outside.", "Khi không có không khí, sắt trong nước không lộ màu. Ra ngoài nước mới hóa đỏ."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "ice",
      vessel: "ground",
      baseColor: "#DCEFF7",
      ingredients: [
        { icon: "💧", name: t("Water", "Nước") },
        { icon: "🧂", name: t("Lots of salt", "Thật nhiều muối") },
        { icon: "🔩", name: t("Iron from rocks", "Sắt từ đá") },
        { icon: "❄️", name: t("Freezing cold", "Giá lạnh") },
        { icon: "☀️", name: t("Warm summer sun", "Nắng hè ấm áp") },
        { icon: "💨", name: t("Air", "Không khí") },
      ],
      results: [
        { needs: [0, 3], name: t("Solid ice. Nothing can flow", "Băng cứng. Chẳng gì chảy được"), effect: "harden", color: "#CDEBF7" },
        { needs: [0, 1, 3], name: t("Freezing cold, but still runny!", "Lạnh giá mà vẫn chảy!"), effect: "swirl", color: "#A9D8EA" },
        { needs: [0, 2], name: t("Clear water with hidden iron", "Nước trong, sắt ẩn bên trong"), effect: "calm", color: "#D5ECF2" },
        { needs: [0, 2, 5], name: t("Rust! The water turns orange-red", "Gỉ sắt! Nước hóa đỏ cam"), effect: "swirl", color: "#C8502B" },
        { needs: [0, 2, 3], name: t("Frozen solid, with the iron locked in", "Đông cứng, sắt bị nhốt bên trong"), effect: "harden", color: "#C3E0EA" },
        { needs: [0, 1, 2, 3], name: t("The secret pool under the glacier: salty, cold and clear", "Hồ bí mật dưới sông băng: mặn, lạnh và trong"), effect: "calm", color: "#9CCFE0" },
        { needs: [0, 1, 2, 3, 5], name: t("Blood Falls!", "Thác Máu!"), effect: "swirl", color: "#A8201A" },
      ],
      otherwise: t("Nothing surprising yet. Try another mix.", "Chưa có gì bất ngờ. Thử cách trộn khác nhé."),
    },
    missions: [
      { text: t("Turn the water red with rust", "Làm nước hóa đỏ vì gỉ sắt"), goal: { kind: "result", index: 3 } },
      { text: t("Keep water runny in the freezing cold", "Giữ cho nước vẫn chảy trong giá lạnh"), goal: { kind: "result", index: 1 } },
      { text: t("Make a red waterfall that flows in the freezing cold", "Tạo dòng thác đỏ vẫn chảy trong giá lạnh"), goal: { kind: "result", index: 6 } },
    ],
    kids: [
      { text: t("Freeze water into hard ice", "Làm nước đông thành băng cứng"), goal: { kind: "result", index: 0 } },
      { text: t("Turn the water red with rust", "Làm nước hóa đỏ vì gỉ sắt"), goal: { kind: "result", index: 3 } },
      { text: t("Make the freezing red waterfall flow", "Cho dòng thác đỏ lạnh giá chảy ra"), goal: { kind: "result", index: 6 } },
    ],
    shots: [
      null,
      { added: [0, 1, 3] },
      { added: [0, 1, 2, 3, 5] },
      null,
    ],
  },
  story: [
    { icon: "🧊", title: t("A trapped sea", "Mảnh biển bị nhốt"), body: t("Under Taylor Glacier in Antarctica lies very salty water. Scientists think it was once part of the sea, trapped by ice perhaps more than a million years ago.", "Dưới sông băng Taylor ở Nam Cực có một vùng nước rất mặn. Các nhà khoa học cho rằng nó từng là nước biển, bị băng nhốt lại có lẽ hơn một triệu năm trước.") },
    { icon: "🧂", title: t("Too salty to freeze", "Mặn quá nên khó đóng băng"), body: t("Salt gets in the way when water tries to turn into ice. So this water can still flow when plain water would be frozen hard.", "Muối cản trở nước biến thành băng. Vì vậy nước này vẫn chảy được trong khi nước thường đã đông cứng.") },
    { icon: "🚲", title: t("Red like an old bike", "Đỏ như chiếc xe đạp cũ"), body: t("The water picks up iron from the rocks. Under the ice there is almost no oxygen. When the water leaks out, the iron meets oxygen in the air and rusts.", "Nước lấy sắt từ đá. Dưới lớp băng gần như không có khí oxygen (khí oxy). Khi nước rỉ ra ngoài, sắt gặp oxygen trong không khí và bị gỉ.") },
    { icon: "🦠", title: t("Life in the dark", "Sự sống trong bóng tối"), body: t("Tiny microbes live in that dark, salty water with no sunlight. They help us imagine life on icy worlds far away.", "Những vi sinh vật tí hon sống trong làn nước tối và mặn ấy mà không cần ánh nắng. Nhờ chúng, ta hình dung được sự sống ở những thế giới băng giá xa xôi.") },
  ],
  prove: [
    {
      question: t("You could keep all air away from the water of Blood Falls. What color would it be?", "Nếu giữ nước của Thác Máu không gặp chút không khí nào, nó sẽ có màu gì?"),
      choices: [t("Even redder than now", "Đỏ hơn cả bây giờ"), t("Green", "Xanh lục"), t("It would stay clear", "Nó vẫn trong")],
      correct: 2,
      why: t("Iron needs oxygen to rust. No air, no red.", "Sắt cần oxygen mới gỉ. Không có không khí thì không có màu đỏ."),
    },
    {
      question: t("Two cups go in the freezer: one plain water, one very salty. Which freezes first?", "Đặt hai cốc vào ngăn đá: một cốc nước thường, một cốc rất mặn. Cốc nào đông trước?"),
      choices: [t("The plain one", "Cốc nước thường"), t("The salty one", "Cốc nước mặn"), t("Both at the same time", "Cả hai cùng lúc")],
      correct: 0,
      why: t("Salty water must get much colder before it turns to ice.", "Nước mặn phải lạnh hơn nhiều mới đóng băng."),
    },
  ],
  badge: t("Glacier Detective", "Thám tử sông băng"),
  together: t("Fill two plastic cups halfway with water. Stir lots of salt into one. Leave both in the freezer and check every hour. Which stays runny?", "Rót nước vào nửa hai cốc nhựa. Khuấy thật nhiều muối vào một cốc. Để cả hai trong ngăn đá và xem lại mỗi giờ. Cốc nào vẫn lỏng?"),
  sources: [
    { title: "National Geographic: Blood Falls Explained", url: "https://www.nationalgeographic.com/science/article/blood-falls-antarctica-explained" },
    { title: "Frontiers in Astronomy and Space Sciences: Minerals of Blood Falls", url: "https://www.frontiersin.org/journals/astronomy-and-space-sciences/articles/10.3389/fspas.2022.843174/full" },
    { title: "Wikipedia: Blood Falls", url: "https://en.wikipedia.org/wiki/Blood_Falls" },
  ],
});
