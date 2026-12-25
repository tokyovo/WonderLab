import { defineTopic, svg } from "../../define.ts";

export const whyFirefliesGlow = defineTopic({
  slug: "why-fireflies-glow",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#F4F1EA"><circle cx="24" cy="20" r="1.4"/><circle cx="70" cy="12" r="1.1"/><circle cx="120" cy="26" r="1.4"/><circle cx="196" cy="14" r="1.2"/><circle cx="300" cy="20" r="1.4"/><circle cx="150" cy="8" r="1"/></g>
     <path d="M268 18 a18 18 0 1 0 14 28 a15 15 0 1 1 -14 -28 Z" fill="#F4F1EA"/>
     <path d="M0 116 Q30 78 62 104 Q92 66 130 102 Q170 74 204 104 Q246 72 280 100 Q304 86 320 96 L320 200 L0 200 Z" fill="#1B3A4B"/>
     <path d="M0 146 Q80 124 160 144 T320 138 L320 200 L0 200 Z" fill="#17513F"/>
     <path d="M0 174 Q90 156 180 172 T320 168 L320 200 L0 200 Z" fill="#0E3B2E"/>
     <g stroke="#2A9D8F" stroke-width="3" stroke-linecap="round" fill="none"><path d="M18 200 Q22 172 12 152"/><path d="M30 200 Q32 178 42 162"/><path d="M46 200 Q46 184 56 176"/><path d="M296 200 Q296 174 308 156"/><path d="M282 200 Q282 180 272 166"/><path d="M308 200 Q310 184 318 174"/></g>
     <g fill="#D4F25A" opacity="0.2"><circle cx="124" cy="108" r="46"/><circle cx="124" cy="108" r="32"/><circle cx="66" cy="62" r="13"/><circle cx="222" cy="58" r="11"/><circle cx="292" cy="112" r="13"/><circle cx="40" cy="126" r="11"/><circle cx="60" cy="170" r="16"/></g>
     <g fill="#E9FF8F"><circle cx="66" cy="62" r="3.6"/><circle cx="222" cy="58" r="3"/><circle cx="292" cy="112" r="3.4"/><circle cx="40" cy="126" r="2.8"/></g>
     <g transform="translate(150 84) rotate(-32)">
       <path d="M2 -7 Q-26 -44 -54 -34 Q-40 -10 -4 -4 Z" fill="#CDE6EC" opacity="0.65"/>
       <path d="M8 -7 Q-4 -50 -30 -56 Q-28 -24 0 -5 Z" fill="#8A3F2B"/>
       <path d="M10 -7 Q22 -48 4 -60 Q-6 -30 4 -6 Z" fill="#A5503A"/>
       <path d="M-10 -8 Q-44 -10 -48 6 Q-44 18 -10 12 Z" fill="#3B2A2A"/>
       <path d="M-24 -9 Q-46 -7 -48 6 Q-44 17 -24 14 Z" fill="#E9FF8F"/>
       <path d="M-32 -8 Q-29 3 -32 15 M-40 -5 Q-37 4 -40 13" stroke="#A9C94F" stroke-width="1.6" fill="none"/>
       <ellipse cx="2" cy="2" rx="16" ry="10" fill="#3B2A2A"/>
       <path d="M10 -8 Q28 -10 28 3 Q26 12 10 11 Z" fill="#E9A33B"/><circle cx="19" cy="1" r="3.4" fill="#8A3F2B"/>
       <circle cx="30" cy="4" r="6" fill="#2B2D42"/><circle cx="32" cy="2" r="1.9" fill="#F4F1EA"/>
       <path d="M33 -1 Q44 -10 54 -6 M35 2 Q48 -1 56 6" stroke="#2B2D42" stroke-width="2" fill="none"/>
       <path d="M-4 11 l-6 10 M6 12 l0 11 M14 11 l8 9" stroke="#2B2D42" stroke-width="2.2" stroke-linecap="round"/>
     </g>
     <g transform="translate(60 168)"><ellipse cx="0" cy="0" rx="10" ry="4.4" fill="#3B2A2A"/><ellipse cx="-7" cy="1" rx="5" ry="4" fill="#E9FF8F"/><circle cx="10" cy="-1" r="3" fill="#2B2D42"/></g>
     <path d="M112 128 Q92 158 74 164" stroke="#E9FF8F" stroke-width="1.6" stroke-dasharray="2 6" stroke-linecap="round" fill="none"/>
     <circle cx="246" cy="142" r="40" fill="#24343D" stroke="#D4F25A" stroke-width="3"/>
     <path d="M210 124 L136 112" stroke="#D4F25A" stroke-width="1.4" stroke-dasharray="3 4"/>
     <circle cx="246" cy="142" r="14" fill="#D4F25A" opacity="0.35"/><path d="M246 126 l3.6 11.4 l11.4 4.6 l-11.4 4 l-3.6 11.4 l-3.6 -11.4 l-11.4 -4 l11.4 -4.6 z" fill="#E9FF8F"/>
     <circle cx="226" cy="120" r="7" fill="#F6C453"/>
     <path d="M262 112 a9 9 0 1 0 9 9 l-9 0 z" fill="#E07A5F"/>
     <rect x="219" y="157" width="17" height="10" rx="2" fill="#2A9D8F"/><rect x="236" y="160" width="3" height="4" fill="#2A9D8F"/><path d="M228.500 158.500 l-3 4 h4 l-2 4" stroke="#F4F1EA" stroke-width="1.3" fill="none"/>
     <circle cx="262" cy="164" r="5.4" fill="#8FCBEF"/><circle cx="270" cy="164" r="5.4" fill="#8FCBEF"/>`,
    "#14213D",
  ),
  relatedSlugs: ["glowing-oceans", "how-batteries-work", "why-bees-dance"],
  vocabulary: [
    { id: "bioluminescence", term: { en: "bioluminescence", vi: "sự phát quang sinh học" }, explanation: { en: "Light made by a living thing using a chemical reaction.", vi: "Ánh sáng do sinh vật tạo ra nhờ một phản ứng hóa học." } },
    { id: "enzyme", term: { en: "enzyme", vi: "enzyme" }, explanation: { en: "A helper molecule that makes a chemical reaction happen much faster.", vi: "Phân tử giúp một phản ứng hóa học xảy ra nhanh hơn rất nhiều." } },
    { id: "luciferin", term: { en: "luciferin", vi: "luciferin" }, explanation: { en: "The substance that gives off light in a firefly's lamp.", vi: "Chất phát ra ánh sáng trong đèn của đom đóm." } },
    { id: "atp", term: { en: "ATP", vi: "ATP" }, explanation: { en: "A small molecule that living cells use to carry energy.", vi: "Phân tử nhỏ mà tế bào sống dùng để mang năng lượng." } },
  ],
  mythReality: {
    en: { myth: "Fireflies are flies that carry a tiny flame.", reality: "They are beetles. Their light comes from a chemical reaction and gives off almost no heat." },
    vi: { myth: "Đom đóm là loài ruồi mang một đốm lửa nhỏ.", reality: "Đom đóm thuộc họ hàng bọ cánh cứng. Ánh sáng của chúng đến từ phản ứng hóa học và hầu như không tỏa nhiệt." },
  },
  prediction: {
    en: { question: "Guess first: what would you feel if a glowing firefly walked on your hand?", choices: ["A small burn", "No heat from the light", "An electric tingle"], correctIndex: 1, explanation: "Firefly light is called cold light because very little energy turns into heat." },
    vi: { question: "Đoán trước: nếu một con đom đóm đang sáng bò trên tay, bạn sẽ thấy gì?", choices: ["Hơi bỏng", "Ánh sáng không hề nóng", "Tê tê như bị điện giật"], correctIndex: 1, explanation: "Ánh sáng đom đóm được gọi là ánh sáng lạnh vì rất ít năng lượng biến thành nhiệt." },
  },
  coReadPrompts: {
    en: ["Have you ever seen a firefly? Where was it, and what was the night like?", "If you had a lamp in your body, what signal would you send to call your family?"],
    vi: ["Con đã từng thấy đom đóm chưa? Ở đâu, và đêm ấy thế nào?", "Nếu trong người có một ngọn đèn, con sẽ nháy tín hiệu gì để gọi cả nhà?"],
  },
  content: {
    en: {
      kids: {
        title: "Why do fireflies glow?",
        dek: "A firefly mixes special chemicals with air to make a cool, blinking light.",
        body: "On a warm, dark night, little lights blink over the grass. They are fireflies! A firefly is really a small beetle with a lamp in its belly.\n\nInside the lamp are a glowing fuel, a helper and some energy. When oxygen from the air comes in, the lamp shines. When the oxygen is held back, it goes dark. The light is not hot.\n\nThe blinks are messages. A male may say “Here I am!” and a female may blink back. Baby fireflies glow to say “I taste bad!”",
        keyTakeaways: ["Fireflies are beetles with lamps in their bellies.", "Oxygen switches the light on.", "Blinking helps them find a partner."],
        didYouKnow: "Even some firefly eggs can glow.",
        quiz: { question: "What does a firefly let in to turn on its lamp?", choices: ["Oxygen", "Rain", "Moonlight"], correctIndex: 0, explanation: "The other parts are already waiting in the lamp." },
        previewQuestion: "Guess: is a firefly's lamp hot or cool?",
        tryAtHome: { title: "Find your blinking partner", materials: ["Two torches", "A dark room", "A grown-up"], steps: ["Choose a secret pattern, such as blink, blink, pause, blink.", "Stand on opposite sides of the room and point the torches at the floor.", "The grown-up mixes in some wrong patterns.", "Answer only when you see the secret one. That's how fireflies choose too!"] },
      },
      explorer: {
        title: "A lamp with an oxygen switch",
        dek: "Firefly light needs four main players, and the insect controls it by deciding when oxygen may join.",
        body: "The firefly's lamp, or lantern, sits at the end of its belly. Its cells hold a substance called luciferin and an enzyme called luciferase. ATP, the energy carrier in every living cell, prepares the luciferin. Then oxygen reacts with it, and the energy leaves as light. The cells also need a little magnesium.\n\nInsects have no lungs. Air reaches their cells through tiny tubes. Between flashes, parts of the cell called mitochondria seem to grab the oxygen first. When the firefly wants to flash, it makes nitric oxide. That gas keeps the mitochondria busy for a moment, so oxygen reaches the lamp. Then the nitric oxide breaks down, and the light goes out.\n\nEach flashing species has its own code. Males often signal while flying, and females answer from below. Some females cheat. They copy the answer of another species, and when the hopeful male arrives, they eat him!",
        keyTakeaways: ["Luciferin, luciferase, ATP and oxygen work together to make light.", "Nitric oxide helps to let oxygen through for each flash.", "Flash patterns let fireflies recognize their own kind."],
        didYouKnow: "In parts of Southeast Asia, crowds of fireflies along rivers flash together, as if someone were giving them the beat.",
        quiz: { question: "What happens when nitric oxide breaks down?", choices: ["The firefly flies away much faster", "The lamp turns from green to red", "The light goes out again"], correctIndex: 2, explanation: "Without nitric oxide, mitochondria trap the oxygen again before it can reach the reaction." },
        previewQuestion: "How could an animal without lungs switch air on and off?",
        tryAtHome: { title: "Look for firefly habitat", materials: ["A grown-up", "A torch covered with red plastic", "A notebook"], steps: ["Ask older relatives where they used to see fireflies.", "With a grown-up, visit a safe, dark place with grass near water. Stay back from the edge.", "Turn the light off and wait ten minutes for your eyes to adjust.", "Count the flashes in one minute, and leave the fireflies where they are."] },
      },
      adult: {
        title: "Cold light, and what we have borrowed from it",
        dek: "Fireflies turn chemical energy into signals. The same reaction now helps people check whether surfaces are clean.",
        body: "Fireflies are beetles in the family Lampyridae, with more than 2,000 known species. Not all adults shine, but as far as we know all the larvae do. The glow probably began as a warning, since many fireflies carry bitter or toxic steroids called lucibufagins. Only later did some lineages turn it into a mating signal.\n\nIn the lantern, the enzyme luciferase uses ATP to activate luciferin. Oxygen then reacts with it, and the product releases a photon as it settles into a lower energy state. Very little energy is lost as heat, so this is often called cold light. The insect shapes its flashes by controlling the oxygen supply, with nitric oxide acting as a brief signal.\n\nThe reaction needs ATP, and ATP is found in all living cells. That makes it a handy detector. Food inspectors can swab a surface, put the swab into a tube containing luciferase, and measure the light. A brighter result means more biological residue. It does not say whether the ATP comes from bacteria, meat juice or vegetable scraps, so it cannot replace laboratory cultures.\n\nFor the insects themselves, darkness matters. Torches and other bright lights can interfere with the signals that partners exchange. Visitors to the famous displays in the Great Smoky Mountains are asked to cover their torches with red film, stay on the paths and never catch the fireflies.",
        keyTakeaways: ["All known firefly larvae glow, and the first purpose was probably a warning.", "Firefly light converts chemical energy with little heat.", "The ATP test finds biological residue, but not which germs are present."],
        didYouKnow: "Adult life is short. In the Great Smoky Mountains, adult fireflies live only about three to four weeks after one or two years as larvae.",
        quiz: { question: "What does a bright result in an ATP hygiene test tell you?", choices: ["Exactly which bacterium is living there", "Traces of living things are left there", "That the surface is now fully sterile"], correctIndex: 1, explanation: "ATP is found in food residue as well as in microbes, so the test shows contamination in general." },
        previewQuestion: "How did a beetle's love signal end up in food factories?",
      },
      deep_dive: {
        title: "Firefly bioluminescence: chemistry, control and signal evolution",
        dek: "The reaction is among the most efficient known in living things, though its famous efficiency was once overstated.",
        body: "Firefly luciferase first joins luciferin to part of an ATP molecule, forming luciferyl adenylate. This step requires magnesium ions. The activated molecule then reacts with oxygen. Carbon dioxide leaves, and the oxyluciferin that remains is in an excited state. When it returns to its ground state, it can emit a photon. The surroundings within the enzyme and the acidity affect the color, which can shift in the laboratory from yellow-green toward red.\n\nEfficiency needs a careful definition. For decades, textbooks quoted a quantum yield of about 88 percent, meaning 88 photons for every 100 molecules that react. In 2008 Ando and colleagues repeated the measurement with a new instrument and found about 41 percent, with an uncertainty of around 7 points. That is lower but still remarkably high for living light. It should not be confused with the claim that nearly all the energy released as radiation is visible light rather than heat radiation.\n\nFlash control is a problem of transport. The lantern's cells are supplied with air by branching tubes and are packed with mitochondria. According to the nitric oxide model, resting mitochondria consume the oxygen. A nerve signal leads to nitric oxide, which briefly blocks their respiration, and oxygen can pass to the light reaction. The model explains fast onset and shut-off, and some details of timing and anatomy are still being discussed.\n\nEvolution adds another surprise. Chemical attraction by pheromones appears to be the ancestral mating system in fireflies. Glowing larvae came before flashing courtship, which suggests that a warning light was later used for a new purpose. Once signals carried reproductive value, they could also be exploited. Females of some Photuris species imitate the replies of Photinus females and eat the males that respond. They gain defensive lucibufagins as well as a meal. Synchrony, seen in several species in Asia and North America, is harder to explain. Matching rhythms may make a female's answer easier to notice, but one explanation may not fit every species.",
        keyTakeaways: ["The best measured quantum yield is about 41 percent, not the older figure of 88.", "The nitric oxide model links flash control to mitochondrial respiration.", "Larval warning light seems to have come before flashing courtship."],
        didYouKnow: "Another beetle family, Sinopyrophoridae, also glows with a luciferin and luciferase system.",
        quiz: { question: "What does a quantum yield of 41 percent mean here?", choices: ["That 59 percent of the light must be red", "The lantern heats up to 41 °C at night", "100 molecules give about 41 photons"], correctIndex: 2, explanation: "Quantum yield counts the photons emitted for each luciferin molecule that reacts." },
        previewQuestion: "What exactly are we counting when we call a light efficient?",
        openQuestions: ["How do nerves, nitric oxide and mitochondria produce such precise flashes?", "Why do only some firefly species synchronise?", "What was the first job of the enzyme that became luciferase?"],
      },
    },
    vi: {
      kids: {
        title: "Vì sao đom đóm phát sáng?",
        dek: "Đom đóm trộn những chất đặc biệt với không khí để tạo ra ánh sáng nhấp nháy, mát rượi.",
        body: "Một đêm hè ấm áp, những đốm sáng nhấp nháy trên bãi cỏ. Đom đóm đấy! Thật ra đom đóm là loài bọ cánh cứng nhỏ có ngọn đèn trong bụng.\n\nTrong đèn có chất phát sáng, chất giúp việc và một ít năng lượng. Khi khí oxygen trong không khí đi vào, đèn sáng lên. Khi oxygen bị giữ lại, đèn tắt. Ánh sáng ấy không hề nóng.\n\nMỗi lần nháy là một lời nhắn. Con đực có thể nói “Tôi ở đây này!”, và con cái nháy đèn trả lời. Còn ấu trùng đom đóm phát sáng để nói “Tôi không ngon đâu!”",
        keyTakeaways: ["Đom đóm là loài bọ cánh cứng có đèn trong bụng.", "Khí oxygen bật ngọn đèn lên.", "Nhấp nháy giúp chúng tìm bạn đời."],
        didYouKnow: "Trứng của một số loài đom đóm cũng biết phát sáng.",
        quiz: { question: "Đom đóm cho thứ gì vào để bật đèn?", choices: ["Khí oxygen", "Nước mưa", "Ánh trăng"], correctIndex: 0, explanation: "Những thứ khác đã chờ sẵn trong đèn rồi." },
        previewQuestion: "Đoán xem: đèn của đom đóm nóng hay mát?",
        tryAtHome: { title: "Tìm bạn bằng ánh đèn", materials: ["Hai chiếc đèn pin", "Một căn phòng tối", "Một người lớn"], steps: ["Chọn một mật mã, ví dụ nháy, nháy, nghỉ, nháy.", "Đứng ở hai đầu phòng và chiếu đèn xuống sàn.", "Người lớn xen vào vài kiểu nháy sai.", "Chỉ trả lời khi thấy đúng mật mã. Đom đóm cũng chọn bạn như thế đấy!"] },
      },
      explorer: {
        title: "Ngọn đèn có công tắc bằng oxygen",
        dek: "Ánh sáng đom đóm cần bốn thành phần chính, và con vật điều khiển nó bằng cách quyết định lúc nào cho oxygen tham gia.",
        body: "Ngọn đèn của đom đóm, còn gọi là cơ quan phát sáng, nằm ở cuối bụng. Tế bào ở đó chứa một chất tên là luciferin và một enzyme tên là luciferase. ATP, phân tử mang năng lượng có trong mọi tế bào sống, chuẩn bị sẵn luciferin. Sau đó oxygen phản ứng với chất này, và năng lượng thoát ra dưới dạng ánh sáng. Tế bào còn cần thêm một chút magnesium.\n\nCôn trùng không có phổi. Không khí đến tế bào qua những ống tí hon. Giữa hai lần nháy, các ti thể trong tế bào dường như giành lấy oxygen trước. Khi muốn lóe sáng, đom đóm tạo ra khí nitrogen monoxide. Khí này làm ti thể tạm ngừng dùng oxygen, nhờ vậy oxygen đến được chỗ phát sáng. Rồi nitrogen monoxide phân hủy và đèn tắt.\n\nMỗi loài biết nhấp nháy đều có mật mã riêng. Con đực thường vừa bay vừa ra hiệu, con cái đáp lại từ bên dưới. Có những con cái chơi ăn gian. Chúng bắt chước câu trả lời của loài khác, và khi chàng đực tràn trề hy vọng bay đến, chúng ăn thịt chàng luôn!",
        keyTakeaways: ["Luciferin, luciferase, ATP và oxygen cùng nhau tạo ra ánh sáng.", "Nitrogen monoxide giúp oxygen đi tới nơi để đèn lóe lên.", "Kiểu nhấp nháy giúp đom đóm nhận ra đồng loại."],
        didYouKnow: "Ở vài nơi thuộc Đông Nam Á, từng đàn đom đóm ven sông nháy cùng một lúc, như thể có người đang bắt nhịp.",
        quiz: { question: "Điều gì xảy ra khi nitrogen monoxide phân hủy?", choices: ["Đom đóm bay nhanh hơn hẳn", "Đèn chuyển từ xanh sang đỏ", "Đèn của đom đóm lại tắt"], correctIndex: 2, explanation: "Không còn nitrogen monoxide, ti thể lại giữ mất oxygen trước khi nó tới được nơi phản ứng." },
        previewQuestion: "Con vật không có phổi thì bật tắt không khí bằng cách nào?",
        tryAtHome: { title: "Đi tìm nơi ở của đom đóm", materials: ["Người lớn đi cùng", "Đèn pin bọc ni lông đỏ", "Sổ ghi chép"], steps: ["Hỏi ông bà, bố mẹ ngày xưa hay thấy đom đóm ở đâu.", "Cùng người lớn đến một nơi tối, an toàn, có cỏ và gần nước. Đứng cách xa mép nước.", "Tắt đèn và chờ mười phút cho mắt quen với bóng tối.", "Đếm số lần nháy trong một phút, và để đom đóm được yên ở nhà của chúng."] },
      },
      adult: {
        title: "Ánh sáng lạnh và điều con người học được từ nó",
        dek: "Đom đóm biến năng lượng hóa học thành tín hiệu. Cũng phản ứng ấy nay giúp con người kiểm tra bề mặt có sạch hay không.",
        body: "Đom đóm là bọ cánh cứng thuộc họ Lampyridae, với hơn 2.000 loài đã biết. Không phải con trưởng thành nào cũng phát sáng, nhưng theo hiểu biết hiện nay thì mọi ấu trùng đều sáng. Ban đầu, ánh sáng có lẽ là lời cảnh báo, vì nhiều loài đom đóm mang những chất steroid đắng hoặc độc gọi là lucibufagin. Về sau, một số nhánh mới dùng nó làm tín hiệu tìm bạn đời.\n\nTrong cơ quan phát sáng, enzyme luciferase dùng ATP để hoạt hóa luciferin. Oxygen sau đó phản ứng với chất này, và sản phẩm tạo thành giải phóng một photon khi trở về mức năng lượng thấp hơn. Rất ít năng lượng mất đi dưới dạng nhiệt, nên người ta hay gọi đây là ánh sáng lạnh. Con vật tạo nhịp nháy bằng cách điều khiển nguồn oxygen, với nitrogen monoxide làm tín hiệu ngắn.\n\nPhản ứng này cần ATP, mà ATP có trong mọi tế bào sống. Vì vậy nó trở thành một công cụ phát hiện rất tiện. Nhân viên kiểm tra thực phẩm có thể quệt tăm bông lên bề mặt, cho vào ống chứa luciferase rồi đo ánh sáng. Càng sáng nghĩa là càng còn nhiều cặn sinh học. Phép thử không cho biết ATP đến từ vi khuẩn, nước thịt hay vụn rau, nên không thể thay cho việc nuôi cấy trong phòng thí nghiệm.\n\nVới chính loài đom đóm, bóng tối rất quan trọng. Đèn pin và những nguồn sáng mạnh có thể làm nhiễu tín hiệu mà chúng trao cho nhau. Du khách xem màn trình diễn nổi tiếng ở dãy Great Smoky của Mỹ được yêu cầu bọc đèn pin bằng giấy bóng đỏ, đi đúng lối mòn và không bắt đom đóm.",
        keyTakeaways: ["Mọi ấu trùng đom đóm đã biết đều phát sáng, và mục đích đầu tiên có lẽ là cảnh báo.", "Ánh sáng đom đóm chuyển hóa năng lượng hóa học mà tỏa rất ít nhiệt.", "Phép thử ATP phát hiện cặn sinh học, nhưng không cho biết có loại vi khuẩn nào."],
        didYouKnow: "Đời đom đóm trưởng thành rất ngắn. Ở dãy Great Smoky, chúng chỉ sống khoảng ba đến bốn tuần sau một hoặc hai năm làm ấu trùng.",
        quiz: { question: "Kết quả sáng mạnh trong phép thử vệ sinh ATP cho biết điều gì?", choices: ["Biết chính xác đó là vi khuẩn nào", "Bề mặt còn dấu vết của sự sống", "Bề mặt đã hoàn toàn vô trùng"], correctIndex: 1, explanation: "ATP có trong cả vụn thức ăn lẫn vi sinh vật, nên phép thử chỉ cho biết mức nhiễm bẩn nói chung." },
        previewQuestion: "Tín hiệu tìm bạn của một loài bọ đã đi vào nhà máy thực phẩm như thế nào?",
      },
      deep_dive: {
        title: "Phát quang sinh học ở đom đóm: hóa học, điều khiển và sự tiến hóa của tín hiệu",
        dek: "Đây là một trong những phản ứng phát sáng hiệu quả nhất ở sinh vật, dù con số nổi tiếng về hiệu suất từng bị nói quá.",
        body: "Luciferase của đom đóm trước hết gắn luciferin với một phần của phân tử ATP, tạo thành luciferyl adenylate. Bước này cần ion magnesium. Phân tử đã hoạt hóa sau đó phản ứng với oxygen. Khí carbon dioxide tách ra, còn lại oxyluciferin ở trạng thái kích thích. Khi trở về trạng thái cơ bản, nó có thể phát ra một photon. Môi trường bên trong enzyme và độ acid ảnh hưởng đến màu sắc, nên trong phòng thí nghiệm ánh sáng có thể chuyển từ vàng lục sang đỏ.\n\nNói về hiệu suất thì phải định nghĩa cho cẩn thận. Suốt nhiều thập kỷ, sách giáo khoa dẫn hiệu suất lượng tử khoảng 88%, tức 88 photon cho mỗi 100 phân tử tham gia phản ứng. Năm 2008, Ando và cộng sự đo lại bằng thiết bị mới và thu được khoảng 41%, với độ bất định chừng 7 điểm phần trăm. Con số này thấp hơn nhưng vẫn rất cao so với ánh sáng của sinh vật. Không nên nhầm nó với nhận định rằng gần như toàn bộ bức xạ phát ra là ánh sáng nhìn thấy chứ không phải bức xạ nhiệt.\n\nĐiều khiển nhịp nháy là một bài toán vận chuyển. Tế bào của cơ quan phát sáng nhận không khí qua hệ ống phân nhánh và chứa dày đặc ti thể. Theo mô hình nitrogen monoxide, lúc nghỉ, ti thể tiêu thụ hết oxygen. Tín hiệu thần kinh dẫn đến việc tạo ra nitrogen monoxide, chất này tạm thời ức chế hô hấp của ti thể, và oxygen đi tiếp tới phản ứng phát sáng. Mô hình giải thích được vì sao đèn bật tắt nhanh, còn một số chi tiết về thời gian và cấu trúc vẫn đang được bàn luận.\n\nTiến hóa đem lại thêm một bất ngờ. Quyến rũ bạn tình bằng pheromone dường như là hình thức cổ xưa hơn ở đom đóm. Ấu trùng phát sáng xuất hiện trước màn tỏ tình bằng nhấp nháy, gợi ý rằng ánh sáng cảnh báo về sau được dùng vào việc mới. Khi tín hiệu đã gắn với sinh sản, nó cũng có thể bị lợi dụng. Con cái của một số loài Photuris bắt chước lời đáp của con cái Photinus rồi ăn thịt những con đực tìm đến. Chúng vừa được một bữa ăn, vừa lấy được chất độc tự vệ lucibufagin. Hiện tượng nháy đồng loạt, thấy ở vài loài tại châu Á và Bắc Mỹ, thì khó giải thích hơn. Có thể nhịp chung giúp lời đáp của con cái dễ được nhận ra, nhưng một cách giải thích chưa chắc đúng cho mọi loài.",
        keyTakeaways: ["Hiệu suất lượng tử đo tốt nhất vào khoảng 41%, không phải con số 88% trước đây.", "Mô hình nitrogen monoxide gắn việc điều khiển nhịp nháy với hô hấp của ti thể.", "Ánh sáng cảnh báo ở ấu trùng dường như có trước màn tỏ tình bằng nhấp nháy."],
        didYouKnow: "Một họ bọ cánh cứng khác, Sinopyrophoridae, cũng phát sáng bằng hệ luciferin và luciferase.",
        quiz: { question: "Hiệu suất lượng tử 41% ở đây nghĩa là gì?", choices: ["59% ánh sáng phát ra có màu đỏ", "Cơ quan phát sáng nóng tới 41 °C", "100 phân tử cho khoảng 41 photon"], correctIndex: 2, explanation: "Hiệu suất lượng tử đếm số photon phát ra trên mỗi phân tử luciferin tham gia phản ứng." },
        previewQuestion: "Khi nói một ánh sáng là hiệu quả, chính xác thì ta đang đếm cái gì?",
        openQuestions: ["Thần kinh, nitrogen monoxide và ti thể phối hợp ra sao để tạo nhịp nháy chính xác đến vậy?", "Vì sao chỉ một số loài đom đóm nháy đồng loạt?", "Enzyme về sau trở thành luciferase ban đầu làm nhiệm vụ gì?"],
      },
    },
  },
});
