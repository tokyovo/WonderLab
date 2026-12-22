import { defineCoreTopic, svg } from "../define.ts";

export const glowingOceans = defineCoreTopic({
  slug: "glowing-oceans",
  category: "strange",
  illustrationSvg: svg(
    `<path d="M0 120 C40 100 80 140 120 120 C160 100 200 140 240 118 C280 100 300 120 320 110 L320 200 L0 200 Z" fill="#083D4F"/>
     <circle cx="70" cy="140" r="4" fill="#7CFFCB"/>
     <circle cx="110" cy="155" r="3" fill="#7CFFCB"/>
     <circle cx="160" cy="138" r="5" fill="#B8FFE3"/>
     <circle cx="210" cy="150" r="3.5" fill="#7CFFCB"/>
     <circle cx="250" cy="132" r="4" fill="#B8FFE3"/>
     <path d="M40 90 Q80 70 120 90" stroke="#7CFFCB" stroke-width="2" fill="none" opacity="0.7"/>
     <circle cx="260" cy="40" r="16" fill="#F4F1EA" opacity="0.8"/>`,
    "#041C2C",
  ),
  content: {
    en: {
      kids: {
        title: "Why do some oceans glow at night?",
        dek: "Tiny living lights turn waves into sparkles.",
        body: "On some nights the sea sparkles blue when a wave breaks or a boat moves. That glow often comes from tiny living things called dinoflagellates. When the water is disturbed, they flash.\n\nThe flash is a chemical light, not fire. It may startle tiny predators. Bigger animals, like some jellyfish and deep-sea fish, also make living light, which scientists call bioluminescence.",
        keyTakeaways: [
          "Some ocean plankton flash when water moves.",
          "The glow is chemical light, called bioluminescence.",
          "Many sea animals make their own light.",
        ],
        didYouKnow: "A glowing bay in Puerto Rico can look like stars spilled into the water.",
        quiz: {
          question: "What often makes waves sparkle blue at night?",
          choices: [
            "Electric eels in the sand",
            "Tiny plankton that flash when disturbed",
            "Moonlight trapped in salt",
          ],
          correctIndex: 1,
          explanation: "Dinoflagellates emit light when the water around them is disturbed.",
        },
      },
      explorer: {
        title: "Bioluminescent bays and living light",
        dek: "Luciferin chemistry turns a splash into a blue flash.",
        body: "Bioluminescence is light made by a living chemical reaction. In many dinoflagellates the molecule luciferin reacts with oxygen, helped by the enzyme luciferase. The flash lasts a fraction of a second and is usually blue-green, a color that travels well in seawater.\n\nThe light is a defense. A flash can startle a copepod that is eating the plankton, or attract a bigger predator that then eats the copepod. Some species glow more when nutrients and calm water let them bloom.\n\nDeep-sea animals use light differently. Anglerfish dangle glowing lures. Some squid shoot glowing clouds. Firefly squid flash in patterns. The ocean is full of private light shows.",
        keyTakeaways: [
          "Luciferin plus luciferase produces biological light.",
          "Plankton flashes can defend against grazers.",
          "Deep-sea animals use light to hunt, hide, and signal.",
        ],
        didYouKnow: "Most deep-sea bioluminescence is blue because blue light travels farthest in seawater.",
        quiz: {
          question: "What is luciferase?",
          choices: [
            "A type of glowing rock",
            "An enzyme that helps a light-making reaction",
            "A deep-sea submarine lamp",
          ],
          correctIndex: 1,
          explanation: "Luciferase catalyzes the reaction that oxidizes luciferin and emits light.",
        },
      },
      adult: {
        title: "Why oceans glow",
        dek: "Disturbance-triggered plankton flashes and a wider language of living light.",
        body: "The glowing shoreline most people notice is often a bloom of dinoflagellates such as Noctiluca or Pyrodinium. Shear from a wave, a paddle, or a swimming fish opens ion channels in the cell. The resulting chemistry oxidizes luciferin and emits a brief blue flash. Dense blooms make the effect visible from a beach.\n\nEcologically the flash is communication and defense. It can startle grazers or attract secondary predators. It is metabolically costly, so it is used when the payoff is survival.\n\nIn the deep sea, sunlight fades and bioluminescence becomes a main visual channel. Animals use it for counter-illumination, hiding their silhouette from below, and for hunting or mating signals. Different luciferin systems evolved many times, which is why glowing life appears across bacteria, plankton, jellyfish, squid, and fish.",
        keyTakeaways: [
          "Coastal glow is often a dinoflagellate bloom responding to shear.",
          "Flashes trade energy for defense or signaling.",
          "Bioluminescence evolved independently in many marine lineages.",
        ],
        didYouKnow: "Some bacteria glow continuously and can make dead fish or squid shine.",
        quiz: {
          question: "Why is blue the most common deep-sea glow?",
          choices: [
            "Deep animals cannot make other colors",
            "Blue light travels farther in seawater",
            "The Moon paints the deep ocean blue",
          ],
          correctIndex: 1,
          explanation: "Seawater transmits blue wavelengths better than red, so blue signals travel farther.",
        },
      },
      deep_dive: {
        title: "Marine bioluminescence chemistry and ecology",
        dek: "Photoproteins, coelenterazine, counter-illumination, and bloom physics.",
        body: "Marine light systems are chemically diverse. Dinoflagellates use a luciferin related to chlorophyll breakdown products, stored in scintillons and triggered by a pH drop after an action potential. Many jellyfish and crustaceans use coelenterazine. Bacterial luminescence uses a flavin system encoded by lux genes and can glow steadily when quorum sensing turns the pathway on.\n\nThe flash kinetics of dinoflagellates match the timescale of predator encounters. Mechanical shear deforms the cell membrane, a calcium or proton signal follows, and scintillons fire. Bloom intensity depends on cell density, nutrient history, and turbulence. Too much mixing can also disperse a bloom.\n\nCounter-illumination is a precise optical trick. Photophores on the belly match downwelling light so a predator below sees no silhouette. Lures, burglar alarms, and sexual signals reuse the same chemistry for different tasks. Because photons are scarce below the photic zone, evolution repeatedly reinvented enzymes that turn chemical energy into blue light.",
        keyTakeaways: [
          "Different lineages use different luciferins and control circuits.",
          "Dinoflagellate flashes are membrane-triggered scintillon events.",
          "Counter-illumination hides silhouettes in dim midwater light.",
        ],
        didYouKnow: "Osamu Shimomura's work on jellyfish aequorin and GFP grew out of bioluminescence chemistry.",
        quiz: {
          question: "What triggers a typical dinoflagellate flash?",
          choices: [
            "A sudden drop in salinity only",
            "Mechanical disturbance that starts a cellular signaling cascade",
            "The animal swallowing moonlight",
          ],
          correctIndex: 1,
          explanation: "Shear or contact triggers membrane signaling that fires light-emitting scintillons.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao một số vùng biển phát sáng ban đêm?",
        dek: "Những đốm sáng sống biến sóng thành lấp lánh.",
        body: "Có những đêm biển lấp lánh xanh khi sóng vỡ hoặc thuyền đi qua. Ánh sáng ấy thường đến từ sinh vật tí hon gọi là tảo hai roi. Khi nước bị khuấy, chúng lóe lên.\n\nTia lóe là ánh sáng hóa học, không phải lửa. Nó có thể làm kẻ săn mồi nhỏ giật mình. Động vật lớn hơn, như một số sứa và cá biển sâu, cũng tự tạo ánh sáng sống, thứ nhà khoa học gọi là phát quang sinh học.",
        keyTakeaways: [
          "Một số sinh vật phù du biển lóe sáng khi nước chuyển động.",
          "Ánh sáng ấy là ánh sáng hóa học, gọi là phát quang sinh học.",
          "Nhiều loài biển tự tạo ra ánh sáng.",
        ],
        didYouKnow: "Một vịnh phát sáng ở Puerto Rico trông như sao đổ xuống mặt nước.",
        quiz: {
          question: "Điều gì thường làm sóng lấp lánh xanh ban đêm?",
          choices: [
            "Lươn điện trong cát",
            "Sinh vật phù du tí hon lóe sáng khi bị khuấy",
            "Ánh trăng bị giữ trong muối",
          ],
          correctIndex: 1,
          explanation: "Tảo hai roi phát sáng khi nước quanh chúng bị khuấy.",
        },
      },
      explorer: {
        title: "Vịnh phát sáng và ánh sáng sống",
        dek: "Hóa học luciferin biến một cú té nước thành tia lóe xanh.",
        body: "Phát quang sinh học là ánh sáng do phản ứng hóa học sống tạo ra. Ở nhiều tảo hai roi, phân tử luciferin phản ứng với oxy, nhờ enzyme luciferase. Tia lóe kéo dài một phần giây và thường có màu xanh lam pha lục, màu truyền đi xa trong nước biển.\n\nÁnh sáng là cách tự vệ. Tia lóe có thể làm giáp xác chân chèo đang ăn phù du giật mình, hoặc gọi kẻ săn mồi lớn hơn đến ăn luôn con giáp xác. Một số loài sáng hơn khi dinh dưỡng và nước lặng cho chúng nở hoa.\n\nĐộng vật biển sâu dùng ánh sáng khác đi. Cá cần câu treo mồi phát sáng. Một số mực phun mây sáng. Mực đom đóm lóe theo mẫu. Đại dương đầy những buổi trình diễn ánh sáng riêng.",
        keyTakeaways: [
          "Luciferin cộng luciferase tạo ánh sáng sinh học.",
          "Tia lóe của phù du có thể chống kẻ ăn.",
          "Động vật biển sâu dùng ánh sáng để săn, ẩn và ra tín hiệu.",
        ],
        didYouKnow: "Phần lớn phát quang biển sâu màu xanh vì ánh xanh đi xa nhất trong nước biển.",
        quiz: {
          question: "Luciferase là gì?",
          choices: [
            "Một loại đá phát sáng",
            "Enzyme giúp phản ứng tạo ánh sáng",
            "Đèn tàu ngầm biển sâu",
          ],
          correctIndex: 1,
          explanation: "Luciferase xúc tác phản ứng oxy hóa luciferin và phát ánh sáng.",
        },
      },
      adult: {
        title: "Vì sao đại dương phát sáng",
        dek: "Tia lóe phù du khi bị khuấy và ngôn ngữ rộng hơn của ánh sáng sống.",
        body: "Ánh sáng bờ biển mà nhiều người thấy thường là đợt nở của tảo hai roi như Noctiluca hoặc Pyrodinium. Lực cắt từ sóng, mái chèo, hoặc cá đang bơi mở kênh ion trong tế bào. Hóa học tiếp theo oxy hóa luciferin và phát tia xanh ngắn. Khi nở dày, hiệu ứng nhìn thấy từ bãi.\n\nVề sinh thái, tia lóe là giao tiếp và tự vệ. Nó có thể làm kẻ ăn giật mình hoặc thu hút kẻ săn mồi bậc hai. Nó tốn năng lượng, nên được dùng khi phần thưởng là sống sót.\n\nỞ biển sâu, ánh nắng tắt dần và phát quang thành kênh thị giác chính. Động vật dùng nó để chiếu ngược, giấu bóng với kẻ nhìn từ dưới, và để săn hoặc tìm bạn. Các hệ luciferin khác nhau tiến hóa nhiều lần, nên sự sống phát sáng xuất hiện ở vi khuẩn, phù du, sứa, mực và cá.",
        keyTakeaways: [
          "Ánh sáng ven bờ thường là tảo hai roi nở hoa đáp ứng lực cắt.",
          "Tia lóe đổi năng lượng lấy tự vệ hoặc tín hiệu.",
          "Phát quang sinh học tiến hóa độc lập ở nhiều dòng biển.",
        ],
        didYouKnow: "Một số vi khuẩn sáng liên tục và có thể làm cá hoặc mực chết phát sáng.",
        quiz: {
          question: "Vì sao xanh là màu phát sáng phổ biến nhất ở biển sâu?",
          choices: [
            "Động vật sâu không tạo được màu khác",
            "Ánh xanh đi xa hơn trong nước biển",
            "Mặt Trăng nhuộm biển sâu thành xanh",
          ],
          correctIndex: 1,
          explanation: "Nước biển truyền bước sóng xanh tốt hơn đỏ, nên tín hiệu xanh đi xa hơn.",
        },
      },
      deep_dive: {
        title: "Hóa học và sinh thái phát quang biển",
        dek: "Photoprotein, coelenterazine, chiếu ngược, và vật lý đợt nở.",
        body: "Hệ ánh sáng biển đa dạng về hóa học. Tảo hai roi dùng luciferin liên quan sản phẩm phân hủy diệp lục, giữ trong scintillon và kích hoạt khi pH giảm sau điện thế hoạt động. Nhiều sứa và giáp xác dùng coelenterazine. Phát quang vi khuẩn dùng hệ flavin mã hóa bởi gen lux và có thể sáng đều khi cảm nhận mật độ bật đường ấy.\n\nĐộng học tia lóe của tảo hai roi khớp thang thời gian gặp kẻ săn mồi. Lực cắt cơ học làm biến dạng màng, tín hiệu canxi hoặc proton theo sau, và scintillon phát sáng. Cường độ đợt nở phụ thuộc mật độ tế bào, lịch sử dinh dưỡng và độ rối. Trộn quá mạnh cũng có thể làm tan đợt nở.\n\nChiếu ngược là mẹo quang học chính xác. Cơ quan phát sáng ở bụng khớp ánh sáng chiếu xuống để kẻ săn mồi phía dưới không thấy bóng. Mồi nhử, báo động trộm, và tín hiệu sinh sản dùng lại cùng hóa học cho việc khác. Vì photon khan hiếm dưới tầng quang, tiến hóa nhiều lần phát minh lại enzyme biến năng lượng hóa học thành ánh xanh.",
        keyTakeaways: [
          "Các dòng khác nhau dùng luciferin và mạch điều khiển khác nhau.",
          "Tia lóe tảo hai roi là sự kiện scintillon do màng kích hoạt.",
          "Chiếu ngược giấu bóng trong ánh sáng mờ tầng giữa.",
        ],
        didYouKnow: "Công trình của Osamu Shimomura về aequorin và GFP của sứa lớn lên từ hóa học phát quang.",
        quiz: {
          question: "Điều gì kích hoạt tia lóe điển hình của tảo hai roi?",
          choices: [
            "Chỉ một cú giảm độ mặn đột ngột",
            "Khuấy cơ học khởi động chuỗi tín hiệu trong tế bào",
            "Con vật nuốt ánh trăng",
          ],
          correctIndex: 1,
          explanation: "Lực cắt hoặc va chạm kích hoạt tín hiệu màng làm scintillon phát sáng.",
        },
      },
    },
  },
});
