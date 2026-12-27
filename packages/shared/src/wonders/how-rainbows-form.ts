import { defineWonder, t } from "../wonder.ts";

export const howRainbowsForm = defineWonder({
  slug: "how-rainbows-form",
  color: "sky",
  icon: "🌈",
  title: t("Tune a Rainbow", "Chỉnh màu cầu vồng"),
  hook: t("Speed up the wiggle of light and watch its color change.", "Cho ánh sáng rung nhanh hơn và xem màu của nó đổi nhé."),
  guess: {
    question: t("Red light and violet light are both light. What makes them different?", "Ánh sáng đỏ và ánh sáng tím đều là ánh sáng. Chúng khác nhau ở điểm nào?"),
    choices: [t("Red light is brighter", "Ánh sáng đỏ sáng hơn"), t("Violet light wiggles faster", "Ánh sáng tím rung nhanh hơn"), t("Red light is made by rain", "Ánh sáng đỏ do mưa tạo ra")],
    correct: 1,
    why: t("Light is a wave. A slow wiggle looks red, and a fast wiggle looks violet. Brightness does not change the color.", "Ánh sáng là sóng. Sóng rung chậm có màu đỏ, rung nhanh có màu tím. Sáng hay mờ không làm đổi màu."),
  },
  lab: {
    engine: "waves",
    // Colour bands in terahertz from the visible spectrum table. Real edges blend into each other.
    config: {
      medium: "light",
      rate: { name: t("Wiggles (trillions each second)", "Số lần rung (nghìn tỉ lần mỗi giây)"), unit: "THz", min: 400, max: 780, step: 10, start: 560 },
      strength: { name: t("Brightness", "Độ sáng"), start: 3 },
      landmarks: [
        { from: 400, to: 470, icon: "🔴", name: t("Red: the outside edge, bent the least", "Đỏ: mép ngoài cùng, bị bẻ cong ít nhất") },
        { from: 480, to: 500, icon: "🟠", name: t("Orange: just inside red", "Cam: ngay phía trong màu đỏ") },
        { from: 510, to: 520, icon: "🟡", name: t("Yellow: a very thin stripe", "Vàng: một dải rất mảnh") },
        { from: 530, to: 590, icon: "🟢", name: t("Green: the middle of the bow", "Lục: giữa cầu vồng") },
        { from: 600, to: 660, icon: "🔵", name: t("Blue: near the inside", "Lam: gần phía trong") },
        { from: 670, to: 780, icon: "🟣", name: t("Violet: the inside edge, bent the most", "Tím: mép trong cùng, bị bẻ cong nhiều nhất") },
      ],
    },
    missions: [
      { text: t("Make the color on the outside edge of the bow", "Tạo màu ở mép ngoài cùng của cầu vồng"), goal: { kind: "landmark", index: 0 } },
      { text: t("Make the color that a raindrop bends the most", "Tạo màu bị giọt mưa bẻ cong nhiều nhất"), goal: { kind: "landmark", index: 5 } },
      { text: t("Make a bright stripe between orange and green", "Tạo một dải thật sáng nằm giữa cam và lục"), goal: { kind: "landmark", index: 2, minStrength: 5 } },
    ],
    kids: [
      { text: t("Paint the red edge of the rainbow", "Tô mép đỏ của cầu vồng"), goal: { kind: "landmark", index: 0 } },
      { text: t("Find the blue near the inside", "Tìm màu lam gần phía trong"), goal: { kind: "landmark", index: 4 } },
      { text: t("Wiggle fast to make bright violet", "Rung thật nhanh để ra màu tím rực rỡ"), goal: { kind: "landmark", index: 5, minStrength: 4 } },
    ],
    shots: [
      null,
      null,
      { rate: 430, strength: 3 },
      null,
    ],
  },
  story: [
    { icon: "🎨", title: t("White light hides colors", "Ánh sáng trắng giấu nhiều màu"), body: t("Sunlight looks white, but every rainbow color is mixed inside it. Each color wiggles at its own speed.", "Ánh nắng trông có vẻ trắng, nhưng mọi màu cầu vồng trộn lẫn trong đó. Mỗi màu rung nhanh chậm khác nhau.") },
    { icon: "💧", title: t("Bend, bounce, bend", "Bẻ cong, dội lại, bẻ cong"), body: t("Light bends as it enters a raindrop, bounces off the back, and bends again on the way out. Violet bends more than red, so the colors spread apart.", "Ánh sáng bị bẻ cong khi vào giọt mưa, dội lại ở mặt sau, rồi bị bẻ cong lần nữa khi đi ra. Màu tím cong nhiều hơn màu đỏ, nên các màu tách ra.") },
    { icon: "👁️", title: t("One drop, one color", "Mỗi giọt một màu"), body: t("Each drop sends out all the colors, but only one of them hits your eye. Higher drops give you red and lower drops give you violet. Millions of drops paint the bow!", "Mỗi giọt mưa tỏa ra đủ màu, nhưng chỉ một màu lọt vào mắt bạn. Giọt ở cao cho màu đỏ, giọt ở thấp cho màu tím. Hàng triệu giọt cùng vẽ nên cầu vồng!") },
    { icon: "⭕", title: t("Your very own circle", "Vòng tròn của riêng bạn"), body: t("A rainbow is really a full circle, but the ground hides the bottom. From a plane you may see it all. And your friend's rainbow comes from different drops than yours.", "Cầu vồng thật ra là cả một vòng tròn, nhưng mặt đất che mất phần dưới. Từ máy bay, bạn có thể thấy trọn vòng. Còn cầu vồng mà người bên cạnh nhìn thấy lại do những giọt mưa khác tạo nên.") },
  ],
  prove: [
    {
      question: t("It rains, then the Sun comes out. Where do you look for a rainbow?", "Trời mưa rồi hửng nắng. Bạn tìm cầu vồng ở đâu?"),
      choices: [t("Right beside the Sun", "Ngay cạnh Mặt Trời"), t("Straight up above you", "Ngay trên đỉnh đầu của bạn"), t("With the Sun behind you", "Quay lưng về phía Mặt Trời")],
      correct: 2,
      why: t("Drops send the light back, so the Sun must be behind you and the rain in front.", "Giọt mưa hắt ánh sáng trở lại, nên Mặt Trời phải ở sau lưng còn mưa ở trước mặt."),
    },
    {
      question: t("You make red light much brighter. What color is it now?", "Bạn làm ánh sáng đỏ sáng hơn nhiều. Giờ nó màu gì?"),
      choices: [t("Still red", "Vẫn là đỏ"), t("Violet", "Đổi thành tím"), t("Green", "Đổi thành lục")],
      correct: 0,
      why: t("Color comes from how fast the wave wiggles, not from how strong it is.", "Màu phụ thuộc vào sóng rung nhanh hay chậm, không phải mạnh hay yếu."),
    },
  ],
  badge: t("Rainbow Tuner", "Nghệ nhân cầu vồng"),
  together: t("On a sunny morning or late afternoon, stand with your backs to the Sun while a grown-up sprays a fine mist from a hose. Never look at the Sun. Who sees the colors first?", "Vào sáng sớm hoặc chiều muộn có nắng, cùng đứng quay lưng về phía Mặt Trời trong khi người lớn phun sương bằng vòi nước. Đừng nhìn vào Mặt Trời nhé. Ai thấy màu trước?"),
  togetherGrownUp: t("On a sunny morning or late afternoon, stand with your backs to the Sun and spray a fine mist from a hose. Never look at the Sun. Who sees the colors first?", "Vào sáng sớm hoặc chiều muộn có nắng, cùng đứng quay lưng về phía Mặt Trời và phun sương bằng vòi nước. Đừng nhìn vào Mặt Trời nhé. Ai thấy màu trước?"),
  sources: [
    { title: "Met Office: Rainbows", url: "https://www.metoffice.gov.uk/weather/learn-about/weather/optical-effects/rainbows" },
    { title: "National Geographic Education: Rainbow", url: "https://education.nationalgeographic.org/resource/rainbow/" },
    { title: "Plus Magazine, University of Cambridge: Rainbows", url: "https://plus.maths.org/content/rainbows" },
    { title: "Wikipedia: Visible spectrum", url: "https://en.wikipedia.org/wiki/Visible_spectrum" },
    { title: "Wikipedia: Rainbow", url: "https://en.wikipedia.org/wiki/Rainbow" },
  ],
});
