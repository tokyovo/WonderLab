import { defineWonder, t } from "../wonder.ts";

export const vietnameseWaterPuppetry = defineWonder({
  slug: "vietnamese-water-puppetry",
  color: "berry",
  icon: "🎭",
  title: t("The Hidden Pole", "Cây sào bí mật"),
  hook: t("Stand behind the bamboo screen and make a wooden puppet dance.", "Đứng sau mành tre và điều khiển con rối gỗ nhảy múa."),
  guess: {
    question: t("You hold a long pole under the water. Your front hand moves 10 cm. How far can the puppet at the far end swing?", "Bạn cầm cây sào dài dưới nước. Tay trước đẩy 10 cm. Con rối ở đầu kia có thể quay đi bao xa?"),
    choices: [t("Exactly 10 cm", "Đúng 10 cm như tay bạn"), t("A meter or more", "Một mét hoặc hơn"), t("Only 1 cm", "Chỉ 1 cm")],
    correct: 1,
    why: t("A long pole is a lever. It can turn a small move of the hand into a big move of the puppet.", "Cây sào dài là một đòn bẩy. Nó biến cử động nhỏ của tay thành cử động lớn của con rối."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "puppet",
      icon: "🎭",
      sliders: [
        { name: t("Front hand moves", "Tay trước đẩy"), icon: "✋", unit: "cm", min: 5, max: 30, step: 5, start: 10 },
        { name: t("Length of the pole", "Chiều dài cây sào"), icon: "🎋", unit: "m", min: 2, max: 4, step: 0.5, start: 3 },
        { name: t("Space between hands", "Khoảng cách hai tay"), icon: "↔️", unit: "cm", min: 10, max: 100, step: 10, start: 80 },
      ],
      formula: { kind: "product", base: 100, factors: [1, 1, -1] },
      output: { name: t("Puppet swings", "Con rối quay đi"), unit: "cm", digits: 0 },
      bands: [
        { below: 100, name: t("The puppet hardly moves", "Con rối chỉ nhúc nhích"), mood: "low" },
        { below: 201, name: t("The puppet dances!", "Con rối nhảy múa!"), mood: "good" },
        { below: null, name: t("Too wild! Water splashes everywhere", "Mạnh quá! Nước bắn tung tóe"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make the puppet dance", "Làm cho con rối nhảy múa"), goal: { kind: "band", index: 1 } },
      { text: t("Make it dance with the shortest pole, 2 m", "Làm con rối nhảy múa bằng cây sào ngắn nhất, 2 m"), goal: { kind: "band", index: 1, where: [{ slider: 1, max: 2 }] } },
      { text: t("Make it dance while your hand moves just 5 cm", "Làm con rối nhảy múa khi tay chỉ đẩy 5 cm"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 5 }] } },
    ],
    kids: [
      { text: t("Make the puppet dance", "Cho chú rối nhảy múa nào"), goal: { kind: "band", index: 1 } },
      { text: t("Swing it so wildly that water splashes", "Quay thật mạnh cho nước bắn tung tóe"), goal: { kind: "band", index: 2 } },
      { text: t("Move your hand a little. Make it dance", "Tay chỉ đẩy nhẹ mà rối vẫn múa"), goal: { kind: "band", index: 1, where: [{ slider: 0, max: 10 }] } },
    ],
    shots: [
      { values: [20, 4, 50] },
      { values: [20, 3, 20] },
      null,
      null,
    ],
  },
  story: [
    { icon: "🎋", title: t("A lever under the pond", "Đòn bẩy dưới mặt ao"), body: t("The back hand holds the pole still and the front hand pushes. The far end swings much farther than the hands. Simple puppets use poles about 3 or 4 meters long.", "Tay sau giữ yên cây sào, tay trước đẩy. Đầu sào bên kia quay đi xa hơn tay nhiều lần. Những con rối đơn giản dùng sào dài khoảng 3 đến 4 mét.") },
    { icon: "💪", title: t("Nothing is free", "Được cái này, mất cái kia"), body: t("Hands close together make a bigger swing, but the push gets harder. With hands far apart, it is easier but the puppet moves less. Our lab is a simple model.", "Hai tay gần nhau thì con rối quay xa hơn, nhưng phải đẩy nặng hơn. Hai tay xa nhau thì nhẹ hơn, nhưng con rối đi được ít hơn. Trò chơi này chỉ là mô hình đơn giản.") },
    { icon: "🪵", title: t("The water carries it", "Nước đỡ con rối"), body: t("Puppets are carved from light wood, often fig, and sit on a float. The water holds them up, so the puppeteer can use the pole for steering.", "Con rối được tạc từ gỗ nhẹ, thường là gỗ sung, và gắn trên một đế nổi. Nước nâng con rối lên, nên người điều khiển chỉ cần dùng sào để lái.") },
    { icon: "🫣", title: t("Muddy water keeps secrets", "Nước đục giữ bí mật"), body: t("Puppeteers stand in water up to the waist, behind a bamboo screen. The cloudy pond hides poles and strings. All you see is a puppet that seems alive.", "Các nghệ nhân đứng dưới nước tới thắt lưng, sau tấm mành tre. Nước ao đục che hết sào và dây. Bạn chỉ thấy con rối như đang sống.") },
  ],
  prove: [
    {
      question: t("The puppet moves too little. Your hands can't move any farther. What helps?", "Con rối đi ít quá mà tay bạn không đẩy xa hơn được nữa. Cách nào giúp được?"),
      choices: [t("Put your hands closer together", "Để hai tay gần nhau hơn"), t("Use a shorter pole", "Dùng sào ngắn hơn"), t("Paint the puppet a brighter color", "Sơn con rối màu sặc sỡ hơn")],
      correct: 0,
      why: t("Hands closer together make the far end swing more.", "Hai tay càng gần nhau, đầu sào bên kia quay đi càng xa."),
    },
    {
      question: t("Why don't people on the bank see the pole?", "Vì sao người ngồi trên bờ không thấy cây sào?"),
      choices: [t("The pole is made of glass", "Cây sào làm bằng thủy tinh"), t("There is no pole", "Không hề có cây sào"), t("Cloudy water hides it", "Nước đục che mất nó")],
      correct: 2,
      why: t("Light can't travel far through muddy water, so what is below stays secret.", "Ánh sáng không đi xa được trong nước đục, nên thứ bên dưới được giấu kín."),
    },
  ],
  badge: t("Puppet Master", "Nghệ nhân rối nước"),
  together: t("Lay a broom flat on the floor. Hold the end of the handle still with one hand and push with the other. Watch how far the brush swings.", "Đặt cây chổi nằm trên sàn. Một tay giữ yên đầu cán, tay kia đẩy nhẹ. Xem đầu chổi quét đi bao xa."),
  sources: [
    { title: "World Encyclopedia of Puppetry Arts: Water Puppets", url: "https://wepa.unima.org/en/water-puppets/" },
    { title: "World Encyclopedia of Puppetry Arts: Vietnam", url: "https://wepa.unima.org/en/vietnam/" },
    { title: "Wikipedia: Lever", url: "https://en.wikipedia.org/wiki/Lever" },
    { title: "Vietnam Tourism: All about Vietnamese water puppets", url: "https://vietnam.travel/things-to-do/vietnam-water-puppets/" },
  ],
});
