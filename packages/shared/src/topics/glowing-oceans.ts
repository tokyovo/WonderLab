import { defineCoreTopic, svg } from "../define.ts";

export const glowingOceans = defineCoreTopic({
  slug: "glowing-oceans",
  category: "strange",
  illustrationSvg: svg(
    `<defs><linearGradient id="glowing-oceans-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050B24"/><stop offset="1" stop-color="#123C5C"/></linearGradient><linearGradient id="glowing-oceans-wave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9FCFF"/><stop offset=".35" stop-color="#35C8FF"/><stop offset="1" stop-color="#0B4C78"/></linearGradient></defs>
     <rect width="320" height="86" fill="url(#glowing-oceans-sky)"/><g fill="#fff"><circle cx="148.5" cy="28.6" r="1"/><circle cx="109.6" cy="34.6" r="0.8"/><circle cx="108.2" cy="65.8" r="0.8"/><circle cx="135.8" cy="15.1" r="0.8"/><circle cx="94.8" cy="48.5" r="1.6"/><circle cx="110.6" cy="6.9" r="0.8"/><circle cx="278.4" cy="7.6" r="1.6"/><circle cx="77.9" cy="52.6" r="0.8"/><circle cx="304.8" cy="4.3" r="1"/><circle cx="6.6" cy="9.5" r="0.8"/><circle cx="160.3" cy="41.8" r="1"/><circle cx="135.1" cy="30.3" r="0.8"/><circle cx="222.7" cy="13.6" r="0.8"/><circle cx="20.9" cy="40.6" r="1"/><circle cx="183.5" cy="6.3" r="1.6"/><circle cx="300.7" cy="19.6" r="0.8"/><circle cx="166.9" cy="41.3" r="0.8"/><circle cx="122.2" cy="44.1" r="0.8"/><circle cx="139.3" cy="18.1" r="1.6"/><circle cx="88.1" cy="57.8" r="1.2"/><circle cx="200.4" cy="10.8" r="0.8"/><circle cx="11.9" cy="55.5" r="1.6"/><circle cx="159.2" cy="50.8" r="1"/><circle cx="180.6" cy="8.4" r="1"/></g>
     <path d="M56 14 A16 16 0 1 0 68 38 A14 14 0 0 1 56 14 Z" fill="#F4F1EA"/>
     <path d="M0 86 Q22 60 48 72 Q70 56 96 86 Z" fill="#0A2238"/>
     <rect y="84" width="320" height="116" fill="#06304A"/><path d="M0 100 Q40 94 80 100 T160 100 T240 100 T320 100 V130 H0 Z" fill="#073A57"/>
     <path d="M118 104 Q70 106 6 134 Q70 118 124 112 Z M124 110 Q90 122 58 146 Q104 126 134 112 Z" fill="#35C8FF" opacity=".85"/><path d="M118 106 Q70 108 20 128 M126 111 Q98 122 72 138" stroke="#D9FCFF" stroke-width="2" fill="none" stroke-linecap="round"/>
     <path d="M108 92 H176 Q172 108 160 110 H126 Q114 108 108 92 Z" fill="#B5533C"/><path d="M108 92 H176 L175 96 H110 Z" fill="#F2CC8F"/><path d="M128 111 Q150 116 172 108 M176 104 q8 2 12 -2" stroke="#8DF0FF" stroke-width="3" fill="none" stroke-linecap="round"/>
     <path d="M126 92 V72 H150 V92 Z" fill="#E9C9A0"/><path d="M122 73 H154 L150 66 H126 Z" fill="#2A9D8F"/><rect x="131" y="77" width="13" height="9" fill="#FFD166"/><path d="M163 92 V58" stroke="#C9B79C" stroke-width="2"/><circle cx="163" cy="57" r="3" fill="#FFD166"/><circle cx="163" cy="57" r="7" fill="#FFD166" opacity=".3"/>
     <g fill="#8DF0FF"><circle cx="75.3" cy="148.4" r="0.8"/><circle cx="64.9" cy="109.8" r="0.8"/><circle cx="81.7" cy="150" r="0.8"/><circle cx="129.2" cy="109.3" r="1"/><circle cx="145.5" cy="128.8" r="0.8"/><circle cx="283.2" cy="124.9" r="1"/><circle cx="77.6" cy="108.8" r="1"/><circle cx="166.3" cy="127.9" r="1"/><circle cx="230.1" cy="135.8" r="0.8"/><circle cx="312.4" cy="110.6" r="1.5"/><circle cx="262.2" cy="112.5" r="0.8"/><circle cx="109.9" cy="137" r="1"/><circle cx="285.1" cy="129.7" r="0.8"/><circle cx="185.3" cy="114" r="0.8"/><circle cx="172.3" cy="109.6" r="1.5"/><circle cx="65.1" cy="147.7" r="1.5"/><circle cx="146.4" cy="132.5" r="1"/><circle cx="93.6" cy="123" r="1"/><circle cx="46.8" cy="140.1" r="0.8"/><circle cx="169.9" cy="121.2" r="1"/><circle cx="299.5" cy="143.4" r="1.5"/><circle cx="198.4" cy="121" r="1"/><circle cx="168.9" cy="129.4" r="0.8"/><circle cx="255.5" cy="144" r="1.5"/><circle cx="173.9" cy="122.5" r="0.8"/><circle cx="96.7" cy="117.2" r="0.8"/></g>
     <path d="M0 158 Q24 140 54 150 Q90 164 126 148 Q160 134 196 150 Q234 166 268 150 Q296 138 320 150 V184 H0 Z" fill="url(#glowing-oceans-wave)"/>
     <path d="M0 158 Q24 140 54 150 Q90 164 126 148 Q160 134 196 150 Q234 166 268 150 Q296 138 320 150" stroke="#F1FEFF" stroke-width="3" fill="none"/><g fill="#CFFAFF"><circle cx="4" cy="151.3" r="3.4"/><circle cx="12" cy="152.1" r="3.4"/><circle cx="20" cy="152.3" r="3.4"/><circle cx="28" cy="152.4" r="1.2"/><circle cx="36" cy="153.1" r="1.8"/><circle cx="44" cy="153" r="1.2"/><circle cx="52" cy="156.9" r="3.4"/><circle cx="60" cy="149" r="1.8"/><circle cx="68" cy="149.3" r="1.8"/><circle cx="76" cy="142.1" r="3.4"/><circle cx="84" cy="144.1" r="1.2"/><circle cx="92" cy="146.1" r="2.6"/><circle cx="100" cy="148.5" r="1.2"/><circle cx="108" cy="142.6" r="1.2"/><circle cx="116" cy="153.1" r="2.6"/><circle cx="124" cy="148.3" r="3.4"/><circle cx="132" cy="157.2" r="1.2"/><circle cx="140" cy="152.6" r="1.8"/><circle cx="148" cy="155.1" r="1.2"/><circle cx="156" cy="159.5" r="2.6"/><circle cx="164" cy="153.2" r="2.6"/><circle cx="172" cy="147.2" r="3.4"/><circle cx="180" cy="147.2" r="1.2"/><circle cx="188" cy="152.9" r="1.8"/><circle cx="196" cy="142.5" r="3.4"/><circle cx="204" cy="144.5" r="1.2"/><circle cx="212" cy="141.5" r="1.8"/><circle cx="220" cy="146" r="3.4"/><circle cx="228" cy="151.3" r="3.4"/><circle cx="236" cy="145.6" r="3.4"/><circle cx="244" cy="154.4" r="3.4"/><circle cx="252" cy="155" r="1.2"/><circle cx="260" cy="159" r="3.4"/><circle cx="268" cy="157.8" r="2.6"/><circle cx="276" cy="156" r="1.2"/><circle cx="284" cy="151.5" r="3.4"/><circle cx="292" cy="148.3" r="1.8"/><circle cx="300" cy="153.2" r="1.2"/><circle cx="308" cy="150" r="3.4"/><circle cx="316" cy="146.5" r="1.8"/></g>
     <path d="M0 182 Q50 168 110 180 T220 178 T320 176 V200 H0 Z" fill="#3E4A63"/><path d="M0 180 Q50 166 110 178 T220 176 T320 174" stroke="#8DF0FF" stroke-width="3" fill="none"/>
     <g fill="#6FE3FF"><ellipse cx="96" cy="191" rx="5" ry="2.400"/><ellipse cx="112" cy="186" rx="5" ry="2.400"/><ellipse cx="80" cy="195" rx="5" ry="2.400"/></g>
     <g transform="translate(132 186) scale(1.35)"><path d="M-3 -8 V0 M3 -8 V0" stroke="#C98F62" stroke-width="4" stroke-linecap="round"/><path d="M-7 -7 Q-8 -24 0 -24 Q8 -24 7 -7 Z" fill="#EF476F"/><path d="M-6 -18 L-17 -26 M6 -18 L17 -28" stroke="#C98F62" stroke-width="4" stroke-linecap="round"/><circle cy="-30" r="7.500" fill="#2B1B17"/></g>
     <path d="M118 186 q14 7 28 0" stroke="#E6FDFF" stroke-width="3.500" fill="none" stroke-linecap="round"/><g fill="#8DF0FF"><circle cx="114" cy="178" r="2"/><circle cx="150" cy="177" r="2.500"/><circle cx="154" cy="170" r="1.500"/><circle cx="110" cy="171" r="1.500"/></g>
     <g transform="translate(-13 0)"><path d="M232 146 L210 158 L246 108 Z" fill="#8DF0FF" opacity=".5"/><circle cx="250" cy="68" r="48" fill="#062238" stroke="#8DF0FF" stroke-width="3"/>
     <circle cx="236" cy="80" r="29" fill="#35C8FF" opacity=".25"/><circle cx="236" cy="80" r="22" fill="#35C8FF" opacity=".4"/><path d="M236 53 L241.7 66.1 L255.1 60.9 L249.9 74.3 L263 80 L249.9 85.7 L255.1 99.1 L241.7 93.9 L236 107 L230.3 93.9 L216.9 99.1 L222.1 85.7 L209 80 L222.1 74.3 L216.9 60.9 L230.3 66.1Z" fill="#D9FCFF" opacity=".55"/>
     <circle cx="236" cy="80" r="14" fill="#7DEBFF"/><path d="M223 76 Q236 84 249 76" stroke="#0B7FB0" stroke-width="2.500" fill="none"/><path d="M247 87 q8 2 8 9 q0 6 7 6" stroke="#7DEBFF" stroke-width="2.500" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="230" cy="86" r="2.500"/><circle cx="239" cy="89" r="2"/><circle cx="234" cy="72" r="2"/></g>
     <g transform="translate(270 47) rotate(35)"><path d="M-12 -2 Q-26 -14 -20 -24 M-12 2 Q-28 8 -26 20" stroke="#FFB59E" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse rx="14" ry="8" fill="#F28B6A"/><path d="M12 0 H22 L27 -5 M22 0 L27 5" stroke="#F28B6A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 -8 V8 M6 -7 V7" stroke="#C45C4A" stroke-width="1.400"/><path d="M-4 8 l-3 6 M2 8 l-1 6" stroke="#FFB59E" stroke-width="1.600"/><circle cx="-8" cy="-1" r="3.600" fill="#fff"/><circle cx="-9" cy="-1" r="1.700" fill="#1D1D1D"/></g></g>`,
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
