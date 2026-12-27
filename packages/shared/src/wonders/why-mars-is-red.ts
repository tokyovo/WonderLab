import { defineWonder, t } from "../wonder.ts";

export const whyMarsIsRed = defineWonder({
  slug: "why-mars-is-red",
  color: "ember",
  icon: "🔴",
  title: t("Paint a Planet Red", "Nhuộm đỏ một hành tinh"),
  hook: t("Start with gray rock. Can you turn it into Mars?", "Bắt đầu từ đá xám. Bạn có biến nó thành Sao Hỏa được không?"),
  guess: {
    question: t("A rover drills into a rock on red Mars. What color is the powder that comes out?", "Xe tự hành khoan vào một tảng đá trên Sao Hỏa đỏ rực. Bột đá chui ra có màu gì?"),
    choices: [t("Bright red", "Đỏ tươi"), t("Rusty orange", "Cam như gỉ sắt"), t("Gray", "Xám")],
    correct: 2,
    why: t("Many Mars rocks are gray inside. The red is mostly a thin coat of dust on top.", "Nhiều tảng đá Sao Hỏa có ruột màu xám. Màu đỏ phần lớn chỉ là lớp bụi mỏng bên ngoài."),
  },
  lab: {
    engine: "mix",
    config: {
      vessel: "ground",
      baseColor: "#4A4E57",
      ingredients: [
        { icon: "🪨", name: t("Gray rock with iron", "Đá xám chứa sắt") },
        { icon: "🫧", name: t("Oxygen", "Khí oxygen") },
        { icon: "🌬️", name: t("Wind", "Gió") },
        { icon: "🌋", name: t("Hot lava", "Dung nham nóng") },
        { icon: "💧", name: t("Cool water", "Nước mát") },
        { icon: "🔩", name: t("Rover drill", "Mũi khoan của xe tự hành") },
      ],
      results: [
        { needs: [0], name: t("Plain gray rock", "Đá xám bình thường"), effect: "calm", color: "#6C7079" },
        { needs: [0, 1], name: t("A little rust, very slowly", "Gỉ một chút, rất chậm"), effect: "calm", color: "#80685F" },
        { needs: [0, 1, 4], name: t("Rust! The rock turns red-brown", "Gỉ sắt! Đá chuyển màu nâu đỏ"), effect: "harden", color: "#A5482B" },
        { needs: [0, 1, 2, 4], name: t("Red dust covers the whole planet", "Bụi đỏ phủ khắp hành tinh"), effect: "swirl", color: "#C1552F" },
        { needs: [0, 2], name: t("Gray dust blows around", "Bụi xám bay khắp nơi"), effect: "swirl", color: "#85888F" },
        { needs: [0, 5], name: t("Gray powder", "Bột đá màu xám"), effect: "burst", color: "#8D9199" },
        { needs: [0, 1, 4, 5], name: t("Rust outside, gray inside", "Ngoài gỉ đỏ, trong màu xám"), effect: "burst", color: "#8D9199" },
        { needs: [0, 1, 2, 4, 5], name: t("Red planet, with gray hiding below", "Hành tinh đỏ, màu xám nấp bên dưới"), effect: "burst", color: "#8D9199" },
      ],
      otherwise: t("That doesn't make Mars. Try another mix.", "Chưa ra Sao Hỏa. Thử cách trộn khác nhé."),
    },
    missions: [
      { text: t("Make the gray rock rust", "Làm cho đá xám bị gỉ đỏ"), goal: { kind: "result", index: 2 } },
      { text: t("Spread red dust over the whole planet", "Phủ bụi đỏ khắp hành tinh"), goal: { kind: "result", index: 3 } },
      { text: t("Keep the planet red, but find the color hiding below", "Giữ hành tinh màu đỏ, nhưng tìm ra màu nấp bên dưới"), goal: { kind: "result", index: 7 } },
    ],
    kids: [
      { text: t("Turn the gray rock rusty red", "Làm hòn đá xám gỉ đỏ lên"), goal: { kind: "result", index: 2 } },
      { text: t("Blow red dust over the whole planet", "Thổi bụi đỏ phủ khắp hành tinh"), goal: { kind: "result", index: 3 } },
      { text: t("Drill a rusty rock. What color is inside?", "Khoan hòn đá gỉ xem bên trong màu gì"), goal: { kind: "result", index: 6 } },
    ],
    shots: [
      null,
      { added: [0, 1, 2, 4] },
      { added: [0, 1, 4, 5] },
      null,
    ],
  },
  story: [
    { icon: "🔩", title: t("Like an old nail", "Giống chiếc đinh cũ"), body: t("Mars rocks have iron in them. Long ago some of that iron joined with oxygen and turned to rust, the same stuff you see on an old nail.", "Đá Sao Hỏa có chứa sắt. Từ rất lâu, một phần sắt ấy kết hợp với oxygen và biến thành gỉ, giống lớp gỉ trên chiếc đinh cũ.") },
    { icon: "🌪️", title: t("Dust that travels", "Bụi đi khắp nơi"), body: t("The rust broke into dust finer than flour. Wind carries it everywhere. Some dust storms grow until they wrap around the whole planet.", "Lớp gỉ vỡ vụn thành bụi mịn hơn bột mì. Gió mang bụi đi khắp nơi. Có trận bão bụi lớn đến mức bao trùm cả hành tinh.") },
    { icon: "🍰", title: t("Red icing, gray cake", "Kem đỏ, bánh xám"), body: t("In 2013 the Curiosity rover drilled into a Mars rock. Out came gray powder. The red is like a thin layer of icing on a gray cake.", "Năm 2013, xe tự hành Curiosity khoan vào một tảng đá trên Sao Hỏa. Bột đá chui ra có màu xám. Màu đỏ giống như lớp kem mỏng phủ trên chiếc bánh xám.") },
    { icon: "🔍", title: t("Still a mystery", "Vẫn còn bí ẩn"), body: t("How wet was Mars when it rusted? A 2025 study says the dust looks like rust that forms in cool water. Other scientists want to test real Mars dust first.", "Khi bị gỉ, Sao Hỏa ướt đến mức nào? Một nghiên cứu năm 2025 cho rằng bụi ở đó giống loại gỉ sinh ra trong nước mát. Các nhà khoa học khác muốn thử bụi thật trước đã.") },
  ],
  prove: [
    {
      question: t("You have three iron nails. Which one rusts fastest?", "Bạn có ba chiếc đinh sắt. Chiếc nào gỉ nhanh nhất?"),
      choices: [t("The one on a wet cloth", "Chiếc đặt trên khăn ướt"), t("The one in a dry box", "Chiếc cất trong hộp khô"), t("The one covered in oil", "Chiếc được bôi kín dầu")],
      correct: 0,
      why: t("Water and oxygen together make iron rust quickly. Oil and dry air slow it down.", "Có cả nước và oxygen thì sắt gỉ nhanh. Dầu và không khí khô làm chậm lại."),
    },
    {
      question: t("The rocks are gray inside. So why does all of Mars look red?", "Đá bên trong màu xám. Vậy sao cả Sao Hỏa trông đỏ?"),
      choices: [t("Red light shines from the Sun", "Mặt Trời chiếu ánh sáng đỏ"), t("Wind spread red dust on top", "Gió rải bụi đỏ lên trên"), t("Its ground is burning hot", "Mặt đất nóng như lửa")],
      correct: 1,
      why: t("A thin coat of dust is enough to color a planet. Mars is really very cold.", "Chỉ một lớp bụi mỏng là đủ đổi màu cả hành tinh. Thật ra Sao Hỏa rất lạnh."),
    },
  ],
  badge: t("Red Planet Painter", "Họa sĩ hành tinh đỏ"),
  together: t("With a grown-up, put one iron nail on a wet cloth and one on a dry cloth. Look again in three days. Which one is turning into Mars?", "Cùng người lớn đặt một chiếc đinh sắt trên khăn ướt và một chiếc trên khăn khô. Ba ngày sau xem lại. Chiếc nào đang hóa thành Sao Hỏa?"),
  togetherGrownUp: t("Put one iron nail on a wet cloth and one on a dry cloth, out of reach of small children. Look again in three days. Which one is turning into Mars?", "Đặt một chiếc đinh sắt trên khăn ướt và một chiếc trên khăn khô, xa tầm tay trẻ nhỏ. Ba ngày sau xem lại. Chiếc nào đang hóa thành Sao Hỏa?"),
  sources: [
    { title: "NASA Space Place: All About Mars", url: "https://spaceplace.nasa.gov/all-about-mars/en/" },
    { title: "ESA: Have we been wrong about why Mars is red?", url: "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express/Have_we_been_wrong_about_why_Mars_is_red" },
    { title: "NASA: First Curiosity Drilling Sample in the Scoop", url: "https://science.nasa.gov/photojournal/first-curiosity-drilling-sample-in-the-scoop/" },
  ],
});
