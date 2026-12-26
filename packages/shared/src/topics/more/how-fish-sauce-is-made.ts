import { defineTopic, svg } from "../../define.ts";

export const howFishSauceIsMade = defineTopic({
  slug: "how-fish-sauce-is-made",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<rect width="320" height="120" fill="#7A4B2A"/><path d="M0 30 H320 M0 62 H320 M0 94 H320 M60 0 V30 M190 0 V30 M120 30 V62 M260 30 V62 M40 62 V94 M210 62 V94" stroke="#633A1F" stroke-width="2"/>
     <path d="M0 0 H320 V12 H0 Z" fill="#4E2C16"/><path d="M232 14 h62 v46 h-62 Z" fill="#FFE3A3"/><path d="M263 14 v46 M232 37 h62" stroke="#4E2C16" stroke-width="3"/><circle cx="278" cy="28" r="7" fill="#FFB84D"/>
     <path d="M232 60 L170 170 H320 V60 Z" fill="#FFE3A3" opacity="0.16"/>
     <rect y="166" width="320" height="34" fill="#B98556"/><path d="M0 178 H320" stroke="#9C6C41" stroke-width="2"/>
     <path d="M34 34 H196 L186 170 H44 Z" fill="#A5672F"/>
     <path d="M42 46 H188 L181 160 H49 Z" fill="#F7E6C4"/>
     <path d="M42 46 H188 L187 62 H43 Z" fill="#FFFFFF"/><g fill="#D9E4EA"><circle cx="58" cy="54" r="2"/><circle cx="82" cy="57" r="2"/><circle cx="106" cy="52" r="2"/><circle cx="132" cy="57" r="2"/><circle cx="160" cy="53" r="2"/><circle cx="178" cy="57" r="2"/></g>
     <path d="M43 62 H187 L184 104 H46 Z" fill="#E9B872"/><path d="M46 104 H184 L181 160 H49 Z" fill="#B5541C"/><path d="M46 104 q17 -7 34 0 t34 0 t34 0 t36 0 V116 H46 Z" fill="#CF7430"/>
     <g fill="#A9BECB" stroke="#5E7888" stroke-width="1"><path d="M54 74 q14 -8 26 0 l7 -5 v10 l-7 -5 q-12 8 -26 0 Z"/><path d="M100 72 q14 -8 26 0 l7 -5 v10 l-7 -5 q-12 8 -26 0 Z"/><path d="M144 77 q14 -8 26 0 l7 -5 v10 l-7 -5 q-12 8 -26 0 Z"/><path d="M74 92 q14 -8 26 0 l7 -5 v10 l-7 -5 q-12 8 -26 0 Z"/><path d="M122 93 q14 -8 26 0 l7 -5 v10 l-7 -5 q-12 8 -26 0 Z"/></g>
     <g fill="#27323A"><circle cx="58" cy="73.500" r="1.300"/><circle cx="104" cy="71.500" r="1.300"/><circle cx="148" cy="76.500" r="1.300"/><circle cx="78" cy="91.500" r="1.300"/><circle cx="126" cy="92.500" r="1.300"/></g>
     <g fill="#FFD9A0"><circle cx="64" cy="122" r="3"/><circle cx="76" cy="138" r="2.200"/><circle cx="96" cy="126" r="2.600"/><circle cx="112" cy="146" r="3"/><circle cx="134" cy="128" r="2.200"/><circle cx="150" cy="142" r="2.800"/><circle cx="168" cy="124" r="2.200"/><circle cx="90" cy="150" r="2"/></g>
     <g fill="none" stroke="#5B3414" stroke-width="5"><path d="M36 42 H194 M45 164 H185"/><path d="M36 100 h10 M184 100 h7" /></g>
     <path d="M30 30 H200 V38 H30 Z" fill="#8A5325"/><g fill="#6B7A83"><path d="M66 20 q14 -7 28 0 v10 h-28 Z M128 20 q14 -7 28 0 v10 h-28 Z"/></g>
     <path d="M183 146 h22 v9 h-22 Z" fill="#5B3414"/><path d="M204 150 q14 1 14 18" fill="none" stroke="#C4581B" stroke-width="4" stroke-linecap="round"/>
     <path d="M204 164 h32 l-4 24 h-24 Z" fill="#E7EEF2"/><path d="M206 172 h28 l-3 15 h-22 Z" fill="#B5541C"/>
     <g><path d="M262 116 h12 v12 q10 6 10 18 v40 q0 4 -4 4 h-24 q-4 0 -4 -4 v-40 q0 -12 10 -18 Z" fill="#C4581B"/><rect x="260" y="108" width="16" height="9" rx="2" fill="#C1121F"/><rect x="252" y="148" width="32" height="24" fill="#FFF4DC"/><path d="M257 160 q9 -6 17 0 l5 -4 v8 l-5 -4 q-8 6 -17 0 Z" fill="#457B9D"/><path d="M257 134 q2 -4 5 -5" stroke="#FFD9A0" stroke-width="2.500" fill="none"/></g>`,
    "#7A4B2A",
  ),
  relatedSlugs: ["why-bread-rises", "pho-broth-chemistry", "how-you-taste-food"],
  vocabulary: [
    { id: "fermentation", term: { en: "fermentation", vi: "lên men" }, explanation: { en: "A slow change in food made by microbes and enzymes.", vi: "Sự biến đổi chậm của thức ăn nhờ vi sinh vật và enzyme." } },
    { id: "enzyme", term: { en: "enzyme", vi: "enzyme" }, explanation: { en: "A helper made by living things that speeds up one kind of chemical change.", vi: "Chất do cơ thể sống tạo ra, giúp một phản ứng hóa học diễn ra nhanh hơn." } },
    { id: "amino-acid", term: { en: "amino acid", vi: "amino acid" }, explanation: { en: "One of the small parts that proteins are built from.", vi: "Mảnh nhỏ ghép lại thành chất đạm (protein)." } },
    { id: "halophile", term: { en: "halophile", vi: "sinh vật ưa mặn" }, explanation: { en: "A living thing that grows best where it is very salty.", vi: "Sinh vật sống tốt nhất ở nơi rất mặn." } },
    { id: "umami", term: { en: "umami", vi: "vị umami (vị ngọt thịt)" }, explanation: { en: "The savory taste of broth, mushrooms and fish sauce.", vi: "Vị đậm đà của nước dùng, nấm và nước mắm." } },
  ],
  mythReality: {
    en: { myth: "Fish sauce is just rotten fish.", reality: "Rotting is spoiling by the wrong germs. So much salt goes into the barrel that those germs can't grow. Enzymes and salt-loving microbes change the fish instead." },
    vi: { myth: "Nước mắm chỉ là cá thối.", reality: "Cá thối là do vi khuẩn gây hỏng. Trong thùng chượp có nhiều muối đến mức chúng không phát triển nổi. Enzyme và vi khuẩn ưa mặn mới là thứ làm cá biến đổi." },
  },
  prediction: {
    en: { question: "Guess first: how long do anchovies rest in a Phú Quốc barrel?", choices: ["About a week", "About a month", "About a year"], correctIndex: 2, explanation: "It usually takes 12 months or more. Enzymes work slowly in so much salt." },
    vi: { question: "Đoán trước nhé: cá cơm nằm trong thùng ở Phú Quốc bao lâu?", choices: ["Khoảng một tuần", "Khoảng một tháng", "Khoảng một năm"], correctIndex: 2, explanation: "Thường là 12 tháng trở lên. Trong môi trường mặn như thế, enzyme làm việc rất chậm." },
  },
  coReadPrompts: {
    en: ["What food in our home would taste strange without fish sauce?", "Which other foods do we wait a long time for?", "Look at the label together. What is in our bottle besides fish and salt?"],
    vi: ["Món nào ở nhà mình mà thiếu nước mắm thì mất ngon?", "Còn món nào cũng phải chờ thật lâu mới ăn được?", "Cùng đọc nhãn chai nhé. Ngoài cá và muối, chai nước mắm nhà mình còn có gì?"],
  },
  content: {
    en: {
      kids: {
        title: "How do fish turn into fish sauce?",
        dek: "Little fish, lots of salt and a very long wait.",
        body: "Dip, dip! Fish sauce makes spring rolls yummy. But how does a fish become a sauce?\n\nFishers catch tiny anchovies. They mix them with salt right on the boat. It takes a lot of salt, about one basket for every three baskets of fish.\n\nThen the fish go into a giant wooden barrel. They stay there for about a year. Tiny helpers called enzymes slowly snip the fish into bits too small to see. At last, clear brown sauce runs out of the bottom.",
        keyTakeaways: ["Fish sauce is made from little fish and salt.", "Lots of salt keeps the fish from rotting.", "It takes about a year."],
        didYouKnow: "Some fish sauce barrels are almost 3 meters tall. That is higher than the ceiling in many homes!",
        quiz: { question: "Why do makers add so much salt?", choices: ["To keep the fish from rotting", "To make the fish swim", "To turn the barrel white"], correctIndex: 0, explanation: "Spoiling germs can't grow when it is that salty." },
        previewQuestion: "What makes the fish melt away in the barrel?",
        tryAtHome: { title: "Salt pulls out water", materials: ["Cucumber slices", "Salt", "Two plates"], steps: ["Put half of the slices on each plate.", "Sprinkle salt on one plate only.", "Wait 20 minutes. Which plate is wet?"] },
      },
      explorer: {
        title: "Inside the big barrel",
        dek: "Salt picks who may live there, and enzymes do the cutting.",
        body: "Leave a fish on a warm table and it soon starts to stink. Yet anchovies in a Phú Quốc barrel sit for a year in the tropical heat and become something delicious. The secret is salt.\n\nWorkers mix about three parts fish with one part salt, right on the boat. The salt draws water out of the fish and makes brine so strong that most spoiling germs can't grow. A few salt-loving microbes can.\n\nMeanwhile the fish begin to change from within. Enzymes in their own bodies cut protein into smaller pieces, down to amino acids. One of these, glutamic acid, gives fish sauce its savory taste, called umami.\n\nWhen the mix is ready, workers open a plug at the bottom. The first liquid is cloudy, so they pour it back on top. It trickles through the fish again and again until it runs clear.",
        keyTakeaways: ["Strong brine stops most spoiling germs.", "Enzymes cut fish protein into amino acids.", "The sauce is filtered through the fish until it is clear."],
        didYouKnow: "The Romans loved a fish sauce too. They called it garum and traded it in clay jars.",
        quiz: { question: "Why is the first cloudy liquid poured back into the barrel?", choices: ["To keep the fish nice and cool", "To make it even saltier", "So the fish can filter it"], correctIndex: 2, explanation: "The packed fish works like a filter, so the liquid comes out clearer each time." },
        previewQuestion: "How can food sit for a year in the heat and not go bad?",
        tryAtHome: { title: "Find the umami", materials: ["Warm water", "Two cups", "Fish sauce", "Salt"], steps: ["Stir a small pinch of salt into one cup of warm water.", "Stir a few drops of fish sauce into the other cup.", "Taste a spoonful of each. Both are salty. Which one also tastes like soup?", "Don't try to ferment fish yourself. That needs trained makers and the right amount of salt."] },
      },
      adult: {
        title: "Nước mắm: a year of slow chemistry",
        dek: "Fish, salt, warmth and time, and why each one matters.",
        body: "Traditional nước mắm has two ingredients. In Phú Quốc these are anchovies and sea salt, in a ratio of roughly 2.5 or 3 parts to 1. The fish are salted at sea, because quality begins to fall as soon as they are caught.\n\nOnshore the mixture, called chượp, goes into wooden vats up to about 3 meters tall, bound with rattan hoops. After a week or so the first brine is drained, the fish are pressed under wooden bars, and the brine goes back in. Then the vat rests for 12 months or more.\n\nWhat happens inside is mostly protein digestion. Proteases, which are enzymes from the fish's own body, cut proteins into peptides and amino acids. Microbes that tolerate salt add enzymes of their own and shape the aroma. Salt acts as the gatekeeper. It is too strong for most organisms that spoil food, but it also slows the enzymes, so there is no quick route.\n\nThe finished liquid leaves through a plug at the bottom and is poured back many times until it runs clear and amber to reddish brown. Later extractions with added brine give weaker sauce.\n\nThe degrees printed on many bottles, such as 30°N or 40°N, state grams of nitrogen per liter. They are a guide to how much protein has ended up in the sauce.",
        keyTakeaways: ["The traditional recipe is fish and salt at about 3 to 1.", "Fish enzymes do much of the work, with help from salt-tolerant microbes.", "°N on the label means grams of nitrogen per liter."],
        didYouKnow: "In a study published by the Institute of Food Technologists, cooks could cut the added salt in broth, tomato sauce and curry by 10 to 25 percent by using fish sauce, without losing flavor.",
        quiz: { question: "What does 40°N on a fish sauce label tell you?", choices: ["It was kept at 40 degrees Celsius", "It has 40 grams of nitrogen a liter", "It aged in the barrel for 40 months"], correctIndex: 1, explanation: "The degree is a measure of nitrogen, which comes mostly from fish protein." },
        previewQuestion: "What do the degrees on a fish sauce bottle measure?",
      },
      deep_dive: {
        title: "Proteolysis in saturated brine",
        dek: "Enzymes, microbial succession and safety in a high-salt fermentation.",
        body: "At a fish-to-salt ratio of 3:1 the liquid phase approaches saturation. Researchers working with Vietnamese producers report brines of about 27 to 30 percent sodium chloride by weight per volume. Few organisms grow there, so the process is better described as salt-controlled autolysis with microbial help than as fermentation in the yogurt sense.\n\nProteases from the fish's gut and muscle, together with microbial proteases, hydrolyse protein into peptides and free amino acids. Total and amino nitrogen therefore climb for months. In one 2-kilogram trial with Vietnamese anchovies, nitrogen rose from 15.2 grams per liter at the start to 26.3 after six months. Glutamic and aspartic acid, both linked to umami, rise too.\n\nThe microbial community changes as well. DNA sequencing of a traditional Chinese fish sauce found Shewanella dominant early, then Halanaerobium until about month 12, and Tetragenococcus in the late phase. That product is not nước mắm, and its salt level and climate differ, so the sequence should not be assumed to hold in Phú Quốc.\n\nSafety depends on salt and on fresh fish. Some bacteria turn the amino acid histidine into histamine, which can make people ill and which cooking does not remove. Salting at sea limits that. The six-month trial measured about 110 milligrams of histamine per liter, under the 200 milligram limit its authors cite. The European Union allows up to 400 milligrams per kilogram in fish sauce.\n\nMakers would like to shorten the wait. Starter cultures of salt-loving bacteria are being tested, and one Vietnamese study screened 344 isolates to find a strain that improved aroma. Whether a faster sauce can match the flavor of a slow one is a question for chemists and for tasters.\n\nThe lab in this app shows only the principle that salt selects the microbes. Its growth rates are invented.",
        keyTakeaways: ["Near-saturated brine makes this mostly enzyme-driven protein breakdown.", "The dominant bacteria change over the months.", "Fresh fish and prompt salting help to keep histamine low."],
        didYouKnow: "The bacterium that won the Vietnamese aroma screening came from a crystal of salt, not from a fish.",
        quiz: { question: "Why is histamine a concern in fish sauce?", choices: ["Some bacteria make it, and it survives cooking", "It makes the sauce far too salty to eat", "It stops the enzymes from doing their work"], correctIndex: 0, explanation: "The bacteria make histamine from histidine in the fish. Good raw fish and quick salting are the main defenses." },
        previewQuestion: "Is fish sauce really fermented, or does the fish digest itself?",
        openQuestions: ["How much of the aroma comes from microbes and how much from chemistry alone?", "Can starter cultures shorten the wait without changing the taste?", "How do the wood and the climate of each region shape its sauce?"],
      },
    },
    vi: {
      kids: {
        title: "Cá biến thành nước mắm như thế nào?",
        dek: "Cá nhỏ, thật nhiều muối và chờ thật lâu.",
        body: "Chấm, chấm! Có nước mắm, nem rán (chả giò) ngon hẳn lên. Nhưng con cá biến thành nước mắm bằng cách nào nhỉ?\n\nCác chú ngư dân bắt được những con cá cơm bé xíu. Họ trộn cá với muối ngay trên tàu. Phải thật nhiều muối: cứ ba rổ cá thì khoảng một rổ muối.\n\nRồi cá được cho vào chiếc thùng gỗ khổng lồ. Cá nằm trong đó khoảng một năm. Những trợ thủ tí hon tên là enzyme cắt cá thành các mẩu nhỏ đến mức mắt không nhìn thấy. Cuối cùng, dòng nước mắm màu nâu trong veo chảy ra từ đáy thùng.",
        keyTakeaways: ["Nước mắm làm từ cá nhỏ và muối.", "Thật nhiều muối thì cá không bị thối.", "Phải chờ khoảng một năm."],
        didYouKnow: "Có những thùng ủ nước mắm cao gần 3 mét, cao hơn cả trần nhà của nhiều gia đình!",
        quiz: { question: "Vì sao người ta cho nhiều muối đến thế?", choices: ["Để cá không bị thối", "Để cá bơi được", "Để thùng có màu trắng"], correctIndex: 0, explanation: "Mặn như thế thì vi khuẩn gây thối không lớn lên được." },
        previewQuestion: "Trong thùng, cái gì làm con cá tan dần ra?",
        tryAtHome: { title: "Muối hút nước", materials: ["Dưa chuột (dưa leo) thái lát", "Muối", "Hai cái đĩa"], steps: ["Xếp một nửa số dưa vào mỗi đĩa.", "Chỉ rắc muối lên một đĩa.", "Chờ 20 phút. Đĩa nào ướt hơn?"] },
      },
      explorer: {
        title: "Bên trong chiếc thùng khổng lồ",
        dek: "Muối quyết định ai được sống ở đó, còn enzyme lo việc cắt nhỏ.",
        body: "Để con cá trên bàn giữa trời nóng, chẳng mấy chốc là bốc mùi. Vậy mà cá cơm trong thùng ở Phú Quốc nằm cả năm giữa khí hậu nhiệt đới lại thành món ngon. Bí mật nằm ở muối.\n\nNgười ta trộn khoảng ba phần cá với một phần muối, ngay khi còn trên tàu. Muối rút nước trong thân cá ra, tạo thành thứ nước mặn đến nỗi hầu hết vi khuẩn gây thối không phát triển được. Chỉ vài loại vi khuẩn ưa mặn là sống khỏe.\n\nTrong lúc ấy, con cá bắt đầu biến đổi từ bên trong. Enzyme có sẵn trong thân cá cắt chất đạm thành những mảnh nhỏ dần, nhỏ nhất là amino acid. Một loại amino acid tên là glutamic acid tạo nên vị đậm đà của nước mắm, gọi là vị umami.\n\nKhi chượp đã chín, người thợ mở nút lù ở đáy thùng. Nước chảy ra lúc đầu còn đục nên họ đổ ngược lên trên. Nước thấm qua lớp cá hết lần này đến lần khác cho đến khi trong vắt.",
        keyTakeaways: ["Nước thật mặn chặn hầu hết vi khuẩn gây thối.", "Enzyme cắt chất đạm của cá thành amino acid.", "Nước mắm được lọc qua lớp cá nhiều lần cho trong."],
        didYouKnow: "Người La Mã xưa cũng mê một loại nước mắm. Họ gọi nó là garum và chở đi bán trong những chiếc vò đất nung.",
        quiz: { question: "Vì sao nước đục chảy ra lúc đầu được đổ lại vào thùng?", choices: ["Để làm mát cá", "Để nước mặn hơn", "Để lọc qua lớp cá"], correctIndex: 2, explanation: "Lớp cá nén chặt giống như cái phễu lọc, nên mỗi lần chảy qua nước lại trong hơn." },
        previewQuestion: "Làm sao thức ăn để cả năm giữa trời nóng mà không hỏng?",
        tryAtHome: { title: "Đi tìm vị umami", materials: ["Nước ấm", "Hai cái cốc", "Nước mắm", "Muối"], steps: ["Khuấy một nhúm muối nhỏ vào cốc nước ấm thứ nhất.", "Khuấy vài giọt nước mắm vào cốc thứ hai.", "Nếm mỗi cốc một thìa. Cả hai đều mặn. Cốc nào còn có vị như nước canh?", "Đừng tự ủ cá ở nhà nhé. Việc này cần người thợ có nghề và lượng muối thật chuẩn."] },
      },
      adult: {
        title: "Nước mắm: một năm hóa học chậm rãi",
        dek: "Cá, muối, hơi ấm và thời gian, và vì sao thiếu thứ nào cũng không được.",
        body: "Nước mắm truyền thống chỉ có hai nguyên liệu. Ở Phú Quốc, đó là cá cơm và muối biển, theo tỉ lệ khoảng 2,5 đến 3 phần cá với 1 phần muối. Cá được ướp muối ngay ngoài khơi, bởi chất lượng bắt đầu giảm từ lúc cá rời khỏi nước.\n\nVề đến bờ, hỗn hợp gọi là chượp được đưa vào những thùng gỗ cao tới gần 3 mét, siết bằng đai mây. Sau khoảng một tuần, người ta rút nước bổi ra, gài nén mặt cá bằng thanh gỗ rồi đổ nước bổi trở lại. Từ đó thùng nằm yên 12 tháng hoặc lâu hơn.\n\nChuyện diễn ra bên trong chủ yếu là phân giải chất đạm. Protease, tức các enzyme có sẵn trong thân cá, cắt protein thành peptide và amino acid. Những vi sinh vật chịu được mặn góp thêm enzyme của chúng và tạo nên hương thơm. Muối đóng vai người gác cổng. Nó quá mặn với hầu hết vi sinh vật gây hỏng, nhưng cũng làm enzyme chậm lại, nên chẳng có đường tắt nào.\n\nNước mắm chín được tháo qua nút lù dưới đáy rồi đổ ngược lên nhiều lần, đến khi trong và có màu từ hổ phách đến nâu đỏ. Những lần rút sau có thêm nước muối thì cho nước mắm nhạt đạm hơn.\n\nSố độ đạm in trên nhiều chai, chẳng hạn 30°N hay 40°N, cho biết số gam nitrogen trong một lít. Nhờ đó ta biết được đại khái bao nhiêu chất đạm của cá đã đi vào nước mắm.",
        keyTakeaways: ["Công thức truyền thống là cá và muối, tỉ lệ khoảng 3 với 1.", "Enzyme của cá làm phần lớn công việc, vi sinh vật chịu mặn góp thêm sức.", "°N trên nhãn là số gam nitrogen trong mỗi lít."],
        didYouKnow: "Trong một nghiên cứu do Viện Công nghệ Thực phẩm Mỹ công bố, dùng nước mắm giúp bớt được 10 đến 25 phần trăm muối nêm vào nước dùng, xốt cà chua và cà ri mà món ăn vẫn đậm đà.",
        quiz: { question: "Con số 40°N trên nhãn nước mắm cho biết điều gì?", choices: ["Nước mắm được giữ ở 40 độ C", "Mỗi lít có 40 gam nitrogen", "Nước mắm ủ 40 tháng"], correctIndex: 1, explanation: "Độ đạm đo lượng nitrogen, phần lớn đến từ chất đạm của cá." },
        previewQuestion: "Độ đạm trên chai nước mắm đo cái gì?",
      },
      deep_dive: {
        title: "Phân giải protein trong nước muối gần bão hòa",
        dek: "Enzyme, sự thay phiên của vi khuẩn và chuyện an toàn trong môi trường cực mặn.",
        body: "Với tỉ lệ cá và muối là 3:1, phần nước trong thùng gần như bão hòa muối. Các nhà nghiên cứu làm việc với những cơ sở ở Việt Nam ghi nhận nồng độ sodium chloride khoảng 27 đến 30 phần trăm (khối lượng trên thể tích). Rất ít sinh vật phát triển được ở đó. Vì vậy, gọi đây là quá trình tự phân dưới sự kiểm soát của muối, có vi sinh vật hỗ trợ, thì đúng hơn là lên men theo kiểu sữa chua.\n\nProtease từ ruột và thịt cá, cùng protease của vi sinh vật, thủy phân protein thành peptide và amino acid tự do. Nhờ vậy lượng nitrogen tổng số và nitrogen amin tăng dần suốt nhiều tháng. Trong một thử nghiệm với 2 kg cá cơm Việt Nam, lượng nitrogen tăng từ 15,2 gam mỗi lít lúc đầu lên 26,3 gam sau sáu tháng. Glutamic acid và aspartic acid, hai chất gắn với vị umami, cũng tăng theo.\n\nQuần thể vi khuẩn cũng đổi thay. Giải trình tự DNA một loại nước mắm truyền thống của Trung Quốc cho thấy lúc đầu Shewanella chiếm ưu thế, sau đó là Halanaerobium đến khoảng tháng thứ 12, rồi Tetragenococcus ở giai đoạn cuối. Sản phẩm đó không phải nước mắm Việt Nam, độ mặn và khí hậu cũng khác, nên chưa thể cho rằng ở Phú Quốc mọi thứ diễn ra y như vậy.\n\nAn toàn phụ thuộc vào muối và độ tươi của cá. Một số vi khuẩn biến amino acid histidine thành histamine, chất có thể gây ngộ độc và không mất đi khi nấu. Ướp muối ngay trên tàu giúp hạn chế điều này. Thử nghiệm sáu tháng nói trên đo được khoảng 110 miligam histamine mỗi lít, thấp hơn mức giới hạn 200 miligam mà nhóm tác giả dẫn ra. Liên minh châu Âu cho phép tối đa 400 miligam mỗi kilôgam nước mắm.\n\nNhà sản xuất nào cũng muốn rút ngắn thời gian chờ. Người ta đang thử bổ sung những chủng vi khuẩn ưa mặn, và một nghiên cứu ở Việt Nam đã sàng lọc 344 chủng để tìm ra chủng giúp nước mắm thơm hơn. Nước mắm làm nhanh có ngon bằng nước mắm ủ chậm hay không là câu hỏi cho cả nhà hóa học lẫn người nếm.\n\nTrò chơi trong ứng dụng chỉ minh họa nguyên tắc muối chọn lọc vi sinh vật. Các tốc độ phát triển trong đó là tự đặt ra.",
        keyTakeaways: ["Nước muối gần bão hòa khiến quá trình này chủ yếu do enzyme phân giải protein.", "Nhóm vi khuẩn chiếm ưu thế thay đổi theo từng tháng.", "Cá tươi và ướp muối sớm giúp giữ histamine ở mức thấp."],
        didYouKnow: "Chủng vi khuẩn được chọn vì tạo mùi thơm nhất trong nghiên cứu ở Việt Nam được phân lập từ một hạt muối, không phải từ cá.",
        quiz: { question: "Vì sao histamine là điều đáng lo trong nước mắm?", choices: ["Vi khuẩn tạo ra nó, và nấu chín vẫn còn", "Nó làm nước mắm mặn đến mức không ăn nổi", "Nó khiến enzyme trong thùng ngừng làm việc"], correctIndex: 0, explanation: "Vi khuẩn tạo ra histamine từ histidine trong cá. Cá thật tươi và ướp muối nhanh là hai cách phòng ngừa chính." },
        previewQuestion: "Nước mắm thật sự lên men, hay con cá tự tiêu hóa chính nó?",
        openQuestions: ["Bao nhiêu phần hương thơm là do vi sinh vật, bao nhiêu phần chỉ do phản ứng hóa học?", "Bổ sung vi khuẩn có rút ngắn được thời gian ủ mà vẫn giữ nguyên hương vị không?", "Loại gỗ và khí hậu mỗi vùng ảnh hưởng đến nước mắm ra sao?"],
      },
    },
  },
});
