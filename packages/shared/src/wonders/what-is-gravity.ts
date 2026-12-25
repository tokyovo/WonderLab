import { defineWonder, t } from "../wonder.ts";

export const whatIsGravity = defineWonder({
  slug: "what-is-gravity",
  color: "berry",
  icon: "🍎",
  title: t("Squeeze a Planet", "Bóp nhỏ một hành tinh"),
  hook: t("Build a planet and stand on it. Will you float or feel super heavy?", "Tạo một hành tinh rồi đứng lên đó. Bạn sẽ nhẹ bẫng hay nặng trịch?"),
  guess: {
    question: t("Earth shrinks to half its width but keeps all its rock. How do you feel standing on it?", "Trái Đất co lại còn một nửa bề rộng nhưng vẫn giữ nguyên lượng đất đá. Đứng trên đó bạn thấy sao?"),
    choices: [t("Lighter", "Nhẹ hơn"), t("Heavier", "Nặng hơn"), t("Just the same", "Vẫn như cũ")],
    correct: 1,
    why: t("You would stand closer to all that rock, and closer means a stronger pull. Four times stronger!", "Bạn đứng gần khối đất đá ấy hơn, mà càng gần thì lực hút càng mạnh. Mạnh gấp bốn lần!"),
  },
  lab: {
    engine: "tune",
    // Newton's law with everything measured in Earths: pull = mass / width squared.
    config: {
      scene: "planet",
      icon: "🌍",
      sliders: [
        { name: t("Stuff inside the planet (Earth = 1)", "Lượng vật chất của hành tinh (Trái Đất = 1)"), icon: "🪨", unit: "×", min: 0.25, max: 10, step: 0.25, start: 1 },
        { name: t("Width of the planet (Earth = 1)", "Bề rộng của hành tinh (Trái Đất = 1)"), icon: "↔️", unit: "×", min: 0.25, max: 4, step: 0.25, start: 1 },
      ],
      formula: { kind: "product", base: 1, factors: [1, -2] },
      output: { name: t("The pull you feel (Earth = 1)", "Lực hút bạn cảm thấy (Trái Đất = 1)"), unit: "×", digits: 2 },
      bands: [
        { below: 0.4, name: t("Boing! You jump super high", "Bật cao tít! Bạn nhẹ bẫng"), mood: "low" },
        { below: 0.9, name: t("A bit lighter than at home", "Nhẹ hơn ở nhà một chút"), mood: "low" },
        { below: 1.15, name: t("Feels just like Earth", "Cảm giác y như Trái Đất"), mood: "good" },
        { below: 4, name: t("Your legs feel heavy", "Chân bạn nặng trĩu"), mood: "high" },
        { below: null, name: t("Oof! You can hardly stand up", "Ối! Bạn gần như không đứng nổi"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Make a planet where you can jump super high", "Tạo hành tinh để bạn nhảy thật cao"), goal: { kind: "band", index: 0 } },
      { text: t("Keep Earth's stuff at 1, but make it hard to stand", "Giữ lượng vật chất ở mức 1 mà khiến bạn khó đứng nổi"), goal: { kind: "band", index: 4, where: [{ slider: 0, min: 1, max: 1 }] } },
      { text: t("Build a giant with 8 or more Earths of stuff that feels like home", "Tạo hành tinh khổng lồ, vật chất từ 8 trở lên, mà cảm giác như ở nhà"), goal: { kind: "band", index: 2, where: [{ slider: 0, min: 8 }] } },
    ],
    kids: [
      { text: t("Make a planet where you jump super high", "Tạo hành tinh giúp bạn nhảy cao tít"), goal: { kind: "band", index: 0 } },
      { text: t("Add lots of stuff. Make your legs heavy", "Thêm nhiều vật chất cho chân nặng trĩu"), goal: { kind: "band", index: 3, where: [{ slider: 0, min: 2 }] } },
      { text: t("Shrink the planet until you can hardly stand", "Thu nhỏ hành tinh đến khi khó đứng nổi"), goal: { kind: "band", index: 4, where: [{ slider: 1, max: 0.75 }] } },
    ],
    shots: [
      null,
      { values: [1, 2] },
      null,
      null,
    ],
  },
  story: [
    { icon: "🧲", title: t("Everything pulls", "Mọi vật đều hút nhau"), body: t("Gravity is a pull between all things made of stuff. You pull on Earth too! But Earth has so much more stuff that you are the one who falls.", "Lực hấp dẫn là lực hút giữa mọi vật có khối lượng. Bạn cũng đang hút Trái Đất đấy! Nhưng Trái Đất nặng hơn bạn quá nhiều, nên chỉ có bạn rơi xuống.") },
    { icon: "📐", title: t("Two secrets", "Hai bí mật"), body: t("More stuff pulls harder. Being farther away makes the pull weaker, and fast: twice as far is four times weaker.", "Càng nhiều vật chất thì hút càng mạnh. Càng xa thì hút càng yếu, mà yếu đi rất nhanh: xa gấp đôi thì yếu đi bốn lần.") },
    { icon: "🪐", title: t("Saturn's surprise", "Bất ngờ từ Sao Thổ"), body: t("Saturn has 95 times as much stuff as Earth. But it is so wide that the pull at its cloud tops is a little weaker than here! It has no ground to stand on, though.", "Sao Thổ có lượng vật chất gấp 95 lần Trái Đất. Nhưng nó rộng đến mức lực hút ở đỉnh mây lại yếu hơn ở đây một chút! Có điều ở đó không có mặt đất để đứng.") },
    { icon: "🌙", title: t("Falling around Earth", "Rơi vòng quanh Trái Đất"), body: t("Gravity reaches into space. It holds the Moon near us. Astronauts float not because gravity is gone, but because they and their ship fall around Earth together.", "Lực hấp dẫn vươn ra tận vũ trụ và giữ Mặt Trăng bên ta. Phi hành gia lơ lửng không phải vì hết lực hấp dẫn, mà vì họ cùng con tàu đang rơi vòng quanh Trái Đất.") },
  ],
  prove: [
    {
      question: t("Two planets have the same amount of stuff. One is smaller. Where do you feel heavier?", "Hai hành tinh có lượng vật chất bằng nhau. Một cái nhỏ hơn. Bạn thấy nặng hơn ở đâu?"),
      choices: [t("On the smaller one", "Trên hành tinh nhỏ hơn"), t("On the bigger one", "Trên hành tinh lớn hơn"), t("The same on both", "Như nhau ở cả hai")],
      correct: 0,
      why: t("On the smaller one you stand closer to its center, so it pulls harder.", "Trên hành tinh nhỏ, bạn đứng gần tâm hơn nên bị hút mạnh hơn."),
    },
    {
      question: t("An astronaut drops a hammer and a feather on the Moon, where there is no air. Which lands first?", "Trên Mặt Trăng không có không khí, phi hành gia thả một cái búa và một chiếc lông chim. Cái nào chạm đất trước?"),
      choices: [t("The hammer", "Cái búa"), t("The feather, by a long way", "Chiếc lông chim"), t("Both land together", "Cả hai cùng lúc")],
      correct: 2,
      why: t("Gravity speeds everything up equally. On Earth, only air slows the feather. Apollo 15 really tried it!", "Lực hấp dẫn làm mọi vật rơi nhanh dần như nhau. Trên Trái Đất, chiếc lông rơi chậm là do không khí cản lại. Phi hành đoàn Apollo 15 đã thử thật!"),
    },
  ],
  badge: t("Gravity Master", "Bậc thầy lực hấp dẫn"),
  together: t("Drop a flat sheet of paper and a coin from the same height. Then crumple the paper into a tight ball and try again. What changed, the gravity or the air's push?", "Thả một tờ giấy phẳng và một đồng xu từ cùng độ cao. Rồi vo tờ giấy thật chặt và thử lại. Điều gì đã thay đổi, lực hấp dẫn hay sức cản của không khí?"),
  sources: [
    { title: "NASA Space Place: What Is Gravity?", url: "https://spaceplace.nasa.gov/what-is-gravity/en/" },
    { title: "NASA: Planetary Fact Sheet, Ratio to Earth", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/planet_table_ratio.html" },
    { title: "NASA Glenn: What Is Microgravity?", url: "https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/" },
    { title: "NASA: The Apollo 15 Hammer-Feather Drop", url: "https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html" },
    { title: "Wikipedia: Surface gravity", url: "https://en.wikipedia.org/wiki/Surface_gravity" },
    { title: "Wikipedia: Gravity", url: "https://en.wikipedia.org/wiki/Gravity" },
    { title: "Wikipedia: Equivalence principle", url: "https://en.wikipedia.org/wiki/Equivalence_principle" },
    { title: "Wikipedia: GW150914", url: "https://en.wikipedia.org/wiki/GW150914" },
  ],
});
