import { defineTopic, svg } from "../define.ts";

export const whyDidLakeNyosExplode = defineTopic({
  slug: "why-did-lake-nyos-explode",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="46" cy="34" r="20" fill="#F4F1EA" opacity="0.4"/>
     <circle cx="46" cy="34" r="12" fill="#F6C453"/>
     <path d="M0 70 C40 54 80 58 120 66 C170 52 230 50 320 64 L320 100 L0 100 Z" fill="#81B29A" opacity="0.5"/>
     <path d="M0 74 C26 66 46 62 62 76 C68 84 70 92 72 100 L248 100 C250 92 252 84 258 76 C274 62 294 66 320 74 L320 200 L0 200 Z" fill="#C9844A"/>
     <path d="M0 74 C26 66 46 62 62 76 C68 84 70 92 72 100" stroke="#81B29A" stroke-width="8" fill="none"/>
     <path d="M248 100 C250 92 252 84 258 76 C274 62 294 66 320 74" stroke="#81B29A" stroke-width="8" fill="none"/>
     <path d="M0 160 C50 150 90 176 160 182 C230 176 270 150 320 160 L320 200 L0 200 Z" fill="#6B4F3A"/>
     <ellipse cx="160" cy="207" rx="92" ry="20" fill="#E07A5F"/>
     <ellipse cx="160" cy="205" rx="50" ry="7" fill="#F6C453" opacity="0.75"/>
     <circle cx="140" cy="183" r="2.5" fill="#F4F1EA" opacity="0.75"/>
     <circle cx="178" cy="182" r="2.5" fill="#F4F1EA" opacity="0.75"/>
     <circle cx="159" cy="184" r="2" fill="#F4F1EA" opacity="0.75"/>
     <polygon points="72,100 248,100 234.8,122 85.2,122" fill="#2A9D8F"/>
     <polygon points="85.2,122 234.8,122 220.4,146 99.6,146" fill="#277DA1"/>
     <path d="M99.6 146 L220.4 146 L206 170 Q160 186 114 170 Z" fill="#1D3557"/>
     <circle cx="122" cy="160" r="2.5" fill="#8FCBEF" opacity="0.8"/>
     <circle cx="140" cy="152" r="2" fill="#8FCBEF" opacity="0.8"/>
     <circle cx="196" cy="158" r="2.5" fill="#8FCBEF" opacity="0.8"/>
     <circle cx="184" cy="132" r="2" fill="#8FCBEF" opacity="0.8"/>
     <rect x="170" y="97" width="5" height="72" fill="#E9C46A"/>
     <rect x="158" y="95" width="30" height="6" rx="2" fill="#6B4F3A"/>
     <path d="M172.5 95 L172.5 44" stroke="#F4F1EA" stroke-width="4" stroke-linecap="round" fill="none"/>
     <path d="M172.5 46 C164 36 150 40 144 68 M172.5 46 C181 36 195 40 201 68" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round" fill="none"/>
     <path d="M172.5 54 C166 48 159 54 156 74 M172.5 54 C179 48 186 54 189 74" stroke="#F4F1EA" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.85"/>
     <circle cx="166" cy="37" r="2.2" fill="#F4F1EA"/>
     <circle cx="179" cy="37" r="2.2" fill="#F4F1EA"/>
     <circle cx="172.5" cy="34" r="2.5" fill="#F4F1EA"/>
     <circle cx="143" cy="77" r="2.2" fill="#F4F1EA"/>
     <circle cx="202" cy="77" r="2.2" fill="#F4F1EA"/>
     <rect x="32" y="58" width="4" height="12" fill="#6B4F3A"/>
     <circle cx="34" cy="54" r="9" fill="#2A9D8F"/>
     <rect x="288" y="58" width="4" height="12" fill="#6B4F3A"/>
     <circle cx="290" cy="54" r="9" fill="#2A9D8F"/>
     <path d="M236 30 Q240 26 244 30 Q248 26 252 30 M258 40 Q261 37 264 40 Q267 37 270 40" stroke="#355070" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    "#8FCBEF",
  ),
  relatedSlugs: ["blood-falls-antarctica", "why-do-earthquakes-happen", "why-ice-floats"],
  vocabulary: [
    {
      id: "limnic-eruption",
      term: { en: "limnic eruption", vi: "phun trào hồ" },
      explanation: {
        en: "A sudden release of gas that was dissolved in a lake's deep water. Only two are known: Lake Monoun in 1984 and Lake Nyos in 1986.",
        vi: "Sự giải phóng đột ngột lượng khí vốn hòa tan trong tầng nước sâu của một hồ. Mới chỉ có hai lần được ghi nhận: hồ Monoun năm 1984 và hồ Nyos năm 1986.",
      },
    },
    {
      id: "carbon-dioxide",
      term: { en: "carbon dioxide (CO₂)", vi: "khí carbon dioxide (CO₂)" },
      explanation: {
        en: "A colorless gas that we breathe out and that makes drinks fizzy. It is about one and a half times as heavy as air, so it can pool in low places.",
        vi: "Còn gọi là khí cacbonic. Đây là chất khí không màu mà ta thở ra, cũng là khí làm nước ngọt sủi bọt. Nó nặng hơn không khí khoảng một lần rưỡi, nên có thể đọng lại ở chỗ trũng.",
      },
    },
    {
      id: "maar",
      term: { en: "maar", vi: "maar (miệng núi lửa nổ)" },
      explanation: {
        en: "A broad volcanic crater blasted out when rising magma met water underground. Many maars later fill with water and become lakes.",
        vi: "Miệng núi lửa rộng, hình thành từ vụ nổ khi magma dâng lên gặp nước ngầm. Nhiều maar về sau đọng nước và trở thành hồ.",
      },
    },
    {
      id: "stratification",
      term: { en: "stratification", vi: "sự phân tầng" },
      explanation: {
        en: "When a lake's water settles into layers of different density or temperature that rarely mix with each other.",
        vi: "Hiện tượng nước hồ chia thành các tầng có tỉ trọng hoặc nhiệt độ khác nhau, hiếm khi trộn lẫn vào nhau.",
      },
    },
    {
      id: "solubility",
      term: { en: "solubility", vi: "độ hòa tan" },
      explanation: {
        en: "How much of a substance can dissolve in a liquid. Gases dissolve better under high pressure and in cooler water.",
        vi: "Lượng chất có thể tan trong một chất lỏng. Chất khí hòa tan tốt hơn khi áp suất cao và trong nước mát hơn.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Lake Nyos exploded because a volcano under it erupted with fire and lava.",
      reality:
        "No lava or flames came out. Most scientists think carbon dioxide from deep underground had slowly built up in the lake's bottom water for years, then burst out of the water all at once, like a shaken soda bottle opened suddenly.",
    },
    vi: {
      myth: "Hồ Nyos phát nổ vì ngọn núi lửa bên dưới phun ra lửa và dung nham.",
      reality:
        "Không hề có dung nham hay ngọn lửa nào. Phần lớn các nhà khoa học cho rằng khí carbon dioxide từ sâu dưới lòng đất đã âm thầm tích tụ trong tầng nước đáy hồ suốt nhiều năm, rồi thoát ra khỏi nước cùng một lúc, giống như mở bật nắp một chai nước ngọt vừa bị lắc.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: which lake water can hold the most dissolved gas?",
      choices: [
        "Warm water near the surface",
        "Deep water under high pressure",
        "Both can hold exactly the same",
      ],
      correctIndex: 1,
      explanation:
        "The weight of the water above squeezes the deep layer. Higher pressure lets water hold more dissolved gas, so the bottom of Lake Nyos could store huge amounts of carbon dioxide.",
    },
    vi: {
      question: "Đoán trước: nước ở đâu trong hồ giữ được nhiều khí hòa tan nhất?",
      choices: [
        "Nước ấm ở gần mặt hồ",
        "Nước sâu, nơi áp suất cao",
        "Cả hai giữ được như nhau",
      ],
      correctIndex: 1,
      explanation:
        "Lớp nước bên trên đè nặng xuống tầng nước sâu. Áp suất càng cao, nước càng giữ được nhiều khí hòa tan, nên đáy hồ Nyos có thể chứa một lượng khí carbon dioxide khổng lồ.",
    },
  },
  coReadPrompts: {
    en: [
      "What happens to the bubbles when you open a bottle of fizzy water? Why?",
      "Why would a heavy gas flow downhill, the way water does?",
      "How do the pipes in Lake Nyos help keep the people who live nearby safe?",
    ],
    vi: [
      "Khi mở một chai nước có ga, bọt khí sẽ ra sao? Vì sao vậy?",
      "Vì sao một chất khí nặng lại có thể chảy xuống dốc giống như nước?",
      "Những đường ống ở hồ Nyos giúp người dân quanh hồ an toàn hơn như thế nào?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How can a lake explode?",
        dek: "Deep in a lake in Cameroon, lots of gas was trapped in the water, like the fizz in a closed soda bottle.",
        body: "Lake Nyos is a quiet blue lake in Cameroon, a country in Africa. It sits in the bowl-shaped top of an old volcano. Deep underground, the volcano still gives off a gas called carbon dioxide. That is the same gas that makes fizzy drinks fizzy, and the same gas you breathe out.\n\nThe gas seeps up into the bottom of the lake. Down there, all the water above presses down hard, so the gas stays dissolved in the water, like bubbles hiding in a closed soda bottle. The deep water hardly ever mixes with the water on top. So, year after year, more and more gas got trapped.\n\nIn 1986, something stirred the lake, and the gas rushed out all at once, like a shaken bottle being opened. The gas was heavier than air, so it flowed down into the valleys. Sadly, many people and animals living nearby died. Today scientists have put long pipes into the lake. They let the gas out slowly and safely, in a tall fountain of fizzy water.",
        keyTakeaways: [
          "A gas called carbon dioxide seeps into the bottom of Lake Nyos from deep underground.",
          "Deep water, pressed down by the water above, can hold lots of gas, like a closed soda bottle.",
          "Pipes now let the gas out slowly, to keep people safe.",
        ],
        didYouKnow:
          "The pipes in Lake Nyos almost run by themselves. Once water starts flowing up, the bubbling gas keeps pushing it higher, making a fountain without a pump.",
        quiz: {
          question: "What was trapped in the deep water of Lake Nyos?",
          choices: ["Hot, glowing lava", "Lots of tiny, hungry fish", "A gas, like fizz in soda"],
          correctIndex: 2,
          explanation:
            "The gas is called carbon dioxide. It came from deep underground and dissolved in the bottom water, like the fizz in a closed bottle.",
        },
        previewQuestion: "Guess: what could make a calm lake suddenly burst?",
        tryAtHome: {
          title: "Cold fizz, warm fizz",
          materials: [
            "Two small, unopened plastic bottles of the same fizzy water",
            "A fridge",
            "A sink",
            "A grown-up helper",
          ],
          steps: [
            "Put one bottle in the fridge for a few hours. Leave the other on the table at room temperature. Do not shake either bottle.",
            "Stand at the sink with a grown-up. Ask them to open the cold bottle slowly, pointing it into the sink, and watch the bubbles.",
            "Now ask them to open the warm bottle the same way. Which one fizzes more?",
            "Gas stays in water better when the water is cold and when it is squeezed. Opening the cap lets the squeeze go. In Lake Nyos, the weight of all the water above squeezed gas into the deep water.",
          ],
        },
      },
      explorer: {
        title: "The lake that held its breath",
        dek: "Layers of water in Lake Nyos trapped volcanic carbon dioxide for years, until it all came out at once.",
        body: "Lake Nyos fills a volcanic crater called a maar in northwest Cameroon. It is deep, around 200 meters, and its bottom water receives a steady supply of carbon dioxide (CO₂) from magma far below, probably carried in by springs in the lake floor. In many lakes, gas like this would simply bubble away. At Nyos it stayed, because of two pieces of physics.\n\nThe first is solubility. Gases dissolve better under high pressure, and better in cool water than in warm. At the bottom of Nyos, the weight of 200 meters of water squeezes the gas into solution, the way a cap keeps the fizz inside a bottle. The second is stratification. The deep water, loaded with dissolved gas and minerals, is denser than the water above it. In a tropical climate without cold winters to chill the surface and set off mixing, the layers almost never turn over. So CO₂ built up in the deep layer, year after year.\n\nOn the evening of 21 August 1986, something upset that balance. Once some deep water was lifted, the pressure on it dropped, bubbles formed, and the bubbly water rose even faster, pulling more gas-rich water up behind it. A vast cloud of CO₂ burst from the lake. Because it is heavier than air, it flowed down nearby valleys and settled over villages, and about 1,700 people and thousands of cattle died. Scientists still debate the trigger: a landslide, cold rainwater sinking, or something else.\n\nSince 2001, pipes reaching into the deep water have let the gas escape gently in a fountain, and they have removed much of the stored gas.",
        keyTakeaways: [
          "Volcanic CO₂ seeps into the deep water of Lake Nyos, where pressure keeps it dissolved.",
          "The lake's layers rarely mix, so gas built up in the bottom layer for years.",
          "In 1986 the gas burst out and flowed downhill as a heavy cloud; pipes now release it safely.",
        ],
        didYouKnow:
          "After the 1986 eruption, the lake turned a rusty reddish-brown. Iron-rich water from the bottom had been carried to the surface, where the iron reacted with oxygen.",
        quiz: {
          question: "Why did gas stay trapped in the deep water of Lake Nyos for years?",
          choices: [
            "Deep water rarely mixed upward",
            "A thick lid of ice covered the lake",
            "Hungry fish swallowed all the bubbles",
          ],
          correctIndex: 0,
          explanation:
            "High pressure kept the gas dissolved, and the layers of the lake hardly mixed, so the deep water could not rise and release it.",
        },
        previewQuestion: "How can a lake store a dangerous amount of gas without anyone seeing it?",
        tryAtHome: {
          title: "Spot an invisible pool of gas",
          materials: [
            "A large, deep, clear plastic tub or bucket",
            "3 spoonfuls of baking soda",
            "About a cup of vinegar",
            "Bubble mixture and a wand",
            "An adult helper",
          ],
          steps: [
            "In an open, airy room, put the baking soda in the bottom of the tub. With an adult, pour in the vinegar. It fizzes as it makes carbon dioxide.",
            "Wait about a minute for the fizzing to slow. Do not cover the tub, and keep your face out of it.",
            "Gently blow soap bubbles so they drift down into the tub. Watch closely. Many stop partway down and hover, as if resting on something invisible.",
            "They are floating on a layer of carbon dioxide, which is heavier than air and settles at the bottom. At Lake Nyos, a heavy cloud of the same gas flowed downhill and filled low valleys.",
          ],
        },
      },
      adult: {
        title: "Lake Nyos and the hidden danger of gas-charged lakes",
        dek: "In 1986 a crater lake in Cameroon released a vast cloud of carbon dioxide. The physics behind it, and the fix, are surprisingly simple.",
        body: "On the evening of 21 August 1986, Lake Nyos, a crater lake in Cameroon's Northwest Region, released a vast cloud of carbon dioxide. CO₂ is about one and a half times as dense as air, so the cloud hugged the ground and flowed down the valleys below the lake, reaching villages up to roughly 25 kilometers away. About 1,700 people and thousands of cattle died, most with no warning at all. Two years earlier, a smaller release at Lake Monoun, another Cameroonian crater lake, had killed 37 people. These are the only two such events ever documented.\n\nThe gas came from below. Nyos fills a maar, a crater blasted out by volcanic explosions, on the chain of volcanoes known as the Cameroon Volcanic Line. CO₂ from magma deep underground rises through the rock and enters the lake's bottom water, probably through springs in the lake floor. About 200 meters down, the pressure is roughly 20 times that at the surface, so the water can hold far more dissolved gas than surface water could. The lake is also strongly layered. Its deep water, made denser by dissolved gas and minerals, sits beneath the lighter surface water, and in a tropical climate with no cold season to stir things up, the layers rarely mix. Year by year, the bottom layer filled with gas.\n\nOnce some of that water rises, the process runs away. Lower pressure lets bubbles form, the bubbly water becomes lighter and rises faster, and it drags more gas-rich water up behind it, much like a shaken bottle of soda being opened. What started it in 1986 is still debated. Suggestions include a rockfall into the lake, cool rainwater sinking, wind stirring the layers, or a small volcanic disturbance below.\n\nThe fix uses the same physics. Since 2001, a team working with the Cameroonian government has installed pipes that reach from the deep water to a raft on the surface. Once pumping starts the flow, gas bubbling out inside the pipe keeps it going on its own, sending up a fountain and releasing CO₂ slowly enough to disperse safely. More pipes followed at Nyos and at Monoun, and they have removed much of the stored gas, though CO₂ keeps seeping in from below, so monitoring continues. Lake Kivu, on the border of Rwanda and the Democratic Republic of the Congo, holds far more dissolved CO₂ and methane, and millions of people live around it. There, methane is now piped up from the depths to generate electricity.",
        keyTakeaways: [
          "Volcanic CO₂ dissolved under pressure in the layered deep water of Lake Nyos.",
          "In 1986 the gas burst out and, being denser than air, flowed into valleys where about 1,700 people died.",
          "Pipes have vented the gas safely since 2001, but what triggered the 1986 release is still debated.",
        ],
        didYouKnow:
          "Lake Nyos is held in on its northern side by a natural dam of weak volcanic rock. Engineers have warned that if it failed, floodwater could threaten communities far downstream, even across the border in Nigeria, so it is watched closely.",
        quiz: {
          question: "Why did the CO₂ cloud flow down into the valleys?",
          choices: [
            "It was pushed by a strong wind from the sea",
            "It was hotter than the surrounding air",
            "It is heavier than the air around it",
          ],
          correctIndex: 2,
          explanation:
            "CO₂ is about one and a half times as dense as air, so it hugs the ground and pours into low places much as a liquid would.",
        },
        previewQuestion: "What turns a peaceful crater lake into a hazard, and how do you defuse it?",
      },
      deep_dive: {
        title: "Limnic eruptions: gas saturation, runaway ascent, and controlled degassing",
        dek: "Lake Nyos shows how magmatic CO₂, density stratification, and a small disturbance can combine into a self-sustaining gas release, and how engineers turned the same physics into a safety valve.",
        body: "A limnic eruption is the sudden exsolution of dissolved gas from the deep water of a lake. Only two have been documented: at Lake Monoun in August 1984, which killed 37 people, and at Lake Nyos on 21 August 1986, which killed about 1,700 people and thousands of livestock. Both are crater lakes on the Cameroon Volcanic Line, and in both the gas was overwhelmingly carbon dioxide. Carbon and helium isotopes point to a magmatic source, with the gas carried into the bottom water by CO₂-charged groundwater.\n\nStorage depends on solubility and stability. By Henry's law, the amount of CO₂ that water can hold at equilibrium rises roughly in proportion to pressure, and solubility also increases as temperature falls. At the bottom of Nyos, about 200 meters down, the absolute pressure is roughly 20 atmospheres, so the deep water can carry many times more dissolved gas than surface water could. Stability comes from density. Dissolved CO₂ and bicarbonate make the deep water slightly denser, and a chemocline separates it from the seasonally mixed surface layer. Without a cold season to chill and destabilise the surface, full overturn is rare. The lake is meromictic, so gas could accumulate for years.\n\nThe hazard lies in what happens when gas-rich water is displaced upward. As a parcel rises, hydrostatic pressure drops. Once the dissolved gas pressure exceeds the local pressure, bubbles nucleate, the bulk density of the parcel falls, and buoyancy accelerates its ascent, which lowers the pressure further. This positive feedback can turn a small displacement into a rising plume that entrains surrounding water and degasses a large part of the deep layer. At Nyos, accounts describe a surge of water washing over the shore, and the lake turned rusty red as iron-rich bottom water reached the surface and oxidised. Published estimates of the volume of gas released differ several-fold, so any single figure should be treated with caution.\n\nWhat displaced the first parcel is unresolved. Proposed triggers include a rockfall from the crater wall, cool rainwater or wind-driven internal waves disturbing the chemocline, and a small volcanic event beneath the lake. Some scientists at the time, including the volcanologist Haroun Tazieff, argued that the gas came directly from a volcanic eruption. Most researchers came to favor the limnic interpretation, helped by measurements showing CO₂ building up again in the deep water in the years after 1986. It also remains uncertain how close to saturation the deep water was beforehand, which bears on how large a disturbance was needed.\n\nMitigation uses the same feedback on purpose. From 2001, a team led by Michel Halbwachs, working with the Cameroonian government and international partners, installed a vertical pipe from the deep water to a surface raft. Pumping primes the pipe. Once gas exsolves inside it, the light two-phase mixture rises without further power, forming a fountain and venting CO₂ slowly enough to disperse. More pipes followed at Nyos and at Monoun, and monitoring indicates that much of the stored gas has been removed. Recharge from below continues, and the weak natural dam at the northern edge of Nyos is a separate risk.\n\nLake Kivu, between Rwanda and the Democratic Republic of the Congo, is a far larger case. It holds hundreds of cubic kilometers of dissolved CO₂ and tens of cubic kilometers of methane beneath a densely populated shoreline. Rwanda now extracts methane from the deep water for power. Whether extraction lowers the overall hazard depends on how the degassed water is returned to the lake, an engineering question that is still being studied.",
        keyTakeaways: [
          "Magmatic CO₂ accumulates in the deep water of Nyos because pressure raises solubility and dissolved gas keeps the layer dense and stable.",
          "Lifting gas-rich water starts a runaway loop of bubbling, buoyancy, and further ascent.",
          "Degassing pipes harness that loop safely; the 1986 trigger and the long-term risk at Lake Kivu remain open.",
        ],
        didYouKnow:
          "Dissolved carbon dioxide makes water slightly denser, so gas-rich water stays put at the bottom of a lake until something lifts it far enough for bubbles to form.",
        quiz: {
          question: "What makes a limnic eruption self-sustaining once it begins?",
          choices: [
            "Heat from lava boils the lake water",
            "Bubbles make rising water lighter still",
            "Wind keeps blowing gas out of the surface layer",
          ],
          correctIndex: 1,
          explanation:
            "Bubbles lower the density of the rising water, so it climbs faster, the pressure drops further, and more gas-rich water is pulled up behind it. That is a positive feedback.",
        },
        previewQuestion: "Why does a small disturbance in a gas-charged lake grow instead of fading away?",
        openQuestions: [
          "What triggered the 1986 release at Lake Nyos, and how close to saturation was the deep water beforehand?",
          "How quickly does magmatic CO₂ recharge Nyos and Monoun, and how long must degassing continue?",
          "Can methane extraction at Lake Kivu be managed so that it reduces, rather than shifts, the risk of a gas release?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Làm sao một cái hồ lại có thể phát nổ?",
        dek: "Sâu dưới một cái hồ ở Cameroon, rất nhiều khí bị nhốt trong nước, giống bọt ga trong chai nước ngọt còn đóng nắp.",
        body: "Hồ Nyos là một hồ nước xanh yên ả ở Cameroon, một đất nước ở châu Phi. Hồ nằm gọn trong miệng hình cái bát của một ngọn núi lửa cũ. Sâu dưới lòng đất, núi lửa vẫn nhả ra một loại khí tên là carbon dioxide (khí cacbonic). Đó chính là khí làm nước ngọt có ga sủi bọt, và cũng là khí mà bạn thở ra mỗi ngày.\n\nKhí ấy rỉ lên đáy hồ. Ở dưới đó, cả khối nước phía trên đè xuống rất mạnh, nên khí cứ thế tan lẫn trong nước, như bọt ga trốn trong chai nước ngọt chưa mở nắp. Tầng nước sâu này gần như chẳng bao giờ trộn với lớp nước bên trên. Vậy là năm này qua năm khác, khí bị nhốt lại ngày một nhiều.\n\nNăm 1986, có điều gì đó đã khuấy động lòng hồ, và khí ùa ra cùng một lúc, giống như mở một chai nước ngọt vừa bị lắc mạnh. Khí này nặng hơn không khí nên tràn xuống các thung lũng. Thật buồn, nhiều người sống quanh đó đã qua đời, và nhiều con vật cũng chết. Ngày nay, các nhà khoa học đã đặt những đường ống dài xuống lòng hồ. Nhờ chúng, khí được thoát ra từ từ và an toàn, thành một vòi nước sủi bọt phun cao.",
        keyTakeaways: [
          "Khí carbon dioxide từ sâu dưới lòng đất rỉ lên đáy hồ Nyos.",
          "Nước sâu bị lớp nước bên trên đè xuống nên giữ được rất nhiều khí, giống chai nước ngọt còn đóng nắp.",
          "Ngày nay, những đường ống giúp khí thoát ra từ từ để giữ an toàn cho mọi người.",
        ],
        didYouKnow:
          "Đường ống ở hồ Nyos gần như tự chạy. Chỉ cần nước bắt đầu dâng lên trong ống, bọt khí sủi ra sẽ tiếp tục đẩy nước lên cao, tạo thành vòi phun mà không cần máy bơm.",
        quiz: {
          question: "Thứ gì đã bị nhốt trong tầng nước sâu của hồ Nyos?",
          choices: ["Dung nham nóng chảy đỏ rực", "Rất nhiều cá nhỏ đang đói", "Khí, giống ga trong nước ngọt"],
          correctIndex: 2,
          explanation:
            "Khí ấy tên là carbon dioxide. Nó đến từ sâu dưới lòng đất và hòa tan trong tầng nước đáy, giống bọt ga trong chai còn đóng nắp.",
        },
        previewQuestion: "Đoán xem: điều gì có thể khiến một cái hồ đang yên ả bỗng bùng lên?",
        tryAtHome: {
          title: "Ga lạnh, ga ấm",
          materials: [
            "Hai chai nhựa nhỏ nước có ga cùng loại, chưa mở",
            "Tủ lạnh",
            "Bồn rửa",
            "Một người lớn giúp đỡ",
          ],
          steps: [
            "Cất một chai vào tủ lạnh vài tiếng. Để chai còn lại trên bàn, ở nhiệt độ phòng. Đừng lắc chai nào cả nhé.",
            "Đứng cạnh bồn rửa cùng người lớn. Nhờ người lớn mở thật chậm chai lạnh, chĩa miệng chai vào bồn, rồi quan sát bọt khí.",
            "Giờ nhờ người lớn mở chai ấm y như vậy. Chai nào sủi bọt nhiều hơn?",
            "Khí ở lại trong nước tốt hơn khi nước lạnh và khi nước bị nén chặt. Mở nắp là thả cho nước hết bị nén. Ở hồ Nyos, sức nặng của cả khối nước bên trên đã nén khí vào tầng nước sâu.",
          ],
        },
      },
      explorer: {
        title: "Cái hồ nín thở",
        dek: "Các tầng nước ở hồ Nyos đã giữ chặt khí carbon dioxide từ núi lửa suốt nhiều năm, cho đến khi tất cả thoát ra cùng một lúc.",
        body: "Hồ Nyos nằm trong một miệng núi lửa kiểu maar ở vùng tây bắc Cameroon. Hồ sâu khoảng 200 mét, và tầng nước đáy liên tục nhận khí carbon dioxide (CO₂) từ magma nằm sâu bên dưới, có lẽ theo các mạch nước rỉ lên từ đáy hồ. Ở nhiều hồ khác, khí như vậy hẳn đã sủi lên rồi bay đi. Ở Nyos thì không, vì hai điều trong vật lý.\n\nĐiều thứ nhất là độ hòa tan. Chất khí hòa tan tốt hơn khi áp suất cao, và trong nước mát tốt hơn trong nước ấm. Ở đáy hồ Nyos, sức nặng của 200 mét nước phía trên ép khí tan vào nước, giống như nắp chai giữ ga bên trong. Điều thứ hai là sự phân tầng. Tầng nước sâu chứa đầy khí và khoáng chất hòa tan nên đặc hơn lớp nước bên trên. Ở vùng nhiệt đới không có mùa đông lạnh giá làm nguội mặt hồ và khơi lên sự xáo trộn, các tầng nước gần như không bao giờ đảo lộn vào nhau. Vậy là năm này qua năm khác, CO₂ cứ tích tụ ở tầng đáy.\n\nTối ngày 21 tháng 8 năm 1986, có điều gì đó đã phá vỡ thế cân bằng ấy. Khi một phần nước sâu bị đẩy lên, áp suất đè lên nó giảm, bọt khí hình thành, và dòng nước sủi bọt lại càng dâng nhanh hơn, kéo theo thêm nước giàu khí từ bên dưới. Một đám mây CO₂ khổng lồ bùng ra từ mặt hồ. Vì nặng hơn không khí, nó tràn xuống những thung lũng gần đó và phủ lên các ngôi làng, khiến khoảng 1.700 người cùng hàng nghìn gia súc thiệt mạng. Các nhà khoa học vẫn tranh luận về nguyên nhân khơi mào: một vụ sạt lở đất, nước mưa lạnh chìm xuống, hay một xáo trộn nào khác.\n\nTừ năm 2001, những đường ống thả sâu xuống tầng nước đáy đã giúp khí thoát ra nhẹ nhàng thành một vòi phun, và đã rút bớt được nhiều khí tích trữ.",
        keyTakeaways: [
          "CO₂ từ núi lửa rỉ vào tầng nước sâu của hồ Nyos, nơi áp suất giữ cho khí tan trong nước.",
          "Các tầng nước của hồ hiếm khi trộn lẫn, nên khí tích tụ ở tầng đáy suốt nhiều năm.",
          "Năm 1986, khí bùng ra và tràn xuống dốc thành một đám mây nặng; nay đường ống giúp xả khí an toàn.",
        ],
        didYouKnow:
          "Sau vụ phun trào năm 1986, nước hồ chuyển sang màu nâu đỏ như gỉ sắt. Nước giàu sắt từ đáy hồ bị cuốn lên mặt, và sắt phản ứng với oxygen trong không khí.",
        quiz: {
          question: "Vì sao khí bị giữ lại trong tầng nước sâu của hồ Nyos suốt nhiều năm?",
          choices: [
            "Tầng nước sâu hiếm khi trộn lên trên",
            "Một lớp băng dày phủ kín mặt hồ",
            "Đàn cá đói đã nuốt hết bọt khí",
          ],
          correctIndex: 0,
          explanation:
            "Áp suất cao giữ cho khí tan trong nước, còn sự phân tầng ngăn tầng đáy trộn lên trên và nhả khí ra.",
        },
        previewQuestion: "Làm sao một cái hồ có thể tích trữ một lượng khí nguy hiểm mà chẳng ai nhìn thấy?",
        tryAtHome: {
          title: "Tìm một “hồ khí” vô hình",
          materials: [
            "Một thùng hoặc chậu nhựa trong, rộng và sâu",
            "3 thìa baking soda (muối nở)",
            "Khoảng một cốc giấm",
            "Nước thổi bong bóng và que thổi",
            "Một người lớn giúp đỡ",
          ],
          steps: [
            "Ở một căn phòng thoáng gió, cho baking soda vào đáy thùng. Cùng người lớn rót giấm vào. Hỗn hợp sẽ sủi bọt và sinh ra khí carbon dioxide.",
            "Đợi khoảng một phút cho bọt lắng bớt. Đừng đậy thùng, và đừng chúi mặt vào trong.",
            "Thổi bong bóng xà phòng thật nhẹ để chúng trôi xuống thùng. Quan sát kỹ nhé. Nhiều quả sẽ dừng lại lơ lửng giữa chừng, như đang đậu trên một thứ gì vô hình.",
            "Chúng đang nổi trên một lớp khí carbon dioxide, loại khí nặng hơn không khí nên lắng xuống đáy. Ở hồ Nyos, một đám mây nặng của chính loại khí này đã tràn xuống dốc và lấp đầy những thung lũng thấp.",
          ],
        },
      },
      adult: {
        title: "Hồ Nyos và mối hiểm họa ẩn mình trong những hồ đầy khí",
        dek: "Năm 1986, một hồ miệng núi lửa ở Cameroon giải phóng một đám mây khí carbon dioxide khổng lồ. Vật lý đằng sau thảm họa ấy, và cách khắc phục, đơn giản đến bất ngờ.",
        body: "Tối ngày 21 tháng 8 năm 1986, hồ Nyos, một hồ miệng núi lửa ở vùng Tây Bắc Cameroon, giải phóng một đám mây khí carbon dioxide khổng lồ. CO₂ đặc hơn không khí khoảng một lần rưỡi, nên đám mây là là sát mặt đất và tràn xuống các thung lũng bên dưới hồ, tới cả những ngôi làng cách xa chừng 25 cây số. Khoảng 1.700 người cùng hàng nghìn con gia súc đã thiệt mạng, phần lớn không hề nhận được chút cảnh báo nào. Hai năm trước đó, một đợt xả khí nhỏ hơn ở hồ Monoun, cũng là một hồ miệng núi lửa của Cameroon, đã cướp đi sinh mạng của 37 người. Đây là hai sự kiện như vậy duy nhất từng được ghi nhận.\n\nKhí đến từ bên dưới. Hồ Nyos nằm trong một maar, tức miệng núi lửa hình thành sau những vụ nổ, thuộc dải núi lửa có tên Đường núi lửa Cameroon. CO₂ từ magma sâu trong lòng đất len qua các lớp đá và đi vào tầng nước đáy hồ, nhiều khả năng qua những mạch nước dưới đáy. Ở độ sâu khoảng 200 mét, áp suất lớn gấp chừng 20 lần trên mặt hồ, nên nước giữ được lượng khí hòa tan nhiều hơn hẳn nước bề mặt. Hồ cũng phân tầng rất rõ. Tầng nước sâu, đặc hơn nhờ khí và khoáng chất hòa tan, nằm yên bên dưới lớp nước mặt nhẹ hơn, và ở xứ nhiệt đới không có mùa lạnh để khuấy đảo, các tầng nước hiếm khi trộn lẫn. Năm này qua năm khác, tầng đáy cứ thế đầy dần khí.\n\nMột khi một phần nước ấy dâng lên, quá trình sẽ tự tăng tốc. Áp suất giảm khiến bọt khí hình thành, dòng nước sủi bọt nhẹ đi và dâng nhanh hơn, kéo theo thêm nước giàu khí từ bên dưới, chẳng khác gì mở nắp một chai nước ngọt vừa bị lắc. Điều gì khơi mào sự kiện năm 1986 đến nay vẫn còn tranh cãi. Các giả thuyết gồm đá lở rơi xuống hồ, nước mưa mát chìm xuống, gió khuấy động các tầng nước, hoặc một xáo trộn nhỏ của núi lửa bên dưới.\n\nCách khắc phục dùng chính thứ vật lý ấy. Từ năm 2001, một nhóm chuyên gia phối hợp với chính phủ Cameroon đã lắp những đường ống nối từ tầng nước sâu lên một chiếc bè trên mặt hồ. Chỉ cần bơm mồi cho dòng chảy bắt đầu, khí sủi ra trong ống sẽ tự duy trì dòng nước, tạo thành một vòi phun và xả CO₂ đủ chậm để khí tản đi an toàn. Sau đó có thêm ống ở hồ Nyos và ở hồ Monoun, và chúng đã rút bớt nhiều khí tích trữ, dù CO₂ vẫn tiếp tục rỉ vào từ bên dưới nên việc theo dõi chưa thể dừng. Hồ Kivu, trên biên giới giữa Rwanda và Cộng hòa Dân chủ Congo, chứa lượng CO₂ và khí methane hòa tan lớn hơn nhiều, với hàng triệu người sống quanh hồ. Ở đó, methane đang được hút lên từ đáy hồ để phát điện.",
        keyTakeaways: [
          "CO₂ từ núi lửa hòa tan dưới áp suất cao trong tầng nước sâu phân tầng của hồ Nyos.",
          "Năm 1986, khí bùng ra và vì đặc hơn không khí nên tràn xuống các thung lũng, nơi khoảng 1.700 người thiệt mạng.",
          "Từ năm 2001, đường ống đã xả khí an toàn, nhưng nguyên nhân khơi mào năm 1986 vẫn còn tranh cãi.",
        ],
        didYouKnow:
          "Phía bắc hồ Nyos được chắn bởi một con đập tự nhiên bằng đá núi lửa yếu. Giới kỹ sư từng cảnh báo rằng nếu đập vỡ, nước lũ có thể đe dọa các cộng đồng ở xa phía hạ lưu, thậm chí sang tận Nigeria, nên con đập luôn được theo dõi chặt chẽ.",
        quiz: {
          question: "Vì sao đám mây CO₂ lại tràn xuống các thung lũng?",
          choices: [
            "Vì bị một cơn gió mạnh từ biển thổi tới",
            "Vì nó nóng hơn không khí xung quanh",
            "Vì nó nặng hơn không khí xung quanh",
          ],
          correctIndex: 2,
          explanation:
            "CO₂ đặc hơn không khí khoảng một lần rưỡi, nên nó bám sát mặt đất và đổ vào chỗ trũng gần giống một chất lỏng.",
        },
        previewQuestion: "Điều gì biến một hồ miệng núi lửa yên bình thành mối hiểm họa, và làm sao để tháo ngòi?",
      },
      deep_dive: {
        title: "Phun trào hồ: bão hòa khí, vòng dâng tự tăng tốc và xả khí có kiểm soát",
        dek: "Hồ Nyos cho thấy CO₂ từ magma, sự phân tầng tỉ trọng và một xáo trộn nhỏ có thể kết hợp thành một đợt xả khí tự duy trì, và cách các kỹ sư biến chính thứ vật lý ấy thành van an toàn.",
        body: "Phun trào hồ là hiện tượng khí hòa tan trong tầng nước sâu của một hồ đột ngột tách ra khỏi nước. Mới chỉ có hai trường hợp được ghi nhận: ở hồ Monoun vào tháng 8 năm 1984, làm 37 người thiệt mạng, và ở hồ Nyos ngày 21 tháng 8 năm 1986, làm khoảng 1.700 người cùng hàng nghìn gia súc thiệt mạng. Cả hai đều là hồ miệng núi lửa trên Đường núi lửa Cameroon, và ở cả hai nơi, khí thoát ra gần như toàn bộ là CO₂. Đồng vị carbon và helium chỉ về nguồn gốc magma, với khí được mang vào tầng nước đáy qua nước ngầm giàu CO₂.\n\nKhả năng tích trữ phụ thuộc vào độ hòa tan và độ ổn định của các tầng nước. Theo định luật Henry, lượng CO₂ mà nước giữ được ở trạng thái cân bằng tăng gần như tỉ lệ thuận với áp suất, và độ hòa tan còn tăng khi nhiệt độ giảm. Ở đáy hồ Nyos, sâu khoảng 200 mét, áp suất tuyệt đối vào khoảng 20 atm, nên tầng nước sâu có thể mang lượng khí hòa tan gấp nhiều lần nước bề mặt. Độ ổn định đến từ tỉ trọng. CO₂ và bicarbonate hòa tan làm tầng nước sâu đặc hơn một chút, và một tầng chuyển tiếp hóa học (chemocline) ngăn nó với lớp nước mặt vốn được xáo trộn theo mùa. Không có mùa lạnh làm nguội và làm mất ổn định lớp mặt, hiện tượng đảo trộn toàn hồ rất hiếm. Hồ thuộc loại phân tầng vĩnh viễn (meromictic), nên khí có thể tích tụ qua nhiều năm.\n\nMối nguy nằm ở chuyện xảy ra khi nước giàu khí bị đẩy lên. Khi một khối nước dâng lên, áp suất thủy tĩnh giảm. Lúc áp suất khí hòa tan vượt quá áp suất tại chỗ, bọt khí bắt đầu hình thành, tỉ trọng chung của khối nước giảm, và lực nổi đẩy nó lên nhanh hơn, khiến áp suất càng giảm thêm. Vòng phản hồi dương này có thể biến một xáo trộn nhỏ thành một cột nước dâng, cuốn theo nước xung quanh và rút khí khỏi một phần lớn tầng sâu. Ở Nyos, các lời kể mô tả một đợt nước dâng tràn lên bờ, và mặt hồ chuyển màu đỏ gỉ khi nước đáy giàu sắt trào lên và bị oxy hóa. Các ước tính đã công bố về thể tích khí thoát ra chênh nhau nhiều lần, nên cần thận trọng với bất kỳ con số đơn lẻ nào.\n\nĐiều gì đã đẩy khối nước đầu tiên lên vẫn chưa có lời giải. Các nguyên nhân được đề xuất gồm đá lở từ vách miệng núi lửa, nước mưa mát hoặc sóng ngầm do gió làm xáo trộn tầng chemocline, và một sự kiện núi lửa nhỏ bên dưới lòng hồ. Vào thời điểm đó, một số nhà khoa học, trong đó có nhà núi lửa học Haroun Tazieff, cho rằng khí đến thẳng từ một vụ phun trào núi lửa. Phần đông giới nghiên cứu về sau nghiêng về cách giải thích phun trào hồ, một phần nhờ các phép đo cho thấy CO₂ lại tích tụ trong tầng nước sâu trong những năm sau 1986. Cũng chưa rõ trước sự kiện, tầng nước sâu đã gần bão hòa đến mức nào, điều quyết định cần một xáo trộn lớn cỡ nào để khơi mào.\n\nBiện pháp giảm thiểu cố ý tận dụng chính vòng phản hồi ấy. Từ năm 2001, một nhóm do Michel Halbwachs dẫn đầu, phối hợp với chính phủ Cameroon và các đối tác quốc tế, đã lắp một đường ống thẳng đứng từ tầng nước sâu lên một chiếc bè trên mặt hồ. Bơm chỉ dùng để mồi cho ống. Khi khí bắt đầu tách ra bên trong, hỗn hợp hai pha nhẹ bẫng tự dâng lên mà không cần thêm năng lượng, tạo thành vòi phun và xả CO₂ đủ chậm để khí tản đi. Sau đó có thêm ống ở hồ Nyos và hồ Monoun, và số liệu quan trắc cho thấy một phần lớn khí tích trữ đã được rút bớt. Dù vậy, khí vẫn tiếp tục được nạp lại từ bên dưới, còn con đập tự nhiên yếu ở bờ bắc hồ Nyos là một rủi ro riêng.\n\nHồ Kivu, nằm giữa Rwanda và Cộng hòa Dân chủ Congo, là một trường hợp lớn hơn nhiều. Hồ chứa hàng trăm kilômét khối CO₂ và hàng chục kilômét khối methane hòa tan, bên dưới một vùng bờ hồ đông dân. Rwanda hiện khai thác methane từ tầng nước sâu để phát điện. Việc khai thác có làm giảm mối nguy chung hay không còn tùy vào cách đưa phần nước đã tách khí trở lại hồ, một bài toán kỹ thuật vẫn đang được nghiên cứu.",
        keyTakeaways: [
          "CO₂ từ magma tích tụ trong tầng nước sâu của hồ Nyos vì áp suất làm tăng độ hòa tan, còn khí hòa tan giữ cho tầng ấy đặc và ổn định.",
          "Khi nước giàu khí bị nâng lên, một vòng tự tăng tốc gồm sủi bọt, lực nổi và dâng cao hơn bắt đầu.",
          "Ống xả khí tận dụng an toàn chính vòng ấy; nguyên nhân năm 1986 và rủi ro lâu dài ở hồ Kivu vẫn còn bỏ ngỏ.",
        ],
        didYouKnow:
          "Khí carbon dioxide hòa tan làm nước đặc hơn một chút, nên nước giàu khí cứ nằm yên dưới đáy hồ cho tới khi có thứ gì đó nâng nó lên đủ cao để bọt khí hình thành.",
        quiz: {
          question: "Điều gì khiến một vụ phun trào hồ tự duy trì sau khi đã bắt đầu?",
          choices: [
            "Sức nóng của dung nham làm nước hồ sôi lên",
            "Bọt khí làm nước dâng càng lúc càng nhẹ",
            "Gió liên tục thổi khí ra khỏi lớp nước mặt",
          ],
          correctIndex: 1,
          explanation:
            "Bọt khí làm nước đang dâng nhẹ đi, khiến nó lên nhanh hơn, áp suất càng giảm và kéo theo thêm nước giàu khí. Đó là một vòng phản hồi dương.",
        },
        previewQuestion: "Vì sao một xáo trộn nhỏ trong hồ đầy khí lại lớn dần lên thay vì lắng xuống?",
        openQuestions: [
          "Điều gì đã khơi mào đợt xả khí năm 1986 ở hồ Nyos, và trước đó tầng nước sâu đã gần bão hòa đến mức nào?",
          "CO₂ từ magma nạp lại vào hồ Nyos và hồ Monoun nhanh đến đâu, và việc xả khí cần kéo dài bao lâu?",
          "Có thể quản lý việc khai thác methane ở hồ Kivu sao cho nó làm giảm, chứ không chỉ dịch chuyển, nguy cơ xả khí không?",
        ],
      },
    },
  },
});
