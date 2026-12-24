import { defineWonder, t } from "../wonder.ts";

export const howFireworksGetColors = defineWonder({
  slug: "how-fireworks-get-colors",
  color: "night",
  icon: "🎆",
  title: t("Paint the Night Sky", "Tô màu bầu trời đêm"),
  hook: t("Every firework color hides a metal. Which one makes blue?", "Mỗi màu pháo hoa giấu một kim loại. Kim loại nào cho màu xanh lam?"),
  guess: {
    question: t("Copper is a reddish metal. What color does it give a firework?", "Đồng là kim loại màu đỏ cam. Nó cho pháo hoa màu gì?"),
    choices: [t("Reddish orange", "Đỏ cam"), t("Blue", "Xanh lam"), t("Black", "Đen")],
    correct: 1,
    why: t("In a firework's flame, copper gives blue light. A metal's own color doesn't tell you its flame color.", "Trong ngọn lửa pháo hoa, đồng cho ánh sáng xanh lam. Nhìn màu kim loại không đoán được màu ngọn lửa."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "shell",
      vessel: "beaker",
      baseColor: "#0B1030",
      ingredients: [
        { icon: "🔥", name: t("Great heat", "Nhiệt thật nóng") },
        { icon: "🧂", name: t("Sodium", "Sodium (natri)") },
        { icon: "🍓", name: t("Strontium", "Strontium (stronti)") },
        { icon: "🪨", name: t("Barium", "Barium (bari)") },
        { icon: "🪙", name: t("Copper", "Đồng") },
        { icon: "🔩", name: t("Iron bits", "Vụn sắt") },
      ],
      results: [
        { needs: [0], name: t("Hot, but no metal to paint with", "Nóng rồi, nhưng chưa có kim loại để tô màu"), effect: "swirl", color: "#4A3B4F" },
        { needs: [0, 2], name: t("Strontium: deep red!", "Strontium: đỏ thắm!"), effect: "burst", color: "#E5283A" },
        { needs: [0, 1], name: t("Sodium: bright yellow!", "Sodium: vàng rực!"), effect: "burst", color: "#FFD23F" },
        { needs: [0, 3], name: t("Barium: green!", "Barium: xanh lục!"), effect: "burst", color: "#3DDC84" },
        { needs: [0, 4], name: t("Copper: blue, the tricky one!", "Đồng: xanh lam, màu khó nhất!"), effect: "burst", color: "#3A86FF" },
        { needs: [0, 5], name: t("Iron: glowing gold sparks!", "Sắt: những tia vàng óng!"), effect: "burst", color: "#E9A93B" },
        { needs: [0, 1, 2], name: t("Red and yellow make orange!", "Đỏ và vàng thành cam!"), effect: "burst", color: "#FF8C32" },
        { needs: [0, 2, 4], name: t("Red and blue make purple!", "Đỏ và xanh lam thành tím!"), effect: "burst", color: "#9B5DE5" },
      ],
      otherwise: t("No clear color. Is it hot? Are there too many metals?", "Chưa ra màu rõ. Đã đủ nóng chưa? Có quá nhiều kim loại không?"),
    },
    missions: [
      { text: t("Light up a green burst", "Thắp một chùm sáng xanh lục"), goal: { kind: "result", index: 3 } },
      { text: t("Find the metal that glows blue", "Tìm kim loại phát sáng xanh lam"), goal: { kind: "result", index: 4 } },
      { text: t("No metal here glows purple alone. Make purple!", "Không kim loại nào ở đây tự ra màu tím. Hãy tạo màu tím!"), goal: { kind: "result", index: 7 } },
    ],
    kids: [
      { text: t("Light up a deep red burst", "Thắp một chùm pháo đỏ thắm"), goal: { kind: "result", index: 1 } },
      { text: t("Find the metal that glows blue", "Tìm kim loại phát sáng xanh lam"), goal: { kind: "result", index: 4 } },
      { text: t("Mix two metals to make purple", "Trộn hai kim loại thành màu tím"), goal: { kind: "result", index: 7 } },
    ],
    shots: [
      null,
      { added: [0, 4] },
      { added: [0, 5] },
      null,
    ],
  },
  story: [
    { icon: "⚡", title: t("Jump up, fall back", "Nhảy lên, rơi xuống"), body: t("Heat gives the electrons in a metal extra energy, and they jump up. When they drop back, the energy leaves as light. Each metal has its own size of jump, so its own color.", "Nhiệt cho electron trong kim loại thêm năng lượng nên chúng nhảy lên. Khi rơi về chỗ cũ, chúng nhả ra ánh sáng. Mỗi kim loại có bước nhảy riêng nên có màu riêng.") },
    { icon: "💙", title: t("Why blue is so hard", "Vì sao xanh lam khó thế"), body: t("The copper mix that shines blue falls apart if it gets too hot. Too cool, and the light is dim. A rich blue firework shows real skill.", "Chất chứa đồng phát ánh xanh lam sẽ bị phá vỡ nếu quá nóng. Nguội quá thì ánh sáng lại mờ. Làm được pháo hoa xanh lam thật đẹp là rất giỏi.") },
    { icon: "✨", title: t("Gold works another way", "Màu vàng óng thì khác"), body: t("Gold sparks are tiny hot bits of iron or charcoal. They glow just because they are hot, like the coals of a campfire.", "Tia vàng óng là những mẩu sắt hoặc than tí hon đang rất nóng. Chúng sáng chỉ vì nóng, giống như than hồng trong bếp.") },
    { icon: "🧑‍🚒", title: t("A job for experts", "Việc của chuyên gia"), body: t("Our lab is only a picture of the idea. Real fireworks are explosives and can hurt people badly. Trained teams fire them. Our job is to watch from far away and say wow!", "Trò chơi chỉ minh họa ý tưởng. Pháo hoa thật chứa thuốc nổ và có thể gây thương tích nặng. Việc bắn là của đội chuyên nghiệp. Việc của ta là đứng xa ngắm và reo lên!") },
  ],
  prove: [
    {
      question: t("A firework bursts bright yellow. Which metal is likely inside?", "Một chùm pháo hoa vàng rực. Bên trong có thể có kim loại nào?"),
      choices: [t("Sodium", "Sodium (natri)"), t("Copper", "Đồng"), t("Barium", "Barium (bari)")],
      correct: 0,
      why: t("Sodium glows yellow. It is also one of the two parts of table salt.", "Sodium phát sáng màu vàng. Nó cũng là một trong hai thành phần của muối ăn."),
    },
    {
      question: t("Where does the colored light come from?", "Ánh sáng màu từ đâu mà có?"),
      choices: [t("Paint on the firework's paper", "Từ sơn trên vỏ giấy"), t("The Moon shining on the smoke", "Từ ánh trăng chiếu vào khói"), t("Electrons giving back energy", "Từ electron nhả năng lượng ra")],
      correct: 2,
      why: t("Heated electrons jump up, then fall back and let go of light.", "Electron bị nung nóng nhảy lên, rồi rơi xuống và nhả ra ánh sáng."),
    },
  ],
  badge: t("Sky Painter", "Họa sĩ bầu trời"),
  together: t("Cover one torch with red see-through plastic and another with blue. In a dark room, let the two lights overlap on a white wall. What color appears?", "Bọc một chiếc đèn pin bằng giấy bóng kính đỏ, chiếc kia bằng giấy bóng kính xanh lam. Trong phòng tối, chiếu hai vệt sáng chồng lên nhau trên tường trắng. Màu gì hiện ra?"),
  sources: [
    { title: "USGS: What minerals produce the colors in fireworks?", url: "https://www.usgs.gov/media/images/what-minerals-produce-colors-fireworks" },
    { title: "Texas A&M at Galveston: The Chemistry Behind America's Birthday", url: "https://news.galveston.tamu.edu/2025/07/03/lighting-up-the-sky-the-chemistry-behind-americas-birthday/" },
    { title: "NOVA: The science of fireworks", url: "https://www.pbs.org/wgbh/nova/article/fireworks-chemistry-colors" },
    { title: "Imperial College London: Light and Colour", url: "https://ch.ic.ac.uk/local/projects/gondhia/lightcolour.html" },
    { title: "Compound Interest: The Chemistry of Fireworks", url: "https://www.compoundchem.com/2013/12/30/the-chemistry-of-fireworks/" },
    { title: "VietnamPlus: Nghị định mới về quản lý, sử dụng pháo", url: "https://www.vietnamplus.vn/bo-cong-an-giai-dap-chi-tiet-ve-nghi-dinh-moi-ve-quan-ly-su-dung-phao/680115.vnp" },
    { title: "Báo Văn Hóa: Nghị định 58/2026 về quản lý, sử dụng pháo hoa", url: "https://baovanhoa.vn/doi-song/tu-ngay-1532026-nguoi-dan-duoc-mua-phao-hoa-bo-cong-an-210209.html" },
  ],
});
