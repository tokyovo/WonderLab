import { defineCoreTopic, svg } from "../define.ts";

export const whyTheSkyIsBlue = defineCoreTopic({
  slug: "why-the-sky-is-blue",
  category: "science",
  illustrationSvg: svg(
    `<circle cx="250" cy="48" r="28" fill="#F6C453"/>
     <circle cx="70" cy="150" r="46" fill="#F28B6A" opacity="0.85"/>
     <path d="M0 150 C80 110 160 170 320 120 L320 200 L0 200 Z" fill="#1F4E79"/>
     <circle cx="120" cy="70" r="3" fill="#fff"/>
     <circle cx="150" cy="90" r="2" fill="#fff"/>
     <circle cx="180" cy="60" r="2.5" fill="#fff"/>`,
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
            "Air scatters blue light toward our eyes",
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
            "Scattering strength rises sharply as wavelength gets shorter",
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
            "The sun cools and emits only red light",
            "A long air path scatters away most blue light from the direct beam",
            "Clouds absorb every color except red",
          ],
          correctIndex: 1,
          explanation: "At a low sun angle, short wavelengths are scattered out before the light reaches you.",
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
        body: "Ánh mặt trời trông như màu trắng, nhưng thật ra gồm nhiều màu trộn lại. Khi ánh sáng gặp không khí, phần màu xanh bị hắt đi nhiều hơn phần màu đỏ.\n\nMắt mình nhận ánh xanh hắt tới từ mọi hướng, nên bầu trời hóa xanh. Lúc hoàng hôn, ánh sáng phải đi xuyên lớp không khí dày hơn. Màu xanh đã bị hắt mất dọc đường, còn lại sắc đỏ và cam nhuộm phía chân trời.",
        keyTakeaways: [
          "Ánh nắng là nhiều màu trộn với nhau.",
          "Không khí tán xạ ánh sáng xanh mạnh hơn ánh sáng đỏ.",
          "Hoàng hôn đỏ vì ánh xanh đã bị tán xạ hết trên đường đi.",
        ],
        didYouKnow: "Ánh tím còn bị tán xạ mạnh hơn ánh xanh, nhưng mắt người nhận ra màu xanh rõ hơn.",
        quiz: {
          question: "Vì sao ban ngày bầu trời màu xanh?",
          choices: [
            "Đại dương nhuộm không khí thành xanh",
            "Không khí tán xạ ánh xanh về phía mắt mình",
            "Mặt trời vốn có màu xanh",
          ],
          correctIndex: 1,
          explanation: "Phân tử không khí tán xạ bước sóng xanh ngắn mạnh hơn bước sóng đỏ dài.",
        },
      },
      explorer: {
        title: "Tán xạ Rayleigh và màu bầu trời",
        dek: "Bước sóng càng ngắn thì càng dễ bị phân tử không khí hắt đi.",
        body: "Ánh nắng trắng chứa mọi bước sóng nhìn thấy được. Phân tử nitơ và oxy nhỏ hơn nhiều so với các bước sóng ấy, nên chúng tán xạ ánh sáng theo kiểu gọi là tán xạ Rayleigh. Mức tán xạ tăng rất nhanh khi bước sóng ngắn lại, gần như theo lũy thừa bậc bốn.\n\nÁnh xanh có bước sóng ngắn hơn ánh đỏ nên bị tán xạ mạnh hơn nhiều. Ánh xanh ấy đến từ cả bầu trời, không chỉ từ phía mặt trời. Ánh tím còn bị tán xạ mạnh hơn, nhưng trời vẫn trông xanh vì ánh nắng có ít tím hơn và mắt người kém nhạy với tím.\n\nGần lúc mặt trời lặn, ánh sáng phải đi một quãng không khí rất dài. Phần lớn ánh xanh đã bị tán xạ khỏi chùm sáng thẳng, nên ánh sáng còn lại ngả cam hoặc đỏ.",
        keyTakeaways: [
          "Tán xạ Rayleigh mạnh hơn với bước sóng ngắn.",
          "Bầu trời xanh nhờ ánh nắng bị tán xạ, không phải vì mặt trời màu xanh.",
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
        dek: "Phân tử không khí ưu tiên tán xạ các bước sóng ngắn trong ánh nắng.",
        body: "Ban ngày trời xanh vì phân tử khí quyển tán xạ ánh mặt trời, và chúng tán xạ bước sóng ngắn hiệu quả hơn hẳn bước sóng dài. Hiện tượng Rayleigh này gửi ánh xanh tới mắt bạn từ mọi phía. Bạn không nhìn thấy một chất màu xanh trong không khí. Bạn đang thấy ánh nắng bị đổi hướng.\n\nThị giác người và phổ mặt trời đều góp phần. Ánh tím bị tán xạ mạnh, nhưng mặt trời gửi tới ít tím hơn, và tế bào nón đáp ứng với xanh dương nhiều hơn. Tín hiệu tổng hợp thành màu xanh da trời.\n\nLúc bình minh hay hoàng hôn, đường đi quang học xuyên khí quyển rất dài. Bước sóng xanh và lục bị tán xạ khỏi chùm sáng thẳng, nên mặt trời và vùng trời gần đó ngả vàng, cam hoặc đỏ. Hạt mịn do núi lửa phun lên rất cao có thể làm màu đậm hơn, còn lớp mù bụi dày gần mặt đất thường làm màu nhạt đi. Gốc rễ vẫn là tán xạ phụ thuộc bước sóng.",
        keyTakeaways: [
          "Màu xanh da trời là ánh nắng bị tán xạ, không phải khí có màu.",
          "Mắt người và phổ mặt trời kéo màu cảm nhận từ tím sang xanh.",
          "Hoàng hôn đỏ vì chùm sáng thẳng mất bước sóng ngắn trên đường đi dài.",
        ],
        didYouKnow: "Cùng hiện tượng tán xạ làm trời xanh cũng phân cực ánh sáng bầu trời, một số loài dùng tín hiệu đó để định hướng.",
        quiz: {
          question: "Vì sao hoàng hôn có thể đỏ dù ban ngày trời xanh?",
          choices: [
            "Mặt trời nguội đi và chỉ phát ánh đỏ",
            "Đường không khí dài tán xạ gần hết ánh xanh khỏi chùm sáng thẳng",
            "Mây hấp thụ mọi màu trừ đỏ",
          ],
          correctIndex: 1,
          explanation: "Khi mặt trời thấp, bước sóng ngắn bị tán xạ hết trước khi ánh sáng tới mắt bạn.",
        },
      },
      deep_dive: {
        title: "Tán xạ phân tử, phổ trời, và chân trời đỏ",
        dek: "Lý thuyết Rayleigh, độ sâu quang học, và vì sao hoàng hôn trên Sao Hỏa có thể xanh.",
        body: "Tán xạ Rayleigh áp dụng khi hạt tán xạ nhỏ hơn nhiều so với bước sóng. Với phân tử không khí, tiết diện tán xạ gần như tỉ lệ nghịch với bước sóng mũ bốn. Ánh xanh khoảng 450 nm bị tán xạ mạnh hơn vài lần so với ánh đỏ khoảng 650 nm. Tán xạ nhiều lần và dải hấp thụ Chappuis của ozone cũng nhuộm màu thiên đỉnh, nhất là lúc chạng vạng.\n\nPhổ bầu trời quan sát được không phải đường cong 1/λ^4 thuần túy. Bức xạ mặt trời tới, hấp thụ ozone, tán xạ Mie của sol khí, và độ nhạy phổ của mắt đều làm méo phổ. Tán xạ Mie bởi hạt lớn ít chọn lọc bước sóng hơn, nên trời mù thường bạc trắng.\n\nĐộ sâu quang học tăng theo độ dài đường đi. Lúc hoàng hôn, đường xiên có thể dài gấp hàng chục lần đường thiên đỉnh, nên bước sóng ngắn bị dập khỏi chùm sáng mặt trời trực tiếp. Ánh sáng truyền qua còn lại bị đỏ hóa. Trên Sao Hỏa, bụi mịn khiến tán xạ phía trước trở nên quan trọng, nên hoàng hôn có thể xanh gần mặt trời trong khi phần trời còn lại có màu vàng nâu như kẹo bơ.",
        keyTakeaways: [
          "Tiết diện Rayleigh gần như tỉ lệ với λ^-4 khi hạt nhỏ hơn nhiều so với bước sóng.",
          "Sol khí, ozone và thị giác khiến phổ trời thật lệch khỏi đường cong lý tưởng.",
          "Màu hoàng hôn là hiệu ứng độ sâu quang học. Sao Hỏa cùng vật lý ấy với hạt khác.",
        ],
        didYouKnow: "Lord Rayleigh công bố định luật tán xạ vào thập niên 1870 khi giải thích vì sao trời xanh.",
        quiz: {
          question: "Vì sao hoàng hôn trên Sao Hỏa có thể xanh gần mặt trời?",
          choices: [
            "Sao Hỏa có tầng ozone dày hơn Trái Đất",
            "Bụi mịn tán xạ ánh xanh về phía trước, hướng tới người quan sát",
            "Mặt trời trên Sao Hỏa chủ yếu phát ánh xanh lúc chạng vạng",
          ],
          correctIndex: 1,
          explanation: "Hạt bụi Sao Hỏa làm tán xạ Mie phía trước trở nên quan trọng, đảo bảng màu hoàng hôn quen thuộc gần mặt trời.",
        },
      },
    },
  },
});
