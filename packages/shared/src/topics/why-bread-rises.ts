import { defineTopic, svg } from "../define.ts";

export const whyBreadRises = defineTopic({
  slug: "why-bread-rises",
  category: "science",
  widgetId: null,
  illustrationSvg: svg(
    `<path d="M30 100 Q34 60 40 22" stroke="#C9844A" stroke-width="2.5" stroke-linecap="round" fill="none"/>
     <ellipse cx="34" cy="32" rx="4" ry="6.5" fill="#E9C46A"/>
     <ellipse cx="43" cy="40" rx="4" ry="6.5" fill="#E9C46A"/>
     <ellipse cx="32" cy="48" rx="4" ry="6.5" fill="#E9C46A"/>
     <ellipse cx="41" cy="56" rx="4" ry="6.5" fill="#E9C46A"/>
     <ellipse cx="31" cy="64" rx="4" ry="6.5" fill="#E9C46A"/>
     <path d="M86 92 Q78 80 86 70 Q94 60 86 48 M122 90 Q114 78 122 68 Q130 58 122 46 M158 92 Q150 80 158 70 Q166 60 158 48" stroke="#E07A5F" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.55"/>
     <rect x="12" y="146" width="216" height="14" rx="7" fill="#C9844A"/>
     <path d="M14 134 Q50 102 120 100 Q192 100 226 128 Q196 150 120 150 Q46 152 14 134 Z" fill="#F4A261"/>
     <path d="M56 116 Q120 104 186 116" stroke="#F6C453" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>
     <path d="M60 126 Q74 114 90 116 M104 120 Q120 108 136 112 M148 118 Q164 108 178 114" stroke="#E9C46A" stroke-width="6" stroke-linecap="round" fill="none"/>
     <ellipse cx="66" cy="176" rx="36" ry="20" fill="#C9844A"/>
     <ellipse cx="66" cy="176" rx="31" ry="16" fill="#F4F1EA"/>
     <circle cx="52" cy="172" r="3.5" fill="#E9C46A"/>
     <circle cx="68" cy="168" r="4.5" fill="#E9C46A"/>
     <circle cx="84" cy="176" r="3" fill="#E9C46A"/>
     <circle cx="60" cy="182" r="2.5" fill="#E9C46A"/>
     <circle cx="76" cy="184" r="2" fill="#E9C46A"/>
     <circle cx="46" cy="180" r="2" fill="#E9C46A"/>
     <path d="M244 118 Q244 106 254 102 L254 90 L270 90 L270 102 Q280 106 280 118 L280 184 Q280 190 274 190 L250 190 Q244 190 244 184 Z" fill="#8FCBEF" opacity="0.6" stroke="#264653" stroke-width="2"/>
     <path d="M246 150 L278 150 L278 184 Q278 188 274 188 L250 188 Q246 188 246 184 Z" fill="#E9C46A"/>
     <ellipse cx="262" cy="150" rx="16" ry="4" fill="#F4F1EA"/>
     <circle cx="256" cy="136" r="3" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>
     <circle cx="268" cy="124" r="2.5" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>
     <circle cx="260" cy="112" r="2" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>
     <rect x="251" y="80" width="22" height="13" rx="3" fill="#E76F51"/>
     <ellipse cx="262" cy="52" rx="26" ry="30" fill="#E76F51"/>
     <ellipse cx="252" cy="42" rx="5" ry="9" fill="#F4F1EA" opacity="0.5"/>`,
    "#F4E1C1",
  ),
  relatedSlugs: ["why-popcorn-pops", "pho-broth-chemistry", "how-soap-works"],
  vocabulary: [
    {
      id: "yeast",
      term: { en: "yeast", vi: "nấm men" },
      explanation: {
        en: "A tiny single-celled fungus. Baker's yeast feeds on sugar and gives off carbon dioxide gas, which makes dough rise.",
        vi: "Một loài nấm đơn bào tí hon. Men làm bánh ăn đường và nhả ra khí cacbonic, làm cho khối bột nở lên.",
      },
    },
    {
      id: "fermentation",
      term: { en: "fermentation", vi: "lên men" },
      explanation: {
        en: "A way of breaking down sugar without using oxygen. In dough, yeast ferments sugar into carbon dioxide and a little alcohol.",
        vi: "Cách phân giải đường mà không cần dùng oxy. Trong bột bánh, nấm men lên men đường thành khí cacbonic và một chút rượu.",
      },
    },
    {
      id: "gluten",
      term: { en: "gluten", vi: "gluten" },
      explanation: {
        en: "A stretchy network of wheat proteins, glutenin and gliadin, that forms when flour is mixed with water and kneaded. It traps gas bubbles.",
        vi: "Mạng lưới co giãn của các protein lúa mì là glutenin và gliadin, hình thành khi bột mì được trộn với nước và nhồi kỹ. Nó giữ các bọt khí lại.",
      },
    },
    {
      id: "proofing",
      term: { en: "proofing", vi: "ủ bột" },
      explanation: {
        en: "Letting dough rest somewhere warm so the yeast can fill it with gas before baking.",
        vi: "Để khối bột nghỉ ở chỗ ấm cho nấm men lấp đầy khí trước khi đem nướng.",
      },
    },
    {
      id: "oven-spring",
      term: { en: "oven spring", vi: "cú nở trong lò" },
      explanation: {
        en: "The quick puff a loaf gives in its first minutes in a hot oven, as gas expands and yeast makes a last burst of carbon dioxide.",
        vi: "Cú phồng nhanh của ổ bánh trong mấy phút đầu ở lò nóng, khi khí giãn nở và nấm men nhả ra đợt khí cacbonic cuối cùng.",
      },
    },
    {
      id: "maillard-reaction",
      term: { en: "Maillard reaction", vi: "phản ứng Maillard" },
      explanation: {
        en: "A browning reaction between sugars and proteins at high heat. It gives a bread crust its golden brown look and toasty smell.",
        vi: "Phản ứng tạo màu nâu giữa đường và protein ở nhiệt độ cao. Nó cho vỏ bánh màu vàng nâu và mùi thơm nướng.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "The hotter the water, the faster the dough will rise.",
      reality:
        "Warmth speeds yeast up only to a point. Comfortably warm water helps, but water much hotter than about 50 °C starts to harm yeast, and at around 60 °C it dies. Many bakers even let dough rise slowly in a cool place, because a slow rise builds more flavour.",
    },
    vi: {
      myth: "Nước càng nóng thì bột càng nở nhanh.",
      reality:
        "Hơi ấm chỉ giúp nấm men làm việc nhanh hơn đến một mức nào đó. Nước ấm vừa phải thì tốt, nhưng nước nóng quá khoảng 50 °C bắt đầu làm hại nấm men, và tới khoảng 60 °C thì men chết. Nhiều thợ làm bánh còn cố ý ủ bột thật chậm ở chỗ mát, vì bột nở chậm thì bánh đậm vị hơn.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: where do the holes inside a slice of bread come from?",
      choices: [
        "Bubbles of gas made by tiny living yeast cells",
        "Air that the baker pumps into the dough",
        "Water boiling inside the dough",
      ],
      correctIndex: 0,
      explanation:
        "Yeast feeds on sugars in the dough and gives off carbon dioxide. A stretchy gluten network traps the gas in bubbles, and baking sets them in place as holes.",
    },
    vi: {
      question: "Đoán trước: những lỗ nhỏ trong ruột bánh mì từ đâu mà có?",
      choices: [
        "Bọt khí do những tế bào nấm men tí hon tạo ra",
        "Không khí do thợ làm bánh bơm vào bột",
        "Nước sôi sùng sục bên trong khối bột",
      ],
      correctIndex: 0,
      explanation:
        "Nấm men ăn đường trong bột và nhả ra khí cacbonic. Mạng gluten dẻo dai giữ khí lại thành bọt, và khi nướng, các bọt ấy được cố định thành những lỗ nhỏ.",
    },
  },
  coReadPrompts: {
    en: [
      "What does fresh bread smell like to you, and what do you think makes that smell?",
      "Why do you think bakers start work so early in the morning?",
      "If we baked bread together, which step would you most like to do?",
    ],
    vi: [
      "Con thấy bánh mì mới ra lò có mùi gì, và theo con mùi thơm ấy từ đâu mà có?",
      "Theo con, vì sao thợ làm bánh mì phải dậy từ tờ mờ sáng?",
      "Nếu cả nhà cùng làm bánh mì, con muốn làm bước nào nhất?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does bread rise?",
        dek: "Bread puffs up because tiny living yeast cells make bubbles of gas, and stretchy dough holds the bubbles in.",
        body: "Have you ever squeezed a soft piece of bread and looked at all the tiny holes inside? Each hole was once a bubble of gas. The bubbles were made by yeast. Yeast is a tiny living thing, a kind of fungus, so small that you need a microscope to see one.\n\nWhen a baker mixes flour, water and yeast, the yeast wakes up and starts to eat the sugars in the dough. As it eats, it gives off a gas called carbon dioxide. That is the same gas that makes fizzy drinks fizzy. Kneading the dough makes it stretchy, a bit like chewing gum. The stretchy dough holds the bubbles in, so it puffs up like a balloon. Bakers leave the dough to rest somewhere warm while it rises.\n\nIn the hot oven, the bubbles grow even bigger, and the loaf jumps up one last time. Then the heat sets the dough, so the holes stay put. The outside turns golden brown and smells delicious. In Vietnam, a bánh mì loaf has a thin, crackly crust and a soft, airy inside. And the word mì means wheat!",
        keyTakeaways: [
          "Yeast is a tiny living thing that eats sugar and gives off carbon dioxide gas.",
          "Kneading makes dough stretchy, so it can hold the gas bubbles in.",
          "The oven makes the bubbles grow, then sets the bread so the holes stay.",
        ],
        didYouKnow:
          "One spoonful of dried yeast holds billions of tiny yeast cells, resting until they get warm water and food.",
        quiz: {
          question: "What gas does yeast make in bread dough?",
          choices: ["Oxygen", "Carbon dioxide", "Steam"],
          correctIndex: 1,
          explanation:
            "Yeast eats sugar and gives off carbon dioxide, the same gas that makes fizzy drinks bubbly.",
        },
        previewQuestion: "Guess: is the yeast in bread alive?",
        tryAtHome: {
          title: "Blow up a balloon with yeast",
          materials: [
            "A small, clean plastic bottle",
            "A balloon",
            "1 packet of dried yeast (about 7 grams)",
            "1 tablespoon of sugar",
            "About 1 cup of warm, not hot, water",
            "A grown-up to help",
          ],
          steps: [
            "Ask a grown-up to pour the warm water into the bottle. It should feel comfortably warm on your wrist, like bath water, not hot.",
            "Add the sugar and the yeast, then gently swirl the bottle to mix them in.",
            "Stretch the balloon over the neck of the bottle. Put the bottle somewhere warm and check it every 10 minutes. The yeast eats the sugar and makes carbon dioxide, which slowly blows up the balloon.",
            "When you are done, ask the grown-up to pour the mixture away and rinse the bottle.",
          ],
        },
      },
      explorer: {
        title: "Tiny fungi, stretchy dough, and a lot of bubbles",
        dek: "Yeast makes the gas, gluten traps it, and the oven fixes the bubbles in place.",
        body: "Baker's yeast is a single-celled fungus called Saccharomyces cerevisiae. Flour is mostly starch, and enzymes already in the flour slowly break some of that starch into sugars. Yeast cells take in those sugars and ferment them, turning them into carbon dioxide gas and a little alcohol. The carbon dioxide is what makes dough rise. Most of the alcohol escapes during baking.\n\nGas alone is not enough. Something has to hold it. Wheat flour contains two proteins, glutenin and gliadin. When you add water and knead, they link up into a stretchy, springy network called gluten. Kneading lines up and strengthens that network, and it also folds in tiny air bubbles. The yeast's carbon dioxide flows into those bubbles and inflates them, while the gluten stretches around each one like the skin of a balloon.\n\nThat is why bakers knead first and then proof. Proofing means letting the dough rest somewhere warm so the yeast has time to fill it with gas and build flavour. If it rests too long, the gluten gets overstretched and the bubbles collapse.\n\nIn the oven, the loaf puffs up quickly in the first few minutes. This oven spring happens because the gas expands as it heats, and the yeast works faster for a moment before the heat kills it. Then starch soaks up water and swells, and the proteins firm up, so the foam sets into soft crumb. The hot surface browns into a crust. Cakes and muffins often skip yeast and use baking soda or baking powder instead, which make carbon dioxide through a chemical reaction in minutes. Sourdough uses wild yeasts plus bacteria that make the bread pleasantly sour. The crackly bánh mì from the bakery down the street rises through the very same steps.",
        keyTakeaways: [
          "Yeast ferments sugars from flour into carbon dioxide and a little alcohol.",
          "Kneading builds gluten from glutenin and gliadin, a stretchy net that traps the gas.",
          "Oven spring puffs up the loaf, then heat sets the starch and proteins into crumb.",
        ],
        didYouKnow:
          "The name Saccharomyces cerevisiae roughly means sugar fungus of beer. Brewers and bakers have shared yeast for centuries.",
        quiz: {
          question: "What does kneading do to bread dough?",
          choices: [
            "It adds sugar to the dough",
            "It kills the yeast so the bread keeps longer",
            "It builds a stretchy gluten network that can trap gas",
          ],
          correctIndex: 2,
          explanation:
            "Kneading links and lines up glutenin and gliadin into gluten, a stretchy network that holds the yeast's carbon dioxide in bubbles.",
        },
        previewQuestion: "Why does bread dough need kneading before it can rise?",
        tryAtHome: {
          title: "Knead it, stretch it, watch it rise",
          materials: [
            "1 cup (about 125 grams) of plain or bread flour",
            "Half a teaspoon of dried yeast",
            "A pinch of sugar and a pinch of salt",
            "About a third of a cup (80 millilitres) of warm, not hot, water",
            "A large clear glass jar and a rubber band",
            "An adult to help",
          ],
          steps: [
            "With an adult, mix the flour, yeast, sugar and salt in a bowl. Add the warm water a little at a time until a soft dough forms.",
            "Knead the dough on a lightly floured table for about 10 minutes, pushing, folding and turning it, until it feels smooth and springy.",
            "Try the windowpane test. Gently stretch a small piece between your fingers. If it thins into a see-through sheet before tearing, the gluten network is strong.",
            "Press the dough into the jar, slide the rubber band around the jar to mark the top of the dough, and leave it somewhere warm.",
            "Check every 20 minutes for about an hour. How far above the band has the dough risen? Look through the glass for bubbles trapped inside.",
          ],
        },
      },
      adult: {
        title: "Yeast, gluten and oven spring: the three stages of a good rise",
        dek: "A loaf rises in three acts: yeast makes gas, gluten holds it, and the oven sets it. Chemical leaveners and sourdough take different routes to the same bubbles.",
        body: "Every risen bread is a foam that has been set by heat, and the gas comes first. Baker's yeast, Saccharomyces cerevisiae, feeds on sugars, most of them released from starch by enzymes already present in the flour. Inside the dough the yeast ferments those sugars, producing carbon dioxide and ethanol. The carbon dioxide dissolves in the dough's water and then diffuses into tiny air bubbles that were folded in during mixing. Yeast does not create new bubbles. It inflates the ones the baker has already made, which is one reason mixing and kneading matter so much.\n\nHolding the gas is the job of gluten. Wheat contains two families of storage proteins, glutenins and gliadins. Hydrated and worked, they form a network that is both elastic and extensible: glutenins give spring, while gliadins let the dough stretch and flow. Kneading develops and aligns this network until a small piece can be pulled into a thin, translucent film, the baker's windowpane test. Salt tightens it, while lots of bran or too little kneading weakens it. Rye flour forms little useful gluten and relies on sticky fibres instead, and gluten-free breads use starches and gums, so both tend to be denser.\n\nThen comes time. Bulk fermentation, the first rise, builds gas and flavour. The dough is shaped, which redistributes the bubbles, and proofed again. Temperature sets the pace. Yeast works well at roughly 25 to 35 °C, and many bakers deliberately slow things down in a cool room or fridge to build flavour. Overproofed dough has stretched its gluten too far, and the loaf may sag or collapse in the oven.\n\nIn the oven, the loaf rises once more. This oven spring comes from gas expanding as it warms, dissolved carbon dioxide coming out of solution, ethanol and water turning to vapour, and a last burst of yeast activity before the cells die at around 60 °C. Soon after, starch granules absorb water and swell, a process called gelatinisation, and gluten proteins firm up. The foam sets into crumb. The surface dries out and gets far hotter than the inside, which stays below about 100 °C while it still holds water, so the Maillard reaction can brown the crust. Bakers add steam early in the bake to keep the surface soft for oven spring and to give a glossy, crackly crust.\n\nChemical leaveners take a shortcut. Baking soda is sodium bicarbonate, which releases carbon dioxide when it meets an acid such as yogurt or lemon juice. Baking powder packs soda and a dry acid together, and many kinds release some gas when wet and more when heated. They work in minutes, which suits cakes and quick breads, but they add no yeasty flavour. Sourdough goes the slow way. A starter of wild yeasts and lactic acid bacteria raises the dough, while the bacteria make lactic and acetic acids that add tang and help the bread keep.\n\nBánh mì shows how far technique can take one idea. French-style bread arrived in Vietnam during the colonial era, and Vietnamese bakers reshaped it into a shorter, lighter loaf with a thin, crackly crust and an airy crumb, often baked in neighbourhood ovens before dawn.",
        keyTakeaways: [
          "Yeast ferments sugars into carbon dioxide, which inflates tiny air bubbles mixed into the dough.",
          "Kneading and proofing build a gluten network strong and stretchy enough to hold the gas.",
          "Oven spring, starch gelatinisation and the Maillard reaction turn a foam into a loaf with a crust.",
        ],
        didYouKnow:
          "Bread goes stale mainly because its starch slowly recrystallises, not just because it dries out. That is why bread stales faster in the fridge than on the counter.",
        quiz: {
          question: "Why do many bakers add steam to the oven at the start of baking?",
          choices: [
            "To keep the surface soft for oven spring and give a crisp, glossy crust",
            "To kill the yeast faster",
            "To stop the crust from browning at all",
          ],
          correctIndex: 0,
          explanation:
            "Steam delays the crust from setting, so the loaf can expand fully, and it helps the surface starch form a thin, shiny, crackly shell.",
        },
        previewQuestion: "Does yeast make the bubbles in bread, or only fill them?",
      },
      deep_dive: {
        title: "From glucose to crumb: the biochemistry and history of leavened bread",
        dek: "A loaf is applied biochemistry: glycolysis in a fungus, a protein network from wheat, starch turning to gel, and browning chemistry at the surface. Its yeast has a domestic history of its own.",
        body: "Yeast metabolism in dough begins with the sugar supply. Flour holds only a little free sugar, but starch granules damaged during milling are attacked by the flour's own amylases, which release maltose and glucose. Saccharomyces cerevisiae takes up these sugars and runs glycolysis, the ten-step pathway that splits each glucose molecule into two molecules of pyruvate, for a net gain of two ATP and two NADH. With oxygen, yeast could burn pyruvate all the way to carbon dioxide and water, but the little oxygen in a dough is used up quickly, and S. cerevisiae prefers to ferment whenever sugar is plentiful anyway, a trait known as the Crabtree effect. Pyruvate decarboxylase removes carbon dioxide from pyruvate to form acetaldehyde, and alcohol dehydrogenase reduces acetaldehyde to ethanol, regenerating the NAD+ that glycolysis needs to keep running. Overall, one glucose becomes two ethanol and two carbon dioxide. Most of the ethanol evaporates in the oven.\n\nCarbon dioxide first dissolves in the dough's water. Only once the water is saturated does it diffuse into existing gas cells, the nuclei of air trapped during mixing. The bubble structure of the finished crumb is therefore largely set by how the dough was mixed, and yeast inflates cells rather than creating them. Holding them requires gluten. Gliadins are mostly single-chain proteins that act as a plasticiser and give the dough extensibility. Glutenins are joined by disulfide bonds into polymers that rank among the largest proteins found in nature, and they give elasticity. Mixing hydrates both, stretches and aligns the glutenin polymers, and allows thiol-disulfide exchange to rearrange the network. The result is a viscoelastic film around each gas cell that can stretch a long way before it breaks. Strain hardening, the tendency of those films to stiffen as they stretch, helps stop bubbles from merging and escaping.\n\nBaking fixes the foam. As the dough warms, carbon dioxide becomes less soluble, the gas expands, and ethanol and water vaporise into the cells, producing oven spring. Yeast activity peaks and then stops as the cells die at roughly 55 to 60 °C. Starch gelatinisation follows. From around 60 °C, wheat starch granules swell and lose their ordered crystalline structure, though in a dough with limited water the process is only partial. At higher temperatures, gluten proteins cross-link further and set. Late in the bake the cell walls become permeable, and the closed foam turns into an open sponge, letting gas escape without the loaf collapsing. The crumb stays below about 100 °C. At the surface, water evaporates, the temperature climbs well past 100 °C, and the Maillard reaction, described by Louis-Camille Maillard in 1912, takes off: reducing sugars react with amino groups and, through a long cascade of rearrangements, form brown melanoidin pigments and hundreds of aroma compounds. Caramelisation of sugars adds more colour and flavour.\n\nSourdough is older and more complex. A stable starter is a community of yeasts, not always S. cerevisiae, and lactic acid bacteria, which often greatly outnumber the yeasts. A typical species is Fructilactobacillus sanfranciscensis, long known as Lactobacillus sanfranciscensis. The bacteria produce lactic and acetic acids that lower the pH, flavour the bread, slow mould growth and appear to slow staling. Chemical leaveners skip biology entirely. Sodium bicarbonate reacts with an acid to release carbon dioxide, and baking powders pair it with acids that react at different speeds, some as soon as they are wet and some only when heated.\n\nBread is older than farming. Charred crumbs from Shubayqa 1, a hunter-gatherer site in Jordan, show that people were baking flatbread about 14,400 years ago. Leavened bread is harder to date, but by the time of ancient Egypt, bakers and brewers often worked side by side, and yeast probably passed from one craft to the other. For centuries, bread rose on sourdough or, in parts of Europe, on barm, the foam skimmed from fermenting beer. The science arrived in the 19th century. In the late 1850s and 1860s, Louis Pasteur showed that fermentation is the work of living yeast cells. In 1897 Eduard Buchner showed that a cell-free yeast extract could still ferment sugar, which opened the way to enzymology and earned him the 1907 Nobel Prize in Chemistry. Industry followed. During the 19th century, European factories began growing pressed yeast specifically for bakers, and in 1868 Charles and Maximilian Fleischmann began selling compressed yeast in Cincinnati. Dried yeast that kept without refrigeration became widespread around the Second World War.\n\nS. cerevisiae has since become one of biology's favourite organisms. In 1996 it became the first eukaryote, the group that includes plants and animals, to have its complete genome sequenced. Large genome surveys since then suggest that the species' wild roots lie in East Asia, and that strains used for bread, beer and wine form distinct domesticated groups, with many baking strains showing mixed ancestry from beer and wine yeasts. Exactly where and when bread yeast was domesticated is still debated.",
        keyTakeaways: [
          "Yeast runs glycolysis and then alcoholic fermentation, turning each glucose into two ethanol and two carbon dioxide while regenerating NAD+.",
          "Glutenin polymers give elasticity and gliadins give extensibility, forming films that trap carbon dioxide in air cells made during mixing.",
          "Heat drives oven spring, starch gelatinisation and protein setting, while a drying surface lets the Maillard reaction brown the crust.",
        ],
        didYouKnow:
          "One of the key aroma molecules in a wheat bread crust, 2-acetyl-1-pyrroline, is also a main source of the scent of jasmine rice and pandan leaves.",
        quiz: {
          question: "Why does yeast in dough turn pyruvate into ethanol instead of burning it completely?",
          choices: [
            "Ethanol is needed to build the gluten network",
            "Oxygen runs short in dough, and the yeast prefers to ferment when sugar is plentiful",
            "No living cell can break down pyruvate any further",
          ],
          correctIndex: 1,
          explanation:
            "Dough's oxygen is used up quickly, and S. cerevisiae ferments readily when sugar is abundant, the Crabtree effect. Making ethanol regenerates the NAD+ that keeps glycolysis running.",
        },
        previewQuestion: "What does a yeast cell gain by turning sugar into alcohol and gas?",
        openQuestions: [
          "Where and when were bread yeasts domesticated, and how did they split from beer and wine yeasts?",
          "How do the yeasts and bacteria in a sourdough starter keep a stable balance, and why do some starters hold their make-up for years while others shift?",
          "How exactly does the gluten network rearrange during baking, and can bakers reach the same foam stability without gluten?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao bánh mì nở phồng?",
        dek: "Bánh mì nở phồng là nhờ những tế bào nấm men tí hon tạo ra bọt khí, còn khối bột dẻo dai giữ bọt khí ở lại bên trong.",
        body: "Con đã bao giờ bóp nhẹ một miếng bánh mì mềm và nhìn thấy vô số lỗ nhỏ li ti bên trong chưa? Mỗi lỗ nhỏ ấy từng là một bọt khí. Những bọt khí đó do nấm men tạo ra. Nấm men là một sinh vật sống tí hon, thuộc họ nhà nấm, nhỏ đến mức phải dùng kính hiển vi mới thấy được.\n\nKhi thợ làm bánh trộn bột mì, nước và men, nấm men thức dậy và bắt đầu ăn đường có trong bột. Vừa ăn, nó vừa nhả ra một chất khí gọi là khí cacbonic, cũng chính là khí làm nước ngọt có ga sủi bọt lăn tăn. Nhồi bột làm khối bột trở nên dẻo dai, co giãn như kẹo cao su. Khối bột dẻo ấy giữ bọt khí lại, nên nó phồng lên như quả bóng bay. Thợ làm bánh để bột nghỉ ở chỗ ấm cho nó nở.\n\nVào lò nóng, các bọt khí to ra thêm nữa, và ổ bánh phồng lên một lần cuối. Rồi hơi nóng làm khối bột chín cứng lại, nên các lỗ nhỏ được giữ nguyên. Lớp vỏ ngoài chuyển sang vàng nâu, thơm phức. Ổ bánh mì Việt Nam có lớp vỏ mỏng giòn rụm và ruột xốp nhẹ. Con có biết không, chữ \"mì\" trong \"bánh mì\" chính là lúa mì đấy!",
        keyTakeaways: [
          "Nấm men là sinh vật tí hon, ăn đường và nhả ra khí cacbonic.",
          "Nhồi bột làm bột dẻo dai, nhờ đó giữ được bọt khí.",
          "Lò nướng làm bọt khí to ra, rồi làm bánh chín cứng lại để các lỗ nhỏ còn nguyên.",
        ],
        didYouKnow:
          "Một thìa men khô chứa hàng tỉ tế bào nấm men đang nằm im, chỉ chờ có nước ấm và thức ăn là thức dậy.",
        quiz: {
          question: "Nấm men tạo ra khí gì trong bột bánh mì?",
          choices: ["Khí oxy", "Khí cacbonic", "Hơi nước"],
          correctIndex: 1,
          explanation:
            "Nấm men ăn đường và nhả ra khí cacbonic, cũng là khí làm nước ngọt có ga sủi bọt.",
        },
        previewQuestion: "Đoán xem: men trong bánh mì có phải là sinh vật sống không?",
        tryAtHome: {
          title: "Thổi bóng bay bằng nấm men",
          materials: [
            "Một chai nhựa nhỏ, sạch",
            "Một quả bóng bay",
            "Một gói men khô (khoảng 7 gam)",
            "Một thìa canh đường",
            "Khoảng một cốc nước ấm, không nóng",
            "Một người lớn giúp sức",
          ],
          steps: [
            "Nhờ người lớn rót nước ấm vào chai. Nhỏ thử lên cổ tay, nước chỉ cần ấm dễ chịu như nước tắm, không được nóng.",
            "Cho đường và men vào chai rồi xoay nhẹ chai cho men và đường hòa vào nước.",
            "Lồng miệng quả bóng bay chụp kín lên cổ chai. Đặt chai ở chỗ ấm và cứ 10 phút lại xem một lần. Nấm men ăn đường và tạo ra khí cacbonic, làm quả bóng từ từ phồng lên.",
            "Làm xong, nhờ người lớn đổ hỗn hợp đi và rửa sạch chai.",
          ],
        },
      },
      explorer: {
        title: "Nấm men tí hon, bột dẻo dai và vô vàn bọt khí",
        dek: "Nấm men tạo ra khí, gluten giữ khí lại, còn lò nướng cố định các bọt khí ở đúng chỗ của chúng.",
        body: "Men làm bánh là một loài nấm đơn bào có tên khoa học Saccharomyces cerevisiae. Bột mì chủ yếu là tinh bột, và các enzym có sẵn trong bột từ từ cắt một phần tinh bột thành đường. Tế bào nấm men hút lấy lượng đường ấy rồi lên men, biến chúng thành khí cacbonic và một chút rượu. Khí cacbonic làm khối bột nở lên, còn phần lớn rượu bay hơi khi nướng.\n\nChỉ có khí thôi thì chưa đủ, phải có thứ giữ nó lại. Bột mì chứa hai loại protein là glutenin và gliadin. Khi thêm nước và nhồi, chúng liên kết với nhau thành một mạng lưới vừa dai vừa đàn hồi gọi là gluten. Nhồi bột giúp mạng lưới ấy xếp thẳng hàng và chắc hơn, đồng thời cuốn vào vô số bọt khí li ti. Khí cacbonic của nấm men tràn vào những bọt khí ấy và thổi chúng phồng lên, còn gluten căng ra bao quanh từng bọt như lớp vỏ bóng bay.\n\nVì thế thợ làm bánh phải nhồi trước rồi mới ủ. Ủ bột là để khối bột nghỉ ở chỗ ấm, cho nấm men có thời gian lấp đầy khí và tạo hương vị. Nếu ủ quá lâu, gluten bị kéo căng quá mức và bọt khí xẹp xuống.\n\nVào lò, ổ bánh phồng lên nhanh trong mấy phút đầu. Cú nở trong lò này xảy ra vì khí nóng lên thì giãn nở, và nấm men làm việc hăng hái thêm một chút trước khi bị hơi nóng làm chết. Sau đó tinh bột hút nước và trương lên, protein đông cứng lại, nên khối bọt biến thành ruột bánh mềm xốp. Bề mặt nóng rực chuyển thành lớp vỏ vàng nâu. Bánh bông lan hay bánh muffin thường không dùng men mà dùng muối nở hoặc bột nở, chúng tạo ra khí cacbonic bằng phản ứng hóa học chỉ trong vài phút. Còn bánh mì men chua tự nhiên (sourdough) dùng nấm men hoang dã cùng vi khuẩn lactic, khiến bánh có vị chua dịu. Ổ bánh mì giòn rụm ở tiệm đầu ngõ cũng nở lên theo đúng những bước ấy.",
        keyTakeaways: [
          "Nấm men lên men đường từ bột mì thành khí cacbonic và một chút rượu.",
          "Nhồi bột tạo ra gluten từ glutenin và gliadin, một tấm lưới co giãn giữ khí lại.",
          "Cú nở trong lò làm ổ bánh phồng lên, rồi hơi nóng cố định tinh bột và protein thành ruột bánh.",
        ],
        didYouKnow:
          "Cái tên Saccharomyces cerevisiae có nghĩa đại khái là \"nấm đường của bia\". Thợ nấu bia và thợ làm bánh đã dùng chung nấm men suốt nhiều thế kỷ.",
        quiz: {
          question: "Nhồi bột có tác dụng gì với khối bột bánh mì?",
          choices: [
            "Thêm đường vào bột",
            "Làm chết nấm men để bánh giữ được lâu hơn",
            "Tạo ra mạng gluten co giãn có thể giữ khí",
          ],
          correctIndex: 2,
          explanation:
            "Nhồi bột làm glutenin và gliadin liên kết, xếp hàng thành gluten, một mạng lưới co giãn giữ khí cacbonic của nấm men lại thành bọt.",
        },
        previewQuestion: "Vì sao phải nhồi bột thì bánh mì mới nở được?",
        tryAtHome: {
          title: "Nhồi bột, kéo màng và ngắm bột nở",
          materials: [
            "1 cốc (khoảng 125 gam) bột mì đa dụng hoặc bột bánh mì",
            "Nửa thìa cà phê men khô",
            "Một nhúm đường và một nhúm muối",
            "Khoảng 80 mililít nước ấm, không nóng",
            "Một lọ thủy tinh trong cỡ lớn và một sợi dây chun",
            "Một người lớn giúp sức",
          ],
          steps: [
            "Cùng người lớn trộn bột mì, men, đường và muối trong một cái bát. Đổ nước ấm vào từ từ cho đến khi thành một khối bột mềm.",
            "Nhồi bột trên mặt bàn có rắc chút bột khô trong khoảng 10 phút, ấn, gập và xoay khối bột, cho đến khi bột mịn và đàn hồi.",
            "Thử màng bột: kéo nhẹ một mẩu bột nhỏ giữa các ngón tay. Nếu nó mỏng ra thành một lớp màng gần như trong suốt rồi mới rách, mạng gluten đã chắc.",
            "Ấn khối bột vào lọ, lồng sợi dây chun quanh lọ để đánh dấu mặt bột, rồi để lọ ở chỗ ấm.",
            "Cứ 20 phút xem một lần, trong khoảng một giờ. Bột đã nở cao hơn sợi dây chun bao nhiêu? Nhìn qua thành lọ xem có thấy bọt khí bị giữ lại bên trong không.",
          ],
        },
      },
      adult: {
        title: "Men, gluten và cú nở trong lò: ba chặng làm nên một ổ bánh xốp",
        dek: "Một ổ bánh nở qua ba hồi: nấm men tạo khí, gluten giữ khí, lò nướng cố định tất cả. Bột nở hóa học và men chua tự nhiên thì đi những con đường khác để có cùng những bọt khí ấy.",
        body: "Mọi ổ bánh mì đã nở thực chất là một khối bọt được hơi nóng làm cứng lại, và trước hết phải có khí. Men làm bánh, Saccharomyces cerevisiae, sống nhờ đường, phần lớn được các enzym sẵn có trong bột mì cắt ra từ tinh bột. Trong khối bột, nấm men lên men lượng đường ấy, tạo ra khí cacbonic và etanol. Khí cacbonic hòa tan vào nước trong bột rồi khuếch tán vào những bọt khí li ti đã được cuốn vào lúc trộn. Nấm men không tạo ra bọt khí mới, nó chỉ thổi phồng những bọt khí mà người thợ đã tạo sẵn. Đó là một lý do khiến khâu trộn và nhồi quan trọng đến vậy.\n\nGiữ khí là việc của gluten. Lúa mì chứa hai nhóm protein dự trữ là glutenin và gliadin. Khi gặp nước và được nhào trộn, chúng tạo thành một mạng lưới vừa đàn hồi vừa kéo giãn được: glutenin cho độ đàn hồi, còn gliadin giúp bột giãn ra và chảy mềm. Nhồi bột làm mạng lưới này phát triển và xếp hàng, đến khi một mẩu bột có thể kéo thành màng mỏng gần như trong suốt, phép thử màng bột quen thuộc của thợ làm bánh. Muối làm mạng lưới chắc hơn, còn nhiều cám hay nhồi quá ít thì làm nó yếu đi. Bột lúa mạch đen tạo được rất ít gluten hữu ích và phải dựa vào các loại chất xơ dính, còn bánh không gluten dùng tinh bột và chất tạo keo, nên cả hai thường đặc ruột hơn.\n\nRồi đến thời gian. Lần ủ đầu tiên tạo khí và hương vị. Bột được chia, tạo hình, làm các bọt khí phân bố lại, rồi được ủ thêm lần nữa. Nhiệt độ quyết định nhịp độ. Nấm men làm việc tốt trong khoảng 25 đến 35 °C, và nhiều thợ cố ý ủ chậm trong phòng mát hay tủ lạnh để bánh đậm vị hơn. Bột ủ quá đà có mạng gluten bị kéo căng quá mức, và ổ bánh có thể sụp hoặc xẹp ngay trong lò.\n\nTrong lò, ổ bánh nở thêm một lần nữa. Cú nở trong lò đến từ khí giãn nở khi nóng lên, khí cacbonic hòa tan thoát ra khỏi dung dịch, etanol và nước hóa hơi, cùng một đợt hoạt động cuối cùng của nấm men trước khi tế bào chết ở khoảng 60 °C. Ngay sau đó, các hạt tinh bột hút nước và trương phồng, quá trình gọi là hồ hóa, còn protein gluten đông cứng lại. Khối bọt cố định thành ruột bánh. Bề mặt khô dần và nóng hơn hẳn phần ruột, vốn không vượt quá khoảng 100 °C khi còn chứa nước, nhờ vậy phản ứng Maillard mới làm vỏ bánh vàng nâu được. Thợ làm bánh phun hơi nước vào đầu mẻ nướng để bề mặt còn mềm cho bánh kịp nở, đồng thời cho lớp vỏ bóng và giòn.\n\nBột nở hóa học đi đường tắt. Muối nở là natri bicacbonat, nhả khí cacbonic khi gặp axit như sữa chua hay nước cốt chanh. Bột nở trộn sẵn muối nở với một axit khô, và nhiều loại nhả một phần khí khi gặp nước, phần còn lại khi gặp nóng. Chúng làm việc trong vài phút, hợp với bánh bông lan và các loại bánh nhanh, nhưng không mang lại mùi men. Bánh mì men chua tự nhiên thì đi đường chậm. Khối men cái gồm nấm men hoang dã và vi khuẩn lactic làm bột nở, trong khi vi khuẩn tạo ra axit lactic và axit axetic, cho bánh vị chua dịu và giúp bánh để được lâu hơn.\n\nỔ bánh mì Việt Nam cho thấy tay nghề có thể đưa một ý tưởng đi xa đến đâu. Bánh mì kiểu Pháp theo chân người Pháp vào Việt Nam thời thuộc địa, rồi những người thợ Việt biến nó thành ổ bánh ngắn hơn, nhẹ hơn, vỏ mỏng giòn rụm và ruột xốp, thường ra lò từ những lò bánh đầu hẻm khi trời còn chưa sáng.",
        keyTakeaways: [
          "Nấm men lên men đường thành khí cacbonic, thổi phồng những bọt khí li ti đã được trộn vào bột.",
          "Nhồi và ủ bột tạo nên mạng gluten đủ chắc và đủ dẻo để giữ khí.",
          "Cú nở trong lò, sự hồ hóa tinh bột và phản ứng Maillard biến khối bọt thành ổ bánh có vỏ giòn.",
        ],
        didYouKnow:
          "Bánh mì bị cứng chủ yếu vì tinh bột trong bánh từ từ kết tinh trở lại, chứ không chỉ vì khô đi. Vì thế bánh mì để tủ lạnh lại cứng nhanh hơn để ngoài.",
        quiz: {
          question: "Vì sao nhiều thợ làm bánh phun hơi nước vào lò lúc bắt đầu nướng?",
          choices: [
            "Để bề mặt còn mềm cho bánh kịp nở, và cho lớp vỏ giòn, bóng",
            "Để nấm men chết nhanh hơn",
            "Để vỏ bánh hoàn toàn không bị vàng",
          ],
          correctIndex: 0,
          explanation:
            "Hơi nước làm lớp vỏ chậm cứng lại, nhờ đó ổ bánh nở được hết cỡ, đồng thời giúp tinh bột trên bề mặt tạo thành một lớp vỏ mỏng, bóng và giòn.",
        },
        previewQuestion: "Nấm men tạo ra bọt khí trong bánh, hay chỉ thổi phồng chúng?",
      },
      deep_dive: {
        title: "Từ phân tử glucose đến ruột bánh: hóa sinh và lịch sử của bánh mì lên men",
        dek: "Một ổ bánh là hóa sinh ứng dụng: quá trình đường phân trong một loài nấm, mạng protein từ lúa mì, tinh bột hóa hồ và phản ứng tạo màu nâu trên bề mặt. Bản thân nấm men cũng có một lịch sử thuần hóa riêng.",
        body: "Hoạt động của nấm men trong bột bắt đầu từ nguồn đường. Bột mì chỉ có rất ít đường tự do, nhưng các hạt tinh bột bị tổn thương khi xay bị chính enzym amylase trong bột tấn công, giải phóng maltose và glucose. Saccharomyces cerevisiae đưa các loại đường này vào tế bào và tiến hành đường phân, chuỗi mười bước phản ứng tách mỗi phân tử glucose thành hai phân tử pyruvat, thu về hai ATP và hai NADH. Nếu có oxy, nấm men có thể đốt pyruvat đến tận cùng thành khí cacbonic và nước, nhưng lượng oxy ít ỏi trong bột nhanh chóng cạn, và dù sao S. cerevisiae cũng ưu tiên lên men khi đường dồi dào, một đặc điểm gọi là hiệu ứng Crabtree. Enzym pyruvat decarboxylase tách khí cacbonic khỏi pyruvat để tạo acetaldehyde, rồi enzym alcohol dehydrogenase khử acetaldehyde thành etanol, đồng thời tái tạo NAD+ để đường phân tiếp tục chạy. Tính gộp lại, một phân tử glucose cho hai phân tử etanol và hai phân tử khí cacbonic. Phần lớn etanol bay hơi trong lò.\n\nKhí cacbonic trước hết hòa tan vào nước trong bột. Chỉ khi nước đã bão hòa, nó mới khuếch tán vào các bọt khí có sẵn, tức những mầm không khí bị cuốn vào lúc trộn. Vì vậy cấu trúc lỗ của ruột bánh thành phẩm phần lớn đã được định đoạt từ cách trộn bột, và nấm men chỉ thổi phồng chứ không tạo ra bọt khí. Muốn giữ được bọt khí phải có gluten. Gliadin phần lớn là protein mạch đơn, đóng vai trò như chất hóa dẻo, cho bột khả năng kéo giãn. Glutenin được nối với nhau bằng cầu disulfide thành những polyme thuộc hàng protein lớn nhất trong tự nhiên, mang lại độ đàn hồi. Quá trình trộn làm cả hai ngậm nước, kéo căng và sắp thẳng hàng các polyme glutenin, đồng thời phản ứng trao đổi thiol-disulfide cho phép mạng lưới tự sắp xếp lại. Kết quả là một lớp màng nhớt đàn hồi bao quanh từng bọt khí, có thể giãn rất nhiều trước khi rách. Hiện tượng hóa bền khi kéo giãn, tức màng càng bị kéo càng cứng lại, giúp các bọt khí không nhập vào nhau rồi thoát ra ngoài.\n\nNướng là để cố định khối bọt. Khi bột nóng dần, khí cacbonic kém tan hơn, khí giãn nở, etanol và nước hóa hơi vào các bọt khí, tạo nên cú nở trong lò. Hoạt động của nấm men lên đến đỉnh rồi dừng hẳn khi tế bào chết ở khoảng 55 đến 60 °C. Tiếp theo là sự hồ hóa tinh bột: từ khoảng 60 °C, các hạt tinh bột lúa mì trương lên và mất dần cấu trúc tinh thể trật tự, dù trong khối bột ít nước, quá trình này chỉ diễn ra một phần. Nhiệt độ lên cao hơn nữa, các protein gluten liên kết chéo thêm và cứng lại. Gần cuối mẻ nướng, vách các bọt khí trở nên thấm khí, khối bọt kín chuyển thành một miếng xốp hở, nhờ vậy khí thoát ra được mà ổ bánh không xẹp. Ruột bánh không vượt quá khoảng 100 °C. Ở bề mặt, nước bay hơi hết, nhiệt độ vượt xa 100 °C, mở đường cho phản ứng Maillard, được Louis-Camille Maillard mô tả năm 1912: đường khử phản ứng với nhóm amin, qua một chuỗi dài biến đổi tạo ra các sắc tố nâu melanoidin và hàng trăm hợp chất thơm. Đường bị caramen hóa cũng góp thêm màu và mùi.\n\nBánh mì men chua tự nhiên lâu đời hơn và phức tạp hơn. Một khối men cái ổn định là cả một quần xã gồm nấm men, không phải lúc nào cũng là S. cerevisiae, và vi khuẩn lactic, mà số lượng vi khuẩn thường đông hơn nấm men rất nhiều. Một loài tiêu biểu là Fructilactobacillus sanfranciscensis, trước kia mang tên Lactobacillus sanfranciscensis. Vi khuẩn tạo ra axit lactic và axit axetic, làm giảm pH, tạo hương vị, kìm hãm nấm mốc và dường như làm bánh lâu bị cứng hơn. Bột nở hóa học thì bỏ qua hẳn sinh học. Natri bicacbonat phản ứng với axit để nhả khí cacbonic, và bột nở ghép nó với những axit phản ứng ở tốc độ khác nhau, có loại phản ứng ngay khi gặp nước, có loại chỉ khi gặp nóng.\n\nBánh mì còn có trước cả nông nghiệp. Những mẩu vụn cháy thành than tìm thấy ở Shubayqa 1, một khu di chỉ của người săn bắt hái lượm ở Jordan, cho thấy con người đã nướng bánh dẹt từ khoảng 14.400 năm trước. Bánh mì lên men khó xác định niên đại hơn, nhưng đến thời Ai Cập cổ đại, thợ làm bánh và thợ nấu bia thường làm việc cạnh nhau, và rất có thể nấm men đã được truyền từ nghề này sang nghề kia. Suốt nhiều thế kỷ, bánh mì nở nhờ men chua tự nhiên hoặc, ở một số vùng châu Âu, nhờ lớp bọt men vớt từ thùng bia đang lên men. Khoa học chỉ đến vào thế kỷ 19. Cuối thập niên 1850 và trong thập niên 1860, Louis Pasteur chứng minh rằng lên men là việc của những tế bào nấm men sống. Năm 1897, Eduard Buchner cho thấy dịch chiết nấm men không còn tế bào vẫn lên men được đường, mở đường cho ngành enzym học và mang về cho ông giải Nobel Hóa học năm 1907. Công nghiệp theo sau. Trong thế kỷ 19, các xưởng ở châu Âu bắt đầu nuôi men ép dành riêng cho thợ làm bánh, và năm 1868, hai anh em Charles và Maximilian Fleischmann bắt đầu bán men ép ở Cincinnati, Mỹ. Men khô bảo quản được mà không cần tủ lạnh trở nên phổ biến vào khoảng thời Chiến tranh thế giới thứ hai.\n\nTừ đó S. cerevisiae trở thành một trong những sinh vật được giới sinh học yêu chuộng nhất. Năm 1996, nó trở thành sinh vật nhân thực đầu tiên, nhóm bao gồm cả thực vật và động vật, được giải trình tự toàn bộ hệ gen. Các khảo sát hệ gen quy mô lớn sau này gợi ý rằng tổ tiên hoang dã của loài nằm ở Đông Á, và các chủng dùng làm bánh mì, nấu bia, làm rượu vang tạo thành những nhóm thuần hóa riêng, trong đó nhiều chủng men bánh mì mang dòng dõi pha trộn giữa men bia và men rượu vang. Men bánh mì được thuần hóa ở đâu và khi nào thì vẫn đang được tranh luận.",
        keyTakeaways: [
          "Nấm men tiến hành đường phân rồi lên men rượu, biến mỗi phân tử glucose thành hai etanol và hai khí cacbonic, đồng thời tái tạo NAD+.",
          "Polyme glutenin cho độ đàn hồi, gliadin cho khả năng kéo giãn, cùng tạo màng giữ khí cacbonic trong các bọt khí hình thành lúc trộn.",
          "Hơi nóng gây ra cú nở trong lò, sự hồ hóa tinh bột và sự đông cứng của protein, còn bề mặt khô đi cho phép phản ứng Maillard làm vỏ bánh vàng nâu.",
        ],
        didYouKnow:
          "Một trong những phân tử tạo mùi chủ chốt của vỏ bánh mì, 2-acetyl-1-pyrroline, cũng là nguồn hương chính của gạo thơm và lá dứa.",
        quiz: {
          question: "Vì sao nấm men trong bột biến pyruvat thành etanol thay vì đốt cháy hoàn toàn?",
          choices: [
            "Vì cần etanol để tạo mạng gluten",
            "Vì oxy trong bột nhanh cạn, và nấm men ưu tiên lên men khi đường dồi dào",
            "Vì không tế bào sống nào phân giải pyruvat thêm được nữa",
          ],
          correctIndex: 1,
          explanation:
            "Oxy trong bột cạn rất nhanh, và S. cerevisiae sẵn sàng lên men khi đường dồi dào, tức hiệu ứng Crabtree. Tạo ra etanol giúp tái tạo NAD+ để đường phân tiếp tục.",
        },
        previewQuestion: "Một tế bào nấm men được lợi gì khi biến đường thành rượu và khí?",
        openQuestions: [
          "Men bánh mì được thuần hóa ở đâu và khi nào, và chúng đã tách khỏi men bia, men rượu vang ra sao?",
          "Nấm men và vi khuẩn trong khối men cái giữ thế cân bằng ổn định bằng cách nào, và vì sao có khối men giữ nguyên thành phần suốt nhiều năm còn có khối lại thay đổi?",
          "Mạng gluten tự sắp xếp lại chính xác ra sao trong lúc nướng, và liệu có thể đạt được độ bền của khối bọt như thế mà không cần gluten?",
        ],
      },
    },
  },
});
