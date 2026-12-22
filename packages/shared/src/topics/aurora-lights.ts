import { defineCoreTopic, svg } from "../define.ts";

export const auroraLights = defineCoreTopic({
  slug: "aurora-lights",
  category: "strange",
  illustrationSvg: svg(
    `<path d="M40 160 C70 80 90 70 110 150" stroke="#80FFDB" stroke-width="10" fill="none" opacity="0.85"/>
     <path d="M90 165 C130 60 160 50 180 155" stroke="#72EFDD" stroke-width="12" fill="none" opacity="0.8"/>
     <path d="M160 160 C200 70 230 55 260 150" stroke="#C77DFF" stroke-width="9" fill="none" opacity="0.75"/>
     <path d="M0 165 L320 165 L320 200 L0 200 Z" fill="#0B132B"/>
     <circle cx="40" cy="30" r="1.5" fill="#fff"/>
     <circle cx="280" cy="24" r="2" fill="#fff"/>
     <circle cx="200" cy="36" r="1.5" fill="#fff"/>`,
    "#07101F",
  ),
  content: {
    en: {
      kids: {
        title: "What makes the northern lights?",
        dek: "Bits from the Sun hit air high above Earth and make it glow.",
        body: "The northern lights, or aurora, are curtains of green, pink, or purple in the night sky. They happen when tiny particles from the Sun race toward Earth.\n\nEarth's magnetic field steers many of those particles toward the poles. High in the air they bump into oxygen and nitrogen. Those gases glow, like a giant neon sign painted across the sky.",
        keyTakeaways: [
          "Auroras begin with particles from the Sun.",
          "Earth's magnetic field guides them toward the poles.",
          "Glowing oxygen and nitrogen paint the lights.",
        ],
        didYouKnow: "There are southern lights too, called the aurora australis.",
        quiz: {
          question: "Where are auroras most often seen?",
          choices: [
            "Only at the equator",
            "Near Earth's polar regions",
            "Only underground",
          ],
          correctIndex: 1,
          explanation: "Earth's magnetic field funnels solar particles toward the poles.",
        },
      },
      explorer: {
        title: "Auroras, solar wind, and glowing air",
        dek: "Charged particles follow magnetic field lines into the upper atmosphere.",
        body: "The Sun constantly blows a solar wind of electrons and protons. When that wind is stronger, or when a coronal mass ejection arrives, more particles reach Earth's magnetosphere.\n\nThe magnetic field guides charged particles along field lines toward the auroral ovals around the poles. There they collide with oxygen and nitrogen 100 to 300 kilometers up. The collisions kick electrons in those atoms to higher energies. When the electrons fall back, they emit photons.\n\nOxygen can glow green or red. Nitrogen can add blue and purple. The curtains move because the incoming particles and the magnetic field keep changing.",
        keyTakeaways: [
          "Solar wind particles power most auroras.",
          "Collisions excite atmospheric gases, which then emit light.",
          "Altitude and gas type set the aurora's colors.",
        ],
        didYouKnow: "Astronauts on the Space Station sometimes look down on auroras from above.",
        quiz: {
          question: "What do solar particles hit to make an aurora?",
          choices: [
            "Ocean waves",
            "Gases in the upper atmosphere",
            "The solid surface of the Moon",
          ],
          correctIndex: 1,
          explanation: "Auroral light comes from excited oxygen and nitrogen high in the atmosphere.",
        },
      },
      adult: {
        title: "How auroras light the polar sky",
        dek: "Magnetospheric particles excite oxygen and nitrogen, which then radiate.",
        body: "An aurora is atmospheric emission driven by charged particles. The solar wind and magnetotail accelerate electrons into the auroral oval. As those electrons precipitate, they collide with thermospheric oxygen and nitrogen.\n\nThe famous green line at 557.7 nm comes from atomic oxygen. A slower red line at 630.0 nm appears at higher altitude, where collisions are rarer and the excited state survives long enough to radiate. Nitrogen contributes blue and purple bands, often at the lower edge of a curtain.\n\nAuroras track geomagnetic activity. A strong storm expands the oval toward lower latitudes. The same physics produces auroras on Jupiter and Saturn, shaped by those planets' magnetic fields and atmospheres.",
        keyTakeaways: [
          "Precipitating electrons excite atmospheric atoms and molecules.",
          "Oxygen green and red lines dominate many displays.",
          "Geomagnetic storms expand auroras toward lower latitudes.",
        ],
        didYouKnow: "The green oxygen line is forbidden, meaning it is slow, so it appears only in thin high air.",
        quiz: {
          question: "Why is the red oxygen emission seen higher up?",
          choices: [
            "Red light cannot exist near the ground",
            "The red excited state is long-lived and is quenched at lower, denser altitudes",
            "Nitrogen paints everything red below 50 km",
          ],
          correctIndex: 1,
          explanation: "The 630.0 nm oxygen state lasts long enough to radiate only where collisions are infrequent.",
        },
      },
      deep_dive: {
        title: "Magnetosphere coupling and auroral spectra",
        dek: "From solar wind driving to forbidden oxygen lines and oval dynamics.",
        body: "Dayside reconnection and nightside magnetotail dynamics load the magnetosphere with energy. Field-aligned currents close through the ionosphere. Auroral electrons, often accelerated through kilovolt potential drops, deposit energy in the thermosphere. Secondary electrons continue the cascade, ionizing and exciting neutrals.\n\nAtomic oxygen's 1S and 1D states produce the 557.7 nm and 630.0 nm lines. The 1D state has a long radiative lifetime, so at lower altitude collisions quench it before it emits. Molecular nitrogen ions and neutrals add first negative and first positive bands. The resulting spectrum is a diagnostic of precipitation energy and altitude.\n\nThe auroral oval is not fixed. Substorms brighten and expand it. During strong driving, mid-latitude observers can see red arcs or full displays. In situ satellites and all-sky cameras now connect solar wind measurements to those optical signatures within minutes.",
        keyTakeaways: [
          "Magnetosphere-ionosphere coupling accelerates auroral electrons.",
          "Forbidden oxygen lines encode altitude through collisional quenching.",
          "Storms and substorms move and brighten the oval.",
        ],
        didYouKnow: "Kristian Birkeland's terrella experiments helped show that currents and magnetic fields shape auroras.",
        quiz: {
          question: "What does collisional quenching explain?",
          choices: [
            "Why auroras only happen at noon",
            "Why the long-lived red oxygen line appears mainly at high altitude",
            "Why the solar wind is made of photons",
          ],
          correctIndex: 1,
          explanation: "Dense air collides away the long-lived excited state before it can emit the red line.",
        },
      },
    },
    vi: {
      kids: {
        title: "Điều gì tạo ra cực quang phương Bắc?",
        dek: "Hạt từ Mặt Trời đập vào không khí cao phía trên Trái Đất và làm nó sáng.",
        body: "Cực quang phương Bắc là những tấm rèm xanh, hồng hoặc tím trên trời đêm. Chúng xuất hiện khi các hạt tí hon từ Mặt Trời lao về phía Trái Đất.\n\nTừ trường Trái Đất lái nhiều hạt ấy về phía hai cực. Cao trên không, chúng va vào oxy và nitơ. Các khí ấy phát sáng, như một tấm biển đèn neon khổng lồ vẽ ngang trời.",
        keyTakeaways: [
          "Cực quang bắt đầu từ hạt đến từ Mặt Trời.",
          "Từ trường Trái Đất dẫn chúng về phía hai cực.",
          "Oxy và nitơ phát sáng tô nên những dải đèn.",
        ],
        didYouKnow: "Cũng có cực quang phương Nam, gọi là aurora australis.",
        quiz: {
          question: "Cực quang thường thấy nhất ở đâu?",
          choices: [
            "Chỉ ở xích đạo",
            "Gần vùng cực của Trái Đất",
            "Chỉ dưới lòng đất",
          ],
          correctIndex: 1,
          explanation: "Từ trường Trái Đất dẫn hạt mặt trời về phía hai cực.",
        },
      },
      explorer: {
        title: "Cực quang, gió mặt trời, và không khí phát sáng",
        dek: "Hạt mang điện đi theo đường sức từ vào khí quyển trên cao.",
        body: "Mặt Trời liên tục thổi gió mặt trời gồm electron và proton. Khi gió ấy mạnh hơn, hoặc khi một vụ phóng khối vành nhật hoa tới, nhiều hạt hơn đến từ quyển Trái Đất.\n\nTừ trường dẫn hạt mang điện dọc đường sức về vành cực quang quanh hai cực. Ở đó chúng va với oxy và nitơ ở độ cao 100 đến 300 km. Va chạm đẩy electron trong các nguyên tử ấy lên mức năng lượng cao hơn. Khi electron rơi xuống, chúng phát photon.\n\nOxy có thể sáng xanh hoặc đỏ. Nitơ thêm xanh dương và tím. Các tấm rèm chuyển động vì hạt tới và từ trường liên tục thay đổi.",
        keyTakeaways: [
          "Hạt gió mặt trời cấp năng lượng cho hầu hết cực quang.",
          "Va chạm kích thích khí quyển, rồi khí phát sáng.",
          "Độ cao và loại khí đặt màu của cực quang.",
        ],
        didYouKnow: "Phi hành gia trên Trạm Vũ trụ đôi khi nhìn xuống cực quang từ phía trên.",
        quiz: {
          question: "Hạt mặt trời đập vào đâu để tạo cực quang?",
          choices: [
            "Sóng biển",
            "Khí ở khí quyển trên cao",
            "Bề mặt rắn của Mặt Trăng",
          ],
          correctIndex: 1,
          explanation: "Ánh cực quang đến từ oxy và nitơ bị kích thích cao trong khí quyển.",
        },
      },
      adult: {
        title: "Cực quang thắp sáng trời cực thế nào",
        dek: "Hạt từ quyển kích thích oxy và nitơ, rồi chúng bức xạ.",
        body: "Cực quang là phát xạ khí quyển do hạt mang điện điều khiển. Gió mặt trời và đuôi từ quyển gia tốc electron vào vành cực quang. Khi electron ấy đổ xuống, chúng va với oxy và nitơ tầng nhiệt.\n\nVạch xanh nổi tiếng 557,7 nm đến từ oxy nguyên tử. Vạch đỏ chậm hơn 630,0 nm xuất hiện ở độ cao lớn hơn, nơi va chạm hiếm và trạng thái kích thích sống đủ lâu để bức xạ. Nitơ góp dải xanh dương và tím, thường ở mép dưới tấm rèm.\n\nCực quang theo hoạt động địa từ. Bão mạnh nới vành về vĩ độ thấp hơn. Cùng vật lý ấy tạo cực quang trên Sao Mộc và Sao Thổ, được định hình bởi từ trường và khí quyển của các hành tinh ấy.",
        keyTakeaways: [
          "Electron đổ xuống kích thích nguyên tử và phân tử khí quyển.",
          "Vạch xanh và đỏ của oxy thống trị nhiều màn trình diễn.",
          "Bão địa từ nới cực quang về vĩ độ thấp hơn.",
        ],
        didYouKnow: "Vạch xanh của oxy là chuyển mức cấm, nghĩa là chậm, nên chỉ hiện ở không khí loãng trên cao.",
        quiz: {
          question: "Vì sao phát xạ đỏ của oxy thấy ở cao hơn?",
          choices: [
            "Ánh đỏ không tồn tại gần mặt đất",
            "Trạng thái kích thích đỏ sống lâu và bị dập ở độ cao thấp đặc hơn",
            "Nitơ nhuộm mọi thứ thành đỏ dưới 50 km",
          ],
          correctIndex: 1,
          explanation: "Trạng thái oxy 630,0 nm sống đủ lâu để bức xạ chỉ nơi va chạm thưa.",
        },
      },
      deep_dive: {
        title: "Ghép nối từ quyển và phổ cực quang",
        dek: "Từ gió mặt trời đến vạch cấm của oxy và động lực vành.",
        body: "Tái kết nối phía ngày và động lực đuôi từ phía đêm nạp năng lượng cho từ quyển. Dòng dọc đường sức khép qua tầng điện ly. Electron cực quang, thường được gia tốc qua hiệu điện thế kilovolt, gửi năng lượng vào tầng nhiệt. Electron thứ cấp tiếp tục thác, ion hóa và kích thích hạt trung hòa.\n\nCác trạng thái 1S và 1D của oxy nguyên tử tạo vạch 557,7 nm và 630,0 nm. Trạng thái 1D có thời gian sống bức xạ dài, nên ở độ cao thấp va chạm dập nó trước khi phát. Ion và phân tử nitơ thêm dải first negative và first positive. Phổ thu được là chỉ báo năng lượng hạt đổ xuống và độ cao.\n\nVành cực quang không cố định. Bão phụ làm nó sáng và nở. Khi bị điều khiển mạnh, người ở vĩ độ trung có thể thấy cung đỏ hoặc cả màn trình diễn. Vệ tinh tại chỗ và camera toàn trời nay nối đo gió mặt trời với các dấu quang học ấy trong vài phút.",
        keyTakeaways: [
          "Ghép nối từ quyển-tầng điện ly gia tốc electron cực quang.",
          "Vạch cấm của oxy mã hóa độ cao qua dập do va chạm.",
          "Bão và bão phụ làm vành dịch chuyển và sáng lên.",
        ],
        didYouKnow: "Thí nghiệm terrella của Kristian Birkeland giúp cho thấy dòng điện và từ trường định hình cực quang.",
        quiz: {
          question: "Dập do va chạm giải thích điều gì?",
          choices: [
            "Vì sao cực quang chỉ xảy ra lúc trưa",
            "Vì sao vạch đỏ sống lâu của oxy chủ yếu hiện ở độ cao lớn",
            "Vì sao gió mặt trời làm từ photon",
          ],
          correctIndex: 1,
          explanation: "Không khí đặc va chạm lấy đi trạng thái kích thích sống lâu trước khi nó kịp phát vạch đỏ.",
        },
      },
    },
  },
});
