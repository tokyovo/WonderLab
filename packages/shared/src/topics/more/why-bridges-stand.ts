import { defineTopic, svg } from "../../define.ts";

export const whyBridgesStand = defineTopic({
  slug: "why-bridges-stand",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="42" cy="36" r="17" fill="#FFD166"/>
     <path d="M226 28 q8 -10 18 -3 q10 -6 15 4 q9 1 7 8 h-42 q-6 -5 2 -9 Z" fill="#FFF" opacity="0.85"/>
     <path d="M0 122 Q50 96 104 118 Q166 92 224 116 Q270 98 320 114 V140 H0 Z" fill="#8FC29A"/>
     <rect y="134" width="320" height="66" fill="#4C9DB8"/>
     <path d="M0 150 q14 -5 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 M10 172 q14 -5 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#BFE3EC" stroke-width="2" opacity="0.8"/>
     <path d="M0 118 H34 L46 200 H0 Z M320 118 H286 L274 200 H320 Z" fill="#7A9B5E"/>
     <path d="M0 118 H34 l1 7 H0 Z M320 118 H286 l-1 7 H320 Z" fill="#5E7F45"/>
     <g fill="#6B4F3B"><path d="M88 34 h12 v150 h-12 Z M220 34 h12 v150 h-12 Z"/><path d="M80 176 h28 v14 h-28 Z M212 176 h28 v14 h-28 Z" fill="#543D2D"/><path d="M84 30 h20 v8 h-20 Z M216 30 h20 v8 h-20 Z" fill="#8A6A50"/></g>
     <path d="M4 108 Q56 92 94 34 Q160 158 226 34 Q264 92 316 108" fill="none" stroke="#C1121F" stroke-width="4.5"/>
     <path d="M46 88 V108 M62 74 V108 M78 56 V108 M110 58 V108 M126 78 V108 M142 90 V108 M160 96 V108 M178 90 V108 M194 78 V108 M210 58 V108 M242 56 V108 M258 74 V108 M274 88 V108" stroke="#E5707A" stroke-width="1.8"/>
     <rect y="107" width="320" height="9" fill="#39424E"/><path d="M0 111.5 H320" stroke="#FFD166" stroke-width="1.6" stroke-dasharray="9 7"/>
     <g><rect x="132" y="92" width="34" height="13" rx="3" fill="#F4A261"/><path d="M139 92 l5 -8 h12 l6 8 Z" fill="#F4A261"/><path d="M144 91 l3 -5 h7 l4 5 Z" fill="#DFF3FA"/><circle cx="140" cy="105" r="3.6" fill="#22262D"/><circle cx="158" cy="105" r="3.6" fill="#22262D"/></g>
     <g><circle cx="190" cy="84" r="4.5" fill="#F1C9A5"/><path d="M185 82 L190 75 L195 82 Z" fill="#E9D8A6"/><path d="M190 88 V98 M190 98 l-4 8 M190 98 l4 8 M190 91 l7 4" stroke="#2B2D42" stroke-width="2.4" stroke-linecap="round"/></g>
     <g stroke="#1D3557" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M94 50 V74 l-4 -5 M94 74 l4 -5 M226 50 V74 l-4 -5 M226 74 l4 -5" stroke="#FFFFFF"/></g>
     <g stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M120 60 l-8 -13 l0 6 M112 47 l5 3 M200 60 l8 -13 l0 6 M208 47 l-5 3"/></g>`,
    "#CFEAF5",
  ),
  relatedSlugs: ["great-pyramid", "roman-concrete", "how-geckos-climb-walls"],
  vocabulary: [
    {
      id: "compression",
      term: { en: "compression", vi: "lực nén" },
      explanation: { en: "A squeezing force that pushes the parts of something together.", vi: "Lực ép làm các phần của vật bị dồn lại gần nhau." },
    },
    {
      id: "tension",
      term: { en: "tension", vi: "lực kéo" },
      explanation: { en: "A stretching force that pulls the parts of something apart.", vi: "Lực làm vật bị căng ra, như khi hai đội kéo co." },
    },
    {
      id: "span",
      term: { en: "span", vi: "nhịp cầu" },
      explanation: { en: "The stretch of a bridge between two supports.", vi: "Phần cầu nằm giữa hai trụ đỡ liền nhau." },
    },
    {
      id: "truss",
      term: { en: "truss", vi: "giàn" },
      explanation: { en: "A frame made of triangles, light but hard to bend.", vi: "Khung ghép từ nhiều hình tam giác, nhẹ mà khó bị uốn cong." },
    },
    {
      id: "abutment",
      term: { en: "abutment", vi: "mố cầu" },
      explanation: { en: "The strong support at each end of a bridge. In an arch bridge it stops the ends from spreading.", vi: "Phần đỡ vững chắc ở hai đầu cầu. Ở cầu vòm, mố giữ cho hai chân vòm không bị trượt ra." },
    },
  ],
  mythReality: {
    en: {
      myth: "A strong bridge never moves.",
      reality:
        "Every bridge bends a little when a load crosses it. Engineers work out how much it will move and keep that movement small and safe.",
    },
    vi: {
      myth: "Cầu vững chắc thì không bao giờ nhúc nhích.",
      reality:
        "Cây cầu nào cũng cong xuống một chút khi có xe đi qua. Kỹ sư tính trước độ cong ấy và giữ cho nó nhỏ, an toàn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which piece of paper makes the stronger bridge between two books?",
      choices: ["A smooth, flat sheet of paper", "The same sheet in a zigzag", "Both are just as strong"],
      correctIndex: 1,
      explanation: "The folds make the paper taller from top to bottom, and a taller shape is much harder to bend.",
    },
    vi: {
      question: "Đoán trước nhé: bắc tờ giấy qua hai chồng sách, kiểu nào khỏe hơn?",
      choices: ["Tờ giấy phẳng", "Tờ giấy ấy gấp nếp như quạt", "Hai kiểu khỏe như nhau"],
      correctIndex: 1,
      explanation: "Nếp gấp làm tờ giấy cao hơn tính từ trên xuống dưới, mà hình cao thì khó uốn cong hơn nhiều.",
    },
  },
  coReadPrompts: {
    en: [
      "Which bridge do we cross most often? Is it a beam, an arch, or does it hang from cables?",
      "Where do you think a bridge gets squeezed, and where does it get stretched?",
      "How would you cross a stream with only bamboo and rope?",
    ],
    vi: [
      "Nhà mình hay đi qua cây cầu nào nhất? Đó là cầu dầm, cầu vòm hay cầu có dây cáp?",
      "Theo con, chỗ nào trên cầu bị nén, chỗ nào bị kéo?",
      "Nếu chỉ có tre và dây thừng, con sẽ qua con rạch bằng cách nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why don't bridges fall down?",
        dek: "A good bridge passes your weight along until the ground holds it.",
        body: "Stomp, stomp! You walk over a bridge, and it holds you up. How?\n\nPut a ruler across two books and press the middle. It bends. A long ruler bends a lot. A short one hardly bends at all. So a long bridge often has legs, called piers. They turn one big gap into many small ones.\n\nBuilders use clever shapes too. An arch pushes your weight down to both sides. Strong cables can hold a road up from above. In the end, the ground holds everything.",
        keyTakeaways: [
          "A long gap makes a bridge bend more.",
          "Piers turn one big gap into small ones.",
          "Arches and cables carry the weight to the ground.",
        ],
        didYouKnow: "In the Mekong Delta, some people cross canals on a “monkey bridge” made of bamboo or tree trunks. You need good balance!",
        quiz: {
          question: "A plank bends too much over a stream. What helps?",
          choices: ["A pier in the middle", "A much wider stream", "Jumping up and down on it"],
          correctIndex: 0,
          explanation: "A pier makes the gaps shorter, so the plank bends much less.",
        },
        previewQuestion: "How does a bridge hold up a heavy truck?",
        tryAtHome: {
          title: "Paper bridge challenge",
          materials: ["Two stacks of books", "Four sheets of paper", "Coins or buttons"],
          steps: [
            "Lay one flat sheet across the gap. Add coins until it falls.",
            "Fold the second sheet into a zigzag like a fan. Try again.",
            "Bend the third sheet into an arch between the books, and lay a flat sheet on top. Which bridge wins?",
          ],
        },
      },
      explorer: {
        title: "Squeeze, stretch, stand",
        dek: "Every bridge fights two forces, and each type of bridge does it in its own way.",
        body: "Load a beam and it bends. Its top is squeezed, which is called compression. Its bottom is stretched, which is called tension. The longer the gap between supports, the worse this gets. For a load in the middle, doubling the gap makes the beam sag eight times as much. Making the beam twice as thick cuts the sag to one eighth.\n\nThat explains the shapes you see. A truss replaces a solid beam with triangles, because a triangle can't be pushed out of shape without changing the length of a side. An arch turns nearly all of the load into squeezing, which suits stone. A suspension bridge hangs its road from big steel cables that are pulled tight, while its towers are squeezed.\n\nBeams are simple and cheap, so they are common for short gaps. Arches reach farther. For the widest gaps, engineers hang the road from cables.",
        keyTakeaways: [
          "A loaded beam is squeezed on top and stretched below.",
          "Twice the gap means eight times the sag under the same middle load.",
          "The longest single spans hang from cables.",
        ],
        didYouKnow: "Hanoi's Long Biên Bridge was built between 1899 and 1902. More than 3,000 Vietnamese workers helped to build it.",
        quiz: {
          question: "Where is a loaded beam bridge stretched?",
          choices: ["Along the top", "Only in the piers", "Along the bottom"],
          correctIndex: 2,
          explanation: "As the beam bends, its bottom edge gets longer. That is tension.",
        },
        previewQuestion: "Why do so many steel bridges have triangles in them?",
        tryAtHome: {
          title: "Sponge forces",
          materials: ["A dry kitchen sponge", "A pen", "Two stacks of books"],
          steps: [
            "Draw straight lines across the long side of the sponge, from top to bottom, one centimeter apart.",
            "Rest its ends on the books so that it makes a bridge.",
            "Press gently on the middle and watch the lines. They crowd together at the top and spread apart at the bottom.",
            "Move the books closer and press again. How does the bend change?",
          ],
        },
      },
      adult: {
        title: "How bridges carry the load to the ground",
        dek: "Beams, arches, trusses and cables are different answers to one question: where should the squeezing and stretching go?",
        body: "A bridge has to deliver every load to the ground. On the way, its parts are either compressed or pulled, and the choice of shape decides which.\n\nA simple beam does both. Its upper side is compressed and its lower side is in tension. Concrete resists compression well but tension poorly, so builders place steel near the lower edge. Length is the enemy. Under a load at midspan, sag grows with the cube of the span, and a beam's own weight makes things worse. Depth is the friend, because stiffness also rises with the cube of depth. That is why girders are tall and narrow.\n\nAn arch turns the load into compression that runs along the curve and pushes outward on its abutments. The Roman Pont du Gard in France stands mostly without mortar. A truss splits the work among straight members, each in pure tension or compression, and so saves material.\n\nCables go farthest. In a suspension bridge, the deck hangs from main cables that pass over towers to heavy anchors. In a cable-stayed bridge, straight cables run directly from the tower to the deck. Mỹ Thuận Bridge, opened in 2000 with a main span of 350 meters, was the first of this kind in Vietnam. The longest span in the world today is 2,023 meters, on Turkey's 1915 Çanakkale suspension bridge.",
        keyTakeaways: [
          "Shape decides which parts of a bridge are pushed and which are pulled.",
          "Sag grows with the cube of the span and falls with the cube of depth.",
          "Cable-supported bridges reach the longest spans because steel is excellent in tension.",
        ],
        didYouKnow: "Mỹ Thuận Bridge crosses the Tiền River, a major branch of the Mekong. It was the first bridge to join Tiền Giang and Vĩnh Long.",
        quiz: {
          question: "Why is steel placed near the bottom of a concrete beam?",
          choices: ["To make the beam much heavier", "To resist the stretching there", "To keep the concrete nice and dry"],
          correctIndex: 1,
          explanation: "The bottom edge is stretched when the beam bends. Concrete is weak in tension, and steel handles it far better.",
        },
        previewQuestion: "Why are bridge girders tall and narrow instead of wide and flat?",
      },
      deep_dive: {
        title: "Bridges in bending, in thrust and in the wind",
        dek: "The cube laws behind every beam, the geometry behind arches and cables, and the collapse that changed bridge design.",
        body: "For a simply supported beam with a point load P at midspan, elastic theory gives a central deflection of PL³/48EI. For a uniform load the span enters to the fourth power. E is the stiffness of the material and I is the second moment of area, which for a rectangle is bh³/12. Doubling depth h therefore gives eight times the stiffness for twice the material, while doubling width b only doubles it. I-shaped girders push the idea further by placing most of the material far from the middle, where bending stress is greatest. The game in this app uses the point-load formula with typical values for wood. It shows sag only, not the load at which a plank would break.\n\nArches and cables avoid most bending through geometry. A cable can carry only tension, so it takes up the shape its loads demand. If the load is spread evenly along the deck, that shape is close to a parabola. Turn it upside down and you have an arch in compression. Each has a price. An arch pushes outward on its foundations, and a suspension cable pulls inward on its anchorages. Slender members in compression can also buckle before the material itself fails.\n\nLong decks face another problem. On 7 November 1940 the first Tacoma Narrows Bridge, four months old, twisted itself apart in a wind of about 64 km/h. Many textbooks call this simple resonance. The better description is aeroelastic flutter: the deck's own motion changed the air flow in a way that fed the motion, so the twisting grew until parts failed. The collapse boosted research into bridge aerodynamics, and it has influenced the design of later long spans.\n\nSpan has limits too. As a cable gets longer, more of its strength goes into holding up its own weight. Stronger, lighter materials push that limit outward, but they do not remove it.",
        keyTakeaways: [
          "Midspan deflection under a point load is PL³/48EI, so span and depth both act as cubes.",
          "A hanging cable and an arch are mirror images: pure pull and pure push.",
          "Tacoma Narrows failed through self-feeding flutter, not simple resonance.",
        ],
        didYouKnow: "Workers nicknamed the first Tacoma Narrows Bridge “Galloping Gertie”, because its deck already moved up and down in the wind during construction.",
        quiz: {
          question: "You may double either the width or the depth of a rectangular beam. Which gives more stiffness?",
          choices: ["Width: eight times", "Both give the same", "Depth: eight times"],
          correctIndex: 2,
          explanation: "The second moment of area is bh³/12, so depth counts as a cube and width only once.",
        },
        previewQuestion: "How can a steady wind tear a steel bridge apart?",
        openQuestions: [
          "How long can a single span become with new cable materials?",
          "How can sensors best reveal hidden damage in ageing bridges?",
          "How should bridges be designed for floods and storms that a warming climate may change?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao cầu không bị sập?",
        dek: "Cây cầu tốt chuyền sức nặng của bạn đi, cho đến khi mặt đất đỡ lấy.",
        body: "Thình thịch, thình thịch! Bạn chạy qua cầu, và cây cầu vẫn đỡ được bạn. Bằng cách nào nhỉ?\n\nBạn thử bắc cây thước qua hai chồng sách rồi ấn vào giữa. Thước cong xuống. Thước dài thì cong nhiều, thước ngắn thì gần như không cong. Vì thế cầu dài thường có nhiều chân, gọi là trụ cầu. Trụ biến một khoảng rộng thành nhiều khoảng nhỏ.\n\nNgười xây cầu còn dùng những hình dáng rất hay. Vòm cong đẩy sức nặng sang hai bên. Dây cáp to khỏe thì treo mặt cầu từ phía trên. Cuối cùng, mặt đất đỡ tất cả.",
        keyTakeaways: [
          "Khoảng trống càng rộng, cầu càng dễ cong.",
          "Trụ cầu chia khoảng rộng thành các khoảng nhỏ.",
          "Vòm và dây cáp đưa sức nặng xuống mặt đất.",
        ],
        didYouKnow: "Ở Đồng bằng sông Cửu Long, có nơi người ta qua kênh bằng cầu khỉ làm từ tre hoặc thân cây. Phải giữ thăng bằng thật giỏi!",
        quiz: {
          question: "Tấm ván bắc qua rạch bị cong nhiều quá. Cách nào giúp được?",
          choices: ["Dựng một trụ ở giữa", "Đào con rạch rộng thêm", "Nhảy lên tấm ván"],
          correctIndex: 0,
          explanation: "Trụ làm khoảng trống ngắn lại nên tấm ván bớt cong hẳn.",
        },
        previewQuestion: "Làm sao cây cầu đỡ được cả chiếc xe tải nặng?",
        tryAtHome: {
          title: "Thi xây cầu giấy",
          materials: ["Hai chồng sách", "Bốn tờ giấy", "Đồng xu hoặc cúc áo"],
          steps: [
            "Bắc một tờ giấy phẳng qua khoảng trống. Đặt dần cúc áo lên đến khi cầu sập.",
            "Gấp tờ thứ hai thành nếp như quạt giấy rồi thử lại.",
            "Uốn tờ thứ ba thành vòm giữa hai chồng sách, đặt một tờ phẳng lên trên. Cây cầu nào thắng?",
          ],
        },
      },
      explorer: {
        title: "Nén, kéo và đứng vững",
        dek: "Cây cầu nào cũng phải chống lại hai lực, và mỗi loại cầu có một cách riêng.",
        body: "Đặt vật nặng lên một thanh dầm, dầm cong xuống. Mặt trên bị ép lại, gọi là chịu nén. Mặt dưới bị căng ra, gọi là chịu kéo. Khoảng cách giữa hai trụ càng dài thì càng gay go. Với cùng vật nặng đặt ở giữa, khoảng cách tăng gấp đôi khiến dầm võng gấp tám lần. Còn làm dầm dày gấp đôi thì độ võng chỉ còn một phần tám.\n\nNhờ đó bạn hiểu vì sao các cây cầu có hình dáng như vậy. Giàn cầu thay thanh dầm đặc bằng nhiều hình tam giác, vì tam giác không thể bị đẩy méo nếu độ dài các cạnh giữ nguyên. Cầu vòm biến gần hết sức nặng thành lực nén, rất hợp với đá. Cầu treo thì treo mặt cầu vào những sợi cáp thép lớn bị kéo căng, còn hai tháp cầu chịu nén.\n\nCầu dầm đơn giản và rẻ nên hay dùng cho khoảng ngắn. Cầu vòm vươn được xa hơn. Với những khoảng rộng nhất, kỹ sư dùng dây cáp để treo mặt cầu.",
        keyTakeaways: [
          "Dầm cầu khi chịu tải bị nén ở trên và bị kéo ở dưới.",
          "Với cùng vật nặng ở giữa, nhịp dài gấp đôi thì võng gấp tám.",
          "Những nhịp cầu dài nhất đều treo trên dây cáp.",
        ],
        didYouKnow: "Cầu Long Biên ở Hà Nội được xây từ năm 1899 đến năm 1902. Hơn 3.000 người thợ Việt Nam đã góp công xây cầu.",
        quiz: {
          question: "Khi có xe đi qua, cầu dầm bị kéo căng ở đâu?",
          choices: ["Dọc theo mặt trên", "Chỉ ở các trụ cầu", "Dọc theo mặt dưới"],
          correctIndex: 2,
          explanation: "Khi dầm cong xuống, mép dưới dài ra. Đó là lực kéo.",
        },
        previewQuestion: "Vì sao nhiều cây cầu thép lại có các hình tam giác?",
        tryAtHome: {
          title: "Nhìn thấy lực trong miếng bọt biển",
          materials: ["Một miếng bọt biển rửa bát còn khô", "Một cây bút", "Hai chồng sách"],
          steps: [
            "Kẻ các vạch thẳng từ trên xuống dưới ở cạnh dài của miếng bọt biển, cách nhau một centimét.",
            "Gác hai đầu miếng bọt biển lên sách để làm cầu.",
            "Ấn nhẹ vào giữa và quan sát. Các vạch chụm lại ở phía trên và xòe ra ở phía dưới.",
            "Đẩy hai chồng sách lại gần nhau rồi ấn lần nữa. Độ cong thay đổi thế nào?",
          ],
        },
      },
      adult: {
        title: "Cây cầu đưa sức nặng xuống đất bằng cách nào",
        dek: "Dầm, vòm, giàn và dây cáp là những lời đáp khác nhau cho cùng một câu hỏi: lực nén và lực kéo nên đi đâu?",
        body: "Nhiệm vụ của cây cầu là đưa mọi tải trọng xuống đất. Trên đường đi, từng bộ phận sẽ bị nén hoặc bị kéo, và hình dáng cầu quyết định bộ phận nào chịu lực nào.\n\nCầu dầm đơn giản chịu cả hai. Mặt trên bị nén, mặt dưới bị kéo. Bê tông chịu nén tốt nhưng chịu kéo kém, nên người ta đặt cốt thép gần mép dưới. Chiều dài là kẻ thù. Với tải đặt giữa nhịp, độ võng tăng theo lập phương chiều dài nhịp, chưa kể trọng lượng của chính thanh dầm. Chiều cao tiết diện là người bạn, vì độ cứng cũng tăng theo lập phương chiều cao. Do đó dầm cầu thường cao và hẹp.\n\nVòm biến tải trọng thành lực nén chạy theo đường cong và đẩy ra hai mố cầu. Cầu dẫn nước Pont du Gard của người La Mã ở Pháp phần lớn đứng vững mà không cần vữa. Giàn chia việc cho những thanh thẳng, mỗi thanh chỉ chịu kéo hoặc chịu nén, nhờ vậy tiết kiệm vật liệu.\n\nDây cáp vươn xa nhất. Ở cầu treo dây võng, mặt cầu treo vào cáp chính vắt qua các tháp rồi neo chặt ở hai đầu. Ở cầu dây văng, các sợi cáp thẳng nối trực tiếp từ tháp xuống mặt cầu. Cầu Mỹ Thuận, khánh thành năm 2000 với nhịp chính 350 mét, là cầu dây văng đầu tiên ở Việt Nam. Nhịp cầu dài nhất thế giới hiện nay là 2.023 mét, thuộc cầu treo 1915 Çanakkale ở Thổ Nhĩ Kỳ.",
        keyTakeaways: [
          "Hình dáng quyết định bộ phận nào của cầu bị nén, bộ phận nào bị kéo.",
          "Độ võng tăng theo lập phương chiều dài nhịp và giảm theo lập phương chiều cao dầm.",
          "Cầu dùng dây cáp có nhịp dài nhất vì thép chịu kéo rất tốt.",
        ],
        didYouKnow: "Cầu Mỹ Thuận bắc qua sông Tiền, một nhánh lớn của sông Mê Công. Đây là cây cầu đầu tiên nối Tiền Giang (nay thuộc Đồng Tháp) với Vĩnh Long.",
        quiz: {
          question: "Vì sao cốt thép được đặt gần đáy dầm bê tông?",
          choices: ["Để cho cây dầm nặng hơn nhiều", "Để chịu lực kéo ở mép dưới", "Để bê tông lúc nào cũng khô ráo"],
          correctIndex: 1,
          explanation: "Khi dầm cong, mép dưới bị kéo căng, mà thép chịu kéo tốt hơn bê tông rất nhiều.",
        },
        previewQuestion: "Vì sao dầm cầu thường cao và hẹp chứ không rộng và dẹt?",
      },
      deep_dive: {
        title: "Cầu khi chịu uốn, chịu đẩy và chịu gió",
        dek: "Quy luật lập phương sau mỗi thanh dầm, hình học của vòm và dây cáp, và vụ sập làm thay đổi ngành thiết kế cầu.",
        body: "Với dầm gối tựa đơn giản ở hai đầu, chịu lực tập trung P ở giữa nhịp, lý thuyết đàn hồi cho độ võng PL³/48EI. Nếu tải rải đều, chiều dài nhịp vào công thức với lũy thừa bốn. E là độ cứng của vật liệu, I là mômen quán tính của mặt cắt, với hình chữ nhật thì bằng bh³/12. Vì thế tăng chiều cao h gấp đôi làm dầm cứng gấp tám trong khi vật liệu chỉ gấp đôi, còn tăng bề rộng b gấp đôi thì độ cứng chỉ gấp đôi. Dầm chữ I tận dụng triệt để ý này bằng cách đặt phần lớn vật liệu ở xa đường giữa, nơi ứng suất uốn lớn nhất. Trò chơi trong ứng dụng dùng công thức tải tập trung với số liệu điển hình của gỗ. Nó chỉ cho thấy độ võng, không cho biết tải trọng làm gãy ván.\n\nVòm và dây cáp tránh được phần lớn lực uốn nhờ hình học. Dây cáp chỉ chịu được kéo nên nó tự võng theo hình mà tải trọng đòi hỏi. Nếu tải rải đều dọc mặt cầu, hình ấy gần với đường parabol. Lật ngược lại, ta có một vòm chịu nén. Cái nào cũng có giá của nó. Vòm đẩy móng ra ngoài, còn cáp cầu treo kéo hai mố neo vào trong. Những thanh mảnh chịu nén còn có thể bị oằn trước khi vật liệu kịp hỏng.\n\nMặt cầu dài gặp thêm một vấn đề nữa là gió. Ngày 7 tháng 11 năm 1940, cầu Tacoma Narrows đầu tiên ở Mỹ, mới bốn tháng tuổi, tự vặn xoắn đến gãy trong cơn gió khoảng 64 km/h. Nhiều sách giáo khoa gọi đó là cộng hưởng đơn thuần. Cách mô tả đúng hơn là dao động tự kích do gió: chuyển động của mặt cầu làm đổi luồng gió, luồng gió lại tiếp sức cho chuyển động, nên độ xoắn lớn dần đến khi kết cấu hỏng. Vụ sập thúc đẩy ngành nghiên cứu khí động học cầu và ảnh hưởng đến thiết kế các cầu nhịp dài sau này.\n\nNhịp cầu cũng có giới hạn. Dây cáp càng dài thì càng tốn nhiều sức bền chỉ để đỡ chính trọng lượng của nó. Vật liệu bền và nhẹ hơn đẩy giới hạn ấy ra xa, nhưng không xóa bỏ được nó.",
        keyTakeaways: [
          "Độ võng giữa nhịp do lực tập trung là PL³/48EI, nên nhịp và chiều cao dầm đều tính theo lập phương.",
          "Dây cáp treo và vòm là hình lật ngược của nhau: một bên chỉ kéo, một bên chỉ nén.",
          "Cầu Tacoma Narrows sập do dao động tự kích, không phải cộng hưởng đơn thuần.",
        ],
        didYouKnow: "Thợ xây đặt biệt danh cho cầu Tacoma Narrows đầu tiên là “Gertie phi nước đại”, vì ngay lúc đang xây, mặt cầu đã nhấp nhô trong gió.",
        quiz: {
          question: "Bạn được tăng gấp đôi bề rộng hoặc chiều cao của dầm chữ nhật. Cách nào làm dầm cứng hơn?",
          choices: ["Bề rộng: cứng gấp tám", "Hai cách như nhau", "Chiều cao: cứng gấp tám"],
          correctIndex: 2,
          explanation: "Mômen quán tính là bh³/12, nên chiều cao tính theo lập phương còn bề rộng chỉ tính một lần.",
        },
        previewQuestion: "Làm sao một cơn gió đều đều có thể xé toạc cây cầu thép?",
        openQuestions: [
          "Với vật liệu cáp mới, một nhịp cầu có thể dài đến đâu?",
          "Cảm biến có thể phát hiện hư hỏng ẩn trong những cây cầu cũ tốt đến mức nào?",
          "Nên thiết kế cầu ra sao khi khí hậu ấm lên có thể làm thay đổi lũ và bão?",
        ],
      },
    },
  },
});
