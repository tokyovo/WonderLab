import { defineWonder, t } from "../wonder.ts";

export const sonDoongCaveJungle = defineWonder({
  slug: "son-doong-cave-jungle",
  color: "forest",
  icon: "🦇",
  title: t("Inside a Giant Cave", "Trong lòng hang khổng lồ"),
  hook: t("Zoom from a tiny drop of cloud to the roof of Sơn Đoòng Cave.", "Phóng to, thu nhỏ từ giọt mây tí hon đến trần hang Sơn Đoòng."),
  guess: {
    question: t("Trees about 30 meters tall grow inside Sơn Đoòng Cave. How many, one on top of another, would reach its highest roof?", "Trong hang Sơn Đoòng có những cây cao khoảng 30 mét. Phải chồng mấy cây lên nhau mới chạm chỗ trần cao nhất?"),
    choices: [t("About 2", "Khoảng 2 cây"), t("About 7", "Khoảng 7 cây"), t("About 70", "Khoảng 70 cây")],
    correct: 1,
    why: t("The roof is about 200 meters high in places. That is nearly seven tall trees.", "Có chỗ trần hang cao khoảng 200 mét, bằng gần bảy cái cây cao."),
  },
  lab: {
    engine: "scale",
    config: {
      measure: "metres",
      startPower: 0,
      objects: [
        { icon: "💧", name: t("Cloud droplet", "Giọt nước trong mây"), power: -4.7, note: t("About 0.02 mm wide. Huge numbers of them make one cave cloud.", "Rộng khoảng 0,02 mm. Vô số giọt như thế mới thành một đám mây trong hang.") },
        { icon: "🏖️", name: t("Grain of sand", "Hạt cát"), power: -3.3, note: t("About half a millimeter. A cave pearl can start with a grain like this.", "Khoảng nửa milimét. Một viên ngọc động có thể bắt đầu từ hạt cát như thế này.") },
        { icon: "⚪", name: t("Cave pearl", "Ngọc động"), power: -1.1, note: t("A round stone made by dripping water. The big ones here are the size of a baseball.", "Viên đá tròn do nước nhỏ giọt tạo thành. Ở đây có viên to bằng quả cam nhỏ.") },
        { icon: "🧗", name: t("Cave explorer", "Nhà thám hiểm"), power: 0.25, note: t("Less than 2 meters tall. Can you still spot the explorer from the roof?", "Cao chưa tới 2 mét. Từ trần hang nhìn xuống, bạn còn thấy họ không?") },
        { icon: "🌳", name: t("Jungle tree", "Cây rừng trong hang"), power: 1.5, note: t("Up to about 30 meters. It grows where the roof fell in and sunlight gets through.", "Cao tới khoảng 30 mét. Cây mọc ở nơi trần hang đã sập và nắng chiếu vào được.") },
        { icon: "🏙️", name: t("Highest cave roof", "Chỗ trần hang cao nhất"), power: 2.3, note: t("About 200 meters. A 40-story building could stand inside.", "Khoảng 200 mét. Một tòa nhà 40 tầng có thể đứng lọt bên trong.") },
        { icon: "🔦", name: t("Main passage", "Lối đi chính"), power: 3.7, note: t("More than 5 km long. That is over an hour of walking on a flat road.", "Dài hơn 5 km. Trên đường bằng, bạn phải đi bộ hơn một tiếng.") },
      ],
    },
    missions: [
      { text: t("Find a tree in the cave jungle", "Tìm một cái cây trong khu rừng dưới hang"), goal: { kind: "find", index: 4 } },
      { text: t("Find the highest part of the roof", "Tìm chỗ trần hang cao nhất"), goal: { kind: "find", index: 5 } },
      { text: t("Find what the cave's clouds are made of", "Tìm thứ tạo nên những đám mây trong hang"), goal: { kind: "find", index: 0 } },
    ],
    kids: [
      { text: t("Find a tree inside the cave", "Tìm một cái cây trong hang"), goal: { kind: "find", index: 4 } },
      { text: t("Go up to the highest roof", "Lên tới trần hang cao nhất"), goal: { kind: "find", index: 5 } },
      { text: t("Find the tiny drops in a cave cloud", "Tìm giọt nước tí xíu trong đám mây"), goal: { kind: "find", index: 0 } },
    ],
    shots: [
      null,
      { power: 1.5 },
      { power: -4.75 },
      { power: 0.25 },
    ],
  },
  story: [
    { icon: "🏞️", title: t("A river made it", "Dòng sông tạo nên hang"), body: t("Over millions of years, a river wore a tunnel through limestone. It grew into the largest cave passage we know of. The river still flows inside.", "Qua hàng triệu năm, một dòng sông bào mòn núi đá vôi thành đường hầm. Đường hầm ấy lớn dần thành lối hang lớn nhất mà con người từng biết. Dòng sông nay vẫn chảy bên trong.") },
    { icon: "🌞", title: t("Two windows to the sky", "Hai ô cửa sổ nhìn lên trời"), body: t("In two places the roof fell in. Sun and rain came through the holes, seeds landed, and a jungle grew. Between the holes the cave is pitch dark.", "Trần hang đã sập ở hai chỗ. Nắng và mưa lọt qua hai lỗ hổng, hạt giống rơi xuống, và rừng mọc lên. Giữa hai lỗ hổng, hang tối đen như mực.") },
    { icon: "☁️", title: t("Its own clouds", "Hang có mây riêng"), body: t("Air holds water you can't see. When warm, wet air meets cooler air, that water turns into tiny drops. Together they float as mist and cloud, right inside the cave.", "Không khí chứa hơi nước mà mắt ta không thấy. Khi không khí ấm và ẩm gặp không khí mát hơn, hơi nước hóa thành những giọt li ti. Chúng lơ lửng thành sương và mây ngay trong hang.") },
    { icon: "🧔", title: t("Found by a local man", "Người địa phương tìm ra hang"), body: t("Hồ Khanh, who lives nearby, came across the entrance around 1990. He then lost the way back! He found it again in 2008 and led explorers there in 2009.", "Khoảng năm 1990, chú Hồ Khanh sống gần đó tình cờ gặp cửa hang. Rồi chú quên mất đường quay lại! Năm 2008 chú tìm lại được, và năm 2009 chú dẫn các nhà thám hiểm tới.") },
  ],
  prove: [
    {
      question: t("Why does the jungle grow only in some parts of the cave?", "Vì sao rừng chỉ mọc ở vài chỗ trong hang?"),
      choices: [t("Bats plant the trees there", "Dơi trồng cây ở đó"), t("The rock is softer there", "Đá ở đó mềm hơn"), t("Sunlight gets in there", "Ở đó có ánh nắng lọt vào")],
      correct: 2,
      why: t("Green plants need light. It comes in only where the roof has fallen.", "Cây xanh cần ánh sáng. Ánh sáng chỉ vào được nơi trần hang đã sập."),
    },
    {
      question: t("Where does the mist in the cave come from?", "Sương mù trong hang từ đâu mà có?"),
      choices: [t("Water in the air turns into tiny drops", "Hơi nước trong không khí hóa thành giọt li ti"), t("Explorers' campfires", "Khói lửa trại của nhà thám hiểm"), t("Dust from the rocks", "Bụi rơi ra từ đá")],
      correct: 0,
      why: t("When wet air cools down, some of its water turns into drops we can see.", "Khi không khí ẩm lạnh đi, một phần hơi nước hóa thành những giọt mà ta nhìn thấy được."),
    },
  ],
  badge: t("Cave Explorer", "Nhà thám hiểm hang động"),
  together: t("Take 200 big steps in a park, about 1 meter each. Look back. That is how high the cave roof is!", "Ra công viên bước 200 bước thật dài, mỗi bước khoảng 1 mét. Quay đầu nhìn lại. Trần hang cao chừng ấy đấy!"),
  sources: [
    { title: "National Geographic: Conquering an Infinite Cave", url: "https://www.nationalgeographic.com/magazine/article/vietnam-cave" },
    { title: "Oxalis Adventure: Son Doong Cave", url: "https://oxalisadventure.com/cave/son-doong-cave/" },
    { title: "Wikipedia: Sơn Đoòng Cave", url: "https://en.wikipedia.org/wiki/S%C6%A1n_%C4%90o%C3%B2ng_Cave" },
    { title: "Wikipedia: Cloud condensation nuclei (droplet size)", url: "https://en.wikipedia.org/wiki/Cloud_condensation_nuclei" },
  ],
});
