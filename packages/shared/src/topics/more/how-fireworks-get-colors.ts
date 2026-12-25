import { defineTopic, svg } from "../../define.ts";

// One burst: rays and glowing tips around a centre.
function burst(x: number, y: number, radius: number, rays: number, color: string, tip: string): string {
  let lines = "";
  let tips = "";
  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * 2 * Math.PI;
    const at = (r: number, drop: number) => `${(x + Math.cos(angle) * r).toFixed(1)} ${(y + Math.sin(angle) * r + drop).toFixed(1)}`;
    const reach = radius * (i % 2 ? 0.72 : 1);
    lines += `M${at(radius * 0.18, 0)} Q${at(reach * 0.65, 0)} ${at(reach, radius * 0.1)}`;
    const [cx, cy] = at(reach, radius * 0.1).split(" ");
    tips += `<circle cx="${cx}" cy="${cy}" r="2.3"/>`;
  }
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" opacity="0.14"/><path d="${lines}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/><g fill="${tip}">${tips}</g><circle cx="${x}" cy="${y}" r="3.5" fill="#FFF"/>`;
}

export const howFireworksGetColors = defineTopic({
  slug: "how-fireworks-get-colors",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<g fill="#FFF" opacity="0.7"><circle cx="18" cy="16" r="1.2"/><circle cx="108" cy="12" r="1"/><circle cx="196" cy="100" r="1.1"/><circle cx="306" cy="92" r="1.2"/><circle cx="12" cy="98" r="1"/><circle cx="136" cy="112" r="1"/></g>
     ${burst(62, 58, 42, 16, "#FF4D5E", "#FFC2C7")}
     ${burst(162, 46, 36, 14, "#4C8DFF", "#C7DCFF")}
     ${burst(256, 58, 44, 16, "#3DDC84", "#CFFFE2")}
     ${burst(112, 104, 20, 12, "#FFD23F", "#FFF3BF")}
     ${burst(210, 108, 18, 12, "#B07CFF", "#E6D6FF")}
     <path d="M62 102 Q60 128 66 154 M162 84 Q164 122 158 154 M256 104 Q260 130 252 154" fill="none" stroke="#F2C879" stroke-width="1.6" stroke-dasharray="2 5" opacity="0.7"/>
     <path d="M0 150 h22 v-12 h16 v12 h14 v-22 h20 v22 h22 v-8 h26 v8 h20 v-16 h14 v-8 h6 v8 h14 v16 h26 v-10 h22 v10 h18 v-20 h18 v20 h24 v-10 h18 v10 h20 v20 H0 Z" fill="#111633"/>
     <g fill="#FFD98A"><rect x="26" y="143" width="3" height="4"/><rect x="58" y="134" width="3" height="4"/><rect x="64" y="142" width="3" height="4"/><rect x="104" y="146" width="3" height="4"/><rect x="150" y="140" width="3" height="4"/><rect x="198" y="145" width="3" height="4"/><rect x="246" y="136" width="3" height="4"/><rect x="288" y="145" width="3" height="4"/></g>
     <rect y="164" width="320" height="36" fill="#1C2A5E"/>
     <g stroke-width="2.4" stroke-linecap="round" opacity="0.75"><path d="M44 171 h36 M52 179 h22" stroke="#FF4D5E"/><path d="M146 171 h32 M152 179 h20" stroke="#4C8DFF"/><path d="M238 171 h38 M246 179 h22" stroke="#3DDC84"/><path d="M104 173 h16" stroke="#FFD23F"/><path d="M202 173 h16" stroke="#B07CFF"/></g>
     <path d="M0 200 V190 Q160 182 320 190 V200 Z" fill="#0A0D22"/>
     <g fill="#0A0D22"><circle cx="126" cy="177" r="5.5"/><path d="M118 194 q0 -12 8 -12 q8 0 8 12 Z"/><circle cx="145" cy="182" r="4.2"/><path d="M139 196 q0 -10 6 -10 q6 0 6 10 Z"/><circle cx="164" cy="176" r="5.5"/><path d="M156 194 q0 -13 8 -13 q8 0 8 13 Z"/><path d="M170 184 l9 -9" stroke="#0A0D22" stroke-width="3.4" stroke-linecap="round"/></g>`,
    "#0B1030",
  ),
  relatedSlugs: ["aurora-lights", "why-fireflies-glow", "how-rainbows-form"],
  vocabulary: [
    {
      id: "metal-salt",
      term: { en: "metal salt", vi: "muối kim loại" },
      explanation: { en: "A compound of a metal with something else. Table salt, with sodium in it, is one example.", vi: "Hợp chất của kim loại với chất khác. Muối ăn, có chứa sodium, là một ví dụ." },
    },
    {
      id: "electron",
      term: { en: "electron", vi: "electron" },
      explanation: { en: "A tiny particle in every atom. When it drops to a lower energy level, it can give off light.", vi: "Hạt tí hon trong mỗi nguyên tử. Khi rơi xuống mức năng lượng thấp hơn, nó có thể phát ra ánh sáng." },
    },
    {
      id: "wavelength",
      term: { en: "wavelength", vi: "bước sóng" },
      explanation: { en: "The distance from one wave crest to the next. For light, it decides the color.", vi: "Khoảng cách giữa hai đỉnh sóng liền nhau. Với ánh sáng, bước sóng quyết định màu sắc." },
    },
    {
      id: "firework-star",
      term: { en: "firework star", vi: "viên sao pháo hoa" },
      explanation: { en: "A small pellet inside a firework. Each one burns as a single dot of color in the sky.", vi: "Viên nhỏ bên trong quả pháo hoa. Mỗi viên cháy thành một chấm màu trên trời." },
    },
    {
      id: "incandescence",
      term: { en: "incandescence", vi: "sự nóng sáng" },
      explanation: { en: "Light that something gives off just because it is very hot, like glowing coals.", vi: "Ánh sáng do vật phát ra chỉ vì nó rất nóng, như than hồng." },
    },
  ],
  mythReality: {
    en: {
      myth: "Firework colors come from paint or dye.",
      reality: "Dye would simply burn. The colors are light given off by hot metal compounds: strontium for red, barium for green, sodium for yellow and copper for blue.",
    },
    vi: {
      myth: "Màu pháo hoa là do sơn hoặc phẩm màu.",
      reality: "Phẩm màu sẽ cháy mất. Màu pháo hoa là ánh sáng do hợp chất kim loại nóng phát ra: strontium cho màu đỏ, barium cho xanh lục, sodium cho vàng, đồng cho xanh lam.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which firework color is the hardest to make well?",
      choices: ["Yellow", "Red", "Blue"],
      correctIndex: 2,
      explanation: "The copper compound that shines blue breaks apart if the flame gets too hot.",
    },
    vi: {
      question: "Đoán trước nhé: màu pháo hoa nào khó làm đẹp nhất?",
      choices: ["Vàng", "Đỏ", "Xanh lam"],
      correctIndex: 2,
      explanation: "Hợp chất của đồng phát ánh xanh lam sẽ bị phá vỡ nếu ngọn lửa quá nóng.",
    },
  },
  coReadPrompts: {
    en: [
      "Which firework color do you like best? Which metal makes it?",
      "Why do we see the flash first and hear the bang later?",
      "Why should fireworks be left to trained people?",
    ],
    vi: [
      "Con thích màu pháo hoa nào nhất? Kim loại nào tạo ra màu đó?",
      "Vì sao mình nhìn thấy ánh sáng trước rồi mới nghe tiếng nổ?",
      "Vì sao nên để những người được huấn luyện bắn pháo hoa?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How do fireworks get their colors?",
        dek: "Hot metals glow, and each one has its own color.",
        body: "Whoosh! Red, green and gold fill the sky. Is it paint? No. It's metal!\n\nInside a firework are little pellets called stars. They have different metals in them. When they get super hot, each metal glows in its own color. Strontium glows red. Barium glows green. Sodium glows yellow. Copper glows blue.\n\nWant purple? Mix the metals for red and blue.\n\nFireworks are very hot and can hurt people. So trained teams set them off, and we watch from far away.",
        keyTakeaways: [
          "Hot metals make firework colors.",
          "Each metal has its own color.",
          "Fireworks are for trained people. We watch from far away.",
        ],
        didYouKnow: "Table salt has sodium in it, the same metal that makes fireworks yellow.",
        quiz: {
          question: "What makes a firework green?",
          choices: ["A metal called barium", "Green paint on the rocket", "Leaves packed inside it"],
          correctIndex: 0,
          explanation: "Barium glows green when it gets very hot.",
        },
        previewQuestion: "What's hiding inside a firework to make it red?",
        tryAtHome: {
          title: "Fireworks in a glass",
          materials: ["A tall glass of water", "Two spoons of cooking oil", "Food coloring", "A small bowl", "A fork"],
          steps: [
            "Put the oil in the bowl. Add a few drops of two or three colors.",
            "Stir gently with the fork to break the drops into tiny beads.",
            "Pour the oil slowly onto the water. Wait and watch.",
            "The color beads sink out of the oil and burst into streamers in the water. No fire needed!",
          ],
        },
      },
      explorer: {
        title: "Every metal signs its name in light",
        dek: "Electrons jump up, fall back, and leave a color behind.",
        body: "A firework shell carries dozens of small pellets called stars. Each star holds fuel, something that supplies oxygen, and a metal compound that makes the color. When the shell bursts, the stars light and fly outwards. Every dot you see is one burning star.\n\nWhere does the color come from? Heat gives extra energy to electrons in the metal, and they jump to a higher level. They can't stay there. As they drop back, they let the energy go as light. The size of the drop sets the color, and each metal has its own set of drops. So strontium gives red, barium green, sodium yellow and copper blue.\n\nGold sparks are different. They are bits of iron or charcoal that shine simply because they are hot, like glowing coals.\n\nBlue is the hardest. The copper compound that makes it falls apart in a flame that is too hot, so the makers have to get the heat just right.",
        keyTakeaways: [
          "Each dot in a firework is one burning star.",
          "Electrons that fall back to a lower level give off light.",
          "Blue is hard because its copper compound breaks up when too hot.",
        ],
        didYouKnow: "Early fireworks came from China more than a thousand years ago. They had no reds, greens or blues. Bright colors arrived in the 1830s, when Italian makers changed the recipe.",
        quiz: {
          question: "Why does strontium always glow red and barium green?",
          choices: ["Strontium always burns much hotter", "Their electrons drop differently", "They are painted that way before the show"],
          correctIndex: 1,
          explanation: "The size of the energy drop sets the color of the light, and it differs from metal to metal.",
        },
        previewQuestion: "How can light tell you which metal is burning?",
        tryAtHome: {
          title: "Split light with a disc",
          materials: ["An old CD or DVD", "A dark room", "Different lamps and a phone screen"],
          steps: [
            "Never use the Sun for this. Turn on one lamp in the dark room.",
            "Tilt the shiny side of the disc until you see bands of color from the lamp.",
            "Try another kind of lamp, then the white screen of a phone. Are any colors missing or brighter?",
            "Draw what you see. Scientists split light in a similar way to find out which elements made it.",
          ],
        },
      },
      adult: {
        title: "The chemistry of a colored sky",
        dek: "Firework colors are atoms and molecules giving energy back as light, and the best of them depend on careful control of heat.",
        body: "An aerial shell is lifted by black powder, a mixture whose basic ingredients go back to Chinese alchemists more than a thousand years ago. A timed fuse then sets off the burst, which lights the stars and throws them outwards. How the stars are packed shapes the pattern you see.\n\nColour comes in two ways. The first is incandescence: solid particles glow because they are hot. That gives golds from iron and charcoal, and bright whites from metals such as magnesium. The second is luminescence. Heat lifts electrons in atoms or molecules to higher energy levels, and they return by giving off light of particular wavelengths. Strontium compounds shine red, barium green, sodium yellow and copper blue. Strontium and copper together give purple.\n\nHeat has to be controlled. The copper compound that glows blue is unstable at high temperatures. Too hot and the blue is lost, too cool and it is dim. That is why people in the trade judge a display by its blues.\n\nThe beauty has costs. Smoke from displays can contain harmful metal compounds, and chemists are working on cleaner recipes. The danger of burns and blasts is real too. In Vietnam, exploding fireworks are banned for private use. Adults may use only approved fireworks that make no bang, on certain occasions, and must buy them from licensed sellers. Leave the big ones to the professionals and enjoy the view.",
        keyTakeaways: [
          "Gold and white sparks glow from heat, while other colors come from electrons changing level.",
          "A good blue needs a flame that is neither too hot nor too cool.",
          "In Vietnam, exploding fireworks are banned for private use.",
        ],
        didYouKnow: "The same idea works far beyond fireworks. The colors of a flame can tell a chemist which metals are in a sample.",
        quiz: {
          question: "Which effect gives gold sparks from iron?",
          choices: ["A yellow dye mixed into the iron", "Light bouncing off the smoke", "The glow of very hot iron"],
          correctIndex: 2,
          explanation: "This is incandescence. Hot solid particles shine across many wavelengths and look golden at the right temperature.",
        },
        previewQuestion: "Why do experts judge a fireworks show by its blues?",
      },
      deep_dive: {
        title: "Flame spectra under time pressure: the physics of pyrotechnic color",
        dek: "Molecular emitters, chlorine donors and a narrow temperature window decide whether a star looks red, green, blue or washed-out white.",
        body: "A pyrotechnic star has to be a fuel, an oxygen supply and a lamp all at once. Its oxidizer, usually a nitrate, chlorate or perchlorate, feeds the combustion of a fuel. The heat evaporates a small amount of a metal compound into the flame, and that vapor emits the color. Around the 1830s, Italian makers began to use potassium chlorate. It burned hotter than nitrate, at about 2,000 °C against 1,700 °C, and it opened the way to bright metal colors.\n\nThe emitters are often molecules, not bare atoms. Sodium is the simple case: its atoms give an intense yellow line at 589 nanometers. It is so strong that slight sodium contamination can spoil other colors. Green comes mainly from barium monochloride, BaCl, in a range of about 511 to 533 nanometers. That species isn't stable enough to pack into a star, so it has to form in the flame from a barium salt and a source of chlorine. Red comes from strontium compounds at about 600 to 646 nanometers. Blue comes from copper with chlorine, in a broad region of about 460 to 530 nanometers.\n\nTemperature creates a dilemma. Brightness rises steeply with heat, but copper chloride breaks up at high temperatures and its blue disappears. Hot solid particles add another problem: they radiate over a wide range and wash the color out towards white. A good blue therefore needs a fairly cool flame that is still bright enough to stand out against a dark sky.\n\nMixed colors rely on the eye. Purple has no single emitter here. It combines red light from strontium and blue from copper, and the balance is easy to upset.\n\nCleaner chemistry is now a goal. Chlorine-rich mixtures can leave harmful products, and barium compounds are toxic. Researchers have reported chlorine-free red flames and have used boron carbide in place of barium for green. Deep forest green and ocean colors remain hard to reach.",
        keyTakeaways: [
          "Many firework colors come from short-lived molecules such as BaCl that form in the flame.",
          "Brightness wants heat, but copper's blue emitter breaks up when it is hot.",
          "Cleaner recipes aim to avoid chlorine and barium.",
        ],
        didYouKnow: "Boron carbide was long dismissed as inert. In 2011, a US Army team found that it could help to replace barium in green flames.",
        quiz: {
          question: "Why does a trace of sodium trouble makers of other colors?",
          choices: ["Its yellow light drowns them out", "It cools the flame down to ice", "It turns the copper into iron"],
          correctIndex: 0,
          explanation: "Sodium's yellow line is very intense, so even small amounts can shift the color we see.",
        },
        previewQuestion: "How can a molecule that doesn't survive on a shelf light up the sky?",
        openQuestions: [
          "Can a deep blue be made without chlorine and still be bright?",
          "How do metal particles from big displays spread, and how much do they affect health?",
          "Could light shows by drones replace fireworks, or do people want the heat and the bang?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Pháo hoa lấy màu từ đâu?",
        dek: "Kim loại nóng thì phát sáng, và mỗi loại có một màu riêng.",
        body: "Vút! Đỏ, xanh, vàng tỏa sáng khắp bầu trời. Có phải là sơn không nhỉ? Không đâu, là kim loại đấy!\n\nBên trong quả pháo hoa có những viên nhỏ gọi là viên sao. Mỗi viên chứa một thứ kim loại. Khi nóng lên thật nóng, mỗi kim loại phát sáng một màu riêng. Strontium (stronti) sáng màu đỏ. Barium (bari) sáng xanh lục. Sodium (natri) sáng màu vàng. Đồng thì sáng xanh lam.\n\nMuốn có màu tím? Trộn kim loại cho màu đỏ với kim loại cho màu xanh lam.\n\nPháo hoa rất nóng, có thể làm người ta bị thương. Vì vậy chỉ đội chuyên nghiệp mới bắn, còn mình đứng xa để ngắm.",
        keyTakeaways: [
          "Kim loại rất nóng tạo ra màu pháo hoa.",
          "Mỗi kim loại có một màu riêng.",
          "Bắn pháo hoa là việc của đội chuyên nghiệp. Mình đứng xa ngắm thôi.",
        ],
        didYouKnow: "Muối ăn có chứa sodium (natri), đúng thứ kim loại làm pháo hoa có màu vàng.",
        quiz: {
          question: "Thứ gì làm pháo hoa có màu xanh lục?",
          choices: ["Kim loại tên là barium", "Sơn xanh quét ngoài vỏ", "Lá cây nhồi bên trong"],
          correctIndex: 0,
          explanation: "Barium phát sáng xanh lục khi rất nóng.",
        },
        previewQuestion: "Trong quả pháo hoa có gì mà nó sáng màu đỏ?",
        tryAtHome: {
          title: "Pháo hoa trong cốc nước",
          materials: ["Một cốc nước cao", "Hai thìa dầu ăn", "Màu thực phẩm", "Một bát nhỏ", "Một chiếc dĩa"],
          steps: [
            "Cho dầu vào bát. Nhỏ thêm vài giọt màu, hai hoặc ba màu khác nhau.",
            "Dùng dĩa khuấy nhẹ cho giọt màu vỡ thành hạt li ti.",
            "Đổ từ từ dầu lên mặt nước. Chờ và quan sát.",
            "Hạt màu chìm ra khỏi lớp dầu rồi bung thành những dải màu trong nước. Chẳng cần lửa!",
          ],
        },
      },
      explorer: {
        title: "Mỗi kim loại ký tên bằng ánh sáng",
        dek: "Electron nhảy lên, rơi xuống và để lại một màu sắc.",
        body: "Một quả pháo hoa chứa hàng chục viên nhỏ gọi là viên sao. Mỗi viên có chất cháy, chất cung cấp oxygen và một hợp chất kim loại để tạo màu. Khi quả pháo bung ra, các viên sao bắt lửa và bay tỏa ra bốn phía. Mỗi chấm sáng bạn thấy là một viên sao đang cháy.\n\nMàu sắc từ đâu ra? Nhiệt tiếp thêm năng lượng cho electron trong kim loại, và chúng nhảy lên mức cao hơn. Chúng không ở đó lâu được. Khi rơi về chỗ cũ, chúng nhả năng lượng ra thành ánh sáng. Bước rơi dài hay ngắn quyết định màu, mà mỗi kim loại có những bước rơi riêng. Vì thế strontium cho màu đỏ, barium cho xanh lục, sodium cho vàng, còn đồng cho xanh lam.\n\nTia vàng óng thì khác. Đó là những mẩu sắt hoặc than sáng lên chỉ vì chúng nóng, giống như than hồng.\n\nXanh lam là màu khó nhất. Hợp chất của đồng tạo ra màu này bị phá vỡ khi lửa quá nóng, nên người làm pháo hoa phải giữ nhiệt độ thật vừa.",
        keyTakeaways: [
          "Mỗi chấm sáng của pháo hoa là một viên sao đang cháy.",
          "Electron rơi về mức thấp hơn thì phát ra ánh sáng.",
          "Màu xanh lam khó làm vì hợp chất của đồng bị phá vỡ khi quá nóng.",
        ],
        didYouKnow: "Pháo hoa ra đời ở Trung Quốc hơn một nghìn năm trước, khi ấy chưa có màu đỏ, xanh lục hay xanh lam. Màu rực rỡ chỉ xuất hiện vào những năm 1830, khi người thợ Ý đổi công thức.",
        quiz: {
          question: "Vì sao strontium luôn sáng đỏ còn barium luôn sáng xanh lục?",
          choices: ["Vì strontium lúc nào cũng nóng hơn", "Vì electron của chúng rơi khác nhau", "Vì chúng được sơn như thế từ trước"],
          correctIndex: 1,
          explanation: "Bước rơi năng lượng quyết định màu ánh sáng, và mỗi kim loại một khác.",
        },
        previewQuestion: "Nhìn ánh sáng, làm sao biết kim loại nào đang cháy?",
        tryAtHome: {
          title: "Tách ánh sáng bằng đĩa CD",
          materials: ["Một đĩa CD hoặc DVD cũ", "Một căn phòng tối", "Vài loại đèn khác nhau và màn hình điện thoại"],
          steps: [
            "Không bao giờ dùng Mặt Trời để thử. Bật một ngọn đèn trong phòng tối.",
            "Nghiêng mặt bóng của đĩa đến khi thấy các dải màu từ ngọn đèn.",
            "Thử loại đèn khác, rồi thử màn hình trắng của điện thoại. Có màu nào bị thiếu hoặc sáng hơn không?",
            "Vẽ lại những gì bạn thấy. Các nhà khoa học cũng tách ánh sáng gần giống như vậy để biết nguyên tố nào đã phát ra nó.",
          ],
        },
      },
      adult: {
        title: "Hóa học của bầu trời rực rỡ",
        dek: "Màu pháo hoa là ánh sáng do nguyên tử và phân tử nhả năng lượng, và màu đẹp nhất đòi hỏi kiểm soát nhiệt thật khéo.",
        body: "Quả pháo hoa bắn lên trời nhờ thuốc nổ đen, hỗn hợp có thành phần cơ bản được các nhà giả kim Trung Hoa tìm ra hơn một nghìn năm trước. Ngòi hẹn giờ sau đó kích hoạt vụ bung, đốt cháy các viên sao và ném chúng ra xung quanh. Cách xếp viên sao quyết định hình bông hoa bạn nhìn thấy.\n\nMàu sắc sinh ra theo hai cách. Cách thứ nhất là nóng sáng: các hạt rắn phát sáng vì chúng rất nóng. Nhờ đó có tia vàng óng từ sắt và than, có ánh trắng chói từ những kim loại như magnesium. Cách thứ hai là phát quang. Nhiệt đưa electron trong nguyên tử hay phân tử lên mức năng lượng cao, rồi chúng trở về và phát ra ánh sáng có bước sóng nhất định. Hợp chất strontium sáng đỏ, barium xanh lục, sodium vàng, đồng xanh lam. Strontium kết hợp với đồng cho màu tím.\n\nNhiệt độ phải được giữ vừa phải. Hợp chất của đồng phát ánh xanh lam không bền khi quá nóng. Nóng quá thì mất màu xanh, nguội quá thì ánh sáng mờ. Vì thế người trong nghề hay nhìn màu xanh lam để chấm điểm một màn pháo hoa.\n\nVẻ đẹp ấy có cái giá của nó. Khói pháo hoa có thể chứa những hợp chất kim loại có hại, và các nhà hóa học đang tìm công thức sạch hơn. Nguy cơ bỏng và nổ cũng rất thật. Ở Việt Nam, người dân bị cấm sử dụng pháo nổ và pháo hoa nổ. Người lớn chỉ được dùng loại pháo hoa không gây tiếng nổ đã được cho phép, trong một số dịp nhất định, và phải mua ở nơi được cấp phép. Màn pháo hoa lớn hãy để đội chuyên nghiệp lo, còn mình thưởng thức.",
        keyTakeaways: [
          "Tia vàng và trắng sáng vì nóng, các màu khác do electron đổi mức năng lượng.",
          "Muốn có màu xanh lam đẹp, ngọn lửa không được quá nóng hay quá nguội.",
          "Ở Việt Nam, người dân bị cấm sử dụng pháo hoa nổ.",
        ],
        didYouKnow: "Ý tưởng này không chỉ dùng cho pháo hoa. Nhìn màu ngọn lửa, nhà hóa học có thể đoán được mẫu vật chứa kim loại nào.",
        quiz: {
          question: "Hiện tượng nào tạo ra tia vàng óng từ sắt?",
          choices: ["Phẩm màu vàng trộn vào sắt", "Ánh sáng dội lại từ làn khói", "Sắt nóng quá nên phát sáng"],
          correctIndex: 2,
          explanation: "Đó là sự nóng sáng. Hạt rắn nóng phát sáng ở nhiều bước sóng và trông vàng óng khi ở nhiệt độ thích hợp.",
        },
        previewQuestion: "Vì sao chuyên gia nhìn màu xanh lam để đánh giá một màn pháo hoa?",
      },
      deep_dive: {
        title: "Quang phổ ngọn lửa trong tích tắc: vật lý của màu pháo hoa",
        dek: "Phân tử phát sáng, nguồn chlorine và khoảng nhiệt độ hẹp quyết định viên sao có màu đỏ, xanh lục, xanh lam hay chỉ trắng nhợt.",
        body: "Một viên sao pháo hoa phải vừa là nhiên liệu, vừa là nguồn oxygen, vừa là ngọn đèn. Chất oxy hóa, thường là nitrate, chlorate hoặc perchlorate, nuôi phản ứng cháy của nhiên liệu. Nhiệt làm một lượng nhỏ hợp chất kim loại bay hơi vào ngọn lửa, và chính hơi ấy phát ra màu. Khoảng những năm 1830, thợ pháo hoa Ý bắt đầu dùng potassium chlorate. Chất này cháy nóng hơn nitrate, khoảng 2.000 °C so với 1.700 °C, và mở đường cho các màu kim loại rực rỡ.\n\nThứ phát sáng thường là phân tử chứ không phải nguyên tử đơn lẻ. Sodium là trường hợp đơn giản: nguyên tử của nó cho một vạch vàng rất mạnh ở 589 nanomét. Vạch này mạnh đến mức chỉ lẫn một chút sodium cũng có thể làm hỏng màu khác. Màu xanh lục chủ yếu đến từ barium monochloride, BaCl, trong khoảng 511 đến 533 nanomét. Phân tử này không đủ bền để nhồi sẵn vào viên sao, nên nó phải hình thành ngay trong ngọn lửa từ muối barium và một nguồn chlorine. Màu đỏ đến từ hợp chất strontium ở khoảng 600 đến 646 nanomét. Màu xanh lam đến từ đồng kết hợp với chlorine, trải rộng trong khoảng 460 đến 530 nanomét.\n\nNhiệt độ đặt ra một bài toán khó. Càng nóng thì càng sáng, nhưng copper chloride, hợp chất của đồng với chlorine, bị phá vỡ ở nhiệt độ cao và màu xanh lam biến mất. Các hạt rắn nóng lại gây thêm rắc rối: chúng phát sáng ở dải bước sóng rộng, làm màu nhạt dần về phía trắng. Vì vậy, muốn có màu xanh lam đẹp cần một ngọn lửa tương đối nguội mà vẫn đủ sáng để nổi bật trên nền trời tối.\n\nMàu pha trộn thì dựa vào mắt người. Ở đây không có chất nào tự phát ra màu tím. Màu tím là ánh đỏ của strontium cộng với ánh xanh lam của đồng, và sự cân bằng ấy rất dễ lệch.\n\nHóa học sạch hơn đang là mục tiêu. Hỗn hợp nhiều chlorine có thể để lại sản phẩm có hại, còn hợp chất barium thì độc. Các nhà nghiên cứu đã công bố ngọn lửa đỏ không cần chlorine và dùng boron carbide thay barium để tạo màu xanh lục. Màu xanh lá đậm như rừng già và màu xanh đại dương đến nay vẫn rất khó đạt được.",
        keyTakeaways: [
          "Nhiều màu pháo hoa đến từ những phân tử tồn tại rất ngắn, như BaCl, hình thành ngay trong ngọn lửa.",
          "Muốn sáng thì cần nóng, nhưng chất phát ánh xanh lam của đồng lại bị phá vỡ khi nóng.",
          "Công thức sạch hơn tìm cách tránh dùng chlorine và barium.",
        ],
        didYouKnow: "Boron carbide từng bị coi là chất trơ, chẳng để làm gì. Năm 2011, một nhóm của Lục quân Mỹ phát hiện nó có thể góp phần thay barium trong ngọn lửa xanh lục.",
        quiz: {
          question: "Vì sao chỉ một chút sodium cũng gây rắc rối cho các màu khác?",
          choices: ["Ánh vàng của nó lấn át màu khác", "Nó làm ngọn lửa lạnh như băng", "Nó biến đồng trong pháo thành sắt"],
          correctIndex: 0,
          explanation: "Vạch vàng của sodium rất mạnh, nên một lượng nhỏ cũng làm lệch màu mà ta nhìn thấy.",
        },
        previewQuestion: "Một phân tử không thể cất trên giá thì làm sao thắp sáng bầu trời?",
        openQuestions: [
          "Có thể tạo màu xanh lam đậm mà không cần chlorine, lại vẫn đủ sáng không?",
          "Các hạt kim loại từ những màn pháo hoa lớn lan đi thế nào và ảnh hưởng sức khỏe ra sao?",
          "Màn trình diễn ánh sáng bằng thiết bị bay có thay được pháo hoa không, hay người ta vẫn thích hơi nóng và tiếng nổ?",
        ],
      },
    },
  },
});
