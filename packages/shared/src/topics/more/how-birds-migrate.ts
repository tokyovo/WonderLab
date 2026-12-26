import { defineTopic, svg } from "../../define.ts";

export const howBirdsMigrate = defineTopic({
  slug: "how-birds-migrate",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="70" fill="#1D3557"/>
     <path d="M0 70 L320 70 L320 128 L0 128 Z" fill="#E9A06B"/>
     <path d="M0 58 Q80 48 160 60 T320 56 L320 84 L0 84 Z" fill="#7A5C8E" opacity="0.75"/>
     <circle cx="262" cy="112" r="24" fill="#F6C453"/>
     <g fill="#F4F1EA"><circle cx="30" cy="18" r="1.6"/><circle cx="58" cy="34" r="1.2"/><circle cx="96" cy="14" r="1.5"/><circle cx="286" cy="26" r="1.4"/><circle cx="302" cy="44" r="1.1"/><circle cx="246" cy="14" r="1.2"/></g>
     <g stroke="#F4F1EA" stroke-width="0.9" fill="none" opacity="0.75"><circle cx="176" cy="26" r="12" stroke-dasharray="14 6"/><circle cx="176" cy="26" r="21" stroke-dasharray="20 9"/></g>
     <polygon points="176,20 177.6,24.4 182,26 177.6,27.6 176,32 174.4,27.6 170,26 174.4,24.4" fill="#F6C453"/>
     <rect y="126" width="320" height="74" fill="#277DA1"/>
     <path d="M0 126 Q20 120 40 126 T80 126 T120 126 T160 126 T200 126 T240 126 T280 126 T320 126 L320 136 L0 136 Z" fill="#5FA8C4"/>
     <g fill="#F6C453" opacity="0.6"><rect x="240" y="136" width="44" height="2.5" rx="1"/><rect x="248" y="144" width="30" height="2.5" rx="1"/><rect x="254" y="152" width="18" height="2" rx="1"/></g>
     <path d="M0 152 Q34 140 62 154 Q84 166 70 200 L0 200 Z" fill="#8C7A66"/>
     <path d="M0 162 Q30 152 52 166 Q64 178 52 200 L0 200 Z" fill="#6B4F3A"/>
     <path d="M12 154 l-3 -12 M15 153 l1 -14 M19 153 l5 -11" stroke="#2A9D8F" stroke-width="2" stroke-linecap="round"/>
     <g fill="#F4F1EA"><ellipse cx="24" cy="176" rx="4" ry="2.6"/><ellipse cx="40" cy="184" rx="4" ry="2.6"/><ellipse cx="22" cy="191" rx="3.4" ry="2.2"/></g>
     <path d="M320 164 Q292 154 270 170 Q258 184 268 200 L320 200 Z" fill="#2A9D8F"/>
     <path d="M290 164 l7 -16 l8 14 z" fill="#1F7A70"/><path d="M304 162 l6 -13 l8 12 z" fill="#1F7A70"/>
     <path d="M66 160 Q160 92 268 170" stroke="#F4F1EA" stroke-width="2" stroke-dasharray="5 6" fill="none" opacity="0.8"/>
     <g transform="translate(150 96)">
       <path d="M-8 -4 Q-34 -44 -62 -40 Q-42 -24 -28 -2 Z" fill="#5C3D2E"/>
       <path d="M4 -5 Q12 -44 -10 -58 Q-20 -30 -18 -3 Z" fill="#8A5A3C"/>
       <path d="M2 -14 Q4 -34 -8 -48" stroke="#5C3D2E" stroke-width="1.6" fill="none"/>
       <path d="M-34 2 L-52 -3 L-50 8 Z" fill="#F4F1EA"/>
       <path d="M-50 -2 L-46 7 M-45 -1 L-41 6" stroke="#5C3D2E" stroke-width="1.6"/>
       <ellipse cx="-10" cy="2" rx="28" ry="12" fill="#C96F4A"/>
       <path d="M-34 6 Q-10 18 14 7 Q-6 24 -34 6 Z" fill="#E7B08A"/>
       <circle cx="19" cy="-4" r="8.5" fill="#C96F4A"/>
       <path d="M26 -6 Q44 -7 60 -13 Q46 -2 27 -1 Z" fill="#2B2D42"/>
       <circle cx="21" cy="-6" r="1.8" fill="#2B2D42"/>
     </g>
     <g fill="none" stroke="#2B2D42" stroke-width="2.2" stroke-linecap="round"><path d="M70 92 q6 -6 9 0 q4 -6 10 -1"/><path d="M52 104 q5 -5 8 0 q3 -5 8 -1"/><path d="M84 108 q5 -5 8 0 q3 -5 8 -1"/></g>`,
    "#1D3557",
  ),
  relatedSlugs: ["polynesian-wayfinding", "why-we-have-seasons", "how-magnets-work"],
  vocabulary: [
    { id: "migration", term: { en: "migration", vi: "di cư" }, explanation: { en: "A regular journey between two homes, usually with the seasons.", vi: "Chuyến đi đều đặn giữa hai nơi sống, thường theo mùa." } },
    { id: "flyway", term: { en: "flyway", vi: "đường bay di cư" }, explanation: { en: "A broad route in the sky that many kinds of birds share.", vi: "Tuyến đường rộng trên trời mà nhiều loài chim cùng đi." } },
    { id: "stopover", term: { en: "stopover", vi: "điểm dừng chân" }, explanation: { en: "A place where traveling birds rest and refuel.", vi: "Nơi chim di cư nghỉ ngơi và ăn để lấy lại sức." } },
    { id: "magnetoreception", term: { en: "magnetoreception", vi: "khả năng cảm nhận từ trường" }, explanation: { en: "The ability of an animal to sense Earth's magnetic field.", vi: "Khả năng cảm nhận từ trường Trái Đất của động vật." } },
  ],
  mythReality: {
    en: { myth: "Birds fly south simply because they feel cold.", reality: "Changing day length is the main signal, and food is a big reason to go. Many birds leave while the weather is still mild." },
    vi: { myth: "Chim bay về phương nam chỉ vì thấy lạnh.", reality: "Tín hiệu chính là độ dài ngày thay đổi, còn thức ăn là lý do quan trọng để đi. Nhiều loài lên đường khi trời vẫn còn ấm." },
  },
  prediction: {
    en: { question: "Guess first: how long can a bar-tailed godwit fly without landing?", choices: ["About 11 hours", "About 11 days", "About 2 days"], correctIndex: 1, explanation: "A tagged young bird flew from Alaska to Tasmania in 11 days without a stop." },
    vi: { question: "Đoán trước: chim choắt mỏ thẳng đuôi vằn có thể bay bao lâu mà không hạ cánh?", choices: ["Khoảng 11 giờ", "Khoảng 11 ngày", "Khoảng 2 ngày"], correctIndex: 1, explanation: "Một con chim non gắn thiết bị theo dõi đã bay từ Alaska đến Tasmania suốt 11 ngày không nghỉ." },
  },
  coReadPrompts: {
    en: ["If you had to travel for 11 days with no shop, what would you pack?", "Which birds near our home stay all year, and which ones disappear for a season?"],
    vi: ["Nếu phải đi 11 ngày mà không có cửa hàng nào, con sẽ mang theo gì?", "Gần nhà mình, loài chim nào ở quanh năm, loài nào chỉ thấy theo mùa?"],
  },
  content: {
    en: {
      kids: {
        title: "How do birds make such long trips?",
        dek: "Some birds cross a whole ocean using body fat, good winds and a map made of stars.",
        body: "Every year, many birds move between two homes. We call this migration. They go where there is food and a safe place for chicks.\n\nOne champion is the bar-tailed godwit. It eats clams in Alaska until it is round with fat. Then its stomach shrinks, because there is nothing to eat over the sea. It waits for a good wind and flies to New Zealand. It flaps for more than a week without landing!\n\nBirds find the way with the Sun, the stars and Earth's magnetism.",
        keyTakeaways: ["Migration is a regular trip between two homes.", "A godwit burns body fat to cross the ocean.", "Birds use several clues to find their way."],
        didYouKnow: "A young godwit made an 11-day flight when it was only a few months old.",
        quiz: { question: "What does a godwit use for energy over the ocean?", choices: ["Fish it catches", "Sea water", "Its body fat"], correctIndex: 2, explanation: "It cannot land on the sea to eat, so it carries its food as fat." },
        previewQuestion: "Guess: does a godwit stop to rest on the ocean?",
        tryAtHome: { title: "Fly with the wind", materials: ["Two sheets of paper", "A fan and a grown-up to run it"], steps: ["Fold two paper planes the same way.", "Ask a grown-up to switch on the fan. Keep your fingers away from it.", "Throw one plane with the wind and one against it.", "Which one goes farther? Birds choose a wind that pushes from behind."] },
      },
      explorer: {
        title: "Fuel, wind and three compasses",
        dek: "A migrating bird must solve two problems: how to carry enough energy, and how to know the way.",
        body: "For a migrating bird, one good feeding ground can decide the whole trip. Bar-tailed godwits that nest in Alaska feed on mudflats until more than half their body weight is fat. In about a month or less, their digestive organs shrink. Those organs are heavy, and they have no job to do over the open Pacific. The birds often leave behind a storm, where strong winds push them for about the first 1,000 kilometers. Then they flap for eight days or more to New Zealand or Australia.\n\nFinding the way is the second problem. In the 1960s Stephen Emlen put indigo buntings in a planetarium. When he shifted the stars, the birds shifted direction too. Young buntings learn which part of the sky the stars turn around. Birds also use the setting Sun, landmarks, smells and Earth's magnetic field. With several compasses, a cloudy night is not the end of the trip.",
        keyTakeaways: ["Fat is the fuel, and smaller digestive organs save weight.", "Birds time their departure to catch tailwinds.", "Buntings learn a star compass while they are young."],
        didYouKnow: "Aristotle thought swallows slept through the winter. Some people still believed it in the 1800s.",
        quiz: { question: "What did Emlen's planetarium show?", choices: ["Buntings steer by the stars", "Buntings cannot see at night", "Buntings follow the Moon"], correctIndex: 0, explanation: "When the projected stars moved, the birds changed direction to match." },
        previewQuestion: "Why would a bird shrink its own stomach before a huge trip?",
        tryAtHome: { title: "Find the still point in the sky", materials: ["A clear night", "A phone or camera with a night mode", "A grown-up"], steps: ["Face north with a grown-up. A compass app can help.", "Rest the phone on something steady and take a long exposure, or take one photo every ten minutes.", "Compare the pictures. Stars near the north swing around one point.", "In Vietnam that point is low above the horizon, so choose a place with an open view."] },
      },
      adult: {
        title: "The body that rebuilds itself to cross an ocean",
        dek: "The longest non-stop bird flights depend on a temporary change of anatomy, careful use of weather, and overlapping navigation systems.",
        body: "In October 2022 a juvenile bar-tailed godwit left Alaska and landed in Tasmania 11 days later, after at least 13,560 kilometers without a stop. Godwits do not glide like albatrosses, and they cannot rest on water. They flap the whole way.\n\nTheir preparation is physical. Researchers compared birds that were still feeding in mid-September with birds that had just departed in October. Total body mass was almost the same, but the contents had changed. In the departing birds, fat made up more than half of the body, while the digestive organs were smaller. The change took a month or less. The birds also choose their moment. Observed departures followed low-pressure systems, whose winds helped them for roughly the first 900 to 1,200 kilometers.\n\nNavigation relies on more than one sense. Experiments show that birds can use the Sun, star patterns, landmarks, smells and Earth's magnetic field. Different species seem to rank these cues differently.\n\nThis way of life needs a chain of healthy places. Vietnam lies on the East Asian–Australasian Flyway. The mudflats of Xuân Thủy National Park, at the mouth of the Red River, shelter globally important numbers of black-faced spoonbills, and spoon-billed sandpipers use them too. Illegal hunting and coastal development threaten such sites. Losing one stopover can matter even when both ends of the route are protected.",
        keyTakeaways: ["Godwits swap digestive tissue for fuel in a month or less.", "Departures are timed to use the winds of passing storms.", "Migrants need every link in a chain of habitats."],
        didYouKnow: "In 2021 a male godwit known as 4BBRW flew for 239 hours without rest, breaking the record he had set the year before.",
        quiz: { question: "What changed in godwits between feeding and departure?", choices: ["They doubled in total body weight", "More fat, smaller gut", "Their wing feathers grew much longer"], correctIndex: 1, explanation: "Fat rose while the digestive organs shrank. Total mass was nearly the same in both groups, but its make-up was very different." },
        previewQuestion: "How can a bird weigh the same yet be ready for a completely different task?",
      },
      deep_dive: {
        title: "Endurance and orientation in long-distance migrants",
        dek: "Godwit physiology is well documented. The sensor behind the magnetic compass is still being worked out.",
        body: "The population of bar-tailed godwits that nests in Alaska, Limosa lapponica baueri, was long suspected of crossing the Pacific directly. In 2005 Gill and colleagues assembled six lines of evidence for a single flight of about 11,000 kilometers, including ring recoveries, fat loads, flight simulations and wind patterns. Satellite tags later confirmed the idea. A female called E7 flew about 11,680 kilometers in eight days in 2007, and records have since passed 13,000.\n\nIn 1998 Piersma and Gill had reported obese birds with tiny guts. A 2021 paper tested the inference that the organs shrink before departure. Seven birds collected during fuelling were compared with nine that had just left. Mean body mass was nearly identical. Nearly half the mass of fuelling birds was water, while fat made up over half the mass of departing ones. Digestive organs were heavier in the fuelling group. Heart and flight muscles were also heavier then, but formed a larger share of the fat-free mass at departure. The samples are small and come from different years, so they show a population pattern rather than one bird followed through time.\n\nOrientation is usually separated from navigation. Orientation means holding a compass direction. Navigation means knowing where you are relative to a goal. Emlen's buntings showed a learned star compass: birds raised under a false sky that turned around Betelgeuse treated that star as north. A magnetic compass has also been shown in night-migrating songbirds, and it depends on light. One proposal is that light creates radical pairs in cryptochrome proteins in the retina, and that their chemistry responds to weak fields. In 2021, cryptochrome 4 from European robins was found to be magnetically sensitive in the laboratory, more so than the versions from chickens and pigeons. That is evidence in a test tube. It does not yet show that the protein is the sensor in a living bird.",
        keyTakeaways: ["Tracking confirmed what models had suggested about trans-Pacific flights.", "The 2021 comparison supports organ reduction before departure, from small samples.", "Robin cryptochrome 4 is a promising magnetic sensor, but not a proven one."],
        didYouKnow: "In cages with an ink pad floor and paper walls, buntings recorded their own preferred direction as inky footprints.",
        quiz: { question: "What did the 2021 cryptochrome study demonstrate?", choices: ["How a robin's brain draws a map", "That pigeons cannot sense magnetism", "A robin protein can react to magnetism"], correctIndex: 2, explanation: "The purified protein responded to magnetic fields in the lab. Its role in a living bird still has to be shown." },
        previewQuestion: "What would it take to prove which molecule a bird uses as a compass?",
        openQuestions: ["Is cryptochrome 4 the magnetic sensor in living birds?", "Which signals tell a godwit's organs when to shrink?", "How does a young bird on its first trip know when it has gone far enough?"],
      },
    },
    vi: {
      kids: {
        title: "Làm sao chim bay được xa đến thế?",
        dek: "Có loài chim vượt cả đại dương nhờ mỡ dự trữ, gió thuận và tấm bản đồ bằng sao.",
        body: "Mỗi năm, nhiều loài chim lại đi về giữa hai nơi sống. Đó là di cư. Chúng tìm đến nơi có thức ăn và có chỗ an toàn để nuôi con.\n\nNhà vô địch là chim choắt mỏ thẳng đuôi vằn. Ở Alaska, nó ăn nghêu đến khi tròn quay vì mỡ. Rồi dạ dày của nó nhỏ lại, vì giữa biển có gì ăn đâu. Nó chờ gió thuận rồi bay đến New Zealand. Nó vỗ cánh hơn một tuần liền mà không hạ cánh!\n\nChim tìm đường nhờ Mặt Trời, các ngôi sao và từ trường Trái Đất.",
        keyTakeaways: ["Di cư là chuyến đi đều đặn giữa hai nơi sống.", "Chim choắt đốt mỡ trong người để vượt đại dương.", "Chim dùng nhiều manh mối để tìm đường."],
        didYouKnow: "Có một chú choắt non bay liền 11 ngày khi mới vài tháng tuổi.",
        quiz: { question: "Giữa đại dương, chim choắt lấy sức từ đâu?", choices: ["Từ cá nó bắt được", "Từ nước biển", "Từ mỡ trong cơ thể"], correctIndex: 2, explanation: "Nó không thể đậu xuống biển để ăn, nên phải mang theo thức ăn dưới dạng mỡ." },
        previewQuestion: "Đoán xem: chim choắt có đậu xuống biển để nghỉ không?",
        tryAtHome: { title: "Bay cùng chiều gió", materials: ["Hai tờ giấy", "Quạt máy, có người lớn bật giúp"], steps: ["Gấp hai chiếc máy bay giấy giống nhau.", "Nhờ người lớn bật quạt. Nhớ không đưa tay lại gần cánh quạt.", "Phóng một chiếc xuôi gió, một chiếc ngược gió.", "Chiếc nào bay xa hơn? Chim cũng chọn lúc gió đẩy từ phía sau."] },
      },
      explorer: {
        title: "Nhiên liệu, gió và nhiều chiếc la bàn",
        dek: "Chim di cư phải giải hai bài toán: mang đủ năng lượng và biết đường đi.",
        body: "Với chim di cư, một bãi kiếm ăn tốt có thể quyết định cả chuyến đi. Loài choắt mỏ thẳng đuôi vằn làm tổ ở Alaska ăn trên bãi bùn đến khi mỡ chiếm hơn nửa trọng lượng cơ thể. Chỉ trong khoảng một tháng hoặc ít hơn, các cơ quan tiêu hóa của chúng nhỏ lại. Những cơ quan này khá nặng, mà bay giữa Thái Bình Dương thì chẳng dùng đến. Chim thường lên đường ngay sau một cơn bão, khi gió mạnh đẩy chúng đi khoảng 1.000 kilômét đầu tiên. Sau đó chúng vỗ cánh từ tám ngày trở lên để tới New Zealand hoặc Úc.\n\nBài toán thứ hai là tìm đường. Vào những năm 1960, Stephen Emlen đưa chim sẻ chàm (indigo bunting), một loài chim nhỏ ở châu Mỹ, vào nhà chiếu hình vũ trụ. Khi ông dời các ngôi sao, chim cũng đổi hướng theo. Từ nhỏ, chim sẻ chàm đã học được các ngôi sao quay quanh vùng nào trên trời. Chim còn dùng Mặt Trời lúc lặn, cảnh vật, mùi và từ trường Trái Đất. Có nhiều la bàn như thế, một đêm nhiều mây không làm chúng phải bỏ cuộc.",
        keyTakeaways: ["Mỡ là nhiên liệu, còn cơ quan tiêu hóa nhỏ lại giúp chim nhẹ hơn.", "Chim chọn lúc khởi hành để có gió đẩy từ phía sau.", "Chim sẻ chàm học cách định hướng bằng sao từ khi còn nhỏ."],
        didYouKnow: "Nhà hiền triết Aristotle từng nghĩ chim én ngủ suốt mùa đông. Đến thế kỷ 19 vẫn có người tin như vậy.",
        quiz: { question: "Thí nghiệm của Emlen cho thấy điều gì?", choices: ["Chim sẻ chàm định hướng theo sao", "Chim sẻ chàm không nhìn được ban đêm", "Chim sẻ chàm bay theo Mặt Trăng"], correctIndex: 0, explanation: "Khi các ngôi sao chiếu trên trần dời chỗ, chim cũng đổi hướng cho khớp." },
        previewQuestion: "Vì sao chim lại thu nhỏ dạ dày của mình trước một chuyến bay rất dài?",
        tryAtHome: { title: "Tìm điểm đứng yên trên bầu trời", materials: ["Một đêm trời quang", "Điện thoại hoặc máy ảnh có chế độ chụp đêm", "Người lớn đi cùng"], steps: ["Cùng người lớn quay mặt về hướng bắc. Có thể dùng ứng dụng la bàn.", "Đặt điện thoại thật chắc rồi chụp phơi sáng lâu, hoặc cứ mười phút chụp một tấm.", "So sánh các tấm ảnh. Những ngôi sao phía bắc xoay quanh một điểm.", "Ở Việt Nam, điểm ấy nằm thấp gần chân trời, nên hãy chọn chỗ thoáng."] },
      },
      adult: {
        title: "Cơ thể tự sắp xếp lại để vượt đại dương",
        dek: "Những chuyến bay không nghỉ dài nhất của loài chim dựa vào sự thay đổi cơ thể tạm thời, cách tận dụng thời tiết và nhiều hệ thống định hướng bổ sung cho nhau.",
        body: "Tháng 10 năm 2022, một con choắt mỏ thẳng đuôi vằn còn non rời Alaska và hạ cánh xuống Tasmania sau 11 ngày, vượt ít nhất 13.560 kilômét không dừng. Loài này không lượn như hải âu và cũng không thể nghỉ trên mặt nước. Chúng vỗ cánh suốt chặng đường.\n\nSự chuẩn bị diễn ra ngay trong cơ thể. Các nhà nghiên cứu so sánh những con đang kiếm ăn giữa tháng 9 với những con vừa khởi hành vào tháng 10. Tổng khối lượng gần như bằng nhau, nhưng thành phần đã khác hẳn. Ở nhóm vừa lên đường, mỡ chiếm hơn nửa cơ thể, còn các cơ quan tiêu hóa thì nhỏ hơn. Thay đổi này chỉ mất tối đa khoảng một tháng. Chim cũng biết chọn thời điểm. Các lần khởi hành quan sát được đều gắn với những vùng áp thấp, nơi gió hỗ trợ chúng trong khoảng 900 đến 1.200 kilômét đầu.\n\nĐể tìm đường, chim không chỉ dựa vào một giác quan. Thí nghiệm cho thấy chúng có thể dùng Mặt Trời, vị trí các ngôi sao, địa hình, mùi và từ trường Trái Đất. Dường như mỗi loài coi trọng các manh mối này theo một thứ tự riêng.\n\nLối sống ấy cần cả một chuỗi nơi dừng chân lành mạnh. Việt Nam nằm trên đường bay Đông Á – Úc. Bãi triều ở Vườn quốc gia Xuân Thủy, nơi sông Hồng đổ ra biển, đón số lượng cò thìa mặt đen có ý nghĩa toàn cầu, và cả loài rẽ mỏ thìa đang rất nguy cấp. Săn bắt trái phép và việc phát triển vùng ven biển đang đe dọa những nơi như vậy. Mất một điểm dừng có thể gây hại, dù hai đầu hành trình vẫn được bảo vệ.",
        keyTakeaways: ["Chim choắt đổi mô tiêu hóa lấy nhiên liệu trong khoảng một tháng hoặc ít hơn.", "Chúng chọn lúc khởi hành để tận dụng gió của các vùng áp thấp.", "Chim di cư cần mọi mắt xích trong chuỗi nơi sống."],
        didYouKnow: "Năm 2021, một con choắt đực mang số 4BBRW bay suốt 239 giờ không nghỉ, phá kỷ lục do chính nó lập một năm trước.",
        quiz: { question: "Từ lúc kiếm ăn đến lúc khởi hành, cơ thể chim choắt thay đổi thế nào?", choices: ["Tổng khối lượng tăng gấp đôi", "Nhiều mỡ hơn, ruột nhỏ lại", "Đôi cánh dài ra trông thấy"], correctIndex: 1, explanation: "Mỡ tăng lên còn các cơ quan tiêu hóa nhỏ lại. Tổng khối lượng của hai nhóm gần bằng nhau, nhưng thành phần rất khác." },
        previewQuestion: "Làm sao một con chim nặng như cũ mà lại sẵn sàng cho một nhiệm vụ hoàn toàn khác?",
      },
      deep_dive: {
        title: "Sức bền và khả năng định hướng của chim di cư đường dài",
        dek: "Sinh lý của loài choắt đã được ghi nhận khá rõ. Bộ phận cảm nhận từ trường thì vẫn đang được tìm hiểu.",
        body: "Quần thể choắt mỏ thẳng đuôi vằn làm tổ ở Alaska, Limosa lapponica baueri, từ lâu đã được phỏng đoán là bay thẳng qua Thái Bình Dương. Năm 2005, Gill và cộng sự tập hợp sáu nhóm bằng chứng cho một chuyến bay liền mạch khoảng 11.000 kilômét, trong đó có dữ liệu chim đeo vòng, lượng mỡ, mô phỏng chuyến bay và quy luật gió. Thiết bị theo dõi qua vệ tinh sau đó xác nhận ý tưởng này. Năm 2007, con cái mang tên E7 bay khoảng 11.680 kilômét trong tám ngày, và các kỷ lục về sau đã vượt 13.000 kilômét.\n\nTrước đó, năm 1998, Piersma và Gill mô tả những con chim rất béo nhưng có bộ máy tiêu hóa tí hon. Một bài báo năm 2021 kiểm tra suy luận rằng các cơ quan này teo nhỏ trước khi khởi hành. Bảy con thu thập khi đang tích mỡ được so với chín con vừa lên đường. Khối lượng trung bình gần như nhau. Nước chiếm gần nửa khối lượng của nhóm đang tích mỡ, còn mỡ chiếm hơn nửa khối lượng của nhóm đã khởi hành. Cơ quan tiêu hóa ở nhóm đang ăn nặng hơn. Tim và cơ bay ở nhóm này cũng nặng hơn, nhưng lúc khởi hành chúng lại chiếm tỉ lệ lớn hơn trong phần khối lượng không mỡ. Mẫu nghiên cứu nhỏ và lấy từ những năm khác nhau, nên kết quả cho thấy xu hướng của quần thể chứ không theo dõi một cá thể qua thời gian.\n\nGiới nghiên cứu thường tách định hướng khỏi dẫn đường. Định hướng là giữ được một hướng la bàn. Dẫn đường là biết mình ở đâu so với đích. Chim sẻ chàm của Emlen cho thấy la bàn sao là thứ học được: chim lớn lên dưới bầu trời giả quay quanh sao Betelgeuse đã coi sao ấy là hướng bắc. Ở các loài chim biết hót di cư ban đêm, người ta cũng chứng minh được la bàn từ trường, và nó cần có ánh sáng. Một giả thuyết cho rằng ánh sáng tạo ra các cặp gốc tự do trong protein cryptochrome ở võng mạc, và phản ứng hóa học của chúng nhạy với từ trường yếu. Năm 2021, cryptochrome 4 của chim oanh châu Âu được chứng minh là nhạy với từ trường trong phòng thí nghiệm, hơn hẳn phiên bản ở gà và bồ câu. Đó là bằng chứng trong ống nghiệm. Nó chưa cho thấy protein này thật sự là bộ cảm biến trong con chim sống.",
        keyTakeaways: ["Dữ liệu theo dõi đã xác nhận điều các mô hình gợi ý về chuyến bay xuyên Thái Bình Dương.", "So sánh năm 2021 ủng hộ việc cơ quan tiêu hóa nhỏ lại trước khi bay, dù mẫu còn ít.", "Cryptochrome 4 của chim oanh là ứng viên sáng giá cho cảm biến từ trường, nhưng chưa được chứng minh."],
        didYouKnow: "Trong chiếc lồng có đáy là tấm mực và vách bằng giấy, chim sẻ chàm tự ghi lại hướng muốn bay bằng dấu chân mực.",
        quiz: { question: "Nghiên cứu cryptochrome năm 2021 chứng minh điều gì?", choices: ["Cách não chim oanh vẽ bản đồ", "Bồ câu không cảm nhận được từ trường", "Một protein của chim oanh nhạy với từ trường"], correctIndex: 2, explanation: "Trong ống nghiệm, protein tinh sạch có phản ứng với từ trường. Vai trò của nó trong chim sống vẫn cần được chứng minh." },
        previewQuestion: "Cần những bằng chứng nào để khẳng định chim dùng phân tử nào làm la bàn?",
        openQuestions: ["Cryptochrome 4 có đúng là bộ cảm biến từ trường trong chim sống không?", "Tín hiệu nào báo cho cơ quan tiêu hóa của chim choắt biết lúc cần nhỏ lại?", "Chim non bay chuyến đầu tiên làm sao biết mình đã đi đủ xa?"],
      },
    },
  },
});
