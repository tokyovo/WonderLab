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
        dek: "Những sinh vật tí hon biết phát sáng làm sóng biển lấp lánh.",
        body: "Có những đêm, biển lấp lánh ánh xanh khi sóng vỗ hoặc thuyền đi qua. Ánh sáng ấy thường đến từ những sinh vật tí hon gọi là tảo hai roi. Khi nước bị khuấy động, chúng lóe sáng.\n\nTia lóe ấy sinh ra từ phản ứng hóa học, không phải từ lửa. Nó có thể làm những kẻ săn mồi nhỏ giật mình. Những con vật lớn hơn, như một số loài sứa và cá biển sâu, cũng tự phát sáng được. Các nhà khoa học gọi đó là phát quang sinh học.",
        keyTakeaways: [
          "Một số sinh vật phù du ở biển lóe sáng khi nước bị khuấy động.",
          "Ánh sáng ấy do phản ứng hóa học trong cơ thể chúng tạo ra, gọi là phát quang sinh học.",
          "Nhiều loài vật ở biển tự tạo ra ánh sáng.",
        ],
        didYouKnow: "Ở Puerto Rico có một vịnh phát sáng, trông như sao trời rơi đầy mặt nước.",
        quiz: {
          question: "Điều gì thường làm sóng biển lấp lánh ánh xanh vào ban đêm?",
          choices: [
            "Lươn điện trốn trong cát",
            "Sinh vật phù du tí hon lóe sáng khi bị khuấy",
            "Ánh trăng bị giữ trong muối",
          ],
          correctIndex: 1,
          explanation: "Tảo hai roi lóe sáng khi nước quanh chúng bị khuấy động.",
        },
      },
      explorer: {
        title: "Vịnh phát sáng và những sinh vật biết phát sáng",
        dek: "Nhờ một chất tên là luciferin, chỉ cần té nước là có tia lóe xanh.",
        body: "Phát quang sinh học là ánh sáng do phản ứng hóa học trong cơ thể sinh vật tạo ra. Ở nhiều loài tảo hai roi, phân tử luciferin phản ứng với oxygen nhờ enzyme luciferase. Tia lóe kéo dài một phần giây và thường có màu xanh lam pha lục, màu có thể truyền đi xa trong nước biển.\n\nPhát sáng là một cách tự vệ. Tia lóe có thể làm con giáp xác chân chèo đang ăn tảo giật mình, hoặc gọi kẻ săn mồi lớn hơn đến ăn luôn con giáp xác ấy. Khi nước lặng và nhiều chất dinh dưỡng, một số loài sinh sôi dày đặc, gọi là tảo nở hoa, và biển càng sáng hơn.\n\nĐộng vật biển sâu dùng ánh sáng theo những cách khác. Cá cần câu đung đưa một cái mồi phát sáng. Vài loài mực phun ra những đám mây sáng. Mực đom đóm chớp sáng theo nhịp riêng. Đại dương đầy những màn trình diễn ánh sáng như thế.",
        keyTakeaways: [
          "Luciferin phản ứng với oxygen nhờ luciferase và tạo ra ánh sáng.",
          "Tia lóe giúp sinh vật phù du chống lại kẻ muốn ăn chúng.",
          "Động vật biển sâu dùng ánh sáng để săn mồi, ẩn nấp và ra tín hiệu.",
        ],
        didYouKnow: "Sinh vật biển sâu phần lớn phát ra ánh sáng xanh lam, vì ánh sáng xanh lam đi xa nhất trong nước biển.",
        quiz: {
          question: "Luciferase là gì?",
          choices: [
            "Một loại đá phát sáng",
            "Enzyme giúp phản ứng tạo ra ánh sáng",
            "Đèn tàu ngầm biển sâu",
          ],
          correctIndex: 1,
          explanation: "Luciferase giúp luciferin phản ứng với oxygen nhanh hơn, và phản ứng này phát ra ánh sáng.",
        },
      },
      adult: {
        title: "Vì sao đại dương phát sáng",
        dek: "Từ tia lóe của sinh vật phù du đến cách sinh vật biển “nói chuyện” bằng ánh sáng.",
        body: "Ánh sáng ven bờ mà nhiều người từng thấy thường đến từ một đợt nở hoa của tảo hai roi như Noctiluca hoặc Pyrodinium. Khi sóng, mái chèo hay một con cá bơi qua làm nước xô lệch, lực ấy mở các kênh ion trong tế bào tảo. Phản ứng tiếp theo oxy hóa luciferin và phát ra một tia xanh lam ngắn. Khi tảo nở dày đặc, đứng trên bãi biển cũng nhìn thấy.\n\nVề mặt sinh thái, tia lóe vừa là tín hiệu vừa là cách tự vệ. Nó có thể làm con vật ăn tảo giật mình, hoặc thu hút kẻ săn mồi lớn hơn đến bắt con vật ấy. Phát sáng tốn năng lượng, nên tảo chỉ dùng khi cần để sống sót.\n\nCàng xuống sâu, ánh nắng càng tắt dần, và ánh sáng sinh học trở thành tín hiệu thị giác chính. Có loài phát sáng ở bụng để xóa bóng của mình trước kẻ nhìn từ dưới lên, một cách ngụy trang gọi là chiếu sáng ngược. Có loài dùng ánh sáng để săn mồi hoặc tìm bạn tình. Nhiều hệ luciferin khác nhau đã tiến hóa độc lập, nên khả năng phát sáng có ở cả vi khuẩn, sinh vật phù du, sứa, mực và cá.",
        keyTakeaways: [
          "Ánh sáng ven bờ thường do tảo hai roi nở hoa lóe lên khi nước xô động.",
          "Sinh vật tốn năng lượng để phát sáng, đổi lại là khả năng tự vệ hoặc ra tín hiệu.",
          "Khả năng phát quang đã tiến hóa độc lập ở nhiều nhóm sinh vật biển.",
        ],
        didYouKnow: "Một số vi khuẩn phát sáng liên tục, có thể làm xác cá hoặc xác mực sáng lên.",
        quiz: {
          question: "Vì sao xanh lam là màu phát sáng phổ biến nhất ở biển sâu?",
          choices: [
            "Động vật biển sâu không tạo được màu khác",
            "Ánh sáng xanh lam đi xa hơn trong nước biển",
            "Mặt Trăng nhuộm xanh biển sâu",
          ],
          correctIndex: 1,
          explanation: "Nước biển cho ánh sáng xanh lam đi qua tốt hơn ánh sáng đỏ, nên tín hiệu xanh lam đi xa hơn.",
        },
      },
      deep_dive: {
        title: "Phát quang sinh học ở biển: hóa học và sinh thái",
        dek: "Protein phát quang, coelenterazine, chiếu sáng ngược và điều kiện vật lý của các đợt tảo nở hoa.",
        body: "Các hệ phát sáng ở biển rất đa dạng về hóa học. Tảo hai roi dùng một loại luciferin có họ với sản phẩm phân hủy của diệp lục, cất trong những bào quan nhỏ gọi là scintillon. Khi có điện thế hoạt động, độ pH giảm và phản ứng phát sáng bắt đầu. Nhiều loài sứa và giáp xác dùng coelenterazine. Vi khuẩn phát sáng nhờ một hệ flavin do các gen lux mã hóa. Chúng có thể sáng liên tục khi mật độ vi khuẩn đủ cao để bật hệ này, cơ chế gọi là cảm nhận mật độ.\n\nTia lóe của tảo hai roi nhanh chậm vừa khớp với khoảng thời gian một cuộc chạm trán kẻ săn mồi. Lực cắt của dòng nước làm màng tế bào biến dạng, kéo theo tín hiệu calcium hoặc proton, rồi scintillon phát sáng. Một đợt nở hoa sáng mạnh hay yếu tùy vào mật độ tế bào, nguồn dinh dưỡng trước đó và độ xáo động của nước. Nước xáo trộn quá mạnh cũng có thể làm tảo tan tác.\n\nChiếu sáng ngược là một mẹo quang học rất chính xác. Cơ quan phát sáng ở bụng tỏa ra ánh sáng vừa bằng ánh sáng từ trên rọi xuống, nên kẻ săn mồi ở dưới không thấy bóng con vật. Cũng nhờ kiểu phản ứng ấy, các loài tạo ra mồi nhử, chuông báo trộm và tín hiệu tìm bạn tình. Bên dưới tầng nước có ánh sáng, photon rất hiếm, nên trong quá trình tiến hóa, những enzyme biến năng lượng hóa học thành ánh sáng xanh lam đã xuất hiện nhiều lần.",
        keyTakeaways: [
          "Mỗi nhóm sinh vật dùng loại luciferin và cơ chế điều khiển riêng.",
          "Ở tảo hai roi, tín hiệu từ màng tế bào làm các scintillon lóe sáng.",
          "Chiếu sáng ngược giúp con vật giấu bóng ở tầng nước lờ mờ sáng.",
        ],
        didYouKnow: "Công trình của Osamu Shimomura về aequorin và GFP, hai protein ở sứa, bắt nguồn từ nghiên cứu hóa học phát quang sinh học.",
        quiz: {
          question: "Điều gì kích hoạt tia lóe điển hình của tảo hai roi?",
          choices: [
            "Chỉ một cú giảm độ mặn đột ngột",
            "Nước xô động khởi động chuỗi tín hiệu trong tế bào",
            "Con vật nuốt ánh trăng",
          ],
          correctIndex: 1,
          explanation: "Lực cắt của nước hoặc va chạm tạo ra tín hiệu ở màng tế bào, làm scintillon phát sáng.",
        },
      },
    },
  },
});
