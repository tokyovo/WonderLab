import { defineTopic, svg } from "../define.ts";

export const vietnameseWaterPuppetry = defineTopic({
  slug: "vietnamese-water-puppetry",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="56" cy="42" r="18" fill="#F6C453"/>
     <rect x="0" y="130" width="320" height="70" fill="#2A9D8F"/>
     <path d="M0 158 C60 150 120 164 180 156 C240 148 280 160 320 154 L320 200 L0 200 Z" fill="#355070" opacity="0.5"/>
     <ellipse cx="22" cy="150" rx="18" ry="4" fill="#81B29A"/>
     <ellipse cx="56" cy="176" rx="14" ry="3.5" fill="#81B29A"/>
     <rect x="190" y="134" width="108" height="18" fill="#1D3557" opacity="0.25"/>
     <rect x="184" y="124" width="120" height="10" fill="#6B4F3A"/>
     <rect x="190" y="82" width="6" height="44" fill="#6B4F3A"/>
     <rect x="292" y="82" width="6" height="44" fill="#6B4F3A"/>
     <rect x="196" y="84" width="96" height="40" fill="#E9C46A"/>
     <path d="M204 84 V124 M212 84 V124 M220 84 V124 M228 84 V124 M236 84 V124 M244 84 V124 M252 84 V124 M260 84 V124 M268 84 V124 M276 84 V124 M284 84 V124" stroke="#C9844A" stroke-width="1.4"/>
     <path d="M174 74 Q184 86 196 82 L292 82 Q304 86 314 74 L296 62 L192 62 Z" fill="#C45C4A"/>
     <rect x="212" y="52" width="64" height="12" fill="#8C7A66"/>
     <path d="M196 52 Q204 60 214 56 L274 56 Q284 60 292 52 L276 38 L212 38 Z" fill="#E07A5F"/>
     <path d="M203 33 Q207 38 214 38 L274 38 Q281 38 285 33" stroke="#6B4F3A" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M132 146 L196 138" stroke="#1D3557" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
     <ellipse cx="112" cy="142" rx="22" ry="6" fill="#6B4F3A" opacity="0.4"/>
     <path d="M80 134 Q96 129 112 133 Q128 137 144 132 M70 140 Q90 136 104 140 M124 140 Q140 144 156 139" stroke="#F4F1EA" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M97 106 Q84 98 82 86 M127 106 Q140 98 142 86" stroke="#F4A261" stroke-width="7" stroke-linecap="round" fill="none"/>
     <ellipse cx="112" cy="114" rx="17" ry="19" fill="#F4A261"/>
     <path d="M96 120 Q112 128 128 120 L126 132 L98 132 Z" fill="#E56B6F"/>
     <circle cx="112" cy="84" r="14" fill="#F4A261"/>
     <path d="M106 71 Q112 60 118 71 Z" fill="#2B2D42"/>
     <path d="M104 83 Q107 80 110 83 M114 83 Q117 80 120 83" stroke="#2B2D42" stroke-width="2" stroke-linecap="round" fill="none"/>
     <path d="M105 90 Q112 97 119 90" stroke="#C45C4A" stroke-width="2.4" stroke-linecap="round" fill="none"/>
     <circle cx="102" cy="90" r="2.5" fill="#E56B6F" opacity="0.6"/>
     <circle cx="122" cy="90" r="2.5" fill="#E56B6F" opacity="0.6"/>
     <path d="M34 120 C40 106 56 104 64 112 C56 118 44 122 34 120 Z" fill="#E07A5F"/>
     <path d="M62 112 L72 104 L70 118 Z" fill="#E07A5F"/>
     <circle cx="44" cy="112" r="1.8" fill="#2B2D42"/>
     <path d="M26 132 Q30 124 34 128 M40 132 Q42 126 46 130" stroke="#8FCBEF" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["dong-son-bronze-drums", "why-ice-floats", "why-is-the-ocean-blue"],
  vocabulary: [
    {
      id: "water-puppetry",
      term: { en: "water puppetry (múa rối nước)", vi: "múa rối nước" },
      explanation: {
        en: "A Vietnamese puppet theatre performed on water. Puppeteers hide behind a screen and move wooden puppets across a pond or pool.",
        vi: "Loại hình múa rối của Việt Nam diễn trên mặt nước. Nghệ nhân đứng khuất sau tấm mành, điều khiển những con rối gỗ di chuyển trên mặt ao hay bể nước.",
      },
    },
    {
      id: "water-pavilion",
      term: { en: "water pavilion (thủy đình)", vi: "thủy đình" },
      explanation: {
        en: "The small roofed building in the pond that serves as backstage. A bamboo blind across its front hides the puppeteers.",
        vi: "Ngôi nhà nhỏ có mái dựng giữa ao, dùng làm hậu trường cho buổi diễn. Tấm mành tre buông phía trước che khuất người điều khiển.",
      },
    },
    {
      id: "chu-teu",
      term: { en: "Chú Tễu", vi: "chú Tễu" },
      explanation: {
        en: "The cheerful jester of water puppetry, a plump boy with a tuft of hair who opens the show, jokes with the audience, and pokes fun at village life.",
        vi: "Nhân vật hề vui tính của múa rối nước, một cậu bé bụng tròn để chỏm tóc trên đầu, thường ra mở màn, pha trò với khán giả và bình phẩm chuyện làng quê.",
      },
    },
    {
      id: "lever",
      term: { en: "lever", vi: "đòn bẩy" },
      explanation: {
        en: "A stiff bar that turns around a pivot. Moving one end a little can move the other end a lot, or the other way round.",
        vi: "Một thanh cứng quay quanh một điểm tựa. Dịch một đầu một chút có thể làm đầu kia dịch đi rất nhiều, hoặc ngược lại.",
      },
    },
    {
      id: "buoyancy",
      term: { en: "buoyancy", vi: "lực nổi" },
      explanation: {
        en: "The upward push of water on anything placed in it. It keeps wood afloat and carries much of a water puppet's weight.",
        vi: "Lực nước đẩy ngược lên mọi vật nằm trong nước, còn gọi là lực đẩy Ác-si-mét. Nó giữ cho gỗ nổi và đỡ phần lớn sức nặng của con rối nước.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Water puppets hang from strings worked from above, like marionettes.",
      reality:
        "Nothing hangs from above. Puppeteers stand waist-deep behind a bamboo blind and work each figure from below and behind, using long poles and cords that run under the murky surface.",
    },
    vi: {
      myth: "Con rối nước được treo và giật dây từ phía trên, giống như rối dây.",
      reality:
        "Chẳng có sợi dây nào treo từ trên xuống cả. Nghệ nhân đứng ngâm nước tới thắt lưng sau tấm mành tre, điều khiển từng con rối từ phía dưới và phía sau bằng sào dài và dây kéo chạy ngầm dưới làn nước đục.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where do the puppeteers stand during a water puppet show?",
      choices: [
        "Underwater, holding their breath",
        "On a bridge above the pond, pulling strings",
        "Waist-deep in the water behind a bamboo blind",
      ],
      correctIndex: 2,
      explanation:
        "They stand in the water inside the pavilion, hidden by the blind, and reach the puppets with poles and cords under the surface.",
    },
    vi: {
      question: "Đoán trước: trong buổi diễn múa rối nước, nghệ nhân đứng ở đâu?",
      choices: [
        "Lặn dưới nước và nín thở",
        "Đứng trên cầu phía trên ao để giật dây",
        "Ngâm mình tới thắt lưng sau tấm mành tre",
      ],
      correctIndex: 2,
      explanation:
        "Nghệ nhân đứng dưới nước trong thủy đình, khuất sau tấm mành, và điều khiển con rối bằng sào và dây ngầm dưới mặt nước.",
    },
  },
  coReadPrompts: {
    en: [
      "If you could make a puppet that moves on water, what would it be and what would it do?",
      "Why do you think village puppet guilds kept their tricks secret?",
      "Many scenes show farming and fishing. What everyday job near you would make a good puppet scene?",
    ],
    vi: [
      "Nếu được làm một con rối biết đi trên nước, con sẽ làm con gì, và nó sẽ làm gì?",
      "Theo con, vì sao các phường rối ngày xưa lại giữ kín bí quyết của mình?",
      "Nhiều tích trò kể chuyện cày cấy, đánh cá. Quanh nhà mình có công việc thường ngày nào hợp để dựng thành một tích trò không?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does Vietnamese water puppetry hide its mechanics underwater?",
        dek: "Puppeteers hide behind a bamboo blind and move the puppets with poles and strings under cloudy pond water.",
        body: "In villages in northern Vietnam, some puppet shows happen on a pond. Wooden farmers plough rice fields, ducks paddle, fish leap, and a dragon sprays water into the air. The puppets seem to move all by themselves. This is múa rối nước, Vietnamese water puppetry, and people have loved it for hundreds of years.\n\nThe secret hides behind a bamboo blind at the front of a little house in the pond. There, the puppeteers stand in water up to their waists. They hold long poles and strings that reach under the water to each puppet. The pond water is brown and cloudy, so from the bank you cannot see the poles at all. You only see the puppets gliding and splashing on top.\n\nThe puppets are carved from fig wood, which is light and floats, then painted with shiny lacquer to keep water out. The star of many shows is Chú Tễu, a cheeky, round-bellied boy who tells jokes and introduces each scene. Next time you watch, look for the ripples. They are clues to the hidden poles!",
        keyTakeaways: [
          "Water puppet shows happen on a pond, with the water as the stage.",
          "Puppeteers hide behind a bamboo blind and move puppets with poles and strings under the water.",
          "Cloudy water hides the poles, so the puppets seem to move by themselves.",
        ],
        didYouKnow:
          "During a show, puppeteers may stand in the water for an hour or more, even on chilly spring days.",
        quiz: {
          question: "Why can't the audience see the poles that move the puppets?",
          choices: [
            "The cloudy pond water hides them",
            "The poles are made of glass",
            "The poles are painted with stars",
          ],
          correctIndex: 0,
          explanation:
            "Pond water is full of mud and tiny living things, so light cannot get far into it, and the poles stay hidden.",
        },
        previewQuestion: "Guess: where do the puppeteers stand during the show?",
        tryAtHome: {
          title: "Make a floating puppet with a secret stick",
          materials: [
            "A large bowl or washing-up tub",
            "Water and a few spoonfuls of milk",
            "A plastic bottle cap",
            "A small paper figure and some tape",
            "A drinking straw",
          ],
          steps: [
            "With a grown-up, fill the tub with water and stir in the milk until the water looks cloudy.",
            "Tape the paper figure on top of the bottle cap so it stands up, then float the cap on the water.",
            "Slide the straw under the water and gently push the cap along from below. Keep the straw under the surface.",
            "Ask someone to watch from the side of the tub. Can they see the straw? Now try again in clear water.",
          ],
        },
      },
      explorer: {
        title: "Behind the bamboo blind of a water puppet stage",
        dek: "Long poles, hidden cords, light fig wood, and murky water work together so wooden puppets seem to swim and dance on their own.",
        body: "Múa rối nước grew up in the rice-farming villages of the Red River Delta in northern Vietnam. A stone stele from 1121 at Đọi pagoda in Hà Nam (now part of Ninh Bình) is often cited as the oldest written record of a show on water, so the art is probably at least 900 years old, and perhaps older. Villagers performed in their own ponds at festivals, especially in spring. In the pond stands a small pavilion called a thủy đình, with a bamboo blind across its front.\n\nBehind that blind, puppeteers stand waist-deep in the water. Each puppet sits on a floating base, fixed to a long bamboo pole or tied to cords that run under the surface. A pole works as a lever: a small twist of the puppeteer's hands makes a puppet several metres away swing through a wide arc. Cords looped around posts in the pond bed let a puppet glide forward, spin, or come back. Strings inside the puppets move arms and heads, so a fisherman can cast his net and a dragon can raise its head and spout water.\n\nThe trick works because the water is not clear. Pond water is full of silt and tiny algae that scatter light, so you cannot see far into it. The audience watches from the banks at a low angle, where the surface reflects light almost like a mirror, and ripples blur the view even more. The puppets are carved from light fig wood and coated in lacquer to keep water out. Chú Tễu often opens the show, while musicians play drums, flutes, and fiddles and sing chèo melodies.",
        keyTakeaways: [
          "Puppeteers stand behind a bamboo blind and work puppets with poles and cords under the water.",
          "A long pole acts as a lever, turning small hand moves into big puppet moves.",
          "Muddy water, a low viewing angle, and ripples hide everything below the surface.",
        ],
        didYouKnow:
          "Old puppet guilds often made members swear to keep their techniques secret. According to many accounts, some would not teach daughters, who might marry into another village and take the secrets with them.",
        quiz: {
          question: "What does a long control pole act as?",
          choices: [
            "A pump that pushes water",
            "A magnet hidden under the stage",
            "A lever that turns small hand moves into big puppet moves",
          ],
          correctIndex: 2,
          explanation:
            "The pole pivots in the puppeteer's hands, so a small movement at one end becomes a much larger sweep at the puppet's end.",
        },
        previewQuestion: "How can a puppet move several metres away from the person controlling it?",
        tryAtHome: {
          title: "Make a spoon vanish under a mirror of water",
          materials: [
            "A baking tray or a wide, shallow dish",
            "Water with a splash of milk stirred in",
            "A metal spoon",
          ],
          steps: [
            "Put the tray on a table, lay the spoon in the bottom, and pour in cloudy water until the spoon is covered.",
            "Look straight down at the tray. You can probably still make out the spoon's shape.",
            "Slowly lower your head until your eyes are only a little above the tray, then look across the water. The surface shines like a mirror and the spoon fades away.",
            "Water puppet audiences watch from the banks at a low angle like this, which helps keep the poles out of sight.",
          ],
        },
      },
      adult: {
        title: "How Vietnam's water puppets fool the eye",
        dek: "A centuries-old village art of the Red River Delta uses levers, cords, buoyant wood, and murky water to make wooden figures seem alive.",
        body: "Múa rối nước, water puppetry, grew up in the rice-farming villages of the Red River Delta. No one knows exactly when it began. The written source most often cited is a stele dated 1121 at Long Đọi pagoda in Hà Nam (now part of Ninh Bình), from the Lý dynasty, which describes a festive show on water held for the king. Historians generally read it as a sign that some form of the art existed by then, and it may be older. For centuries, village guilds performed in their own ponds, often at spring festivals when farm work was lighter. The guilds of Đào Thục near Hà Nội and Nguyên Xá in Thái Bình (now part of Hưng Yên) are among the best known, and guilds guarded their methods closely.\n\nThe stage is the water. A small pavilion, the thủy đình, stands in the pond with a bamboo blind across its front, and puppeteers stand waist-deep behind it. Puppets are usually carved from fig wood (gỗ sung), which is light and easy to carve, then lacquered and painted to keep water out. Each figure rides on a submerged base. In the pole system, a long bamboo pole is fixed to the base, and strings along the pole work the figure's joints. In the string system, cords run around stakes set in the pond bed, so a puppeteer can pull a figure forward, turn it, or draw it back from a distance.\n\nPhysics does the hiding. Buoyancy carries much of the load, so the puppeteer mostly steers rather than lifts. The pole is a lever: the hands sit close together near one end, so a small movement there becomes a wide sweep at the puppet, at the cost of more effort. Water damps the motion and turns jerky pushes into glides. Pond water is thick with silt and algae that scatter and absorb light, and spectators look across the surface at a low angle, where much of the light is reflected. The blind works because the pavilion is shaded while the audience sits in daylight, so performers can see out but onlookers cannot see in.\n\nA show is a string of short scenes: ploughing and transplanting rice, fishing, herding ducks, boat races, dragon and phoenix dances, and legends such as Lê Lợi returning his magic sword to the golden turtle of Hoàn Kiếm Lake. Chú Tễu introduces the scenes and teases the crowd, while a small band of drums, gongs, bamboo flutes, the đàn bầu, and fiddles plays alongside singers in the style of chèo, the delta's folk theatre. Today the Thăng Long Water Puppet Theatre in Hà Nội performs in an indoor pool, and village troupes still play outdoors at festivals.",
        keyTakeaways: [
          "Water puppetry is a Red River Delta village art, with its earliest written trace commonly dated to 1121.",
          "Poles work as levers and cords run around underwater stakes, so puppeteers steer figures from behind a blind.",
          "Murky water, low viewing angles, and surface reflection hide the machinery.",
        ],
        didYouKnow:
          "Some dragon scenes add fireworks, so the puppets breathe sparks and smoke while spraying water across the pond.",
        quiz: {
          question: "Why can spectators on the bank rarely see the rods under the water?",
          choices: [
            "The rods are painted the same colour as the sky",
            "Murky water and strong surface reflection at low viewing angles hide them",
            "The rods are pulled out of the water between scenes",
          ],
          correctIndex: 1,
          explanation:
            "Silt and algae block the view into the water, and at a shallow angle the surface reflects much of the light, like a mirror.",
        },
        previewQuestion: "What physics turns a village pond into a stage that hides its machinery?",
      },
      deep_dive: {
        title: "Levers, buoyancy, and turbid water: the engineering of múa rối nước",
        dek: "Water puppetry combines lever mechanics, flotation, drag, and optics, while its early history rests on a few sources that scholars read in different ways.",
        body: "The early history of múa rối nước rests on thin evidence. The key source is the inscription on the Sùng Thiện Diên Linh stele at Long Đọi Sơn pagoda in Hà Nam (now part of Ninh Bình province), dated 1121 under the Lý king Lý Nhân Tông. Among other scenes, it describes a golden turtle rising from the water with mountains on its back during a celebration for the king. Many Vietnamese historians read this as water puppetry or a close ancestor of it. Others note that the text could also describe a broader court spectacle with floating mechanical scenery. Chinese records of roughly the same era also mention water puppets, and how the traditions relate is unclear. The art became a village practice of the Red River Delta, carried by guilds (phường rối) that bound members by oath to keep their methods secret. That secrecy helps explain why techniques differ from village to village and why written records are patchy. Founding dates claimed for guilds such as Đào Thục and Nguyên Xá come from village tradition and are hard to check.\n\nMechanically, each puppet is a floating body. Fig wood is light, and the figure stands on a submerged base whose displaced water carries much of the weight, so the controls mainly steer and stabilise. When a puppeteer grips a bamboo pole several metres long with both hands near its rear end, the back hand acts as the pivot and the front hand pushes, so the puppet end sweeps a far larger arc than the hands. That makes it a third-class lever, which gains distance and speed at the cost of force. Every push must also overcome drag, which grows roughly with the square of speed, so quick moves cost much more effort than slow ones. Drag also damps wobbles, which suits the gliding style audiences know. In the string (dây) system, cords pass around stakes driven into the pond bed. The stakes act like fixed pulleys that redirect the pull, so a puppeteer behind the blind can draw a figure across the stage or turn it with no rod showing at all. Inside the figures, more cords and wooden joints move arms, heads, and tails.\n\nThe visual concealment has three layers. The first is turbidity. Silt and phytoplankton scatter and absorb light, and in a typical village pond you may see only a few tens of centimetres down, so a rod just below the surface returns too little contrast to notice. The second is reflection. A water surface reflects about 2 percent of light when you look straight down, but the share climbs steeply at grazing angles, to around a third when your line of sight is 10 degrees above the surface. Spectators on a bank see bright sky reflected over dark, murky water, and ripples from the action break up the image further. The third layer is the blind. The pavilion is shaded and the audience sits in daylight. Light from the bright side passes in, but little comes back out of the dark side, the same reason you cannot see through a net curtain into a dim room by day.\n\nIndoor theatres such as the Thăng Long Water Puppet Theatre in Hà Nội swap sunlight and pond mud for stage lighting and a dark pool, and the illusion still holds. That suggests it depends on controlling light and viewing angle rather than on any particular pond. Open questions remain about the art's true age, its links to water spectacles elsewhere in East Asia, and how much village repertoires changed in the 20th century as troupes moved indoors and toured abroad.",
        keyTakeaways: [
          "The 1121 Long Đọi stele is the usual earliest written evidence, but what exactly it describes is read in different ways.",
          "Poles act as third-class levers, and cords run around underwater stakes like fixed pulleys.",
          "Turbidity, grazing-angle reflection, and a shaded blind together hide the puppeteers and their machinery.",
        ],
        didYouKnow:
          "The name Tễu is often linked to tếu, a Vietnamese word for joking, though no one can say for certain where the name comes from.",
        quiz: {
          question: "In the string system, what do the stakes in the pond bed do?",
          choices: [
            "They redirect the pull of the cords, like fixed pulleys",
            "They pump air into hollow puppets",
            "They hold the bamboo blind upright",
          ],
          correctIndex: 0,
          explanation:
            "Cords looped around fixed stakes change the direction of the pull, so a puppeteer behind the blind can draw a figure across the stage.",
        },
        previewQuestion: "Which parts of the illusion come from mechanics, and which from optics?",
        openQuestions: [
          "How old is water puppetry, and does the 1121 inscription describe puppets or a wider court spectacle on water?",
          "How is Vietnamese water puppetry related to the water puppet shows mentioned in Chinese records of the same era?",
          "How have indoor pools and touring stages changed the techniques and scenes that village guilds once kept secret?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Múa rối nước giấu bộ máy điều khiển dưới nước bằng cách nào?",
        dek: "Nghệ nhân nấp sau tấm mành tre, dùng sào và dây luồn dưới làn nước ao đục để điều khiển con rối.",
        body: "Ở nhiều làng quê miền Bắc, có những buổi múa rối diễn ngay trên mặt ao. Chú nông dân bằng gỗ cày ruộng, đàn vịt bơi lội, cá nhảy lên khỏi mặt nước, còn rồng thì phun nước lên trời. Trống, sáo rộn ràng, và con rối nào cũng như tự mình cử động. Đó là múa rối nước, môn nghệ thuật mà ông bà ta đã yêu thích từ hàng trăm năm nay.\n\nBí mật nằm sau tấm mành tre treo trước một ngôi nhà nhỏ giữa ao, gọi là thủy đình. Sau tấm mành, các nghệ nhân đứng ngâm mình trong nước tới thắt lưng. Họ cầm những cây sào dài và những sợi dây luồn dưới mặt nước, nối tới từng con rối. Nước ao đục ngầu, nên người ngồi trên bờ chẳng thấy cây sào nào cả. Mình chỉ thấy con rối lướt đi, quẫy nước tung tóe.\n\nCon rối được tạc từ gỗ cây sung, một loại gỗ nhẹ, thả xuống nước là nổi. Sau đó người ta phủ lên một lớp sơn bóng để nước không ngấm vào. Nhân vật được các bạn nhỏ yêu nhất là chú Tễu, bụng tròn, miệng cười toe, hay pha trò và giới thiệu từng tiết mục. Lần tới xem múa rối nước, con hãy để ý những gợn sóng nhé. Đó là manh mối của những cây sào giấu kín đấy!",
        keyTakeaways: [
          "Múa rối nước diễn trên mặt ao, lấy mặt nước làm sân khấu.",
          "Nghệ nhân nấp sau mành tre, điều khiển con rối bằng sào và dây giấu dưới nước.",
          "Nước đục che kín cây sào, nên con rối như tự mình cử động.",
        ],
        didYouKnow:
          "Trong một buổi diễn, nghệ nhân có thể phải đứng dưới nước cả tiếng đồng hồ, kể cả vào những ngày xuân còn se lạnh.",
        quiz: {
          question: "Vì sao khán giả không nhìn thấy cây sào điều khiển con rối?",
          choices: [
            "Vì nước ao đục đã che mất",
            "Vì cây sào làm bằng thủy tinh",
            "Vì cây sào được sơn hình ngôi sao",
          ],
          correctIndex: 0,
          explanation:
            "Nước ao có nhiều bùn đất và sinh vật nhỏ li ti, ánh sáng không xuyên sâu được, nên cây sào dưới nước bị che kín.",
        },
        previewQuestion: "Đoán xem: trong lúc biểu diễn, nghệ nhân múa rối đứng ở đâu?",
        tryAtHome: {
          title: "Làm con rối nổi với cây que bí mật",
          materials: [
            "Một cái chậu to",
            "Nước và vài thìa sữa",
            "Một cái nắp chai nhựa",
            "Một hình nhân nhỏ cắt bằng giấy và ít băng dính",
            "Một chiếc ống hút",
          ],
          steps: [
            "Nhờ người lớn đổ nước vào chậu, rồi khuấy vài thìa sữa cho nước đục.",
            "Dán hình nhân giấy lên nắp chai cho nó đứng thẳng, rồi thả nắp chai nổi trên mặt nước.",
            "Luồn ống hút xuống dưới mặt nước, khẽ đẩy nắp chai đi từ bên dưới. Nhớ giữ ống hút chìm dưới nước nhé.",
            "Nhờ ai đó nhìn từ cạnh chậu. Họ có thấy ống hút không? Thử lại với nước trong xem sao.",
          ],
        },
      },
      explorer: {
        title: "Sau tấm mành tre của sân khấu rối nước",
        dek: "Sào dài, dây ngầm, gỗ sung nhẹ và nước ao đục cùng phối hợp để những con rối gỗ như tự bơi, tự múa.",
        body: "Múa rối nước lớn lên giữa những làng trồng lúa ở đồng bằng sông Hồng. Tấm bia năm 1121 ở chùa Đọi, Hà Nam (nay thuộc tỉnh Ninh Bình), thường được nhắc tới như ghi chép cổ nhất về một buổi diễn trên mặt nước, nên môn nghệ thuật này có lẽ đã có ít nhất khoảng 900 năm, thậm chí còn lâu hơn. Ngày xưa, dân làng diễn ngay trên ao làng vào dịp lễ hội, nhất là mùa xuân. Giữa ao dựng một ngôi nhà nhỏ gọi là thủy đình, phía trước buông một tấm mành tre.\n\nSau tấm mành, nghệ nhân đứng ngâm nửa người dưới nước. Mỗi con rối đứng trên một cái bệ nổi, gắn với một cây sào tre dài hoặc buộc vào những sợi dây chạy ngầm dưới mặt nước. Cây sào hoạt động như một đòn bẩy: tay nghệ nhân chỉ xoay nhẹ, con rối cách đó mấy mét đã lượn một vòng rộng. Dây vòng qua những chiếc cọc cắm dưới đáy ao giúp con rối tiến lên, xoay tròn hay lùi lại. Bên trong con rối còn có dây nhỏ làm cử động tay và đầu, nhờ thế chú ngư dân quăng được lưới, còn con rồng ngẩng đầu phun nước.\n\nMẹo giấu máy thành công vì nước không hề trong. Nước ao chứa phù sa và tảo li ti làm ánh sáng tán xạ, nên mắt không nhìn sâu xuống được. Khán giả ngồi trên bờ nhìn mặt nước ở góc thấp, mà ở góc ấy mặt nước phản chiếu ánh sáng gần như một tấm gương, còn sóng gợn làm hình ảnh nhòe thêm. Con rối tạc từ gỗ sung nhẹ, phủ sơn ta để nước không ngấm vào. Mở màn thường là chú Tễu, trong tiếng trống, tiếng sáo, tiếng đàn và những làn điệu chèo.",
        keyTakeaways: [
          "Nghệ nhân đứng sau mành tre, điều khiển con rối bằng sào và dây chạy ngầm dưới nước.",
          "Cây sào dài là một đòn bẩy, biến cử động nhỏ của tay thành chuyển động lớn của con rối.",
          "Nước đục, góc nhìn thấp và sóng gợn giấu kín mọi thứ dưới mặt nước.",
        ],
        didYouKnow:
          "Ở các phường rối xưa, người trong phường thường phải thề giữ kín nghề. Theo nhiều lời kể, có nơi còn không truyền nghề cho con gái, vì sợ con gái lấy chồng làng khác sẽ mang bí quyết đi theo.",
        quiz: {
          question: "Cây sào điều khiển dài hoạt động như cái gì?",
          choices: [
            "Một cái bơm đẩy nước",
            "Một thỏi nam châm giấu dưới sân khấu",
            "Một đòn bẩy, biến cử động nhỏ của tay thành chuyển động lớn của con rối",
          ],
          correctIndex: 2,
          explanation:
            "Cây sào xoay quanh điểm tựa trong tay nghệ nhân, nên một cử động nhỏ ở đầu này thành một đường quét rộng hơn nhiều ở đầu gắn con rối.",
        },
        previewQuestion: "Làm sao con rối cử động được khi người điều khiển đứng cách xa mấy mét?",
        tryAtHome: {
          title: "Làm chiếc thìa biến mất dưới tấm gương nước",
          materials: [
            "Một khay nướng bánh hoặc một cái đĩa rộng, nông lòng",
            "Nước pha một chút sữa",
            "Một chiếc thìa kim loại",
          ],
          steps: [
            "Đặt khay lên bàn, cho chiếc thìa vào đáy khay rồi đổ nước đục vào cho ngập thìa.",
            "Nhìn thẳng từ trên xuống. Con có thể vẫn thấy lờ mờ hình chiếc thìa.",
            "Từ từ hạ thấp đầu cho tới khi mắt chỉ cao hơn mặt khay một chút, rồi nhìn xiên qua mặt nước. Mặt nước sáng lên như gương, chiếc thìa mờ hẳn đi.",
            "Khán giả xem rối nước cũng nhìn từ bờ ao ở góc thấp như thế, nên càng khó thấy sào và dây.",
          ],
        },
      },
      adult: {
        title: "Con rối nước đánh lừa mắt người xem như thế nào?",
        dek: "Môn nghệ thuật làng quê nhiều thế kỷ của đồng bằng sông Hồng dùng đòn bẩy, dây kéo, gỗ nổi và nước đục để thổi hồn vào những hình nhân bằng gỗ.",
        body: "Múa rối nước lớn lên từ những làng trồng lúa ở đồng bằng sông Hồng. Không ai biết chắc nó ra đời từ bao giờ. Nguồn tư liệu hay được dẫn nhất là tấm bia năm 1121 ở chùa Long Đọi, Hà Nam (nay thuộc Ninh Bình), dựng dưới thời Lý, ghi lại một buổi biểu diễn trên mặt nước mừng nhà vua. Giới sử học thường xem đó là dấu hiệu cho thấy một hình thức múa rối nước đã có từ thời ấy, và có thể còn sớm hơn. Suốt nhiều thế kỷ, các phường rối diễn ngay trên ao làng mình, thường vào hội xuân khi việc đồng áng đã vãn. Phường rối Đào Thục ở ngoại thành Hà Nội và Nguyên Xá ở Thái Bình (nay thuộc Hưng Yên) là những cái tên nổi tiếng, và phường nào cũng giữ nghề rất kín.\n\nSân khấu chính là mặt nước. Giữa ao dựng một thủy đình nhỏ, phía trước buông mành tre, và nghệ nhân đứng ngâm nước tới thắt lưng sau tấm mành. Con rối thường được tạc từ gỗ sung, nhẹ và dễ đục đẽo, rồi phủ sơn ta, vẽ màu để chống nước. Mỗi con rối đứng trên một cái bệ chìm dưới nước. Với máy sào, một cây sào tre dài gắn vào bệ, và dây chạy dọc sào làm cử động các khớp của con rối. Với máy dây, dây kéo vòng qua những chiếc cọc cắm dưới đáy ao, nhờ đó nghệ nhân đứng xa vẫn kéo được con rối tiến lên, xoay mình hay lùi lại.\n\nPhần che giấu là việc của vật lý. Lực nổi của nước đỡ phần lớn sức nặng, nên nghệ nhân chủ yếu lái con rối chứ không phải nhấc nó lên. Cây sào là một đòn bẩy: hai tay đặt gần nhau ở một đầu, nên tay chỉ xê dịch chút ít mà con rối đã lướt một đường dài, đổi lại phải tốn sức hơn. Nước hãm bớt chuyển động, biến những cú đẩy giật cục thành những đường lướt êm. Nước ao chứa nhiều phù sa và tảo làm ánh sáng bị tán xạ và hấp thụ, còn khán giả trên bờ nhìn mặt nước ở góc thấp, nơi phần lớn ánh sáng bị phản xạ lại. Tấm mành che được người diễn vì trong thủy đình thì râm còn ngoài trời thì sáng: người bên trong nhìn ra rõ, người bên ngoài nhìn vào chẳng thấy gì.\n\nMột buổi diễn gồm nhiều tích trò ngắn: cày cấy, đánh cá, chăn vịt, đua thuyền, múa rồng, múa phượng, và những truyền thuyết như Lê Lợi trả gươm cho rùa vàng ở hồ Hoàn Kiếm. Chú Tễu ra giới thiệu từng trò và trêu chọc khán giả, còn dàn nhạc nhỏ với trống, chiêng, sáo trúc, đàn bầu, đàn nhị đệm theo những giọng hát làn điệu chèo, loại hình sân khấu dân gian của vùng đồng bằng. Ngày nay, Nhà hát Múa rối Thăng Long ở Hà Nội biểu diễn trong một bể nước trong nhà, còn các phường rối làng vẫn diễn ngoài trời mỗi mùa lễ hội.",
        keyTakeaways: [
          "Múa rối nước là nghệ thuật làng quê đồng bằng sông Hồng, với dấu vết thành văn sớm nhất thường được xác định vào năm 1121.",
          "Sào là đòn bẩy, còn dây kéo vòng qua cọc ngầm dưới nước, nên nghệ nhân lái được con rối từ sau tấm mành.",
          "Nước đục, góc nhìn thấp và sự phản chiếu trên mặt nước giấu kín bộ máy điều khiển.",
        ],
        didYouKnow:
          "Một số tích trò múa rồng có cả pháo hoa, nên rồng vừa phun lửa, nhả khói vừa phun nước khắp mặt ao.",
        quiz: {
          question: "Vì sao khán giả trên bờ hầu như không thấy được sào dưới nước?",
          choices: [
            "Vì sào được sơn cùng màu với bầu trời",
            "Vì nước đục và mặt nước phản chiếu mạnh khi nhìn ở góc thấp",
            "Vì sào được rút khỏi nước sau mỗi tích trò",
          ],
          correctIndex: 1,
          explanation:
            "Phù sa và tảo chắn tầm nhìn xuống nước, còn khi nhìn xiên, mặt nước phản chiếu phần lớn ánh sáng như một tấm gương.",
        },
        previewQuestion: "Vật lý nào biến một cái ao làng thành sân khấu giấu kín bộ máy của mình?",
      },
      deep_dive: {
        title: "Đòn bẩy, lực nổi và nước đục: kỹ thuật đằng sau múa rối nước",
        dek: "Múa rối nước kết hợp cơ học đòn bẩy, sức nổi, lực cản và quang học, còn lịch sử buổi đầu của nó chỉ dựa trên vài nguồn tư liệu mà giới nghiên cứu đọc theo những cách khác nhau.",
        body: "Lịch sử buổi đầu của múa rối nước dựa trên rất ít bằng chứng. Nguồn quan trọng nhất là văn bia Sùng Thiện Diên Linh ở chùa Long Đọi Sơn, Hà Nam (nay thuộc tỉnh Ninh Bình), dựng năm 1121 dưới triều vua Lý Nhân Tông. Bài văn bia tả nhiều cảnh, trong đó có cảnh rùa vàng đội núi nổi lên mặt nước trong một dịp lễ mừng nhà vua. Nhiều nhà sử học Việt Nam xem đó là múa rối nước hoặc một tiền thân gần gũi. Một số người khác lưu ý rằng đoạn văn cũng có thể tả một màn trình diễn cung đình rộng hơn, với những mô hình cảnh trí nổi trên nước. Thư tịch Trung Hoa cùng thời cũng có nhắc tới rối nước, và mối liên hệ giữa các truyền thống này đến nay vẫn chưa rõ. Điều chắc chắn là múa rối nước đã trở thành sinh hoạt của làng quê đồng bằng sông Hồng, được gìn giữ bởi các phường rối, nơi người vào phường phải thề giữ kín nghề. Lối giữ nghề kín kẽ ấy giải thích vì sao kỹ thuật mỗi làng một khác, và vì sao tư liệu thành văn còn thưa thớt. Niên đại ra đời mà các phường như Đào Thục hay Nguyên Xá kể lại phần lớn dựa vào truyền ngôn trong làng, rất khó kiểm chứng.\n\nVề mặt cơ học, mỗi con rối là một vật nổi. Gỗ sung nhẹ, con rối lại đứng trên một cái bệ chìm, phần nước bị bệ chiếm chỗ tạo ra lực nổi đỡ phần lớn trọng lượng, nên việc của bộ máy chủ yếu là lái và giữ thăng bằng. Khi nghệ nhân nắm cây sào tre dài vài mét bằng cả hai tay ở gần đầu sau, tay sau đóng vai điểm tựa còn tay trước đẩy, nên đầu sào gắn con rối quét một cung lớn hơn nhiều so với tay. Đó là đòn bẩy loại ba: được lợi về quãng đường và tốc độ, thiệt về lực. Mỗi cú đẩy còn phải thắng lực cản của nước, mà lực cản tăng xấp xỉ theo bình phương vận tốc, nên động tác nhanh tốn sức hơn hẳn động tác chậm. Lực cản cũng dập bớt những rung lắc, hợp với lối lướt êm quen thuộc của rối nước. Với máy dây, dây kéo vòng qua những chiếc cọc đóng dưới đáy ao. Cọc hoạt động như ròng rọc cố định, đổi hướng lực kéo, nên nghệ nhân sau mành có thể kéo con rối băng ra giữa sân khấu hay xoay nó lại mà không lộ một cây sào nào. Bên trong con rối, những sợi dây và khớp gỗ khác làm cử động tay, đầu và đuôi.\n\nPhần che mắt khán giả có ba lớp. Lớp thứ nhất là độ đục. Phù sa và tảo phù du tán xạ, hấp thụ ánh sáng, nên ở một ao làng bình thường mắt có khi chỉ nhìn xuống được vài chục phân, và cây sào nằm ngay dưới mặt nước không đủ tương phản để nhận ra. Lớp thứ hai là sự phản xạ. Nhìn thẳng từ trên xuống, mặt nước chỉ phản xạ khoảng 2 phần trăm ánh sáng, nhưng tỉ lệ ấy tăng vọt khi nhìn xiên, lên chừng một phần ba khi tầm mắt chỉ cao hơn mặt nước 10 độ. Khán giả trên bờ thấy bầu trời sáng phản chiếu đè lên khối nước tối và đục, còn sóng gợn từ các tích trò làm ánh phản chiếu vỡ vụn thêm. Lớp thứ ba là tấm mành. Trong thủy đình thì râm, còn khán giả ngồi giữa ánh sáng ban ngày. Ánh sáng từ phía sáng lọt vào trong, nhưng từ phía tối hắt ra rất ít, cũng như ban ngày ta không nhìn xuyên tấm rèm voan vào một căn phòng tối.\n\nCác nhà hát trong nhà như Nhà hát Múa rối Thăng Long ở Hà Nội thay ánh mặt trời và bùn ao bằng đèn sân khấu và một bể nước tối màu, vậy mà ảo giác vẫn trọn vẹn. Điều đó cho thấy bí quyết nằm ở việc làm chủ ánh sáng và góc nhìn, chứ không phụ thuộc vào một cái ao cụ thể nào. Vẫn còn những câu hỏi bỏ ngỏ: múa rối nước thật sự bao nhiêu tuổi, nó liên hệ thế nào với các màn trình diễn trên nước ở những nơi khác tại Đông Á, và các tích trò của làng đã đổi thay đến đâu trong thế kỷ 20, khi các đoàn rối vào nhà hát và đi lưu diễn nước ngoài.",
        keyTakeaways: [
          "Văn bia Long Đọi năm 1121 thường được xem là bằng chứng thành văn sớm nhất, nhưng nó tả chính xác điều gì thì vẫn có nhiều cách hiểu.",
          "Sào là đòn bẩy loại ba, còn dây kéo vòng qua cọc ngầm dưới nước như ròng rọc cố định.",
          "Độ đục, sự phản xạ khi nhìn xiên và tấm mành trong bóng râm cùng nhau giấu kín người diễn lẫn bộ máy.",
        ],
        didYouKnow:
          "Cái tên Tễu thường được gắn với chữ tếu, nghĩa là bông đùa, dù chưa ai dám chắc tên ấy bắt nguồn từ đâu.",
        quiz: {
          question: "Trong máy dây, những chiếc cọc dưới đáy ao có tác dụng gì?",
          choices: [
            "Đổi hướng lực kéo của dây, giống như ròng rọc cố định",
            "Bơm không khí vào những con rối rỗng ruột",
            "Giữ cho tấm mành tre đứng thẳng",
          ],
          correctIndex: 0,
          explanation:
            "Dây vòng qua cọc cố định sẽ đổi hướng lực kéo, nên nghệ nhân đứng sau mành vẫn kéo được con rối băng qua sân khấu.",
        },
        previewQuestion: "Phần nào của ảo giác đến từ cơ học, phần nào đến từ quang học?",
        openQuestions: [
          "Múa rối nước thật sự bao nhiêu tuổi, và văn bia năm 1121 tả múa rối hay một màn trình diễn cung đình rộng hơn trên mặt nước?",
          "Múa rối nước Việt Nam có liên hệ thế nào với những màn rối nước được nhắc tới trong thư tịch Trung Hoa cùng thời?",
          "Việc chuyển vào bể nước trong nhà và đi lưu diễn đã làm thay đổi ra sao những kỹ thuật và tích trò mà các phường rối làng từng giữ kín?",
        ],
      },
    },
  },
});
