import { defineTopic, svg } from "../../define.ts";

export const howEvolutionWorks = defineTopic({
  slug: "how-evolution-works",
  category: "nature",
  widgetId: null,
  illustrationSvg: svg(
    `<rect x="160" width="160" height="200" fill="#8D8A94"/>
     <circle cx="34" cy="30" r="15" fill="#F6C453"/>
     <g fill="#6E6B76" opacity="0.85"><circle cx="262" cy="26" r="13"/><circle cx="280" cy="18" r="16"/><circle cx="302" cy="24" r="14"/><circle cx="246" cy="34" r="8"/></g>
     <path d="M0 150 Q80 136 160 148 L160 200 L0 200 Z" fill="#7DB356"/>
     <path d="M160 148 Q240 136 320 150 L320 200 L160 200 Z" fill="#4B4E4A"/>
     <path d="M268 146 V92 H282 V74 H292 V92 H314 V146 Z" fill="#3A3842"/><g fill="#F6C453" opacity="0.8"><rect x="274" y="104" width="7" height="8"/><rect x="288" y="104" width="7" height="8"/><rect x="302" y="104" width="7" height="8"/><rect x="274" y="122" width="7" height="8"/><rect x="302" y="122" width="7" height="8"/></g>
     <path d="M287 72 Q284 56 272 46" stroke="#6E6B76" stroke-width="8" fill="none" stroke-linecap="round"/>
     <path d="M52 0 Q60 96 40 184 L136 184 Q118 96 124 0 Z" fill="#D8CDB4"/>
     <path d="M66 0 Q74 90 60 184 M84 0 Q86 100 84 184 M104 0 Q102 96 112 184" stroke="#B7A987" stroke-width="2.4" fill="none"/>
     <g fill="#A9BC95"><ellipse cx="70" cy="34" rx="9" ry="6"/><ellipse cx="108" cy="58" rx="8" ry="6"/><ellipse cx="64" cy="112" rx="9" ry="7"/><ellipse cx="112" cy="136" rx="9" ry="6"/><ellipse cx="76" cy="164" rx="10" ry="6"/><ellipse cx="98" cy="18" rx="7" ry="5"/></g>
     <path d="M186 0 Q194 96 176 184 L262 184 Q246 96 252 0 Z" fill="#35333B"/>
     <path d="M200 0 Q206 90 194 184 M218 0 Q220 100 218 184 M236 0 Q234 96 244 184" stroke="#4A4751" stroke-width="2.4" fill="none"/>
     <g transform="translate(90 82)"><path d="M0 0 Q-22 -18 -30 -4 Q-30 12 -4 10 Z M0 0 Q22 -18 30 -4 Q30 12 4 10 Z" fill="#EDE6D3" stroke="#C4B794" stroke-width="1.2"/><path d="M-2 6 Q-16 12 -15 20 Q-6 22 0 10 Q6 22 15 20 Q16 12 2 6 Z" fill="#E4DBC4"/><ellipse cx="0" cy="4" rx="2.8" ry="9" fill="#CFC3A3"/><g fill="#77705E"><circle cx="-18" cy="-2" r="1.4"/><circle cx="-10" cy="4" r="1.2"/><circle cx="18" cy="-2" r="1.4"/><circle cx="10" cy="4" r="1.2"/><circle cx="-23" cy="3" r="1.1"/><circle cx="23" cy="3" r="1.1"/></g></g>
     <g transform="translate(84 134)"><path d="M0 0 Q-22 -18 -30 -4 Q-30 12 -4 10 Z M0 0 Q22 -18 30 -4 Q30 12 4 10 Z" fill="#2F2D36"/><path d="M-2 6 Q-16 12 -15 20 Q-6 22 0 10 Q6 22 15 20 Q16 12 2 6 Z" fill="#3B3944"/><ellipse cx="0" cy="4" rx="2.8" ry="9" fill="#1F1D25"/></g>
     <g transform="translate(219 64)"><path d="M0 0 Q-22 -18 -30 -4 Q-30 12 -4 10 Z M0 0 Q22 -18 30 -4 Q30 12 4 10 Z" fill="#2A2830" stroke="#54515D" stroke-width="1.2"/><path d="M-2 6 Q-16 12 -15 20 Q-6 22 0 10 Q6 22 15 20 Q16 12 2 6 Z" fill="#312F38"/><ellipse cx="0" cy="4" rx="2.8" ry="9" fill="#19171E"/></g>
     <g transform="translate(217 158)"><path d="M0 0 Q-22 -18 -30 -4 Q-30 12 -4 10 Z M0 0 Q22 -18 30 -4 Q30 12 4 10 Z" fill="#2A2830" stroke="#54515D" stroke-width="1.2"/><ellipse cx="0" cy="4" rx="2.8" ry="9" fill="#19171E"/></g>
     <g transform="translate(220 112)"><path d="M0 0 Q-22 -18 -30 -4 Q-30 12 -4 10 Z M0 0 Q22 -18 30 -4 Q30 12 4 10 Z" fill="#EDE6D3" stroke="#C4B794" stroke-width="1.2"/><path d="M-2 6 Q-16 12 -15 20 Q-6 22 0 10 Q6 22 15 20 Q16 12 2 6 Z" fill="#E4DBC4"/><ellipse cx="0" cy="4" rx="2.8" ry="9" fill="#CFC3A3"/></g>
     <g transform="translate(160 118)"><path d="M-24 6 Q-26 -14 -4 -18 Q14 -20 18 -6 Q18 14 -2 18 Q-16 18 -24 6 Z" fill="#3E7CB1"/><path d="M-22 4 L-40 14 L-20 14 Z" fill="#2F5F8A"/><path d="M-8 -6 Q-20 0 -18 10 Q-4 10 2 -2 Z" fill="#2F5F8A"/><path d="M-6 16 Q4 16 14 4 Q16 -2 8 2 Q0 6 -6 16 Z" fill="#F4D58D"/><circle cx="8" cy="-9" r="3.4" fill="#FFFFFF"/><circle cx="9.4" cy="-9" r="1.8" fill="#22223B"/><path d="M17 -10 L31 -6 L17 -2 Z" fill="#F6A93B"/><path d="M-4 18 V26 M4 17 V25" stroke="#F6A93B" stroke-width="2.4" stroke-linecap="round"/></g>
     <path d="M128 146 Q160 140 192 147" stroke="#7A5C3E" stroke-width="5" fill="none" stroke-linecap="round"/>
     <path d="M160 0 V84" stroke="#FFFFFF" stroke-width="2.4" stroke-dasharray="6 6"/>`,
    "#A8DAF0",
  ),
  relatedSlugs: ["what-dna-does", "how-seeds-travel", "why-dinosaurs-disappeared"],
  vocabulary: [
    {
      id: "evolution",
      term: { en: "evolution", vi: "tiến hóa" },
      explanation: {
        en: "Change in the inherited features of a group of living things over many generations.",
        vi: "Sự thay đổi các đặc điểm di truyền của một nhóm sinh vật qua nhiều thế hệ.",
      },
    },
    {
      id: "natural-selection",
      term: { en: "natural selection", vi: "chọn lọc tự nhiên" },
      explanation: {
        en: "What happens when individuals with a helpful inherited feature leave more young than others.",
        vi: "Điều xảy ra khi những cá thể có đặc điểm di truyền có lợi để lại nhiều con hơn những cá thể khác.",
      },
    },
    {
      id: "mutation",
      term: { en: "mutation", vi: "đột biến" },
      explanation: {
        en: "A chance change in DNA. It may be harmful, helpful or make no difference.",
        vi: "Thay đổi ngẫu nhiên trong DNA. Nó có thể có hại, có lợi hoặc chẳng ảnh hưởng gì.",
      },
    },
    {
      id: "camouflage",
      term: { en: "camouflage", vi: "ngụy trang" },
      explanation: {
        en: "Colors or shapes that make a living thing hard to see against its background.",
        vi: "Màu sắc hoặc hình dạng khiến sinh vật khó bị nhìn thấy trên nền xung quanh.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Animals evolve because they try to, or because they need to.",
      reality: "Wanting changes nothing in the genes. Differences appear by chance, and those that help in a certain place are passed on more often.",
    },
    vi: {
      myth: "Con vật tiến hóa vì chúng cố gắng, hoặc vì chúng cần như vậy.",
      reality: "Mong muốn không làm thay đổi gen. Các khác biệt xuất hiện ngẫu nhiên, và nét nào có lợi ở một nơi nhất định thì được truyền lại thường xuyên hơn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: when England's air became cleaner, what happened to the dark moths?",
      choices: ["They took over completely", "They became rare again", "They turned pale one by one"],
      correctIndex: 1,
      explanation: "Pale bark returned, dark moths stood out, and birds caught more of them.",
    },
    vi: {
      question: "Đoán trước: khi không khí ở Anh sạch hơn, chuyện gì xảy ra với bướm sẫm?",
      choices: ["Chúng chiếm hết khu rừng", "Chúng lại trở nên hiếm", "Từng con một nhạt màu đi"],
      correctIndex: 1,
      explanation: "Vỏ cây nhạt màu trở lại, bướm sẫm lộ rõ và bị chim bắt nhiều hơn.",
    },
  },
  coReadPrompts: {
    en: [
      "In what ways are people in our family alike, and in what ways are we different?",
      "Pick an animal. Which of its features help it where it lives?",
      "Would a polar bear's white fur help it in a rainforest? Why or why not?",
    ],
    vi: [
      "Người trong nhà mình giống nhau ở điểm nào, khác nhau ở điểm nào?",
      "Con hãy chọn một con vật. Đặc điểm nào giúp nó sống tốt ở nơi của nó?",
      "Bộ lông trắng của gấu Bắc Cực có ích gì trong rừng nhiệt đới không? Vì sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does evolution work?",
        dek: "Small differences, passed on many times, can change a whole group of animals.",
        body: "Moths rest on trees by day, and birds look for them. Pale moths are hard to see on pale bark. Dark moths stand out and get eaten.\n\nLong ago in England, factory smoke turned the bark black. Now the dark moths were the hidden ones! More of them lived, and they had dark babies. After many years, most moths there were dark.\n\nNo moth changed its own color. The group changed, a little each year. That is evolution.",
        keyTakeaways: ["Animals in a group are a bit different from each other.", "Those that fit their home well often leave more babies.", "Evolution changes groups, not one animal."],
        didYouKnow: "When the smoke cleared, pale moths became common again.",
        quiz: {
          question: "Who was easier for birds to see on black bark?",
          choices: ["Dark moths", "Nobody", "Pale moths"],
          correctIndex: 2,
          explanation: "A pale moth on black bark stands out.",
        },
        previewQuestion: "Guess: can a moth pick its own color?",
        tryAtHome: {
          title: "Be a hungry bird",
          materials: ["A colorful blanket", "20 small paper dots, half in the blanket's color and half in another", "A timer"],
          steps: ["Scatter the dots on the blanket while the 'bird' looks away.", "The bird has 10 seconds to pick up dots, one at a time.", "Count what is left. For every dot left, add one more of the same color and play again. Which color takes over?"],
        },
      },
      explorer: {
        title: "Evolution in three steps",
        dek: "Differences, inheritance and unequal numbers of young: put them together, and life changes.",
        body: "Evolution by natural selection needs just three things.\n\nFirst, individuals differ. Some peppered moths are pale and speckled, while others are nearly black. Second, the difference is inherited, because it's written in DNA. Third, some individuals leave more young than others because of it.\n\nThe peppered moths of England show all three. In 1848 a dark one was a rare find in Manchester. Then coal smoke killed the pale lichens and blackened the trees. Birds now spotted pale moths more easily. By 1895 about 98 percent of the city's peppered moths were dark. After air pollution was cut, the pale form became common again.\n\nNotice what didn't happen. No moth decided to change, and soot didn't dye their wings. The dark color came from a chance change in DNA, called a mutation. The surroundings then decided which color did better. In another place, the answer could be different.",
        keyTakeaways: ["Variation, inheritance and unequal reproduction lead to natural selection.", "Mutations are random, but selection isn't.", "A helpful feature in one place may be harmful in another."],
        didYouKnow: "Charles Darwin and Alfred Russel Wallace both worked out natural selection. Their ideas were published together in 1858.",
        quiz: {
          question: "Where did the dark color come from?",
          choices: ["A chance change in DNA", "Eating soot", "The moths' wish to hide"],
          correctIndex: 0,
          explanation: "A mutation made dark wings, and selection made them common.",
        },
        previewQuestion: "Which three ingredients does natural selection need?",
        tryAtHome: {
          title: "Which beak wins?",
          materials: ["Tweezers", "A spoon", "A clothes peg", "Rice, beans and pieces of string", "Bowls and a timer"],
          steps: ["Each player picks a tool as a beak and gets a bowl as a stomach.", "Spread out only the rice. Play 30 seconds and count each player's food.", "Repeat with only beans, then only string. Which beak wins each time?", "Did the best beak change when the food changed?"],
        },
      },
      adult: {
        title: "Natural selection, caught in the act",
        dek: "The peppered moth is a small, well-tested example of the process that shaped all of life.",
        body: "Evolution is change in the inherited features of a population over generations. Natural selection is its best-known cause. If individuals vary, if the variation is inherited, and if it affects how many offspring they leave, the population will shift. No plan is needed.\n\nPeppered moths made the process visible within a human lifetime. The dark form was rare around Manchester in 1848 and made up about 98 percent by 1895, after soot had darkened the trees. When clean air rules took effect in the twentieth century, the trend reversed.\n\nThe story has been challenged, which makes it more useful. Early experiments by Bernard Kettlewell were criticized for placing moths unnaturally. Michael Majerus then ran a study from 2001 to 2007, watching where moths really rest and which birds eat them. His results supported bird predation as a major cause. In 2018 another team found that pale models survived 21 percent better than dark ones in unpolluted woods.\n\nThree misunderstandings are common. Evolution isn't a ladder towards perfection. \"Fittest\" means best suited to a particular setting, not strongest. And selection isn't the only cause. Chance, migration and new mutations change populations too. Luck matters: a well-camouflaged moth can still be hit by a falling branch.",
        keyTakeaways: ["Selection follows from variation, inheritance and unequal reproduction.", "The peppered moth case was challenged, retested and supported.", "Fitness depends on the environment, and evolution has no goal."],
        didYouKnow: "Feathers seem to have evolved first for warmth. Flight came later.",
        quiz: {
          question: "What does \"fit\" mean in evolution?",
          choices: ["Being strong and very fast", "Good at leaving offspring", "Being closest to perfection"],
          correctIndex: 1,
          explanation: "Fitness is about reproductive success in a given environment. What works well in one place may fail in another.",
        },
        previewQuestion: "How do scientists know that birds, and not something else, changed the moths?",
      },
      deep_dive: {
        title: "Peppered moths: from allele frequencies to a jumping gene",
        dek: "A textbook case now links ecology, mathematics and a DNA insertion that dates to about 1819.",
        body: "In population genetics, evolution is a change in allele frequencies. Four main processes cause it. Mutation supplies new alleles. Gene flow moves them between populations. Genetic drift shifts frequencies by chance, most strongly in small populations. Natural selection changes them in a consistent direction when alleles affect survival or reproduction.\n\nThe peppered moth, Biston betularia, allowed an early test of the arithmetic. In 1924 J. B. S. Haldane asked how strong selection had to be for the dark form, carbonaria, to rise from about 2 percent to 95 percent between 1848 and 1895. With one generation a year, he estimated that dark moths had to be around 50 percent fitter. That made drift an implausible explanation.\n\nThe agent of selection took longer to pin down. Kettlewell's experiments in the 1950s pointed to birds, but their design was questioned. Majerus observed natural resting positions, finding that many moths rest on branches and not on trunks, and recorded birds taking them. Later work used models of bird vision. Pale moths matched lichen-covered bark better, and pale artificial prey survived 21 percent better in clean woodland.\n\nGenetics added the origin. In 2016 researchers reported that the carbonaria form results from a transposable element, or jumping gene, inserted into the first intron of a gene called cortex. The insertion increases one cortex transcript during early wing development. Statistical analysis placed the event around 1819, shortly before dark moths drew notice. Cortex may not be the switch, though. In 2024 experiments in three butterfly species traced dark color to a microRNA, mir-193, made from the same stretch of DNA.\n\nThe moths did not become a new species. They show change within one species, often called microevolution. New species generally arise when populations stop exchanging genes and diverge. The same basic processes are involved, over longer times, but the patterns seen across millions of years also reflect isolation, extinction and accident. Selection has no foresight. It works only with variants that already exist.",
        keyTakeaways: ["Mutation, gene flow, drift and selection all change allele frequencies.", "Haldane's estimate showed that the moths changed too fast for drift alone.", "The dark form traces to a transposable element inserted around 1819."],
        didYouKnow: "Dozens of other moth species were also seen to darken in polluted woods, an effect called industrial melanism.",
        quiz: {
          question: "What created the carbonaria form in Britain?",
          choices: ["A chemical in soot that dyed the wings", "Gradual darkening during each moth's life", "A transposable element inserted in the cortex gene"],
          correctIndex: 2,
          explanation: "Researchers traced it to a large insertion in the gene's first intron.",
        },
        previewQuestion: "How can DNA from living moths point to an event in 1819?",
        openQuestions: [
          "Does the insertion darken peppered moths by raising mir-193, as work in butterflies suggests?",
          "How predictable is evolution if the same conditions occur again?",
          "How much of the difference between species comes from selection, and how much from drift?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Tiến hóa diễn ra như thế nào?",
        dek: "Những khác biệt nhỏ, truyền lại nhiều lần, có thể làm cả một đàn vật thay đổi.",
        body: "Ban ngày, bướm đêm đậu nghỉ trên thân cây, còn chim thì đi tìm chúng. Trên vỏ cây nhạt, bướm nhạt rất khó thấy. Bướm sẫm lộ rõ nên bị ăn mất.\n\nNgày xưa ở nước Anh, khói nhà máy làm vỏ cây đen sì. Lúc này bướm sẫm lại trốn giỏi hơn! Nhiều con sẫm sống sót và sinh ra những con non cũng màu sẫm. Sau nhiều năm, hầu hết bướm ở đó đều sẫm màu.\n\nKhông con nào tự đổi màu cả. Cả đàn đổi, mỗi năm một chút. Đó chính là tiến hóa.",
        keyTakeaways: ["Các con vật trong một đàn không hoàn toàn giống nhau.", "Con nào hợp với nơi sống thường để lại nhiều con hơn.", "Tiến hóa làm cả đàn thay đổi, không phải một con."],
        didYouKnow: "Khi khói tan bớt, bướm màu nhạt lại đông trở lại.",
        quiz: {
          question: "Trên vỏ cây đen, chim dễ thấy con nào hơn?",
          choices: ["Bướm sẫm", "Không con nào", "Bướm nhạt"],
          correctIndex: 2,
          explanation: "Bướm nhạt đậu trên vỏ cây đen thì lộ rõ ngay.",
        },
        previewQuestion: "Đoán xem: bướm đêm có tự chọn được màu của mình không?",
        tryAtHome: {
          title: "Làm chú chim đói",
          materials: ["Một tấm chăn có màu", "20 chấm giấy nhỏ, một nửa cùng màu chăn, một nửa màu khác", "Đồng hồ bấm giờ"],
          steps: ["Rải các chấm giấy lên chăn khi “chú chim” quay đi chỗ khác.", "Chim có 10 giây để nhặt, mỗi lần một chấm.", "Đếm số chấm còn lại. Cứ mỗi chấm còn lại thì thêm một chấm cùng màu rồi chơi tiếp. Màu nào chiếm hết chăn?"],
        },
      },
      explorer: {
        title: "Tiến hóa trong ba bước",
        dek: "Khác biệt, di truyền và số con không đều nhau: ghép lại, sự sống sẽ thay đổi.",
        body: "Tiến hóa nhờ chọn lọc tự nhiên chỉ cần ba điều.\n\nThứ nhất, các cá thể khác nhau. Có con bướm sâu đo bạch dương màu nhạt lấm tấm, có con gần như đen. Thứ hai, sự khác nhau ấy di truyền được, vì nó ghi trong DNA. Thứ ba, nhờ khác biệt đó mà có con để lại nhiều con cháu hơn.\n\nLoài bướm này ở Anh cho thấy đủ cả ba. Năm 1848, bắt được một con sẫm ở Manchester là chuyện hiếm. Rồi khói than làm chết lớp địa y nhạt màu và nhuộm đen thân cây. Chim dễ nhìn thấy bướm nhạt hơn. Đến năm 1895, khoảng 98% số bướm loài này trong thành phố có màu sẫm. Khi ô nhiễm không khí giảm, dạng nhạt lại phổ biến như trước.\n\nHãy để ý những điều đã không xảy ra. Không con bướm nào quyết định thay đổi, và muội than cũng không nhuộm cánh chúng. Màu sẫm đến từ một thay đổi tình cờ trong DNA, gọi là đột biến. Sau đó, môi trường xung quanh quyết định màu nào có lợi hơn. Ở nơi khác, câu trả lời có thể khác.",
        keyTakeaways: ["Khác biệt, di truyền và sinh sản không đều dẫn đến chọn lọc tự nhiên.", "Đột biến là ngẫu nhiên, còn chọn lọc thì không.", "Đặc điểm có lợi ở nơi này có thể có hại ở nơi khác."],
        didYouKnow: "Charles Darwin và Alfred Russel Wallace đều tự tìm ra chọn lọc tự nhiên. Ý tưởng của hai ông được công bố cùng nhau năm 1858.",
        quiz: {
          question: "Màu sẫm của bướm đến từ đâu?",
          choices: ["Một thay đổi tình cờ trong DNA", "Do bướm ăn phải nhiều muội than", "Do bướm muốn trốn cho thật kỹ"],
          correctIndex: 0,
          explanation: "Đột biến tạo ra cánh sẫm, còn chọn lọc làm nó trở nên phổ biến.",
        },
        previewQuestion: "Chọn lọc tự nhiên cần ba điều gì?",
        tryAtHome: {
          title: "Chiếc mỏ nào thắng?",
          materials: ["Nhíp", "Thìa", "Kẹp phơi quần áo", "Gạo, đậu và vài mẩu dây", "Bát và đồng hồ bấm giờ"],
          steps: ["Mỗi người chọn một dụng cụ làm mỏ và một cái bát làm dạ dày.", "Chỉ rải gạo ra. Chơi 30 giây rồi đếm thức ăn của từng người.", "Chơi lại chỉ với đậu, rồi chỉ với dây. Mỗi lần chiếc mỏ nào thắng?", "Khi thức ăn thay đổi, chiếc mỏ tốt nhất có đổi theo không?"],
        },
      },
      adult: {
        title: "Chọn lọc tự nhiên, bắt quả tang",
        dek: "Bướm sâu đo bạch dương là ví dụ nhỏ, được kiểm tra kỹ, về quá trình đã định hình toàn bộ sự sống.",
        body: "Tiến hóa là sự thay đổi các đặc điểm di truyền của một quần thể qua các thế hệ. Chọn lọc tự nhiên là nguyên nhân được biết đến nhiều nhất. Nếu các cá thể khác nhau, nếu khác biệt ấy di truyền được, và nếu nó ảnh hưởng đến số con để lại, thì quần thể sẽ dịch chuyển. Không cần ai lên kế hoạch.\n\nBướm sâu đo bạch dương khiến quá trình này hiện ra chỉ trong một đời người. Dạng sẫm còn hiếm quanh Manchester vào năm 1848, nhưng chiếm khoảng 98% vào năm 1895, sau khi muội than làm đen thân cây. Đến thế kỷ 20, khi các quy định về không khí sạch có hiệu lực, xu hướng đảo ngược.\n\nCâu chuyện này từng bị nghi ngờ, và nhờ thế mà càng đáng học. Các thí nghiệm đầu tiên của Bernard Kettlewell bị phê bình vì đặt bướm ở những vị trí không tự nhiên. Từ năm 2001 đến 2007, Michael Majerus theo dõi xem bướm thật sự đậu ở đâu và loài chim nào ăn chúng. Kết quả ủng hộ việc chim săn mồi là nguyên nhân chính. Năm 2018, một nhóm khác thấy mô hình bướm nhạt sống sót cao hơn mô hình sẫm 21% trong rừng không ô nhiễm.\n\nCó ba hiểu lầm hay gặp. Tiến hóa không phải chiếc thang dẫn tới sự hoàn hảo. “Thích nghi nhất” nghĩa là hợp nhất với một hoàn cảnh cụ thể, không phải khỏe nhất. Và chọn lọc không phải nguyên nhân duy nhất. Sự ngẫu nhiên, di cư và đột biến mới cũng làm quần thể thay đổi. May rủi cũng có phần: một con bướm ngụy trang giỏi vẫn có thể bị cành cây rơi trúng.",
        keyTakeaways: ["Chọn lọc là hệ quả của khác biệt, di truyền và sinh sản không đều.", "Trường hợp loài bướm này từng bị nghi ngờ, được kiểm tra lại và được xác nhận.", "Độ thích nghi tùy vào môi trường, và tiến hóa không có đích đến."],
        didYouKnow: "Lông vũ có lẽ ban đầu tiến hóa để giữ ấm. Việc bay đến sau.",
        quiz: {
          question: "Trong tiến hóa, “thích nghi” nghĩa là gì?",
          choices: ["Khỏe mạnh và chạy thật nhanh", "Để lại được nhiều con cháu", "Gần với sự hoàn hảo nhất"],
          correctIndex: 1,
          explanation: "Độ thích nghi nói về khả năng sinh sản thành công trong một môi trường nhất định. Hợp ở nơi này chưa chắc hợp ở nơi khác.",
        },
        previewQuestion: "Làm sao biết chính chim, chứ không phải thứ gì khác, đã làm đàn bướm thay đổi?",
      },
      deep_dive: {
        title: "Bướm sâu đo bạch dương: từ tần số allele đến gen nhảy",
        dek: "Một ví dụ kinh điển nay nối liền sinh thái học, toán học và một đoạn DNA chèn vào khoảng năm 1819.",
        body: "Trong di truyền học quần thể, tiến hóa là sự thay đổi tần số allele. Có bốn quá trình chính gây ra điều đó. Đột biến tạo ra allele mới. Dòng gen đưa allele từ quần thể này sang quần thể khác. Phiêu bạt di truyền làm tần số thay đổi ngẫu nhiên, mạnh nhất ở quần thể nhỏ. Chọn lọc tự nhiên thay đổi tần số theo một hướng nhất quán, khi allele ảnh hưởng đến sự sống sót hoặc sinh sản.\n\nLoài bướm Biston betularia cho phép kiểm tra phép tính này từ sớm. Năm 1924, J. B. S. Haldane đặt câu hỏi: chọn lọc phải mạnh đến đâu để dạng sẫm, tên là carbonaria, tăng từ khoảng 2% lên 95% trong thời gian từ 1848 đến 1895? Với mỗi năm một thế hệ, ông ước tính bướm sẫm phải có độ thích nghi cao hơn khoảng 50%. Vì vậy, phiêu bạt di truyền khó có thể là lời giải thích.\n\nXác định tác nhân chọn lọc thì lâu hơn. Các thí nghiệm của Kettlewell trong thập niên 1950 chỉ về phía chim, nhưng cách bố trí bị nghi ngờ. Majerus quan sát vị trí đậu tự nhiên, thấy nhiều con đậu trên cành chứ không phải trên thân cây, và ghi nhận chim bắt chúng. Nghiên cứu sau này dùng mô hình thị giác của chim. Bướm nhạt hợp màu hơn với vỏ cây phủ địa y, và mồi giả màu nhạt sống sót cao hơn 21% trong rừng sạch.\n\nDi truyền học bổ sung phần nguồn gốc. Năm 2016, các nhà nghiên cứu công bố rằng dạng carbonaria là kết quả của một yếu tố chuyển vị, còn gọi là gen nhảy, chèn vào intron đầu tiên của gen cortex. Đoạn chèn làm tăng một bản phiên mã của cortex vào giai đoạn đầu khi cánh phát triển. Phân tích thống kê đặt sự kiện này vào khoảng năm 1819, không lâu trước khi bướm sẫm được chú ý. Tuy vậy, cortex có thể không phải công tắc. Năm 2024, thí nghiệm trên ba loài bướm ngày cho thấy màu sẫm do một microRNA tên là mir-193, được tạo ra từ chính vùng DNA đó, điều khiển.\n\nLoài bướm này không trở thành loài mới. Chúng cho thấy sự thay đổi trong nội bộ một loài, thường gọi là tiến hóa nhỏ. Loài mới thường hình thành khi các quần thể ngừng trao đổi gen rồi dần khác nhau. Những quá trình cơ bản vẫn vậy, chỉ là trong thời gian dài hơn, nhưng bức tranh qua hàng triệu năm còn phản ánh sự cách ly, tuyệt chủng và tình cờ. Chọn lọc không nhìn trước được tương lai. Nó chỉ làm việc với những biến dị đã có sẵn.",
        keyTakeaways: ["Đột biến, dòng gen, phiêu bạt di truyền và chọn lọc đều làm thay đổi tần số allele.", "Ước tính của Haldane cho thấy đàn bướm thay đổi quá nhanh, phiêu bạt không đủ để giải thích.", "Dạng sẫm bắt nguồn từ một yếu tố chuyển vị chèn vào khoảng năm 1819."],
        didYouKnow: "Hàng chục loài bướm đêm khác cũng được ghi nhận là sẫm màu dần trong rừng ô nhiễm, hiện tượng gọi là hóa sẫm công nghiệp.",
        quiz: {
          question: "Điều gì tạo ra dạng carbonaria ở Anh?",
          choices: ["Một chất trong muội than nhuộm cánh", "Mỗi con bướm sẫm dần trong đời nó", "Một yếu tố chuyển vị chèn vào gen cortex"],
          correctIndex: 2,
          explanation: "Các nhà nghiên cứu lần ra một đoạn chèn lớn trong intron đầu tiên của gen này.",
        },
        previewQuestion: "Làm sao DNA của bướm đang sống lại chỉ ra một sự kiện năm 1819?",
        openQuestions: [
          "Có phải đoạn chèn làm bướm sẫm đi bằng cách tăng mir-193, như nghiên cứu ở bướm ngày gợi ý?",
          "Nếu điều kiện cũ lặp lại, có thể dự đoán tiến hóa đến mức nào?",
          "Khác biệt giữa các loài bao nhiêu phần do chọn lọc, bao nhiêu phần do phiêu bạt di truyền?",
        ],
      },
    },
  },
});
