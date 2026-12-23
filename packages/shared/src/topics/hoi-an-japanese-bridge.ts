import { defineTopic, svg } from "../define.ts";

export const hoiAnJapaneseBridge = defineTopic({
  slug: "hoi-an-japanese-bridge",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="276" cy="38" r="16" fill="#F6C453"/>
     <path d="M14 0 Q74 30 134 0" stroke="#2B2D42" stroke-width="1.5" fill="none"/>
     <path d="M44 11 V18 M74 15 V22 M104 11 V18 M44 37 V43 M74 41 V47 M104 37 V43" stroke="#2B2D42" stroke-width="1.5" stroke-linecap="round"/>
     <ellipse cx="44" cy="27" rx="8" ry="10" fill="#E76F51"/>
     <ellipse cx="74" cy="31" rx="8" ry="10" fill="#F6C453"/>
     <ellipse cx="104" cy="27" rx="8" ry="10" fill="#E56B6F"/>
     <rect x="0" y="148" width="320" height="52" fill="#8FCBEF"/>
     <path d="M12 174 q10 -6 20 0 t20 0 M96 188 q10 -6 20 0 t20 0 M170 178 q10 -6 20 0 t20 0" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <path d="M0 112 L58 116 L66 150 L0 150 Z" fill="#81B29A"/>
     <path d="M262 116 L320 112 L320 150 L254 150 Z" fill="#81B29A"/>
     <rect x="280" y="88" width="36" height="26" fill="#F6C453"/>
     <path d="M274 90 L298 74 L320 90 Z" fill="#6B4F3A"/>
     <rect x="292" y="98" width="10" height="16" fill="#2A9D8F"/>
     <rect x="112" y="114" width="14" height="40" fill="#8C7A66"/>
     <rect x="194" y="114" width="14" height="40" fill="#8C7A66"/>
     <path d="M56 118 Q160 96 264 118 L264 132 Q160 110 56 132 Z" fill="#E07A5F"/>
     <path d="M64 116 Q160 94 256 116 L256 92 Q160 70 64 92 Z" fill="#C9844A"/>
     <path d="M84 93 h12 v10 h-12 Z M116 88 h12 v10 h-12 Z M192 88 h12 v10 h-12 Z M224 93 h12 v10 h-12 Z" fill="#2B2D42" opacity="0.85"/>
     <path d="M150 105 V92 Q160 84 170 92 V105 Z" fill="#2B2D42"/>
     <path d="M48 97 Q160 70 272 97 L252 80 Q160 56 68 80 Z" fill="#6B4F3A"/>
     <path d="M68 80 Q160 56 252 80 M68 80 q-6 -2 -8 -8 M252 80 q6 -2 8 -8" stroke="#2B2D42" stroke-width="3" stroke-linecap="round" fill="none"/>
     <rect x="140" y="50" width="40" height="20" fill="#E07A5F"/>
     <path d="M128 54 Q160 42 192 54 L182 42 Q160 32 138 42 Z" fill="#6B4F3A"/>
     <path d="M138 42 Q160 32 182 42 M138 42 q-5 -1 -7 -6 M182 42 q5 -1 7 -6" stroke="#2B2D42" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <path d="M226 176 Q258 192 292 176 L286 168 L232 168 Z" fill="#2A9D8F"/>
     <circle cx="240" cy="173" r="3" fill="#F4F1EA"/>
     <circle cx="240" cy="173" r="1.4" fill="#2B2D42"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["my-son-cham-towers", "dong-son-bronze-drums", "vietnamese-water-puppetry"],
  vocabulary: [
    {
      id: "red-seal-ship",
      term: { en: "red-seal ship (shuinsen)", vi: "thuyền Châu Ấn" },
      explanation: {
        en: "A Japanese trading ship that carried an official permit stamped with a vermilion seal by Japan's rulers. Many sailed to Southeast Asian ports, including Hội An, in the early 1600s.",
        vi: "Thuyền buôn Nhật Bản mang theo giấy phép có đóng dấu son đỏ của chính quyền Nhật. Đầu thế kỷ 17, nhiều thuyền như vậy vượt biển đến các cảng Đông Nam Á, trong đó có Hội An.",
      },
    },
    {
      id: "sakoku",
      term: { en: "sakoku", vi: "tỏa quốc (sakoku)" },
      explanation: {
        en: "Japan's closed-door policy, set out in a series of orders in the 1630s. It banned Japanese people from sailing abroad and tightly limited foreign trade for more than two centuries.",
        vi: "Chính sách đóng cửa của Nhật Bản, ban hành qua một loạt lệnh trong thập niên 1630. Nó cấm người Nhật ra nước ngoài và siết chặt việc buôn bán với bên ngoài suốt hơn hai thế kỷ.",
      },
    },
    {
      id: "assembly-hall",
      term: { en: "assembly hall (hội quán)", vi: "hội quán" },
      explanation: {
        en: "A meeting house built by merchants from the same home region, used for worship, business and helping newcomers. Hội An's Chinese communities built several.",
        vi: "Ngôi nhà chung do thương nhân cùng quê dựng nên, vừa để thờ tự, vừa để bàn chuyện làm ăn và đỡ đần người mới đến. Các cộng đồng người Hoa ở Hội An đã dựng nhiều hội quán như vậy.",
      },
    },
    {
      id: "silting",
      term: { en: "silting", vi: "bồi lắng" },
      explanation: {
        en: "The slow build-up of mud and sand carried by a river. Over time it can make a channel too shallow for big ships.",
        vi: "Quá trình bùn cát do dòng sông mang theo lắng đọng dần. Lâu ngày, lòng sông có thể cạn đến mức tàu lớn không vào được.",
      },
    },
    {
      id: "maritime-silk-road",
      term: { en: "maritime silk road", vi: "con đường tơ lụa trên biển" },
      explanation: {
        en: "The web of sea routes that linked East Asia, Southeast Asia, India, the Middle East and beyond, carrying silk, ceramics, spices and ideas.",
        vi: "Mạng lưới đường biển nối Đông Á, Đông Nam Á, Ấn Độ, Trung Đông và xa hơn nữa, chở theo tơ lụa, gốm sứ, hương liệu và cả những ý tưởng mới.",
      },
    },
    {
      id: "lai-vien-kieu",
      term: { en: "Lai Viễn Kiều", vi: "Lai Viễn Kiều" },
      explanation: {
        en: "The formal name Lord Nguyễn Phúc Chu gave the covered bridge in 1719. It is usually translated as \"bridge of friends from afar\".",
        vi: "Tên chữ chúa Nguyễn Phúc Chu đặt cho cây cầu có mái vào năm 1719, thường được hiểu là \"cây cầu đón bạn từ phương xa\".",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The Japanese Covered Bridge has stood exactly as Japanese builders left it for more than 400 years.",
      reality:
        "Tradition does credit Hội An's Japanese community with building it, around the 1590s. But a wooden bridge in a town that floods most years needs constant care. It has been repaired and partly rebuilt many times, and much of what you see today reflects later Vietnamese and Chinese-style workmanship, most recently a major restoration finished in 2024.",
    },
    vi: {
      myth: "Chùa Cầu vẫn giữ nguyên vẹn như ngày người Nhật dựng nên hơn 400 năm trước.",
      reality:
        "Tương truyền cây cầu đúng là do cộng đồng người Nhật ở Hội An dựng vào khoảng thập niên 1590. Nhưng một cây cầu gỗ giữa phố cổ năm nào cũng ngập lụt thì phải được chăm chút liên tục. Cầu đã nhiều lần được sửa chữa, có lúc làm lại từng phần, và phần lớn những gì ta thấy hôm nay mang dấu tay của thợ Việt cùng lối kiến trúc Hoa về sau, gần nhất là đợt trùng tu lớn hoàn thành năm 2024.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why did Hội An stop being a busy international port?",
      choices: [
        "Its port froze over every winter",
        "Its river silted up, and big ships moved to Đà Nẵng",
        "Japan bought the town and closed it",
      ],
      correctIndex: 1,
      explanation:
        "Mud and sand slowly made the Thu Bồn River and its mouth too shallow for bigger ships, and by the 19th century trade had shifted to Đà Nẵng. War and Japan's closed-door policy had already shrunk the old trade.",
    },
    vi: {
      question: "Đoán trước: vì sao Hội An thôi là một thương cảng quốc tế tấp nập?",
      choices: [
        "Bến cảng đóng băng mỗi mùa đông",
        "Sông bị bồi cạn, tàu lớn chuyển sang Đà Nẵng",
        "Nhật Bản mua lại thị trấn rồi đóng cửa",
      ],
      correctIndex: 1,
      explanation:
        "Bùn cát bồi dần khiến sông Thu Bồn và cửa biển quá nông với tàu lớn, đến thế kỷ 19 thì việc buôn bán dời hẳn ra Đà Nẵng. Trước đó, chiến tranh và chính sách đóng cửa của Nhật cũng đã làm thương cảng sa sút.",
    },
  },
  coReadPrompts: {
    en: [
      "If you lived in a busy port long ago, which faraway land would you most like to trade with, and what would you swap?",
      "The bridge has a monkey end and a dog end. Which two animals would you put on a bridge near our home, and why?",
      "Hội An kept its old look because the ships stopped coming. Is it good or sad when a place stops changing?",
    ],
    vi: [
      "Nếu sống ở một thương cảng ngày xưa, con muốn buôn bán với xứ sở xa xôi nào nhất, và con sẽ đổi món gì?",
      "Chùa Cầu có một đầu tượng khỉ, một đầu tượng chó. Nếu được chọn hai con vật canh một cây cầu gần nhà mình, con sẽ chọn con gì, vì sao?",
      "Hội An giữ được dáng xưa vì tàu thuyền thôi ghé. Theo con, một nơi không còn thay đổi là chuyện vui hay buồn?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is there a Japanese bridge in a Vietnamese town?",
        dek: "In old Hội An, a little wooden bridge with a roof tells the story of sailors who came from far across the sea.",
        body: "In the old town of Hội An, in central Vietnam, there is a small wooden bridge with a curved tiled roof on top. People call it the Japanese Covered Bridge, or Chùa Cầu. Its picture is even printed on Vietnam's 20,000 đồng banknote.\n\nAbout 400 years ago, Hội An was a busy port beside a river near the sea. Big wooden ships sailed in from Japan, China and even faraway Europe. Traders swapped silk, bowls, spices and silver in the crowded streets. Some Japanese traders made Hội An their home, and the story goes that they built this bridge.\n\nAt one end of the bridge sit two carved monkeys. At the other end sit two carved dogs. Nobody knows for sure why. One old legend says a giant sea monster lay under the land, and when it wriggled, the ground shook and floods came. The bridge was built like a sword pinning it still. Later, the river filled up with mud and the big ships stopped coming. The town grew quiet, so today it still looks a lot like it did long ago.",
        keyTakeaways: [
          "Hội An was a busy port where ships came from Japan, China and Europe.",
          "The story goes that Japanese traders built the covered bridge about 400 years ago.",
          "The bridge has carved monkeys at one end and carved dogs at the other.",
        ],
        didYouKnow:
          "Hội An is famous for its glowing silk lanterns. Once a month, around the full moon, the old town dims its electric lights so the lanterns can shine.",
        quiz: {
          question: "Which animals sit at the two ends of the Japanese Covered Bridge?",
          choices: ["Elephants and tigers", "Fish and birds", "Monkeys and dogs"],
          correctIndex: 2,
          explanation:
            "Carved monkeys guard one end and carved dogs guard the other. People still tell different stories about why.",
        },
        previewQuestion: "Guess: why would traders from Japan build a bridge in Vietnam?",
        tryAtHome: {
          title: "Build your own covered bridge",
          materials: [
            "A sheet of thin card or an empty cereal box",
            "Two small boxes or two stacks of books",
            "Sticky tape",
            "Crayons or markers",
            "Safety scissors and an adult helper",
          ],
          steps: [
            "Set the two boxes a little apart. They are the riverbanks. With your adult, cut a strip of card long enough to rest across them. That is the bridge floor.",
            "Fold a second piece of card in half like a tent and tape it over the floor to make a roof. Draw roof tiles and little windows.",
            "Draw a monkey and a dog, cut them out with help, and tape one at each end. Can your bridge carry a toy car across?",
          ],
        },
      },
      explorer: {
        title: "Ships, silver and a bridge: Hội An's trading days",
        dek: "Four centuries ago, a riverside town in central Vietnam was a meeting point for merchants from across Asia and Europe.",
        body: "From the late 1500s, much of central Vietnam was ruled by the Nguyễn lords, in a realm called Đàng Trong. The Nguyễn wanted trade, so they welcomed foreign merchants to Hội An, a port on the Thu Bồn River close to the sea. Europeans called it Faifo. Every year, seasonal winds called monsoons carried trading ships south from China and Japan, and a few months later the winds turned and blew them home. Portuguese and Dutch traders came too.\n\nJapan's rulers gave their merchant captains permits stamped with a red seal, so these became known as red-seal ships. They brought silver and copper coins, and sailed home with silk, sugar and fragrant agarwood. Many Japanese merchants settled in their own quarter by the river. Tradition says this community built the little covered bridge in the early 1590s, though that date has never been proven. In 1719 Lord Nguyễn Phúc Chu gave the bridge a grand name, Lai Viễn Kiều, often translated as \"bridge of friends from afar\".\n\nThen things changed. In the 1630s Japan closed itself off, and Japanese people were forbidden to go abroad. Those who stayed in Hội An slowly blended into local families. Chinese merchants grew in number and built beautiful assembly halls, meeting houses for people from the same home region. Over time the river silted up, and in the 1800s ships went to Đà Nẵng instead. Hội An was left behind, and that is why its wooden houses and narrow streets survived almost untouched.\n\nIn 1999 UNESCO named Hội An Ancient Town a World Heritage Site. The bridge, with its monkeys at one end and dogs at the other, became the town's symbol. You can even spot it on the 20,000 đồng banknote.",
        keyTakeaways: [
          "Under the Nguyễn lords, Hội An was an international port visited by Japanese, Chinese, Portuguese and Dutch traders.",
          "Tradition says Japanese merchants built the bridge in the 1590s, and in 1719 it was named Lai Viễn Kiều.",
          "Japan's closed-door policy, a silting river and the rise of Đà Nẵng left the old town frozen in time.",
        ],
        didYouKnow:
          "A few gravestones of 17th-century Japanese merchants still stand among the rice fields outside Hội An.",
        quiz: {
          question: "What happened in the 1630s that shrank Hội An's Japanese community?",
          choices: [
            "Japan banned its people from going abroad",
            "A volcano erupted near Hội An",
            "The Thu Bồn River dried up completely",
          ],
          correctIndex: 0,
          explanation:
            "Japan's sakoku orders stopped Japanese ships and people from going abroad, so no newcomers arrived and the community slowly faded into local life.",
        },
        previewQuestion: "How could a small riverside town become a meeting place for traders from across Asia?",
        tryAtHome: {
          title: "Play the monsoon trade game",
          materials: [
            "A large sheet of paper",
            "Pencils or markers",
            "Small objects as trade goods, such as buttons, dried beans and paper clips",
            "A coin",
            "A friend or family member to play with",
          ],
          steps: [
            "Draw a simple sea map with three ports: Hội An, a port in Japan and a port in China. Add arrows for the winter wind blowing south and the summer wind blowing north.",
            "Hand out the goods: the Japan ship gets buttons for silver, the China ship gets beans for silk, and Hội An gets paper clips for sugar and agarwood.",
            "Each turn, flip the coin. Heads, the winter wind blows and ships may only sail toward Hội An. Tails, the summer wind blows and ships may only sail home.",
            "Goods can only be swapped in Hội An. After ten turns, see who has the widest mix of goods, and talk about why a port in the middle was so useful.",
            "Now pretend it is the 1630s and the Japan ship can no longer sail. How does the game change?",
          ],
        },
      },
      adult: {
        title: "Chùa Cầu: the bridge that outlived Hội An's golden age",
        dek: "Built, tradition says, by Japanese merchants and named by a Nguyễn lord, the covered bridge is a record of the port that made Hội An and of the trade that left it.",
        body: "Hội An sits near the mouth of the Thu Bồn River in central Vietnam, in what was Quảng Nam province and became part of Đà Nẵng city when provinces were merged in 2025. From the late 16th century to the 18th it was the chief port of Đàng Trong, the realm of the Nguyễn lords. Locked in a long war with the Trịnh lords in the north, the Nguyễn needed revenue and weapons, and they courted foreign trade. Chinese junks and Japanese ships rode the northeast monsoon into port early in the year and left on the southwest monsoon in summer. Portuguese merchants from Macau and the Dutch East India Company came as well. Europeans knew the town as Faifo.\n\nThe link with Japan was especially strong. From the early 1600s the Tokugawa shogunate licensed overseas voyages with vermilion-seal permits, and Hội An was among the most frequent destinations of these red-seal ships. A Japanese quarter grew along the river. Tradition says its residents built the covered bridge across a small stream around 1593, which would make it older than most of the red-seal trade. No contemporary building record is widely known, so the date is best treated as traditional. The firmer date is 1719, when Lord Nguyễn Phúc Chu visited and named it Lai Viễn Kiều, usually rendered \"bridge of friends from afar\". Locals simply call it Chùa Cầu, the pagoda bridge, because a small temple is built onto one side. The temple is said to be dedicated to Trấn Võ, a Taoist guardian of the north believed to protect against floods and storms.\n\nThe statues are the bridge's best-known riddle: a pair of monkeys at one end and a pair of dogs at the other. A popular explanation is that building began in a year of the Monkey and ended in a year of the Dog. A grander legend tells of Mamazu, a sea monster whose head lay in India and whose tail reached Japan, with its back beneath Hội An. When it thrashed, floods and earthquakes followed, so the bridge was driven into its back like a sword to pin it down. Both are folklore, and they say more about how a town keeps its stories than about who laid the first beam.\n\nThe Japanese chapter closed quickly. Japan's sakoku orders of the 1630s barred Japanese from going abroad or coming home, and the community in Hội An dwindled and married into local families. Chinese merchants filled the gap, joined by more migrants after the fall of the Ming dynasty in 1644, and regional associations from Fujian, Guangdong, Chaozhou and Hainan built the assembly halls that still stand in the old town. The wars of the Tây Sơn period in the late 18th century did heavy damage. By the 19th century the river mouth had silted, ships had grown larger, and trade moved to Đà Nẵng. That decline is why so much survived: no one had the money or the reason to tear down the old shophouses.\n\nUNESCO listed Hội An Ancient Town as World Heritage in 1999 as an exceptionally well-preserved Southeast Asian trading port. The bridge appears on the 20,000 đồng polymer banknote. A major restoration finished in 2024, aimed at rotting timber and weakened structure, drew mixed reactions, with some people saying the bridge now looked too new. That argument, between keeping a monument sound and keeping it looking old, follows every wooden heritage site.",
        keyTakeaways: [
          "From the late 16th to the 18th century, Hội An was Đàng Trong's main international port, drawing Japanese, Chinese and European merchants.",
          "The bridge is traditionally dated to about 1593, while its name, Lai Viễn Kiều, firmly dates from 1719.",
          "Japan's 1630s isolation, Chinese settlement, war and a silting river shaped the town that survives today.",
        ],
        didYouKnow:
          "Hội An's old town floods in most years, and some old houses keep marks on their walls showing how high past floods reached.",
        quiz: {
          question: "Which date linked to the bridge is firmly documented?",
          choices: [
            "1593, when Japanese merchants finished building it",
            "1719, when Lord Nguyễn Phúc Chu named it Lai Viễn Kiều",
            "1635, when the last Japanese ship visited it",
          ],
          correctIndex: 1,
          explanation:
            "Lord Nguyễn Phúc Chu gave the name in 1719. The 1593 building date comes from tradition rather than a known contemporary record.",
        },
        previewQuestion: "How could a town's decline be the reason its old buildings survived?",
      },
      deep_dive: {
        title: "Faifo on the maritime silk road: what digs, wrecks and timbers reveal",
        dek: "Excavations, shipwrecks and centuries of repair show Hội An as one link in a much older chain of ports, and its bridge as a monument that keeps being rebuilt.",
        body: "Hội An's boom makes most sense as one stop on the maritime silk road, the chain of monsoon routes that tied East Asia to Southeast Asia, India and the Indian Ocean. In the late 16th and early 17th centuries, Ming China still banned direct trade with Japan, yet Japan had silver that China wanted and China had silk that Japan wanted. Southeast Asian ports, Hội An among them, became neutral ground where Chinese and Japanese merchants could meet. The historian Li Tana, in Nguyễn Cochinchina (1998), showed how the Nguyễn lords built a southern state partly on this commerce, taxing ships and selling local goods such as agarwood, sugar and raw silk. The Italian Jesuit Cristoforo Borri, who lived in Đàng Trong from around 1618 to 1622, described Faifo as split into a Chinese and a Japanese quarter, each with its own headman, and a trading season that lasted several months a year.\n\nThe estuary was busy long before. The Thu Bồn valley was a heartland of Champa: the sanctuary of Mỹ Sơn lies upstream, and the river mouth was a natural gateway to the sea. Vietnamese writers often call the earlier port Lâm Ấp Phố, after Lâm Ấp, a Chinese-derived name for an early Cham state, though how large and permanent a settlement stood there is still debated. Offshore, the Cù Lao Chàm islands offered fresh water and shelter. Chinese texts of the Tang period name an island stop, Zhanbulao, usually identified with them, and excavations on the islands have found pottery from China and the Islamic world dating to roughly the 9th and 10th centuries. The Nguyễn port grew on a coast with a very long memory of trade.\n\nArchaeology fills gaps the documents leave. Since the 1990s, Vietnamese and Japanese teams have excavated in and around the old town, finding Chinese porcelain, Thai and Vietnamese stoneware, and Japanese Hizen porcelain from the later 17th century, a sign that Japanese goods kept arriving through Chinese and Dutch hands after Japanese sailors stopped coming. At sea, a wreck off Cù Lao Chàm, excavated in the late 1990s, held a huge cargo of Vietnamese ceramics, mostly 15th-century blue-and-white wares from Red River delta kilns such as Chu Đậu. Much of it was sold at auction in 2000 as the \"Hội An Hoard\". The wreck predates the town's heyday, showing that Vietnamese ceramics already moved along these lanes, and its commercial sale became a case study in the tension between salvage and archaeology.\n\nThe bridge itself is harder to read than its legends. It is short, about 18 metres, with a timber body and tiled roof on masonry piers and a temple built onto one side. Its frame and decoration look much like local Vietnamese and Chinese carpentry, and architectural historians generally treat the present structure as the product of repeated repair and rebuilding across several centuries. \"Japanese\" therefore names an origin story and a community rather than a surviving Japanese style. That is not a flaw. Hội An's shophouses show the same layering of Chinese, Japanese and Vietnamese elements, which is part of why UNESCO listed the town in 1999.\n\nConservation began in earnest in the 1980s, when the Polish architect Kazimierz Kwiatkowski championed saving the old town, and Japanese university teams surveyed its houses over many years. Wooden heritage poses a particular problem: timber rots, termites feed, and the town floods most years. The 1994 Nara Document on Authenticity, drafted in Japan, argued that authenticity can lie in traditional materials, craft and form, not only in original fabric, which gives conservators room to replace decayed members with like-for-like work. The bridge's restoration, from late 2022 to 2024, tested that idea in public. It tackled rotten timber and weak supports, and when the bridge reopened some people complained it looked too clean and new. Others replied that fresh wood darkens and that the bridge has been renewed many times before. Mass tourism, rising flood risk and the pressure to keep the town looking \"old\" for visitors keep these questions open.",
        keyTakeaways: [
          "Hội An thrived as neutral ground on the maritime silk road, where Chinese and Japanese merchants could trade when direct trade was banned.",
          "Cham-era ports, finds on Cù Lao Chàm and the Hội An Hoard show the estuary was busy long before the Nguyễn port.",
          "The bridge is a repeatedly rebuilt timber monument, and its 2024 restoration revived old debates about authenticity.",
        ],
        didYouKnow:
          "The Cù Lao Chàm islands off Hội An are still known for edible swiftlet nests, a luxury the region once sold to Chinese buyers.",
        quiz: {
          question: "Why did Hội An suit both Chinese and Japanese merchants in the early 1600s?",
          choices: [
            "It was the only port in Asia with a covered bridge",
            "Japan ruled the port under a treaty with the Nguyễn lords",
            "Ming China banned direct trade with Japan, so they met in neutral Southeast Asian ports",
          ],
          correctIndex: 2,
          explanation:
            "With direct trade between China and Japan banned, ports such as Hội An let Japanese silver and Chinese silk change hands.",
        },
        previewQuestion: "Can a bridge rebuilt many times still be the same bridge?",
        openQuestions: [
          "How large and how permanent was the Cham-era port at the Thu Bồn estuary before Hội An grew?",
          "When was the covered bridge first built, and how much of its present fabric is older than the 19th century?",
          "How should a flood-prone timber town balance repair, tourism and authenticity as climate risks grow?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao phố Hội có một cây cầu của người Nhật?",
        dek: "Giữa phố cổ Hội An có một cây cầu gỗ nhỏ lợp mái ngói, kể lại câu chuyện về những người đi biển từ phương xa tới.",
        body: "Ở phố cổ Hội An, miền Trung nước mình, có một cây cầu gỗ nhỏ xinh, bên trên lợp mái ngói cong cong. Người ta gọi nó là Chùa Cầu, hay cầu Nhật Bản. Hình cây cầu còn được in trên tờ tiền 20.000 đồng nữa đấy.\n\nKhoảng 400 năm trước, Hội An là một bến cảng nhộn nhịp bên dòng sông, gần cửa biển. Những con thuyền gỗ thật to từ Nhật Bản, Trung Quốc, cả từ châu Âu xa xôi, giương buồm cập bến. Các thương nhân đổi cho nhau lụa, bát đĩa, hương liệu và bạc ngay trên những con phố đông vui. Có những người Nhật ở lại Hội An làm nhà, và chuyện kể rằng chính họ đã dựng nên cây cầu này.\n\nMột đầu cầu có hai bức tượng khỉ, đầu kia có hai bức tượng chó. Vì sao lại là khỉ và chó? Chưa ai biết chắc. Một truyền thuyết kể rằng dưới lòng đất có một con thủy quái khổng lồ, mỗi lần nó quẫy mình là đất rung, nước dâng, nên cây cầu được dựng lên như một thanh kiếm ghim nó nằm yên. Về sau, dòng sông bị bùn cát lấp cạn, tàu lớn thôi ghé. Phố nhỏ cứ thế lặng lẽ, giữ gần nguyên dáng xưa cho đến tận hôm nay.",
        keyTakeaways: [
          "Hội An từng là bến cảng tấp nập, có thuyền buôn từ Nhật Bản, Trung Quốc và châu Âu ghé đến.",
          "Chuyện kể rằng thương nhân Nhật Bản đã dựng Chùa Cầu khoảng 400 năm trước.",
          "Một đầu cầu có tượng khỉ, đầu kia có tượng chó.",
        ],
        didYouKnow:
          "Hội An nổi tiếng với những chiếc đèn lồng lụa lung linh. Mỗi tháng một lần, vào dịp gần rằm, phố cổ tắt bớt đèn điện để đèn lồng tỏa sáng.",
        quiz: {
          question: "Hai đầu Chùa Cầu có tượng những con vật nào?",
          choices: ["Voi và hổ", "Cá và chim", "Khỉ và chó"],
          correctIndex: 2,
          explanation:
            "Một đầu cầu có tượng khỉ canh giữ, đầu kia có tượng chó. Đến nay người ta vẫn kể nhiều chuyện khác nhau để giải thích vì sao.",
        },
        previewQuestion: "Đoán xem: vì sao người Nhật lại dựng một cây cầu ở Việt Nam?",
        tryAtHome: {
          title: "Tự làm một cây cầu có mái",
          materials: [
            "Một tờ bìa mỏng hoặc vỏ hộp bánh",
            "Hai chiếc hộp nhỏ hoặc hai chồng sách",
            "Băng dính",
            "Bút sáp hoặc bút dạ",
            "Kéo an toàn và một người lớn giúp sức",
          ],
          steps: [
            "Đặt hai chiếc hộp cách nhau một khoảng, đó là hai bờ sông. Nhờ người lớn cắt một dải bìa đủ dài để gác ngang qua hai hộp. Đó là mặt cầu.",
            "Gấp đôi một miếng bìa khác thành hình mái nhà rồi dán lên trên mặt cầu. Con vẽ thêm ngói và mấy ô cửa sổ nhỏ nhé.",
            "Vẽ một chú khỉ và một chú chó, nhờ người lớn giúp cắt ra, rồi dán mỗi con ở một đầu cầu. Thử xem cầu của con có chở nổi một chiếc ô tô đồ chơi không!",
          ],
        },
      },
      explorer: {
        title: "Thuyền buôn, bạc trắng và một cây cầu: thời vàng son của phố Hội",
        dek: "Bốn thế kỷ trước, một thị trấn ven sông ở miền Trung là nơi gặp gỡ của thương nhân khắp châu Á và châu Âu.",
        body: "Từ cuối thế kỷ 16, phần lớn miền Trung nằm dưới quyền các chúa Nguyễn, vùng đất được gọi là Đàng Trong. Các chúa Nguyễn rất cần buôn bán, nên mở cửa đón thương nhân nước ngoài đến Hội An, một thương cảng bên sông Thu Bồn, sát cửa biển. Người phương Tây gọi nơi này là Faifo. Mỗi năm, gió mùa đông bắc đưa thuyền buôn từ Trung Quốc, Nhật Bản xuôi về phương nam, vài tháng sau gió mùa tây nam lại đẩy thuyền về nước. Thương nhân Bồ Đào Nha và Hà Lan cũng tìm đến.\n\nChính quyền Nhật Bản cấp cho các chủ thuyền một tờ giấy phép đóng dấu son đỏ, nên những con thuyền ấy được gọi là thuyền Châu Ấn. Thuyền Châu Ấn chở đến bạc và tiền đồng, rồi mang về tơ lụa, đường và trầm hương. Nhiều thương nhân Nhật ở lại, lập nên một khu phố Nhật bên sông. Tương truyền chính cộng đồng này đã dựng cây cầu có mái vào đầu thập niên 1590, dù mốc năm ấy chưa từng được chứng minh. Năm 1719, chúa Nguyễn Phúc Chu đặt cho cầu cái tên Lai Viễn Kiều, nghĩa là cây cầu đón bạn từ phương xa.\n\nRồi mọi thứ đổi thay. Thập niên 1630, Nhật Bản đóng cửa với thế giới, cấm người dân ra nước ngoài. Những người Nhật còn ở lại Hội An dần hòa vào các gia đình bản xứ. Người Hoa đến ngày một đông, dựng lên những hội quán lộng lẫy, nơi sinh hoạt chung của những người cùng quê. Lâu dần, sông bị bồi cạn, và đến thế kỷ 19 tàu thuyền chuyển hẳn ra Đà Nẵng. Hội An bị bỏ lại phía sau, và chính vì thế mà những ngôi nhà gỗ, những con phố nhỏ còn gần như nguyên vẹn.\n\nNăm 1999, UNESCO công nhận Đô thị cổ Hội An là Di sản Thế giới. Chùa Cầu, với tượng khỉ ở một đầu và tượng chó ở đầu kia, trở thành biểu tượng của phố Hội. Lần tới ghé Hội An, con thử đứng giữa cầu và tưởng tượng những cánh buồm từ phương xa đang cập bến xem!",
        keyTakeaways: [
          "Dưới thời các chúa Nguyễn, Hội An là thương cảng quốc tế đón thương nhân Nhật, Hoa, Bồ Đào Nha và Hà Lan.",
          "Tương truyền người Nhật dựng cầu vào thập niên 1590, và năm 1719 cầu được đặt tên Lai Viễn Kiều.",
          "Chính sách đóng cửa của Nhật, dòng sông bồi cạn và sự lớn mạnh của Đà Nẵng đã giữ phố cổ đứng yên với thời gian.",
        ],
        didYouKnow:
          "Giữa những cánh đồng lúa ngoài phố Hội vẫn còn vài ngôi mộ của thương nhân Nhật Bản từ thế kỷ 17.",
        quiz: {
          question: "Chuyện gì xảy ra vào thập niên 1630 khiến cộng đồng người Nhật ở Hội An thưa dần?",
          choices: [
            "Nhật Bản cấm người dân ra nước ngoài",
            "Một ngọn núi lửa phun trào gần Hội An",
            "Sông Thu Bồn khô cạn hoàn toàn",
          ],
          correctIndex: 0,
          explanation:
            "Các lệnh tỏa quốc của Nhật chặn thuyền và người Nhật ra nước ngoài, nên không còn người mới sang, và cộng đồng cũ dần hòa vào đời sống địa phương.",
        },
        previewQuestion: "Làm sao một thị trấn nhỏ ven sông lại trở thành nơi gặp gỡ của thương nhân khắp châu Á?",
        tryAtHome: {
          title: "Trò chơi buôn bán theo gió mùa",
          materials: [
            "Một tờ giấy khổ lớn",
            "Bút chì hoặc bút dạ",
            "Vài món nhỏ làm hàng hóa, như cúc áo, hạt đậu khô và kẹp giấy",
            "Một đồng xu",
            "Một bạn chơi hoặc người thân",
          ],
          steps: [
            "Vẽ một tấm bản đồ biển đơn giản với ba bến cảng: Hội An, một cảng ở Nhật Bản và một cảng ở Trung Quốc. Vẽ thêm mũi tên gió mùa đông thổi xuống phía nam và gió mùa hè thổi ngược lên phía bắc.",
            "Chia hàng: thuyền Nhật cầm cúc áo làm bạc, thuyền Hoa cầm hạt đậu làm tơ lụa, còn Hội An giữ kẹp giấy làm đường và trầm hương.",
            "Mỗi lượt, con tung đồng xu. Mặt ngửa là gió mùa đông, thuyền chỉ được đi về phía Hội An. Mặt sấp là gió mùa hè, thuyền chỉ được quay về nước.",
            "Chỉ được đổi hàng khi đã cập bến Hội An. Sau mười lượt, xem ai có nhiều loại hàng nhất, rồi cùng bàn xem vì sao một bến cảng ở giữa lại có ích đến thế.",
            "Giờ hãy giả vờ đang ở thập niên 1630: thuyền Nhật không được ra khơi nữa. Trò chơi thay đổi ra sao?",
          ],
        },
      },
      adult: {
        title: "Chùa Cầu: cây cầu sống lâu hơn thời hoàng kim của phố Hội",
        dek: "Tương truyền do thương nhân Nhật dựng, được một chúa Nguyễn đặt tên, cây cầu có mái là chứng nhân của thương cảng đã làm nên Hội An và của dòng thương mại đã rời bỏ nó.",
        body: "Hội An nằm gần cửa sông Thu Bồn, thuộc tỉnh Quảng Nam cũ, nay là một phần của thành phố Đà Nẵng sau đợt sáp nhập tỉnh thành năm 2025. Từ cuối thế kỷ 16 đến thế kỷ 18, đây là thương cảng chính của Đàng Trong, vùng đất của các chúa Nguyễn. Đang giằng co trong cuộc chiến dài với chúa Trịnh ở Đàng Ngoài, các chúa Nguyễn cần tiền thuế và vũ khí, nên ra sức thu hút thương thuyền ngoại quốc. Thuyền mành Trung Hoa và thuyền buôn Nhật Bản theo gió mùa đông bắc vào cảng hồi đầu năm, rồi theo gió mùa tây nam ra khơi khi hè đến. Thương nhân Bồ Đào Nha từ Ma Cao và Công ty Đông Ấn Hà Lan cũng có mặt. Người châu Âu gọi phố này là Faifo.\n\nMối giao thương với Nhật Bản đặc biệt khăng khít. Từ đầu thế kỷ 17, Mạc phủ Tokugawa cấp giấy phép đóng dấu son cho các chuyến buôn ra nước ngoài, và Hội An thuộc hàng những điểm đến quen thuộc nhất của thuyền Châu Ấn. Một khu phố Nhật mọc lên dọc bờ sông. Tương truyền cư dân nơi đây dựng cây cầu bắc qua một con lạch nhỏ vào khoảng năm 1593, tức là còn sớm hơn phần lớn các chuyến thuyền Châu Ấn. Chưa có văn bản xây dựng cùng thời nào được biết đến rộng rãi, nên mốc năm này nên được hiểu là theo lời truyền. Mốc chắc chắn hơn là năm 1719, khi chúa Nguyễn Phúc Chu ghé Hội An và đặt tên cầu là Lai Viễn Kiều, cây cầu đón bạn từ phương xa. Người dân thì quen gọi là Chùa Cầu, vì một bên cầu có gắn ngôi miếu nhỏ, tương truyền thờ Bắc Đế Trấn Võ, vị thần trấn giữ phương bắc, che chở dân khỏi bão lụt.\n\nBí ẩn nổi tiếng nhất của cầu là bộ tượng: một cặp khỉ ở đầu này, một cặp chó ở đầu kia. Cách giải thích phổ biến là cầu khởi công năm Thân và hoàn thành năm Tuất. Một truyền thuyết kỳ vĩ hơn kể về thủy quái Mamazu, dân gian còn gọi là con Cù, đầu ở Ấn Độ, đuôi tận Nhật Bản, lưng nằm dưới đất Hội An. Mỗi lần nó trở mình là động đất, lũ lụt, nên cây cầu được cắm xuống như một thanh kiếm ghim chặt lưng nó. Cả hai đều là chuyện dân gian, và chúng cho ta biết về cách một thị trấn gìn giữ câu chuyện của mình nhiều hơn là về người đã đặt thanh xà đầu tiên.\n\nChương Nhật Bản khép lại khá nhanh. Các lệnh tỏa quốc của Nhật trong thập niên 1630 cấm người Nhật ra nước ngoài hay trở về, và cộng đồng người Nhật ở Hội An thưa dần, hòa vào các gia đình bản xứ qua hôn nhân. Thương nhân người Hoa lấp vào khoảng trống, rồi đông thêm khi nhà Minh sụp đổ năm 1644. Các bang hội Phúc Kiến, Quảng Đông, Triều Châu, Hải Nam dựng nên những hội quán mà nay vẫn còn trong phố cổ. Chiến tranh thời Tây Sơn cuối thế kỷ 18 gây tàn phá nặng nề. Đến thế kỷ 19, cửa sông bị bồi lấp, tàu thuyền ngày càng lớn, và việc buôn bán dời ra Đà Nẵng. Chính sự sa sút ấy lại giữ được nhiều thứ: chẳng ai có tiền hay có lý do để phá những dãy nhà phố cũ.\n\nNăm 1999, UNESCO ghi danh Đô thị cổ Hội An là Di sản Thế giới, coi đây là một thương cảng Đông Nam Á được bảo tồn đặc biệt tốt. Hình Chùa Cầu được in trên tờ tiền polymer 20.000 đồng. Một đợt trùng tu lớn hoàn thành năm 2024, nhằm xử lý gỗ mục và kết cấu xuống cấp, đã gây nhiều ý kiến trái chiều, có người cho rằng cây cầu giờ trông mới quá. Cuộc giằng co giữa giữ cho di tích vững chãi và giữ cho nó mang dáng cổ kính ấy luôn theo sát mọi công trình gỗ.",
        keyTakeaways: [
          "Từ cuối thế kỷ 16 đến thế kỷ 18, Hội An là thương cảng quốc tế chính của Đàng Trong, thu hút thương nhân Nhật, Hoa và châu Âu.",
          "Theo lời truyền, cầu được dựng khoảng năm 1593, còn cái tên Lai Viễn Kiều chắc chắn có từ năm 1719.",
          "Chính sách tỏa quốc của Nhật, làn sóng người Hoa, chiến tranh và dòng sông bồi cạn đã tạo nên phố cổ còn lại hôm nay.",
        ],
        didYouKnow:
          "Phố cổ Hội An gần như năm nào cũng ngập lụt, và trên tường một số ngôi nhà cổ vẫn còn những vạch đánh dấu mực nước của các trận lũ lớn.",
        quiz: {
          question: "Mốc năm nào gắn với cây cầu được ghi nhận chắc chắn?",
          choices: [
            "1593, khi thương nhân Nhật xây xong cầu",
            "1719, khi chúa Nguyễn Phúc Chu đặt tên cầu là Lai Viễn Kiều",
            "1635, khi chiếc thuyền Nhật cuối cùng ghé cầu",
          ],
          correctIndex: 1,
          explanation:
            "Chúa Nguyễn Phúc Chu đặt tên cầu năm 1719. Còn mốc xây dựng năm 1593 đến từ lời truyền chứ chưa có văn bản cùng thời nào được biết đến.",
        },
        previewQuestion: "Vì sao chính sự sa sút của một thị trấn lại giúp những ngôi nhà cổ còn sống sót?",
      },
      deep_dive: {
        title: "Faifo giữa những luồng gió mùa: khảo cổ, tàu đắm và một cây cầu được dựng lại nhiều lần",
        dek: "Các cuộc khai quật, những con tàu đắm và nhiều thế kỷ tu sửa cho thấy Hội An chỉ là một mắt xích trong chuỗi thương cảng lâu đời hơn nhiều, còn cây cầu là một di tích không ngừng được làm mới.",
        body: "Sự phồn thịnh của Hội An chỉ thật sự sáng rõ khi đặt nó vào con đường tơ lụa trên biển, chuỗi hải trình theo gió mùa nối Đông Á với Đông Nam Á, Ấn Độ và Ấn Độ Dương. Cuối thế kỷ 16, đầu thế kỷ 17, nhà Minh vẫn cấm buôn bán trực tiếp với Nhật Bản, trong khi Nhật có bạc mà Trung Hoa thèm muốn, còn Trung Hoa có tơ lụa mà Nhật đang cần. Các cảng Đông Nam Á, trong đó có Hội An, trở thành vùng đất trung lập, nơi thương nhân Hoa và Nhật có thể gặp nhau. Trong cuốn Nguyễn Cochinchina (1998), sử gia Li Tana cho thấy các chúa Nguyễn đã dựng nên một nhà nước phương nam phần nào nhờ dòng thương mại ấy, bằng cách đánh thuế tàu thuyền và bán các sản vật như trầm hương, đường, tơ sống. Giáo sĩ Dòng Tên người Ý Cristoforo Borri, sống ở Đàng Trong khoảng từ năm 1618 đến 1622, mô tả Faifo chia làm hai khu, một của người Hoa, một của người Nhật, mỗi khu có người đứng đầu riêng, cùng một mùa chợ phiên kéo dài nhiều tháng mỗi năm.\n\nCửa sông này đã nhộn nhịp từ rất lâu trước đó. Lưu vực sông Thu Bồn là một vùng đất cốt lõi của Chăm Pa: thánh địa Mỹ Sơn nằm ở thượng nguồn, còn cửa sông là lối ra biển tự nhiên. Nhiều tác giả Việt Nam gọi bến cảng thời trước ấy là Lâm Ấp Phố, theo tên Lâm Ấp mà sử sách Trung Hoa dùng để gọi một nhà nước Chăm thời sớm, dù quy mô và độ bền lâu của cảng thị này vẫn còn được bàn cãi. Ngoài khơi, quần đảo Cù Lao Chàm cho tàu qua lại nước ngọt và chỗ trú gió. Sách vở Trung Hoa thời Đường nhắc đến một hòn đảo dừng chân tên là Chiêm Bất Lao, thường được xác định chính là Cù Lao Chàm, và các cuộc khai quật trên đảo đã tìm thấy gốm Trung Hoa cùng gốm từ thế giới Hồi giáo, có niên đại đại khái vào thế kỷ 9 và 10. Thương cảng thời chúa Nguyễn mọc lên trên một dải bờ biển đã quen với buôn bán từ rất lâu đời.\n\nKhảo cổ học lấp vào những khoảng trống mà văn bản bỏ sót. Từ thập niên 1990, các nhóm nghiên cứu Việt Nam và Nhật Bản đã khai quật trong và quanh phố cổ, tìm thấy sứ Trung Hoa, đồ gốm Thái Lan và Việt Nam, cả sứ Hizen của Nhật từ nửa sau thế kỷ 17. Điều đó cho thấy hàng Nhật vẫn đến Hội An qua tay thương nhân Hoa và Hà Lan dù thủy thủ Nhật đã thôi ghé. Ngoài biển, một con tàu đắm gần Cù Lao Chàm, được khai quật vào cuối thập niên 1990, chở một khối lượng khổng lồ gốm Việt, phần lớn là gốm hoa lam thế kỷ 15 từ các lò ở đồng bằng sông Hồng như Chu Đậu. Phần lớn số gốm ấy được bán đấu giá năm 2000 dưới cái tên \"Hội An Hoard\", tức kho báu Hội An. Con tàu có trước thời hoàng kim của phố Hội, chứng tỏ gốm Việt đã theo những luồng hải trình này từ sớm, còn cuộc bán đấu giá thương mại trở thành ví dụ điển hình về sự giằng co giữa trục vớt kiếm lời và khảo cổ học.\n\nBản thân cây cầu khó đọc hơn nhiều so với truyền thuyết. Cầu ngắn, dài khoảng 18 mét, thân và khung bằng gỗ, lợp ngói, đặt trên các trụ xây, có ngôi miếu nhỏ gắn một bên. Kết cấu khung và lối trang trí rất gần với nghề mộc Việt và Hoa ở địa phương, và giới sử học kiến trúc nhìn chung xem công trình hiện nay là kết quả của nhiều lần tu sửa, làm lại qua nhiều thế kỷ. Chữ \"Nhật\" vì thế gọi tên một câu chuyện khởi nguồn và một cộng đồng, chứ không phải một phong cách Nhật Bản còn nguyên vẹn. Đó không phải là khuyết điểm. Những dãy nhà phố ở Hội An cũng mang các lớp ảnh hưởng Hoa, Nhật, Việt chồng lên nhau, và đó là một phần lý do UNESCO ghi danh phố cổ năm 1999.\n\nCông cuộc bảo tồn thực sự bắt đầu từ thập niên 1980, khi kiến trúc sư người Ba Lan Kazimierz Kwiatkowski ra sức vận động giữ gìn phố cổ, và các nhóm nghiên cứu từ những trường đại học Nhật Bản đo vẽ nhà cổ suốt nhiều năm liền. Di sản gỗ đặt ra một bài toán riêng: gỗ mục, mối mọt đục khoét, còn phố cổ gần như năm nào cũng ngập. Văn kiện Nara về tính xác thực năm 1994, soạn thảo tại Nhật Bản, cho rằng tính xác thực có thể nằm ở vật liệu, tay nghề và hình thức truyền thống, chứ không chỉ ở từng thớ gỗ nguyên gốc. Nhờ đó người bảo tồn có thể thay những cấu kiện đã mục bằng vật liệu và kỹ thuật tương tự. Đợt trùng tu Chùa Cầu từ cuối năm 2022 đến năm 2024 đã đem ý tưởng ấy ra trước công chúng. Đợt trùng tu xử lý gỗ mục và những phần kết cấu yếu, và khi cầu mở cửa trở lại, có người chê trông quá sạch, quá mới. Người khác nhắc rằng gỗ mới rồi sẽ sẫm màu dần, và cây cầu vốn đã được làm mới nhiều lần. Du lịch đại trà, nguy cơ lũ lụt ngày càng lớn và áp lực phải giữ cho phố cổ \"trông thật cổ\" trước mắt du khách khiến những câu hỏi này vẫn còn bỏ ngỏ.",
        keyTakeaways: [
          "Hội An thịnh vượng nhờ là vùng đất trung lập trên con đường tơ lụa trên biển, nơi thương nhân Hoa và Nhật gặp nhau khi việc buôn bán trực tiếp bị cấm.",
          "Cảng thị thời Chăm Pa, các hiện vật trên Cù Lao Chàm và kho gốm tàu đắm cho thấy cửa sông đã nhộn nhịp từ lâu trước thương cảng thời chúa Nguyễn.",
          "Chùa Cầu là công trình gỗ được dựng lại nhiều lần, và đợt trùng tu năm 2024 khơi lại những tranh luận cũ về tính xác thực.",
        ],
        didYouKnow:
          "Quần đảo Cù Lao Chàm ngoài khơi Hội An đến nay vẫn nổi tiếng với yến sào, món hàng xa xỉ mà vùng này từng bán cho thương nhân Trung Hoa.",
        quiz: {
          question: "Vì sao đầu thế kỷ 17, Hội An lại hợp với cả thương nhân Hoa lẫn thương nhân Nhật?",
          choices: [
            "Đây là cảng duy nhất ở châu Á có cầu lợp mái",
            "Nhật Bản cai quản bến cảng theo một hiệp ước với chúa Nguyễn",
            "Nhà Minh cấm buôn bán trực tiếp với Nhật, nên hai bên gặp nhau ở các cảng trung lập Đông Nam Á",
          ],
          correctIndex: 2,
          explanation:
            "Khi việc buôn bán thẳng giữa Trung Hoa và Nhật Bản bị cấm, những cảng như Hội An trở thành nơi bạc Nhật đổi lấy tơ lụa Trung Hoa.",
        },
        previewQuestion: "Một cây cầu được làm lại nhiều lần thì còn là cây cầu cũ nữa không?",
        openQuestions: [
          "Cảng thị thời Chăm Pa ở cửa sông Thu Bồn rộng lớn và tồn tại lâu dài đến mức nào trước khi Hội An hình thành?",
          "Chùa Cầu được dựng lần đầu khi nào, và bao nhiêu phần của cây cầu hiện nay còn có từ trước thế kỷ 19?",
          "Một phố cổ bằng gỗ thường xuyên ngập lụt nên cân bằng giữa tu sửa, du lịch và tính xác thực ra sao khi rủi ro khí hậu ngày càng tăng?",
        ],
      },
    },
  },
});
