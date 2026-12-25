import { defineTopic, svg } from "../../define.ts";

export const howWhalesTalk = defineTopic({
  slug: "how-whales-talk",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="40" fill="#8FCBEF"/><circle cx="36" cy="16" r="9" fill="#F6C453"/>
     <path d="M0 34 Q20 28 40 34 T80 34 T120 34 T160 34 T200 34 T240 34 T280 34 T320 34 L320 84 L0 84 Z" fill="#3B8FB5"/>
     <rect y="80" width="320" height="62" fill="#277DA1"/><rect y="138" width="320" height="62" fill="#1D3557"/>
     <path d="M0 80 Q80 70 160 82 T320 80 L320 90 L0 90 Z" fill="#277DA1"/><path d="M0 138 Q80 128 160 140 T320 138 L320 150 L0 150 Z" fill="#1D3557"/>
     <g fill="#F4F1EA" opacity="0.13"><polygon points="70,36 96,36 60,140 20,140"/><polygon points="130,36 146,36 136,120 112,120"/></g>
     <path d="M222 22 L300 22 L290 40 L234 40 Z" fill="#2B2D42"/><rect x="236" y="12" width="11" height="10" fill="#E07A5F"/><rect x="249" y="12" width="11" height="10" fill="#F6C453"/><rect x="262" y="12" width="11" height="10" fill="#2A9D8F"/><rect x="278" y="6" width="12" height="16" fill="#F4F1EA"/><rect x="281" y="9" width="6" height="4" fill="#277DA1"/>
     <g stroke="#E07A5F" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.9"><path d="M250 48 Q262 56 274 48"/><path d="M243 55 Q262 68 281 55"/><path d="M236 62 Q262 80 288 62"/></g>
     <path d="M40 122 Q62 88 112 90 Q158 94 184 118 Q198 128 214 118 Q216 108 208 100 Q222 102 226 114 Q236 104 250 106 Q244 122 226 126 Q206 148 170 144 Q120 160 72 150 Q42 142 40 122 Z" fill="#5C86A8"/>
     <path d="M42 128 Q86 134 126 132 Q118 152 88 152 Q48 148 42 128 Z" fill="#DCE8EE"/>
     <path d="M52 134 Q82 142 120 138 M60 141 Q84 147 112 145" stroke="#8FB0C6" stroke-width="1.6" fill="none"/>
     <path d="M42 126 Q72 130 98 122" stroke="#2B2D42" stroke-width="1.8" fill="none"/>
     <circle cx="98" cy="114" r="3" fill="#2B2D42"/><circle cx="99" cy="113" r="0.9" fill="#F4F1EA"/>
     <path d="M118 134 Q126 162 154 172 Q152 150 138 134 Z" fill="#46708F"/>
     <path d="M156 97 Q164 88 172 92 Q170 100 168 105 Z" fill="#46708F"/>
     <g fill="#8FB0C6"><circle cx="126" cy="102" r="2"/><circle cx="138" cy="108" r="1.6"/><circle cx="112" cy="100" r="1.6"/><circle cx="150" cy="114" r="1.8"/></g>
     <g stroke="#F6C453" fill="none" stroke-linecap="round"><path d="M30 106 Q20 122 30 138" stroke-width="3.4"/><path d="M19 98 Q4 122 19 146" stroke-width="2.8" opacity="0.8"/><path d="M8 90 Q-12 122 8 154" stroke-width="2.4" opacity="0.6"/></g>
     <path d="M20 180 q14 -16 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke="#F6C453" stroke-width="2.4" fill="none"/>
     <g transform="translate(262 168)"><path d="M-26 2 Q-16 -14 8 -12 Q24 -8 32 0 Q38 -8 44 -6 Q42 2 36 4 Q42 10 40 14 Q32 12 30 6 Q14 14 -8 12 Q-24 12 -26 2 Z" fill="#46708F"/><path d="M-25 5 Q-10 8 4 5 Q-2 13 -12 12 Q-24 11 -25 5 Z" fill="#DCE8EE"/><circle cx="-6" cy="0" r="1.6" fill="#F4F1EA"/></g>
     <g fill="#E07A5F"><circle cx="24" cy="164" r="1.6"/><circle cx="34" cy="160" r="1.4"/><circle cx="14" cy="169" r="1.4"/><circle cx="186" cy="160" r="1.4"/><circle cx="196" cy="164" r="1.6"/></g>`,
    "#1D3557",
  ),
  relatedSlugs: ["how-music-makes-sound", "why-do-cats-purr", "why-bees-dance"],
  vocabulary: [
    { id: "frequency", term: { en: "frequency", vi: "tần số" }, explanation: { en: "How many times something vibrates each second. It is measured in hertz (Hz). Low frequency sounds deep.", vi: "Số lần rung trong một giây, đo bằng héc (Hz). Tần số thấp thì nghe trầm." } },
    { id: "infrasound", term: { en: "infrasound", vi: "hạ âm" }, explanation: { en: "Sound below about 20 hertz, too low for most people to hear.", vi: "Âm có tần số dưới khoảng 20 héc, quá trầm nên hầu hết mọi người không nghe được." } },
    { id: "baleen-whale", term: { en: "baleen whale", vi: "cá voi tấm sừng" }, explanation: { en: "A whale with bristly plates instead of teeth, such as a blue whale or a humpback.", vi: "Loài cá voi có các tấm sừng như bàn chải thay cho răng, ví dụ cá voi xanh và cá voi lưng gù." } },
    { id: "echolocation", term: { en: "echolocation", vi: "định vị bằng tiếng vang" }, explanation: { en: "Finding things by making clicks and listening for the echoes. Toothed whales and dolphins do this.", vi: "Tìm đồ vật bằng cách phát tiếng lách cách rồi nghe tiếng vang. Cá voi có răng và cá heo làm được việc này." } },
  ],
  mythReality: {
    en: { myth: "All whales sing.", reality: "Long, patterned songs are known mainly from some baleen whales, and usually from males. Toothed whales such as orcas talk with whistles, pulsed calls and clicks." },
    vi: { myth: "Loài cá voi nào cũng biết hát.", reality: "Những bài hát dài có cấu trúc chủ yếu được ghi nhận ở một số loài cá voi tấm sừng, thường là con đực. Cá voi có răng như cá voi sát thủ trò chuyện bằng tiếng huýt, tiếng gọi theo nhịp và tiếng lách cách." },
  },
  prediction: {
    en: { question: "Guess first: why might you miss a blue whale's call?", choices: ["It is too low for human ears", "It is too quiet", "It lasts less than a blink"], correctIndex: 0, explanation: "The call is very strong, but much of it lies near or below the lowest note people can hear." },
    vi: { question: "Đoán trước: vì sao bạn có thể không nghe thấy tiếng cá voi xanh?", choices: ["Tiếng ấy quá trầm so với tai người", "Tiếng ấy quá nhỏ", "Tiếng ấy ngắn hơn một cái chớp mắt"], correctIndex: 0, explanation: "Tiếng gọi rất mạnh, nhưng phần lớn nằm gần hoặc thấp hơn nốt trầm nhất mà con người nghe được." },
  },
  coReadPrompts: {
    en: ["If you could send one message across the whole sea, what would it say?", "When is our home too noisy to hear each other? What helps?"],
    vi: ["Nếu gửi được một lời nhắn băng qua cả đại dương, con sẽ nói gì?", "Khi nào nhà mình ồn đến mức không nghe thấy nhau? Làm gì thì đỡ hơn?"],
  },
  content: {
    en: {
      kids: {
        title: "How do whales talk to each other?",
        dek: "In the dark sea, whales use sound. Some of it is too low for you to hear.",
        body: "The sea is big and dark. A whale cannot see a friend who is far away. So it calls!\n\nA blue whale makes very deep, very strong sounds. Some are so low that your ears miss them. Other whales can hear them from very far off.\n\nMale humpback whales sing long songs with moans, squeaks and grunts. Dolphins and orcas whistle and click.\n\nBig ships are noisy too. Their low rumble can cover up whale calls. A quieter sea helps whales hear their friends.",
        keyTakeaways: ["Whales use sound because the sea is dark.", "Some blue whale notes are too low for people to hear.", "Noisy ships make it hard for whales to listen."],
        didYouKnow: "A humpback can repeat its song again and again for hours.",
        quiz: { question: "Why do whales use sound to find each other?", choices: ["They have no eyes at all to see with", "Sound travels far in the sea", "They like very loud music"], correctIndex: 1, explanation: "Water hides things that are far away, but sound can travel a long way through it." },
        previewQuestion: "Guess: can your ears hear every whale song?",
        tryAtHome: { title: "Feel a deep voice", materials: ["Your hand", "Your voice"], steps: ["Lay your hand flat on your chest.", "Hum a high note. What do you feel?", "Now hum the lowest note you can. Is the buzz stronger?", "A blue whale's notes are far lower than that."] },
      },
      explorer: {
        title: "Voices that cross an ocean",
        dek: "Whales use many kinds of sound, from notes below human hearing to clicks far above it.",
        body: "Pitch depends on frequency, the number of vibrations each second. A grown-up's voice is roughly 100 to 250 hertz. Blue whale calls are often between 15 and 40 hertz, and people hear nothing below about 20. These calls are among the strongest sounds any animal makes. In the right conditions, another whale may hear one 1,600 kilometers away.\n\nThere are two main groups of whales. Baleen whales, such as blues and humpbacks, make sound in the throat. Air pushes past a cushion of fat and makes it vibrate. Toothed whales, such as orcas and dolphins, use special lips inside the nose. Their quick clicks bounce back as echoes and help them find food.\n\nMale humpbacks sing complex songs that usually last from 4 to 33 minutes. Males in the same population sing much the same song, and it changes over time.\n\nShips now fill the sea with low noise. It overlaps the voices of large whales and can hide their calls.",
        keyTakeaways: ["Blue whale calls lie at the bottom edge of human hearing.", "Baleen whales and toothed whales make sound in different body parts.", "Ship noise covers the same low notes that big whales use."],
        didYouKnow: "One whale in the North Pacific became famous for calling at 52 hertz, higher than blue whales usually do. Scientists tracked its voice for years.",
        quiz: { question: "How do toothed whales make their clicks?", choices: ["By snapping their teeth", "By slapping their tails", "With lips inside the nose"], correctIndex: 2, explanation: "Air moves through structures called phonic lips and makes them vibrate." },
        previewQuestion: "What sound could cross a sea but slip past your ears?",
        tryAtHome: { title: "Hide a voice in noise", materials: ["Two people", "A phone that can play a low hum or fan noise", "A quiet room"], steps: ["Stand five steps apart. One person says a word softly. Can the other hear it?", "Now play the noise at a normal, comfortable volume beside the listener.", "Say another word just as softly. What changes?", "Step closer until the word is clear again. Noise makes your talking distance shrink, and the same happens to whales."] },
      },
      adult: {
        title: "Low voices in a noisy sea",
        dek: "Baleen whales are built for low-frequency sound that travels far. Shipping noise fills the same band.",
        body: "For a whale, sound does much of the work that sight does for us. Light fades quickly in seawater, while low-frequency sound can travel for hundreds of kilometers. NOAA says that in the right conditions, blue whales may hear each other up to about 1,600 kilometers apart. That is an upper estimate and not an everyday chat range.\n\nBlue whale calls are typically between 15 and 40 hertz, partly below human hearing. Humpback sounds usually range from about 80 to 4,000 hertz. Only the males are known to produce the famous long song. Males in a population share a version of it, and the version changes over time.\n\nHow such animals make sound was unclear for a long time. In 2024 researchers described experiments on the larynx of a sei, a minke and a humpback whale. Air from the lungs passes a fatty cushion, which vibrates against a rigid, U-shaped structure. The same work suggested a limit. These voices overlap with the main frequencies of ship noise, and the animals may be unable to make such calls at depths beyond about 100 meters.\n\nThe cost of noise showed up by accident in 2001. After the attacks of 11 September, ship traffic fell in Canada's Bay of Fundy. Underwater noise dropped by 6 decibels, and stress hormone products in the droppings of right whales fell too. The study was small, but it linked ship noise to a change in the whales' bodies.",
        keyTakeaways: ["Low frequencies suit communication over long distances.", "Baleen whales sing using a vibrating cushion in the larynx.", "Less ship noise was associated with lower stress markers in right whales."],
        didYouKnow: "Blue whale calls have been getting lower in pitch over the past decades. Scientists have several ideas but no agreed answer.",
        quiz: { question: "What happened in the Bay of Fundy when ship traffic fell in 2001?", choices: ["The water got quieter and whales calmer", "The whales left the bay and never came back", "The whales began to sing much higher"], correctIndex: 0, explanation: "Noise dropped at the same time as stress hormone products in the whales." },
        previewQuestion: "What do we learn about the sea when the ships suddenly stop?",
      },
      deep_dive: {
        title: "Sound production and masking in baleen whales",
        dek: "New anatomy explains how low calls are made. It also suggests why the callers cannot easily avoid the noise of ships.",
        body: "Baleen and toothed whales solved the problem of underwater sound in different ways. Toothed whales make clicks and whistles by forcing air past phonic lips in the nasal passages, and the fatty melon helps focus the beam. Baleen whales lack that system. Their larynx had long been suspected as the source, but nobody had shown it vibrating.\n\nElemans and colleagues reported such experiments in 2024, using larynges from stranded sei, minke and humpback whales. The arytenoid cartilages, small in humans, are long cylinders fused into a U-shaped frame. The frame presses against a large cushion of fat. When air passes between them, the cushion vibrates and makes low-frequency sound. A computer model that included the muscles reproduced the measured results and explored frequencies that could not be tested in the laboratory. An air sac next to the larynx could let the animal recycle its breath, so calling does not require a release of bubbles.\n\nThe model also predicts limits. The researchers put the greatest depth for this kind of calling at about 100 meters. The predicted range of frequency and depth overlaps with the main zone of shipping noise. A whale cannot simply shift every call upward or sing far below the traffic. These are predictions from excised tissue of three animals and from simulation, so tags on living whales remain an important test.\n\nMasking happens when noise raises the level at which a signal can be detected. For large ships, much of the energy lies between about 20 and 200 hertz, across many baleen whale calls. In the Bay of Fundy, a fall in traffic after 11 September 2001 brought a 6 decibel decrease in noise, with a clear reduction below 150 hertz. Levels of glucocorticoid metabolites in right whale faeces were lower at the same time. The authors compared later years to check for a normal seasonal decline and did not see the same pattern. It was still a single natural event with few acoustic recordings. Together with observed changes in calling behavior, it supports concern about chronic noise without putting a precise number on the harm.",
        keyTakeaways: ["Excised larynx experiments show a fat cushion vibrating to make low sound.", "Modelled limits of pitch and depth overlap with ship noise.", "Hormone evidence from 2001 is suggestive, but it rests on one unusual event."],
        didYouKnow: "The fused U-shaped cartilage probably also keeps the airway open during the explosive breaths whales take at the surface.",
        quiz: { question: "Why do the 2024 depth limits need more testing?", choices: ["They come from recordings of dolphins", "They come from excised tissue and models", "They ignore the larynx completely"], correctIndex: 1, explanation: "The work combined three excised larynges with simulation, so data from living, diving whales would strengthen it." },
        previewQuestion: "Can an animal shout over a noise that sits exactly on its own notes?",
        openQuestions: ["Why are blue whale calls becoming lower over the decades?", "How deep do living baleen whales produce each type of call?", "What do the changing parts of a humpback song mean to other whales?"],
      },
    },
    vi: {
      kids: {
        title: "Cá voi trò chuyện với nhau thế nào?",
        dek: "Trong biển tối, cá voi dùng âm thanh. Có tiếng trầm đến mức bạn không nghe được.",
        body: "Biển vừa rộng vừa tối. Cá voi không thể nhìn thấy bạn mình ở xa. Thế là nó cất tiếng gọi!\n\nCá voi xanh phát ra những tiếng rất trầm và rất mạnh. Có tiếng trầm đến mức tai bạn không nghe thấy. Nhưng những con cá voi khác ở rất xa vẫn nghe được.\n\nCá voi lưng gù đực hát những bài dài, có tiếng rên, tiếng ré và tiếng ụt ịt. Cá heo và cá voi sát thủ thì huýt sáo và kêu lách cách.\n\nTàu lớn cũng rất ồn. Tiếng ầm ì của tàu có thể át mất tiếng gọi của cá voi. Biển yên tĩnh hơn thì cá voi dễ nghe thấy bạn mình hơn.",
        keyTakeaways: ["Cá voi dùng âm thanh vì dưới biển rất tối.", "Có nốt của cá voi xanh quá trầm so với tai người.", "Tàu thuyền ồn ào làm cá voi khó nghe thấy nhau."],
        didYouKnow: "Cá voi lưng gù có thể hát đi hát lại một bài suốt nhiều giờ.",
        quiz: { question: "Vì sao cá voi dùng âm thanh để tìm nhau?", choices: ["Vì chúng hoàn toàn không có mắt", "Vì dưới biển, tiếng đi rất xa", "Vì chúng thích nghe nhạc thật to"], correctIndex: 1, explanation: "Nước che mất những thứ ở xa, còn âm thanh thì truyền đi rất xa trong nước." },
        previewQuestion: "Đoán xem: tai bạn có nghe được mọi bài hát của cá voi không?",
        tryAtHome: { title: "Sờ thấy giọng trầm", materials: ["Bàn tay của bạn", "Giọng của bạn"], steps: ["Áp bàn tay lên ngực.", "Ngân một nốt thật cao. Bạn cảm thấy gì?", "Bây giờ ngân nốt trầm nhất có thể. Ngực có rung mạnh hơn không?", "Nốt của cá voi xanh còn trầm hơn thế rất nhiều."] },
      },
      explorer: {
        title: "Những giọng nói vượt đại dương",
        dek: "Cá voi dùng nhiều loại âm thanh, từ nốt trầm dưới ngưỡng nghe của người đến tiếng lách cách cao vượt ngưỡng ấy.",
        body: "Âm cao hay thấp là do tần số, tức số lần rung mỗi giây. Giọng người lớn vào khoảng 100 đến 250 héc. Tiếng gọi của cá voi xanh thường từ 15 đến 40 héc, mà dưới khoảng 20 héc thì con người không nghe thấy gì. Đây là một trong những âm thanh mạnh nhất mà động vật tạo ra. Khi điều kiện thuận lợi, một con cá voi khác cách 1.600 kilômét cũng có thể nghe được.\n\nCá voi có hai nhóm chính. Cá voi tấm sừng, như cá voi xanh và cá voi lưng gù, tạo âm thanh trong họng. Luồng hơi đi qua một tấm đệm mỡ và làm nó rung lên. Cá voi có răng, như cá voi sát thủ và cá heo, dùng những “chiếc môi” đặc biệt nằm trong mũi. Tiếng lách cách nhanh của chúng dội lại thành tiếng vang, giúp chúng tìm mồi.\n\nCá voi lưng gù đực hát những bài phức tạp, thường dài từ 4 đến 33 phút. Các con đực trong cùng quần thể hát gần giống nhau, và bài hát thay đổi theo thời gian.\n\nNgày nay tàu thuyền làm biển đầy tiếng ồn trầm. Tiếng ồn ấy trùng với giọng của các loài cá voi lớn và có thể che lấp tiếng gọi của chúng.",
        keyTakeaways: ["Tiếng cá voi xanh nằm ở rìa dưới của khả năng nghe ở người.", "Cá voi tấm sừng và cá voi có răng tạo âm thanh ở những bộ phận khác nhau.", "Tiếng ồn của tàu trùng với những nốt trầm mà cá voi lớn sử dụng."],
        didYouKnow: "Ở Bắc Thái Bình Dương có một con cá voi nổi tiếng vì gọi ở tần số 52 héc, cao hơn tiếng gọi thường thấy của cá voi xanh. Các nhà khoa học đã dõi theo giọng của nó nhiều năm.",
        quiz: { question: "Cá voi có răng tạo ra tiếng lách cách bằng cách nào?", choices: ["Gõ hai hàm răng vào nhau", "Quật mạnh cái đuôi xuống nước", "Rung những chiếc môi trong mũi"], correctIndex: 2, explanation: "Không khí đi qua bộ phận gọi là môi phát âm và làm nó rung lên." },
        previewQuestion: "Âm thanh nào có thể vượt biển mà lại lọt qua tai bạn?",
        tryAtHome: { title: "Giấu giọng nói trong tiếng ồn", materials: ["Hai người", "Điện thoại phát được tiếng ù trầm hoặc tiếng quạt", "Một căn phòng yên tĩnh"], steps: ["Đứng cách nhau năm bước. Một người nói khẽ một từ. Người kia có nghe thấy không?", "Bây giờ phát tiếng ồn ở mức vừa phải, dễ chịu, ngay cạnh người nghe.", "Nói khẽ một từ khác như lúc nãy. Có gì thay đổi?", "Bước lại gần cho đến khi nghe rõ. Tiếng ồn làm khoảng cách trò chuyện ngắn lại, và cá voi cũng gặp chuyện như thế."] },
      },
      adult: {
        title: "Những giọng trầm giữa biển ồn ào",
        dek: "Cá voi tấm sừng có cơ thể thích hợp với âm tần số thấp truyền đi xa. Tiếng ồn hàng hải lại chiếm đúng dải tần ấy.",
        body: "Với cá voi, âm thanh đảm nhận phần lớn công việc mà thị giác làm cho chúng ta. Ánh sáng yếu đi rất nhanh trong nước biển, còn âm tần số thấp có thể truyền hàng trăm kilômét. Theo cơ quan NOAA của Mỹ, khi điều kiện thuận lợi, cá voi xanh có thể nghe thấy nhau ở khoảng cách tới 1.600 kilômét. Đó là ước tính ở mức cao nhất, không phải khoảng cách trò chuyện hằng ngày.\n\nTiếng gọi của cá voi xanh thường nằm trong khoảng 15 đến 40 héc, một phần thấp hơn ngưỡng nghe của người. Âm thanh của cá voi lưng gù thường từ khoảng 80 đến 4.000 héc. Đến nay chỉ ghi nhận con đực hát những bài dài nổi tiếng. Các con đực trong một quần thể cùng hát một phiên bản, và phiên bản ấy thay đổi theo thời gian.\n\nCách chúng tạo ra âm thanh từng là điều khó hiểu trong nhiều năm. Năm 2024, các nhà nghiên cứu công bố thí nghiệm trên thanh quản của cá voi Sei, cá voi Minke và cá voi lưng gù. Không khí từ phổi đi qua một tấm đệm mỡ, làm nó rung khi áp vào một khung cứng hình chữ U. Công trình này cũng gợi ý một giới hạn. Giọng của chúng trùng với dải tần chính của tiếng ồn tàu thuyền, và có lẽ chúng không thể gọi kiểu này ở độ sâu quá khoảng 100 mét.\n\nNăm 2001, cái giá của tiếng ồn tình cờ lộ ra. Sau vụ tấn công ngày 11 tháng 9, lượng tàu qua vịnh Fundy ở Canada giảm xuống. Tiếng ồn dưới nước giảm 6 đề-xi-ben, và các chất chuyển hóa của hormone căng thẳng trong phân cá voi trơn cũng giảm. Nghiên cứu có quy mô nhỏ, nhưng nó gắn tiếng ồn của tàu với một thay đổi trong cơ thể cá voi.",
        keyTakeaways: ["Tần số thấp thích hợp để liên lạc qua khoảng cách xa.", "Cá voi tấm sừng hát nhờ một tấm đệm rung trong thanh quản.", "Tiếng ồn tàu thuyền giảm đi cùng lúc với dấu hiệu căng thẳng ở cá voi trơn."],
        didYouKnow: "Trong mấy chục năm qua, tiếng gọi của cá voi xanh ngày càng trầm hơn. Các nhà khoa học có vài giả thuyết nhưng chưa thống nhất.",
        quiz: { question: "Điều gì xảy ra ở vịnh Fundy khi lượng tàu giảm năm 2001?", choices: ["Biển yên hơn, cá voi bớt căng thẳng", "Cá voi bỏ đi khỏi vịnh và không về nữa", "Cá voi bắt đầu hát cao hơn hẳn"], correctIndex: 0, explanation: "Tiếng ồn giảm cùng lúc với lượng chất chuyển hóa của hormone căng thẳng." },
        previewQuestion: "Khi tàu thuyền đột ngột vắng đi, ta học được gì về biển?",
      },
      deep_dive: {
        title: "Cơ chế phát âm và hiện tượng che lấp ở cá voi tấm sừng",
        dek: "Hiểu biết mới về giải phẫu cho biết tiếng gọi trầm được tạo ra thế nào. Nó cũng gợi ý vì sao cá voi khó tránh được tiếng ồn của tàu.",
        body: "Cá voi tấm sừng và cá voi có răng giải bài toán phát âm dưới nước theo hai cách. Cá voi có răng tạo tiếng lách cách và tiếng huýt bằng cách đẩy khí qua môi phát âm trong đường mũi, rồi khối mỡ ở trán giúp hội tụ chùm âm. Cá voi tấm sừng không có hệ thống ấy. Từ lâu người ta đã ngờ rằng thanh quản là nguồn âm, nhưng chưa ai cho thấy nó rung.\n\nNăm 2024, Elemans và cộng sự công bố những thí nghiệm như vậy, dùng thanh quản của cá voi Sei, cá voi Minke và cá voi lưng gù bị mắc cạn. Sụn phễu vốn nhỏ ở người thì ở đây là những hình trụ dài, dính với nhau thành khung chữ U. Khung này ép vào một tấm đệm mỡ lớn. Khi không khí đi qua giữa hai bộ phận, tấm đệm rung và tạo ra âm tần số thấp. Một mô hình máy tính có cả các cơ đã tái hiện kết quả đo được và khảo sát thêm những tần số không thể thử trong phòng thí nghiệm. Túi khí cạnh thanh quản có thể giúp con vật dùng lại hơi thở, nên khi gọi nó không cần phải nhả bọt khí.\n\nMô hình cũng dự đoán những giới hạn. Theo nhóm nghiên cứu, độ sâu lớn nhất cho kiểu gọi này là khoảng 100 mét. Dải tần và độ sâu dự đoán trùng với vùng tiếng ồn chính của tàu thuyền. Cá voi không thể đơn giản nâng mọi tiếng gọi lên cao hơn, hay lặn thật sâu dưới luồng tàu để hát. Đây là dự đoán từ mô tách rời của ba con vật và từ mô phỏng, nên thiết bị gắn trên cá voi sống vẫn là phép kiểm tra quan trọng.\n\nHiện tượng che lấp xảy ra khi tiếng ồn nâng ngưỡng mà tín hiệu phải vượt qua để được nhận ra. Với tàu lớn, phần nhiều năng lượng nằm trong khoảng 20 đến 200 héc, phủ lên nhiều tiếng gọi của cá voi tấm sừng. Ở vịnh Fundy, lượng tàu giảm sau ngày 11 tháng 9 năm 2001 khiến tiếng ồn hạ 6 đề-xi-ben, rõ nhất ở dưới 150 héc. Cùng lúc, nồng độ chất chuyển hóa glucocorticoid trong phân cá voi trơn cũng thấp hơn. Các tác giả đối chiếu với những năm sau để xem có phải do mùa hay không, và không thấy quy luật tương tự. Tuy vậy, đây vẫn chỉ là một sự kiện tự nhiên duy nhất với ít bản ghi âm. Cùng với những thay đổi trong cách gọi đã quan sát được, nó củng cố mối lo về tiếng ồn kéo dài, nhưng chưa cho con số chính xác về mức độ tổn hại.",
        keyTakeaways: ["Thí nghiệm trên thanh quản tách rời cho thấy một tấm đệm mỡ rung lên tạo âm trầm.", "Giới hạn về tần số và độ sâu trong mô hình trùng với tiếng ồn của tàu.", "Bằng chứng hormone năm 2001 rất đáng chú ý nhưng dựa trên một sự kiện đặc biệt."],
        didYouKnow: "Khung sụn chữ U có lẽ còn giữ cho đường thở mở rộng khi cá voi thở phụt thật mạnh trên mặt nước.",
        quiz: { question: "Vì sao giới hạn độ sâu nêu ra năm 2024 cần được kiểm tra thêm?", choices: ["Vì nó dựa trên bản ghi âm cá heo", "Vì nó dựa trên mô tách rời và mô hình", "Vì nó hoàn toàn bỏ qua thanh quản"], correctIndex: 1, explanation: "Công trình kết hợp ba thanh quản tách rời với mô phỏng, nên dữ liệu từ cá voi sống đang lặn sẽ giúp nó vững hơn." },
        previewQuestion: "Một con vật có thể hét át được tiếng ồn nằm đúng trên nốt của mình không?",
        openQuestions: ["Vì sao tiếng gọi của cá voi xanh trầm dần qua nhiều thập kỷ?", "Cá voi tấm sừng ngoài tự nhiên phát mỗi loại tiếng gọi ở độ sâu nào?", "Những phần thay đổi trong bài hát của cá voi lưng gù có nghĩa gì với đồng loại?"],
      },
    },
  },
});
