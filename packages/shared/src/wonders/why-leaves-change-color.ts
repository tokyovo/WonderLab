import { defineWonder, t } from "../wonder.ts";

export const whyLeavesChangeColor = defineWonder({
  slug: "why-leaves-change-color",
  color: "ember",
  icon: "🍂",
  title: t("The Hidden Gold", "Kho vàng giấu trong lá"),
  hook: t("Turn a green leaf gold without adding a drop of yellow!", "Biến lá xanh thành vàng mà không thêm giọt màu vàng nào!"),
  guess: {
    question: t("A birch leaf is green in summer and yellow in autumn. Where does the yellow come from?", "Lá bạch dương mùa hè xanh, mùa thu vàng. Màu vàng ấy từ đâu ra?"),
    choices: [t("It was hiding in the leaf all summer", "Nó trốn sẵn trong lá suốt mùa hè"), t("The tree pumps yellow in when it gets cold", "Trời lạnh, cây bơm màu vàng vào lá"), t("The autumn sun bleaches the leaf", "Nắng thu làm lá phai màu")],
    correct: 0,
    why: t("The yellow was there all along. Strong green covered it up.", "Màu vàng có sẵn từ đầu. Màu xanh đậm đã che mất nó."),
  },
  lab: {
    engine: "particles",
    config: {
      place: "leaf",
      control: { name: t("Green left in the leaf", "Màu xanh còn lại trong lá"), unit: "%", min: 0, max: 100, step: 1, start: 100 },
      stages: [
        { from: 0, name: t("Pure gold! You only took green away", "Vàng rực! Bạn chỉ bớt màu xanh thôi mà"), look: "spread", color: "#F2B705" },
        { from: 10, name: t("Yellow-green: hidden gold peeks out", "Vàng xanh: màu vàng ló ra rồi"), look: "loose", color: "#B7C532" },
        { from: 30, name: t("Still green: the yellow is well hidden", "Vẫn xanh: màu vàng còn trốn kỹ"), look: "packed", color: "#5FA83B" },
        { from: 75, name: t("Deep summer green: the sugar kitchen is busy", "Xanh thẫm mùa hè: bếp nấu đường đang bận"), look: "packed", color: "#2E7D32" },
      ],
    },
    missions: [
      { text: t("Take away green until yellow peeks out", "Bớt màu xanh đến khi màu vàng ló ra"), goal: { kind: "stage", index: 1 } },
      { text: t("Make the leaf pure gold", "Làm chiếc lá vàng rực"), goal: { kind: "stage", index: 0 } },
      { text: t("Find the least green that still hides all the yellow", "Tìm mức xanh ít nhất mà vẫn che kín màu vàng"), goal: { kind: "between", from: 30, to: 32 } },
    ],
    kids: [
      { text: t("Take green away until yellow peeks out", "Bớt màu xanh cho màu vàng ló ra"), goal: { kind: "stage", index: 1 } },
      { text: t("Make the leaf pure gold", "Nhuộm chiếc lá vàng rực"), goal: { kind: "stage", index: 0 } },
      { text: t("Hide the yellow with just a little green", "Che màu vàng chỉ bằng một chút màu xanh"), goal: { kind: "between", from: 30, to: 45 } },
    ],
    shots: [
      null,
      { value: 5 },
      null,
      null,
    ],
  },
  story: [
    { icon: "🟢", title: t("Green covers everything", "Màu xanh che hết"), body: t("Leaves use a green stuff called chlorophyll to catch sunlight. In summer there's so much of it that you can't see the other colors.", "Lá dùng chất diệp lục màu xanh để bắt ánh nắng. Mùa hè có nhiều diệp lục đến nỗi bạn không thấy được màu nào khác.") },
    { icon: "📦", title: t("Packing for winter", "Gói đồ cho mùa đông"), body: t("When days get short and cool, the tree breaks the green down and moves useful bits into its stems and roots. The yellow left behind can shine. Our lab's numbers are made simple.", "Khi ngày ngắn lại và trời mát, cây phá màu xanh ra, chuyển phần còn dùng được vào thân và rễ. Màu vàng còn lại hiện rõ. Các con số ở đây đã được làm đơn giản.") },
    { icon: "🍁", title: t("Red is freshly made", "Màu đỏ thì mới làm"), body: t("Red is different. Trees like red maples make red color in autumn. It may work like sunscreen while the tree saves its last food from the leaf.", "Màu đỏ thì khác. Những cây như phong đỏ tạo ra màu đỏ vào mùa thu. Có lẽ nó giống kem chống nắng, che cho lá khi cây rút nốt chất bổ về.") },
    { icon: "🍂", title: t("Red leaves in Vietnam", "Lá đỏ ở Việt Nam"), body: t("Look for the tropical almond tree, called cây bàng. Its big leaves turn red or yellow-brown before they fall in the dry season.", "Bạn hãy tìm cây bàng ở sân trường. Những chiếc lá to của nó ngả đỏ hoặc vàng nâu trước khi rụng vào mùa khô.") },
  ],
  prove: [
    {
      question: t("One leaf turned yellow and one turned red. Which color was made in autumn?", "Một chiếc lá ngả vàng, một chiếc ngả đỏ. Màu nào mới được làm ra vào mùa thu?"),
      choices: [t("The yellow", "Màu vàng"), t("The red", "Màu đỏ"), t("Neither one", "Không màu nào")],
      correct: 1,
      why: t("Yellow was hiding since summer. Red gets made shortly before the leaf falls.", "Màu vàng trốn sẵn từ mùa hè. Màu đỏ được làm ra không lâu trước khi lá rụng."),
    },
    {
      question: t("Why does a tree break down its green before dropping a leaf?", "Vì sao cây phá màu xanh trước khi cho lá rụng?"),
      choices: [t("To look pretty for us", "Để làm đẹp cho mình ngắm"), t("To make the leaf heavier", "Để lá nặng hơn"), t("To save useful bits for later", "Để dành chất bổ cho sau này")],
      correct: 2,
      why: t("The green holds nitrogen, which is precious to a tree. It pulls much of it back in and uses it next year.", "Trong diệp lục có nitrogen, thứ rất quý với cây. Cây rút phần lớn về để dùng cho năm sau."),
    },
  ],
  badge: t("Leaf Detective", "Thám tử lá cây"),
  together: t("Collect fallen leaves and line them up from greenest to least green. Can you find one leaf that shows two colors at once?", "Nhặt lá rụng rồi xếp hàng từ xanh nhất đến ít xanh nhất. Bạn có tìm được chiếc lá mang hai màu cùng lúc không?"),
  sources: [
    { title: "Harvard Forest: The Process of Leaf Color Change", url: "https://harvardforest.fas.harvard.edu/education-opportunities/classic-outreach-resources/autumn-foliage-color/leaf-science/leaf-process/" },
    { title: "Harvard Forest: Leaf Pigments", url: "https://harvardforest.fas.harvard.edu/education-opportunities/classic-outreach-resources/autumn-foliage-color/leaf-science/leaf-pigments/" },
    { title: "University of Wisconsin Extension: Leaf Color Change in Autumn", url: "https://hort.extension.wisc.edu/articles/leaf-color-change-autumn/" },
    { title: "Wikipedia: Autumn leaf color", url: "https://en.wikipedia.org/wiki/Autumn_leaf_color" },
    { title: "Wikipedia: Terminalia catappa", url: "https://en.wikipedia.org/wiki/Terminalia_catappa" },
    { title: "World Agroforestry: Terminalia catappa", url: "https://apps.worldagroforestry.org/treedb/AFTPDFS/Terminalia_catappa.PDF" },
  ],
});
