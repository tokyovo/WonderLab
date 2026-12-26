import { defineWonder, t } from "../wonder.ts";

export const howMountainsGrow = defineWonder({
  slug: "how-mountains-grow",
  color: "earth",
  icon: "⛰️",
  title: t("Mountain Builder", "Người xây núi"),
  hook: t("One tiny millimeter a year. How high can a mountain get?", "Mỗi năm chỉ một milimét bé xíu. Núi có thể cao đến đâu?"),
  guess: {
    question: t("Shells of sea animals are found in rock near the top of Mount Everest. Why?", "Gần đỉnh Everest, trong đá có vỏ của sinh vật biển. Vì sao?"),
    choices: [t("Climbers left them there", "Người leo núi để lại"), t("Birds carried them up there for lunch", "Chim tha lên đó ăn trưa"), t("That rock was once under the sea", "Đá đó từng nằm dưới biển")],
    correct: 2,
    why: t("The rock formed on a sea floor. Then two lands pushed together and lifted it to the sky.", "Đá ấy hình thành dưới đáy biển. Rồi hai mảng đất liền ép vào nhau, nâng nó lên tận trời."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "mountain",
      icon: "⛰️",
      sliders: [
        { name: t("Land pushed up each year", "Mỗi năm đất được nâng lên"), icon: "⬆️", unit: "mm", min: 0, max: 10, step: 1, start: 1 },
        { name: t("Rock worn away each year", "Mỗi năm đá bị bào mòn"), icon: "🌧️", unit: "mm", min: 0, max: 10, step: 1, start: 3 },
      ],
      // One millimeter a year is 1,000 meters in a million years.
      formula: { kind: "sum", base: 0, factors: [1000, -1000] },
      output: { name: t("Height change in a million years", "Độ cao thay đổi sau một triệu năm"), unit: "m", digits: 0 },
      bands: [
        { below: 0, name: t("The mountain is wearing down", "Ngọn núi đang mòn dần"), mood: "low" },
        { below: 1, name: t("In balance: the height stays the same", "Cân bằng: độ cao giữ nguyên"), mood: "good" },
        { below: 8000, name: t("The mountain is growing", "Ngọn núi đang cao lên"), mood: "good" },
        { below: null, name: t("Up by nearly a whole Everest!", "Cao thêm gần bằng cả đỉnh Everest!"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make the mountain grow while 5 mm or more wears away each year", "Làm núi cao lên dù mỗi năm bị bào mòn từ 5 mm"), goal: { kind: "band", index: 2, where: [{ slider: 1, min: 5 }] } },
      { text: t("Add 8,000 m, even with some rock worn away", "Thêm 8.000 m, dù đá vẫn bị bào mòn"), goal: { kind: "band", index: 3, where: [{ slider: 1, min: 1 }] } },
      { text: t("Push at 10 mm. Now stop it from getting taller", "Nâng lên 10 mm. Giờ làm núi ngừng cao thêm"), goal: { kind: "band", index: 1, where: [{ slider: 0, min: 10 }] } },
    ],
    kids: [
      { text: t("Push up the land. Make the mountain grow", "Đẩy đất lên cho núi cao dần"), goal: { kind: "band", index: 2 } },
      { text: t("Make it rain hard. Wear the mountain down", "Cho mưa thật lớn làm núi mòn đi"), goal: { kind: "band", index: 0, where: [{ slider: 1, min: 8 }] } },
      { text: t("Grow it nearly as tall as Everest", "Nâng núi cao gần bằng đỉnh Everest"), goal: { kind: "band", index: 3 } },
    ],
    shots: [
      null,
      { values: [10, 0] },
      { values: [5, 5] },
      null,
    ],
  },
  story: [
    { icon: "🧩", title: t("Giant puzzle pieces", "Những mảnh ghép khổng lồ"), body: t("Earth's outer shell is broken into huge plates. They move only a few centimeters a year, about as slowly as your nails grow. But they never get tired.", "Lớp vỏ ngoài của Trái Đất vỡ thành những mảng khổng lồ. Mỗi năm chúng chỉ đi vài xentimét, chậm như móng tay bạn mọc. Nhưng chúng không bao giờ biết mệt.") },
    { icon: "🏔️", title: t("Crunch!", "Ép vào nhau!"), body: t("About 50 million years ago, India began to push into Asia. Neither would sink, so the land crumpled and piled up. That made the Himalayas, and the push still goes on today.", "Khoảng 50 triệu năm trước, Ấn Độ bắt đầu húc vào châu Á. Không bên nào chịu chìm, nên đất đá nhăn lại và chồng lên nhau. Dãy Himalaya ra đời, và đến nay vẫn còn bị ép.") },
    { icon: "🌧️", title: t("Rain is a sculptor", "Mưa là nhà điêu khắc"), body: t("Rain, ice and rivers scrape mountains down while plates push them up. If the two are equal, the height stays the same. Our lab keeps the speeds steady. Real mountains speed up and slow down.", "Mưa, băng và sông bào mòn núi, trong khi các mảng nâng núi lên. Hai bên bằng nhau thì độ cao giữ nguyên. Trò chơi giữ tốc độ đều đều. Núi thật có lúc nhanh, lúc chậm.") },
    { icon: "⛰️", title: t("The roof of Indochina", "Nóc nhà Đông Dương"), body: t("Fansipan in Lào Cai is 3,147 meters high. Its rocks are more than 200 million years old, far older than the Himalayas. The great push that built the Himalayas helped lift it higher.", "Đỉnh Fansipan ở Lào Cai cao 3.147 mét. Đá ở đây hơn 200 triệu năm tuổi, già hơn dãy Himalaya rất nhiều. Cú ép lớn tạo nên Himalaya cũng góp phần nâng Fansipan lên cao.") },
  ],
  prove: [
    {
      question: t("The plates stop pushing. Rain keeps falling. What happens to the mountain?", "Các mảng thôi không ép nữa. Mưa vẫn rơi. Ngọn núi sẽ ra sao?"),
      choices: [t("It slowly gets lower", "Thấp dần đi"), t("It grows faster", "Cao lên nhanh hơn"), t("It stays the same forever", "Giữ nguyên mãi mãi")],
      correct: 0,
      why: t("With nothing lifting it, rain, ice and rivers win little by little.", "Không còn gì nâng lên, mưa, băng và sông dần dần thắng."),
    },
    {
      question: t("A mountain rises 2 mm more than it loses each year. How much taller after a million years?", "Mỗi năm núi cao thêm 2 mm. Sau một triệu năm, núi cao thêm bao nhiêu?"),
      choices: [t("2 meters", "2 mét"), t("2,000 meters", "2.000 mét"), t("The height of a house", "Bằng một ngôi nhà")],
      correct: 1,
      why: t("Two million millimeters is 2,000 meters. Tiny steps add up to a mountain!", "Hai triệu milimét là 2.000 mét. Bước nhỏ góp lại thành núi lớn!"),
    },
  ],
  badge: t("Mountain Maker", "Kiến trúc sư của núi"),
  together: t("Lay a towel flat on the table. Each person puts a hand on one end and slowly pushes toward the middle. Where do the folds rise? Try again with two towels, one on top of the other.", "Trải phẳng một chiếc khăn lên bàn. Mỗi người đặt tay lên một đầu rồi từ từ đẩy vào giữa. Nếp gấp nhô lên ở đâu? Thử lại với hai chiếc khăn chồng lên nhau."),
  sources: [
    { title: "USGS, This Dynamic Earth: The Himalayas", url: "https://pubs.usgs.gov/gip/dynamic/himalaya.html" },
    { title: "The Geological Society: Continental/Continental, The Himalayas", url: "https://www.geolsoc.org.uk/Plate-Tectonics/Chap3-Plate-Margins/Convergent/Continental-Collision.html" },
    { title: "US National Park Service: Collisional Mountain Ranges", url: "https://www.nps.gov/subjects/geology/plate-tectonics-collisional-mountain-ranges.htm" },
    { title: "NOAA Ocean Service: What is Tectonic Shift?", url: "https://oceanservice.noaa.gov/facts/tectonics.html" },
    { title: "Natural History Museum, London: How are dinosaur fossils formed?", url: "https://www.nhm.ac.uk/discover/how-are-fossils-formed.html" },
    { title: "University of Colorado: Nepal GPS studies", url: "https://cires1.colorado.edu/~bilham/Nepal.html" },
    { title: "The Kathmandu Post: Scientists explain Mount Everest's anomalous growth", url: "https://kathmandupost.com/world/2024/10/01/scientists-explain-mount-everest-s-anomalous-growth" },
    { title: "Wikipedia: Mount Everest", url: "https://en.wikipedia.org/wiki/Mount_Everest" },
    { title: "Wikipedia: Isostasy", url: "https://en.wikipedia.org/wiki/Isostasy" },
    { title: "Wikipedia: Erosion and tectonics", url: "https://en.wikipedia.org/wiki/Erosion_and_tectonics" },
    { title: "Wikipedia: Fansipan", url: "https://en.wikipedia.org/wiki/Fansipan" },
  ],
});
