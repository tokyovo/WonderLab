import { defineTopic, svg } from "../define.ts";

export const howCutsHeal = defineTopic({
  slug: "how-cuts-heal",
  category: "human_body",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="278" cy="30" r="16" fill="#F4F1EA"/>
     <path d="M278 21 L278 39 M269 30 L287 30" stroke="#E56B6F" stroke-width="5" stroke-linecap="round"/>
     <circle cx="34" cy="26" r="4" fill="#F4F1EA" opacity="0.7"/>
     <circle cx="62" cy="40" r="2.5" fill="#F4F1EA" opacity="0.7"/>
     <rect x="0" y="62" width="320" height="138" fill="#F4E1C1"/>
     <path d="M0 196 C40 186 70 176 110 168 S150 156 154 142 M320 192 C280 188 248 178 214 172 S172 160 166 142" stroke="#E56B6F" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.6"/>
     <polygon points="0,62 140,62 148,80 0,80" fill="#F4A261"/>
     <polygon points="180,62 320,62 320,80 172,80" fill="#F4A261"/>
     <polygon points="140,62 180,62 164,142 156,142" fill="#E56B6F" opacity="0.4"/>
     <path d="M145 82 L168 126 M175 82 L152 126 M147 96 L173 96 M151 112 L169 112" stroke="#C45C4A" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
     <ellipse cx="149" cy="83" rx="6" ry="3.5" fill="#F4A261"/>
     <ellipse cx="171" cy="83" rx="6" ry="3.5" fill="#F4A261"/>
     <ellipse cx="157" cy="92" rx="5" ry="3.5" fill="#C45C4A"/>
     <ellipse cx="166" cy="104" rx="5" ry="3.5" fill="#C45C4A"/>
     <ellipse cx="158" cy="120" rx="4.5" ry="3" fill="#C45C4A"/>
     <ellipse cx="150" cy="104" rx="3" ry="2" fill="#F6C453"/>
     <ellipse cx="169" cy="88" rx="3" ry="2" fill="#F6C453"/>
     <ellipse cx="163" cy="130" rx="2.5" ry="1.8" fill="#F6C453"/>
     <path d="M100 112 C116 108 124 120 120 132 C128 140 120 154 106 152 C96 160 80 154 82 142 C72 134 80 116 100 112 Z" fill="#6D597A"/>
     <circle cx="96" cy="130" r="2.6" fill="#F4F1EA"/>
     <circle cx="108" cy="130" r="2.6" fill="#F4F1EA"/>
     <path d="M96 139 Q102 144 108 139" stroke="#F4F1EA" stroke-width="2" stroke-linecap="round" fill="none"/>
     <path d="M132 115 L132 133 M123 124 L141 124 M126 118 L138 130 M138 118 L126 130" stroke="#2A9D8F" stroke-width="2" stroke-linecap="round"/>
     <circle cx="132" cy="124" r="5.5" fill="#2A9D8F"/>
     <path d="M196 132 Q222 118 250 132 Q222 146 196 132 Z" fill="#E07A5F"/>
     <ellipse cx="223" cy="132" rx="6" ry="4" fill="#C45C4A"/>
     <path d="M190 172 Q214 160 240 172 Q214 184 190 172 Z" fill="#E07A5F"/>
     <ellipse cx="215" cy="172" rx="5.5" ry="3.5" fill="#C45C4A"/>
     <path d="M196 132 Q184 136 170 134 M190 172 Q176 166 164 158 M192 168 Q180 158 168 150" stroke="#8C7A66" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
     <rect x="100" y="46" width="120" height="28" rx="14" fill="#E9C46A"/>
     <rect x="136" y="50" width="48" height="20" rx="5" fill="#F4F1EA"/>
     <path d="M112 56 L112 56.1 M122 64 L122 64.1 M112 66 L112 66.1 M208 56 L208 56.1 M198 64 L198 64.1 M208 66 L208 66.1" stroke="#C45C4A" stroke-width="3" stroke-linecap="round" opacity="0.45"/>`,
    "#81B29A",
  ),
  relatedSlugs: ["vaccines-train-immunity", "why-we-get-goosebumps", "why-do-cats-purr"],
  vocabulary: [
    {
      id: "platelet",
      term: { en: "platelet", vi: "tiểu cầu" },
      explanation: {
        en: "A tiny cell fragment in the blood. Platelets rush to a wound and clump together to plug it.",
        vi: "Mảnh tế bào rất nhỏ trong máu. Tiểu cầu kéo đến vết thương và kết lại với nhau để bịt chỗ hở.",
      },
    },
    {
      id: "fibrin",
      term: { en: "fibrin", vi: "sợi huyết (fibrin)" },
      explanation: {
        en: "Long, sticky protein threads that form a net in a wound and trap blood cells into a clot.",
        vi: "Những sợi protein dài và dính, đan thành lưới ở vết thương, giữ các tế bào máu lại thành cục máu đông.",
      },
    },
    {
      id: "macrophage",
      term: { en: "macrophage", vi: "đại thực bào" },
      explanation: {
        en: "A large white blood cell that swallows germs and debris, then sends signals that start the repairs.",
        vi: "Một loại bạch cầu lớn, nuốt vi khuẩn và mảnh vụn rồi phát tín hiệu để khởi động việc sửa chữa.",
      },
    },
    {
      id: "fibroblast",
      term: { en: "fibroblast", vi: "nguyên bào sợi" },
      explanation: {
        en: "A cell that rebuilds the skin's deeper layer by making collagen and other support materials.",
        vi: "Loại tế bào xây lại lớp da bên dưới bằng cách tạo ra collagen và những vật liệu nâng đỡ khác.",
      },
    },
    {
      id: "collagen",
      term: { en: "collagen", vi: "collagen" },
      explanation: {
        en: "A tough, rope-like protein that gives skin and scars their strength.",
        vi: "Một loại protein dai, giống những sợi thừng tí hon, giúp da và sẹo bền chắc.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "A cut heals best if you leave it uncovered so it can breathe.",
      reality:
        "Small cuts usually heal faster and scar less when they are rinsed with clean water, covered, and kept slightly moist. Skin cells crawl across a moist surface much more easily than they can tunnel under a dry, hard scab.",
    },
    vi: {
      myth: "Vết thương cứ để hở cho thoáng thì mau lành hơn.",
      reality:
        "Vết đứt nhỏ thường lành nhanh hơn và ít sẹo hơn khi được rửa bằng nước sạch, băng lại và giữ ẩm vừa phải. Tế bào da bò qua một bề mặt ẩm dễ hơn nhiều so với việc phải luồn dưới lớp vảy khô cứng.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how strong is a healed scar compared with the skin that was there before?",
      choices: [
        "Even stronger than it was before",
        "Weaker, no matter how long you wait",
        "Exactly as strong as before",
      ],
      correctIndex: 1,
      explanation:
        "Scar tissue is a tough patch, but its collagen is arranged differently. It reaches at most about 80 percent of the strength of the original skin.",
    },
    vi: {
      question: "Đoán trước: vết sẹo đã lành chắc đến mức nào so với làn da trước đó?",
      choices: [
        "Còn chắc hơn cả da lúc trước",
        "Yếu hơn, dù chờ bao lâu",
        "Chắc y như da lúc trước",
      ],
      correctIndex: 1,
      explanation:
        "Mô sẹo là một miếng vá khá dai, nhưng collagen trong đó được xếp khác đi. Nó chỉ chắc tối đa khoảng 80 phần trăm so với làn da ban đầu.",
    },
  },
  coReadPrompts: {
    en: [
      "Think of a scrape you had. What did it look like after one day, one week, and one month?",
      "Why do you think picking a scab can slow down healing?",
      "If you could borrow one animal's healing superpower, like the axolotl's, what would you choose?",
    ],
    vi: [
      "Con nhớ lại một lần bị trầy da nhé. Sau một ngày, một tuần và một tháng, chỗ đó trông thế nào?",
      "Theo con, vì sao cạy vảy lại làm vết thương lâu lành hơn?",
      "Nếu được mượn siêu năng lực chữa lành của một loài vật, như kỳ giông axolotl, con sẽ chọn gì?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does a cut heal itself?",
        dek: "Your body has its own repair crew. It plugs the leak, cleans up germs, and builds new skin.",
        body: "When you get a small cut, your body starts fixing it right away. First it plugs the leak. Tiny bits in your blood called platelets rush to the cut and stick together. They help make sticky threads that catch blood cells, like a net catching fish. That makes a clot, and on top of your skin the clot dries into a hard, crusty scab.\n\nNext, the cleaning crew arrives. Special white blood cells gobble up germs and dirt. While they work, the skin around the cut may look a little pink and feel a little warm. That is normal.\n\nThen the builders get busy. Under the scab, new skin cells creep in from the edges and slowly close the gap. When the new skin is ready, the scab falls off by itself. You can help: rinse the cut with clean water, cover it with a bandage, try not to pick the scab, and always tell a grown-up. A deep cut, or one that will not stop bleeding, needs a doctor or nurse.",
        keyTakeaways: [
          "Platelets and sticky threads make a clot that dries into a scab.",
          "White blood cells clean germs out of the cut.",
          "New skin grows in from the edges, and then the scab falls off.",
        ],
        didYouKnow:
          "A scab works like a bandage your body makes for itself. It helps keep germs out while new skin grows underneath.",
        quiz: {
          question: "What does a scab do?",
          choices: [
            "It slowly makes the cut bigger",
            "It covers the cut like a lid",
            "It turns into a new piece of bone",
          ],
          correctIndex: 1,
          explanation:
            "A scab is a dried clot. It covers the cut like a natural bandage while new skin grows underneath.",
        },
        previewQuestion: "Guess: what is a scab made of?",
        tryAtHome: {
          title: "Build a clot net",
          materials: [
            "A mesh fruit bag or a small sieve",
            "A handful of dried red beans or lentils",
            "A cup of water",
            "A bowl",
          ],
          steps: [
            "Hold the mesh bag or sieve over the bowl.",
            "Tip the beans into the cup of water, then slowly pour everything through the mesh.",
            "Look! The water runs through, but the beans get caught and pile up. Your blood makes a net of sticky threads that catches blood cells the same way, and packed together they plug the cut.",
          ],
        },
      },
      explorer: {
        title: "The four-stage repair crew inside your skin",
        dek: "A cut heals in four overlapping stages: stop the bleeding, clean up, rebuild, and strengthen.",
        body: "A cut heals in four stages that overlap, like relay runners passing the baton while still running. Stage one, stopping the bleeding, starts within seconds. Damaged blood vessels narrow to slow the flow. Platelets, tiny cell fragments in the blood, stick to the torn edges and to each other to form a plug. A chain of chemical reactions then turns fibrinogen, a protein dissolved in the blood, into long threads of fibrin. The fibrin mesh traps red blood cells and firms up into a clot. At the surface, the clot dries into a scab.\n\nStage two is cleanup. Within hours, white blood cells called neutrophils arrive and destroy bacteria. Over the next few days, larger cells called macrophages take over. They swallow germs, dead cells, and debris, and send out signals that call in the builders. Nearby blood vessels widen and leak a little fluid, so the area turns red, warm, and slightly puffy. That is inflammation, and in a healing cut it means the crew is at work.\n\nStage three is rebuilding. Cells called fibroblasts move in and spin out collagen, a tough protein that works like scaffolding. New tiny blood vessels sprout to supply the work site, and skin cells crawl in from the edges to seal the surface. Stage four, strengthening, lasts for months. The collagen is rearranged into a scar that slowly flattens and fades, but it never becomes quite as strong as the skin it replaced.",
        keyTakeaways: [
          "Platelets and fibrin form a clot that stops the bleeding and becomes a scab.",
          "Neutrophils and macrophages clear germs and debris, which causes redness and warmth.",
          "Fibroblasts lay down collagen, skin cells close the gap, and the scar strengthens for months.",
        ],
        didYouKnow:
          "Fibrinogen, the raw material for fibrin threads, floats in your blood all the time without sticking to anything. Only an injury switches it on.",
        quiz: {
          question: "Which cells lay down collagen to rebuild the skin?",
          choices: ["Fibroblasts", "Platelets", "Red blood cells"],
          correctIndex: 0,
          explanation:
            "Fibroblasts move into the wound and produce collagen, the protein scaffolding of the new tissue.",
        },
        previewQuestion: "Why does the skin around a cut turn red and warm?",
        tryAtHome: {
          title: "Turn a liquid protein into clumps",
          materials: [
            "Half a cup of warm milk (ask an adult to warm it)",
            "1 tablespoon of vinegar or lemon juice",
            "A spoon",
            "A small sieve or a clean cloth",
          ],
          steps: [
            "Pour the warm milk into a cup and stir in the vinegar.",
            "Watch for a minute. White clumps appear as proteins in the milk start sticking together.",
            "Pour the mixture through the sieve and gently squeeze the clumps. They feel rubbery. The chemistry is different, but blood does something similar when an enzyme turns fibrinogen, a dissolved protein, into sticky fibrin threads.",
          ],
        },
      },
      adult: {
        title: "How a cut heals, and why it leaves a scar",
        dek: "Skin repairs itself in four overlapping stages, and the patch it ends up with works well but is never quite as good as new.",
        body: "Wound healing is usually described in four overlapping phases. The first, hemostasis, begins within seconds. Injured vessels constrict, platelets stick to exposed collagen and to one another, and the clotting cascade converts the blood protein fibrinogen into strands of fibrin that bind platelets and red cells into a clot. The clot plugs the leak, gives incoming cells a scaffold to crawl along, and releases growth factors that help start the next phase. At the surface it dries into a scab.\n\nInflammation follows within hours. Neutrophils arrive first to kill bacteria. Over the next few days macrophages take the lead, clearing debris and dead cells and releasing signals that recruit repair cells. Local vessels widen and leak, producing the familiar redness, warmth, and mild swelling. In a clean wound this settles within days. Redness that keeps spreading, worsening pain, pus, or fever suggests infection and is a reason to see a doctor.\n\nIn the proliferative phase, which lasts weeks, fibroblasts lay down collagen and new capillaries sprout, together forming granulation tissue, the moist pink layer at the base of a healing wound. Keratinocytes, the main cells of the epidermis, migrate in from the wound edges. In a classic 1962 experiment in pigs, George Winter found that shallow wounds kept moist under a film resurfaced faster than wounds left to dry under a scab, because cells could travel across the surface instead of burrowing beneath the crust. That is the basis for current advice: rinse a small cut with clean water, cover it, and keep it lightly moist. Strong antiseptics such as hydrogen peroxide or rubbing alcohol are not needed for most minor cuts and can irritate healing tissue.\n\nRemodeling is the longest phase, running for months and sometimes more than a year. Early collagen, much of it type III, is gradually replaced by sturdier type I collagen and realigned, and the scar flattens and pales. Still, a scar is a patch, not a copy. It lacks hair follicles and sweat glands, its collagen lies in denser, more parallel bundles than the basket-weave of normal skin, and it typically regains at most about 80 percent of the original strength. Deep or gaping cuts, bleeding that does not stop with steady pressure, and dirty wounds or bites need medical care, and they are a good prompt to check that tetanus shots are up to date.",
        keyTakeaways: [
          "Healing runs through hemostasis, inflammation, rebuilding, and remodeling, and the stages overlap.",
          "Small cuts heal best when rinsed with clean water, covered, and kept lightly moist.",
          "A scar is a working patch that regains at most about 80 percent of the skin's strength.",
        ],
        didYouKnow:
          "Wounds inside the mouth usually heal faster and leave less scarring than similar wounds on the skin.",
        quiz: {
          question: "What did George Winter's 1962 experiments in pigs show about shallow wounds?",
          choices: [
            "They heal fastest when left open to dry",
            "They need a hard scab before they can heal at all",
            "They close faster when kept moist",
          ],
          correctIndex: 2,
          explanation:
            "Under a moist film, skin cells crossed the wound surface more easily instead of burrowing under a dry scab.",
        },
        previewQuestion: "Is a healed scar as strong as the skin it replaced?",
      },
      deep_dive: {
        title: "Repair or regenerate? Why adult skin scars and some animals do not",
        dek: "Fetal skin, spiny mice, and axolotls show that scarring is not the only way to close a wound, while chronic wounds show how healing can stall.",
        body: "Adult mammalian skin heals by repair rather than regeneration. Hemostasis, inflammation, proliferation, and remodeling close a wound quickly, but they fill the lost dermis with fibrotic scar instead of rebuilding hair follicles, glands, and the original collagen architecture. Scar collagen lies in dense, parallel bundles, and its tensile strength plateaus at roughly 70 to 80 percent of uninjured skin. A common explanation is that, for a wild animal, sealing a wound fast against blood loss and infection mattered more than restoring it perfectly. That trade-off is a plausible argument, not a measured fact.\n\nThe strongest evidence that mammals can do better comes from early fetal skin. In humans and several other mammals, wounds made early in gestation heal with little or no scar, and the ability fades later in development. In humans the switch is often placed around 24 weeks of gestation, though the timing varies between studies and with wound size. Early fetal wounds show weaker inflammation, a matrix richer in hyaluronic acid, a higher ratio of type III to type I collagen, and a different balance of TGF-β signals, with relatively more TGF-β3 and less TGF-β1. Adult oral mucosa also heals with less scarring than skin. Turning these clues into therapy has been hard. A drug based on TGF-β3 reached late-stage clinical trials for scar reduction and did not show a clear benefit.\n\nSome animals regenerate as adults. African spiny mice, of the genus Acomys, have fragile skin that tears away when they are grabbed, which may help them escape predators. In 2012, Ashley Seifert and colleagues reported that these mice regrow the lost skin, hair follicles included, and can close holes punched in the ear by regrowing cartilage and skin, which typical lab mice cannot do. Axolotls, salamanders native to the lakes around Mexico City, regrow whole limbs, heal skin wounds without scars, and repair parts of the heart and spinal cord. In both animals the immune response differs from the scarring pattern, and in axolotls macrophages appear essential: in a 2013 study, salamanders depleted of macrophages failed to regrow amputated limbs and scarred instead. Lab mice offer a third lead. Much of their skin scarring has been traced to one fibroblast lineage, and a 2021 study reported that blocking a mechanical-tension signal in those fibroblasts let mouse wounds regrow hair follicles and glands. None of this has yet produced a scar-free treatment for people.\n\nAt the other extreme, some wounds never finish healing. Chronic wounds, such as diabetic foot ulcers, venous leg ulcers, and pressure ulcers, tend to stall in the inflammatory phase. Contributing factors include poor blood flow, nerve damage that lets small injuries go unnoticed, high blood sugar that impairs immune cells, persistent infection often organized as a biofilm, and an excess of protein-cutting enzymes that break down new matrix and growth factors. Diabetic foot ulcers are a major cause of lower-limb amputation. Treatment still rests on the basics: relieving pressure, restoring blood flow, controlling infection and blood sugar, and removing dead tissue. Why one wound closes while a similar-looking one stalls remains hard to predict.",
        keyTakeaways: [
          "Adult skin seals wounds quickly with scar instead of rebuilding follicles, glands, and the original collagen pattern.",
          "Early fetal skin, spiny mice, and axolotls show that scarless healing is biologically possible.",
          "Chronic wounds stall in inflammation, driven by poor blood flow, infection, and conditions such as diabetes.",
        ],
        didYouKnow:
          "Mammals are not hopeless at regrowth. The human liver can regain most of its mass after part of it is removed, though it does so by enlarging the remaining lobes rather than rebuilding the missing ones.",
        quiz: {
          question: "Which feature is typical of wound healing in early fetal skin?",
          choices: [
            "A stronger inflammatory response than in adults",
            "Little or no scarring",
            "Scars that are thicker than adult scars",
          ],
          correctIndex: 1,
          explanation:
            "Early in gestation, skin wounds heal with little or no scar, alongside weaker inflammation and a different matrix and signaling profile.",
        },
        previewQuestion: "If some animals can regrow skin without a scar, why can't we?",
        openQuestions: [
          "Which differences between fetal and adult skin actually cause scarless healing, rather than simply accompanying it?",
          "Can the fibroblast and immune programs that let spiny mice and axolotls regenerate be switched on safely in human skin?",
          "Why does one chronic wound stall while a similar one heals, and can that be predicted early?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vết đứt tay tự lành bằng cách nào?",
        dek: "Cơ thể mình có cả một đội sửa chữa riêng: bịt chỗ chảy máu, dọn sạch vi khuẩn rồi xây lại da mới.",
        body: "Khi bạn lỡ bị đứt tay một chút, cơ thể bắt tay vào sửa ngay lập tức. Việc đầu tiên là bịt chỗ chảy máu. Những mảnh nhỏ xíu trong máu gọi là tiểu cầu chạy đến vết đứt và dính chặt vào nhau. Chúng giúp tạo ra những sợi dính, giăng thành lưới bắt các tế bào máu, giống như tấm lưới bắt cá. Thế là thành cục máu đông, và ở trên mặt da, cục máu đông khô lại thành một lớp vảy cứng.\n\nTiếp theo, đội dọn dẹp có mặt. Những tế bào bạch cầu đặc biệt nuốt chửng vi khuẩn và bụi bẩn. Trong lúc chúng làm việc, vùng da quanh vết đứt có thể hơi hồng và hơi ấm. Chuyện đó bình thường thôi.\n\nSau đó là lúc đội thợ xây ra tay. Bên dưới lớp vảy, các tế bào da mới bò dần vào từ hai mép và khép kín chỗ hở. Khi da mới đã lành, vảy sẽ tự bong ra. Bạn cũng giúp được đấy: rửa vết đứt bằng nước sạch, dán băng cá nhân, cố đừng cạy vảy, và nhớ kể cho người lớn biết. Vết đứt sâu, hoặc chảy máu mãi không ngừng, thì cần bác sĩ hay y tá giúp nhé.",
        keyTakeaways: [
          "Tiểu cầu và những sợi dính tạo thành cục máu đông, rồi khô lại thành vảy.",
          "Bạch cầu dọn sạch vi khuẩn trong vết đứt.",
          "Da mới mọc dần từ hai mép vào, rồi vảy tự bong ra.",
        ],
        didYouKnow:
          "Lớp vảy giống như miếng băng cá nhân do chính cơ thể bạn tự làm. Nó giúp chặn vi khuẩn trong lúc da mới mọc bên dưới.",
        quiz: {
          question: "Lớp vảy trên vết đứt có tác dụng gì?",
          choices: [
            "Làm vết đứt to dần ra",
            "Che chở cho da mới mọc",
            "Biến thành một mẩu xương mới",
          ],
          correctIndex: 1,
          explanation:
            "Vảy là cục máu đông đã khô. Nó che vết đứt như một miếng băng tự nhiên trong lúc da tự sửa chữa.",
        },
        previewQuestion: "Đoán xem: lớp vảy trên vết đứt được làm từ gì?",
        tryAtHome: {
          title: "Làm tấm lưới cầm máu",
          materials: [
            "Một túi lưới đựng trái cây hoặc một cái rây nhỏ",
            "Một nắm đậu đỏ hoặc đậu đen khô",
            "Một cốc nước",
            "Một cái bát",
          ],
          steps: [
            "Cầm túi lưới hoặc cái rây đặt phía trên cái bát.",
            "Thả đậu vào cốc nước, rồi từ từ đổ cả cốc qua tấm lưới.",
            "Nhìn kìa! Nước chảy qua, còn hạt đậu bị giữ lại và chất thành đống. Máu mình cũng giăng ra một tấm lưới sợi dính để giữ các tế bào máu y như vậy, và khi dồn lại, chúng bịt kín vết đứt.",
          ],
        },
      },
      explorer: {
        title: "Đội sửa chữa bốn bước dưới làn da",
        dek: "Vết đứt lành qua bốn giai đoạn gối lên nhau: cầm máu, dọn dẹp, xây lại và gia cố.",
        body: "Vết đứt lành qua bốn giai đoạn gối lên nhau, giống những vận động viên chạy tiếp sức trao gậy khi vẫn đang chạy. Giai đoạn một, cầm máu, bắt đầu chỉ sau vài giây. Mạch máu bị tổn thương co hẹp lại để máu chảy chậm hơn. Tiểu cầu, những mảnh tế bào nhỏ xíu trong máu, bám vào mép vết rách và dính vào nhau thành một cái nút. Sau đó một chuỗi phản ứng hóa học biến fibrinogen, một loại protein hòa tan trong máu, thành những sợi fibrin dài. Lưới fibrin giữ các hồng cầu lại và đông cứng thành cục máu đông. Trên mặt da, cục máu đông khô lại thành vảy.\n\nGiai đoạn hai là dọn dẹp. Chỉ trong vài giờ, những bạch cầu gọi là bạch cầu trung tính kéo đến tiêu diệt vi khuẩn. Trong vài ngày sau đó, những tế bào to hơn gọi là đại thực bào tiếp quản. Chúng nuốt vi khuẩn, tế bào chết và mảnh vụn, rồi phát tín hiệu gọi đội thợ xây đến. Các mạch máu gần đó giãn ra và rỉ một ít dịch, nên vùng da đỏ lên, ấm và hơi sưng. Đó là phản ứng viêm, và ở một vết đứt đang lành, nó cho thấy đội sửa chữa đang làm việc.\n\nGiai đoạn ba là xây lại. Những tế bào gọi là nguyên bào sợi di chuyển vào và nhả ra collagen, một loại protein dai đóng vai trò như giàn giáo. Các mạch máu tí hon mới mọc ra để tiếp tế cho công trường, còn tế bào da bò vào từ hai mép để phủ kín bề mặt. Giai đoạn bốn, gia cố, kéo dài nhiều tháng. Collagen được sắp xếp lại thành sẹo, sẹo phẳng dần và nhạt màu đi, nhưng không bao giờ chắc bằng làn da cũ.",
        keyTakeaways: [
          "Tiểu cầu và fibrin tạo thành cục máu đông để cầm máu, rồi khô lại thành vảy.",
          "Bạch cầu trung tính và đại thực bào dọn vi khuẩn và mảnh vụn, khiến vùng da đỏ và ấm lên.",
          "Nguyên bào sợi tạo collagen, tế bào da khép kín chỗ hở, và sẹo được gia cố trong nhiều tháng.",
        ],
        didYouKnow:
          "Fibrinogen, nguyên liệu làm nên sợi fibrin, lúc nào cũng trôi trong máu mà chẳng dính vào đâu. Chỉ khi có vết thương, nó mới được bật công tắc.",
        quiz: {
          question: "Tế bào nào tạo ra collagen để xây lại da?",
          choices: ["Nguyên bào sợi", "Tiểu cầu trong máu", "Hồng cầu trong máu"],
          correctIndex: 0,
          explanation:
            "Nguyên bào sợi di chuyển vào vết thương và tạo ra collagen, bộ giàn giáo protein của mô mới.",
        },
        previewQuestion: "Vì sao vùng da quanh vết đứt lại đỏ và ấm lên?",
        tryAtHome: {
          title: "Biến protein lỏng thành những cục vón",
          materials: [
            "Nửa cốc sữa tươi ấm (nhờ người lớn hâm giúp)",
            "1 thìa canh giấm hoặc nước cốt chanh",
            "Một cái thìa",
            "Một cái rây nhỏ hoặc miếng vải sạch",
          ],
          steps: [
            "Đổ sữa ấm vào cốc rồi khuấy giấm vào.",
            "Quan sát trong một phút. Những cục trắng xuất hiện khi các protein trong sữa bắt đầu dính vào nhau.",
            "Đổ hỗn hợp qua rây rồi bóp nhẹ những cục vón. Chúng dai dai như cao su. Phản ứng hóa học khác nhau, nhưng máu cũng làm điều tương tự khi một enzyme biến fibrinogen đang hòa tan thành những sợi fibrin dính.",
          ],
        },
      },
      adult: {
        title: "Vết thương lành ra sao, và vì sao để lại sẹo",
        dek: "Da tự sửa chữa qua bốn giai đoạn gối lên nhau, và miếng vá cuối cùng dùng tốt nhưng không bao giờ y như mới.",
        body: "Quá trình lành vết thương thường được chia thành bốn giai đoạn gối lên nhau. Giai đoạn đầu, cầm máu, bắt đầu chỉ sau vài giây. Mạch máu bị tổn thương co lại, tiểu cầu bám vào phần collagen lộ ra và bám vào nhau, còn chuỗi phản ứng đông máu biến protein fibrinogen trong máu thành những sợi fibrin, kết tiểu cầu và hồng cầu thành cục máu đông. Cục máu đông không chỉ bịt chỗ chảy máu. Nó còn là giàn giáo cho các tế bào đến sau bò theo, và tiết ra các yếu tố tăng trưởng giúp khởi động giai đoạn tiếp theo. Trên mặt da, nó khô lại thành vảy.\n\nPhản ứng viêm đến sau vài giờ. Bạch cầu trung tính có mặt đầu tiên để tiêu diệt vi khuẩn. Trong vài ngày kế tiếp, đại thực bào nắm vai trò chính, dọn mảnh vụn và tế bào chết, đồng thời phát tín hiệu gọi các tế bào sửa chữa đến. Mạch máu tại chỗ giãn ra và rỉ dịch, gây nên những dấu hiệu quen thuộc: đỏ, ấm và hơi sưng. Với vết thương sạch, các dấu hiệu này dịu đi sau vài ngày. Nếu vùng đỏ cứ lan rộng, cơn đau tăng dần, có mủ hoặc sốt, đó có thể là nhiễm trùng và nên đi khám.\n\nỞ giai đoạn tăng sinh, kéo dài vài tuần, nguyên bào sợi đắp collagen và các mao mạch mới mọc ra, cùng tạo nên mô hạt, lớp mô hồng và ẩm ở đáy vết thương đang lành. Tế bào sừng, loại tế bào chính của biểu bì, di chuyển dần từ mép vết thương vào giữa. Trong một thí nghiệm kinh điển năm 1962 trên lợn, George Winter nhận thấy những vết thương nông được giữ ẩm dưới một lớp màng liền mặt nhanh hơn những vết thương để khô dưới lớp vảy, vì tế bào có thể đi ngang trên bề mặt thay vì phải luồn bên dưới lớp vảy cứng. Đó là cơ sở của lời khuyên ngày nay: rửa vết đứt nhỏ bằng nước sạch, băng lại và giữ ẩm vừa phải. Với phần lớn vết đứt nhỏ, không cần đến những chất sát trùng mạnh như oxy già hay cồn, vì chúng có thể kích ứng mô đang lành.\n\nTái cấu trúc là giai đoạn dài nhất, kéo dài nhiều tháng, có khi hơn một năm. Collagen ban đầu, phần lớn là collagen loại III, dần được thay bằng collagen loại I chắc hơn và được sắp xếp lại, còn sẹo thì phẳng và nhạt màu dần. Dù vậy, sẹo chỉ là miếng vá chứ không phải bản sao. Sẹo không có nang lông và tuyến mồ hôi, collagen trong sẹo xếp thành những bó dày và song song hơn kiểu đan rổ của da lành, và sẹo thường chỉ lấy lại được tối đa khoảng 80 phần trăm độ bền ban đầu. Vết đứt sâu hoặc toác miệng, máu không cầm được dù đã ấn chặt liên tục, vết thương bẩn hay vết cắn đều cần được chăm sóc y tế, và đó cũng là dịp tốt để kiểm tra xem mình đã tiêm phòng uốn ván đủ mũi chưa.",
        keyTakeaways: [
          "Vết thương lành qua bốn giai đoạn gối lên nhau: cầm máu, viêm, tăng sinh và tái cấu trúc.",
          "Vết đứt nhỏ lành tốt nhất khi được rửa bằng nước sạch, băng lại và giữ ẩm vừa phải.",
          "Sẹo là miếng vá dùng được, nhưng chỉ lấy lại tối đa khoảng 80 phần trăm độ bền của da.",
        ],
        didYouKnow:
          "Vết thương trong miệng thường lành nhanh hơn và ít để lại sẹo hơn so với vết thương tương tự trên da.",
        quiz: {
          question: "Thí nghiệm năm 1962 của George Winter trên lợn cho thấy gì về vết thương nông?",
          choices: [
            "Chúng lành nhanh nhất khi để hở cho khô",
            "Chúng phải có lớp vảy cứng mới lành được",
            "Chúng liền nhanh hơn khi được giữ ẩm",
          ],
          correctIndex: 2,
          explanation:
            "Dưới lớp màng giữ ẩm, tế bào da đi ngang qua bề mặt vết thương dễ hơn, thay vì phải luồn dưới lớp vảy khô.",
        },
        previewQuestion: "Vết sẹo đã lành có chắc bằng làn da cũ không?",
      },
      deep_dive: {
        title: "Sửa chữa hay tái sinh? Vì sao da người trưởng thành để lại sẹo",
        dek: "Da bào thai, chuột gai và kỳ giông axolotl cho thấy lành thương không nhất thiết phải để lại sẹo, còn vết thương mạn tính cho thấy quá trình ấy có thể bị kẹt lại.",
        body: "Da của thú có vú trưởng thành lành bằng cách sửa chữa chứ không tái sinh. Bốn giai đoạn cầm máu, viêm, tăng sinh và tái cấu trúc đóng vết thương rất nhanh, nhưng chúng lấp phần trung bì bị mất bằng mô sẹo xơ hóa thay vì dựng lại nang lông, các tuyến và kiến trúc collagen ban đầu. Collagen trong sẹo xếp thành những bó dày, song song, và độ bền kéo của sẹo chững lại ở khoảng 70 đến 80 phần trăm so với da lành. Một cách giải thích phổ biến cho rằng với động vật hoang dã, bịt kín vết thương thật nhanh để khỏi mất máu và nhiễm trùng quan trọng hơn là khôi phục nó hoàn hảo. Sự đánh đổi ấy là một lập luận hợp lý, chứ chưa phải điều đã được đo đạc.\n\nBằng chứng rõ nhất cho thấy thú có vú có thể làm tốt hơn đến từ da bào thai giai đoạn sớm. Ở người và một số loài thú khác, vết thương xảy ra sớm trong thai kỳ lành mà gần như không để lại sẹo, và khả năng này mất dần ở giai đoạn sau. Ở người, mốc chuyển đổi thường được nêu vào khoảng tuần thai thứ 24, dù thời điểm này khác nhau giữa các nghiên cứu và tùy kích thước vết thương. Vết thương ở bào thai sớm có phản ứng viêm yếu hơn, chất nền giàu hyaluronic acid hơn, tỉ lệ collagen loại III so với loại I cao hơn, và cân bằng tín hiệu TGF-β cũng khác, với tương đối nhiều TGF-β3 hơn và ít TGF-β1 hơn. Niêm mạc miệng ở người trưởng thành cũng lành với ít sẹo hơn da. Biến những manh mối này thành thuốc hóa ra rất khó. Một loại thuốc dựa trên TGF-β3 từng được thử nghiệm lâm sàng giai đoạn cuối để giảm sẹo nhưng không cho thấy lợi ích rõ ràng.\n\nMột số loài vẫn tái sinh được khi đã trưởng thành. Chuột gai châu Phi, thuộc chi Acomys, có lớp da mỏng manh, dễ rách và bong ra khi bị tóm, điều có thể giúp chúng thoát khỏi kẻ săn mồi. Năm 2012, Ashley Seifert và cộng sự báo cáo rằng loài chuột này mọc lại phần da đã mất, kể cả nang lông, và có thể lấp kín lỗ thủng trên tai bằng cách mọc lại cả sụn lẫn da, điều mà chuột thí nghiệm thông thường không làm được. Kỳ giông axolotl, loài bản địa ở các hồ quanh Thành phố Mexico, còn giỏi hơn: chúng mọc lại cả chi, lành vết thương da không để sẹo, và sửa chữa được một phần tim và tủy sống. Ở cả hai loài, phản ứng miễn dịch khác với kiểu lành thương để lại sẹo, và ở axolotl, đại thực bào dường như không thể thiếu: trong một nghiên cứu năm 2013, những con kỳ giông bị loại bỏ đại thực bào không mọc lại được chi bị cắt mà để lại sẹo. Chuột thí nghiệm cũng gợi ra một hướng thứ ba. Phần lớn mô sẹo ở da chuột được truy về một dòng nguyên bào sợi nhất định, và một nghiên cứu năm 2021 cho biết khi chặn một tín hiệu cảm nhận lực căng cơ học trong các nguyên bào sợi này, vết thương ở chuột mọc lại được cả nang lông và tuyến. Cho đến nay, chưa hướng nào trong số này trở thành cách chữa lành không sẹo cho người.\n\nỞ thái cực ngược lại, có những vết thương không bao giờ lành hẳn. Vết thương mạn tính, như loét bàn chân do đái tháo đường, loét chân do suy tĩnh mạch hay loét do tì đè, thường bị kẹt ở giai đoạn viêm. Các yếu tố góp phần gồm máu lưu thông kém, tổn thương thần kinh khiến người bệnh không nhận ra những vết xước nhỏ, đường huyết cao làm suy yếu tế bào miễn dịch, nhiễm trùng dai dẳng thường tụ thành màng sinh học, và lượng enzyme cắt protein dư thừa phá hủy chất nền mới cùng các yếu tố tăng trưởng. Loét bàn chân do đái tháo đường là một nguyên nhân lớn dẫn đến cắt cụt chi dưới. Việc điều trị vẫn dựa chủ yếu vào những điều cơ bản: giảm tì đè, khôi phục lưu thông máu, kiểm soát nhiễm trùng và đường huyết, và loại bỏ mô chết. Vì sao vết thương này liền lại còn một vết thương trông y hệt lại dừng giữa chừng, đến nay vẫn rất khó đoán trước.",
        keyTakeaways: [
          "Da người trưởng thành bịt kín vết thương thật nhanh bằng sẹo, thay vì dựng lại nang lông, các tuyến và kiểu sắp xếp collagen ban đầu.",
          "Da bào thai giai đoạn sớm, chuột gai và kỳ giông axolotl cho thấy lành thương không sẹo là điều sinh học làm được.",
          "Vết thương mạn tính bị kẹt ở giai đoạn viêm, do máu lưu thông kém, nhiễm trùng và những bệnh như đái tháo đường.",
        ],
        didYouKnow:
          "Thú có vú cũng không hẳn kém trong chuyện mọc lại. Gan người có thể lấy lại phần lớn khối lượng sau khi bị cắt bỏ một phần, dù nó làm vậy bằng cách phình to các thùy còn lại chứ không dựng lại thùy đã mất.",
        quiz: {
          question: "Đặc điểm nào là điển hình của quá trình lành thương ở da bào thai giai đoạn sớm?",
          choices: [
            "Phản ứng viêm mạnh hơn người lớn",
            "Gần như không để lại sẹo",
            "Sẹo dày hơn sẹo ở người lớn",
          ],
          correctIndex: 1,
          explanation:
            "Sớm trong thai kỳ, vết thương da lành mà gần như không để lại sẹo, đi kèm phản ứng viêm yếu hơn cùng chất nền và tín hiệu khác hẳn.",
        },
        previewQuestion: "Nếu có loài mọc lại da mà không để sẹo, vì sao chúng ta lại không làm được?",
        openQuestions: [
          "Trong những khác biệt giữa da bào thai và da người lớn, khác biệt nào thực sự tạo nên khả năng lành không sẹo, và khác biệt nào chỉ đi kèm?",
          "Liệu có thể bật một cách an toàn trong da người những chương trình của nguyên bào sợi và hệ miễn dịch giúp chuột gai và axolotl tái sinh không?",
          "Vì sao một vết thương mạn tính bị kẹt lại trong khi vết thương tương tự vẫn lành, và có thể đoán trước điều đó từ sớm không?",
        ],
      },
    },
  },
});
