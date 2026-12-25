import { defineCoreTopic, svg } from "../define.ts";

export const whyTheSkyIsBlue = defineCoreTopic({
  slug: "why-the-sky-is-blue",
  category: "science",
  illustrationSvg: svg(
    `<defs><linearGradient id="why-the-sky-is-blue-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D8FE6"/><stop offset="1" stop-color="#B9E1FA"/></linearGradient><linearGradient id="why-the-sky-is-blue-dusk" x1="0" y1="0" x2="1" y2="0"><stop offset=".42" stop-color="#FFE6B8" stop-opacity="0"/><stop offset=".64" stop-color="#FFE0AC" stop-opacity=".95"/><stop offset=".82" stop-color="#FFA45E"/><stop offset="1" stop-color="#E8553F"/></linearGradient></defs>
     <rect width="320" height="160" fill="url(#why-the-sky-is-blue-day)"/><rect width="320" height="160" fill="url(#why-the-sky-is-blue-dusk)"/>
     <circle cx="44" cy="30" r="30" fill="#FFE9A8" opacity=".45"/><circle cx="44" cy="30" r="20" fill="#FFD43B"/>
     <g fill="#fff" opacity=".75"><circle cx="197.9" cy="89.6" r="2.2"/><circle cx="296.3" cy="89.4" r="2.2"/><circle cx="14.9" cy="59.2" r="1.4"/><circle cx="205.9" cy="107.1" r="1.4"/><circle cx="120.5" cy="103.5" r="1.8"/><circle cx="173.5" cy="71.1" r="1.4"/><circle cx="231.2" cy="52.9" r="1.4"/><circle cx="288.2" cy="92.2" r="1.4"/><circle cx="240.7" cy="15.9" r="2.2"/><circle cx="196.2" cy="21.9" r="1.4"/><circle cx="305.5" cy="8.6" r="1.4"/><circle cx="301.7" cy="26.2" r="1.4"/><circle cx="95.1" cy="113.8" r="2.2"/><circle cx="275.8" cy="76.8" r="1.4"/><circle cx="295.8" cy="84" r="1.8"/><circle cx="98" cy="47.7" r="1.4"/><circle cx="294.2" cy="37" r="1.8"/><circle cx="98.8" cy="74.3" r="1.4"/><circle cx="189.6" cy="85.8" r="1.4"/><circle cx="101.5" cy="98" r="1.8"/><circle cx="220.5" cy="28.3" r="1.8"/><circle cx="223" cy="14.3" r="1.4"/><circle cx="298.4" cy="47.3" r="1.8"/><circle cx="11.6" cy="94.7" r="1.8"/><circle cx="121.9" cy="100.5" r="1.8"/><circle cx="20.4" cy="27.9" r="1.4"/><circle cx="42.7" cy="35.1" r="1.8"/><circle cx="112.1" cy="47" r="2.2"/><circle cx="83.3" cy="58.9" r="2.2"/><circle cx="236.5" cy="95.7" r="1.8"/><circle cx="17.3" cy="112" r="1.4"/><circle cx="70.2" cy="64.4" r="1.8"/><circle cx="288.8" cy="45.4" r="2.2"/><circle cx="173.9" cy="42.4" r="1.8"/><circle cx="100.3" cy="95.9" r="2.2"/><circle cx="51.9" cy="83.8" r="1.8"/><circle cx="55.8" cy="13.3" r="2.2"/><circle cx="170.3" cy="52.6" r="1.4"/><circle cx="234.1" cy="45.8" r="1.8"/><circle cx="146.3" cy="54.4" r="1.4"/><circle cx="307.5" cy="78.2" r="1.8"/><circle cx="108.9" cy="30.8" r="2.2"/><circle cx="179.7" cy="22.6" r="1.8"/><circle cx="38.8" cy="55.8" r="1.4"/><circle cx="24.1" cy="54.3" r="1.4"/><circle cx="145.6" cy="117.9" r="1.4"/></g>
     <path d="M59 30 L118 59 V74 L51 48 Z" fill="#fff" opacity=".95"/>
     <g stroke-width="3.200" fill="none"><path d="M112 58 L214 110" stroke="#EF476F"/><path d="M112 62 L206 112" stroke="#F77F00"/><path d="M112 66 L198 114" stroke="#FFD43B"/><path d="M112 70 L190 116" stroke="#2FBF71"/></g>
     <path d="M120.7 58.5L131.7 28.4M125.6 63.5L155.9 53.3M124.7 70.3L151.6 87.7M118.8 74L122 105.8M112.3 71.6L89.4 93.9M110.1 65L78.3 61M113.8 59.2L97.1 31.9" stroke="#1E5FD6" stroke-width="3" stroke-linecap="round"/><path d="M133.4 23.7 L133.6 33 L127.2 30.7ZM160.7 51.7 L153.5 57.6 L151.3 51.2ZM155.8 90.4 L146.7 88.5 L150.3 82.9ZM122.5 110.8 L118.3 102.5 L125 101.8ZM85.8 97.4 L89.6 88.9 L94.4 93.8ZM73.3 60.4 L82.4 58.1 L81.5 64.8ZM94.5 27.6 L101.9 33.3 L96.2 36.8Z" fill="#1E5FD6"/><circle cx="118" cy="66" r="10" fill="#fff"/><circle cx="114.500" cy="66" r="5.500" fill="#7EB6E8"/><circle cx="121.500" cy="66" r="5.500" fill="#4A8FD6"/>
     <path d="M203.9 35.4L219.6 38.2M198.7 41.5L204.2 56.6M190.9 40.1L180.6 52.4M188.1 32.6L172.4 29.8M193.3 26.5L187.8 11.4M201.1 27.9L211.4 15.6" stroke="#1E5FD6" stroke-width="3" stroke-linecap="round"/><path d="M224.6 39 L215.4 40.9 L216.6 34.2ZM205.9 61.3 L199.8 54.2 L206.1 51.9ZM177.4 56.2 L180.4 47.4 L185.5 51.7ZM167.4 29 L176.6 27.1 L175.4 33.8ZM186.1 6.7 L192.2 13.8 L185.9 16.1ZM214.6 11.8 L211.6 20.6 L206.5 16.3Z" fill="#1E5FD6"/><circle cx="196" cy="34" r="7" fill="#fff"/><circle cx="193.500" cy="34" r="4" fill="#7EB6E8"/><circle cx="198.500" cy="34" r="4" fill="#4A8FD6"/>
     <circle cx="278" cy="136" r="34" fill="#FFD0A0" opacity=".4"/><circle cx="278" cy="136" r="22" fill="#FF5A3C"/><path d="M252 134 H216 M254 122 L226 112" stroke="#FF5A3C" stroke-width="4" stroke-linecap="round" stroke-dasharray="9 7"/>
     <path d="M0 138 Q70 112 150 136 T320 146 V200 H0 Z" fill="#3E9A5F"/><path d="M0 162 Q80 140 170 162 T320 164 V200 H0 Z" fill="#2B7A4B"/>
     <path d="M222 143 Q270 138 320 146 V152 Q270 146 236 150 Z" fill="#F2A65A" opacity=".6"/>
     <g transform="translate(52 154)"><path d="M0 0 V-26" stroke="#6B4030" stroke-width="6"/><circle cx="0" cy="-36" r="14" fill="#2B7A4B"/><circle cx="-11" cy="-28" r="10" fill="#2B7A4B"/><circle cx="11" cy="-28" r="10" fill="#246B40"/></g>
     <g transform="translate(118 178) scale(1.250)"><path d="M-3 -8 V0 M3 -8 V0" stroke="#355070" stroke-width="4" stroke-linecap="round"/><path d="M-7 -7 Q-8 -24 0 -24 Q8 -24 7 -7 Z" fill="#EF476F"/><path d="M5 -19 L17 -28" stroke="#D9A06F" stroke-width="4" stroke-linecap="round"/><circle cy="-31" r="7.500" fill="#D9A06F"/><path d="M-7 -28 Q-11 -38 -2 -39 Q6 -40 6 -35 Q-1 -36 -3 -27 Z" fill="#2B1B17"/><circle cx="3" cy="-33" r="1.200" fill="#1D2338"/><path d="M2 -28 q3 1 4 -1.500" stroke="#1D2338" stroke-width="1.300" fill="none" stroke-linecap="round"/></g>
     <path d="M119 78 L123 114" stroke="#1E5FD6" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round"/><path d="M124.5 128 L119.6 117.9 L127.7 117.2Z" fill="#1E5FD6"/>`,
    "#7EB6E8",
  ),
  content: {
    en: {
      kids: {
        title: "Why is the sky blue?",
        dek: "Sunlight bumps into air and the blue bits bounce everywhere.",
        body: "Sunlight looks white, but it is a mix of colors. When that light hits the air, the blue part bounces around more than the red part.\n\nYour eyes catch that bounced blue light from every direction, so the sky looks blue. At sunset the light travels through more air, the blue scatters away, and leftover reds and oranges paint the horizon.",
        keyTakeaways: [
          "Sunlight is many colors mixed together.",
          "Air scatters blue light more than red light.",
          "Sunsets look red because blue light has already scattered away.",
        ],
        didYouKnow: "Violet light scatters even more than blue, but our eyes notice blue more.",
        quiz: {
          question: "Why does the daytime sky look blue?",
          choices: [
            "The ocean paints the air blue",
            "Air scatters blue light our way",
            "The sun itself is blue",
          ],
          correctIndex: 1,
          explanation: "Air molecules scatter short blue wavelengths more than long red ones.",
        },
      },
      explorer: {
        title: "Rayleigh scattering and sky color",
        dek: "Shorter wavelengths bounce off air molecules more strongly.",
        body: "White sunlight contains every visible wavelength. Nitrogen and oxygen molecules are much smaller than those wavelengths, so they scatter light in a way called Rayleigh scattering. The amount of scattering grows quickly as wavelength shrinks, roughly with the fourth power.\n\nBlue light has a shorter wavelength than red light, so it is scattered far more. That scattered blue arrives from the whole sky, not only from the sun. Violet scatters even more, yet the sky still looks blue because sunlight has less violet and human eyes are less sensitive to it.\n\nNear sunset the sun sits low. Its light crosses a long path of air. Most of the blue has already been scattered out of the beam, so the remaining direct light looks orange or red.",
        keyTakeaways: [
          "Rayleigh scattering is stronger for shorter wavelengths.",
          "The sky is lit by scattered sunlight, not by a blue sun.",
          "A long sunset path removes blue from the direct beam.",
        ],
        didYouKnow: "If Earth had no atmosphere, the daytime sky would look black, as it does from the Moon.",
        quiz: {
          question: "Which statement about Rayleigh scattering is true?",
          choices: [
            "Red light scatters more than blue light",
            "Shorter waves scatter much more",
            "Only clouds can scatter sunlight",
          ],
          correctIndex: 1,
          explanation: "Rayleigh scattering scales roughly with 1 over wavelength to the fourth power.",
        },
      },
      adult: {
        title: "Why the sky is blue and sunsets turn red",
        dek: "Air molecules preferentially scatter short wavelengths out of sunlight.",
        body: "The daytime sky is blue because atmospheric molecules scatter sunlight, and they scatter short wavelengths much more efficiently than long ones. This Rayleigh scattering sends blue light toward you from every patch of sky. You are not seeing a blue pigment in the air. You are seeing redirected sunlight.\n\nHuman vision and the solar spectrum both matter. Violet is scattered strongly, but less violet light arrives from the sun, and cone cells respond more to blue. The combined signal reads as sky blue.\n\nAt sunrise and sunset the optical path through the atmosphere is long. Blue and green wavelengths are stripped from the direct beam by scattering, so the sun and nearby sky look yellow, orange, or red. Fine particles that volcanoes blast high into the air can deepen those colors, while thick haze near the ground often dulls them. The core effect is still wavelength-dependent scattering.",
        keyTakeaways: [
          "Sky blue is scattered sunlight, not a colored gas.",
          "Eyes and the solar spectrum shift the perceived color from violet toward blue.",
          "Sunsets redden because the direct beam loses short wavelengths on a long air path.",
        ],
        didYouKnow: "The same scattering that blues the sky also polarizes skylight, which some animals use for navigation.",
        quiz: {
          question: "Why can a sunset look red even though the daytime sky is blue?",
          choices: [
            "The Sun cools and gives off only red light",
            "Long air paths scatter the blue away",
            "Clouds absorb every color except red",
          ],
          correctIndex: 1,
          explanation: "At a low sun angle, sunlight crosses much more air. The short blue wavelengths are scattered out of the direct beam before it reaches you.",
        },
      },
      deep_dive: {
        title: "Molecular scattering, spectra, and the red horizon",
        dek: "Rayleigh theory, optical depth, and why Mars sunsets look blue.",
        body: "Rayleigh scattering applies when scatterers are much smaller than the wavelength. For air molecules the scattering cross section scales approximately as the inverse fourth power of wavelength. Blue light near 450 nm is scattered several times more strongly than red light near 650 nm. Multiple scattering and the ozone Chappuis band also tint the zenith, especially at twilight.\n\nThe observed sky spectrum is not a pure 1/λ^4 curve. Incoming solar irradiance, ozone absorption, aerosol Mie scattering, and the spectral sensitivity of the eye all reshape it. Mie scattering by larger particles is less wavelength-selective, which is why haze whitens the sky.\n\nOptical depth grows as the path length grows. At sunset the slant path can be tens of times the zenith path, so short wavelengths are extinguished from the direct solar beam. The remaining transmitted light is reddened. On Mars, fine dust makes forward scattering important, so sunsets can look bluish near the sun while the rest of the sky stays butterscotch.",
        keyTakeaways: [
          "Rayleigh cross sections scale roughly with λ^-4 for molecules much smaller than the wavelength.",
          "Aerosols, ozone, and vision keep the real sky spectrum from matching the ideal curve.",
          "Sunset color is an optical-depth effect. Mars shows the same physics with different particles.",
        ],
        didYouKnow: "Lord Rayleigh published the scattering law in the 1870s while explaining why the sky is blue.",
        quiz: {
          question: "Why can a Martian sunset look blue near the sun?",
          choices: [
            "Mars has a thicker ozone layer than Earth",
            "Fine dust forward-scatters blue light toward the observer",
            "The Martian sun emits mostly blue light at dusk",
          ],
          correctIndex: 1,
          explanation: "Martian dust particles make Mie forward scattering important, reversing the familiar Earth sunset palette near the sun.",
        },
      },
    },
    vi: {
      kids: {
        title: "Vì sao bầu trời màu xanh?",
        dek: "Ánh nắng va vào không khí, phần màu xanh bị hắt đi khắp nơi.",
        body: "Ánh Mặt Trời trông như màu trắng, nhưng thật ra gồm nhiều màu trộn lại. Khi ánh sáng gặp không khí, phần màu xanh bị hắt đi nhiều hơn phần màu đỏ.\n\nMắt bạn nhận ánh sáng xanh hắt tới từ mọi hướng, nên bạn thấy bầu trời xanh. Lúc hoàng hôn, ánh sáng phải đi qua lớp không khí dày hơn. Màu xanh đã bị hắt đi mất dọc đường, chỉ còn sắc đỏ và cam nhuộm phía chân trời.",
        keyTakeaways: [
          "Ánh nắng là nhiều màu trộn với nhau.",
          "Không khí hắt ánh sáng xanh đi nhiều hơn ánh sáng đỏ.",
          "Hoàng hôn đỏ vì ánh sáng xanh đã bị hắt đi hết dọc đường.",
        ],
        didYouKnow: "Ánh sáng tím còn bị hắt đi nhiều hơn cả ánh sáng xanh, nhưng mắt người nhìn màu xanh rõ hơn.",
        quiz: {
          question: "Vì sao ban ngày bầu trời màu xanh?",
          choices: [
            "Đại dương nhuộm không khí thành xanh",
            "Không khí hắt ánh sáng xanh về phía mắt bạn",
            "Mặt Trời vốn có màu xanh",
          ],
          correctIndex: 1,
          explanation: "Ánh sáng xanh có sóng ngắn, ánh sáng đỏ có sóng dài. Không khí hắt sóng ngắn đi nhiều hơn.",
        },
      },
      explorer: {
        title: "Tán xạ Rayleigh và màu bầu trời",
        dek: "Bước sóng càng ngắn thì càng dễ bị phân tử không khí hắt đi.",
        body: "Ánh nắng trắng chứa mọi bước sóng nhìn thấy được. Phân tử nitrogen và oxygen nhỏ hơn nhiều so với các bước sóng ấy, nên chúng tán xạ ánh sáng theo kiểu gọi là tán xạ Rayleigh. Mức tán xạ tăng rất nhanh khi bước sóng ngắn lại, gần như theo lũy thừa bậc bốn.\n\nÁnh xanh có bước sóng ngắn hơn ánh đỏ nên bị tán xạ mạnh hơn nhiều. Ánh xanh ấy đến từ cả bầu trời, không chỉ từ phía Mặt Trời. Ánh tím còn bị tán xạ mạnh hơn, nhưng trời vẫn trông xanh vì ánh nắng có ít tím hơn và mắt người kém nhạy với tím.\n\nGần lúc Mặt Trời lặn, ánh sáng phải đi một quãng không khí rất dài. Phần lớn ánh xanh đã bị tán xạ khỏi chùm sáng thẳng, nên ánh sáng còn lại ngả cam hoặc đỏ.",
        keyTakeaways: [
          "Tán xạ Rayleigh mạnh hơn với bước sóng ngắn.",
          "Bầu trời xanh nhờ ánh nắng bị tán xạ, không phải vì Mặt Trời màu xanh.",
          "Đường đi dài lúc hoàng hôn lấy mất ánh xanh khỏi chùm sáng thẳng.",
        ],
        didYouKnow: "Nếu Trái Đất không có khí quyển, bầu trời ban ngày sẽ đen như khi nhìn từ Mặt Trăng.",
        quiz: {
          question: "Câu nào đúng về tán xạ Rayleigh?",
          choices: [
            "Ánh đỏ bị tán xạ mạnh hơn ánh xanh",
            "Tán xạ tăng mạnh khi bước sóng ngắn lại",
            "Chỉ mây mới tán xạ được ánh nắng",
          ],
          correctIndex: 1,
          explanation: "Tán xạ Rayleigh gần như tỉ lệ với 1 chia bước sóng mũ bốn.",
        },
      },
      adult: {
        title: "Vì sao trời xanh và hoàng hôn hóa đỏ",
        dek: "Trong ánh nắng, các bước sóng ngắn bị phân tử không khí tán xạ nhiều hơn hẳn.",
        body: "Ban ngày trời xanh vì phân tử khí quyển tán xạ ánh Mặt Trời, và chúng tán xạ bước sóng ngắn hiệu quả hơn hẳn bước sóng dài. Nhờ hiện tượng tán xạ Rayleigh này, ánh xanh tới mắt bạn từ mọi phía. Trong không khí không có chất nào màu xanh cả. Thứ bạn thấy là ánh nắng đã đổi hướng.\n\nMắt người và quang phổ Mặt Trời cũng góp phần. Ánh tím bị tán xạ mạnh, nhưng trong ánh nắng có ít tím hơn, và tế bào nón trong mắt nhạy với xanh dương hơn. Các tín hiệu ấy gộp lại thành màu xanh da trời.\n\nLúc bình minh hay hoàng hôn, ánh sáng phải đi một quãng rất dài qua khí quyển. Bước sóng xanh và lục bị tán xạ khỏi chùm sáng thẳng, nên Mặt Trời và vùng trời gần đó ngả vàng, cam hoặc đỏ. Hạt mịn do núi lửa phun lên rất cao có thể làm màu đậm hơn, còn lớp mù bụi dày gần mặt đất thường làm màu nhạt đi. Nguyên nhân chính vẫn là một: bước sóng khác nhau thì bị tán xạ mạnh yếu khác nhau.",
        keyTakeaways: [
          "Màu xanh da trời là ánh nắng bị tán xạ, không phải khí có màu.",
          "Do mắt người và quang phổ Mặt Trời, ta thấy trời xanh chứ không tím.",
          "Hoàng hôn đỏ vì chùm sáng thẳng mất dần các bước sóng ngắn trên quãng đường dài.",
        ],
        didYouKnow: "Chính hiện tượng tán xạ làm trời xanh cũng khiến ánh sáng bầu trời bị phân cực, và một số loài vật dựa vào đó để định hướng.",
        quiz: {
          question: "Vì sao hoàng hôn có thể đỏ dù ban ngày trời xanh?",
          choices: [
            "Mặt Trời nguội đi và chỉ phát ánh đỏ",
            "Đường đi dài làm ánh xanh tán xạ hết",
            "Mây hấp thụ mọi màu trừ đỏ",
          ],
          correctIndex: 1,
          explanation: "Khi Mặt Trời thấp, ánh nắng đi qua nhiều không khí hơn. Ánh xanh có bước sóng ngắn bị tán xạ gần hết khỏi chùm sáng trước khi tới mắt bạn.",
        },
      },
      deep_dive: {
        title: "Tán xạ phân tử, quang phổ bầu trời và chân trời đỏ",
        dek: "Lý thuyết Rayleigh, độ sâu quang học và lý do hoàng hôn trên Sao Hỏa có thể xanh.",
        body: "Tán xạ Rayleigh áp dụng khi hạt tán xạ nhỏ hơn nhiều so với bước sóng. Với phân tử không khí, tiết diện tán xạ gần như tỉ lệ nghịch với bước sóng mũ bốn. Ánh xanh khoảng 450 nm bị tán xạ mạnh hơn vài lần so với ánh đỏ khoảng 650 nm. Tán xạ nhiều lần và dải hấp thụ Chappuis của ozone cũng góp phần tạo màu cho vùng trời ngay trên đỉnh đầu, nhất là lúc chạng vạng.\n\nQuang phổ thật của bầu trời không theo đúng đường cong 1/λ^4. Bức xạ Mặt Trời tới, sự hấp thụ của ozone, tán xạ Mie của sol khí và độ nhạy của mắt với từng màu đều làm nó thay đổi. Tán xạ Mie do các hạt lớn gây ra ít phân biệt bước sóng hơn, nên trời mù thường bạc trắng.\n\nĐộ sâu quang học tăng theo độ dài đường đi. Lúc hoàng hôn, đường xiên có thể dài gấp hàng chục lần đường thẳng từ đỉnh đầu xuống, nên các bước sóng ngắn bị loại dần khỏi chùm nắng chiếu thẳng. Phần ánh sáng còn lại ngả đỏ. Trên Sao Hỏa, bụi mịn khiến tán xạ về phía trước trở nên quan trọng, nên hoàng hôn có thể xanh gần Mặt Trời trong khi phần trời còn lại có màu vàng nâu như kẹo bơ.",
        keyTakeaways: [
          "Tiết diện Rayleigh gần như tỉ lệ với λ^-4 khi hạt nhỏ hơn nhiều so với bước sóng.",
          "Sol khí, ozone và mắt người khiến quang phổ bầu trời thật lệch khỏi đường cong lý tưởng.",
          "Màu hoàng hôn là do độ sâu quang học. Trên Sao Hỏa, quy luật vật lý vẫn vậy, chỉ khác loại hạt.",
        ],
        didYouKnow: "Lord Rayleigh công bố định luật tán xạ vào thập niên 1870 khi giải thích vì sao trời xanh.",
        quiz: {
          question: "Vì sao hoàng hôn trên Sao Hỏa có thể xanh gần Mặt Trời?",
          choices: [
            "Sao Hỏa có tầng ozone dày hơn Trái Đất",
            "Bụi mịn tán xạ ánh xanh về phía trước, hướng tới người quan sát",
            "Mặt Trời trên Sao Hỏa chủ yếu phát ánh xanh lúc chạng vạng",
          ],
          correctIndex: 1,
          explanation: "Bụi trên Sao Hỏa khiến tán xạ Mie về phía trước trở nên quan trọng, nên ở gần Mặt Trời, màu hoàng hôn đảo ngược so với trên Trái Đất.",
        },
      },
    },
  },
});
