import { defineWonder, t } from "../wonder.ts";

export const theDeepestPlaceOnEarth = defineWonder({
  slug: "the-deepest-place-on-earth",
  color: "ocean",
  icon: "🌊",
  title: t("Down to the Very Bottom", "Xuống tận đáy sâu nhất"),
  hook: t("Dive from the waves to the deepest sea floor. Then keep going!", "Lặn từ mặt sóng xuống đáy biển sâu nhất. Rồi đi tiếp nữa!"),
  guess: {
    question: t("Put Mount Everest, the highest mountain, in the deepest part of the sea. What happens to its top?", "Đặt Everest, ngọn núi cao nhất, vào chỗ sâu nhất của biển. Đỉnh núi sẽ thế nào?"),
    choices: [t("It pokes out like an island", "Nhô lên như hòn đảo"), t("It ends 2 km under water", "Nằm dưới nước 2 km"), t("It just touches the surface", "Vừa chạm mặt nước")],
    correct: 1,
    why: t("Everest is about 8,850 meters high. The deepest place is about 10,935 meters down.", "Everest cao khoảng 8.850 mét. Còn chỗ sâu nhất của biển sâu khoảng 10.935 mét."),
  },
  lab: {
    engine: "scale",
    config: {
      measure: "metres",
      startPower: 0,
      objects: [
        { icon: "👂", name: t("Your ears feel a squeeze", "Tai bắt đầu thấy ép"), power: 0.4, note: t("Only 2 or 3 meters down. Water is already pressing on you.", "Mới sâu 2 đến 3 mét. Nước đã ép lên bạn rồi.") },
        { icon: "🎈", name: t("Twice the squeeze", "Sức ép gấp đôi"), power: 1, note: t("10 meters down. The push is double what you feel on land. It grows by as much again every 10 meters.", "Sâu 10 mét. Sức ép gấp đôi trên bờ. Cứ thêm 10 mét, nó lại tăng thêm chừng ấy.") },
        { icon: "🤿", name: t("As deep as holiday divers go", "Giới hạn của thợ lặn du lịch"), power: 1.6, note: t("About 40 meters. Going deeper takes special training and gear.", "Khoảng 40 mét. Muốn sâu hơn phải có dụng cụ và được huấn luyện riêng.") },
        { icon: "🌿", name: t("Too dark for plants", "Quá tối cho cây cỏ"), power: 2.3, note: t("About 200 meters. Below here there is too little light for plants to grow.", "Khoảng 200 mét. Dưới mức này ánh sáng quá ít, cây không mọc được.") },
        { icon: "🌑", name: t("Where sunlight ends", "Nơi ánh nắng tắt hẳn"), power: 3, note: t("1,000 meters. From here down it is always night.", "1.000 mét. Từ đây trở xuống lúc nào cũng là đêm.") },
        { icon: "🐋", name: t("The deepest whale dive", "Cú lặn sâu nhất của cá voi"), power: 3.5, note: t("A Cuvier's beaked whale reached 2,992 meters on one breath!", "Một chú cá voi mõm khoằm Cuvier lặn tới 2.992 mét chỉ với một hơi thở!") },
        { icon: "🏔️", name: t("Challenger Deep", "Vực thẳm Challenger"), power: 4.04, note: t("About 10,935 meters, the deepest sea floor. Everest would fit, with 2 km of water on top.", "Khoảng 10.935 mét, đáy biển sâu nhất. Thả cả núi Everest vào, bên trên vẫn còn 2 km nước.") },
        { icon: "🌋", name: t("The middle of Earth", "Tâm Trái Đất"), power: 6.8, note: t("Over 6,300 km down. Next to that, the deepest sea is just a scratch.", "Sâu hơn 6.300 km. So với chừng ấy, biển sâu nhất chỉ như một vết xước.") },
      ],
    },
    missions: [
      { text: t("Find where sunlight ends", "Tìm nơi ánh nắng tắt hẳn"), goal: { kind: "find", index: 4 } },
      { text: t("Reach the deepest place in the sea", "Xuống tới nơi sâu nhất của biển"), goal: { kind: "find", index: 6 } },
      { text: t("The sea is over. How far to the middle of Earth?", "Hết biển rồi. Còn bao xa mới tới tâm Trái Đất?"), goal: { kind: "find", index: 7 } },
    ],
    kids: [
      { text: t("Dive down to where sunlight ends", "Lặn xuống nơi ánh nắng tắt hẳn"), goal: { kind: "find", index: 4 } },
      { text: t("Follow the whale on its deepest dive", "Theo cá voi lặn sâu nhất"), goal: { kind: "find", index: 5 } },
      { text: t("Touch the deepest place in the sea", "Chạm tới nơi sâu nhất của biển"), goal: { kind: "find", index: 6 } },
    ],
    shots: [
      null,
      null,
      { power: 4 },
      null,
    ],
  },
  story: [
    { icon: "🕳️", title: t("Why it is so deep", "Vì sao sâu đến thế"), body: t("Earth's shell is made of giant moving plates. Here one plate bends and slides down under another. The bend makes a long, deep valley called the Mariana Trench.", "Vỏ Trái Đất gồm những mảng khổng lồ biết di chuyển. Ở đây, một mảng uốn cong và trượt xuống dưới mảng khác. Chỗ uốn ấy tạo nên thung lũng dài và sâu tên là rãnh Mariana.") },
    { icon: "🪢", title: t("Measured with a rope", "Đo bằng sợi dây"), body: t("In 1875 sailors on the ship Challenger let down a very long line with a weight. It ran out for more than 8 km! Today ships send down sound and time the echo.", "Năm 1875, thủy thủ tàu Challenger thả một sợi dây rất dài có buộc vật nặng. Dây chạy xuống hơn 8 km! Ngày nay, tàu phát âm thanh xuống và đo thời gian tiếng vọng quay lại.") },
    { icon: "🏋️", title: t("Heavy, heavy water", "Nước nặng ơi là nặng"), body: t("At the bottom the water presses over 1,000 times harder than air does on you now. Two men got there first in 1960, in a very thick steel ball under a craft named Trieste.", "Dưới đáy, nước ép mạnh gấp hơn 1.000 lần không khí đang ép lên bạn. Năm 1960, hai người đầu tiên xuống tới nơi trong quả cầu thép rất dày của tàu lặn Trieste.") },
    { icon: "🐟", title: t("Somebody lives there", "Vẫn có cư dân"), body: t("Tiny living things are found in the mud at the very bottom. Fish stop a little higher. The deepest fish ever filmed was a small snailfish, 8,336 meters down near Japan.", "Trong bùn dưới đáy sâu nhất vẫn có những sinh vật tí hon. Cá thì sống cao hơn một chút. Con cá ở sâu nhất từng được quay phim là một chú cá ốc nhỏ, ở độ sâu 8.336 mét gần Nhật Bản.") },
  ],
  prove: [
    {
      question: t("Why can't a plant grow on the sea floor at 3,000 meters?", "Vì sao cây không mọc được dưới đáy biển sâu 3.000 mét?"),
      choices: [t("The water is too wet", "Nước ướt quá"), t("Whales eat them all", "Cá voi ăn hết rồi"), t("There is no sunlight", "Không có ánh nắng")],
      correct: 2,
      why: t("Plants need light to make food. Sunlight is gone by 1,000 meters.", "Cây cần ánh sáng để tạo thức ăn. Xuống tới 1.000 mét là không còn ánh nắng."),
    },
    {
      question: t("Why did the first deep divers sit inside a thick steel ball?", "Vì sao những người lặn sâu đầu tiên phải ngồi trong quả cầu thép dày?"),
      choices: [t("To keep the heavy water from crushing them", "Để nước nặng không ép bẹp họ"), t("To make it sink faster than a whale", "Để chìm nhanh hơn cá voi"), t("To look like a fish", "Để trông giống một con cá")],
      correct: 0,
      why: t("All the water above presses in. A thick, round wall can stand that push.", "Toàn bộ nước phía trên ép vào. Vách dày và tròn mới chịu nổi sức ép ấy."),
    },
  ],
  badge: t("Deep-Sea Explorer", "Nhà thám hiểm biển sâu"),
  together: t("Draw the sea on a strip of paper 110 cm long. 1 cm is 100 meters. Mark divers at almost half a centimeter and the end of sunlight at 10 cm.", "Vẽ biển lên dải giấy dài 110 cm, mỗi 1 cm là 100 mét. Đánh dấu thợ lặn ở gần nửa centimét, và nơi hết ánh nắng ở 10 cm."),
  sources: [
    { title: "NOAA Ocean Exploration: How deep is the ocean?", url: "https://oceanexplorer.noaa.gov/facts/ocean-depth.html" },
    { title: "NOAA: How does pressure change with ocean depth?", url: "https://oceanservice.noaa.gov/facts/pressure.html" },
    { title: "NOAA: How far does light travel in the ocean?", url: "https://oceanservice.noaa.gov/facts/light_travel.html" },
    { title: "University of Western Australia: World's deepest fish", url: "https://www.uwa.edu.au/news/article/2023/april/scientists-break-new-record-after-finding-worlds-deepest-fish" },
    { title: "PLOS ONE: Record-breaking dives of Cuvier's beaked whales", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0092633" },
    { title: "Woods Hole Oceanographic Institution: Ocean trenches", url: "https://www.whoi.edu/ocean-learning-hub/ocean-topics/how-the-ocean-works/seafloor-below/ocean-trenches/" },
    { title: "USGS: Inside the Earth", url: "https://pubs.usgs.gov/gip/dynamic/inside.html" },
    { title: "Wikipedia: Challenger Deep", url: "https://en.wikipedia.org/wiki/Challenger_Deep" },
    { title: "Wikipedia: Trieste (bathyscaphe)", url: "https://en.wikipedia.org/wiki/Trieste_(bathyscaphe)" },
    { title: "Wikipedia: Mount Everest", url: "https://en.wikipedia.org/wiki/Mount_Everest" },
    { title: "Wikipedia: Recreational diving", url: "https://en.wikipedia.org/wiki/Recreational_diving" },
  ],
});
