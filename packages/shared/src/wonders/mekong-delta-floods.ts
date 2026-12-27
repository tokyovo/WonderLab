import { defineWonder, t } from "../wonder.ts";

export const mekongDeltaFloods = defineWonder({
  slug: "mekong-delta-floods",
  color: "earth",
  icon: "🌾",
  title: t("Flood Keeper", "Người giữ mùa nước nổi"),
  hook: t("Can you make a flood that farmers are happy to see?", "Bạn có tạo được mùa lũ khiến bà con nông dân vui không?"),
  guess: {
    question: t("One year, almost no flood comes to the Mekong Delta. What happens?", "Có năm lũ gần như không về đồng bằng sông Cửu Long. Chuyện gì xảy ra?"),
    choices: [t("Fewer fish and less rich mud", "Cá và phù sa đều ít đi"), t("Everyone has a better year", "Ai cũng được mùa hơn"), t("The rice grows twice as fast", "Lúa lớn nhanh gấp đôi mọi năm")],
    correct: 0,
    why: t("The yearly flood carries fish and rich mud into the fields. A year without it is a poor year for both.", "Lũ hằng năm đưa cá và phù sa vào đồng ruộng. Năm nào lũ không về thì thiếu cả hai."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "river",
      icon: "🐟",
      sliders: [
        { name: t("Rain upstream", "Mưa ở thượng nguồn"), icon: "🌧️", unit: "/10", min: 0, max: 10, step: 1, start: 2 },
        { name: t("Sea tide", "Thủy triều"), icon: "🌊", unit: "/5", min: 0, max: 5, step: 1, start: 1 },
        { name: t("Wetlands and open fields", "Đồng trống và đất ngập nước"), icon: "🪷", unit: "/10", min: 0, max: 10, step: 1, start: 5 },
      ],
      formula: { kind: "sum", base: 2, factors: [0.3, 0.1, -0.1] },
      output: { name: t("River level", "Mực nước sông"), unit: "m", digits: 1 },
      bands: [
        { below: 3.5, name: t("Small flood: few fish, little mud", "Lũ nhỏ: ít cá, ít phù sa"), mood: "low" },
        { below: 4.5, name: t("Good flood: fish and rich mud arrive", "Lũ đẹp: cá và phù sa về đồng"), mood: "good" },
        { below: null, name: t("Dangerous flood: homes are at risk", "Lũ lớn: nhà cửa gặp nguy hiểm"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Bring fish and rich mud to the fields", "Đưa cá và phù sa về đồng"), goal: { kind: "band", index: 1 } },
      { text: t("Make a good flood when the tide is at its highest", "Tạo lũ đẹp khi thủy triều cao nhất"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 5 }] } },
      { text: t("Rain is at 10. Keep the flood good, not dangerous", "Mưa ở mức 10. Giữ cho lũ vẫn đẹp, không nguy hiểm"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 10 }] } },
    ],
    kids: [
      { text: t("Bring fish and mud to the fields", "Mời cá và phù sa về đồng"), goal: { kind: "band", index: 1 } },
      { text: t("Raise the tide. Keep the flood good", "Cho thủy triều lên cao mà lũ vẫn đẹp"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 4 }] } },
      { text: t("Pour down heavy rain. Keep the flood good", "Đổ mưa thật to mà lũ vẫn đẹp"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 9 }] } },
    ],
    shots: [
      null,
      { values: [7, 1, 3] },
      { values: [9, 5, 2] },
      { values: [9, 3, 10] },
    ],
  },
  story: [
    { icon: "🌧️", title: t("Rain from far away", "Mưa từ nơi xa"), body: t("In the rainy season, rain falls on many countries along the Mekong. All that water flows down to the low, flat delta in southern Vietnam and spreads out.", "Vào mùa mưa, mưa rơi xuống nhiều quốc gia dọc sông Mê Công. Nước dồn về đồng bằng sông Cửu Long thấp và phẳng, rồi tràn ra khắp nơi.") },
    { icon: "🐟", title: t("A flood with gifts", "Mùa lũ mang quà"), body: t("The water brings fish and soft, rich mud that feeds the rice. A flood that is not too small and not too big does more good than harm.", "Nước về mang theo cá và phù sa màu mỡ nuôi cây lúa. Lũ không quá nhỏ cũng không quá lớn thì lợi nhiều hơn hại.") },
    { icon: "🌊", title: t("The sea can block the way", "Biển chặn đường nước"), body: t("Flood water must run out to the sea. When the tide is high, it can't leave quickly, so the water rises more.", "Nước lũ phải chảy ra biển. Khi thủy triều lên cao, nước thoát chậm nên càng dâng thêm.") },
    { icon: "🪷", title: t("Water needs room", "Nước cần có chỗ"), body: t("Wetlands and open fields hold extra water, like a giant sponge. Our lab is simpler than the real river, but giving water room is a real way to live with floods.", "Đất ngập nước và đồng trống giữ bớt nước, như miếng bọt biển khổng lồ. Trò chơi này đơn giản hơn dòng sông thật, nhưng chừa chỗ cho nước đúng là một cách sống chung với lũ.") },
  ],
  prove: [
    {
      question: t("The river is rising and a very high tide comes too. What happens to the flood?", "Nước sông đang lên, lại gặp lúc triều cường. Lũ sẽ thế nào?"),
      choices: [t("It disappears", "Biến mất"), t("It turns into ice", "Đóng thành băng"), t("It gets higher", "Dâng cao hơn")],
      correct: 2,
      why: t("High sea water slows the river's way out, so the flood gets higher.", "Nước biển dâng cao làm nước sông khó thoát ra, nên lũ cao thêm."),
    },
    {
      question: t("Heavy rain is coming. Which helps keep the water lower?", "Sắp có mưa rất lớn. Điều gì giúp nước bớt dâng cao?"),
      choices: [t("Building houses on every wetland", "Xây nhà kín hết vùng đất ngập nước"), t("Leaving fields open for the water", "Chừa những cánh đồng cho nước tràn vào"), t("Asking the fish to leave", "Bảo đàn cá bơi đi chỗ khác")],
      correct: 1,
      why: t("Water that spreads over open fields doesn't pile up in the river.", "Nước tràn được ra đồng thì không dồn hết trong lòng sông."),
    },
  ],
  badge: t("Friend of the River", "Bạn của dòng sông"),
  together: t("With a grown-up, pour a cup of water into a tray. Do it again with a sponge in the tray. How much water is left running free?", "Cùng người lớn rót một cốc nước vào khay. Làm lại lần nữa với một miếng bọt biển đặt trong khay. Lần này nước chảy lênh láng ít hơn hay nhiều hơn?"),
  togetherGrownUp: t("Pour a cup of water into a tray. Do it again with a sponge in the tray. How much water is left running free?", "Rót một cốc nước vào khay. Làm lại lần nữa với một miếng bọt biển đặt trong khay. Lần này nước chảy lênh láng ít hơn hay nhiều hơn?"),
  sources: [
    { title: "Hydrology and Earth System Sciences: flood dynamics in the Mekong Delta (manuscript)", url: "https://hess.copernicus.org/preprints/hess-2017-141/hess-2017-141-manuscript-version5.pdf" },
    { title: "VietNamNet: Farmers in the Mekong Delta adapt to low flood levels", url: "https://vietnamnet.vn/en/farmers-in-vietnams-mekong-delta-adapt-to-low-flood-levels-566437.html" },
    { title: "Sài Gòn Giải Phóng: Lũ ở ĐBSCL vượt báo động 3", url: "https://www.sggp.org.vn/lu-o-dbscl-vuot-bao-dong-3-dau-nguon-soi-dong-muu-sinh-cuoi-nguon-chat-vat-ung-pho-ngap-post812815.html" },
  ],
});
