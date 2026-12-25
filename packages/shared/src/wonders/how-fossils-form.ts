import { defineWonder, t } from "../wonder.ts";

export const howFossilsForm = defineWonder({
  slug: "how-fossils-form",
  color: "earth",
  icon: "🦴",
  title: t("Bones Into Stone", "Xương hóa thành đá"),
  hook: t("Tell the story of one dinosaur, from muddy river to museum.", "Kể lại chuyện một chú khủng long, từ bờ sông bùn đến bảo tàng."),
  guess: {
    question: t("You touch a dinosaur bone fossil. What are you mostly touching?", "Bạn chạm vào hóa thạch xương khủng long. Bạn đang chạm vào thứ gì là chính?"),
    choices: [t("Stone minerals", "Khoáng chất như đá"), t("Soft old skin", "Lớp da cũ mềm"), t("Dried mud and glue", "Bùn khô và keo dán")],
    correct: 0,
    why: t("Water left minerals inside the bone, little by little, until it became heavy and stony.", "Nước để lại khoáng chất trong xương, từng chút một, đến khi xương nặng và cứng như đá."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Long, long ago", "Rất lâu về trước"),
      last: t("Today", "Ngày nay"),
      items: [
        { icon: "🦕", name: t("A dinosaur dies by a river", "Khủng long chết bên sông"), note: t("Near water there is plenty of mud.", "Gần nước thì có rất nhiều bùn.") },
        { icon: "🦴", name: t("Soft parts rot away", "Phần mềm phân hủy"), note: t("Bones and teeth last longer.", "Xương và răng bền hơn.") },
        { icon: "🟤", name: t("Mud covers the bones", "Bùn phủ kín xương"), note: t("Hidden from air and hungry animals.", "Tránh được không khí và thú đói.") },
        { icon: "💧", name: t("Water leaves minerals in the bones", "Nước để khoáng chất lại trong xương"), note: t("Deep under new layers, bone turns stony.", "Sâu dưới nhiều lớp đất, xương hóa đá.") },
        { icon: "⛰️", name: t("The land is pushed up", "Mặt đất được nâng lên"), note: t("Deep rock rises toward the surface.", "Đá ở sâu lên gần mặt đất.") },
        { icon: "🌬️", name: t("Rain and wind uncover the fossil", "Mưa gió làm lộ hóa thạch"), note: t("Now someone can spot it!", "Giờ thì có người nhìn thấy rồi!") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Tell the whole story in order", "Kể trọn câu chuyện theo thứ tự"), goal: { kind: "all" } },
      { text: t("Get it all right in 2 checks or fewer", "Xếp đúng hết trong tối đa 2 lần kiểm tra"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Put 2 parts of the story in place", "Đặt đúng 2 đoạn của câu chuyện"), goal: { kind: "right", count: 2 } },
      { text: t("Get 4 parts of the story right", "Xếp đúng 4 đoạn của câu chuyện"), goal: { kind: "right", count: 4 } },
      { text: t("Tell the bone's whole story", "Kể trọn câu chuyện của khúc xương"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, 2, 3, null, null], checks: 1 },
      null,
      { slots: [0, 1, 2, 3, 4, null], checks: 1 },
    ],
  },
  story: [
    { icon: "🍀", title: t("Fossils are lucky", "Hóa thạch rất may mắn"), body: t("Most living things rot away and leave nothing. To become a fossil, bones must be buried fast, before they fall apart. That is why mud, sand and water matter so much.", "Hầu hết sinh vật phân hủy hết, chẳng để lại gì. Muốn thành hóa thạch, xương phải được vùi nhanh trước khi rã ra. Vì thế bùn, cát và nước rất quan trọng.") },
    { icon: "💧", title: t("Water, the slow builder", "Nước, người thợ chậm rãi"), body: t("Bones are full of tiny holes. Water in the ground trickles in and leaves minerals there. It can take thousands or even millions of years. The shape stays, but the bone becomes stony.", "Xương có rất nhiều lỗ nhỏ. Nước ngầm thấm vào và để khoáng chất lại. Việc này có thể mất hàng nghìn, thậm chí hàng triệu năm. Hình dáng còn nguyên, nhưng xương đã hóa đá.") },
    { icon: "🐾", title: t("Not only bones", "Không chỉ có xương"), body: t("Footprints, nests, leaves and even poop can be fossils! A shell may dissolve and leave a hole in its shape. When minerals fill the hole, they make a stone copy.", "Dấu chân, tổ, lá cây và cả phân cũng có thể thành hóa thạch! Vỏ sò có khi tan mất, để lại lỗ trống đúng hình nó. Khoáng chất lấp vào sẽ tạo ra bản sao bằng đá.") },
    { icon: "🌊", title: t("Sea animals on a mountain", "Sinh vật biển trên núi"), body: t("Around 99 of every 100 fossils come from sea animals. Some are now high in the mountains, because the old sea floor was lifted up. The Đồng Văn stone plateau in Vietnam has very old ones.", "Cứ 100 hóa thạch thì khoảng 99 là của sinh vật biển. Có những hóa thạch nay nằm trên núi cao, vì đáy biển xưa đã được nâng lên. Cao nguyên đá Đồng Văn có những hóa thạch rất cổ.") },
  ],
  prove: [
    {
      question: t("Which animal has the best chance of becoming a fossil?", "Con vật nào dễ trở thành hóa thạch nhất?"),
      choices: [t("A butterfly on a windy hill", "Con bướm trên đồi lộng gió"), t("A clam buried in sea mud", "Con trai bị vùi trong bùn biển"), t("A slug on a mountaintop", "Con sên trần trên đỉnh núi")],
      correct: 1,
      why: t("It has a hard shell, and mud covers it quickly. That is the lucky mix.", "Nó có vỏ cứng và được bùn phủ nhanh. Đó là sự kết hợp may mắn."),
    },
    {
      question: t("You find a fossil lying on the ground. What brought it up from the deep?", "Bạn thấy hóa thạch nằm trên mặt đất. Điều gì đưa nó từ dưới sâu lên?"),
      choices: [t("It crawled out", "Nó tự bò ra"), t("The Moon pulled it up like a magnet", "Mặt Trăng hút nó lên như nam châm"), t("The land rose and rock wore away", "Đất nâng lên, rồi đá bị bào mòn")],
      correct: 2,
      why: t("First the rock is lifted. Then rain and wind take off the layers on top.", "Trước tiên đá được nâng lên. Sau đó mưa gió bóc dần các lớp bên trên."),
    },
  ],
  badge: t("Fossil Hunter", "Thợ săn hóa thạch"),
  together: t("Press a shell or a leaf into soft clay, then lift it off. You made a mold! Fill it with another color of clay and peel it out. That is a cast. Swap and guess what each one was.", "Ấn vỏ sò hoặc chiếc lá vào đất nặn mềm rồi nhấc ra. Bạn đã có khuôn! Lấp đất nặn màu khác vào rồi gỡ ra, đó là bản đúc. Đổi cho nhau và đoán xem đó là vật gì."),
  sources: [
    { title: "Natural History Museum, London: How are dinosaur fossils formed?", url: "https://www.nhm.ac.uk/discover/how-are-fossils-formed.html" },
    { title: "Australian Museum: How do fossils form?", url: "https://australian.museum/learn/australia-over-time/fossils/how-do-fossils-form/" },
    { title: "British Geological Survey: Fossils", url: "https://www.bgs.ac.uk/discovering-geology/fossils-and-geological-time/fossils/" },
    { title: "UC Museum of Paleontology: Permineralization", url: "https://ucmp.berkeley.edu/paleo/fossilsarchive/permin.html" },
    { title: "Wikipedia: Taphonomy", url: "https://en.wikipedia.org/wiki/Taphonomy" },
    { title: "Wikipedia: Signor–Lipps effect", url: "https://en.wikipedia.org/wiki/Signor%E2%80%93Lipps_effect" },
    { title: "Wikipedia: Fossil", url: "https://en.wikipedia.org/wiki/Fossil" },
    { title: "Wikipedia: Đồng Văn Karst Plateau Geopark", url: "https://en.wikipedia.org/wiki/Dong_Van_Karst_Plateau_Geopark" },
    { title: "Tiền Phong: Phát hiện hóa thạch sinh vật biển trên Cao nguyên đá Đồng Văn", url: "https://tienphong.vn/phat-hien-hoa-thach-sinh-vat-bien-co-dai-tren-cao-nguyen-da-dong-van-post1900347.tpo" },
    { title: "Tạp chí Địa chất: Trầm tích Cambri vùng Đồng Văn, Hà Giang", url: "https://vjol.info.vn/tapchidiachat/article/download/135085/111000" },
  ],
});
