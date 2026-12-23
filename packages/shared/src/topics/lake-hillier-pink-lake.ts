import { defineTopic, svg } from "../define.ts";

export const lakeHillierPinkLake = defineTopic({
  slug: "lake-hillier-pink-lake",
  category: "strange",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="40" cy="30" r="14" fill="#F6C453"/>
     <rect x="0" y="56" width="320" height="144" fill="#277DA1"/>
     <path d="M12 76 L40 76 M250 68 L286 68 M18 192 L58 192 M248 190 L300 190" stroke="#8FCBEF" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
     <path d="M24 116 Q40 78 104 80 Q160 66 206 86 Q240 102 232 144 Q224 186 156 190 Q88 196 50 176 Q16 152 24 116 Z" fill="#E9C46A" stroke="#F4F1EA" stroke-width="3"/>
     <path d="M38 116 Q52 88 106 90 Q156 78 198 96 Q224 110 220 142 Q214 170 160 174 Q100 180 64 166 Q32 148 38 116 Z" fill="#81B29A"/>
     <circle cx="70" cy="104" r="9" fill="#2A9D8F"/>
     <circle cx="96" cy="98" r="8" fill="#2A9D8F"/>
     <circle cx="150" cy="94" r="7" fill="#2A9D8F"/>
     <circle cx="180" cy="100" r="9" fill="#2A9D8F"/>
     <circle cx="206" cy="120" r="8" fill="#2A9D8F"/>
     <circle cx="58" cy="138" r="7" fill="#2A9D8F"/>
     <circle cx="204" cy="150" r="7" fill="#2A9D8F"/>
     <ellipse cx="132" cy="146" rx="56" ry="25" fill="#F4F1EA"/>
     <ellipse cx="132" cy="146" rx="51" ry="21" fill="#F28FB0"/>
     <ellipse cx="116" cy="140" rx="18" ry="5" fill="#F4F1EA" opacity="0.45"/>
     <path d="M252 100 L258 176 L294 176 L300 100 Z" fill="#F4F1EA" opacity="0.85"/>
     <path d="M254 116 L298 116 L294 176 L258 176 Z" fill="#F28FB0"/>
     <circle cx="268" cy="140" r="3" fill="#E56B6F"/>
     <circle cx="284" cy="152" r="2.5" fill="#E07A5F"/>
     <circle cx="274" cy="164" r="2.5" fill="#E56B6F"/>
     <circle cx="288" cy="130" r="2" fill="#F4A261"/>
     <line x1="262" y1="106" x2="266" y2="168" stroke="#F4F1EA" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
    "#DCEEF7",
  ),
  relatedSlugs: ["blood-falls-antarctica", "boiling-river-amazon", "glowing-oceans"],
  vocabulary: [
    {
      id: "halophile",
      term: { en: "halophile", vi: "sinh vật ưa mặn" },
      explanation: {
        en: "A living thing, usually a microbe, that thrives in very salty water that would kill most other life.",
        vi: "Sinh vật, thường là vi sinh vật, sống khỏe trong nước rất mặn, nơi phần lớn sự sống khác không chịu nổi.",
      },
    },
    {
      id: "hypersaline",
      term: { en: "hypersaline", vi: "siêu mặn" },
      explanation: {
        en: "Much saltier than seawater. Seawater is about 3.5 percent salt, and hypersaline lakes can hold several times that.",
        vi: "Mặn hơn nước biển rất nhiều. Nước biển chứa khoảng 3,5% muối, còn hồ siêu mặn có thể chứa gấp nhiều lần như thế.",
      },
    },
    {
      id: "carotenoid",
      term: { en: "carotenoid", vi: "sắc tố carotenoid" },
      explanation: {
        en: "A family of yellow, orange, pink and red pigments made by plants, algae and microbes. Beta-carotene, which makes carrots orange, is one of them.",
        vi: "Một họ sắc tố vàng, cam, hồng và đỏ do thực vật, tảo và vi sinh vật tạo ra. Beta-carotene, chất làm cà rốt có màu cam, là một trong số đó.",
      },
    },
    {
      id: "osmosis",
      term: { en: "osmosis", vi: "thẩm thấu" },
      explanation: {
        en: "The movement of water through a thin barrier, such as the outer skin of a cell, from the less salty side to the saltier side.",
        vi: "Sự di chuyển của nước qua một lớp màng mỏng, như lớp vỏ ngoài của tế bào, từ phía ít mặn sang phía mặn hơn.",
      },
    },
    {
      id: "evaporation",
      term: { en: "evaporation", vi: "sự bay hơi" },
      explanation: {
        en: "When liquid water turns into invisible water vapour and drifts into the air, leaving any dissolved salt behind.",
        vi: "Khi nước ở dạng lỏng biến thành hơi nước vô hình và bay vào không khí, để lại toàn bộ phần muối hòa tan.",
      },
    },
    {
      id: "archaea",
      term: { en: "archaea", vi: "vi khuẩn cổ" },
      explanation: {
        en: "Single-celled microbes that look like bacteria but belong to a separate branch of life. Many of them live in extreme places.",
        vi: "Những vi sinh vật đơn bào trông giống vi khuẩn nhưng thuộc một nhánh sự sống riêng. Nhiều loài sống ở những nơi khắc nghiệt.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Lake Hillier only looks pink because of the light, so a glass of its water would be clear.",
      reality:
        "The colour is in the water itself. Salt-loving microbes packed with pink, orange and red pigments live in it, so the water stays pink even when it is scooped into a bottle.",
    },
    vi: {
      myth: "Hồ Hillier chỉ trông hồng vì ánh sáng, múc một cốc nước lên sẽ thấy trong veo.",
      reality:
        "Màu hồng nằm ngay trong nước. Nước hồ đầy những vi sinh vật ưa mặn mang sắc tố hồng, cam và đỏ, nên dù múc vào chai, nước vẫn hồng như thường.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: what makes Lake Hillier bubblegum pink?",
      choices: [
        "Pink sand on the bottom of the lake",
        "Tiny salt-loving living things full of pigment",
        "The reflection of pink sunsets",
      ],
      correctIndex: 1,
      explanation:
        "The colour comes from microbes, including an alga and salt-loving bacteria and archaea, that are packed with pink, orange and red pigments.",
    },
    vi: {
      question: "Đoán trước: điều gì làm hồ Hillier hồng như kẹo cao su?",
      choices: [
        "Cát màu hồng dưới đáy hồ",
        "Những sinh vật tí hon ưa mặn chứa đầy sắc tố",
        "Bóng hoàng hôn hồng in xuống mặt nước",
      ],
      correctIndex: 1,
      explanation:
        "Màu hồng đến từ vi sinh vật, gồm một loài tảo cùng các vi khuẩn và vi khuẩn cổ ưa mặn, chứa đầy sắc tố hồng, cam và đỏ.",
    },
  },
  coReadPrompts: {
    en: [
      "If you scooped up a cup of Lake Hillier's water, what colour do you think it would be, and why?",
      "How could a lake right next to the sea end up much saltier than the sea itself?",
      "Flamingos turn pink because of what they eat. Can you think of a food that changes the colour of something else?",
    ],
    vi: [
      "Nếu múc một cốc nước hồ Hillier, con đoán nước sẽ có màu gì, và vì sao?",
      "Làm sao một cái hồ nằm sát biển lại có thể mặn hơn cả nước biển?",
      "Chim hồng hạc hồng lên là nhờ thức ăn. Con có biết món ăn nào làm đổi màu một thứ khác không?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why is Lake Hillier pink?",
        dek: "On an island off Australia sits a lake as pink as bubblegum, and its colour comes from tiny living things.",
        body: "Off the south coast of Australia is a wild little island called Middle Island. From a plane, you can see something amazing there: a lake as pink as bubblegum, right next to the deep blue sea. It is called Lake Hillier. Only a thin strip of sand and trees keeps the pink lake and the blue ocean apart.\n\nThe pink is not paint, and it is not a trick of the light. If you scooped some water into a bottle, it would still be pink! The colour comes from tiny living things, far too small to see one by one. One of them is a little alga called Dunaliella. It makes an orange-red colouring, the same kind that makes carrots orange, to shield itself from strong sunshine. Other tiny microbes in the lake are pink and red too.\n\nLake Hillier is very, very salty, much saltier than the sea. Most living things could never survive in it, but these tiny pink ones love salt. There are other pink lakes around the world, and in each one, salt-loving microbes paint the water.",
        keyTakeaways: [
          "Lake Hillier is a bright pink lake on an island off the south coast of Australia.",
          "Its colour comes from tiny salt-loving living things full of pink and orange colouring.",
          "The water is so salty that very few living things can survive there.",
        ],
        didYouKnow:
          "Flamingos are pink for a similar reason. They eat tiny shrimp and algae full of pink and orange colourings, and the colour ends up in their feathers.",
        quiz: {
          question: "What makes Lake Hillier pink?",
          choices: [
            "Pink paint",
            "Tiny salt-loving living things",
            "Pink fish swimming in it",
          ],
          correctIndex: 1,
          explanation:
            "Tiny living things called microbes make pink and orange colourings, and there are so many of them that the whole lake looks pink.",
        },
        previewQuestion: "Guess: if you scooped Lake Hillier's water into a glass, would it still be pink?",
        tryAtHome: {
          title: "Make salt appear from water",
          materials: [
            "A clear cup of room-temperature water",
            "Table salt",
            "A teaspoon",
            "A dark plate or saucer",
            "A sunny windowsill",
            "Red food colouring (if you like)",
          ],
          steps: [
            "Stir one spoonful of salt into the water at a time. Keep going until some salt stays on the bottom and will not disappear. Now the water is as salty as it can get. Do not drink it!",
            "Ask a grown-up to pour a thin layer of the salty water onto the dark plate. Add one drop of red food colouring if you want your own pink lake.",
            "Leave the plate on a sunny windowsill for a few days. As the water dries up into the air, little salt crystals appear. The same thing happens at the edges of very salty lakes.",
          ],
        },
      },
      explorer: {
        title: "The salt-loving microbes that paint a lake pink",
        dek: "Lake Hillier is far saltier than the sea, and the living things that thrive there come armed with bright pigments.",
        body: "Lake Hillier lies on Middle Island, the largest island in the Recherche Archipelago off the south coast of Western Australia. It is a small lake, about 600 metres long, ringed by a crust of white salt and dark green trees. A narrow belt of sand dunes and trees separates it from the Southern Ocean. Seen from the air, the bubblegum-pink water beside the deep blue sea looks almost unreal. In 1802, a British expedition led by the navigator Matthew Flinders, who was mapping the coast of Australia, visited the island and wrote about a small pink lake. It is often said that Flinders spotted it after climbing the island's highest hill.\n\nThe lake is hypersaline, which means much saltier than seawater. It sits in a hollow with no river flowing out, so water leaves mainly by evaporating in the sun and wind. When water evaporates, the salt stays behind. Over long stretches of time, the salt builds up.\n\nThat much salt is a problem for most living things. Because of osmosis, water flows out of a cell toward the saltier side, so an ordinary cell dropped into the lake would shrivel. The lake's microbes have their own tricks. The green alga Dunaliella salina fills itself with glycerol, a sweet, syrupy substance that balances the salt outside. Microbes called halophilic archaea, along with some salt-loving bacteria, take a different route and pack their insides with salt.\n\nMany of these microbes also make carotenoids, pigments in the same family as the orange in carrots. In bright sun, Dunaliella builds up so much beta-carotene that it turns orange-red. The archaea make a red pigment called bacterioruberin. Together, trillions of cells give the lake its pink. Scientists who studied the DNA in the lake's water found many different salt-lovers there, so the colour is probably a team effort.",
        keyTakeaways: [
          "Lake Hillier is a hypersaline lake on Middle Island, off the south coast of Western Australia.",
          "Salt builds up because water leaves the lake mainly by evaporating.",
          "Salt-loving algae, bacteria and archaea full of carotenoid pigments turn the water pink.",
        ],
        didYouKnow:
          "Dunaliella salina can survive in water ranging from only slightly salty to so salty that no more salt will dissolve.",
        quiz: {
          question: "Why is Lake Hillier so much saltier than the sea?",
          choices: [
            "A river carries salt from inland mines into it",
            "Its water leaves mainly by evaporating, which leaves the salt behind",
            "The microbes in it make salt",
          ],
          correctIndex: 1,
          explanation:
            "No river flows out of the lake. Water evaporates in the sun and wind, while the salt stays and slowly builds up.",
        },
        previewQuestion: "How can anything live in water that is saltier than the sea?",
        tryAtHome: {
          title: "How salty can water get?",
          materials: [
            "A measuring jug",
            "A clear glass",
            "Table salt",
            "A teaspoon",
            "A dark plate",
            "A magnifying glass (optional)",
          ],
          steps: [
            "Measure 100 millilitres of room-temperature water into the glass.",
            "Add one level teaspoon of salt, stir for a full minute, and keep count. Repeat until grains stay on the bottom no matter how long you stir. The water is now saturated, which means it cannot hold any more salt. Do not drink it.",
            "Compare your count with seawater. The same amount of seawater holds only a little over half a teaspoon of salt. Roughly how many times saltier is your brine?",
            "Pour a thin layer of your brine onto the dark plate and leave it somewhere warm and sunny. Check it each day with the magnifying glass. What shape are the crystals that appear as the water evaporates? Hint: look for tiny cubes.",
          ],
        },
      },
      adult: {
        title: "Lake Hillier: why an Australian salt lake stays bubblegum pink",
        dek: "On a remote island off Western Australia, a crowd of salt-loving microbes dyes a lake pink. Their colours work as sunscreen.",
        body: "Lake Hillier sits on Middle Island, the largest island of the Recherche Archipelago, off the south coast of Western Australia near Esperance. The lake is roughly 600 metres long, fringed by a white rim of salt and a belt of trees and scrub, and separated from the Southern Ocean only by a narrow strip of dunes. Its water is pink not only from the air but in a jar. Matthew Flinders' expedition on HMS Investigator charted these islands in 1802, and Flinders' account of the voyage is usually cited as the first written description of the lake. He is said to have seen it from the island's highest point, though the details of who first noticed it are not certain. Salt is reported to have been harvested there for a few years in the early 1900s before the venture was abandoned. Today the island is part of a nature reserve, and most people see the lake from the window of a scenic flight.\n\nThe lake is hypersaline, many times saltier than seawater. Its basin is closed: no river drains it, so water leaves mainly by evaporating in the sun and wind, and the dissolved salt stays behind. Over time the brine concentrates until salt crystallises along the shore. Vietnamese readers will know the principle from salt fields such as those at Hòn Khói in Khánh Hòa, where seawater is let into shallow beds and left to the sun and wind until crystals can be raked into white heaps.\n\nVery salty water draws water out of ordinary cells by osmosis, so only specialists live here. The best known is Dunaliella salina, a single-celled green alga that, under strong sunlight and high salt, packs itself with beta-carotene until it looks orange-red. Alongside it live halophilic archaea, which colour themselves with a red pigment called bacterioruberin, and salt-loving bacteria. When researchers with the eXtreme Microbiome Project sampled the lake in 2015 and sequenced its DNA, they found a diverse community of such organisms, with the red bacterium Salinibacter ruber prominent among them. The pink is most likely the combined work of many pigmented species rather than one.\n\nLake Hillier is not the only pink lake. Lake Retba, or Lac Rose, near Dakar in Senegal, is pinkest in the dry season, when its brine is most concentrated. Salt collectors there rub shea butter on their skin to protect it during long hours in the water. In Western Australia, Hutt Lagoon shifts between red, pink and lilac with the season, the weather and the time of day, and Dunaliella is farmed there as a natural source of beta-carotene, used as a food colouring and as a source of vitamin A. Lake Hillier is known for holding its pink far more steadily. No one has pinned down exactly why. A likely reason is that its small, isolated basin stays extremely salty all year, so its pigmented community is never diluted or outcompeted.",
        keyTakeaways: [
          "Lake Hillier is a hypersaline lake on Middle Island, off Western Australia, that stays pink even in a jar.",
          "Its colour comes from salt-loving algae, archaea and bacteria rich in carotenoid pigments.",
          "Pink lakes such as Lake Retba and Hutt Lagoon change with season and salinity, while Lake Hillier stays more constant.",
        ],
        didYouKnow:
          "Many commercial salt works around the world have pink or red ponds. As seawater evaporates and the brine gets saltier, the same kinds of pigmented microbes take over.",
        quiz: {
          question: "What did DNA sequencing of samples taken from Lake Hillier in 2015 suggest about its colour?",
          choices: [
            "It comes from a single kind of alga",
            "It comes from pink minerals on the lake bed",
            "It is probably the work of many pigmented microbes together",
          ],
          correctIndex: 2,
          explanation:
            "The study found a diverse community of salt-lovers, including Salinibacter ruber, archaea and Dunaliella, so the pink is likely a combined effort.",
        },
        previewQuestion: "Why do some salt lakes turn pink, and why does Lake Hillier stay that way?",
      },
      deep_dive: {
        title: "Pink brine biochemistry: carotenoid sunscreens, salt-in cells, and Lake Hillier's microbial crowd",
        dek: "Lake Hillier's colour is a readout of how life copes with extreme salt and light, using two opposite strategies and a shared chemistry of pigments.",
        body: "Lake Hillier is a small closed-basin brine on Middle Island in the Recherche Archipelago. With no outflow, it loses water mainly to evaporation, so dissolved salts accumulate. In lakes like this the brine can approach the point at which sodium chloride crystallises, about 26 percent salt by weight, or roughly seven to eight times the salinity of seawater. At saturation the water activity, a measure of how much water is free to take part in chemistry and biology, falls to about 0.75, close to the lower limit for most life. For a cell, the core problem is osmotic. Water crosses membranes toward the side with more dissolved particles, so an unprotected cell loses water and collapses. Halophiles have solved this in two broad ways.\n\nThe salt-in strategy belongs to the extremely halophilic archaea of the class Halobacteria and to a few bacteria, notably Salinibacter ruber, first described in 2002 from Spanish solar salterns. These cells accumulate potassium and chloride until their cytoplasm is roughly as salty as the brine. That is cheap in energy, but it demands a rebuilt set of proteins. Their surfaces carry an unusual excess of acidic amino acids, which bind water and keep the proteins folded and soluble at molar salt concentrations. Many of these proteins unfold when the salt is removed, and many of the cells burst in dilute water. The alternative is the compatible-solute strategy of the green alga Dunaliella salina. It keeps sodium out and makes glycerol from the products of photosynthesis, building it up to several moles per litre to balance the osmotic pressure outside. Work by Ami Ben-Amotz and Mordhay Avron in the 1970s helped establish glycerol's role. Glycerol leaves enzymes undisturbed, so ordinary biochemistry carries on. Without a rigid cell wall, Dunaliella swells or shrinks within minutes of a salinity change, then adjusts its glycerol to restore its volume. The strategy costs energy but buys flexibility: one species can live in water ranging from barely brackish to saturated.\n\nStrong sunlight on a shallow brine adds a second stress. Salt and scarce nutrients slow growth, so a cell can absorb more light energy than photosynthesis can use. Excited chlorophyll can then pass energy to oxygen, creating singlet oxygen and other reactive species that damage membranes, proteins and DNA. Carotenoids answer in two ways. Their long chains of alternating double bonds, eleven conjugated ones in beta-carotene, absorb blue and green light, which is why they look orange, red or pink. They can also take up the energy of triplet chlorophyll and singlet oxygen and release it harmlessly as heat. Under high light, high salt and nutrient shortage, D. salina stores beta-carotene, a mixture of the all-trans and 9-cis forms, in oily droplets inside its chloroplast, reaching up to around a tenth of its dry weight. There it seems to work mainly as a light screen. Haloarchaea make bacterioruberin, a 50-carbon carotenoid with thirteen conjugated double bonds, which sits in the cell membrane as an antioxidant and may also help stabilise it. Salinibacter carries salinixanthin, which serves as a light-harvesting antenna for xanthorhodopsin, a light-driven proton pump described in 2005.\n\nLake Hillier was long assumed to owe its colour mainly to Dunaliella. When the eXtreme Microbiome Project sampled the lake in 2015 and sequenced the DNA in its water and sediment, the published results described a diverse community: halophilic archaea, salt-loving bacteria with Salinibacter ruber prominent among them, Dunaliella, and many poorly characterised organisms. DNA counts are not pigment measurements, and a single sampling visit cannot capture change across seasons, but the picture points to a colour made by a consortium. At Lake Retba in Senegal and Hutt Lagoon in Western Australia, the colour waxes and wanes as rain dilutes the brine and evaporation concentrates it again, shifting the balance among organisms. Lake Hillier's steadier pink fits a basin that stays extremely salty year-round, though that explanation has not been firmly tested.\n\nThe same pigments travel up food chains. Brine shrimp graze on Dunaliella, and flamingos, which cannot make carotenoids themselves, take them in from shrimp, algae and cyanobacteria. Their bodies convert dietary carotenoids into pink and red forms such as canthaxanthin and deposit them in growing feathers, so chicks hatch grey and turn pink only over time. Zoos add carotenoids to their birds' food for the same reason. Hutt Lagoon closes the loop commercially: there, Dunaliella is grown in large ponds and harvested as a natural source of beta-carotene.",
        keyTakeaways: [
          "Halophiles either load their cells with potassium chloride (salt-in) or keep salt out and balance it with compatible solutes such as glycerol.",
          "Carotenoids such as beta-carotene, bacterioruberin and salinixanthin screen light and quench reactive oxygen, and they are what make brines pink.",
          "DNA sequencing suggests Lake Hillier's colour comes from a diverse consortium, including Salinibacter ruber, not from Dunaliella alone.",
        ],
        didYouKnow:
          "Halophilic archaea are an old nuisance in the food trade. They can grow on heavily salted fish and hides, causing a pink-red spoilage known as red heat.",
        quiz: {
          question: "How does Dunaliella salina cope with the extreme saltiness of the water around it?",
          choices: [
            "It builds up glycerol inside the cell to balance the salt outside",
            "It lets salt flood in and relies on acidic proteins",
            "It grows a thick, rigid wall that blocks water loss",
          ],
          correctIndex: 0,
          explanation:
            "Dunaliella uses the compatible-solute strategy. It keeps sodium out and makes glycerol, which balances the osmotic pressure without disturbing its enzymes.",
        },
        previewQuestion: "What do a pink lake, a flamingo's feathers and a carrot have in common?",
        openQuestions: [
          "Which organisms contribute most of Lake Hillier's pigment, and does the balance between them shift across seasons and years?",
          "Why does Lake Hillier's colour appear steadier than that of other pink lakes, and what roles do its salinity, nutrients and isolation play?",
          "What are the many poorly characterised microbes in hypersaline lakes doing, and could some of them carry new pigments or salt-tolerant enzymes useful to people?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao hồ Hillier lại có màu hồng?",
        dek: "Trên một hòn đảo ngoài khơi nước Úc có một cái hồ hồng như kẹo cao su, và màu hồng ấy đến từ những sinh vật tí hon.",
        body: "Ngoài khơi bờ biển phía nam nước Úc có một hòn đảo hoang tên là đảo Middle. Nhìn từ máy bay xuống, con sẽ thấy một điều thật lạ: một cái hồ hồng như kẹo cao su, nằm ngay cạnh biển xanh thẳm. Đó là hồ Hillier. Giữa hồ hồng và biển xanh chỉ có một dải cát và cây cối mỏng manh.\n\nMàu hồng ấy không phải sơn, cũng không phải ánh sáng đánh lừa mắt mình đâu. Nếu múc nước hồ vào chai, nước vẫn hồng như thường! Màu hồng đến từ vô số sinh vật tí hon, nhỏ tới mức mắt thường không nhìn thấy từng con. Một trong số đó là loài tảo nhỏ tên Dunaliella. Nó tự làm ra một chất màu cam đỏ, cùng họ với chất làm cà rốt có màu cam, để che chắn cho mình trước nắng gắt. Những vi sinh vật khác trong hồ cũng mang màu hồng và đỏ.\n\nNước hồ Hillier mặn lắm, mặn hơn nước biển rất nhiều. Hầu hết sinh vật không thể sống nổi ở đó, nhưng những bạn tí hon màu hồng này lại rất mê muối. Trên thế giới còn có những hồ màu hồng khác, và ở hồ nào cũng vậy, chính các vi sinh vật ưa mặn đã tô màu cho nước.",
        keyTakeaways: [
          "Hồ Hillier là một hồ nước hồng rực trên một hòn đảo ngoài khơi phía nam nước Úc.",
          "Màu hồng đến từ những sinh vật tí hon ưa mặn chứa đầy chất màu hồng và cam.",
          "Nước hồ mặn đến mức rất ít sinh vật sống nổi.",
        ],
        didYouKnow:
          "Chim hồng hạc cũng hồng lên theo cách tương tự. Chúng ăn tôm nhỏ và tảo chứa chất màu hồng, cam, rồi màu ấy đi vào bộ lông của chúng.",
        quiz: {
          question: "Điều gì làm hồ Hillier có màu hồng?",
          choices: [
            "Sơn màu hồng",
            "Những sinh vật tí hon ưa mặn",
            "Đàn cá màu hồng bơi trong hồ",
          ],
          correctIndex: 1,
          explanation:
            "Những sinh vật tí hon gọi là vi sinh vật tạo ra chất màu hồng và cam. Chúng đông đến mức cả mặt hồ nhuốm hồng.",
        },
        previewQuestion: "Đoán xem: múc nước hồ Hillier vào cốc thì nước có còn hồng không?",
        tryAtHome: {
          title: "Làm muối hiện ra từ nước",
          materials: [
            "Một cốc trong đựng nước để nguội ở nhiệt độ phòng",
            "Muối ăn",
            "Một cái thìa nhỏ",
            "Một cái đĩa màu sẫm",
            "Một bậu cửa sổ có nắng",
            "Phẩm màu đỏ (nếu thích)",
          ],
          steps: [
            "Khuấy từng thìa muối vào cốc nước. Cứ thế cho tới khi muối nằm lại dưới đáy, khuấy mãi cũng không tan. Lúc này nước đã mặn hết mức rồi. Con nhớ đừng uống nhé!",
            "Nhờ bố mẹ đổ một lớp nước muối thật mỏng lên đĩa. Nếu thích, con nhỏ thêm một giọt phẩm màu đỏ để có một hồ hồng của riêng mình.",
            "Đặt đĩa lên bậu cửa sổ có nắng vài ngày. Khi nước bay hơi dần vào không khí, những hạt muối nhỏ xíu sẽ hiện ra. Ven bờ những hồ rất mặn cũng diễn ra y như vậy.",
          ],
        },
      },
      explorer: {
        title: "Những vi sinh vật mê muối nhuộm hồng cả một cái hồ",
        dek: "Hồ Hillier mặn hơn nước biển gấp nhiều lần, và những sinh vật sống khỏe ở đó đều mang theo sắc tố rực rỡ.",
        body: "Hồ Hillier nằm trên đảo Middle, hòn đảo lớn nhất của quần đảo Recherche, ngoài khơi bờ biển phía nam bang Tây Úc. Đây là một hồ nhỏ, dài khoảng 600 mét, viền quanh bởi một lớp muối trắng và hàng cây xanh thẫm. Chỉ một dải cồn cát và cây cối hẹp ngăn hồ với Nam Đại Dương. Nhìn từ trên cao, làn nước hồng như kẹo cao su nằm sát biển xanh thẫm trông như một bức tranh bị tô nhầm màu. Năm 1802, đoàn thám hiểm của nhà hàng hải người Anh Matthew Flinders, khi đang vẽ bản đồ bờ biển nước Úc, đã ghé hòn đảo và ghi lại chuyện về một hồ nước nhỏ màu hồng. Người ta thường kể rằng chính Flinders đã nhìn thấy hồ sau khi leo lên điểm cao nhất của đảo.\n\nHồ Hillier siêu mặn, tức là mặn hơn nước biển rất nhiều. Hồ nằm trong một vùng trũng, không có dòng sông nào chảy ra, nên nước chủ yếu chỉ thoát đi bằng cách bay hơi dưới nắng và gió. Nước bay đi, còn muối thì ở lại. Năm này qua năm khác, muối cứ thế tích tụ dần.\n\nNhiều muối như vậy là cả một tai họa với phần lớn sinh vật. Do hiện tượng thẩm thấu, nước sẽ thoát ra khỏi tế bào để đi về phía mặn hơn, nên một tế bào bình thường thả vào hồ sẽ teo tóp lại. Cư dân của hồ Hillier có mẹo riêng. Tảo lục Dunaliella salina tích đầy glycerol, một chất ngọt và sánh như si-rô, để cân bằng với lượng muối bên ngoài. Còn những vi sinh vật gọi là vi khuẩn cổ ưa mặn, cùng một số vi khuẩn ưa mặn, chọn đường khác: chúng nạp hẳn muối vào bên trong cơ thể.\n\nNhiều vi sinh vật trong số này còn tạo ra carotenoid, những sắc tố cùng họ với chất làm cà rốt có màu cam. Dưới nắng gắt, Dunaliella tích beta-carotene nhiều tới mức ngả hẳn sang màu cam đỏ. Vi khuẩn cổ thì tạo ra một sắc tố đỏ tên là bacterioruberin. Hàng nghìn tỷ tế bào như thế góp lại thành màu hồng của hồ. Khi phân tích ADN trong nước hồ, các nhà khoa học tìm thấy rất nhiều loài ưa mặn khác nhau, nên có lẽ màu hồng là công sức của cả một tập thể.",
        keyTakeaways: [
          "Hồ Hillier là một hồ siêu mặn trên đảo Middle, ngoài khơi bờ biển phía nam bang Tây Úc.",
          "Muối tích tụ lại vì nước trong hồ chủ yếu chỉ thoát đi bằng cách bay hơi.",
          "Tảo, vi khuẩn và vi khuẩn cổ ưa mặn chứa sắc tố carotenoid đã nhuộm hồng nước hồ.",
        ],
        didYouKnow:
          "Tảo Dunaliella salina sống được trong nước chỉ hơi lợ, và cả trong nước mặn tới mức không thể hòa tan thêm chút muối nào nữa.",
        quiz: {
          question: "Vì sao hồ Hillier mặn hơn nước biển nhiều đến vậy?",
          choices: [
            "Vì một dòng sông mang muối từ các mỏ trong đất liền đổ vào",
            "Vì nước chủ yếu thoát đi bằng cách bay hơi, để muối ở lại",
            "Vì vi sinh vật trong hồ tự làm ra muối",
          ],
          correctIndex: 1,
          explanation:
            "Không có dòng sông nào chảy ra khỏi hồ. Nước bay hơi dưới nắng và gió, còn muối ở lại và tích tụ dần qua năm tháng.",
        },
        previewQuestion: "Làm sao sinh vật có thể sống trong nước còn mặn hơn cả nước biển?",
        tryAtHome: {
          title: "Nước mặn được tới mức nào?",
          materials: [
            "Một bình đong",
            "Một cốc thủy tinh trong",
            "Muối ăn",
            "Một cái thìa cà phê",
            "Một cái đĩa màu sẫm",
            "Một chiếc kính lúp (nếu có)",
          ],
          steps: [
            "Đong 100 mililit nước ở nhiệt độ phòng vào cốc.",
            "Cho vào một thìa cà phê muối gạt ngang, khuấy đủ một phút rồi ghi lại số thìa. Lặp lại cho tới khi hạt muối nằm lì dưới đáy, khuấy bao lâu cũng không tan. Lúc này nước đã bão hòa, tức là không thể hòa tan thêm muối nữa. Đừng uống thứ nước này nhé.",
            "So với nước biển: cùng lượng nước ấy, nước biển chỉ chứa khoảng hơn nửa thìa muối. Nước muối của con mặn gấp chừng bao nhiêu lần?",
            "Đổ một lớp nước muối mỏng lên đĩa sẫm màu rồi đặt ở chỗ ấm, có nắng. Mỗi ngày con soi bằng kính lúp xem những tinh thể muối hiện ra khi nước bay hơi có hình gì. Gợi ý: hãy tìm những khối vuông nhỏ xíu.",
          ],
        },
      },
      adult: {
        title: "Hồ Hillier: vì sao một hồ muối ở Úc cứ hồng mãi như kẹo cao su",
        dek: "Trên một hòn đảo hoang ngoài khơi Tây Úc, cả một cộng đồng vi sinh vật ưa mặn nhuộm hồng mặt hồ. Màu sắc của chúng thực chất là lớp kem chống nắng.",
        body: "Hồ Hillier nằm trên đảo Middle, hòn đảo lớn nhất quần đảo Recherche, ngoài khơi bờ biển phía nam bang Tây Úc, không xa thị trấn Esperance. Hồ dài chừng 600 mét, viền quanh bằng một vành muối trắng và một dải cây bụi, chỉ cách Nam Đại Dương một dải cồn cát hẹp. Nước hồ không chỉ hồng khi nhìn từ trên cao mà múc vào lọ vẫn hồng. Năm 1802, đoàn thám hiểm của Matthew Flinders trên tàu HMS Investigator khảo sát quần đảo này, và ghi chép của Flinders về chuyến đi thường được xem là mô tả bằng văn bản đầu tiên về hồ. Theo lời kể phổ biến, ông nhìn thấy hồ từ điểm cao nhất của đảo, dù chuyện ai trong đoàn là người đầu tiên để ý tới nó thì không chắc chắn. Theo các tài liệu thường được dẫn, đầu thế kỷ 20 người ta từng khai thác muối ở đây vài năm rồi bỏ dở. Ngày nay hòn đảo thuộc một khu bảo tồn thiên nhiên, và phần lớn du khách chỉ ngắm hồ qua ô cửa sổ của những chuyến bay ngắm cảnh.\n\nHồ Hillier siêu mặn, mặn gấp nhiều lần nước biển. Lòng hồ là một bồn trũng khép kín: không có sông nào thoát nước ra, nên nước chủ yếu mất đi do bay hơi dưới nắng và gió, còn muối hòa tan thì ở lại. Lâu dần nước muối đặc tới mức muối kết tinh quanh bờ. Người Việt hẳn thấy nguyên lý này rất quen. Ở những cánh đồng muối như Hòn Khói (Khánh Hòa), diêm dân dẫn nước biển vào những ô ruộng nông, phó mặc cho nắng và gió, rồi cào muối kết tinh thành từng đống trắng xóa.\n\nNước quá mặn rút nước ra khỏi tế bào thông thường do thẩm thấu, nên chỉ những tay chuyên nghiệp mới sống được ở đây. Nổi tiếng nhất là Dunaliella salina, một loài tảo lục đơn bào. Dưới nắng gắt và độ mặn cao, nó tích beta-carotene nhiều tới mức trông như một đốm cam đỏ. Sống cùng nó là các vi khuẩn cổ ưa mặn, tự nhuộm mình bằng sắc tố đỏ bacterioruberin, cùng nhiều loài vi khuẩn ưa mặn. Năm 2015, các nhà nghiên cứu thuộc Dự án Vi sinh vật Cực đoan (eXtreme Microbiome Project) lấy mẫu ở hồ và giải trình tự ADN. Họ tìm thấy một cộng đồng đa dạng những sinh vật như vậy, trong đó vi khuẩn màu đỏ Salinibacter ruber chiếm phần đáng kể. Màu hồng của hồ nhiều khả năng là tổng hòa của nhiều loài mang sắc tố, chứ không của riêng loài nào.\n\nHồ Hillier không phải hồ hồng duy nhất. Hồ Retba, hay Lac Rose, gần thủ đô Dakar của Senegal, hồng đậm nhất vào mùa khô, khi nước mặn nhất. Những người khai thác muối ở đó thoa bơ shea lên da để bảo vệ da suốt nhiều giờ ngâm mình trong nước. Ngay tại Tây Úc, đầm Hutt đổi màu giữa đỏ, hồng và tím nhạt tùy theo mùa, thời tiết và giờ trong ngày. Ở đó người ta nuôi tảo Dunaliella để lấy beta-carotene tự nhiên, dùng làm phẩm màu thực phẩm và làm tiền chất của vitamin A. So với những hồ này, hồ Hillier nổi tiếng là giữ màu hồng ổn định hơn nhiều. Chưa ai giải thích được chắc chắn vì sao. Một lý do khả dĩ là bồn hồ nhỏ và biệt lập của nó giữ được độ mặn rất cao quanh năm, nên cộng đồng vi sinh vật mang sắc tố không bị pha loãng hay bị loài khác lấn át.",
        keyTakeaways: [
          "Hồ Hillier là một hồ siêu mặn trên đảo Middle, ngoài khơi Tây Úc, múc vào lọ vẫn giữ nguyên màu hồng.",
          "Màu hồng đến từ tảo, vi khuẩn cổ và vi khuẩn ưa mặn giàu sắc tố carotenoid.",
          "Những hồ hồng như Retba hay đầm Hutt đổi màu theo mùa và độ mặn, còn hồ Hillier giữ màu ổn định hơn.",
        ],
        didYouKnow:
          "Nhiều đồng muối công nghiệp trên thế giới có những ô nước màu hồng hoặc đỏ. Khi nước biển bay hơi và ngày càng mặn, chính những loại vi sinh vật mang sắc tố này chiếm lĩnh các ô nước.",
        quiz: {
          question: "Kết quả giải trình tự ADN từ mẫu nước hồ Hillier lấy năm 2015 gợi ý điều gì về màu hồng của hồ?",
          choices: [
            "Màu hồng chỉ do một loài tảo duy nhất tạo ra",
            "Màu hồng đến từ khoáng chất màu hồng dưới đáy hồ",
            "Màu hồng nhiều khả năng do nhiều loài vi sinh vật mang sắc tố cùng tạo nên",
          ],
          correctIndex: 2,
          explanation:
            "Nghiên cứu tìm thấy một cộng đồng ưa mặn đa dạng, gồm Salinibacter ruber, vi khuẩn cổ và Dunaliella, nên màu hồng nhiều khả năng là công sức chung.",
        },
        previewQuestion: "Vì sao một số hồ muối hóa hồng, và vì sao hồ Hillier cứ hồng mãi như thế?",
      },
      deep_dive: {
        title: "Hóa sinh của nước muối hồng: sắc tố chống nắng, tế bào ngậm muối và cộng đồng vi sinh ở hồ Hillier",
        dek: "Màu hồng của hồ Hillier phản chiếu cách sự sống chống chọi với muối và ánh nắng gay gắt, bằng hai chiến lược trái ngược nhau và chung một thứ hóa học sắc tố.",
        body: "Hồ Hillier là một hồ nước mặn nhỏ có lòng chảo khép kín trên đảo Middle, thuộc quần đảo Recherche. Không có dòng chảy ra, hồ mất nước chủ yếu do bay hơi, nên các muối hòa tan cứ thế tích tụ. Ở những hồ như vậy, nước có thể tiến gần tới ngưỡng natri clorua bắt đầu kết tinh, khoảng 26% khối lượng, tức mặn gấp chừng bảy đến tám lần nước biển. Khi bão hòa, hoạt độ nước, đại lượng cho biết bao nhiêu nước còn tự do tham gia vào hóa học và sự sống, tụt xuống khoảng 0,75, sát giới hạn dưới mà phần lớn sinh vật chịu được. Với tế bào, rắc rối cốt lõi nằm ở thẩm thấu. Nước đi qua màng về phía có nhiều phân tử hòa tan hơn, nên một tế bào không được bảo vệ sẽ mất nước và xẹp lại. Sinh vật ưa mặn giải bài toán này theo hai hướng chính.\n\nChiến lược ngậm muối thuộc về các vi khuẩn cổ cực ưa mặn trong lớp Halobacteria và một số ít vi khuẩn, nổi bật là Salinibacter ruber, loài được mô tả lần đầu năm 2002 từ các ruộng muối ở Tây Ban Nha. Những tế bào này tích kali và clorua cho tới khi bào tương mặn xấp xỉ nước muối bên ngoài. Cách này tốn ít năng lượng nhưng buộc cả bộ protein phải được làm lại. Bề mặt protein của chúng mang nhiều axit amin tính axit một cách bất thường, giúp giữ nước quanh phân tử, nhờ đó protein vẫn cuộn gấp đúng và tan được trong nước muối nồng độ hàng mol. Nhiều protein như thế sẽ duỗi ra khi muối bị rút đi, và nhiều tế bào vỡ tung khi rơi vào nước loãng. Hướng còn lại là chiến lược chất tan tương hợp của tảo lục Dunaliella salina. Tảo giữ natri ở bên ngoài, đồng thời tổng hợp glycerol từ sản phẩm quang hợp, tích lũy tới vài mol mỗi lít để cân bằng áp suất thẩm thấu với môi trường. Các công trình của Ami Ben-Amotz và Mordhay Avron từ thập niên 1970 góp phần xác lập vai trò của glycerol. Glycerol không làm phiền enzyme, nên hóa sinh thông thường của tế bào vẫn chạy đều. Không có thành tế bào cứng, Dunaliella phồng lên hoặc co lại chỉ trong vài phút khi độ mặn đổi khác, rồi điều chỉnh lượng glycerol để lấy lại thể tích. Cách này tốn năng lượng nhưng đổi lại sự linh hoạt: cùng một loài sống được từ nước hơi lợ tới nước muối bão hòa.\n\nNắng gắt chiếu xuống một hồ nước muối nông là áp lực thứ hai. Muối và tình trạng thiếu dinh dưỡng làm tế bào chậm lớn, nên nó có thể hấp thụ nhiều năng lượng ánh sáng hơn mức quang hợp dùng hết. Khi đó, diệp lục bị kích thích có thể truyền năng lượng sang oxy, tạo ra oxy đơn bội và các dạng oxy hoạt động khác, vốn phá hủy màng, protein và ADN. Carotenoid chống đỡ theo hai cách. Chuỗi dài các liên kết đôi xen kẽ của chúng, với mười một liên kết đôi liên hợp ở beta-carotene, hấp thụ ánh sáng xanh lam và xanh lục, cũng là lý do chúng mang màu cam, đỏ hay hồng. Chúng còn nhận năng lượng từ diệp lục ở trạng thái bộ ba và từ oxy đơn bội, rồi thải ra vô hại dưới dạng nhiệt. Khi ánh sáng mạnh, độ mặn cao và thiếu dinh dưỡng, D. salina dự trữ beta-carotene, hỗn hợp của dạng all-trans và 9-cis, trong những giọt dầu bên trong lục lạp, có thể lên tới khoảng một phần mười khối lượng khô của tế bào. Ở đó, nó dường như chủ yếu đóng vai một tấm chắn sáng. Vi khuẩn cổ ưa mặn tạo ra bacterioruberin, một carotenoid 50 nguyên tử cacbon với mười ba liên kết đôi liên hợp, nằm trong màng tế bào như một chất chống oxy hóa và có thể còn giúp màng vững hơn. Salinibacter mang salinixanthin, sắc tố làm ăng-ten thu sáng cho xanthorhodopsin, một bơm proton chạy bằng ánh sáng được mô tả năm 2005.\n\nTừ lâu, người ta mặc định màu hồng của hồ Hillier chủ yếu là nhờ Dunaliella. Năm 2015, Dự án Vi sinh vật Cực đoan (eXtreme Microbiome Project) lấy mẫu nước và trầm tích ở hồ rồi giải trình tự ADN. Kết quả công bố mô tả một cộng đồng đa dạng: vi khuẩn cổ ưa mặn, vi khuẩn ưa mặn trong đó Salinibacter ruber nổi bật, Dunaliella, cùng nhiều sinh vật còn rất ít được hiểu biết. Số lượng ADN không phải là phép đo sắc tố, và một lần lấy mẫu không thể ghi lại sự thay đổi qua các mùa, nhưng bức tranh chung cho thấy màu hồng là sản phẩm của cả một tập đoàn. Ở hồ Retba (Senegal) và đầm Hutt (Tây Úc), màu nước đậm lên rồi nhạt đi khi mưa pha loãng nước muối và nắng lại cô đặc nó, làm thay đổi cán cân giữa các loài. Màu hồng ổn định hơn của hồ Hillier phù hợp với một bồn hồ giữ được độ mặn rất cao quanh năm, dù cách giải thích này chưa được kiểm chứng chặt chẽ.\n\nNhững sắc tố ấy còn đi ngược lên chuỗi thức ăn. Tôm ngâm nước mặn (Artemia) ăn tảo Dunaliella, còn hồng hạc, loài chim không tự tạo được carotenoid, nhận chúng từ tôm, tảo và vi khuẩn lam. Cơ thể chim chuyển carotenoid trong thức ăn thành các dạng hồng và đỏ như canthaxanthin rồi đưa vào lông đang mọc, nên chim non nở ra có màu xám và chỉ hồng dần theo thời gian. Các vườn thú bổ sung carotenoid vào thức ăn của hồng hạc cũng vì lý do đó. Đầm Hutt khép lại vòng tròn theo cách thương mại: ở đó, Dunaliella được nuôi trong những ao rộng và thu hoạch làm nguồn beta-carotene tự nhiên.",
        keyTakeaways: [
          "Sinh vật ưa mặn hoặc nạp kali clorua vào tế bào (ngậm muối), hoặc giữ muối bên ngoài và cân bằng bằng chất tan tương hợp như glycerol.",
          "Các carotenoid như beta-carotene, bacterioruberin và salinixanthin chắn sáng và vô hiệu hóa oxy hoạt động, và chính chúng nhuộm hồng nước muối.",
          "Giải trình tự ADN gợi ý màu hồng của hồ Hillier đến từ một tập đoàn đa dạng, có cả Salinibacter ruber, chứ không riêng Dunaliella.",
        ],
        didYouKnow:
          "Vi khuẩn cổ ưa mặn là mối phiền toái lâu đời của nghề chế biến thực phẩm. Chúng có thể mọc trên cá và da thú ướp muối đậm, gây ra kiểu hư hỏng màu đỏ hồng gọi là red heat.",
        quiz: {
          question: "Tảo Dunaliella salina đối phó thế nào với nước cực mặn xung quanh nó?",
          choices: [
            "Tích glycerol trong tế bào để cân bằng với muối bên ngoài",
            "Để muối tràn vào và dựa vào protein tính axit",
            "Mọc một lớp thành dày và cứng để chặn nước thoát ra",
          ],
          correctIndex: 0,
          explanation:
            "Dunaliella dùng chiến lược chất tan tương hợp. Nó giữ natri ở ngoài và tổng hợp glycerol, cân bằng áp suất thẩm thấu mà không làm phiền enzyme.",
        },
        previewQuestion: "Một hồ nước hồng, bộ lông hồng hạc và củ cà rốt có điểm gì chung?",
        openQuestions: [
          "Những sinh vật nào đóng góp phần lớn sắc tố cho hồ Hillier, và cán cân giữa chúng có thay đổi qua các mùa, các năm không?",
          "Vì sao màu của hồ Hillier có vẻ ổn định hơn các hồ hồng khác, và độ mặn, dinh dưỡng cùng sự biệt lập của hồ đóng vai trò gì?",
          "Vô số vi sinh vật còn ít được hiểu biết trong các hồ siêu mặn đang làm gì, và liệu một số loài có mang những sắc tố mới hay enzyme chịu mặn hữu ích cho con người không?",
        ],
      },
    },
  },
});
