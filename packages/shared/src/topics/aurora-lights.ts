import { defineCoreTopic, svg } from "../define.ts";

export const auroraLights = defineCoreTopic({
  slug: "aurora-lights",
  category: "strange",
  illustrationSvg: svg(
    `<defs><linearGradient id="aurora-lights-a" gradientUnits="userSpaceOnUse" x1="0" y1="6.4" x2="0" y2="128.4"><stop offset="0" stop-color="#E63950" stop-opacity="0"/><stop offset=".25" stop-color="#E63950" stop-opacity=".6"/><stop offset=".5" stop-color="#3DDC97" stop-opacity=".75"/><stop offset="1" stop-color="#7CFFCB"/></linearGradient><linearGradient id="aurora-lights-b" gradientUnits="userSpaceOnUse" x1="0" y1="8" x2="0" y2="92"><stop offset="0" stop-color="#E63950" stop-opacity="0"/><stop offset=".25" stop-color="#E63950" stop-opacity=".6"/><stop offset=".5" stop-color="#3DDC97" stop-opacity=".75"/><stop offset="1" stop-color="#7CFFCB"/></linearGradient></defs>
     <g fill="#fff"><circle cx="77.6" cy="14.9" r="1.6"/><circle cx="153.4" cy="13.6" r="0.8"/><circle cx="129.3" cy="101.3" r="0.8"/><circle cx="73.2" cy="60.9" r="1.2"/><circle cx="85.7" cy="104" r="0.8"/><circle cx="100.7" cy="70.5" r="1.2"/><circle cx="31.1" cy="68.2" r="1.6"/><circle cx="161.9" cy="22.8" r="1.6"/><circle cx="91.4" cy="104.1" r="1.2"/><circle cx="6.2" cy="34.9" r="1.2"/><circle cx="133.2" cy="67.5" r="1.6"/><circle cx="144.8" cy="28.7" r="1.2"/><circle cx="257.5" cy="8.6" r="0.8"/><circle cx="148.4" cy="109.7" r="1.6"/><circle cx="214.2" cy="11" r="1"/><circle cx="61.3" cy="50.2" r="1.2"/><circle cx="201.9" cy="25.1" r="1.2"/><circle cx="35.5" cy="10.5" r="1"/><circle cx="90.6" cy="65.7" r="1"/><circle cx="42.1" cy="103.1" r="1.2"/><circle cx="147.2" cy="8.5" r="0.8"/><circle cx="283.5" cy="105.2" r="1.2"/><circle cx="9.7" cy="34.6" r="1"/><circle cx="298.3" cy="69.8" r="0.8"/><circle cx="95.5" cy="24.3" r="1.6"/><circle cx="95.1" cy="30.5" r="1"/></g>
     <path d="M116.3 68.8L121.1 70.8L128.7 -9.2L124.3 -11.2ZM130.4 74.6L135.7 75.7L143.3 -4.3L138.4 -5.4ZM140 76L144.9 75L152.5 -5L148 -4ZM163.1 65L168 63L175.6 -17L171.1 -15ZM172 62L176.7 62.1L184.3 -17.9L180 -18ZM200 72L203.3 74.5L210.9 -5.5L208 -8ZM211.4 87.5L213.3 90.1L220.9 10.1L219.4 7.5ZM212.9 90.1L214.4 92L222 12L220.9 10.1Z" fill="url(#aurora-lights-b)" opacity="0.5"/><path d="M110 66L113.1 67.1L120.7 -12.9L118 -14ZM112.7 67.1L116.7 68.8L124.3 -11.2L120.7 -12.9ZM125.4 72.9L130.8 74.6L138.4 -5.4L133.4 -7.1ZM135.3 75.7L140.4 76L148 -4L143.3 -4.3ZM144.5 75L149.5 73L157.1 -7L152.5 -5ZM153.8 70.4L158.9 67.6L166.5 -12.4L161.8 -9.6ZM167.6 63L172.4 62L180 -18L175.6 -17ZM176.3 62.1L181.1 62.8L188.7 -17.2L184.3 -17.9ZM185 64.1L189.6 65.8L197.2 -14.2L193 -15.9ZM189.2 65.8L193.5 67.7L201.1 -12.3L197.2 -14.2ZM196.8 69.8L200.4 72L208 -8L204.8 -10.2ZM202.9 74.5L205.8 77.6L213.4 -2.4L210.9 -5.5ZM207.7 80.9L210.1 84.3L217.7 4.3L215.7 0.9ZM209.7 84.3L211.8 87.5L219.4 7.5L217.7 4.3Z" fill="url(#aurora-lights-b)" opacity="0.75"/><path d="M120.7 70.8L125.8 72.9L133.4 -7.1L128.7 -9.2ZM149.1 73L154.2 70.4L161.8 -9.6L157.1 -7ZM158.5 67.6L163.5 65L171.1 -15L166.5 -12.4ZM180.7 62.8L185.4 64.1L193 -15.9L188.7 -17.2ZM193.1 67.7L197.2 69.8L204.8 -10.2L201.1 -12.3ZM205.4 77.6L208.1 80.9L215.7 0.9L213.4 -2.4Z" fill="url(#aurora-lights-b)" opacity="1"/><path d="M110 66Q120.7 70.8 128 73.3Q135.3 75.7 142.2 74.4Q149.1 73 156.1 69Q163.1 65 169.7 63.5Q176.3 62.1 182.8 63.9Q189.2 65.8 194.6 68.9Q200 72 203.9 76.5Q207.7 80.9 210.3 85.5Q212.9 90.1 213.4 91.1" stroke="#FF8AD8" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/><path d="M110 66Q120.7 70.8 128 73.3Q135.3 75.7 142.2 74.4Q149.1 73 156.1 69Q163.1 65 169.7 63.5Q176.3 62.1 182.8 63.9Q189.2 65.8 194.6 68.9Q200 72 203.9 76.5Q207.7 80.9 210.3 85.5Q212.9 90.1 213.4 91.1" stroke="#D8FFE9" stroke-width="1.200" fill="none" opacity=".8" transform="translate(0 -3)"/>
     <path d="M13 106.8L19.4 109.6L27 -8.4L21 -11.2ZM19 109.6L25.2 111.5L32.8 -6.5L27 -8.4ZM76.4 94.3L81.7 96.3L89.3 -21.7L84.4 -23.7ZM81.3 96.3L86.6 98.8L94.2 -19.2L89.3 -21.7ZM91.1 101.4L96.4 104L104 -14L99.1 -16.6ZM100.8 107.1L106 111L113.6 -7L108.8 -10.9ZM146.5 126.6L152.6 124.8L160.2 6.8L154.5 8.6ZM152.2 124.8L158.2 122.6L165.8 4.6L160.2 6.8Z" fill="url(#aurora-lights-a)" opacity="0.5"/><path d="M-6 96L-2.3 97.8L5.3 -20.2L2 -22ZM-2.7 97.8L2.2 100.5L9.8 -17.5L5.3 -20.2ZM1.8 100.5L7.5 103.6L15.1 -14.4L9.8 -17.5ZM30 112L35.2 110.8L42.8 -7.2L38 -6ZM34.8 110.8L39.8 108L47.4 -10L42.8 -7.2ZM39.4 108L44.3 104.3L51.9 -13.7L47.4 -10ZM57.4 93.5L62.4 92L70 -26L65.4 -24.5ZM62 92L67.2 91.9L74.8 -26.1L70 -26ZM66.8 91.9L72 92.7L79.6 -25.3L74.8 -26.1ZM86.2 98.8L91.5 101.4L99.1 -16.6L94.2 -19.2ZM96 104L101.2 107.1L108.8 -10.9L104 -14ZM105.6 111L110.8 115.2L118.4 -2.8L113.6 -7ZM135.3 128.4L141.3 127.9L148.9 9.9L143.3 10.4ZM140.9 127.9L146.9 126.6L154.5 8.6L148.9 9.9ZM157.8 122.6L163.5 120.3L171.1 2.3L165.8 4.6ZM168 118L173.2 115.5L180.8 -2.5L176 0ZM172.8 115.5L177.9 112.4L185.5 -5.6L180.8 -2.5ZM182.2 109.1L186.9 105.7L194.5 -12.3L190.2 -8.9ZM193.6 99.9L196.4 98L204 -20L201.6 -18.1Z" fill="url(#aurora-lights-a)" opacity="0.75"/><path d="M7.1 103.6L13.4 106.8L21 -11.2L15.1 -14.4ZM24.8 111.5L30.4 112L38 -6L32.8 -6.5ZM43.9 104.3L48.8 100.2L56.4 -17.8L51.9 -13.7ZM48.4 100.2L53.2 96.4L60.8 -21.6L56.4 -17.8ZM52.8 96.4L57.8 93.5L65.4 -24.5L60.8 -21.6ZM71.6 92.7L76.8 94.3L84.4 -23.7L79.6 -25.3ZM110.4 115.2L115.5 119.5L123.1 1.5L118.4 -2.8ZM115.1 119.5L120.4 123.3L128 5.3L123.1 1.5ZM120 123.3L125.3 126.3L132.9 8.3L128 5.3ZM124.9 126.3L130.4 128L138 10L132.9 8.3ZM130 128L135.7 128.4L143.3 10.4L138 10ZM163.1 120.3L168.4 118L176 0L171.1 2.3ZM177.5 112.4L182.6 109.1L190.2 -8.9L185.5 -5.6ZM186.5 105.7L190.7 102.5L198.3 -15.5L194.5 -12.3ZM190.3 102.5L194 99.9L201.6 -18.1L198.3 -15.5Z" fill="url(#aurora-lights-a)" opacity="1"/><path d="M-6 96Q7.1 103.6 15.9 107.5Q24.8 111.5 32.1 109.7Q39.4 108 46.1 102.2Q52.8 96.4 59.8 94.2Q66.8 91.9 74 94.1Q81.3 96.3 88.7 100.2Q96 104 103.2 109.6Q110.4 115.2 117.6 120.7Q124.9 126.3 132.9 127.1Q140.9 127.9 149.3 125.2Q157.8 122.6 165.3 119Q172.8 115.5 179.6 110.6Q186.5 105.7 191.2 101.8Q196 98 196 98" stroke="#FF8AD8" stroke-width="3" fill="none" opacity=".75" stroke-linecap="round"/><path d="M-6 96Q7.1 103.6 15.9 107.5Q24.8 111.5 32.1 109.7Q39.4 108 46.1 102.2Q52.8 96.4 59.8 94.2Q66.8 91.9 74 94.1Q81.3 96.3 88.7 100.2Q96 104 103.2 109.6Q110.4 115.2 117.6 120.7Q124.9 126.3 132.9 127.1Q140.9 127.9 149.3 125.2Q157.8 122.6 165.3 119Q172.8 115.5 179.6 110.6Q186.5 105.7 191.2 101.8Q196 98 196 98" stroke="#D8FFE9" stroke-width="1.200" fill="none" opacity=".8" transform="translate(0 -3)"/>
     <path d="M0 150 L38 122 L70 146 L112 118 L150 148 L196 126 L236 150 L282 128 L320 146 V200 H0 Z" fill="#173B52"/><path d="M38 122 L50 131 L40 134 L30 129 Z M112 118 L126 129 L114 133 L100 127 Z M196 126 L208 133 L197 137 L185 132 Z M282 128 L294 134 L282 138 L270 134 Z" fill="#A9E5D8"/>
     <path d="M0 160 Q80 140 160 160 T320 158 V200 H0 Z" fill="#7FB9C4"/><path d="M0 174 Q90 156 180 174 T320 172 V200 H0 Z" fill="#D5F1EC"/>
     <path d="M24 139l8.8 13.2h-4.4l7.7 11h-24.2l7.7 -11h-4.4Z" fill="#0C2B35"/><path d="M17.4 151.1l6.6 -11l3.3 6.6Z" fill="#BFE8E4"/><path d="M44 144l6.4 9.6h-3.2l5.6 8h-17.6l5.6 -8h-3.2Z" fill="#0C2B35"/><path d="M39.2 152.8l4.8 -8l2.4 4.8Z" fill="#BFE8E4"/><path d="M292 136l9.6 14.4h-4.8l8.4 12h-26.4l8.4 -12h-4.8Z" fill="#0C2B35"/><path d="M284.8 149.2l7.2 -12l3.6 7.2Z" fill="#BFE8E4"/><path d="M312 144l6.4 9.6h-3.2l5.6 8h-17.6l5.6 -8h-3.2Z" fill="#0C2B35"/><path d="M307.2 152.8l4.8 -8l2.4 4.8Z" fill="#BFE8E4"/>
     <g transform="translate(222 172)"><path d="M-26 0 V-18 H26 V0 Z" fill="#6B4030"/><path d="M-26 -6 H26 M-26 -12 H26" stroke="#4F2D22" stroke-width="1.200"/><path d="M-32 -16 L-20 -34 H20 L32 -16 Z" fill="#EAF9F6"/><rect x="10" y="-44" width="7" height="14" fill="#4F2D22"/><path d="M13 -48 q-5 -5 0 -10 q4 -4 1 -9" stroke="#CFE6EA" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/><rect x="-18" y="-14" width="13" height="9" fill="#FFD166"/><path d="M-11.500 -14 v9" stroke="#6B4030" stroke-width="1.200"/><rect x="6" y="-14" width="9" height="14" fill="#3B2119"/></g>
     <g transform="translate(112 188) scale(1.15)"><path d="M-3 -8 V0 M3 -8 V0" stroke="#2B2D42" stroke-width="4" stroke-linecap="round"/><path d="M-7 -7 Q-8 -24 0 -24 Q8 -24 7 -7 Z" fill="#EF476F"/><path d="M6 -18 L16 -34" stroke="#EF476F" stroke-width="4.500" stroke-linecap="round"/><path d="M-7 -21 Q0 -17 7 -21" stroke="#FFD166" stroke-width="3" fill="none"/><circle cy="-30" r="7.500" fill="#3A2418"/></g>
     <g transform="translate(92 189) scale(0.85)"><path d="M-3 -8 V0 M3 -8 V0" stroke="#2B2D42" stroke-width="4" stroke-linecap="round"/><path d="M-7 -7 Q-8 -24 0 -24 Q8 -24 7 -7 Z" fill="#F6C453"/><path d="M6 -18 L15 -26" stroke="#F6C453" stroke-width="4.500" stroke-linecap="round"/><circle cy="-38" r="3" fill="#EF476F"/><circle cy="-30" r="7.500" fill="#F4F1EA"/></g>
     <path d="M84 191 h42" stroke="#9CCFD0" stroke-width="3" stroke-linecap="round"/>
     <g transform="translate(-16 0)"><circle cx="262" cy="58" r="42" fill="#0B1130" stroke="#F4F1EA" stroke-width="3"/>
     <path d="M223.500 45 A40.500 40.500 0 0 0 223.500 71 Q233 58 223.500 45 Z" fill="#FFB703"/>
     <g fill="none" stroke="#7C8BD9" stroke-width="1.300"><path d="M272 47 C256 24 240 40 240 58 C240 76 256 92 272 69"/><path d="M272 48 C262 36 252 46 252 58 C252 70 262 80 272 68"/><path d="M274 47 C282 32 298 36 299 50 M274 69 C282 84 298 80 299 66"/></g>
     <circle cx="273" cy="58" r="12" fill="#2E86DE"/><path d="M265 53 q6 -5 9 0 q1 5 -4 5 q-6 1 -5 -5 Z M274 62 q6 -3 8 0 q-2 6 -7 6 Z" fill="#58B368"/>
     <path d="M266 48.500 Q273 53 280 48.500 M266 67.500 Q273 63 280 67.500" stroke="#7CFFCB" stroke-width="3.500" fill="none" stroke-linecap="round"/>
     <g fill="#FFD166"><circle cx="233" cy="52" r="1.800"/><circle cx="234" cy="64" r="1.800"/><circle cx="240" cy="45" r="1.800"/><circle cx="241" cy="72" r="1.800"/><circle cx="249" cy="36" r="1.800"/><circle cx="250" cy="80" r="1.800"/><circle cx="260" cy="36" r="1.800"/><circle cx="261" cy="80" r="1.800"/></g></g>`,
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
        dek: "Các hạt từ Mặt Trời va vào không khí trên cao và làm không khí phát sáng.",
        body: "Cực quang phương Bắc là những tấm rèm ánh sáng xanh lục, hồng hoặc tím trên trời đêm. Chúng xuất hiện khi các hạt tí hon từ Mặt Trời lao về phía Trái Đất.\n\nTừ trường Trái Đất dẫn nhiều hạt ấy về phía hai cực. Ở trên cao, chúng va vào khí oxygen (khí oxy) và nitrogen (khí nitơ). Các khí ấy phát sáng, như một tấm biển đèn neon khổng lồ vắt ngang bầu trời.",
        keyTakeaways: [
          "Cực quang bắt đầu từ những hạt bay ra từ Mặt Trời.",
          "Từ trường Trái Đất dẫn chúng về phía hai cực.",
          "Khí oxygen và nitrogen phát sáng, tạo nên những dải màu.",
        ],
        didYouKnow: "Ở phương Nam cũng có cực quang, tên khoa học là aurora australis.",
        quiz: {
          question: "Cực quang hay xuất hiện nhất ở đâu?",
          choices: [
            "Chỉ ở xích đạo",
            "Gần vùng cực của Trái Đất",
            "Chỉ dưới lòng đất",
          ],
          correctIndex: 1,
          explanation: "Từ trường Trái Đất dẫn các hạt từ Mặt Trời về phía hai cực.",
        },
      },
      explorer: {
        title: "Cực quang, gió mặt trời và không khí phát sáng",
        dek: "Các hạt mang điện đi theo đường sức từ vào tầng khí quyển trên cao.",
        body: "Mặt Trời liên tục thổi ra gió mặt trời, gồm các hạt electron và proton. Khi gió ấy mạnh lên, hoặc khi vật chất từ một vụ phun trào nhật hoa ập tới, sẽ có nhiều hạt hơn đi vào từ quyển, tức vùng từ trường bao quanh Trái Đất.\n\nTừ trường dẫn các hạt mang điện dọc theo đường sức về hai vành cực quang quanh hai cực. Ở đó, chúng va vào oxygen và nitrogen ở độ cao 100 đến 300 km. Va chạm đẩy electron trong các nguyên tử ấy lên mức năng lượng cao hơn. Khi trở về mức cũ, electron phát ra photon, tức hạt ánh sáng.\n\nOxy có thể phát sáng xanh lục hoặc đỏ. Nitrogen góp thêm màu xanh lam và tím. Các tấm rèm chuyển động vì dòng hạt bay tới và từ trường luôn thay đổi.",
        keyTakeaways: [
          "Các hạt trong gió mặt trời cấp năng lượng cho hầu hết cực quang.",
          "Va chạm truyền năng lượng cho các khí trên cao, rồi chúng phát sáng.",
          "Độ cao và loại khí quyết định màu của cực quang.",
        ],
        didYouKnow: "Phi hành gia trên Trạm Vũ trụ Quốc tế đôi khi được ngắm cực quang từ phía trên.",
        quiz: {
          question: "Các hạt từ Mặt Trời va vào đâu để tạo ra cực quang?",
          choices: [
            "Sóng biển",
            "Các chất khí ở tầng khí quyển trên cao",
            "Bề mặt rắn của Mặt Trăng",
          ],
          correctIndex: 1,
          explanation: "Ánh sáng cực quang đến từ oxygen và nitrogen trên cao, sau khi chúng nhận thêm năng lượng.",
        },
      },
      adult: {
        title: "Cực quang thắp sáng bầu trời vùng cực thế nào",
        dek: "Các hạt trong từ quyển kích thích oxygen và nitrogen, rồi hai khí này phát sáng.",
        body: "Cực quang là ánh sáng do khí quyển phát ra khi có hạt mang điện lao vào. Gió mặt trời và đuôi từ quyển gia tốc các electron về phía vành cực quang. Khi lao xuống, chúng va vào oxygen và nitrogen ở tầng nhiệt.\n\nVạch xanh lục nổi tiếng 557,7 nm đến từ oxygen nguyên tử. Vạch đỏ 630,0 nm phát ra chậm hơn và xuất hiện ở cao hơn, nơi va chạm hiếm nên trạng thái kích thích tồn tại đủ lâu để phát sáng. Nitrogen góp các dải xanh lam và tím, thường ở mép dưới tấm rèm.\n\nCực quang mạnh hay yếu tùy theo hoạt động địa từ. Bão địa từ mạnh làm vành cực quang mở rộng về phía vĩ độ thấp hơn. Cơ chế ấy cũng tạo ra cực quang trên Sao Mộc và Sao Thổ, với hình dạng tùy vào từ trường và khí quyển của mỗi hành tinh.",
        keyTakeaways: [
          "Electron lao xuống, kích thích các nguyên tử và phân tử trong khí quyển.",
          "Vạch xanh lục và đỏ của oxygen nổi bật nhất trong nhiều đợt cực quang.",
          "Bão địa từ làm cực quang lan về vĩ độ thấp hơn.",
        ],
        didYouKnow: "Vạch xanh lục của oxygen là một “chuyển mức cấm”, nghĩa là phát ra chậm, nên chỉ xuất hiện trong không khí loãng trên cao.",
        quiz: {
          question: "Vì sao ánh sáng đỏ của oxygen xuất hiện ở cao hơn?",
          choices: [
            "Ánh sáng đỏ không thể tồn tại gần mặt đất",
            "Trạng thái cho ánh sáng đỏ tồn tại lâu, nên ở dưới thấp, nơi không khí đặc hơn, nó bị va chạm dập tắt",
            "Nitrogen nhuộm mọi thứ thành đỏ dưới 50 km",
          ],
          correctIndex: 1,
          explanation: "Trạng thái oxygen ứng với vạch 630,0 nm chỉ tồn tại đủ lâu để phát sáng ở nơi ít va chạm.",
        },
      },
      deep_dive: {
        title: "Từ quyển, tầng điện ly và quang phổ cực quang",
        dek: "Từ gió mặt trời đến các vạch cấm của oxygen và chuyển động của vành cực quang.",
        body: "Hiện tượng tái kết nối từ ở phía ban ngày và những biến động của đuôi từ ở phía ban đêm nạp năng lượng cho từ quyển. Các dòng điện chạy dọc đường sức khép kín mạch qua tầng điện ly. Electron cực quang, thường được gia tốc qua hiệu điện thế cỡ kilovolt, trút năng lượng vào tầng nhiệt. Electron thứ cấp nối tiếp phản ứng dây chuyền, ion hóa và kích thích các hạt trung hòa.\n\nCác trạng thái 1S và 1D của oxygen nguyên tử tạo vạch 557,7 nm và 630,0 nm. Trạng thái 1D có thời gian sống dài, nên ở dưới thấp, va chạm dập tắt nó trước khi nó kịp phát sáng. Ion và phân tử nitrogen góp thêm các dải mang tên “first negative” và “first positive”. Từ quang phổ thu được, ta suy ra năng lượng của các hạt lao xuống và độ cao nơi chúng va chạm.\n\nVành cực quang không cố định. Các trận bão từ phụ làm vành sáng lên và nở rộng. Khi gió mặt trời tác động mạnh, người ở vĩ độ trung bình có thể thấy những cung đỏ hoặc cả màn cực quang. Ngày nay, nhờ vệ tinh đo tại chỗ và camera chụp toàn bầu trời, chỉ trong vài phút người ta đã liên hệ được số đo gió mặt trời với ánh sáng quan sát thấy.",
        keyTakeaways: [
          "Tương tác giữa từ quyển và tầng điện ly gia tốc các electron cực quang.",
          "Vì va chạm dập tắt các vạch cấm của oxygen, những vạch này cho biết độ cao nơi phát sáng.",
          "Bão từ và bão từ phụ làm vành cực quang dịch chuyển và sáng lên.",
        ],
        didYouKnow: "Thí nghiệm với terrella, một mô hình Trái Đất có từ tính, của Kristian Birkeland đã góp phần cho thấy dòng điện và từ trường tạo hình cho cực quang.",
        quiz: {
          question: "Hiện tượng va chạm dập tắt ánh sáng giải thích điều gì?",
          choices: [
            "Vì sao cực quang chỉ xuất hiện giữa trưa",
            "Vì sao vạch đỏ của oxygen, vốn phát ra chậm, chủ yếu xuất hiện trên cao",
            "Vì sao gió mặt trời gồm toàn photon",
          ],
          correctIndex: 1,
          explanation: "Trong không khí đặc, va chạm lấy mất năng lượng của nguyên tử trước khi nó kịp phát ra vạch đỏ.",
        },
      },
    },
  },
});
