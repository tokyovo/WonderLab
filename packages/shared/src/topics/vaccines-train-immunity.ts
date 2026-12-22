import { defineCoreTopic, svg } from "../define.ts";

export const vaccinesTrainImmunity = defineCoreTopic({
  slug: "vaccines-train-immunity",
  category: "human_body",
  illustrationSvg: svg(
    `<circle cx="160" cy="100" r="46" fill="#90BE6D"/>
     <circle cx="160" cy="100" r="22" fill="#F9F7F3"/>
     <circle cx="148" cy="94" r="5" fill="#277DA1"/>
     <circle cx="172" cy="94" r="5" fill="#277DA1"/>
     <path d="M148 112 Q160 122 172 112" stroke="#277DA1" stroke-width="3" fill="none"/>
     <circle cx="70" cy="60" r="14" fill="#F94144" opacity="0.85"/>
     <circle cx="250" cy="70" r="10" fill="#F3722C" opacity="0.85"/>
     <circle cx="230" cy="150" r="12" fill="#F8961E" opacity="0.8"/>
     <path d="M84 70 L120 88" stroke="#F9F7F3" stroke-width="3"/>`,
    "#1B4332",
  ),
  content: {
    en: {
      kids: {
        title: "How do vaccines train the immune system?",
        dek: "A vaccine is a practice drill for your body's defenders.",
        body: "Your immune system fights germs. A vaccine shows the body a harmless piece or weakened form of a germ, or instructions to make a harmless piece.\n\nThe immune system practices on that preview. It builds memory. Later, if the real germ arrives, the body recognizes it faster and fights harder. That is why vaccines can stop people from getting very sick.",
        keyTakeaways: [
          "Vaccines show the immune system a safe preview of a germ.",
          "The body builds memory cells.",
          "Memory helps fight the real infection faster.",
        ],
        didYouKnow: "The word vaccine comes from vacca, the Latin word for cow, because early smallpox protection used cowpox.",
        quiz: {
          question: "What does a vaccine help the body do?",
          choices: [
            "Forget how to fight germs",
            "Practice and remember a germ before a real infection",
            "Replace all of a person's blood",
          ],
          correctIndex: 1,
          explanation: "Vaccines train immune memory so a later infection meets a prepared defense.",
        },
      },
      explorer: {
        title: "Vaccines and immune memory",
        dek: "Antigens train B cells, T cells, and antibodies without causing the full disease.",
        body: "A vaccine delivers an antigen, a molecule the immune system can recognize. Antigen-presenting cells show it to T cells. Helper T cells support B cells, which make antibodies. Some B and T cells become memory cells that last for years.\n\nThere are several vaccine types. Some use inactivated germs. Some use weakened live germs. Others use only a protein, or mRNA instructions that tell cells to make a viral protein for a short time. All of them aim to teach memory without the danger of the full infection.\n\nAfter vaccination, a later encounter with the real pathogen triggers a faster, stronger response. That is adaptive immunity at work.",
        keyTakeaways: [
          "Antigens are the training targets in vaccines.",
          "Memory B and T cells speed up later defense.",
          "Different vaccine platforms teach the same immune lesson.",
        ],
        didYouKnow: "Edward Jenner tested cowpox protection against smallpox in 1796.",
        quiz: {
          question: "What is an antigen?",
          choices: [
            "A type of bandage",
            "A molecule the immune system can recognize",
            "A vitamin found only in fruit",
          ],
          correctIndex: 1,
          explanation: "Antigens are molecular markers that immune cells learn to recognize.",
        },
      },
      adult: {
        title: "How vaccines train immunity",
        dek: "A controlled antigen exposure builds memory without paying the full cost of disease.",
        body: "Vaccines work because adaptive immunity remembers. After antigen exposure, naive lymphocytes expand into effector cells and memory cells. Antibodies can neutralize pathogens. Cytotoxic T cells can kill infected cells. Memory cells persist and respond faster on re-exposure.\n\nAdjuvants in some vaccines boost the innate alarm that tells the adaptive system this antigen matters. mRNA vaccines deliver instructions, not a live virus. Cells make a viral protein, display fragments, and then the mRNA is broken down. Viral-vector and protein-subunit vaccines reach the same destination by other routes.\n\nNo vaccine is perfect. Protection can wane, variants can escape some antibodies, and rare side effects exist. At population scale, vaccination also reduces transmission for many diseases, which protects people who cannot be vaccinated. The core individual benefit remains immune memory.",
        keyTakeaways: [
          "Vaccines induce memory lymphocytes and antibodies.",
          "Platforms differ, but the training goal is shared.",
          "Waning immunity and variants are why boosters sometimes matter.",
        ],
        didYouKnow: "Smallpox is the first human disease eradicated, largely through vaccination.",
        quiz: {
          question: "What do mRNA vaccines deliver?",
          choices: [
            "A complete live virus that causes the disease",
            "Instructions for cells to make a viral protein for a short time",
            "Antibiotics that kill bacteria in the gut",
          ],
          correctIndex: 1,
          explanation: "mRNA vaccines provide temporary instructions. They do not contain a live disease-causing virus.",
        },
      },
      deep_dive: {
        title: "Vaccine immunology from antigen to memory",
        dek: "Germinal centers, affinity maturation, T-cell help, and correlates of protection.",
        body: "After vaccination, dendritic cells carry antigen to lymph nodes. CD4 T follicular helper cells and B cells meet in germinal centers. Somatic hypermutation and selection raise antibody affinity. Plasma cells secrete antibody. Memory B cells and long-lived plasma cells form the humoral reserve. CD8 T cells contribute when antigen is presented on MHC I, which is especially relevant for intracellular pathogens and some viral vaccines.\n\nInnate sensing sets the tone. Pattern-recognition receptors detect adjuvant or vaccine-associated danger signals, licensing costimulation. Without that context, antigen alone can be ignored or even tolerized. mRNA-lipid nanoparticles both deliver message and provide innate stimulation.\n\nCorrelates of protection vary by disease. Neutralizing antibody titers predict protection for some viruses. T-cell responses matter for others. Original antigenic sin and immune imprinting shape booster responses. Modern vaccinology therefore measures not only whether a shot is safe, but which immune arms it trains and how long those memories last.",
        keyTakeaways: [
          "Germinal centers mature antibody responses after vaccination.",
          "Innate sensing and adjuvants license a strong adaptive response.",
          "Protection may depend on antibodies, T cells, or both.",
        ],
        didYouKnow: "Affinity maturation can improve antibody binding by orders of magnitude after the first antigen encounter.",
        quiz: {
          question: "Where do B cells often improve antibody affinity after vaccination?",
          choices: [
            "In the stomach lining only",
            "In germinal centers of lymph nodes",
            "Inside red blood cells",
          ],
          correctIndex: 1,
          explanation: "Germinal centers support mutation and selection that raise antibody affinity.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vaccine huấn luyện hệ miễn dịch thế nào?",
        dek: "Vaccine là buổi tập dượt cho đội bảo vệ của cơ thể.",
        body: "Hệ miễn dịch chống vi trùng. Vaccine cho cơ thể xem một mảnh vô hại hoặc dạng yếu của vi trùng, hoặc hướng dẫn để tạo một mảnh vô hại.\n\nHệ miễn dịch tập với bản xem trước ấy. Nó xây trí nhớ. Sau này, nếu vi trùng thật tới, cơ thể nhận ra nhanh hơn và chống mạnh hơn. Vì thế vaccine có thể giúp người ta không bị bệnh rất nặng.",
        keyTakeaways: [
          "Vaccine cho hệ miễn dịch xem trước vi trùng một cách an toàn.",
          "Cơ thể xây tế bào nhớ.",
          "Trí nhớ giúp chống nhiễm trùng thật nhanh hơn.",
        ],
        didYouKnow: "Chữ vaccine đến từ vacca, tiếng Latin nghĩa là bò, vì cách bảo vệ đậu mùa sớm dùng đậu bò.",
        quiz: {
          question: "Vaccine giúp cơ thể làm gì?",
          choices: [
            "Quên cách chống vi trùng",
            "Tập và nhớ một loại vi trùng trước khi nhiễm thật",
            "Thay toàn bộ máu của một người",
          ],
          correctIndex: 1,
          explanation: "Vaccine huấn luyện trí nhớ miễn dịch để lần nhiễm sau gặp hàng phòng thủ đã sẵn sàng.",
        },
      },
      explorer: {
        title: "Vaccine và trí nhớ miễn dịch",
        dek: "Kháng nguyên huấn luyện tế bào B, tế bào T và kháng thể mà không gây bệnh đầy đủ.",
        body: "Vaccine đưa vào một kháng nguyên, phân tử mà hệ miễn dịch nhận ra được. Tế bào trình diện kháng nguyên đưa nó cho tế bào T. Tế bào T hỗ trợ giúp tế bào B, tế bào này tạo kháng thể. Một số tế bào B và T thành tế bào nhớ sống nhiều năm.\n\nCó vài loại vaccine. Một số dùng vi trùng bất hoạt. Một số dùng vi trùng sống đã làm yếu. Loại khác chỉ dùng một protein, hoặc hướng dẫn mRNA bảo tế bào tạo protein virus trong thời gian ngắn. Tất cả nhằm dạy trí nhớ mà không mang nguy cơ của nhiễm trùng đầy đủ.\n\nSau tiêm, lần gặp mầm bệnh thật kích hoạt đáp ứng nhanh và mạnh hơn. Đó là miễn dịch thích ứng đang làm việc.",
        keyTakeaways: [
          "Kháng nguyên là mục tiêu tập luyện trong vaccine.",
          "Tế bào nhớ B và T tăng tốc phòng thủ lần sau.",
          "Các nền tảng vaccine khác nhau dạy cùng một bài miễn dịch.",
        ],
        didYouKnow: "Năm 1796, Edward Jenner thử dùng đậu bò để phòng bệnh đậu mùa.",
        quiz: {
          question: "Kháng nguyên là gì?",
          choices: [
            "Một loại băng gạc",
            "Phân tử mà hệ miễn dịch nhận ra được",
            "Vitamin chỉ có trong trái cây",
          ],
          correctIndex: 1,
          explanation: "Kháng nguyên là dấu phân tử mà tế bào miễn dịch học cách nhận ra.",
        },
      },
      adult: {
        title: "Vaccine huấn luyện miễn dịch thế nào",
        dek: "Cho cơ thể gặp kháng nguyên một cách có kiểm soát để tạo trí nhớ mà không phải chịu cả trận bệnh.",
        body: "Vaccine hiệu quả vì miễn dịch thích ứng biết nhớ. Sau khi gặp kháng nguyên, các tế bào lympho chưa từng gặp kháng nguyên tăng sinh thành tế bào hiệu ứng và tế bào nhớ. Kháng thể có thể trung hòa mầm bệnh. Tế bào T gây độc có thể diệt tế bào bị nhiễm. Tế bào nhớ tồn tại và đáp ứng nhanh hơn khi gặp lại.\n\nChất bổ trợ trong một số vaccine khuếch đại tín hiệu báo động của miễn dịch bẩm sinh, báo cho hệ thích ứng biết kháng nguyên này quan trọng. Vaccine mRNA đưa hướng dẫn, không đưa virus sống. Tế bào tạo protein virus, trình bày mảnh, rồi mRNA bị phân hủy. Vaccine vector virus và tiểu đơn vị protein tới cùng đích bằng lối khác.\n\nKhông vaccine nào hoàn hảo. Bảo vệ có thể giảm, biến thể có thể thoát một số kháng thể, và tác dụng phụ hiếm vẫn có. Ở quy mô dân số, tiêm chủng còn giảm lây với nhiều bệnh, bảo vệ người không tiêm được. Lợi ích cá nhân cốt lõi vẫn là trí nhớ miễn dịch.",
        keyTakeaways: [
          "Vaccine tạo tế bào lympho nhớ và kháng thể.",
          "Nền tảng khác nhau, nhưng mục tiêu huấn luyện chung.",
          "Miễn dịch giảm và biến thể là lý do đôi khi cần mũi nhắc.",
        ],
        didYouKnow: "Đậu mùa là bệnh ở người đầu tiên bị xóa sổ, phần lớn nhờ tiêm chủng.",
        quiz: {
          question: "Vaccine mRNA đưa vào cơ thể thứ gì?",
          choices: [
            "Một virus sống hoàn chỉnh gây bệnh",
            "Hướng dẫn để tế bào tạo protein virus trong thời gian ngắn",
            "Kháng sinh diệt vi khuẩn trong ruột",
          ],
          correctIndex: 1,
          explanation: "Vaccine mRNA cung cấp hướng dẫn tạm thời. Chúng không chứa virus sống gây bệnh.",
        },
      },
      deep_dive: {
        title: "Miễn dịch học vaccine từ kháng nguyên đến trí nhớ",
        dek: "Trung tâm mầm, trưởng thành ái lực, tế bào T hỗ trợ, và các chỉ số bảo vệ.",
        body: "Sau tiêm, tế bào tua mang kháng nguyên tới hạch. Tế bào T hỗ trợ nang CD4 và tế bào B gặp nhau trong trung tâm mầm. Siêu đột biến soma và chọn lọc giúp kháng thể gắn chặt hơn. Tương bào tiết kháng thể. Tế bào B nhớ và tương bào sống lâu tạo dự trữ dịch thể. Tế bào T CD8 góp phần khi kháng nguyên được trình bày trên MHC I, điều đặc biệt liên quan mầm bệnh nội bào và một số vaccine virus.\n\nMiễn dịch bẩm sinh quyết định mức độ của phản ứng. Các thụ thể nhận dạng mẫu phát hiện chất bổ trợ hoặc tín hiệu nguy hiểm đi kèm vaccine, rồi bật tín hiệu đồng kích thích. Thiếu bối cảnh ấy, kháng nguyên đứng một mình có thể bị bỏ qua hoặc thậm chí gây dung nạp. Hạt nano lipid-mRNA vừa đưa thông điệp vừa cung cấp kích thích bẩm sinh.\n\nCác chỉ số cho biết cơ thể đã được bảo vệ khác nhau tùy bệnh. Hiệu giá kháng thể trung hòa dự đoán bảo vệ với một số virus. Đáp ứng tế bào T quan trọng với bệnh khác. Lần gặp kháng nguyên đầu tiên để lại dấu ấn miễn dịch, đôi khi gọi là “original antigenic sin”, và dấu ấn ấy ảnh hưởng đến đáp ứng với mũi nhắc. Vì thế, ngành vaccine học hiện đại không chỉ xem mũi tiêm có an toàn không, mà còn đo nhánh miễn dịch nào được huấn luyện và trí nhớ ấy kéo dài bao lâu.",
        keyTakeaways: [
          "Trung tâm mầm làm trưởng thành đáp ứng kháng thể sau tiêm.",
          "Miễn dịch bẩm sinh và chất bổ trợ giúp khởi động đáp ứng thích ứng mạnh.",
          "Bảo vệ có thể phụ thuộc kháng thể, tế bào T, hoặc cả hai.",
        ],
        didYouKnow: "Nhờ quá trình trưởng thành ái lực, kháng thể có thể gắn chặt hơn gấp hàng chục đến hàng trăm lần so với lúc mới gặp kháng nguyên.",
        quiz: {
          question: "Tế bào B thường cải thiện ái lực kháng thể sau tiêm ở đâu?",
          choices: [
            "Chỉ ở niêm mạc dạ dày",
            "Trong trung tâm mầm của hạch bạch huyết",
            "Bên trong hồng cầu",
          ],
          correctIndex: 1,
          explanation: "Trung tâm mầm hỗ trợ đột biến và chọn lọc làm tăng ái lực kháng thể.",
        },
      },
    },
  },
});
