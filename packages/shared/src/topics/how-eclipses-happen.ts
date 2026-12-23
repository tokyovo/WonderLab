import { defineTopic, svg } from "../define.ts";

export const howEclipsesHappen = defineTopic({
  slug: "how-eclipses-happen",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="30" cy="22" r="1.5" fill="#F4F1EA" opacity="0.8"/>
     <circle cx="196" cy="16" r="1.3" fill="#F4F1EA" opacity="0.7"/>
     <circle cx="304" cy="104" r="1.5" fill="#F4F1EA" opacity="0.7"/>
     <circle cx="186" cy="86" r="1.4" fill="#F6C453" opacity="0.8"/>
     <circle cx="20" cy="112" r="1.3" fill="#F4F1EA" opacity="0.6"/>
     <circle cx="112" cy="80" r="58" fill="#F6C453" opacity="0.12"/>
     <circle cx="112" cy="80" r="44" fill="#F4F1EA" opacity="0.25"/>
     <path d="M144 72 Q176 74 196 81 Q176 89 144 88 Z M80 72 Q50 74 30 79 Q50 89 80 88 Z M134 54 Q152 36 166 26 Q158 44 142 64 Z M90 106 Q72 124 58 136 Q68 118 82 98 Z M96 50 Q86 38 82 26 Q94 36 104 47 Z M128 110 Q140 122 148 134 Q136 126 120 113 Z" fill="#F4F1EA" opacity="0.55"/>
     <circle cx="112" cy="80" r="36" fill="#F4F1EA"/>
     <circle cx="112" cy="80" r="33" fill="#2B2D42"/>
     <circle cx="138" cy="60" r="4.5" fill="#F4F1EA"/>
     <path d="M80 90 Q70 84 79 74" stroke="#E56B6F" stroke-width="3" stroke-linecap="round" fill="none"/>
     <circle cx="258" cy="52" r="32" fill="#2B2D42" opacity="0.4"/>
     <circle cx="258" cy="52" r="22" fill="#C9844A"/>
     <circle cx="263" cy="47" r="17" fill="#E76F51" opacity="0.6"/>
     <circle cx="250" cy="46" r="4" fill="#E07A5F" opacity="0.8"/>
     <circle cx="265" cy="61" r="3" fill="#E07A5F" opacity="0.8"/>
     <path d="M0 158 Q70 140 150 152 Q230 164 320 146 L320 200 L0 200 Z" fill="#264653"/>
     <path d="M0 184 Q90 172 180 180 Q260 188 320 178 L320 200 L0 200 Z" fill="#2B2D42"/>
     <rect x="50" y="126" width="30" height="4" rx="1" fill="#E9C46A"/>
     <path d="M65 130 L63 164" stroke="#F6C453" stroke-width="1.5" stroke-dasharray="3 3"/>
     <rect x="40" y="162" width="46" height="24" rx="2" fill="#F4F1EA"/>
     <circle cx="63" cy="174" r="6" fill="#F6C453"/>
     <circle cx="66" cy="172" r="5.5" fill="#F4F1EA"/>
     <path d="M220 186 L224 160 Q232 151 240 160 L244 186 Z" fill="#E76F51"/>
     <circle cx="232" cy="143" r="11" fill="#C9844A"/>
     <path d="M221 141 Q222 129 234 130 Q244 131 243 141 Q236 135 221 141 Z" fill="#2B2D42"/>
     <rect x="219" y="140" width="17" height="6" rx="2" fill="#2B2D42" transform="rotate(-14 228 143)"/>`,
    "#1D3557",
  ),
  relatedSlugs: ["the-moon-keeps-one-face", "why-the-sun-shines", "mid-autumn-moon-tides"],
  vocabulary: [
    {
      id: "umbra",
      term: { en: "umbra", vi: "vùng bóng tối" },
      explanation: {
        en: "The dark inner part of a shadow, where the light source is completely blocked. Standing in the Moon's umbra means seeing a total solar eclipse.",
        vi: "Phần lõi tối nhất của một cái bóng, nơi nguồn sáng bị che hoàn toàn. Đứng trong vùng bóng tối của Mặt Trăng là được thấy nhật thực toàn phần.",
      },
    },
    {
      id: "penumbra",
      term: { en: "penumbra", vi: "vùng bóng nửa tối" },
      explanation: {
        en: "The paler outer part of a shadow, where only part of the light source is blocked. From the Moon's penumbra you see a partial eclipse.",
        vi: "Phần viền nhạt hơn của cái bóng, nơi nguồn sáng chỉ bị che một phần. Từ vùng bóng nửa tối của Mặt Trăng, ta chỉ thấy nhật thực một phần.",
      },
    },
    {
      id: "totality",
      term: { en: "totality", vi: "pha toàn phần" },
      explanation: {
        en: "The minutes during a total eclipse when the Sun, or the Moon in a lunar eclipse, is completely inside the shadow.",
        vi: "Khoảng thời gian trong một lần thực toàn phần khi Mặt Trời, hoặc Mặt Trăng nếu là nguyệt thực, nằm trọn trong vùng bóng.",
      },
    },
    {
      id: "corona",
      term: { en: "corona", vi: "vành nhật hoa" },
      explanation: {
        en: "The Sun's thin, pearly outer atmosphere. It is far fainter than the Sun's surface, so we normally see it only during a total solar eclipse.",
        vi: "Lớp khí quyển ngoài cùng của Mặt Trời, mỏng và trắng như ngọc trai. Nó mờ hơn bề mặt Mặt Trời rất nhiều, nên thường chỉ thấy được khi nhật thực toàn phần.",
      },
    },
    {
      id: "lunar-node",
      term: { en: "lunar node", vi: "điểm nút quỹ đạo" },
      explanation: {
        en: "One of the two points where the Moon's tilted path crosses the plane of Earth's orbit. Eclipses only happen when the Sun and Moon line up near a node.",
        vi: "Một trong hai điểm mà đường đi nghiêng của Mặt Trăng cắt qua mặt phẳng quỹ đạo Trái Đất. Thực chỉ xảy ra khi Mặt Trời và Mặt Trăng thẳng hàng gần một điểm nút.",
      },
    },
    {
      id: "saros",
      term: { en: "saros", vi: "chu kỳ Saros" },
      explanation: {
        en: "A cycle of about 18 years and 11 days after which the Sun, Moon and nodes return to nearly the same arrangement, so a similar eclipse happens again.",
        vi: "Chu kỳ dài khoảng 18 năm 11 ngày, sau đó Mặt Trời, Mặt Trăng và các điểm nút trở về gần đúng vị trí cũ, nên một lần thực tương tự lại xảy ra.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Once the Moon covers most of the Sun, it is safe to look straight at it.",
      reality:
        "Even a thin sliver of Sun is bright enough to burn the retina, and the retina cannot feel pain, so the damage can happen without warning. Use certified eclipse glasses or a pinhole projector. Only during totality itself, inside the path of a total eclipse, is it safe to look without protection, and the glasses go back on the moment the Sun reappears.",
    },
    vi: {
      myth: "Khi Mặt Trăng đã che gần hết Mặt Trời thì nhìn thẳng vào cũng không sao.",
      reality:
        "Chỉ một mảnh lưỡi liềm Mặt Trời mỏng manh cũng đủ sáng để làm bỏng võng mạc, mà võng mạc lại không biết đau, nên mắt có thể bị hại mà mình chẳng hay. Hãy dùng kính xem nhật thực đạt chuẩn hoặc hộp chiếu lỗ kim. Chỉ trong đúng pha toàn phần, khi đứng trong dải nhật thực toàn phần, mới được nhìn không cần kính, và phải đeo lại ngay khi Mặt Trời vừa ló ra.",
    },
  },
  prediction: {
    en: {
      question:
        "Guess first: the Moon goes around Earth every month, so why isn't there a solar eclipse every month?",
      choices: [
        "The Sun is too bright to be covered most of the time",
        "The Moon's orbit is tilted, so it usually passes just above or below the Sun",
        "There is an eclipse every month, but it always happens at night",
      ],
      correctIndex: 1,
      explanation:
        "The Moon's path is tilted about 5 degrees. A new Moon only covers the Sun when the line-up happens near one of the two crossing points, which comes around in eclipse seasons about six months apart.",
    },
    vi: {
      question:
        "Đoán trước: Mặt Trăng quay quanh Trái Đất mỗi tháng một vòng, vậy sao không tháng nào cũng có nhật thực?",
      choices: [
        "Mặt Trời sáng quá nên phần lớn thời gian không che nổi",
        "Quỹ đạo Mặt Trăng nghiêng, nên thường nó đi hơi cao hoặc hơi thấp hơn Mặt Trời",
        "Tháng nào cũng có nhật thực, nhưng toàn xảy ra vào ban đêm",
      ],
      correctIndex: 1,
      explanation:
        "Đường đi của Mặt Trăng nghiêng khoảng 5 độ. Trăng non chỉ che được Mặt Trời khi ba thiên thể thẳng hàng gần một trong hai điểm giao nhau, mà điều đó chỉ đến trong những mùa thực cách nhau chừng sáu tháng.",
    },
  },
  coReadPrompts: {
    en: [
      "If the daytime sky suddenly went dark like evening, what do you think the birds and animals would do?",
      "Why do you think people long ago told stories about a bear eating the Moon?",
      "How can we make sure everyone in our family watches the next solar eclipse safely?",
    ],
    vi: [
      "Nếu đang ban ngày mà trời bỗng tối như chạng vạng, theo con chim chóc và con vật sẽ làm gì?",
      "Theo con, vì sao ngày xưa người ta lại kể chuyện gấu ăn trăng?",
      "Nhà mình làm thế nào để ai cũng ngắm lần nhật thực tới thật an toàn?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "What happens during an eclipse?",
        dek: "An eclipse happens when the Sun, the Moon and Earth line up, and one of them slips into another's shadow.",
        body: "The Sun is huge. It is about 400 times wider than the Moon. But it is also about 400 times farther away. So from Earth, the Sun and the Moon look almost the same size. That lucky match lets the little Moon hide the giant Sun.\n\nSometimes the Moon passes right in front of the Sun. Its shadow falls on Earth, and the day grows dim. If the Moon covers the whole Sun, the sky goes dark like evening and a ghostly white glow shines around the black Moon. That is a solar eclipse. Other times, Earth passes between the Sun and the Moon. Earth's shadow slides over the full Moon, and the Moon turns a deep, rusty red. That is a lunar eclipse. Most months the Moon slips just above or below the line, so eclipses only happen a few times a year.\n\nNow the most important rule: never look straight at the Sun, even when the Moon covers most of it. It can hurt your eyes, and you will not feel it happening. Sunglasses are not enough. Use proper eclipse glasses that a grown-up has checked, or a pinhole viewer that shows a tiny picture of the Sun on paper. A red Moon is different. It is safe to watch with your own eyes.",
        keyTakeaways: [
          "The Sun is about 400 times wider than the Moon and about 400 times farther away, so they look the same size.",
          "In a solar eclipse the Moon hides the Sun. In a lunar eclipse Earth's shadow covers the Moon.",
          "Never look at the Sun. Use proper eclipse glasses or a pinhole viewer.",
        ],
        didYouKnow:
          "During a total solar eclipse the air can feel cooler, and birds and insects sometimes act as if evening has come early.",
        quiz: {
          question: "What happens in a lunar eclipse?",
          choices: [
            "The Moon hides the Sun in the daytime",
            "Clouds cover up the Moon",
            "Earth's shadow falls on the Moon and it turns red",
          ],
          correctIndex: 2,
          explanation:
            "Earth moves between the Sun and the Moon, and its shadow covers the full Moon. A little sunlight still bends around Earth and makes the Moon glow red.",
        },
        previewQuestion: "Guess: how can the little Moon hide the giant Sun?",
        tryAtHome: {
          title: "Make an eclipse with a flashlight and two balls",
          materials: [
            "A flashlight",
            "A big ball or an orange, for Earth",
            "A small ball or a grape, for the Moon",
            "A dark room and a grown-up helper",
          ],
          steps: [
            "Make the room dark. Ask your grown-up to hold the flashlight very still. That is the Sun.",
            "Hold the Earth ball a few steps away from the flashlight. Move the Moon ball in between, close to Earth, until its little shadow lands on Earth. That is a solar eclipse.",
            "Now move the Moon ball behind Earth, into Earth's big shadow. The Moon goes dark. That is a lunar eclipse. Lift the Moon a little higher and see how easily it misses the shadow.",
          ],
        },
      },
      explorer: {
        title: "Shadows, tilts and a cosmic coincidence",
        dek: "Eclipses need a near-perfect line-up of Sun, Moon and Earth, and the Moon's tilted orbit allows that only a few times a year.",
        body: "The Sun is about 400 times wider than the Moon, and by a lucky chance it is also about 400 times farther away. The two cancel out, so both look roughly the same size in our sky. That is why the Moon can just about cover the Sun, a close match that is unusual in the Solar System.\n\nAnything in sunlight casts a shadow with two parts. The umbra is the dark core, where the Sun is completely blocked. The penumbra is the paler fringe, where only part of the Sun is hidden. In a solar eclipse, people inside the Moon's umbra see a total eclipse: the sky darkens and the corona, the Sun's faint outer atmosphere, appears. People in the penumbra see a partial eclipse, with a bite out of the Sun. The Moon's orbit is slightly oval, so sometimes the Moon is a little farther away and looks a little smaller. Then its umbra does not quite reach Earth, and people under the middle see a blazing ring around the Moon. That is an annular eclipse, from the Latin word for a ring.\n\nIf the Moon circles Earth every month, why isn't there an eclipse every month? Its orbit is tilted about 5 degrees compared with Earth's path around the Sun. Usually the new Moon passes just above or below the Sun, and the full Moon slips past Earth's shadow. Eclipses only happen when the line-up falls near the two points where the orbits cross, called nodes. That happens in two windows a year, called eclipse seasons.\n\nIn a total lunar eclipse, the Moon does not vanish. Earth's atmosphere bends some sunlight into the shadow, and on the way the air scatters away most of the blue. What is left is reddish, so the Moon glows copper or deep red. Lunar eclipses are safe to watch with your eyes. Solar eclipses are not: use only certified eclipse glasses or a pinhole projector.",
        keyTakeaways: [
          "The umbra is a shadow's dark core and the penumbra its paler edge, which is why eclipses can be total or partial.",
          "When the Moon is farther away it looks too small to cover the Sun, giving an annular ring of fire.",
          "The Moon's orbit is tilted about 5 degrees, so eclipses only happen near the nodes, in eclipse seasons.",
        ],
        didYouKnow:
          "More than 2,000 years ago, Aristotle noticed that Earth's shadow on the Moon during a lunar eclipse is always curved, and he used it as evidence that Earth is round.",
        quiz: {
          question: "Why don't eclipses happen every month?",
          choices: [
            "The Moon's tilted orbit usually carries it above or below the Sun or Earth's shadow",
            "The Moon only goes around Earth twice a year",
            "Clouds usually block the view",
          ],
          correctIndex: 0,
          explanation:
            "The Moon's orbit is tilted about 5 degrees, so a perfect line-up only happens when the Moon is near a node during an eclipse season.",
        },
        previewQuestion: "If the Moon circles Earth every month, why are eclipses so rare?",
        tryAtHome: {
          title: "Find the umbra and the penumbra",
          materials: [
            "A lamp with a glowing fabric or paper shade",
            "A small ball, such as a ping-pong ball",
            "A pale wall or a large sheet of white paper",
            "A phone light (optional)",
            "An adult to help set up the lamp",
          ],
          steps: [
            "In a dim room, ask an adult to place the lamp about two metres from the pale wall. Lamps can get hot, so do not touch the bulb.",
            "Hold the ball close to the wall, between the lamp and the wall. Look at its shadow: a dark middle, the umbra, with a fuzzy, paler edge, the penumbra.",
            "Move the ball slowly toward the lamp. Watch the dark core shrink and then disappear, leaving only a fuzzy shadow. That is like an annular eclipse, when the Moon's umbra does not reach Earth.",
            "Try again with a phone light, which is a much smaller light source. Why do you think the edge of the shadow looks sharper now?",
          ],
        },
      },
      adult: {
        title: "Solar and lunar eclipses: shadows, seasons and safe viewing",
        dek: "Eclipses follow simple geometry, but a tilted orbit, an oval orbit and Earth's own atmosphere make each one different.",
        body: "An eclipse is a matter of shadows. The Sun is about 1.4 million kilometres across, roughly 400 times the Moon's diameter, and it is also about 400 times farther from us. Because the two ratios nearly match, the Moon and the Sun span almost the same angle in the sky, about half a degree. When a new Moon passes directly between Earth and the Sun, its shadow sweeps across Earth's surface. When a full Moon passes through Earth's shadow, we get a lunar eclipse.\n\nShadows cast by a broad light source have two zones. In the umbra the Sun is entirely hidden. In the surrounding penumbra only part of it is. Observers inside the Moon's umbra see a total solar eclipse. The umbra traces only a narrow track across Earth, usually no more than a couple of hundred kilometres wide, and totality at any one spot lasts at most about seven and a half minutes. Outside the track, far more people see a partial eclipse. The Moon's orbit is an ellipse, and when an eclipse happens near its farthest point the Moon looks slightly too small, leaving a blazing ring of sunlight: an annular eclipse. Somewhere on Earth sees a total solar eclipse roughly every 18 months, but any single place waits, on average, a few centuries between them.\n\nThe Moon's orbit is tilted about 5 degrees to the plane of Earth's orbit, so most new and full Moons pass above or below the alignment. Eclipses happen only when a new or full Moon falls near one of the two nodes, where the Moon's path crosses that plane. The Sun passes each node once a year, opening an eclipse season of about five weeks roughly every six months. Each season brings at least one solar eclipse, often paired with a lunar eclipse two weeks before or after, and every year has between four and seven eclipses in all.\n\nA totally eclipsed Moon rarely disappears. Earth's atmosphere acts like a lens around the planet's rim, bending sunlight into the shadow. On its long path through the air, blue light is scattered away, the same process that reddens sunsets, so the light reaching the Moon is orange and red. In effect, the Moon is lit by all of Earth's sunrises and sunsets at once. After large volcanic eruptions load the upper atmosphere with fine particles, eclipsed Moons can look much darker. Totality in a lunar eclipse can last more than an hour, and the whole night side of Earth can see it.\n\nLong before the geometry was understood, people found their own explanations. In Vietnamese folk tradition a lunar eclipse was called gấu ăn trăng, the bear eating the Moon, and in many villages people beat drums and banged pots to scare the bear into letting go. Babylonian astronomers, meanwhile, found patterns in their eclipse records good enough to predict them. Today's rule is simpler. Never look at a partial or annular eclipse without certified eclipse glasses that meet the ISO 12312-2 standard. Ordinary sunglasses are not enough, and binoculars, telescopes and cameras need their own solar filters. Even a thin crescent of Sun can burn the retina without pain. Only during totality, inside the path, can the glasses come off, and they go back on as soon as the Sun reappears. A pinhole projector is a free and safe alternative. Lunar eclipses need no protection at all.",
        keyTakeaways: [
          "The Sun is about 400 times wider and 400 times farther away than the Moon, so the Moon can just cover it.",
          "The Moon's 5-degree tilt confines eclipses to two eclipse seasons a year, with four to seven eclipses annually.",
          "Watch solar eclipses only through certified ISO 12312-2 glasses or a pinhole projector, while lunar eclipses are safe to the eye.",
        ],
        didYouKnow:
          "On 24 October 1995 a total solar eclipse crossed parts of southern Vietnam, and crowds gathered to watch daylight fade to dusk.",
        quiz: {
          question: "Why does a totally eclipsed Moon look red?",
          choices: [
            "The Moon's rocks heat up in Earth's shadow and glow",
            "Earth's atmosphere bends sunlight into the shadow and scatters away much of the blue",
            "Dust from the Moon's surface floats up during the eclipse",
          ],
          correctIndex: 1,
          explanation:
            "Sunlight passing through Earth's atmosphere is bent into the shadow and loses much of its blue, the same effect that reddens sunsets.",
        },
        previewQuestion: "Why does any one place wait centuries for a total solar eclipse?",
      },
      deep_dive: {
        title: "Saros cycles, bent starlight and the last total eclipse",
        dek: "Eclipse prediction rests on near-matching lunar rhythms. Eclipses revealed helium, tested Einstein, and will not last forever.",
        body: "Eclipses repeat because three lunar rhythms nearly line up. The synodic month, about 29.53 days from one new Moon to the next, sets when the Moon is new or full. The draconic month, about 27.21 days, is the time the Moon takes to return to the same node. The anomalistic month, about 27.55 days, is its return to perigee, the closest point of its elliptical orbit, which controls how big it looks. Remarkably, 223 synodic months, 242 draconic months and 239 anomalistic months all come to about 6,585.3 days, within a few hours of one another. That is about 18 years and 11 days, the span called the saros. After one saros, the Sun, Moon and node return to nearly the same arrangement, and a near-copy of an eclipse recurs. The leftover third of a day means Earth has turned about 120 degrees further, so the repeat falls roughly a third of the way around the world to the west. Babylonian astronomers used cycles like this to predict eclipses in the first millennium BCE, and the Antikythera mechanism, a Greek geared calculator more than 2,000 years old, includes a saros dial. No series lasts forever. Because the match is imperfect, a saros series begins with small partial eclipses near one pole, produces central eclipses for several centuries, and fades out near the other pole after roughly 1,200 to 1,500 years.\n\nEclipses have also served as laboratories. Einstein's general theory of relativity predicted that starlight grazing the Sun should be bent by about 1.75 arcseconds, twice the value a Newtonian calculation gives. Stars that close to the Sun can only be photographed when the Moon blocks its glare. For the eclipse of 29 May 1919, the British astronomers Frank Dyson and Arthur Eddington planned two expeditions, one to the island of Príncipe off West Africa and one to Sobral in Brazil. Comparing eclipse plates with photographs of the same stars taken at night at another time of year, they reported shifts consistent with Einstein's value. The announcement in November 1919 made Einstein world famous. Historians still debate how strong the evidence was. Cloud hampered the Príncipe team, one set of Sobral plates was set aside because of focus problems, and the uncertainties were large. A re-measurement of the Sobral plates in 1979 supported the original conclusion, and radio and spacecraft measurements have since confirmed Einstein's prediction far more precisely.\n\nAn eclipse also delivered a new element. On 18 August 1868 a total eclipse crossed India and Southeast Asia, and astronomers aimed spectroscopes at the prominences, pink loops of glowing gas that show around the Moon's edge during totality. They saw bright emission lines, including a yellow line close to, but not matching, the familiar yellow lines of sodium. Pierre Janssen, who observed from India, then worked out how to study prominences without an eclipse, and Norman Lockyer in England did the same independently that autumn. Lockyer concluded that the yellow line came from an element unknown on Earth and named it helium, after the Greek word for the Sun. Many scientists stayed doubtful until William Ramsay found helium in a uranium mineral in 1895.\n\nOld eclipse records have a modern use too. Earth's spin is slowly braking, so an ancient eclipse calculated with today's day length lands in the wrong place on the map. By comparing Babylonian, Chinese, Arab and European records with calculations, F. Richard Stephenson and colleagues traced how the length of the day has changed over about 2,700 years, growing on average by roughly 1.8 milliseconds per century.\n\nTotal eclipses are also a passing phase. Lunar laser ranging, using reflectors left by Apollo astronauts and Soviet Lunokhod rovers, shows the Moon moving away by about 3.8 centimetres a year, a result of the tidal interaction covered in our topic on why the Moon keeps one face. As the Moon recedes, it shrinks in our sky, and annular eclipses are already slightly more common than total ones. Eventually the Moon will look too small to cover the Sun even at its closest, and total solar eclipses will end. Estimates vary, but a figure of roughly 600 million years from now is often quoted. The timing depends on how the recession rate changes, which depends in turn on the shape of Earth's ocean basins. The Sun is also slowly swelling as it ages, which pushes in the same direction.",
        keyTakeaways: [
          "The saros of about 18 years 11 days works because 223 synodic, 242 draconic and 239 anomalistic months nearly coincide.",
          "Eclipses helped reveal helium in 1868 and tested general relativity's bending of starlight in 1919.",
          "The Moon is receding by about 3.8 cm a year, so total solar eclipses will one day stop happening.",
        ],
        didYouKnow:
          "Each eclipse in a saros series lands about 120 degrees of longitude west of the one before, so it takes three saros cycles, about 54 years and a month, to bring an eclipse back to roughly the same region.",
        quiz: {
          question: "Why does a similar eclipse recur after one saros of about 18 years 11 days?",
          choices: [
            "The Sun's activity cycle lasts exactly that long",
            "Earth's axis wobbles back to the same tilt",
            "Whole numbers of synodic, draconic and anomalistic months nearly match over that span",
          ],
          correctIndex: 2,
          explanation:
            "After 223 synodic months the Moon is again new or full, near the same node, and at nearly the same distance, so the geometry of the eclipse repeats.",
        },
        previewQuestion: "How could one eclipse in 1919 make Einstein famous almost overnight?",
        openQuestions: [
          "What heats the Sun's corona, seen best during totality, to more than a million degrees, far hotter than the surface beneath it?",
          "How will the Moon's recession rate change as Earth's ocean basins and tides evolve, and so when will the last total solar eclipse occur?",
          "How do the sudden darkness and cooling of totality affect Earth's upper atmosphere and the way animals act?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Nhật thực và nguyệt thực xảy ra thế nào?",
        dek: "Khi Mặt Trời, Mặt Trăng và Trái Đất xếp thẳng hàng, bóng của bên này phủ lên bên kia, và ta có nhật thực hoặc nguyệt thực.",
        body: "Mặt Trời to lắm, rộng gấp khoảng 400 lần Mặt Trăng. Nhưng Mặt Trời cũng ở xa mình gấp khoảng 400 lần. Thế nên nhìn từ Trái Đất, Mặt Trời và Mặt Trăng trông to gần bằng nhau. Nhờ sự trùng hợp kỳ diệu ấy mà Mặt Trăng bé xíu che kín được cả Mặt Trời khổng lồ.\n\nCó lúc Mặt Trăng đi ngang qua ngay trước Mặt Trời. Bóng của nó rơi xuống Trái Đất, và ban ngày bỗng tối sầm. Nếu Mặt Trăng che kín hoàn toàn, bầu trời tối như chạng vạng, và một quầng sáng trắng mờ ảo hiện ra quanh vầng trăng đen. Đó là nhật thực. Có lúc khác, Trái Đất lại nằm giữa Mặt Trời và Mặt Trăng. Bóng Trái Đất trùm lên trăng rằm, và trăng chuyển sang màu đỏ như đồng. Đó là nguyệt thực. Phần lớn các tháng, Mặt Trăng lướt hơi cao hoặc hơi thấp hơn đường thẳng ấy, nên mỗi năm chỉ có vài lần thực thôi.\n\nVà đây là điều quan trọng nhất: con tuyệt đối không được nhìn thẳng vào Mặt Trời, kể cả khi Mặt Trăng đã che gần hết. Ánh nắng có thể làm hỏng mắt mà con không hề thấy đau. Kính râm thường không đủ an toàn đâu. Chỉ dùng kính xem nhật thực chuyên dụng mà người lớn đã kiểm tra, hoặc một hộp lỗ kim để Mặt Trời in hình nhỏ xíu lên tờ giấy. Còn vầng trăng đỏ lúc nguyệt thực thì con cứ ngắm thoải mái bằng mắt thường nhé.",
        keyTakeaways: [
          "Mặt Trời rộng gấp khoảng 400 lần Mặt Trăng và cũng xa gấp khoảng 400 lần, nên hai bên trông to bằng nhau.",
          "Nhật thực là khi Mặt Trăng che Mặt Trời. Nguyệt thực là khi bóng Trái Đất phủ lên Mặt Trăng.",
          "Không bao giờ nhìn thẳng vào Mặt Trời. Hãy dùng kính xem nhật thực chuyên dụng hoặc hộp lỗ kim.",
        ],
        didYouKnow:
          "Lúc nhật thực toàn phần, không khí có thể mát hẳn đi, và chim chóc, côn trùng đôi khi cư xử như thể chiều tối đã đến sớm.",
        quiz: {
          question: "Khi có nguyệt thực, chuyện gì xảy ra?",
          choices: [
            "Mặt Trăng che Mặt Trời giữa ban ngày",
            "Mây kéo đến che mất Mặt Trăng",
            "Bóng Trái Đất phủ lên Mặt Trăng và trăng ngả màu đỏ",
          ],
          correctIndex: 2,
          explanation:
            "Trái Đất đi vào giữa Mặt Trời và Mặt Trăng, bóng của nó trùm lên trăng rằm. Một chút ánh nắng vẫn uốn vòng qua Trái Đất và làm trăng ửng đỏ.",
        },
        previewQuestion: "Đoán xem: Mặt Trăng nhỏ xíu làm sao che được Mặt Trời khổng lồ?",
        tryAtHome: {
          title: "Làm nhật thực bằng đèn pin và hai quả bóng",
          materials: [
            "Một chiếc đèn pin",
            "Một quả bóng to hoặc quả cam làm Trái Đất",
            "Một quả bóng nhỏ hoặc quả nho làm Mặt Trăng",
            "Một căn phòng tối và một người lớn giúp sức",
          ],
          steps: [
            "Tắt đèn cho phòng tối. Nhờ người lớn cầm đèn pin thật yên. Đó là Mặt Trời.",
            "Con cầm quả Trái Đất cách đèn vài bước. Đưa quả Mặt Trăng vào giữa, sát Trái Đất, cho tới khi cái bóng nhỏ của nó rơi lên Trái Đất. Đó là nhật thực.",
            "Giờ đưa quả Mặt Trăng ra phía sau Trái Đất, vào trong cái bóng to của Trái Đất. Mặt Trăng tối đi. Đó là nguyệt thực. Thử nâng Mặt Trăng cao lên một chút, con sẽ thấy nó dễ trượt ra khỏi bóng thế nào.",
          ],
        },
      },
      explorer: {
        title: "Bóng tối, quỹ đạo nghiêng và một sự trùng hợp của vũ trụ",
        dek: "Thực chỉ xảy ra khi Mặt Trời, Mặt Trăng và Trái Đất thẳng hàng gần như tuyệt đối, và quỹ đạo nghiêng của Mặt Trăng chỉ cho phép điều đó vài lần mỗi năm.",
        body: "Mặt Trời rộng gấp chừng 400 lần Mặt Trăng, và thật tình cờ, nó cũng ở xa chúng ta gấp chừng 400 lần. Hai con số bù trừ cho nhau, nên trên bầu trời cả hai trông lớn xấp xỉ nhau. Vì thế Mặt Trăng vừa khít để che Mặt Trời, một sự trùng khớp hiếm thấy trong Hệ Mặt Trời.\n\nVật nào đứng trong nắng cũng đổ bóng gồm hai phần. Vùng bóng tối là phần lõi đen, nơi Mặt Trời bị che hoàn toàn. Vùng bóng nửa tối là phần viền nhạt hơn, nơi chỉ một phần Mặt Trời bị khuất. Khi nhật thực, ai đứng trong vùng bóng tối của Mặt Trăng sẽ thấy nhật thực toàn phần: trời sẫm lại và vành nhật hoa, lớp khí quyển ngoài cùng mờ nhạt của Mặt Trời, hiện ra. Ai ở vùng bóng nửa tối chỉ thấy nhật thực một phần, Mặt Trời như bị ai cắn mất một miếng. Quỹ đạo Mặt Trăng hơi bầu dục, nên có lúc nó ở xa hơn một chút và trông nhỏ hơn một chút. Khi đó vùng bóng tối không chạm tới mặt đất, và người đứng ngay chính giữa sẽ thấy một chiếc vòng lửa sáng rực quanh Mặt Trăng. Đó là nhật thực hình khuyên.\n\nMặt Trăng quay quanh Trái Đất mỗi tháng, vậy sao không tháng nào cũng có thực? Vì quỹ đạo của nó nghiêng khoảng 5 độ so với mặt phẳng Trái Đất quay quanh Mặt Trời. Thường thì trăng non lướt qua phía trên hoặc phía dưới Mặt Trời, còn trăng tròn trượt qua bên cạnh bóng Trái Đất. Thực chỉ xảy ra khi ba thiên thể thẳng hàng ở gần hai điểm giao nhau của hai quỹ đạo, gọi là điểm nút. Mỗi năm có hai khoảng thời gian như vậy, gọi là mùa nhật nguyệt thực.\n\nLúc nguyệt thực toàn phần, Mặt Trăng không biến mất. Bầu khí quyển Trái Đất bẻ cong một phần ánh nắng vào trong vùng bóng, và trên đường đi, không khí tán xạ gần hết ánh sáng xanh. Phần còn lại ngả đỏ, nên trăng sáng lên màu đồng hoặc đỏ sẫm. Ngắm nguyệt thực bằng mắt thường hoàn toàn an toàn. Nhật thực thì không: con chỉ được dùng kính xem nhật thực đạt chuẩn hoặc hộp chiếu lỗ kim.",
        keyTakeaways: [
          "Vùng bóng tối là lõi đen của bóng, vùng bóng nửa tối là phần viền nhạt, vì thế mới có nhật thực toàn phần và nhật thực một phần.",
          "Khi Mặt Trăng ở xa hơn, nó trông quá nhỏ để che kín Mặt Trời, tạo ra nhật thực hình khuyên.",
          "Quỹ đạo Mặt Trăng nghiêng khoảng 5 độ, nên thực chỉ xảy ra gần các điểm nút, trong mùa nhật nguyệt thực.",
        ],
        didYouKnow:
          "Hơn 2.000 năm trước, Aristotle để ý rằng bóng Trái Đất in lên Mặt Trăng lúc nguyệt thực bao giờ cũng cong, và ông coi đó là bằng chứng Trái Đất có hình cầu.",
        quiz: {
          question: "Vì sao không tháng nào cũng có thực?",
          choices: [
            "Quỹ đạo nghiêng khiến Mặt Trăng thường đi phía trên hoặc phía dưới Mặt Trời hay bóng Trái Đất",
            "Mặt Trăng chỉ quay quanh Trái Đất hai lần mỗi năm",
            "Mây thường che mất nên không ai thấy",
          ],
          correctIndex: 0,
          explanation:
            "Quỹ đạo Mặt Trăng nghiêng khoảng 5 độ, nên chỉ khi Mặt Trăng ở gần một điểm nút trong mùa nhật nguyệt thực thì ba thiên thể mới thẳng hàng được.",
        },
        previewQuestion: "Mặt Trăng quay quanh Trái Đất mỗi tháng, sao thực lại hiếm đến vậy?",
        tryAtHome: {
          title: "Đi tìm vùng bóng tối và vùng bóng nửa tối",
          materials: [
            "Một cây đèn có chụp bằng vải hoặc giấy phát sáng",
            "Một quả bóng nhỏ, như quả bóng bàn",
            "Một bức tường sáng màu hoặc tờ giấy trắng khổ lớn",
            "Đèn điện thoại (không bắt buộc)",
            "Một người lớn giúp đặt đèn",
          ],
          steps: [
            "Trong phòng hơi tối, nhờ người lớn đặt đèn cách bức tường sáng màu chừng hai mét. Đèn có thể nóng, nên con đừng chạm vào bóng đèn.",
            "Cầm quả bóng sát tường, ở giữa đèn và tường. Nhìn bóng của nó: phần giữa đậm là vùng bóng tối, phần viền xám mờ là vùng bóng nửa tối.",
            "Từ từ đưa quả bóng lại gần đèn. Lõi đen co nhỏ dần rồi biến mất, chỉ còn một cái bóng mờ. Giống hệt nhật thực hình khuyên, khi vùng bóng tối của Mặt Trăng không chạm tới Trái Đất.",
            "Thử lại với đèn điện thoại, một nguồn sáng nhỏ hơn nhiều. Theo con, vì sao mép bóng giờ sắc nét hơn?",
          ],
        },
      },
      adult: {
        title: "Nhật thực, nguyệt thực: bóng tối, mùa thực và cách ngắm an toàn",
        dek: "Thực tuân theo hình học đơn giản, nhưng quỹ đạo nghiêng, quỹ đạo bầu dục và chính bầu khí quyển Trái Đất khiến mỗi lần thực một khác.",
        body: "Thực, suy cho cùng, là chuyện của những cái bóng. Mặt Trời có đường kính khoảng 1,4 triệu kilômét, gấp chừng 400 lần Mặt Trăng, và cũng ở xa chúng ta gấp chừng 400 lần. Hai tỉ lệ gần như bằng nhau, nên trên bầu trời Mặt Trăng và Mặt Trời chiếm một góc nhìn xấp xỉ như nhau, khoảng nửa độ. Khi trăng non đi qua đúng giữa Trái Đất và Mặt Trời, bóng của nó quét qua bề mặt Trái Đất và ta có nhật thực. Khi trăng tròn đi vào bóng Trái Đất, ta có nguyệt thực.\n\nBóng của một nguồn sáng rộng có hai vùng. Trong vùng bóng tối, Mặt Trời bị che hoàn toàn. Ở vùng bóng nửa tối bao quanh, chỉ một phần Mặt Trời bị khuất. Người đứng trong vùng bóng tối của Mặt Trăng sẽ thấy nhật thực toàn phần. Vùng này chỉ vạch một dải hẹp trên mặt đất, thường không rộng quá vài trăm kilômét, và pha toàn phần ở một nơi kéo dài nhiều nhất chừng bảy phút rưỡi. Bên ngoài dải ấy, nhiều người hơn hẳn chỉ thấy nhật thực một phần. Quỹ đạo Mặt Trăng là một hình elip, nên khi thực xảy ra lúc Mặt Trăng ở gần điểm xa nhất, nó trông hơi nhỏ, để lộ một vòng lửa chói lòa quanh mép: đó là nhật thực hình khuyên. Trên toàn Trái Đất, cứ khoảng 18 tháng lại có một lần nhật thực toàn phần ở đâu đó, nhưng một địa điểm cụ thể trung bình phải chờ vài trăm năm mới được thấy lại.\n\nQuỹ đạo Mặt Trăng nghiêng khoảng 5 độ so với mặt phẳng quỹ đạo Trái Đất, nên phần lớn các lần trăng non và trăng tròn đều trượt qua phía trên hoặc phía dưới đường thẳng hàng. Thực chỉ xảy ra khi trăng non hay trăng tròn rơi vào gần một trong hai điểm nút, nơi đường đi của Mặt Trăng cắt mặt phẳng ấy. Mặt Trời đi qua mỗi điểm nút một lần trong năm, mở ra một mùa nhật nguyệt thực dài khoảng năm tuần, cứ chừng sáu tháng một lần. Mùa nào cũng có ít nhất một lần nhật thực, thường kèm một lần nguyệt thực cách đó hai tuần, và mỗi năm có từ bốn đến bảy lần thực tất cả.\n\nMặt Trăng bị nguyệt thực toàn phần hiếm khi biến mất hẳn. Khí quyển Trái Đất như một thấu kính bao quanh mép hành tinh, bẻ cong ánh nắng vào trong vùng bóng. Trên quãng đường dài xuyên qua không khí, ánh sáng xanh bị tán xạ đi mất, cũng là quá trình nhuộm đỏ hoàng hôn, nên ánh sáng tới được Mặt Trăng ngả cam và đỏ. Có thể nói lúc ấy Mặt Trăng được rọi sáng bởi mọi bình minh và hoàng hôn trên Trái Đất cùng một lúc. Sau những đợt núi lửa phun mạnh đưa nhiều hạt bụi mịn lên tầng cao khí quyển, trăng nguyệt thực có thể tối sẫm hơn hẳn. Pha toàn phần của nguyệt thực có thể kéo dài hơn một giờ, và cả nửa Trái Đất đang là ban đêm đều ngắm được.\n\nTừ lâu trước khi hiểu được hình học ấy, con người đã tự tìm cách giải thích. Dân gian Việt Nam gọi nguyệt thực là \"gấu ăn trăng\", và ở nhiều làng quê xưa, người ta đánh trống, gõ nồi, khua mâm cho gấu sợ mà nhả trăng ra. Trong khi đó, các nhà thiên văn Babylon đã tìm ra quy luật trong những ghi chép về thực, đủ để dự đoán chúng. Ngày nay quy tắc đơn giản hơn nhiều. Đừng bao giờ nhìn nhật thực một phần hay nhật thực hình khuyên nếu không có kính xem nhật thực đạt chuẩn ISO 12312-2. Kính râm thông thường không đủ, còn ống nhòm, kính thiên văn hay máy ảnh cần tấm lọc Mặt Trời riêng. Chỉ một mảnh lưỡi liềm Mặt Trời mỏng cũng đủ làm bỏng võng mạc mà không gây đau. Chỉ trong pha toàn phần, khi đứng trong dải toàn phần, mới được bỏ kính ra, và phải đeo lại ngay khi Mặt Trời ló ra. Hộp chiếu lỗ kim là cách ngắm vừa an toàn vừa chẳng tốn đồng nào. Còn nguyệt thực thì không cần bảo vệ gì cả.",
        keyTakeaways: [
          "Mặt Trời rộng gấp khoảng 400 lần và xa gấp khoảng 400 lần so với Mặt Trăng, nên Mặt Trăng vừa đủ che nó.",
          "Độ nghiêng 5 độ của quỹ đạo Mặt Trăng dồn các lần thực vào hai mùa nhật nguyệt thực mỗi năm, tổng cộng từ bốn đến bảy lần.",
          "Chỉ ngắm nhật thực qua kính đạt chuẩn ISO 12312-2 hoặc hộp chiếu lỗ kim, còn nguyệt thực thì ngắm bằng mắt thường được.",
        ],
        didYouKnow:
          "Ngày 24 tháng 10 năm 1995, một lần nhật thực toàn phần đi qua một số vùng ở miền Nam Việt Nam, và rất đông người đã đổ ra xem ban ngày tối sầm như chạng vạng.",
        quiz: {
          question: "Vì sao Mặt Trăng lúc nguyệt thực toàn phần lại có màu đỏ?",
          choices: [
            "Đất đá trên Mặt Trăng nóng lên trong bóng Trái Đất và phát sáng",
            "Khí quyển Trái Đất bẻ cong ánh nắng vào vùng bóng và tán xạ đi phần lớn ánh sáng xanh",
            "Bụi trên bề mặt Mặt Trăng bay lên trong lúc nguyệt thực",
          ],
          correctIndex: 1,
          explanation:
            "Ánh nắng đi xuyên qua khí quyển Trái Đất bị bẻ cong vào vùng bóng và mất đi phần lớn màu xanh, giống hệt hiện tượng làm hoàng hôn đỏ rực.",
        },
        previewQuestion: "Vì sao mỗi nơi phải chờ hàng trăm năm mới thấy một lần nhật thực toàn phần?",
      },
      deep_dive: {
        title: "Chu kỳ Saros, ánh sao bị bẻ cong và lần nhật thực toàn phần cuối cùng",
        dek: "Dự đoán thực dựa vào những nhịp điệu gần trùng nhau của Mặt Trăng. Thực từng giúp tìm ra heli, kiểm chứng Einstein, và sẽ không tồn tại mãi.",
        body: "Thực lặp lại vì ba nhịp điệu của Mặt Trăng gần như khớp nhau. Tháng giao hội, khoảng 29,53 ngày từ trăng non này đến trăng non sau, quyết định khi nào có trăng non hay trăng tròn. Tháng giao điểm, khoảng 27,21 ngày, là thời gian Mặt Trăng trở lại cùng một điểm nút. Tháng cận điểm, khoảng 27,55 ngày, là thời gian nó quay về điểm gần Trái Đất nhất trên quỹ đạo elip, điều quyết định nó trông to hay nhỏ. Điều đáng kinh ngạc là 223 tháng giao hội, 242 tháng giao điểm và 239 tháng cận điểm đều xấp xỉ 6.585,3 ngày, chỉ lệch nhau vài giờ. Đó là khoảng 18 năm 11 ngày, gọi là chu kỳ Saros. Sau một chu kỳ Saros, Mặt Trời, Mặt Trăng và điểm nút trở lại gần đúng vị trí cũ, và một bản sao gần giống của lần thực trước lại xuất hiện. Phần lẻ khoảng một phần ba ngày khiến Trái Đất quay thêm chừng 120 độ, nên lần lặp lại rơi lệch về phía tây khoảng một phần ba vòng Trái Đất. Các nhà thiên văn Babylon đã dùng những chu kỳ như thế để dự đoán thực từ thiên niên kỷ thứ nhất trước Công nguyên, còn cỗ máy Antikythera, một thiết bị tính toán bằng bánh răng của người Hy Lạp hơn 2.000 năm tuổi, có hẳn một mặt số Saros. Không chuỗi Saros nào kéo dài mãi. Vì sự trùng khớp không hoàn hảo, mỗi chuỗi bắt đầu bằng vài lần thực một phần nhỏ gần một cực, cho ra những lần thực trung tâm trong nhiều thế kỷ, rồi tắt dần ở gần cực bên kia sau chừng 1.200 đến 1.500 năm.\n\nThực còn là một phòng thí nghiệm. Thuyết tương đối rộng của Einstein dự đoán ánh sao đi sát Mặt Trời sẽ bị bẻ lệch khoảng 1,75 giây cung, gấp đôi con số tính theo cơ học Newton. Chỉ khi Mặt Trăng che đi ánh chói của Mặt Trời mới chụp được những ngôi sao nằm sát nó đến thế. Với lần nhật thực ngày 29 tháng 5 năm 1919, hai nhà thiên văn người Anh Frank Dyson và Arthur Eddington lên kế hoạch cho hai đoàn quan sát, một tới đảo Príncipe ngoài khơi Tây Phi, một tới Sobral ở Brazil. So sánh các tấm kính ảnh chụp lúc nhật thực với ảnh chụp cùng những ngôi sao ấy vào ban đêm ở thời điểm khác trong năm, họ công bố độ dịch chuyển phù hợp với giá trị của Einstein. Thông báo hồi tháng 11 năm 1919 đưa Einstein thành người nổi tiếng khắp thế giới. Giới sử học đến nay vẫn tranh luận bằng chứng ấy mạnh đến đâu. Mây gây khó cho đoàn ở Príncipe, một bộ kính ảnh ở Sobral bị gạt ra vì lỗi lấy nét, và sai số khá lớn. Năm 1979, các tấm kính ảnh Sobral được đo lại và vẫn ủng hộ kết luận ban đầu, còn các phép đo bằng sóng vô tuyến và tàu vũ trụ về sau đã xác nhận dự đoán của Einstein với độ chính xác cao hơn rất nhiều.\n\nMột lần nhật thực còn mang về cả một nguyên tố mới. Ngày 18 tháng 8 năm 1868, nhật thực toàn phần đi qua Ấn Độ và Đông Nam Á, và các nhà thiên văn hướng kính quang phổ vào những tai lửa, các vòng khí phát sáng màu hồng hiện ra quanh mép Mặt Trăng trong pha toàn phần. Họ thấy những vạch phát xạ sáng, trong đó có một vạch vàng nằm sát nhưng không trùng với các vạch vàng quen thuộc của natri. Pierre Janssen, người quan sát ở Ấn Độ, sau đó tìm ra cách nghiên cứu tai lửa mà không cần chờ nhật thực, và Norman Lockyer ở Anh cũng độc lập làm được điều ấy vào mùa thu năm đó. Lockyer kết luận vạch vàng đến từ một nguyên tố chưa từng biết trên Trái Đất và đặt tên nó là helium, theo chữ Hy Lạp chỉ Mặt Trời, mà tiếng Việt gọi là heli. Không ít nhà khoa học vẫn hoài nghi, cho đến năm 1895 William Ramsay tìm thấy heli trong một khoáng vật chứa urani.\n\nNhững ghi chép cổ về thực nay còn có ích theo một cách khác. Vòng quay của Trái Đất đang chậm dần, nên nếu tính một lần thực cổ xưa bằng độ dài ngày hiện nay, vệt bóng sẽ rơi sai chỗ trên bản đồ. Bằng cách đối chiếu ghi chép của người Babylon, Trung Hoa, Ả Rập và châu Âu với tính toán, F. Richard Stephenson và cộng sự đã lần ra độ dài ngày thay đổi ra sao trong khoảng 2.700 năm qua, trung bình dài thêm chừng 1,8 mili giây mỗi thế kỷ.\n\nNhật thực toàn phần cũng chỉ là một giai đoạn. Phép đo khoảng cách bằng laser, nhờ các gương phản xạ do phi hành gia Apollo và xe tự hành Lunokhod của Liên Xô để lại, cho thấy Mặt Trăng đang lùi xa khoảng 3,8 cm mỗi năm, hệ quả của tương tác thủy triều mà bài vì sao Mặt Trăng chỉ khoe một mặt đã kể. Càng lùi xa, Mặt Trăng càng trông nhỏ đi trên bầu trời, và ngay bây giờ nhật thực hình khuyên đã nhỉnh hơn nhật thực toàn phần về số lần. Rồi sẽ đến lúc Mặt Trăng trông quá nhỏ để che kín Mặt Trời ngay cả khi ở gần nhất, và nhật thực toàn phần sẽ chấm dứt. Các ước tính chưa thống nhất, nhưng con số hay được nhắc là khoảng 600 triệu năm nữa. Thời điểm ấy tùy vào việc tốc độ lùi xa thay đổi ra sao, mà điều đó lại phụ thuộc hình dạng các lòng đại dương trên Trái Đất. Mặt Trời cũng đang phình ra chầm chậm theo tuổi tác, càng đẩy thời điểm ấy đến gần hơn.",
        keyTakeaways: [
          "Chu kỳ Saros khoảng 18 năm 11 ngày tồn tại vì 223 tháng giao hội, 242 tháng giao điểm và 239 tháng cận điểm gần như bằng nhau.",
          "Thực đã giúp phát hiện heli năm 1868 và kiểm chứng việc ánh sao bị bẻ cong theo thuyết tương đối rộng năm 1919.",
          "Mặt Trăng đang lùi xa khoảng 3,8 cm mỗi năm, nên một ngày nào đó nhật thực toàn phần sẽ không còn nữa.",
        ],
        didYouKnow:
          "Mỗi lần thực trong cùng một chuỗi Saros rơi lệch khoảng 120 độ kinh tuyến về phía tây so với lần trước, nên phải qua ba chu kỳ Saros, tức khoảng 54 năm và một tháng, lần thực mới quay về gần đúng vùng cũ.",
        quiz: {
          question: "Vì sao sau một chu kỳ Saros khoảng 18 năm 11 ngày lại có một lần thực tương tự?",
          choices: [
            "Chu kỳ hoạt động của Mặt Trời kéo dài đúng chừng ấy",
            "Trục Trái Đất lắc về đúng độ nghiêng cũ",
            "Số tròn tháng giao hội, tháng giao điểm và tháng cận điểm gần như khớp nhau trong khoảng thời gian đó",
          ],
          correctIndex: 2,
          explanation:
            "Sau 223 tháng giao hội, Mặt Trăng lại ở pha non hoặc tròn, gần cùng điểm nút và ở gần cùng khoảng cách, nên hình học của lần thực được lặp lại.",
        },
        previewQuestion: "Làm sao một lần nhật thực năm 1919 lại khiến Einstein nổi tiếng gần như chỉ sau một đêm?",
        openQuestions: [
          "Điều gì nung nóng vành nhật hoa, thứ thấy rõ nhất trong pha toàn phần, lên hơn một triệu độ, nóng hơn hẳn bề mặt Mặt Trời bên dưới?",
          "Tốc độ lùi xa của Mặt Trăng sẽ thay đổi ra sao khi các lòng đại dương và thủy triều trên Trái Đất biến đổi, và vì thế lần nhật thực toàn phần cuối cùng sẽ xảy ra khi nào?",
          "Bóng tối và cái lạnh đột ngột của pha toàn phần ảnh hưởng thế nào đến tầng cao khí quyển Trái Đất và hành vi của động vật?",
        ],
      },
    },
  },
});
