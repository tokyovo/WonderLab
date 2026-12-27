import { defineWonder, t } from "../wonder.ts";

export const howMushroomsConnectForests = defineWonder({
  slug: "how-mushrooms-connect-forests",
  color: "forest",
  icon: "🍄",
  title: t("The Underground Market", "Khu chợ dưới lòng đất"),
  hook: t("Trees and fungi trade in the dark. When is it a good deal?", "Cây và nấm trao đổi hàng trong bóng tối. Khi nào thì có lợi?"),
  guess: {
    question: t("Thin fungus threads wrap around a tree's roots. What are they usually doing there?", "Những sợi nấm mảnh quấn quanh rễ cây. Thường thì chúng làm gì ở đó?"),
    choices: [t("Eating the tree alive", "Ăn dần cái cây"), t("Trading with the tree", "Trao đổi với cái cây"), t("Tying the tree to the ground", "Buộc cây vào mặt đất")],
    correct: 1,
    why: t("Many fungi are trading partners. They bring water and minerals, and the tree pays with sugar.", "Nhiều loài nấm là bạn hàng của cây. Chúng mang nước và muối khoáng đến, cây trả bằng đường."),
  },
  lab: {
    engine: "grow",
    config: {
      kinds: [
        { icon: "🌲", name: t("Young trees with fungus partners", "Cây non có nấm giúp"), start: 20, color: "#2E8B57" },
        { icon: "🌱", name: t("Young trees on their own", "Cây non sống một mình"), start: 20, color: "#B5C94C" },
        { icon: "🍄", name: t("Fungus threads", "Sợi nấm"), start: 20, color: "#E07A5F" },
      ],
      environments: [
        { icon: "💰", name: t("Rich soil, full of fertilizer", "Đất giàu, đầy phân bón"), growth: [1.05, 1.25, 0.95] },
        { icon: "🪨", name: t("Poor, thin forest soil", "Đất rừng mỏng và nghèo"), growth: [1.25, 0.75, 1.1] },
        { icon: "🪵", name: t("Every tree is cut down", "Mọi cây đều bị chặt"), growth: [0.2, 0.2, 0.7] },
      ],
      rounds: 12,
      roundName: t("Season", "Mùa"),
    },
    missions: [
      { text: t("Find the soil where trees with partners do best", "Tìm loại đất mà cây có nấm giúp lớn tốt nhất"), goal: { kind: "share", of: 0, atLeast: 0.7 } },
      { text: t("Find where a tree does better without paying a fungus", "Tìm nơi cây không cần trả đường cho nấm mà vẫn lớn hơn"), goal: { kind: "share", of: 1, atLeast: 0.75 } },
      { text: t("Make the fungus vanish without touching it", "Làm nấm biến mất mà không động vào nó"), goal: { kind: "gone", of: 2 } },
    ],
    kids: [
      { text: t("Help trees with fungus partners win", "Giúp những cây có bạn nấm thắng"), goal: { kind: "share", of: 0, atLeast: 0.6 } },
      { text: t("Now let the trees on their own win", "Giờ để những cây sống một mình thắng"), goal: { kind: "share", of: 1, atLeast: 0.6 } },
      { text: t("Make the fungus vanish", "Làm cho nấm biến mất"), goal: { kind: "gone", of: 2 } },
    ],
    shots: [
      null,
      { environment: 1, round: 10 },
      null,
      null,
    ],
  },
  story: [
    { icon: "🍄", title: t("A mushroom is like an apple", "Cây nấm giống như quả táo"), body: t("The mushroom you see is only the part that spreads spores, a bit like fruit. The rest of the fungus is a web of threads in the soil, thinner than a hair.", "Cây nấm bạn thấy chỉ là phần phát tán bào tử, hơi giống quả trên cây. Phần còn lại là mạng sợi trong đất, mảnh hơn cả sợi tóc.") },
    { icon: "🤝", title: t("A fair swap, most of the time", "Trao đổi, thường là có lợi"), body: t("Threads reach places roots can't. They bring back water and minerals. In poor soil that's a great deal. In very rich soil it may not be worth the sugar. Our lab's numbers are made up.", "Sợi nấm len tới những chỗ rễ không vào được, rồi mang về nước và muối khoáng. Đất nghèo thì quá hời. Đất rất giàu thì có khi không đáng. Các con số ở đây là tưởng tượng.") },
    { icon: "🕸️", title: t("Threads can link trees", "Sợi nấm có thể nối các cây"), body: t("One fungus can touch the roots of two trees. Scientists have found such links in real forests. People call this the wood-wide web. Only a few forests have been mapped.", "Một cây nấm có thể chạm rễ của hai cây rừng. Các nhà khoa học đã tìm thấy những mối nối như thế. Người ta gọi vui là mạng internet của rừng. Mới chỉ có vài khu rừng được vẽ bản đồ.") },
    { icon: "🌱", title: t("Do trees feed their babies?", "Cây mẹ có nuôi cây con?"), body: t("You may hear that mother trees send food to their young through fungi. Nobody has shown this clearly in a real forest. Some food moves between trees, but how much, and by which path, is still debated.", "Có thể bạn từng nghe cây mẹ gửi thức ăn cho cây con qua nấm. Chưa ai chứng minh rõ điều này trong rừng thật. Có chất đi từ cây này sang cây kia, nhưng bao nhiêu và theo đường nào thì còn tranh luận.") },
  ],
  prove: [
    {
      question: t("What does the tree give its fungus partner?", "Cây trả cho bạn nấm thứ gì?"),
      choices: [t("Sugar made in its leaves", "Đường làm ra từ lá"), t("Shade from the sun", "Bóng mát"), t("Rainwater from its bark", "Nước mưa trên vỏ cây")],
      correct: 0,
      why: t("Fungi can't make sugar from sunlight. The tree can, so sugar is its payment.", "Nấm không tự làm ra đường từ ánh nắng được. Cây thì làm được, nên cây trả bằng đường."),
    },
    {
      question: t("Which of these are scientists still debating?", "Điều nào các nhà khoa học vẫn đang tranh luận?"),
      choices: [t("Whether fungi live in soil", "Trong đất có nấm hay không"), t("Whether trees need any water to stay alive", "Cây có cần nước để sống tiếp hay không"), t("How much food trees share through fungi", "Cây chia thức ăn qua nấm nhiều hay ít")],
      correct: 2,
      why: t("The swap between a tree and its fungus is well known. Sharing from tree to tree is much harder to test.", "Việc cây và nấm trao đổi với nhau thì đã rõ. Còn cây này chia cho cây kia thì khó kiểm tra hơn nhiều."),
    },
  ],
  badge: t("Forest Trader", "Nhà buôn rừng xanh"),
  together: t("In a park with a grown-up, use a stick to gently lift a damp old leaf or a rotting twig. Can you see fine white threads? Look but don't taste, put it back, and wash your hands.", "Cùng người lớn ra công viên, lấy que nhẹ nhàng lật một chiếc lá mục ẩm hay cành cây mục. Bạn có thấy sợi trắng li ti không? Chỉ nhìn, đừng nếm, đặt lại chỗ cũ rồi rửa tay nhé."),
  togetherGrownUp: t("In a park, use a stick to gently lift a damp old leaf or a rotting twig. Can you see fine white threads? Look but don't taste, put it back, and wash your hands. Children: only with a grown-up.", "Ra công viên, lấy que nhẹ nhàng lật một chiếc lá mục ẩm hay cành cây mục. Bạn có thấy sợi trắng li ti không? Chỉ nhìn, đừng nếm, đặt lại chỗ cũ rồi rửa tay nhé. Trẻ em chỉ làm cùng người lớn."),
  sources: [
    { title: "University of Alberta: Do trees really 'talk' through fungal networks?", url: "https://www.ualberta.ca/en/folio/2023/02/do-trees-really-talk-to-each-other-through-underground-fungal-networks.html" },
    { title: "Nature Ecology & Evolution: Positive citation bias and common mycorrhizal networks", url: "https://www.nature.com/articles/s41559-023-01986-1" },
    { title: "Scientific American: Do trees support each other through a network of fungi?", url: "https://www.scientificamerican.com/article/do-trees-support-each-other-through-a-network-of-fungi" },
    { title: "Nature: Net transfer of carbon between tree species in the field (1997)", url: "https://www.nature.com/articles/41557" },
    { title: "Wikipedia: Mycorrhiza", url: "https://en.wikipedia.org/wiki/Mycorrhiza" },
    { title: "Wikipedia: Mycorrhizal network", url: "https://en.wikipedia.org/wiki/Mycorrhizal_network" },
    { title: "Wikipedia: Monotropa uniflora", url: "https://en.wikipedia.org/wiki/Monotropa_uniflora" },
    { title: "Frontiers in Plant Science: Mycorrhiza costs and benefits", url: "https://www.frontiersin.org/articles/10.3389/fpls.2016.01465/full" },
  ],
});
