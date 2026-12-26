import { defineTopic, svg } from "../../define.ts";

export const howSilkIsMade = defineTopic({
  slug: "how-silk-is-made",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M0 0 H320 V200 H0 Z" fill="#FFF1DC"/><path d="M0 150 H320 V200 H0 Z" fill="#E3B98A"/><path d="M0 150 H320" stroke="#C6945F" stroke-width="3"/>
     <path d="M-6 26 Q50 40 96 12" stroke="#7A5A3A" stroke-width="5" fill="none" stroke-linecap="round"/>
     <g fill="#6BA368"><path d="M18 34 q-18 14 -6 38 q24 -8 20 -36 Z"/><path d="M52 32 q-12 18 4 38 q20 -14 12 -40 Z"/><path d="M84 18 q0 22 20 32 q12 -20 -6 -38 Z"/></g><g stroke="#4B7F4A" stroke-width="1.500" fill="none"><path d="M22 36 Q20 54 13 70 M58 32 Q60 50 57 68 M90 18 Q96 34 103 48 M20 50 l-8 -2 M19 56 l8 -4 M59 46 l-8 -2 M59 52 l8 -4"/></g>
     <ellipse cx="66" cy="150" rx="60" ry="17" fill="#B9854E"/><ellipse cx="66" cy="146" rx="60" ry="17" fill="#E5C08C"/><ellipse cx="66" cy="146" rx="51" ry="12.500" fill="#F1D9AE"/>
     <g fill="#7DB46C"><path d="M28 146 q14 -12 30 -2 q-14 10 -30 2 Z M62 152 q16 -10 34 -2 q-16 10 -34 2 Z M74 140 q12 -8 28 0 q-12 8 -28 0 Z"/></g>
     <g fill="#FBF7EE" stroke="#CFC5B0" stroke-width="1"><path d="M30 142 q4 -14 12 -6 q4 -10 11 -2 q5 -8 11 0 q8 -4 9 5 q-1 6 -8 5 h-28 q-7 2 -7 -2 Z"/><path d="M70 150 q4 -12 11 -5 q4 -8 10 -1 q7 -5 10 3 q0 6 -7 5 h-18 q-6 1 -6 -2 Z"/></g><g fill="#4A3B2A"><circle cx="68.500" cy="138" r="1.600"/><circle cx="97" cy="147" r="1.500"/></g><path d="M42 137 v6 M53 135 v8 M64 136 v7 M81 146 v5 M91 145 v6" stroke="#DDD3BD" stroke-width="1.200"/>
     <path d="M136 156 h58 l-6 28 h-46 Z" fill="#7A4B2A"/><ellipse cx="165" cy="156" rx="30" ry="8" fill="#5A3419"/><ellipse cx="165" cy="156" rx="25" ry="6" fill="#9CCBD8"/>
     <g fill="#FFF9EA" stroke="#D8C48F" stroke-width="1"><ellipse cx="152" cy="155" rx="7" ry="4.500"/><ellipse cx="166" cy="158" rx="7" ry="4.500"/><ellipse cx="179" cy="155" rx="7" ry="4.500"/></g>
     <path d="M148 186 q4 -8 8 0 q4 -10 9 0 q4 -8 8 0 q4 -6 8 0 v6 h-33 Z" fill="#F08A3C"/><path d="M146 142 q-5 -8 0 -15 M186 142 q5 -8 0 -15" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.9"/>
     <path d="M152 151 L166 112 L234 60 M166 153 L166 112 M179 151 L166 112" stroke="#D9A83A" stroke-width="1.500" fill="none"/><circle cx="166" cy="112" r="4" fill="none" stroke="#7A5A3A" stroke-width="2.500"/>
     <g stroke="#7A5A3A" stroke-width="4" stroke-linecap="round"><path d="M258 72 L238 152 M258 72 L278 152"/></g><circle cx="258" cy="72" r="33" fill="#F6D98A" opacity="0.6"/><g stroke="#A67C4A" stroke-width="3" fill="none"><circle cx="258" cy="72" r="33"/><path d="M258 39 V105 M225 72 H291 M235 49 L281 95 M281 49 L235 95"/></g><g stroke="#E3B341" stroke-width="2.500" fill="none"><circle cx="258" cy="72" r="28"/><circle cx="258" cy="72" r="24.500"/><circle cx="258" cy="72" r="21"/></g><circle cx="258" cy="72" r="5" fill="#7A5A3A"/>
     <path d="M206 158 Q240 146 262 160 T320 152 V186 Q290 196 262 186 T206 190 Z" fill="#C2345C"/><path d="M206 166 Q240 154 262 168 T320 160 M206 182 Q238 172 262 180 T320 178" stroke="#F3A6BC" stroke-width="2" fill="none"/><g fill="#F6D98A"><circle cx="226" cy="170" r="3"/><circle cx="250" cy="169" r="3"/><circle cx="276" cy="176" r="3"/><circle cx="302" cy="169" r="3"/></g>
     <g transform="translate(-38 -2)"><path d="M132 40 Q112 20 108 40 Q108 54 130 52 Z M136 40 Q156 20 160 40 Q160 54 138 52 Z" fill="#FFFFFF" stroke="#D8CDB8" stroke-width="1.500"/><path d="M130 50 Q116 58 124 66 L133 56 Z M138 50 Q152 58 144 66 L135 56 Z" fill="#F7F1E3" stroke="#D8CDB8" stroke-width="1.200"/><ellipse cx="134" cy="48" rx="4.500" ry="12" fill="#EFE3C8"/><path d="M132 37 q-5 -7 -10 -7 M136 37 q5 -7 10 -7" stroke="#8A7350" stroke-width="2" fill="none"/></g>`,
    "#FFF1DC",
  ),
  relatedSlugs: ["how-geckos-climb-walls", "how-evolution-works", "dong-son-bronze-drums"],
  vocabulary: [
    { id: "cocoon", term: { en: "cocoon", vi: "kén" }, explanation: { en: "The case a caterpillar spins around itself before it becomes a moth.", vi: "Lớp vỏ bằng tơ mà sâu tằm quấn quanh mình trước khi hóa thành ngài." } },
    { id: "pupa", term: { en: "pupa", vi: "nhộng" }, explanation: { en: "The resting stage between caterpillar and moth.", vi: "Giai đoạn nằm yên giữa lúc là sâu và lúc thành ngài." } },
    { id: "sericin", term: { en: "sericin", vi: "sericin (keo tơ)" }, explanation: { en: "The natural glue that holds a cocoon's thread together.", vi: "Chất keo tự nhiên giữ các vòng tơ của kén dính vào nhau." } },
    { id: "fibroin", term: { en: "fibroin", vi: "fibroin" }, explanation: { en: "The strong protein in the middle of a silk thread.", vi: "Loại protein chắc khỏe làm nên lõi sợi tơ." } },
    { id: "reeling", term: { en: "reeling", vi: "ươm tơ" }, explanation: { en: "Unwinding cocoons and joining several fine threads into one.", vi: "Kéo sợi tơ ra khỏi kén và chập nhiều sợi mảnh thành một sợi." } },
  ],
  mythReality: {
    en: { myth: "Silkworms are worms, and they make silk to help people.", reality: "They are caterpillars of a moth. They spin silk to protect themselves while they change. People learned to use that thread, and usually the animal inside does not survive." },
    vi: { myth: "Con tằm là một loại giun và nó nhả tơ để giúp con người.", reality: "Tằm là sâu non của loài ngài. Nó nhả tơ để tự bảo vệ trong lúc biến đổi. Con người học cách dùng sợi tơ ấy, và thường thì con nhộng bên trong không sống sót." },
  },
  prediction: {
    en: { question: "Guess first: about how long is the thread in one cocoon?", choices: ["As long as a pencil", "As long as a bus", "Hundreds of meters"], correctIndex: 2, explanation: "Most are about 300 to 900 meters long, and some sources report more." },
    vi: { question: "Đoán trước nhé: sợi tơ trong một cái kén dài chừng nào?", choices: ["Bằng cây bút chì", "Bằng chiếc xe buýt", "Mấy trăm mét"], correctIndex: 2, explanation: "Phần lớn dài khoảng 300 đến 900 mét, có tài liệu ghi còn dài hơn." },
  },
  coReadPrompts: {
    en: ["What do we wear that comes from an animal or a plant?", "How do you feel about what happens to the silkworm? It's fine to feel more than one thing.", "Which step of silk making looks the hardest to you?"],
    vi: ["Quần áo nào của nhà mình làm từ con vật hay từ cây?", "Con thấy thế nào về chuyện xảy ra với con tằm? Thấy vừa thích lụa vừa thương tằm cũng không sao.", "Theo con, bước nào khi làm lụa là khó nhất?"],
  },
  content: {
    en: {
      kids: {
        title: "How does a caterpillar make silk?",
        dek: "A small white caterpillar can spin a very long thread.",
        body: "Munch, munch, munch! That is the sound of silkworms eating mulberry leaves. A silkworm is a caterpillar, a baby moth.\n\nWhen it is big, it spins a thread round and round itself. This makes a cocoon. The whole cocoon is one long thread!\n\nPeople put cocoons in hot water, and the thread comes loose. They wind it up and weave soft, shiny cloth. The hot water usually ends the life of the animal inside. That is a little sad, so many people treat silk with care.",
        keyTakeaways: ["A silkworm is a baby moth.", "One cocoon is one long thread.", "Usually the silkworm does not live after its cocoon is used."],
        didYouKnow: "The thread from one cocoon could reach all the way around a football field!",
        quiz: { question: "What do silkworms eat?", choices: ["Mulberry leaves", "Rice", "Silk scarves"], correctIndex: 0, explanation: "They feed on mulberry leaves until they are ready to spin." },
        previewQuestion: "What is hiding inside a cocoon?",
        tryAtHome: { title: "Unwind a cocoon", materials: ["A peanut or a small stone", "Long sewing thread"], steps: ["Wrap the thread around it until it is covered.", "Find the end and pull gently.", "Can you unwind it all without a knot?"] },
      },
      explorer: {
        title: "From leaf to thread to cloth",
        dek: "Glue, hot water and about ten cocoons at a time.",
        body: "Silk begins with an egg the size of a dot. The caterpillar that hatches eats mulberry leaves for almost a month and sheds its skin four times. Then it climbs onto a frame and spins.\n\nLiquid silk turns solid as the silkworm pulls it out. The thread is a strong protein, fibroin, coated with a natural glue, sericin. In two or three days the silkworm is wrapped in a single thread, usually 300 to 900 meters long.\n\nSilk makers have to hurry. Inside the cocoon the animal becomes a pupa and then a moth. A moth makes a hole to get out, and that breaks the thread. So the cocoons are heated first. This kills the pupa.\n\nIn hot water the glue softens. Workers pull about ten threads together, because one alone is too fine to weave. After dyeing, the thread goes to the loom. Some makers wait for the moths to leave. Their “peace silk” is spun from shorter pieces.",
        keyTakeaways: ["Silk is a protein thread held by natural glue.", "Hot water softens the glue so the thread can unwind.", "Several cocoon threads join to make one silk yarn."],
        didYouKnow: "In Phùng Xá, on the outskirts of Hanoi, a weaver found a way to let hundreds of silkworms make a flat quilt themselves, by placing them on a surface with nowhere to spin a cocoon.",
        quiz: { question: "Why do workers join about ten threads?", choices: ["To make the silk smell nice", "One thread is too thin to weave", "Ten is a lucky number"], correctIndex: 1, explanation: "A single thread is far thinner than a hair. Together they are strong enough for a loom." },
        previewQuestion: "Why do silk makers have to work before the moth wakes up?",
        tryAtHome: { title: "Many threads are stronger", materials: ["Thin sewing thread", "A paper cup with two holes", "Coins"], steps: ["Hang the cup from one thread and add coins until the thread breaks. Keep your feet out of the way.", "Twist five threads together and try again.", "How many more coins does it hold?"] },
      },
      adult: {
        title: "The long thread: how silk is made",
        dek: "A farm animal the size of a finger, and the trade built around it.",
        body: "The domestic silkmoth, Bombyx mori, has lived with people for thousands of years. It no longer exists in the wild. The adults can't really fly, and the larvae depend on people for their food.\n\nThe cycle is quick. Eggs hatch after ten days to two weeks. The larvae eat mulberry leaves for about 25 to 30 days, molt four times and then spin. Two glands release the protein fibroin, coated in sticky sericin. A cocoon is finished in two or three days.\n\nTiming decides the quality. A moth leaves its cocoon by dissolving a hole, which cuts the continuous thread into short pieces. Producers therefore heat the cocoons while the pupae are inside. This kills them. It is the main ethical objection to silk, and it deserves a plain statement. Peace silk is made after the moths have left, but it needs spinning like wool or cotton. Domestic moths also live only briefly.\n\nHot water then loosens the sericin. Reelers catch the ends of about ten cocoons and draw them together into one yarn. By one estimate, a meter of cloth uses about 100 cocoons.\n\nVietnam has its own silk map. Vạn Phúc in Hanoi is known for a fine, shiny silk called lụa vân. In Phùng Xá, families do every step from growing mulberry to weaving.",
        keyTakeaways: ["The domestic silkmoth depends on people.", "Conventional silk requires killing the pupa to keep the thread whole.", "Reeling joins several cocoon threads into one yarn."],
        didYouKnow: "Silk shines partly because the fiber is roughly triangular, so it reflects light at many angles.",
        quiz: { question: "How is peace silk different?", choices: ["It is made from fluffy white cotton", "It is made without any cocoons", "The moth is allowed to leave first"], correctIndex: 2, explanation: "The silk is taken after the moth has left its cocoon. The thread is broken by then, so it has to be spun from shorter fibers." },
        previewQuestion: "What does silk cost the silkworm?",
      },
      deep_dive: {
        title: "Fibroin, sericin and five thousand years of selection",
        dek: "A protein fiber, a dependent insect and an old ethical question.",
        body: "A raw silk filament, or bave, is a composite. The larva's two silk glands each supply a strand of fibroin, and sericin bonds the pair. The filament is only about 15 to 20 micrometers across. Estimates of its length vary with breed, method and source. Common figures run from 300 to 900 meters, while one reference work gives about 1,200. This matters to anyone who reads a neat “one kilometer per cocoon”.\n\nProcessing is mostly the management of sericin. In the cocoon it is the adhesive that makes a tough shell. In the reeling basin, hot water softens it enough for the filament to unwind, yet leaves some to bond the neighboring filaments into a yarn. Later washing removes more of it, and the cloth becomes softer and brighter.\n\nThe insect is as engineered as the cloth. Archaeology suggests silk use in China by the Yangshao period, between 5000 and 3000 BCE, though popular accounts repeat a legend dated to about 2700 BCE. Generations of selection gave Bombyx mori bigger cocoons, faster growth and tolerance of crowding. In exchange it lost working flight and its camouflage. Its wild relative Bombyx mandarina still flies, and the two can interbreed.\n\nThe ethical question follows from biology. An emerging moth secretes enzymes that open the cocoon, so an unbroken filament requires that the pupa never emerge. Heating kills it, and a kilogram of raw silk involves thousands of animals. In many silk regions the pupae are eaten and not wasted. What insects feel is still being studied, and people weigh that uncertainty differently.\n\nAlternatives exist, each with its limits. Peace silk preserves emergence, but the moths die soon after and the fiber must be spun. Some wild silks are gathered after the moths leave. Laboratories have also altered silkworms to make other proteins. None of these has replaced the hot basin and the reel.",
        keyTakeaways: ["Sericin control is the heart of silk processing.", "Domestication gave larger cocoons and an insect that needs people.", "An unbroken filament and a living moth are incompatible."],
        didYouKnow: "Researchers at MIT once let 6,500 silkworms finish a pavilion by spinning over a frame of threads.",
        quiz: { question: "Why does an emerging moth reduce the value of a cocoon for reeling?", choices: ["It eats up most of the silk inside", "It breaks the one long thread", "It changes the color of the silk"], correctIndex: 1, explanation: "The moth opens a hole on its way out. Reeling depends on one continuous filament, so pierced cocoons must be spun instead." },
        previewQuestion: "Can there be silk without a cost to the silkworm?",
        openQuestions: ["What, if anything, does a pupa feel?", "Can microbes make fibroin that matches the real fiber?", "How will warmer weather affect mulberry trees and silkworms?"],
      },
    },
    vi: {
      kids: {
        title: "Con tằm làm ra lụa thế nào?",
        dek: "Chú tằm trắng nhỏ xíu nhả ra sợi tơ dài ơi là dài.",
        body: "Rào rào, rào rào! Đó là tiếng tằm ăn lá dâu. Con tằm là sâu non của một loài bướm đêm gọi là con ngài.\n\nKhi đã lớn, tằm nhả tơ quấn hết vòng này đến vòng khác quanh mình. Thế là thành cái kén. Cả cái kén chỉ là một sợi tơ thật dài!\n\nNgười ta thả kén vào nước nóng cho sợi tơ lỏng ra. Rồi họ cuộn tơ lại và dệt thành tấm lụa mềm, óng ánh. Nước nóng thường làm con nhộng bên trong chết. Chuyện ấy hơi buồn, nên nhiều người rất nâng niu tấm lụa.",
        keyTakeaways: ["Con tằm là sâu non của loài ngài.", "Mỗi cái kén là một sợi tơ dài.", "Khi lấy tơ, con nhộng trong kén thường không sống được."],
        didYouKnow: "Sợi tơ của một cái kén có thể kéo hết một vòng quanh sân bóng đá!",
        quiz: { question: "Con tằm ăn gì?", choices: ["Lá dâu", "Cơm", "Khăn lụa"], correctIndex: 0, explanation: "Tằm ăn lá dâu cho đến lúc sẵn sàng nhả tơ." },
        previewQuestion: "Ai đang trốn trong cái kén?",
        tryAtHome: { title: "Gỡ kén", materials: ["Một củ lạc (đậu phộng) hoặc hòn sỏi nhỏ", "Sợi chỉ may thật dài"], steps: ["Quấn chỉ quanh củ lạc hoặc hòn sỏi cho kín.", "Tìm đầu chỉ rồi kéo nhẹ.", "Bạn có gỡ hết được mà không bị rối không?"] },
      },
      explorer: {
        title: "Từ lá dâu đến sợi tơ, rồi thành tấm lụa",
        dek: "Keo tơ, nước nóng và khoảng mười cái kén một lần.",
        body: "Lụa bắt đầu từ quả trứng nhỏ như dấu chấm. Con tằm nở ra ăn lá dâu gần một tháng và lột xác bốn lần. Sau đó tằm chín, bò lên né, tức là chiếc khung tre để tằm kết kén, rồi nhả tơ.\n\nHai tuyến tơ trong mình tằm tạo ra chất lỏng, được tằm kéo ra thì cứng lại thành sợi. Lõi sợi tơ là một loại protein rất chắc tên là fibroin, bên ngoài phủ lớp keo tự nhiên gọi là sericin. Chỉ hai, ba ngày, tằm đã quấn kín mình bằng một sợi tơ duy nhất, thường dài 300 đến 900 mét.\n\nNgười ươm tơ phải làm thật nhanh. Trong kén, tằm hóa thành nhộng rồi thành ngài. Ngài chui ra sẽ làm thủng kén và đứt sợi tơ. Vì vậy người ta làm nóng kén trước. Việc này làm nhộng chết.\n\nTrong nước nóng, lớp keo mềm ra. Người thợ tìm đầu mối rồi kéo chừng mười sợi chập làm một, vì một sợi thì quá mảnh, không dệt được. Tơ được nhuộm màu rồi đưa lên khung cửi. Có nơi chờ ngài bay đi rồi mới lấy tơ. Loại “lụa hòa bình” ấy phải kéo sợi từ những đoạn tơ ngắn.",
        keyTakeaways: ["Tơ là sợi protein được phủ keo tự nhiên.", "Nước nóng làm mềm keo để gỡ được sợi tơ.", "Nhiều sợi tơ từ nhiều kén chập lại thành một sợi."],
        didYouKnow: "Ở Phùng Xá, ngoại thành Hà Nội, có người thợ nghĩ ra cách để hàng trăm con tằm tự dệt chăn: đặt tằm lên mặt phẳng, không có chỗ nào để kết kén.",
        quiz: { question: "Vì sao phải chập khoảng mười sợi tơ?", choices: ["Để tấm lụa có mùi thật thơm", "Vì một sợi quá mảnh để dệt", "Vì mười là con số may mắn"], correctIndex: 1, explanation: "Mỗi sợi mảnh hơn sợi tóc nhiều. Chập lại thì mới đủ chắc để lên khung cửi." },
        previewQuestion: "Vì sao người ươm tơ phải làm xong trước khi ngài chui ra?",
        tryAtHome: { title: "Nhiều sợi thì chắc hơn", materials: ["Chỉ may mảnh", "Cốc giấy đục hai lỗ", "Đồng xu"], steps: ["Treo cốc bằng một sợi chỉ, thả dần đồng xu vào đến khi chỉ đứt. Nhớ để chân tránh ra xa.", "Xoắn năm sợi chỉ lại với nhau rồi thử lần nữa.", "Lần này cốc chứa thêm được bao nhiêu đồng xu?"] },
      },
      adult: {
        title: "Sợi tơ dài và nghề làm lụa",
        dek: "Con vật nuôi bé bằng ngón tay và cả một nghề dựng quanh nó.",
        body: "Con tằm nhà, tên khoa học là Bombyx mori, đã sống cùng con người hàng nghìn năm và không còn tồn tại ngoài tự nhiên. Ngài trưởng thành hầu như không bay được, còn tằm con phải nhờ người cho ăn.\n\nVòng đời của tằm rất ngắn. Trứng nở sau mười ngày đến hai tuần. Tằm ăn lá dâu khoảng 25 đến 30 ngày, lột xác bốn lần rồi nhả tơ. Hai tuyến tơ tiết ra protein fibroin, bọc bên ngoài là lớp keo sericin. Cái kén hoàn thành trong hai, ba ngày.\n\nThời điểm quyết định chất lượng. Ngài chui ra bằng cách làm tan một lỗ trên kén, khiến sợi tơ liền mạch đứt thành nhiều đoạn. Vì thế người ta làm nóng kén khi nhộng còn ở trong, và nhộng chết. Đây là điều khiến nhiều người băn khoăn nhất về lụa, nên cần được nói thẳng. Lụa hòa bình được làm sau khi ngài đã ra, nhưng phải kéo sợi như len hoặc bông. Ngài nhà cũng chỉ sống được một thời gian ngắn.\n\nTiếp theo, nước nóng làm lỏng lớp sericin. Người thợ bắt đầu mối của khoảng mười cái kén, kéo chập thành một sợi. Theo một ước tính, mỗi mét vải cần chừng 100 cái kén.\n\nViệt Nam có tấm bản đồ lụa của riêng mình. Vạn Phúc ở Hà Nội nổi tiếng với lụa vân bền và óng. Ở Phùng Xá, người dân làm đủ mọi khâu, từ trồng dâu, nuôi tằm đến ươm tơ, dệt vải.",
        keyTakeaways: ["Tằm nhà phải sống dựa vào con người.", "Cách làm lụa thông thường làm nhộng chết để giữ sợi tơ liền mạch.", "Ươm tơ là chập nhiều sợi tơ từ nhiều kén thành một."],
        didYouKnow: "Lụa óng ánh một phần vì mặt cắt sợi tơ gần giống hình tam giác, nên ánh sáng phản chiếu theo nhiều góc.",
        quiz: { question: "Lụa hòa bình khác ở điểm nào?", choices: ["Làm từ bông chứ không phải tơ", "Làm mà không cần đến chiếc kén nào", "Để ngài chui ra rồi mới lấy tơ"], correctIndex: 2, explanation: "Lúc đó sợi tơ đã đứt nên phải kéo sợi từ những đoạn ngắn." },
        previewQuestion: "Con tằm phải trả giá gì cho tấm lụa?",
      },
      deep_dive: {
        title: "Fibroin, sericin và năm nghìn năm chọn giống",
        dek: "Một loại sợi protein, một loài côn trùng lệ thuộc và một câu hỏi đạo đức lâu đời.",
        body: "Sợi tơ thô là một vật liệu ghép. Hai tuyến tơ của con tằm, mỗi tuyến cho một sợi fibroin, và sericin dán hai sợi ấy lại. Cả sợi chỉ dày khoảng 15 đến 20 micrômét. Độ dài ước tính thay đổi theo giống tằm, cách làm và tài liệu. Con số thường gặp là 300 đến 900 mét, còn một tài liệu tham khảo ghi khoảng 1.200 mét. Vì vậy hãy cẩn thận với câu nói gọn gàng “mỗi kén một kilômét tơ”.\n\nLàm lụa phần lớn là câu chuyện xử lý sericin. Trong kén, đó là chất keo tạo nên lớp vỏ dai. Trong chậu ươm, nước nóng làm nó mềm vừa đủ để sợi tơ gỡ ra, nhưng vẫn còn lại một ít để dán các sợi nằm cạnh nhau thành một. Về sau, người ta giặt bỏ thêm sericin và tấm lụa trở nên mềm, sáng hơn.\n\nCon tằm cũng được con người nhào nặn không kém gì tấm vải. Khảo cổ học cho thấy ở Trung Quốc tơ tằm có thể đã được dùng từ thời văn hóa Ngưỡng Thiều, khoảng 5000 đến 3000 năm trước Công nguyên, trong khi sách phổ thông hay nhắc một truyền thuyết khoảng năm 2700 trước Công nguyên. Qua bao đời chọn giống, Bombyx mori cho kén to hơn, lớn nhanh hơn và chịu được cảnh sống chen chúc. Đổi lại, nó mất khả năng bay và màu sắc ngụy trang. Họ hàng hoang dã của nó là Bombyx mandarina vẫn bay được, và hai loài vẫn có thể lai với nhau.\n\nCâu hỏi đạo đức bắt nguồn từ chính sinh học. Khi chui ra, ngài tiết enzyme làm thủng kén, nên muốn có sợi tơ liền mạch thì nhộng không được phép thành ngài. Hơi nóng làm nhộng chết, và mỗi kilôgam tơ thô cần đến hàng nghìn con. Ở nhiều vùng làm lụa, nhộng được dùng làm thức ăn chứ không bỏ phí. Côn trùng cảm nhận được những gì vẫn đang được nghiên cứu, và mỗi người cân nhắc điều chưa chắc chắn ấy theo cách riêng.\n\nCũng có những lựa chọn khác, và cách nào cũng có giới hạn. Lụa hòa bình để ngài chui ra, nhưng ngài chết sau đó không lâu và tơ phải kéo sợi lại. Một số loại tơ hoang dã được nhặt sau khi ngài đã bay đi. Các phòng thí nghiệm còn biến đổi gen tằm để tạo ra protein khác. Cho đến nay, chưa cách nào thay thế được chậu nước nóng và guồng tơ.",
        keyTakeaways: ["Kiểm soát sericin là phần cốt lõi của nghề làm lụa.", "Thuần hóa cho kén to hơn nhưng khiến con tằm phải dựa vào người.", "Không thể vừa có sợi tơ nguyên vẹn vừa để ngài chui ra."],
        didYouKnow: "Các nhà nghiên cứu ở MIT từng để 6.500 con tằm nhả tơ lên khung chỉ, hoàn thành cả một mái vòm.",
        quiz: { question: "Vì sao kén đã có ngài chui ra không còn ươm tơ được?", choices: ["Ngài đã ăn gần hết chỗ tơ bên trong", "Lỗ thủng đã làm đứt sợi tơ dài", "Tơ đã đổi sang màu khác"], correctIndex: 1, explanation: "Ươm tơ cần một sợi không đứt. Kén thủng thì phải đem kéo sợi." },
        previewQuestion: "Có cách nào làm lụa mà con tằm không phải trả giá?",
        openQuestions: ["Con nhộng có cảm nhận được gì không, và nếu có thì là gì?", "Vi sinh vật có thể tạo ra fibroin tốt như sợi tơ thật không?", "Thời tiết nóng lên sẽ ảnh hưởng thế nào đến cây dâu và con tằm?"],
      },
    },
  },
});
