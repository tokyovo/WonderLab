import { defineWonder, t } from "../wonder.ts";

export const dongSonBronzeDrums = defineWonder({
  slug: "dong-son-bronze-drums",
  color: "ember",
  icon: "🥁",
  title: t("Cast a Bronze Drum", "Đúc trống đồng"),
  hook: t("Mix metals like the drum makers of 2,000 years ago.", "Pha kim loại như những người thợ đúc trống 2.000 năm trước."),
  guess: {
    question: t("Copper is a soft metal. Tin is even softer. Melt them together and let them cool. What do you get?", "Đồng là kim loại mềm. Thiếc còn mềm hơn. Nấu chảy chung rồi để nguội, bạn được gì?"),
    choices: [t("Something softer than both", "Thứ mềm hơn cả hai"), t("Something in between", "Thứ mềm vừa vừa, ở giữa hai loại"), t("Something harder than both", "Thứ cứng hơn cả hai")],
    correct: 2,
    why: t("Surprise! Copper and tin make bronze, and bronze is harder than either one.", "Bất ngờ chưa! Đồng và thiếc tạo thành đồng thiếc, thứ kim loại để đúc trống. Nó cứng hơn từng thứ riêng lẻ."),
  },
  lab: {
    engine: "mix",
    config: {
      vessel: "pot",
      baseColor: "#5C4033",
      ingredients: [
        { icon: "🟠", name: t("Copper", "Đồng") },
        { icon: "⚪", name: t("A little tin", "Một ít thiếc") },
        { icon: "🏺", name: t("Drum mold of clay", "Khuôn trống bằng đất sét") },
        { icon: "🪣", name: t("A bucket of cold water", "Một xô nước lạnh") },
        { icon: "🔥", name: t("Hot fire", "Lửa thật nóng") },
      ],
      results: [
        { needs: [0, 1], name: t("Two cold lumps. They won't join.", "Hai cục kim loại nguội. Chúng không hòa vào nhau."), effect: "calm", color: "#8A6A55" },
        { needs: [0, 4], name: t("Melted copper. When it cools, it is easy to bend.", "Đồng nóng chảy. Nguội rồi vẫn dễ bị uốn cong."), effect: "bubbles", color: "#D9713C" },
        { needs: [1, 4], name: t("Melted tin. When it cools, it is very soft.", "Thiếc nóng chảy. Nguội rồi rất mềm."), effect: "bubbles", color: "#C9CED6" },
        { needs: [0, 1, 4], name: t("Bronze! Harder than copper or tin.", "Đồng thiếc! Cứng hơn cả đồng lẫn thiếc."), effect: "glow", color: "#E0A030" },
        { needs: [0, 2, 4], name: t("A copper drum. It dents when you beat it.", "Trống bằng đồng nguyên chất. Đánh vào là móp."), effect: "harden", color: "#C8693A" },
        { needs: [1, 2, 4], name: t("A tin drum. Far too soft to beat.", "Trống bằng thiếc. Mềm quá, không đánh được."), effect: "harden", color: "#BFC5CD" },
        { needs: [0, 1, 2, 4], name: t("A bronze drum! Strong, with a deep ring.", "Trống đồng! Cứng cáp, tiếng trầm vang."), effect: "harden", color: "#C9944A" },
      ],
      otherwise: t("Nothing melts yet. What is missing?", "Chưa có gì chảy ra cả. Còn thiếu gì nhỉ?"),
    },
    missions: [
      { text: t("Melt some copper", "Nấu chảy đồng"), goal: { kind: "result", index: 1 } },
      { text: t("Make a metal harder than copper", "Tạo ra kim loại cứng hơn đồng"), goal: { kind: "result", index: 3 } },
      { text: t("Make a drum that won't dent", "Làm chiếc trống đánh không móp"), goal: { kind: "result", index: 6 } },
    ],
    shots: [
      null,
      { added: [0, 4] },
      { added: [0, 1, 2, 4] },
      null,
    ],
  },
  story: [
    { icon: "🔬", title: t("Why the mix is hard", "Vì sao pha vào lại cứng"), body: t("In pure copper, rows of tiny bits slide past each other, so it bends. Bits of tin are bigger. They get in the way and stop the sliding.", "Trong đồng nguyên chất, các hàng hạt tí hon dễ trượt qua nhau nên đồng dễ cong. Hạt thiếc to hơn. Chúng chen vào giữa, chặn các hàng không cho trượt.") },
    { icon: "🔥", title: t("Easier to melt", "Dễ nấu chảy hơn"), body: t("Copper melts at about 1,085 °C. Bronze melts at about 950 °C. So tin helps twice: the fire can be a little cooler, and the drum is harder.", "Đồng nóng chảy ở khoảng 1.085 °C. Đồng thiếc nóng chảy ở khoảng 950 °C. Vậy là thiếc giúp hai việc: lửa không cần nóng bằng, mà trống lại cứng hơn.") },
    { icon: "🐦", title: t("A picture book of metal", "Cuốn sách tranh bằng đồng"), body: t("Drum makers in northern Vietnam put a star in the middle. Around it go birds, dancers, houses on posts and deer. Boats sail around the sides.", "Thợ đúc ở miền Bắc Việt Nam xưa đặt ngôi sao ở giữa mặt trống. Quanh đó là chim bay, người nhảy múa, nhà sàn và hươu. Những con thuyền chạy quanh thân trống.") },
    { icon: "🧩", title: t("We are still guessing", "Vẫn còn điều chưa biết"), body: t("The Đông Sơn people left no writing that we know of. Some drums show lines from clay molds, and others may have been shaped with wax. Experts still study how they were made.", "Người Đông Sơn không để lại chữ viết nào mà ta biết. Có trống còn vết ghép khuôn đất sét, có trống có thể được làm nhờ mẫu sáp. Các nhà khoa học vẫn đang tìm hiểu cách đúc.") },
  ],
  prove: [
    {
      question: t("Your new metal bends too easily. It is pure copper. What should you add?", "Kim loại của bạn dễ cong quá. Đó là đồng nguyên chất. Nên thêm gì?"),
      choices: [t("A little tin", "Một ít thiếc"), t("More copper", "Thêm đồng"), t("Cold water", "Nước lạnh")],
      correct: 0,
      why: t("Tin stops the copper from sliding and bending so easily.", "Thiếc chặn không cho các hạt đồng trượt đi, nên kim loại khó cong hơn."),
    },
    {
      question: t("How do we know that Đông Sơn people used boats?", "Nhờ đâu ta biết người Đông Sơn đi thuyền?"),
      choices: [t("They wrote it in a book", "Họ viết lại trong sách"), t("They put boats on their drums", "Họ khắc hình thuyền lên trống"), t("An old photo shows them rowing", "Có bức ảnh cũ chụp họ đang chèo")],
      correct: 1,
      why: t("The pictures on the drums show us parts of their life.", "Hình trên trống cho ta thấy một phần cuộc sống của họ."),
    },
  ],
  badge: t("Drum Maker", "Thợ đúc trống"),
  together: t("Tap a metal bowl, a wooden board and a plastic box with a spoon. Which one rings the longest?", "Dùng thìa gõ nhẹ vào bát kim loại, thớt gỗ và hộp nhựa. Thứ nào ngân lâu nhất?"),
  sources: [
    { title: "Penn State: Egyptian Bronze Processing", url: "https://courses.ems.psu.edu/matse81/book/export/html/2128" },
    { title: "Wikipedia: Bronze", url: "https://en.wikipedia.org/wiki/Bronze" },
    { title: "Wikipedia: Copper", url: "https://en.wikipedia.org/wiki/Copper" },
    { title: "Wikipedia: Đông Sơn drum", url: "https://en.wikipedia.org/wiki/Dong_Son_drum" },
  ],
});
