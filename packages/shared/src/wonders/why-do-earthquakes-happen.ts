import { defineWonder, t } from "../wonder.ts";

// Real buildings sway about once every (floors / 10) seconds.
export const whyDoEarthquakesHappen = defineWonder({
  slug: "why-do-earthquakes-happen",
  color: "earth",
  icon: "🏙️",
  title: t("Shake the City", "Thành phố rung lắc"),
  hook: t("One street, four buildings. Which one will the ground rock?", "Một con phố, bốn tòa nhà. Mặt đất sẽ làm nhà nào lắc lư?"),
  guess: {
    question: t("Far from an earthquake, the ground sways gently and very slowly. Which building rocks the most?", "Ở xa nơi động đất, mặt đất đung đưa nhẹ và rất chậm. Nhà nào lắc lư nhiều nhất?"),
    choices: [t("The little house", "Ngôi nhà nhỏ"), t("They all rock the same", "Nhà nào cũng như nhau"), t("The very tall tower", "Tòa tháp rất cao")],
    correct: 2,
    why: t("Tall towers sway slowly by nature. Slow shaking matches them, so each push adds to the last.", "Tháp cao vốn đung đưa chậm. Rung chậm khớp nhịp với tháp nên cú đẩy sau cộng thêm vào cú trước."),
  },
  lab: {
    engine: "waves",
    config: {
      medium: "ground",
      rate: { name: t("Shakes each second", "Số lần rung mỗi giây"), unit: "Hz", min: 0.2, max: 8, step: 0.2, start: 3 },
      strength: { name: t("How hard the ground pushes", "Mặt đất đẩy mạnh cỡ nào"), start: 3 },
      landmarks: [
        { from: 0.2, to: 0.4, icon: "🏙️", name: t("The 30-floor tower rocks", "Tháp 30 tầng lắc lư") },
        { from: 0.8, to: 1.2, icon: "🏢", name: t("The 10-floor block rocks", "Tòa nhà 10 tầng lắc lư") },
        { from: 1.8, to: 2.2, icon: "🏘️", name: t("The 5-floor flats rock", "Khu tập thể 5 tầng lắc lư") },
        { from: 5, to: 8, icon: "🏠", name: t("The little house rattles", "Ngôi nhà nhỏ rung bần bật") },
      ],
    },
    missions: [
      { text: t("Rattle the little house", "Làm ngôi nhà nhỏ rung bần bật"), goal: { kind: "landmark", index: 3 } },
      { text: t("Rock the 10-floor block", "Làm tòa nhà 10 tầng lắc lư"), goal: { kind: "landmark", index: 1 } },
      { text: t("Rock the tallest tower with the gentlest push", "Làm tháp cao nhất lắc lư chỉ bằng cú đẩy nhẹ nhất"), goal: { kind: "landmark", index: 0, maxStrength: 1 } },
    ],
    kids: [
      { text: t("Rattle the little house", "Làm ngôi nhà nhỏ rung bần bật"), goal: { kind: "landmark", index: 3 } },
      { text: t("Rock the very tall tower", "Làm tòa tháp thật cao lắc lư"), goal: { kind: "landmark", index: 0 } },
      { text: t("Rock the tower with a gentle push", "Đẩy nhẹ thôi mà tháp cao vẫn lắc"), goal: { kind: "landmark", index: 0, maxStrength: 2 } },
    ],
    shots: [
      null,
      null,
      { rate: 1, strength: 4 },
      { rate: 6, strength: 3 },
    ],
  },
  story: [
    { icon: "🧩", title: t("A cracked shell", "Lớp vỏ nứt"), body: t("Earth's hard outside is split into giant pieces called plates. They creep along about as fast as your fingernails grow.", "Lớp vỏ cứng của Trái Đất vỡ thành những mảnh khổng lồ gọi là mảng kiến tạo. Chúng nhích đi chậm như móng tay bạn mọc.") },
    { icon: "🪨", title: t("Stuck, stuck, SNAP!", "Kẹt, kẹt, rồi TRƯỢT!"), body: t("Rough rocks get stuck, but the plates keep pushing. The rock bends for years. Then it suddenly slips along a crack called a fault. That is an earthquake.", "Đá sần sùi bị kẹt lại, nhưng các mảng vẫn cứ đẩy. Đá cong dần suốt nhiều năm. Rồi nó bất ngờ trượt theo vết nứt gọi là đứt gãy. Đó là động đất.") },
    { icon: "〰️", title: t("Waves race away", "Sóng chạy đi khắp nơi"), body: t("The slip sends waves through the ground, like ripples in a pond. Some shake fast and some roll slowly.", "Cú trượt gửi những đợt sóng qua lòng đất, giống gợn sóng trên mặt ao. Có sóng rung nhanh, có sóng đung đưa chậm.") },
    { icon: "🎵", title: t("Every building has a beat", "Mỗi tòa nhà có một nhịp"), body: t("It's like a swing: small pushes at the right time make it go high. Little houses have a quick beat and tall towers have a slow one. Engineers plan for this.", "Giống như chơi xích đu: đẩy nhẹ mà đúng nhịp thì xích đu bay cao. Nhà nhỏ có nhịp nhanh, tháp cao có nhịp chậm. Kỹ sư tính trước điều này khi xây nhà.") },
  ],
  prove: [
    {
      question: t("Plates move all the time. Why don't we feel shaking all the time?", "Các mảng luôn di chuyển. Vì sao ta không thấy rung suốt ngày?"),
      choices: [t("Rocks stick for years, then slip at once", "Đá kẹt lại nhiều năm rồi trượt một lần"), t("Plates only move at night", "Các mảng chỉ di chuyển ban đêm"), t("The sea holds them still, except on Mondays", "Biển giữ chúng đứng yên, trừ ngày thứ Hai")],
      correct: 0,
      why: t("The push is stored up in bent rock. The shaking comes when the rock slips.", "Sức đẩy dồn lại trong khối đá bị cong. Khi đá trượt, mặt đất mới rung."),
    },
    {
      question: t("The ground shakes very fast, many times a second. Which building feels it most?", "Mặt đất rung rất nhanh, nhiều lần mỗi giây. Nhà nào rung nhiều nhất?"),
      choices: [t("A 50-floor tower", "Tháp 50 tầng"), t("A one-floor house", "Nhà một tầng"), t("A 30-floor tower", "Tháp 30 tầng")],
      correct: 1,
      why: t("Low buildings have a quick beat, so quick shaking matches them.", "Nhà thấp có nhịp nhanh nên khớp với rung nhanh."),
    },
  ],
  badge: t("Quake Detective", "Thám tử động đất"),
  together: t("Stand one short and one long piece of dry spaghetti in a lump of clay. Put a small ball of clay on each tip. Slide the base slowly, then fast. Which one dances?", "Cắm một sợi mì Ý khô ngắn và một sợi dài vào cục đất nặn. Gắn viên đất nặn nhỏ lên mỗi đầu. Đẩy đế qua lại thật chậm, rồi thật nhanh. Sợi nào nhảy múa?"),
  sources: [
    { title: "IRIS: Building Resonance", url: "https://www.iris.edu/hq/inclass/animation/building_resonance_the_resonant_frequency_of_different_seismic_waves" },
    { title: "Michigan Tech: Where Do Earthquakes Happen?", url: "https://www.mtu.edu/geo/community/seismology/learn/earthquake-location/" },
    { title: "USGS: How Earthquakes Happen", url: "https://pubs.usgs.gov/gip/earthq1/how.html" },
  ],
});
