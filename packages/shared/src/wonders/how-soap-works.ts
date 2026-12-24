import { defineWonder, t } from "../wonder.ts";

export const howSoapWorks = defineWonder({
  slug: "how-soap-works",
  color: "berry",
  icon: "🧼",
  title: t("The Great Oil Mix-Up", "Dầu và nước làm hòa"),
  hook: t("Oil and water won't stay together. Can you make them?", "Dầu và nước không chịu ở cùng nhau. Bạn làm chúng hòa nhau được không?"),
  guess: {
    question: t("You shake a jar of oil and water very hard, then put it down. What happens?", "Bạn lắc thật mạnh một lọ dầu và nước rồi đặt xuống. Điều gì xảy ra?"),
    choices: [t("They stay mixed for good", "Chúng hòa vào nhau mãi mãi"), t("They split apart again", "Chúng lại tách nhau ra"), t("The oil disappears", "Dầu biến mất")],
    correct: 1,
    why: t("Shaking only breaks the oil into beads. The beads soon join up and float to the top.", "Lắc chỉ làm dầu vỡ thành giọt nhỏ. Các giọt sớm gộp lại và nổi lên trên."),
  },
  lab: {
    engine: "mix",
    config: {
      vessel: "beaker",
      baseColor: "#EAF6FB",
      ingredients: [
        { icon: "💧", name: t("Water", "Nước") },
        { icon: "🧼", name: t("Soap", "Xà phòng") },
        { icon: "🌻", name: t("Oil", "Dầu ăn") },
        { icon: "🍋", name: t("Lots of lemon juice", "Thật nhiều nước chanh") },
        { icon: "💪", name: t("A good shake", "Lắc thật mạnh") },
      ],
      results: [
        { needs: [0, 2], name: t("The oil floats on top", "Dầu nổi lên trên"), effect: "calm", color: "#F2D16B" },
        { needs: [0, 2, 4], name: t("Tiny beads of oil, then two layers again", "Dầu vỡ thành giọt nhỏ rồi lại tách lớp"), effect: "swirl", color: "#F0DC96" },
        { needs: [0, 1, 4], name: t("A tower of foam", "Một núi bọt"), effect: "foam", color: "#FFFFFF" },
        { needs: [0, 1, 2], name: t("Still two layers. The soap needs help", "Vẫn hai lớp. Xà phòng cần bạn giúp"), effect: "calm", color: "#EBCB74" },
        { needs: [0, 1, 2, 4], name: t("Cloudy and mixed: soap holds the oil in the water", "Đục và hòa đều: xà phòng giữ dầu trong nước"), effect: "foam", color: "#FFF3C9" },
      ],
      otherwise: t("Nothing special yet. Add or remove one thing.", "Chưa có gì đặc biệt. Thử thêm hoặc bớt một thứ."),
    },
    missions: [
      { text: t("Make the oil float in its own layer", "Làm dầu nổi thành một lớp riêng"), goal: { kind: "result", index: 0 } },
      { text: t("Make a tower of foam with no oil in it", "Tạo một núi bọt không có dầu"), goal: { kind: "result", index: 2 } },
      { text: t("Make oil and water stay mixed", "Làm dầu và nước hòa vào nhau mà không tách ra"), goal: { kind: "result", index: 4 } },
    ],
    kids: [
      { text: t("Float the oil on top of the water", "Cho dầu nổi lên trên mặt nước"), goal: { kind: "result", index: 0 } },
      { text: t("Build a tall tower of foam", "Tạo một núi bọt thật to"), goal: { kind: "result", index: 2 } },
      { text: t("Mix oil and water so they stay mixed", "Trộn dầu với nước, đừng để tách ra"), goal: { kind: "result", index: 4 } },
    ],
    shots: [
      null,
      null,
      { added: [0, 1, 2, 4] },
      { added: [0, 1, 4] },
    ],
  },
  story: [
    { icon: "🙅", title: t("Not good friends", "Chẳng thích nhau"), body: t("Water bits cling tightly to each other and leave the oil out. Oil is lighter, so it floats on top.", "Các hạt nước bám chặt lấy nhau và bỏ dầu ra ngoài. Dầu nhẹ hơn nên nổi lên trên.") },
    { icon: "🤝", title: t("Soap holds both hands", "Xà phòng nắm tay cả hai"), body: t("A soap molecule has a head that loves water and a tail that loves oil. It can hold on to both at once.", "Mỗi phân tử xà phòng có cái đầu thích nước và cái đuôi thích dầu. Nó giữ được cả hai cùng lúc.") },
    { icon: "⚪", title: t("Tiny oil balls", "Những quả bóng dầu tí hon"), body: t("Shaking or rubbing breaks the oil into tiny drops. Soap wraps around each drop, so the drops can't easily join up again.", "Khi lắc hoặc chà xát, dầu vỡ thành giọt tí hon. Xà phòng bọc quanh từng giọt nên chúng khó gộp lại với nhau.") },
    { icon: "👐", title: t("Why you rub your hands", "Vì sao phải xoa tay"), body: t("Your hands have oil on them, and dirt and germs stick to it. Rub with soap for 20 seconds, then let the water carry it all away.", "Trên tay bạn có dầu, bụi bẩn và vi trùng bám vào đó. Hãy xoa xà phòng 20 giây rồi để nước cuốn tất cả đi.") },
  ],
  prove: [
    {
      question: t("A plate is greasy. What cleans it best?", "Chiếc đĩa dính đầy mỡ. Cách nào rửa sạch nhất?"),
      choices: [t("Water, soap and rubbing", "Nước, xà phòng và chà xát"), t("Lots and lots of plain water", "Thật nhiều nước lã"), t("Soap with no water at all", "Chỉ xà phòng, không cần nước")],
      correct: 0,
      why: t("Rubbing breaks up the grease, soap grabs it, and water carries it away.", "Chà xát làm mỡ vỡ ra, xà phòng giữ lấy mỡ, còn nước cuốn đi."),
    },
    {
      question: t("In a ball of oil wrapped in soap, where do the soap tails point?", "Khi xà phòng bọc quanh giọt dầu, đuôi xà phòng hướng vào đâu?"),
      choices: [t("Out into the water", "Ra ngoài nước"), t("Up to the sky", "Lên trời"), t("Into the oil", "Vào trong dầu")],
      correct: 2,
      why: t("The tails love oil. The heads stay outside and touch the water.", "Đuôi thích dầu. Đầu ở bên ngoài và chạm vào nước."),
    },
  ],
  badge: t("Soap Scientist", "Nhà khoa học xà phòng"),
  together: t("Put water and a spoon of cooking oil in a bottle. Close the lid tightly and shake. Then add dish soap and shake again. Which one splits faster?", "Cho nước và một thìa dầu ăn vào chai. Vặn chặt nắp rồi lắc. Sau đó thêm nước rửa bát và lắc lại. Lần nào tách lớp nhanh hơn?"),
  sources: [
    { title: "Scientific American: Mix It Up with Oil and Water", url: "https://www.scientificamerican.com/article/mix-it-up-with-oil-and-water/" },
    { title: "TeachEngineering, University of South Florida: Surfactants", url: "https://www.teachengineering.org/activities/usf_surfactants_act2" },
    { title: "Wikipedia: Soap", url: "https://en.wikipedia.org/wiki/Soap" },
  ],
});
