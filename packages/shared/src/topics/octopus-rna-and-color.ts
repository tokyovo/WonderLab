import { defineCoreTopic, svg } from "../define.ts";

export const octopusRnaAndColor = defineCoreTopic({
  slug: "octopus-rna-and-color",
  category: "nature",
  illustrationSvg: svg(
    `<ellipse cx="160" cy="88" rx="48" ry="36" fill="#E07A5F"/>
     <circle cx="146" cy="82" r="6" fill="#1D1D1D"/>
     <circle cx="174" cy="82" r="6" fill="#1D1D1D"/>
     <path d="M120 110 C90 150 70 160 60 175" stroke="#C45C4A" stroke-width="10" fill="none" stroke-linecap="round"/>
     <path d="M140 118 C120 160 110 175 100 188" stroke="#C45C4A" stroke-width="10" fill="none" stroke-linecap="round"/>
     <path d="M180 118 C200 160 210 175 220 188" stroke="#C45C4A" stroke-width="10" fill="none" stroke-linecap="round"/>
     <path d="M200 110 C230 150 250 160 262 175" stroke="#C45C4A" stroke-width="10" fill="none" stroke-linecap="round"/>
     <circle cx="90" cy="50" r="8" fill="#F2CC8F" opacity="0.7"/>
     <circle cx="240" cy="40" r="5" fill="#81B29A" opacity="0.8"/>`,
    "#1B4D6E",
  ),
  content: {
    en: {
      kids: {
        title: "How can an octopus change color and edit its RNA?",
        dek: "Its skin is a living costume, and its cells can tweak messages.",
        body: "An octopus can vanish against a rock by changing color in a blink. Tiny bags of pigment in the skin stretch open or squeeze shut. Other cells bounce light like little mirrors.\n\nOctopuses also do something rare with RNA, the working copy of genetic instructions. They can edit some RNA messages so one gene can make more than one kind of protein. That helps them tune nerves to cold water.",
        keyTakeaways: [
          "Octopus skin has pigment sacs that change color fast.",
          "The animal can match rocks, sand, or coral.",
          "RNA editing lets one gene make different proteins.",
        ],
        didYouKnow: "An octopus can taste with its suckers.",
        quiz: {
          question: "What helps an octopus change color so quickly?",
          choices: [
            "It paints its skin with ink",
            "Pigment sacs in the skin expand and shrink",
            "It grows new scales every hour",
          ],
          correctIndex: 1,
          explanation: "Chromatophores stretch pigment sacs to change the skin's color.",
        },
      },
      explorer: {
        title: "Octopus camouflage and RNA editing",
        dek: "Chromatophores, iridophores, and rewritten nerve proteins.",
        body: "Octopus skin is layered. Chromatophores are elastic pigment organs opened by muscles under nerve control. Iridophores and leucophores reflect light and add shine or whiteness. The brain can drive a new pattern in a fraction of a second, even though octopuses are largely colorblind. Skin may also sense light on its own.\n\nColeoid cephalopods edit RNA more than most animals. An enzyme called ADAR changes adenosine to inosine in messenger RNA. The ribosome often reads inosine as guanosine, so the protein sequence can change without changing the DNA gene.\n\nIn cold-water octopuses, RNA editing retunes potassium channels so nerves still fire properly. The animal rewrites the message after the gene is copied.",
        keyTakeaways: [
          "Chromatophores, iridophores, and leucophores build the skin display.",
          "ADAR enzymes edit RNA letters after transcription.",
          "Edited ion channels help octopus nerves work in the cold.",
        ],
        didYouKnow: "Two-thirds of an octopus's neurons are in its arms, not its central brain.",
        quiz: {
          question: "What does ADAR do in an octopus?",
          choices: [
            "It paints chromatophores",
            "It edits RNA so a protein can change without a DNA mutation",
            "It pumps ink out of the siphon",
          ],
          correctIndex: 1,
          explanation: "ADAR converts adenosine to inosine in RNA, which can recode the protein.",
        },
      },
      adult: {
        title: "Octopus color change and RNA recoding",
        dek: "A neurally controlled skin organ system, plus transcriptome plasticity.",
        body: "Cephalopod camouflage is a motor act. Each chromatophore is a pigment sac ringed by radial muscles. Motor neurons make those muscles contract, which stretches the sac and reveals its color. When the muscles relax, the color hides. Below them, structural reflectors produce iridescence and broadband reflectance. Patterning circuits in the optic lobes and skin generate disruptive, mottled, or uniform displays matched to the background.\n\nSeparately, octopuses, squid, and cuttlefish recode proteins through extensive A-to-I RNA editing. Unlike the sparse editing typical of mammals, cephalopods edit thousands of sites, especially in the nervous system. Edited channels and synapses can shift kinetics without waiting for DNA mutation.\n\nThe tradeoff is evolutionary: heavy RNA editing can constrain genomic change because a DNA mutation might break a carefully tuned editing site. Octopuses appear to have chosen transcript flexibility over rapid DNA evolution in many neural genes.",
        keyTakeaways: [
          "Color change is muscular control of chromatophores plus reflectors.",
          "Cephalopods recode neural proteins through abundant A-to-I editing.",
          "Heavy editing can slow DNA evolution at the same sites.",
        ],
        didYouKnow: "Octopus vulgaris can solve puzzles and learn to open jars.",
        quiz: {
          question: "Why might heavy RNA editing slow DNA evolution?",
          choices: [
            "Editing consumes all the animal's ink",
            "A DNA mutation could disrupt a useful editing site",
            "Edited RNA cannot be translated",
          ],
          correctIndex: 1,
          explanation: "If function depends on an editing site, DNA changes near that site can be costly.",
        },
      },
      deep_dive: {
        title: "Chromatophore circuits and ADAR recoding",
        dek: "Skin photonics, connectomes in the arm, and transcriptome plasticity.",
        body: "A chromatophore organ couples a pigment cytoelastic sac to radial muscle fibers innervated by motor neurons. Expansion is active. Retraction uses the sac's elasticity. Below, iridophore platelets create angle-dependent structural color, while leucophores scatter light diffusely. Pattern generation is hierarchical, from mantle and lobe circuits down to local skin reflexes. Extraocular photoreception in the skin adds a sensory loop that does not require the eyes.\n\nA-to-I editing is catalyzed by ADAR acting on double-stranded RNA. Inosine pairs like guanosine, so codons can change, splice sites can shift, and RNA structure can be tuned. Cephalopod editing is enriched in neural transcripts, including channels whose temperature sensitivity matters in polar water. Comparative work shows editing rates far above those in nautilus or mammals.\n\nThe genomic signature is reduced substitution near edited sites, consistent with selection to preserve editing. The octopus therefore adapts in two tempos: fractions of a second in the skin, and transcript-level retuning across a lifetime, while the DNA sequence stays relatively conserved.",
        keyTakeaways: [
          "Chromatophores are neuromuscular organs stacked above structural reflectors.",
          "ADAR editing recodes neural proteins at rates unusual among animals.",
          "Selection to keep editing sites helps explain slower DNA change in those genes.",
        ],
        didYouKnow: "One potassium-channel site is edited in almost every RNA copy in an Antarctic octopus, but in few copies in a tropical one.",
        quiz: {
          question: "Inosine in edited RNA is usually read as which base?",
          choices: ["Adenosine", "Guanosine", "Thymidine"],
          correctIndex: 1,
          explanation: "The translation machinery typically reads inosine as guanosine.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao bạch tuộc đổi màu và sửa được RNA?",
        dek: "Da của nó là bộ đồ sống, và tế bào có thể chỉnh lại thông điệp.",
        body: "Bạch tuộc có thể biến mất trên tảng đá bằng cách đổi màu trong chớp mắt. Những túi sắc tố nhỏ trong da giãn ra hoặc co lại. Tế bào khác phản chiếu ánh sáng như gương nhỏ.\n\nBạch tuộc còn làm một việc hiếm với RNA, bản sao làm việc của chỉ dẫn di truyền. Chúng sửa một số thông điệp RNA để một gen tạo ra hơn một loại protein. Việc đó giúp chúng chỉnh dây thần kinh cho nước lạnh.",
        keyTakeaways: [
          "Da bạch tuộc có túi sắc tố đổi màu rất nhanh.",
          "Con vật có thể khớp với đá, cát hoặc san hô.",
          "Sửa RNA giúp một gen tạo ra các protein khác nhau.",
        ],
        didYouKnow: "Bạch tuộc có thể nếm bằng giác hút.",
        quiz: {
          question: "Điều gì giúp bạch tuộc đổi màu nhanh như vậy?",
          choices: [
            "Nó sơn da bằng mực",
            "Túi sắc tố trong da giãn ra và co lại",
            "Nó mọc vảy mới mỗi giờ",
          ],
          correctIndex: 1,
          explanation: "Tế bào sắc tố kéo túi màu để đổi màu da.",
        },
      },
      explorer: {
        title: "Ngụy trang bạch tuộc và sửa RNA",
        dek: "Tế bào sắc tố, tế bào phản quang, và protein thần kinh được viết lại.",
        body: "Da bạch tuộc xếp thành lớp. Chromatophore là cơ quan sắc tố đàn hồi, mở ra nhờ cơ dưới sự điều khiển thần kinh. Iridophore và leucophore phản chiếu ánh sáng, thêm ánh kim hoặc sắc trắng. Não có thể tạo mẫu mới trong tích tắc, dù bạch tuộc gần như mù màu. Da cũng có thể tự cảm nhận ánh sáng.\n\nĐộng vật chân đầu coleoid sửa RNA nhiều hơn hầu hết loài khác. Enzyme ADAR đổi adenosine thành inosine trên RNA thông tin. Ribosome thường đọc inosine như guanosine, nên trình tự protein có thể đổi mà gen DNA không đổi.\n\nỞ bạch tuộc nước lạnh, sửa RNA chỉnh kênh kali để dây thần kinh vẫn phát xung đúng. Con vật viết lại thông điệp sau khi gen đã được sao.",
        keyTakeaways: [
          "Chromatophore, iridophore và leucophore dựng nên màn trình diễn trên da.",
          "Enzyme ADAR sửa chữ RNA sau phiên mã.",
          "Kênh ion đã sửa giúp thần kinh bạch tuộc làm việc trong lạnh.",
        ],
        didYouKnow: "Hai phần ba nơ-ron của bạch tuộc nằm ở các tay, không phải não trung ương.",
        quiz: {
          question: "ADAR làm gì trong cơ thể bạch tuộc?",
          choices: [
            "Nó tô màu chromatophore",
            "Nó sửa RNA để protein đổi mà không cần đột biến DNA",
            "Nó bơm mực ra khỏi ống siphon",
          ],
          correctIndex: 1,
          explanation: "ADAR đổi adenosine thành inosine trên RNA, việc này có thể mã hóa lại protein.",
        },
      },
      adult: {
        title: "Đổi màu bạch tuộc và mã hóa lại RNA",
        dek: "Hệ cơ quan da do thần kinh điều khiển, cộng tính dẻo của transcriptome.",
        body: "Ngụy trang của chân đầu là một hành động vận động. Mỗi chromatophore là túi sắc tố được cơ tỏa tia bao quanh. Nơ-ron vận động làm các cơ ấy co lại, kéo túi căng rộng và màu lộ ra. Khi cơ thả lỏng, màu ẩn đi. Bên dưới, bộ phản xạ cấu trúc tạo ánh kim và phản xạ dải rộng. Mạch tạo mẫu ở thùy thị và da sinh ra kiểu phá vỡ hình, đốm, hoặc đồng nhất khớp nền.\n\nRiêng biệt, bạch tuộc, mực và mực nang mã hóa lại protein nhờ sửa RNA A-sang-I rất nhiều. Khác với sửa thưa ở thú, chân đầu sửa hàng nghìn vị trí, nhất là trong hệ thần kinh. Kênh và synapse đã sửa có thể đổi động học mà không chờ đột biến DNA.\n\nĐánh đổi là tiến hóa: sửa RNA mạnh có thể kìm biến đổi bộ gen vì một đột biến DNA có thể phá vị trí sửa đã được chỉnh kỹ. Bạch tuộc dường như chọn sự linh hoạt của bản phiên mã hơn tiến hóa DNA nhanh ở nhiều gen thần kinh.",
        keyTakeaways: [
          "Đổi màu là điều khiển cơ của chromatophore cộng bộ phản xạ.",
          "Chân đầu mã hóa lại protein thần kinh nhờ sửa A-sang-I dồi dào.",
          "Sửa nhiều có thể làm chậm tiến hóa DNA tại cùng vị trí.",
        ],
        didYouKnow: "Octopus vulgaris giải được câu đố và học được cách mở lọ.",
        quiz: {
          question: "Vì sao sửa RNA mạnh có thể làm chậm tiến hóa DNA?",
          choices: [
            "Việc sửa tiêu hết mực của con vật",
            "Một đột biến DNA có thể phá vị trí sửa hữu ích",
            "RNA đã sửa không dịch mã được",
          ],
          correctIndex: 1,
          explanation: "Nếu chức năng phụ thuộc vị trí sửa, thay đổi DNA gần đó có thể đắt giá.",
        },
      },
      deep_dive: {
        title: "Mạch chromatophore và mã hóa lại nhờ ADAR",
        dek: "Quang học da, mạng thần kinh ở tay, và tính dẻo transcriptome.",
        body: "Một cơ quan chromatophore gắn túi sắc tố đàn hồi với sợi cơ tỏa tia do nơ-ron vận động chi phối. Giãn là chủ động. Co lại nhờ tính đàn hồi của túi. Bên dưới, các phiến phản quang trong iridophore tạo màu cấu trúc phụ thuộc góc nhìn, còn leucophore tán xạ ánh sáng khuếch tán. Tạo mẫu phân cấp, từ mạch áo và thùy xuống phản xạ da tại chỗ. Cảm nhận ánh sáng ngoài mắt trên da thêm một vòng cảm giác không cần mắt.\n\nSửa A-sang-I do ADAR xúc tác trên RNA mạch kép. Inosine bắt cặp như guanosine, nên codon có thể đổi, vị trí cắt nối có thể dịch, và cấu trúc RNA có thể được chỉnh. Sửa ở chân đầu giàu trên phiên mã thần kinh, gồm các kênh mà độ nhạy nhiệt quan trọng ở nước cực. So sánh cho thấy tốc độ sửa cao hơn nhiều so với ốc anh vũ hay thú.\n\nDấu bộ gen là giảm thay thế gần vị trí sửa, khớp với chọn lọc để giữ việc sửa. Bạch tuộc vì thế thích nghi ở hai nhịp: chưa đầy một giây trên da, và chỉnh bản phiên mã suốt đời, trong khi trình tự DNA tương đối bảo thủ.",
        keyTakeaways: [
          "Chromatophore là cơ quan thần kinh-cơ xếp trên bộ phản xạ cấu trúc.",
          "Sửa nhờ ADAR mã hóa lại protein thần kinh với tốc độ hiếm ở động vật.",
          "Chọn lọc giữ vị trí sửa giúp giải thích DNA đổi chậm hơn ở các gen ấy.",
        ],
        didYouKnow: "Ở một loài bạch tuộc Nam Cực, một vị trí trên RNA của kênh kali được sửa ở gần như mọi bản sao, còn ở một loài nhiệt đới thì rất ít bản sao được sửa.",
        quiz: {
          question: "Inosine trên RNA đã sửa thường được đọc như base nào?",
          choices: ["Adenosine", "Guanosine", "Thymidine"],
          correctIndex: 1,
          explanation: "Bộ máy dịch mã thường đọc inosine như guanosine.",
        },
      },
    },
  },
});
