import { defineWonder, t } from "../wonder.ts";

export const howMusicMakesSound = defineWonder({
  slug: "how-music-makes-sound",
  color: "night",
  icon: "🎸",
  title: t("Catch the Hidden Notes", "Săn nốt nhạc ẩn"),
  hook: t("Shake a string slowly, then fast. Which instrument will you find?", "Cho dây rung chậm rồi rung nhanh. Bạn sẽ gặp nhạc cụ nào?"),
  guess: {
    question: t("You press a string at its middle, so only half of it can shake. What happens to the note?", "Bạn bấm vào giữa sợi dây đàn, chỉ còn một nửa dây rung. Nốt nhạc thay đổi thế nào?"),
    choices: [t("It gets higher", "Nốt cao hơn"), t("It gets lower", "Nốt trầm hơn"), t("It stays the same, only quieter", "Vẫn nốt đó, chỉ nhỏ tiếng hơn")],
    correct: 0,
    why: t("Half the string shakes twice as fast, and faster shaking makes a higher note.", "Nửa sợi dây rung nhanh gấp đôi. Rung càng nhanh, nốt càng cao."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "sound",
      rate: { name: t("Shakes each second", "Số lần rung mỗi giây"), unit: "Hz", min: 20, max: 600, step: 10, start: 340 },
      strength: { name: t("Loudness", "Độ to"), start: 3 },
      landmarks: [
        { from: 40, to: 50, icon: "🎻", name: t("Double bass, its deepest string", "Đàn contrabass, dây trầm nhất") },
        { from: 120, to: 140, icon: "🎵", name: t("Đàn bầu, the whole string", "Đàn bầu, rung cả sợi dây") },
        { from: 250, to: 270, icon: "🎶", name: t("Đàn bầu, half the string", "Đàn bầu, rung nửa sợi dây") },
        { from: 430, to: 450, icon: "🎼", name: t("The A that orchestras tune to", "Nốt La để cả dàn nhạc lên dây") },
      ],
    },
    missions: [
      { text: t("Find the deep, deep double bass", "Tìm tiếng đàn contrabass thật trầm"), goal: { kind: "landmark", index: 0 } },
      { text: t("Play the A for the orchestra, nice and loud", "Chơi thật to nốt La cho dàn nhạc"), goal: { kind: "landmark", index: 3, minStrength: 4 } },
      { text: t("The whole đàn bầu string shakes 131 times a second. Softly play half of it", "Cả dây đàn bầu rung 131 lần mỗi giây. Hãy chơi thật khẽ nửa dây"), goal: { kind: "landmark", index: 2, maxStrength: 2 } },
    ],
    kids: [
      { text: t("Play the whole đàn bầu string", "Gảy cả sợi dây đàn bầu"), goal: { kind: "landmark", index: 1 } },
      { text: t("Now play only half the string", "Giờ chỉ gảy nửa sợi dây thôi"), goal: { kind: "landmark", index: 2 } },
      { text: t("Play the orchestra's note nice and loud", "Chơi thật to nốt của dàn nhạc"), goal: { kind: "landmark", index: 3, minStrength: 4 } },
    ],
    shots: [
      null,
      { rate: 440, strength: 5 },
      { rate: 260, strength: 3 },
      null,
    ],
  },
  story: [
    { icon: "🫨", title: t("Everything musical shakes", "Nhạc cụ nào cũng rung"), body: t("A string, a drum skin, the air in a flute: each one shakes. The shaking pushes the air, and a wave of tiny pushes travels to your ear.", "Dây đàn, mặt trống, không khí trong ống sáo: tất cả đều rung. Chúng đẩy không khí, và làn sóng những cú đẩy nhỏ ấy truyền tới tai bạn.") },
    { icon: "🎚️", title: t("Fast is high, big is loud", "Nhanh thì cao, mạnh thì to"), body: t("More shakes each second make a higher note. Bigger shakes make a louder one. You can change one and leave the other alone.", "Rung nhiều lần hơn mỗi giây thì nốt cao hơn. Rung mạnh hơn thì tiếng to hơn. Bạn có thể đổi cái này mà giữ nguyên cái kia.") },
    { icon: "🎋", title: t("One string, many notes", "Một dây, nhiều nốt"), body: t("Vietnam's đàn bầu has just one string. The player touches it lightly at special spots to make high, bell-like notes, and bends a rod to slide the notes up and down.", "Đàn bầu chỉ có một dây. Người chơi chạm nhẹ vào những điểm đặc biệt để tạo tiếng cao, trong như chuông, rồi uốn cần đàn cho nốt nhạc luyến lên luyến xuống.") },
    { icon: "🎻", title: t("Same note, different voice", "Cùng nốt, khác giọng"), body: t("A flute and a violin can play the same note, yet you can tell which is which. Each adds its own mix of higher, softer notes on top. That mix is its timbre.", "Sáo và vĩ cầm chơi cùng một nốt mà bạn vẫn phân biệt được. Mỗi nhạc cụ trộn thêm những âm cao và nhỏ theo cách riêng. Đó là âm sắc.") },
  ],
  prove: [
    {
      question: t("You want a higher note from a guitar string. What do you do?", "Bạn muốn dây ghi-ta phát ra nốt cao hơn. Bạn làm gì?"),
      choices: [t("Pluck it harder", "Gảy mạnh hơn"), t("Loosen it", "Nới lỏng dây"), t("Tighten it", "Căng dây hơn")],
      correct: 2,
      why: t("A tighter string shakes faster. Plucking harder only makes it louder.", "Dây căng hơn thì rung nhanh hơn. Gảy mạnh chỉ làm tiếng to hơn."),
    },
    {
      question: t("One string shakes 200 times a second, another 100 times. Which sounds lower?", "Một dây rung 200 lần mỗi giây, dây kia rung 100 lần. Dây nào nghe trầm hơn?"),
      choices: [t("The one with 200", "Dây rung 200 lần"), t("The one with 100", "Dây rung 100 lần"), t("They sound the same", "Nghe giống nhau")],
      correct: 1,
      why: t("Slower shaking makes a lower note.", "Rung chậm hơn thì nốt trầm hơn."),
    },
  ],
  badge: t("Sound Catcher", "Thợ săn âm thanh"),
  together: t("Stretch a rubber band around an open box and pluck it gently. Now pinch it in the middle and pluck one half. What happens to the note?", "Căng một sợi dây chun (dây thun) quanh chiếc hộp không nắp rồi gảy nhẹ. Sau đó giữ chặt ở giữa và gảy một nửa. Nốt nhạc thay đổi thế nào?"),
  sources: [
    { title: "UNSW Music Acoustics: Strings, standing waves and harmonics", url: "https://phys.unsw.edu.au/jw/strings.html" },
    { title: "UNSW Music Acoustics: What is a Sound Spectrum?", url: "https://newt.phys.unsw.edu.au/jw/sound.spectrum.html" },
    { title: "HyperPhysics: String Properties", url: "https://hyperphysics.gsu.edu/hbase/Music/stringa.html" },
    { title: "NIH: How Do We Hear?", url: "https://www.nidcd.nih.gov/health/how-do-we-hear" },
    { title: "Wikipedia: Đàn bầu", url: "https://en.wikipedia.org/wiki/%C4%90%C3%A0n_b%E1%BA%A7u" },
    { title: "Wikipedia: Double bass", url: "https://en.wikipedia.org/wiki/Double_bass" },
    { title: "Wikipedia: Hearing range", url: "https://en.wikipedia.org/wiki/Hearing_range" },
  ],
});
