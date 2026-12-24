import { defineWonder, t } from "../wonder.ts";

export const theMoonKeepsOneFace = defineWonder({
  slug: "the-moon-keeps-one-face",
  color: "night",
  icon: "🌗",
  title: t("The Moon's Hidden Side", "Mặt khuất của Mặt Trăng"),
  hook: t("The Moon never shows us its back. Can you send sunlight there?", "Mặt Trăng luôn giấu ta một phía. Bạn chiếu nắng tới đó được không?"),
  guess: {
    question: t("The Moon always hides its far side from us. Is it dark there?", "Mặt Trăng luôn giấu ta mặt xa của nó. Ở đó có tối không?"),
    choices: [t("Yes, it is dark forever", "Có, tối mãi mãi"), t("No, it has days and nights", "Không, ở đó cũng có ngày và đêm"), t("No, the Sun always shines there", "Không, ở đó lúc nào cũng nắng")],
    correct: 1,
    why: t("The far side is hidden from us, not from the Sun. It gets about two weeks of day, then two weeks of night.", "Mặt xa khuất mắt ta chứ không khuất Mặt Trời. Ở đó ngày dài khoảng hai tuần, rồi đêm cũng khoảng hai tuần."),
  },
  lab: {
    engine: "orbit",
    config: {
      view: "phase",
      startDeg: 130,
      arcs: [
        { from: 347, to: 13, name: t("New Moon: the far side is all sunny", "Trăng mới: mặt xa ngập nắng") },
        { from: 14, to: 77, name: t("Crescent: the far side is mostly sunny", "Trăng lưỡi liềm: mặt xa phần lớn có nắng") },
        { from: 78, to: 102, name: t("Half Moon: both sides share the sunlight", "Trăng bán nguyệt: hai mặt chia đều nắng") },
        { from: 103, to: 166, name: t("More than half: the far side is mostly dark", "Trăng khuyết: mặt xa phần lớn là đêm") },
        { from: 167, to: 193, name: t("Full Moon: the far side is all dark", "Trăng tròn: mặt xa tối hẳn") },
        { from: 194, to: 257, name: t("More than half: the far side is mostly dark", "Trăng khuyết: mặt xa phần lớn là đêm") },
        { from: 258, to: 282, name: t("Half Moon: both sides share the sunlight", "Trăng bán nguyệt: hai mặt chia đều nắng") },
        { from: 283, to: 346, name: t("Crescent: the far side is mostly sunny", "Trăng lưỡi liềm: mặt xa phần lớn có nắng") },
      ],
    },
    missions: [
      { text: t("Fill the whole far side with sunlight", "Cho nắng chiếu khắp mặt xa"), goal: { kind: "arc", arcs: [0] } },
      { text: t("Share the sunlight equally between both sides", "Chia đều nắng cho cả hai mặt"), goal: { kind: "arc", arcs: [2, 6] } },
      { text: t("Make it midnight in the middle of the far side", "Làm cho giữa mặt xa đúng nửa đêm"), goal: { kind: "arc", arcs: [4] } },
    ],
    kids: [
      { text: t("Light up the whole far side", "Cho mặt xa ngập tràn nắng"), goal: { kind: "arc", arcs: [0] } },
      { text: t("Make the far side all dark", "Làm cho mặt xa tối hẳn"), goal: { kind: "arc", arcs: [4] } },
      { text: t("Give both sides the same sunlight", "Chia nắng cho hai mặt bằng nhau"), goal: { kind: "arc", arcs: [2, 6] } },
    ],
    shots: [
      null,
      { deg: 90 },
      null,
      null,
    ],
  },
  story: [
    { icon: "🙈", title: t("Hidden, not dark", "Khuất chứ không tối"), body: t("When we see no Moon at all, the far side is having a bright, sunny day. When our Moon is full, it is night over there.", "Khi ta không thấy trăng đâu cả, mặt xa đang là ban ngày đầy nắng. Khi ta thấy trăng tròn thì ở đó là ban đêm.") },
    { icon: "🌀", title: t("The Moon does spin", "Mặt Trăng vẫn tự quay"), body: t("The Moon goes around Earth in about 27 days. It also spins once in about 27 days. The two match, so the same face always points at us.", "Mặt Trăng đi một vòng quanh Trái Đất mất khoảng 27 ngày. Nó tự quay một vòng cũng mất khoảng 27 ngày. Hai nhịp khớp nhau nên một mặt luôn hướng về ta.") },
    { icon: "🌍", title: t("Earth was the brake", "Trái Đất là cái phanh"), body: t("Long ago the Moon spun faster. Earth's pull stretched it a tiny bit and slowed its spin, until one spin took as long as one trip around us.", "Ngày xưa Mặt Trăng quay nhanh hơn. Lực hút của Trái Đất kéo nó hơi phình ra và hãm nó chậm dần, đến khi một vòng tự quay dài bằng một vòng quanh ta.") },
    { icon: "📸", title: t("The first peek", "Lần đầu nhìn thấy"), body: t("Nobody had ever seen the far side until 1959. That year a spacecraft flew behind the Moon and took photos.", "Trước năm 1959, chưa ai từng thấy mặt xa. Năm ấy, một tàu vũ trụ bay ra phía sau Mặt Trăng và chụp ảnh gửi về.") },
  ],
  prove: [
    {
      question: t("What if the Moon went around us without spinning at all?", "Nếu Mặt Trăng đi quanh ta mà không hề tự quay thì sao?"),
      choices: [t("We would still see just one face", "Ta vẫn chỉ thấy một mặt"), t("It would fall to Earth", "Nó sẽ rơi xuống Trái Đất"), t("We would see all its sides in turn", "Ta sẽ lần lượt thấy mọi phía")],
      correct: 2,
      why: t("It keeps one face to us only because it turns as it goes around.", "Nó giữ được một mặt hướng về ta chính là nhờ vừa đi vòng vừa tự quay."),
    },
    {
      question: t("You camp in the middle of the far side. What will you never see in the sky?", "Bạn cắm trại ở giữa mặt xa. Trên trời, bạn sẽ không bao giờ thấy gì?"),
      choices: [t("Earth", "Trái Đất"), t("The Sun", "Mặt Trời"), t("The stars", "Các ngôi sao")],
      correct: 0,
      why: t("The far side always faces away from Earth. The Sun still rises and sets there.", "Mặt xa luôn quay lưng về phía Trái Đất. Còn Mặt Trời vẫn mọc và lặn ở đó."),
    },
  ],
  badge: t("Far Side Explorer", "Nhà thám hiểm mặt xa"),
  together: t("One person sits still and is Earth. Walk around them, always facing them. Did you see every wall of the room? Then you spun once too!", "Một người ngồi yên làm Trái Đất. Bạn đi một vòng quanh, mặt luôn nhìn về người đó. Bạn có lần lượt thấy cả bốn bức tường không? Vậy là bạn cũng đã tự quay một vòng!"),
  sources: [
    { title: "NASA: Top Moon Questions", url: "https://science.nasa.gov/moon/top-moon-questions/" },
    { title: "NASA: Tidal Locking", url: "https://science.nasa.gov/moon/tidal-locking/" },
    { title: "Wikipedia: Far side of the Moon", url: "https://en.wikipedia.org/wiki/Far_side_of_the_Moon" },
  ],
});
