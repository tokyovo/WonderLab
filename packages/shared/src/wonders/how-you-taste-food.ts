import { defineWonder, t } from "../wonder.ts";

export const howYouTasteFood = defineWonder({
  slug: "how-you-taste-food",
  color: "ember",
  icon: "👅",
  title: t("The Flavor Team", "Biệt đội hương vị"),
  hook: t("Your tongue gets all the credit. Find its secret helpers.", "Ai cũng khen lưỡi nếm giỏi. Hãy tìm những trợ thủ bí mật của nó."),
  guess: {
    question: t("You pinch your nose and chew a piece of orange. What can you still taste?", "Bạn bịt mũi rồi nhai một múi cam. Bạn còn nếm được gì?"),
    choices: [t("Mostly sweet and sour", "Chủ yếu là ngọt và chua"), t("Nothing at all", "Không thấy gì cả"), t("The same orange as always", "Vẫn y như múi cam mọi khi")],
    correct: 0,
    why: t("Your tongue finds sweet and sour. The “orange” part is mostly smell, and it needs your nose.", "Lưỡi nhận ra ngọt và chua. Còn cái “chất cam” phần lớn là mùi, phải nhờ đến mũi."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Tongue: taste", "Lưỡi: vị"), t("Nose: smell", "Mũi: mùi"), t("Feeling nerves", "Dây thần kinh cảm giác")],
      items: [
        { icon: "🍬", name: t("The sweet of sugar", "Vị ngọt của đường"), note: t("Sweet is one of the five basic tastes.", "Ngọt là một trong năm vị cơ bản."), bin: 0 },
        { icon: "🍫", name: t("What makes chocolate chocolatey", "Cái “chất sô-cô-la” của sô-cô-la"), note: t("Without smell, it is hard to tell it's chocolate.", "Không có mùi, khó mà biết đó là sô-cô-la."), bin: 1 },
        { icon: "🌶️", name: t("The burn of a chili", "Cái cay của ớt"), note: t("A nerve that notices heat gets tricked!", "Dây thần kinh báo nóng bị đánh lừa!"), bin: 2 },
        { icon: "🍜", name: t("The savory of chicken broth", "Vị ngọt thịt của nước dùng gà"), note: t("This taste is called umami.", "Vị này tên là umami."), bin: 0 },
        { icon: "🌿", name: t("The cool of mint", "Cái mát của bạc hà"), note: t("Nothing got colder. Your nerves only feel it so.", "Chẳng có gì lạnh đi. Chỉ là dây thần kinh thấy thế."), bin: 2 },
        { icon: "🍊", name: t("What makes an orange orangey", "Cái “chất cam” của quả cam"), note: t("The smell floats up from your mouth to your nose.", "Mùi bay từ miệng lên mũi."), bin: 1 },
      ],
    },
    missions: [
      { text: t("Send at least 4 cards to the right helper", "Đưa ít nhất 4 thẻ về đúng trợ thủ"), goal: { kind: "right", count: 4 } },
      { text: t("Sort all 6 cards", "Xếp đúng cả 6 thẻ"), goal: { kind: "all" } },
      { text: t("Sort all 6 with only one check", "Xếp đúng cả 6 chỉ với một lần kiểm tra"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Send 2 foods to the right helper", "Đưa 2 món đến đúng bạn giúp việc"), goal: { kind: "right", count: 2 } },
      { text: t("Match 4 cards with their helper", "Ghép đúng 4 thẻ với bạn giúp việc"), goal: { kind: "right", count: 4 } },
      { text: t("Match them all. Mint is tricky!", "Ghép đúng hết. Coi chừng bạc hà nhé!"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      null,
      { slots: [null, 1, null, null, null, 1], checks: 1 },
      { slots: [null, null, 2, null, 2, null], checks: 1 },
    ],
  },
  story: [
    { icon: "👅", title: t("Five tastes", "Năm vị"), body: t("Taste buds on your tongue, the roof of your mouth and your throat spot five basic tastes: sweet, sour, salty, bitter and savory umami.", "Các nụ vị giác trên lưỡi, vòm miệng và cổ họng nhận ra năm vị cơ bản: ngọt, chua, mặn, đắng và umami, tức vị ngọt thịt.") },
    { icon: "🗺️", title: t("The tongue map is a myth", "Bản đồ lưỡi là sai"), body: t("Old books show sweet at the tip and bitter at the back. Not true! Every part of the tongue that has taste buds can notice all five tastes.", "Sách cũ vẽ vị ngọt ở đầu lưỡi, vị đắng ở cuối lưỡi. Không đúng đâu! Chỗ nào trên lưỡi có nụ vị giác thì chỗ đó nhận ra được cả năm vị.") },
    { icon: "👃", title: t("The back door to your nose", "Cửa sau dẫn lên mũi"), body: t("When you chew, smells float up a passage at the back of your throat into your nose. A blocked nose shuts that way, so food seems dull when you have a cold.", "Khi bạn nhai, mùi thức ăn bay qua lối thông phía sau họng lên mũi. Mũi nghẹt thì lối đó bị chặn. Vì vậy lúc bị cảm, bạn ăn gì cũng thấy nhạt.") },
    { icon: "🌶️", title: t("Chili is not a taste", "Cay không phải là vị"), body: t("Chili wakes up nerves that warn of heat, so your brain shouts “hot!” Mint wakes up nerves that notice cool. Your brain mixes it all into one flavor.", "Ớt đánh thức dây thần kinh chuyên báo nóng, nên não kêu lên “nóng quá!”. Bạc hà đánh thức dây thần kinh báo mát. Não trộn tất cả thành hương vị món ăn.") },
  ],
  prove: [
    {
      question: t("Which part of your tongue can notice something sweet?", "Phần nào của lưỡi nhận ra được vị ngọt?"),
      choices: [t("Only the tip", "Chỉ đầu lưỡi"), t("Only the left and right sides", "Chỉ hai bên trái và phải"), t("Any part with taste buds", "Mọi chỗ có nụ vị giác")],
      correct: 2,
      why: t("The map with one zone for each taste is a mistake that was copied for years.", "Tấm bản đồ chia lưỡi theo từng vị là một nhầm lẫn bị chép lại suốt nhiều năm."),
    },
    {
      question: t("You have a cold and soup seems dull. What is the most likely reason?", "Bạn bị cảm và thấy canh nhạt nhẽo. Lý do dễ xảy ra nhất là gì?"),
      choices: [t("Your taste buds fell off", "Nụ vị giác rụng mất rồi"), t("Smells can't get up to your nose", "Mùi không lên tới mũi được"), t("Soup loses its salt near sick people", "Canh mất muối khi ở gần người ốm")],
      correct: 1,
      why: t("Your tongue still works. The blocked nose is missing its part of the flavor.", "Lưỡi vẫn làm việc. Chỉ là chiếc mũi nghẹt bỏ lỡ phần hương thơm."),
    },
  ],
  badge: t("Flavor Detective", "Thám tử hương vị"),
  together: t("Take turns with eyes closed and nose gently pinched. Sit down and chew a small, soft piece of fruit your family eats often. Guess the fruit, then let go of your nose. What pops up?", "Lần lượt từng người nhắm mắt, bịt nhẹ mũi. Ngồi yên và nhai một miếng nhỏ loại quả mềm mà nhà mình hay ăn. Đoán xem quả gì, rồi thả tay khỏi mũi. Điều gì bỗng hiện ra?"),
  sources: [
    { title: "NIDCD (NIH): Taste Disorders", url: "https://www.nidcd.nih.gov/health/taste-disorders" },
    { title: "NIDCD (NIH): Smell Disorders", url: "https://www.nidcd.nih.gov/health/smell-disorders" },
    { title: "McGill University: The Tongue Map Trap", url: "https://www.mcgill.ca/oss/node/11820" },
    { title: "Nobel Prize 2021: Sensors for temperature and touch", url: "https://www.nobelprize.org/prizes/medicine/2021/press-release/" },
    { title: "Wikipedia: Taste bud", url: "https://en.wikipedia.org/wiki/Taste_bud" },
  ],
});
