import { defineWonder, t } from "../wonder.ts";

// Ranges are simplified so that each voice has its own place on the slider.
// Blue whale calls reach up to about 40 Hz, ships 20 to 200 Hz, and humpback
// song about 80 to 4,000 Hz.
export const howWhalesTalk = defineWonder({
  slug: "how-whales-talk",
  color: "ocean",
  icon: "🐋",
  title: t("The Song You Can't Hear", "Bài ca không nghe thấy"),
  hook: t("Tune your voice down, down, down, until a blue whale answers.", "Hạ giọng thật trầm, trầm nữa, cho đến khi cá voi xanh trả lời."),
  guess: {
    question: t("A blue whale is one of the loudest animals on Earth. One sings near your boat. What might you hear?", "Cá voi xanh là một trong những loài kêu to nhất Trái Đất. Một con hát gần thuyền bạn. Bạn có thể nghe thấy gì?"),
    choices: [t("A roar like thunder", "Tiếng gầm như sấm"), t("Nothing at all", "Chẳng nghe thấy gì"), t("A high whistle", "Tiếng huýt sáo cao vút")],
    correct: 1,
    why: t("Many of its notes are too low for human ears, even though they are very strong.", "Nhiều nốt của nó quá trầm so với tai người, dù phát ra rất mạnh."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "sound",
      rate: { name: t("Vibrations each second", "Số lần rung mỗi giây"), unit: "Hz", min: 10, max: 400, step: 5, start: 270 },
      strength: { name: t("Loudness", "Độ to"), start: 2 },
      landmarks: [
        { from: 10, to: 19, icon: "🐋", name: t("Blue whale notes, too low for your ears", "Nốt của cá voi xanh, quá trầm so với tai bạn") },
        { from: 20, to: 80, icon: "🚢", name: t("Ship rumble, right on top of whale calls", "Tiếng tàu ầm ì, đè lên tiếng gọi của cá voi") },
        { from: 100, to: 250, icon: "🗣️", name: t("Grown-ups talking", "Người lớn nói chuyện") },
        { from: 300, to: 400, icon: "🎶", name: t("Some of a humpback's song", "Một phần bài hát của cá voi lưng gù") },
      ],
    },
    missions: [
      { text: t("Sing a note from a humpback's song", "Hát một nốt trong bài của cá voi lưng gù"), goal: { kind: "landmark", index: 3 } },
      { text: t("Find the rumble that hides whale calls", "Tìm tiếng ầm ì che mất tiếng gọi của cá voi"), goal: { kind: "landmark", index: 1 } },
      { text: t("Call a whale far, far away. People must not hear you!", "Gọi một chú cá voi ở rất, rất xa. Đừng để con người nghe thấy!"), goal: { kind: "landmark", index: 0, minStrength: 5 } },
    ],
    kids: [
      { text: t("Sing along with a humpback whale", "Hát cùng cá voi lưng gù"), goal: { kind: "landmark", index: 3 } },
      { text: t("Rumble like a big ship", "Kêu ầm ì như con tàu lớn"), goal: { kind: "landmark", index: 1 } },
      { text: t("Sing too low for people to hear", "Hát trầm đến mức người không nghe thấy"), goal: { kind: "landmark", index: 0 } },
    ],
    shots: [
      null,
      { rate: 350, strength: 3 },
      null,
      { rate: 50, strength: 5 },
    ],
  },
  story: [
    { icon: "🌊", title: t("Sound beats sight", "Tai thắng mắt"), body: t("The deep sea is dark, and even clear water hides things far away. Sound travels much farther. A blue whale's call may reach another whale up to 1,600 km away.", "Dưới biển sâu trời tối om, nước trong cũng không nhìn được xa. Âm thanh thì đi xa hơn nhiều. Tiếng gọi của cá voi xanh có thể tới tai một con khác cách đến 1.600 km.") },
    { icon: "🎶", title: t("The humpback's concert", "Buổi hòa nhạc của cá voi lưng gù"), body: t("Male humpbacks sing long songs with parts that repeat. Males in one group sing nearly the same song. Little by little, everybody changes the tune.", "Cá voi lưng gù đực hát những bài dài, có đoạn lặp lại. Các con đực trong một vùng hát gần giống nhau. Dần dần, cả nhóm cùng đổi giai điệu.") },
    { icon: "🫧", title: t("Singing without losing air", "Hát mà không mất hơi"), body: t("Big whales push air past a fatty cushion in the throat. It shakes and makes a deep sound. They can catch the air in a sac and use it again.", "Cá voi lớn đẩy hơi qua một tấm đệm mỡ trong họng. Tấm đệm rung lên, tạo ra âm trầm. Chúng giữ hơi lại trong một cái túi rồi có thể dùng tiếp.") },
    { icon: "🚢", title: t("Please turn it down", "Xin nhỏ tiếng thôi"), body: t("Big ships make low sounds, just like whales. When fewer ships sailed in one Canadian bay in 2001, the whales there had less stress.", "Tàu lớn phát ra âm trầm, giống cá voi. Năm 2001, khi một vịnh ở Canada vắng tàu hơn, cá voi ở đó bớt căng thẳng.") },
  ],
  prove: [
    {
      question: t("Which sound shakes the slowest?", "Âm thanh nào rung chậm nhất?"),
      choices: [t("Your teacher's voice", "Giọng cô giáo"), t("A humpback's high squeak", "Tiếng ré cao của cá voi lưng gù"), t("A blue whale's deep note", "Nốt trầm của cá voi xanh")],
      correct: 2,
      why: t("Slow shaking makes a low sound. Blue whales sing at the very bottom.", "Rung chậm thì âm trầm. Cá voi xanh hát ở tận dưới cùng."),
    },
    {
      question: t("Ships slow down and get quieter. What gets easier for whales?", "Tàu đi chậm lại và êm hơn. Cá voi sẽ dễ làm gì hơn?"),
      choices: [t("Hearing each other", "Nghe thấy nhau"), t("Breathing under water", "Thở dưới nước"), t("Seeing in the dark", "Nhìn trong bóng tối")],
      correct: 0,
      why: t("With less rumble in the way, their calls can be heard farther off.", "Bớt tiếng ầm ì thì tiếng gọi của chúng được nghe thấy từ xa hơn."),
    },
  ],
  badge: t("Whale Whisperer", "Bạn thân của cá voi"),
  together: t("Put an ear flat on a wooden table. Ask someone to tap the far end softly. Then lift your head and listen again. Which way is louder?", "Áp một tai xuống mặt bàn gỗ. Nhờ ai đó gõ thật khẽ ở đầu bàn bên kia. Rồi ngẩng đầu lên và nghe lại. Lần nào to hơn?"),
  sources: [
    { title: "NOAA Fisheries: Blue Whale", url: "https://www.fisheries.noaa.gov/species/blue-whale" },
    { title: "Discovery of Sound in the Sea: Blue Whale", url: "https://dosits.org/galleries/audio-gallery/marine-mammals/baleen-whales/blue-whale/" },
    { title: "University of Southern Denmark: Baleen whales evolved a unique larynx", url: "https://www.sdu.dk/en/om-sdu/institutter-centre/i_biologi/nyheder/baleen-whales" },
    { title: "National Geographic: Mysterious new humpback whale “song”", url: "https://www.nationalgeographic.com/animals/article/151207-humpback-whales-sounds-noises-oceans-animals" },
    { title: "NBC News: Quieter oceans can make for less-stressed right whales", url: "https://www.nbcnews.com/id/wbna46312983" },
    { title: "Wikipedia: Whale vocalization", url: "https://en.wikipedia.org/wiki/Whale_vocalization" },
    { title: "Wikipedia: Baleen whale", url: "https://en.wikipedia.org/wiki/Baleen_whale" },
  ],
});
