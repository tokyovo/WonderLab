import { defineWonder, t } from "../wonder.ts";

export const howPlantsEatSunlight = defineWonder({
  slug: "how-plants-eat-sunlight",
  color: "forest",
  icon: "🌱",
  title: t("The Leaf Kitchen", "Căn bếp trong chiếc lá"),
  hook: t("Be the cook inside a leaf. Can you make sugar from thin air?", "Hãy làm đầu bếp trong chiếc lá. Bạn nấu được đường từ không khí không?"),
  guess: {
    question: t("A tiny seed grows into a huge tree. Where does most of its dry wood come from?", "Hạt giống tí hon lớn thành cây khổng lồ. Phần lớn chất gỗ khô của cây đến từ đâu?"),
    choices: [t("From the soil", "Từ đất"), t("From a gas in the air", "Từ một chất khí trong không khí"), t("From the seed itself", "Từ chính hạt giống")],
    correct: 1,
    why: t("Leaves take in carbon dioxide gas and build with it. The soil gives water and only a pinch of minerals.", "Lá hút khí carbon dioxide rồi dùng nó để xây thân cây. Đất chỉ cho nước và một nhúm muối khoáng."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "leafcell",
      vessel: "cell",
      baseColor: "#DDEFC8",
      ingredients: [
        { icon: "☀️", name: t("Sunlight", "Ánh nắng") },
        { icon: "💧", name: t("Water", "Nước") },
        { icon: "🟤", name: t("A pinch of soil minerals", "Nhúm muối khoáng từ đất") },
        { icon: "🍬", name: t("A spoon of candy", "Một thìa kẹo") },
        { icon: "💨", name: t("Carbon dioxide from air", "Khí carbon dioxide") },
      ],
      results: [
        { needs: [1, 4], name: t("It's dark! The leaf has its parts but no power", "Tối quá! Đủ nguyên liệu nhưng thiếu năng lượng"), effect: "calm", color: "#7A8F6A" },
        { needs: [0, 1, 4], name: t("Sugar! And oxygen bubbles out", "Có đường rồi! Khí oxygen sủi ra"), effect: "bubbles", color: "#8BC34A" },
        { needs: [0, 1, 2, 4], name: t("Sugar and minerals: a strong green plant", "Đường và muối khoáng: cây xanh khỏe mạnh"), effect: "glow", color: "#43A047" },
        { needs: [0, 1], name: t("Bright and wet, but nothing to build with", "Có nắng, có nước mà thiếu thứ để xây"), effect: "calm", color: "#CFE3A0" },
        { needs: [0, 4], name: t("Too dry. The leaf droops", "Khô quá. Lá rũ xuống"), effect: "calm", color: "#C9B458" },
        { needs: [0, 1, 2], name: t("Soil minerals are not food. Still no sugar", "Muối khoáng không phải thức ăn. Vẫn chưa có đường"), effect: "swirl", color: "#B8A46A" },
      ],
      otherwise: t("No sugar here. Add or remove one thing.", "Chưa có đường. Thử thêm hoặc bớt một thứ."),
    },
    missions: [
      { text: t("Give the leaf air and water at night", "Cho lá không khí và nước lúc ban đêm"), goal: { kind: "result", index: 0 } },
      { text: t("Cook sugar with just three things", "Nấu ra đường chỉ với ba thứ"), goal: { kind: "result", index: 1 } },
      { text: t("Grow a strong plant that makes all its own sugar", "Nuôi cây thật khỏe, tự làm ra toàn bộ đường của mình"), goal: { kind: "result", index: 2 } },
    ],
    kids: [
      { text: t("Give the leaf air and water at night", "Cho lá không khí và nước lúc ban đêm"), goal: { kind: "result", index: 0 } },
      { text: t("Cook sugar for the leaf", "Nấu đường cho chiếc lá"), goal: { kind: "result", index: 1 } },
      { text: t("Grow a strong green plant", "Nuôi một cây xanh thật khỏe"), goal: { kind: "result", index: 2 } },
    ],
    shots: [
      null,
      { added: [1, 4] },
      { added: [0, 1, 2, 4] },
      { added: [0, 1, 4] },
    ],
  },
  story: [
    { icon: "☀️", title: t("Light is the stove", "Nắng là bếp lửa"), body: t("Plants don't really chew sunlight. Light is the power that runs the kitchen. The green stuff in leaves, called chlorophyll, catches it.", "Thật ra cây không nhai ánh nắng. Nắng là năng lượng để căn bếp hoạt động. Chất màu xanh trong lá, gọi là diệp lục, bắt lấy ánh nắng.") },
    { icon: "👄", title: t("Tiny mouths under the leaf", "Những cái miệng tí hon"), body: t("Air slips in through holes too small to see, mostly under the leaf. Water climbs up from the roots. The two meet inside the green rooms of the leaf.", "Không khí lọt vào qua những lỗ bé xíu, phần lớn ở mặt dưới lá. Nước leo từ rễ lên. Hai thứ gặp nhau trong những căn phòng xanh của lá.") },
    { icon: "🍬", title: t("Sugar for everything", "Đường để làm mọi thứ"), body: t("The leaf turns water and carbon dioxide into sugar. The plant uses sugar for energy, and builds stems, roots and fruit with it. This is called photosynthesis.", "Lá biến nước và carbon dioxide thành đường. Cây dùng đường để lấy năng lượng và xây nên thân, rễ, quả. Việc này gọi là quang hợp.") },
    { icon: "🫧", title: t("A gift left over", "Món quà còn dư"), body: t("Making sugar leaves oxygen over, and the leaf lets it out. You breathe oxygen in. About half of it is made in the ocean, mostly by tiny drifting life.", "Làm đường xong thì dư ra khí oxygen, và lá thả nó ra ngoài. Bạn hít thở khí này. Khoảng một nửa được tạo ra ở biển, chủ yếu nhờ những sinh vật trôi nổi tí hon.") },
  ],
  prove: [
    {
      question: t("A plant has water and good soil, but sits in a dark cupboard. What happens?", "Chậu cây có nước và đất tốt nhưng bị cất trong tủ tối. Chuyện gì xảy ra?"),
      choices: [t("It eats the soil instead", "Nó ăn đất thay cơm"), t("It grows faster in the quiet", "Yên tĩnh nên nó lớn nhanh hơn"), t("It can't make new sugar", "Nó không làm được đường mới")],
      correct: 2,
      why: t("With no light there is no power, so the leaf kitchen stops. The plant slowly uses up its stored sugar.", "Không có ánh sáng thì không có năng lượng, căn bếp lá phải nghỉ. Cây dùng dần chỗ đường để dành."),
    },
    {
      question: t("Which thing goes into a leaf and becomes part of its sugar?", "Thứ nào đi vào lá rồi trở thành một phần của đường?"),
      choices: [t("Carbon dioxide", "Khí carbon dioxide"), t("Oxygen bubbles", "Bong bóng oxygen"), t("Sand from the pot", "Cát trong chậu")],
      correct: 0,
      why: t("The carbon in sugar comes from carbon dioxide in the air. Oxygen is what goes out.", "Carbon trong đường đến từ khí carbon dioxide. Còn oxygen là thứ lá thả ra."),
    },
  ],
  badge: t("Leaf Chef", "Đầu bếp lá xanh"),
  together: t("Put a fresh green leaf in a clear cup of water, under water, in bright sun. Come back in an hour. Can you spot tiny bubbles on the leaf?", "Nhấn một chiếc lá xanh vừa hái chìm trong cốc nước trong, đặt ngoài nắng. Một giờ sau quay lại xem. Bạn có thấy bong bóng tí hon bám trên lá không?"),
  sources: [
    { title: "National Geographic Education: Photosynthesis", url: "https://education.nationalgeographic.org/resource/photosynthesis/" },
    { title: "OpenStax Biology 2e: Overview of Photosynthesis", url: "https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis" },
    { title: "OpenStax Biology 2e: Nutritional Requirements of Plants", url: "https://openstax.org/books/biology-2e/pages/31-1-nutritional-requirements-of-plants" },
    { title: "NOAA: How much oxygen comes from the ocean?", url: "https://oceanservice.noaa.gov/facts/ocean-oxygen.html" },
    { title: "Wikipedia: Photosynthesis", url: "https://en.wikipedia.org/wiki/Photosynthesis" },
    { title: "Wikipedia: Jan Baptist van Helmont", url: "https://en.wikipedia.org/wiki/Jan_Baptist_van_Helmont" },
    { title: "CSB/SJU: van Helmont's willow experiment", url: "https://faculty.csbsju.edu/ssaupe/biol115/van_helmont.htm" },
  ],
});
