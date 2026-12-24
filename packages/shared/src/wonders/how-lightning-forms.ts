import { defineWonder, t } from "../wonder.ts";

export const howLightningForms = defineWonder({
  slug: "how-lightning-forms",
  color: "night",
  icon: "⚡",
  title: t("Spark in the Cloud", "Tia lửa trong mây"),
  hook: t("Load a storm cloud until it flashes. One thing in there will surprise you!", "Nạp điện cho đám mây đến khi lóe sáng. Trong mây có một thứ rất bất ngờ!"),
  guess: {
    question: t("It is a hot summer day. What bumps together inside a cloud to make lightning?", "Một ngày hè nóng nực. Thứ gì va vào nhau trong mây để tạo ra sét?"),
    choices: [t("Bits of ice", "Những hạt băng"), t("Two big clouds", "Hai đám mây lớn"), t("Hot stones", "Những hòn đá nóng")],
    correct: 0,
    why: t("High up, a storm cloud is freezing cold, even in summer. Ice bits bump there and get charged.", "Trên cao, trong mây dông lạnh dưới 0 °C, kể cả mùa hè. Các hạt băng va nhau ở đó và nhiễm điện."),
  },
  lab: {
    engine: "tune",
    config: {
      scene: "lightning",
      icon: "⚡",
      sliders: [
        { name: t("Wind blowing up", "Gió thổi ngược lên"), icon: "🌬️", unit: "/10", min: 0, max: 10, step: 1, start: 3 },
        { name: t("Ice bits in the cloud", "Hạt băng trong mây"), icon: "🧊", unit: "/10", min: 0, max: 10, step: 1, start: 3 },
      ],
      formula: { kind: "product", base: 1, factors: [1, 1] },
      output: { name: t("Electric charge", "Điện tích trong mây"), unit: "/100", digits: 0 },
      bands: [
        { below: 10, name: t("Quiet cloud: hardly any charge", "Mây yên ắng: hầu như không có điện"), mood: "low" },
        { below: 50, name: t("Charge is piling up", "Điện tích đang dồn lại"), mood: "good" },
        { below: null, name: t("Flash! A giant spark jumps", "Lóe sáng! Tia lửa điện khổng lồ phóng ra"), mood: "high" },
      ],
    },
    missions: [
      { text: t("Load the cloud until it flashes", "Nạp điện đến khi đám mây lóe sáng"), goal: { kind: "band", index: 2 } },
      { text: t("Make a flash with ice at 5 or less", "Tạo tia chớp khi hạt băng chỉ từ 5 trở xuống"), goal: { kind: "band", index: 2, where: [{ slider: 1, max: 5 }] } },
      { text: t("Wind is at 10. Keep the cloud quiet anyway", "Gió ở mức 10. Vẫn giữ cho đám mây yên ắng"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 10 }] } },
    ],
    kids: [
      { text: t("Fill the cloud with ice, but make no flash", "Cho mây thật nhiều băng, nhưng chưa lóe sáng"), goal: { kind: "band", index: 1, where: [{ slider: 1, min: 8 }] } },
      { text: t("Make a giant flash of lightning", "Tạo một tia chớp khổng lồ"), goal: { kind: "band", index: 2 } },
      { text: t("Blow a strong wind, but keep the cloud quiet", "Cho gió thổi mạnh mà mây vẫn yên ắng"), goal: { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] } },
    ],
    shots: [
      null,
      { values: [10, 10] },
      null,
      null,
    ],
  },
  story: [
    { icon: "🧊", title: t("Bump, bump, bump", "Va, va, va"), body: t("Wind carries tiny ice crystals up. Heavier soft hail sinks or hangs still. They bump, and charge moves from one to the other, like when a balloon rubs your hair. Our lab keeps it simple.", "Gió đưa những tinh thể băng nhỏ xíu lên cao. Hạt mưa đá mềm nặng hơn nên rơi xuống hoặc lơ lửng. Chúng va nhau và truyền điện cho nhau, như khi cọ bóng bay vào tóc. Trò chơi này đã làm đơn giản đi.") },
    { icon: "🔋", title: t("Plus on top, minus below", "Dương ở trên, âm ở dưới"), body: t("The light crystals collect at the top with plus charge. The hail stays lower with minus charge. When the difference is too big, a giant spark leaps through the air.", "Tinh thể nhẹ dồn lên đỉnh mây, mang điện dương. Hạt mưa đá mềm ở phía dưới, mang điện âm. Khi chênh lệch quá lớn, một tia lửa điện khổng lồ phóng qua không khí.") },
    { icon: "🔊", title: t("Why thunder rumbles", "Vì sao có tiếng sấm"), body: t("Lightning heats the air so fast that the air bursts outward. That is thunder. Light arrives first. From a safe place indoors, count the seconds until the sound: every 3 seconds is about 1 km.", "Sét làm không khí nóng lên quá nhanh nên bung ra. Đó là tiếng sấm. Ánh sáng đến trước. Khi đã ở trong nhà, hãy đếm số giây đến lúc nghe sấm: cứ 3 giây là khoảng 1 km.") },
    { icon: "🏠", title: t("Hear thunder? Go inside", "Nghe sấm? Vào nhà ngay"), body: t("A solid house or a closed car keeps you safe. Never wait under a tree. Leave fields and water. Indoors, stay away from windows, taps and plugged-in things. Go out 30 minutes after the last thunder.", "Nhà kiên cố hoặc ô tô đóng kín cửa là nơi an toàn. Đừng trú dưới gốc cây. Rời khỏi đồng trống và ao hồ. Trong nhà, tránh cửa sổ, vòi nước và đồ đang cắm điện. Sau tiếng sấm cuối 30 phút hãy ra ngoài.") },
  ],
  prove: [
    {
      question: t("You are playing football and hear thunder far away. What do you do?", "Bạn đang đá bóng thì nghe tiếng sấm ở xa. Bạn làm gì?"),
      choices: [t("Stand under the tallest tree", "Đứng dưới cái cây cao nhất"), t("Go into a solid building", "Vào một ngôi nhà kiên cố"), t("Play on until it rains", "Chơi tiếp đến khi mưa")],
      correct: 1,
      why: t("If you can hear thunder, lightning is close enough to reach you. A solid building keeps you safe.", "Nghe được sấm nghĩa là sét đủ gần để đánh tới chỗ bạn. Nhà kiên cố giữ bạn an toàn."),
    },
    {
      question: t("A cloud has strong wind but no ice at all. What will most likely happen?", "Một đám mây có gió mạnh nhưng không có hạt băng nào. Chuyện gì dễ xảy ra nhất?"),
      choices: [t("The biggest flash ever", "Tia chớp lớn chưa từng thấy"), t("The cloud turns to stone", "Đám mây hóa đá"), t("Little or no lightning", "Rất ít hoặc không có sét")],
      correct: 2,
      why: t("Without ice bits bumping, hardly any charge builds up.", "Không có hạt băng va nhau thì hầu như không có điện tích dồn lại."),
    },
  ],
  badge: t("Storm Detective", "Thám tử mây dông"),
  together: t("On a dry day, turn off the lights. Rub a balloon on a wool sweater, then bring a metal spoon close. Can you hear or see a tiny spark? It is harmless, and it is lightning's little cousin.", "Vào ngày khô ráo, hãy tắt đèn. Cọ quả bóng bay vào áo len rồi đưa chiếc thìa kim loại lại gần. Bạn có nghe hay thấy tia lửa nhỏ xíu không? Nó vô hại, và là em út của tia sét đấy."),
  sources: [
    { title: "US National Weather Service: Lightning Safety Awareness Week (myths and facts)", url: "https://www.weather.gov/okx/LightningSafetyAwarenessWeek" },
    { title: "US National Weather Service: Thunderstorm Electrification", url: "https://www.weather.gov/safety/lightning-science-electrification" },
    { title: "US National Weather Service: Lightning Tips", url: "https://www.weather.gov/safety/lightning-tips" },
    { title: "US National Weather Service: Lightning Indoors", url: "https://www.weather.gov/safety/lightning-indoors" },
    { title: "NOAA National Severe Storms Laboratory: Lightning Basics", url: "https://www.nssl.noaa.gov/education/svrwx101/lightning/" },
    { title: "Pháp Luật TP.HCM: Hướng dẫn phòng, tránh sét của Ban Chỉ đạo quốc gia về Phòng, chống thiên tai", url: "https://plo.vn/huong-dan-giam-thieu-thiet-hai-va-phong-tranh-set-danh-post794399.html" },
    { title: "Sài Gòn Giải Phóng: Việt Nam ứng phó thế nào với 2 triệu cú sét?", url: "https://www.sggp.org.vn/viet-nam-ung-pho-the-nao-voi-2-trieu-cu-set-post743327.html" },
    { title: "Physics Today: Runaway breakdown and the mysteries of lightning", url: "https://physicstoday.aip.org/features/runaway-breakdown-and-the-mysteries-of-lightning" },
    { title: "WMO: Megaflash lightning record", url: "https://wmo.int/media/news/wmo-certifies-megaflash-lightning-record-usa" },
    { title: "VietnamPlus: Quy định mới về tiếp nhận thông tin cấp cứu ngoại viện (113)", url: "https://www.vietnamplus.vn/quy-dinh-moi-nhat-ve-tiep-nhan-thong-tin-va-quy-trinh-cap-cuu-ngoai-vien-post1145542.vnp" },
  ],
});
