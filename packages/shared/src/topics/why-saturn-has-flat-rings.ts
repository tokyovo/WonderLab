import { defineTopic, svg } from "../define.ts";

export const whySaturnHasFlatRings = defineTopic({
  slug: "why-saturn-has-flat-rings",
  category: "space",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="28" cy="26" r="1.6" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="86" cy="54" r="1.2" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="128" cy="18" r="1.5" fill="#F6C453"/>
     <circle cx="244" cy="24" r="1.8" fill="#F4E1C1" opacity="0.8"/>
     <circle cx="304" cy="128" r="1.4" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="226" cy="176" r="1.3" fill="#F4E1C1" opacity="0.7"/>
     <circle cx="44" cy="36" r="7" fill="#E9C46A"/>
     <circle cx="296" cy="44" r="4" fill="#F4F1EA"/>
     <path d="M106.1 109.4 A72 17.3 -14 0 1 245.9 74.6 A72 17.3 -14 0 1 106.1 109.4 Z M115.8 107 A62 14.9 -14 0 1 236.2 77 A62 14.9 -14 0 1 115.8 107 Z" fill="#8C7A66" fill-rule="evenodd" opacity="0.75"/>
     <path d="M86.7 114.3 A92 22.1 -14 0 1 265.3 69.7 A92 22.1 -14 0 1 86.7 114.3 Z M105.2 109.7 A73 17.5 -14 0 1 246.8 74.3 A73 17.5 -14 0 1 105.2 109.7 Z" fill="#F4E1C1" fill-rule="evenodd"/>
     <path d="M67.3 119.1 A112 26.9 -14 0 1 284.7 64.9 A112 26.9 -14 0 1 67.3 119.1 Z M81.9 115.5 A97 23.3 -14 0 1 270.1 68.5 A97 23.3 -14 0 1 81.9 115.5 Z" fill="#E9C46A" fill-rule="evenodd"/>
     <path d="M61.5 120.5 A118 28.3 -14 0 1 290.5 63.5 A118 28.3 -14 0 1 61.5 120.5" stroke="#F4F1EA" stroke-width="1.2" fill="none" opacity="0.6"/>
     <circle cx="176" cy="92" r="40" fill="#F4A261"/>
     <path d="M144 68 L193 55.8 A40 40 0 0 1 203.1 62.6 L138.3 78.7 A40 40 0 0 1 144 68 Z" fill="#F6C453"/>
     <path d="M136.1 89.6 L210.1 71.1 A40 40 0 0 1 213.6 78.5 L136.4 97.7 A40 40 0 0 1 136.1 89.6 Z" fill="#E07A5F"/>
     <path d="M138.4 105.5 L215.6 86.3 A40 40 0 0 1 215.9 94.4 L141.9 112.9 A40 40 0 0 1 138.4 105.5 Z" fill="#F6C453"/>
     <path d="M176 52 A40 40 0 0 1 176 132 A24.8 40 0 0 0 176 52 Z" fill="#C45C4A" opacity="0.35"/>
     <path d="M106.1 109.4 A72 17.3 -14 0 0 245.9 74.6 L236.2 77 A62 14.9 -14 0 1 115.8 107 Z" fill="#8C7A66" opacity="0.75"/>
     <path d="M86.7 114.3 A92 22.1 -14 0 0 265.3 69.7 L246.8 74.3 A73 17.5 -14 0 1 105.2 109.7 Z" fill="#F4E1C1"/>
     <path d="M67.3 119.1 A112 26.9 -14 0 0 284.7 64.9 L270.1 68.5 A97 23.3 -14 0 1 81.9 115.5 Z" fill="#E9C46A"/>
     <path d="M61.5 120.5 A118 28.3 -14 0 0 290.5 63.5" stroke="#F4F1EA" stroke-width="1.2" fill="none" opacity="0.6"/>
     <circle cx="103" cy="132" r="6" fill="none" stroke="#F4F1EA" stroke-width="1.5"/>
     <line x1="98" y1="137" x2="72" y2="150" stroke="#F4F1EA" stroke-width="1.5" stroke-dasharray="3 3"/>
     <circle cx="50" cy="166" r="27" fill="#355070" stroke="#F4F1EA" stroke-width="2"/>
     <polygon points="32,153 44,146 53,154 48,166 36,166" fill="#F4F1EA"/>
     <polygon points="57,148 67,151 65,160 56,158" fill="#8FCBEF"/>
     <polygon points="55,171 65,165 72,173 65,182 56,179" fill="#F4E1C1"/>
     <polygon points="37,174 45,171 47,179 40,182" fill="#8FCBEF"/>
     <circle cx="30" cy="171" r="1.8" fill="#F4E1C1"/>
     <circle cx="70" cy="160" r="1.6" fill="#F4F1EA"/>
     <circle cx="49" cy="187" r="1.5" fill="#F4F1EA"/>`,
    "#1D3557",
  ),
  relatedSlugs: ["the-moon-keeps-one-face", "why-mars-is-red", "why-ice-floats"],
  vocabulary: [
    {
      id: "angular-momentum",
      term: { en: "angular momentum", vi: "mô men động lượng" },
      explanation: {
        en: "A measure of how much something is spinning or circling around a center. Collisions inside a group cannot destroy the group's total.",
        vi: "Đại lượng cho biết một vật quay hay bay vòng quanh một tâm mạnh đến đâu. Va chạm bên trong một nhóm không thể làm mất tổng mô men động lượng của cả nhóm.",
      },
    },
    {
      id: "equatorial-bulge",
      term: { en: "equatorial bulge", vi: "phần phình xích đạo" },
      explanation: {
        en: "The extra width around a spinning planet's middle. Saturn is about 10 percent wider at its equator than from pole to pole.",
        vi: "Phần phình ra quanh vùng giữa của một hành tinh đang tự quay. Bề ngang Sao Thổ ở xích đạo lớn hơn khoảng 10% so với chiều từ cực này sang cực kia.",
      },
    },
    {
      id: "roche-limit",
      term: { en: "Roche limit", vi: "giới hạn Roche" },
      explanation: {
        en: "The distance from a planet inside which its tides pull loose clumps apart before they can gather into a moon.",
        vi: "Khoảng cách tới hành tinh mà ở phía trong, lực thủy triều của hành tinh xé rời các khối vật chất lỏng lẻo trước khi chúng kịp kết lại thành vệ tinh.",
      },
    },
    {
      id: "shepherd-moon",
      term: { en: "shepherd moon", vi: "vệ tinh chăn dắt" },
      explanation: {
        en: "A small moon whose gravity helps keep a narrow ring's edges sharp, such as Prometheus beside Saturn's F ring.",
        vi: "Một vệ tinh nhỏ có lực hấp dẫn giúp giữ cho mép của một vành hẹp gọn gàng, như Prometheus bay cạnh vành F của Sao Thổ.",
      },
    },
    {
      id: "orbital-resonance",
      term: { en: "orbital resonance", vi: "cộng hưởng quỹ đạo" },
      explanation: {
        en: "When two orbiting bodies line up again and again at the same points, so their small gravity tugs add up. A 2:1 resonance with the moon Mimas shapes the Cassini Division.",
        vi: "Khi hai vật thể bay quanh cùng một hành tinh cứ thẳng hàng lặp đi lặp lại ở cùng những vị trí, khiến các cú kéo hấp dẫn nhỏ cộng dồn lại. Cộng hưởng 2:1 với vệ tinh Mimas tạo nên khe Cassini.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Saturn's rings are solid hoops, like giant plates around the planet.",
      reality:
        "The rings are countless separate pieces of mostly water ice, from dust grains to house-sized chunks, each on its own orbit. Starlight shines through gaps between them, and in the 1850s James Clerk Maxwell showed that a solid ring that size could not stay stable.",
    },
    vi: {
      myth: "Vành đai Sao Thổ là những chiếc vòng liền khối, như những chiếc đĩa khổng lồ bao quanh hành tinh.",
      reality:
        "Vành đai gồm vô số mẩu riêng lẻ, chủ yếu là băng nước, từ hạt bụi đến những tảng to bằng ngôi nhà, mỗi mẩu bay trên quỹ đạo của riêng nó. Ánh sao vẫn lọt qua được kẽ hở giữa chúng, và từ những năm 1850, James Clerk Maxwell đã chứng minh một chiếc vòng liền khối rộng như thế không thể giữ ổn định.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: how thick are Saturn's main rings in many places?",
      choices: [
        "About as thick as Earth is wide",
        "Roughly 10 meters, about as tall as a three-storey house",
        "About 1,000 kilometers",
      ],
      correctIndex: 1,
      explanation:
        "Estimates for much of the main rings are around 10 meters, perhaps up to about a kilometer in places, even though the rings stretch some 270,000 kilometers across.",
    },
    vi: {
      question: "Đoán trước: ở nhiều chỗ, vành đai chính của Sao Thổ dày chừng bao nhiêu?",
      choices: [
        "Dày ngang bề rộng Trái Đất",
        "Khoảng 10 mét, cao cỡ một ngôi nhà ba tầng",
        "Khoảng 1.000 kilômét",
      ],
      correctIndex: 1,
      explanation:
        "Ở phần lớn vành đai chính, độ dày ước tính chỉ khoảng 10 mét, có chỗ có thể tới chừng một kilômét, dù vành đai trải rộng khoảng 270.000 kilômét.",
    },
  },
  coReadPrompts: {
    en: [
      "If you could hold a piece of Saturn's rings, what do you think it would look and feel like?",
      "Why might bumping into neighbors make the rings flatter instead of messier?",
      "If the rings slowly rain down into Saturn, what might Saturn look like far in the future?",
    ],
    vi: [
      "Nếu được cầm một mẩu vành đai Sao Thổ trên tay, con nghĩ nó sẽ trông thế nào và sờ vào ra sao?",
      "Vì sao va vào các mẩu bên cạnh lại làm vành đai phẳng hơn chứ không rối tung lên?",
      "Nếu vành đai cứ rơi dần xuống Sao Thổ như mưa, rất lâu nữa Sao Thổ sẽ trông ra sao?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "Why does Saturn have flat rings?",
        dek: "Saturn's rings are made of countless icy pieces, all circling the planet in one thin, flat sheet.",
        body: "Through a telescope, Saturn's rings look like one solid hoop. But they are really made of countless pieces of ice, some as tiny as dust and some as big as a house. Each piece circles Saturn on its own, like a tiny moon.\n\nSo why are the rings so flat? Long ago, the icy pieces probably zoomed around in all directions, up, down, and sideways. Pieces that bobbed up and down kept bumping into others. Each gentle bump took away a little of the bobbing. Circling around Saturn is much harder to stop, so the pieces kept going around. After a very, very long time, only the circling was left, and the ice settled into one thin, flat sheet.\n\nThe rings are so wide that more than 20 Earths could line up across them. Yet in many places, scientists think they are only about as thick as a three-storey house is tall. If you shrank the rings down to the size of a pizza, they would be thousands of times thinner than a sheet of paper!",
        keyTakeaways: [
          "Saturn's rings are made of countless icy pieces, from dust to house-sized chunks.",
          "Gentle bumps stopped the pieces bobbing up and down, so the rings became flat.",
          "The rings are super wide but very, very thin.",
        ],
        didYouKnow:
          "More than 400 years ago, the astronomer Galileo was puzzled when Saturn's \"ears\" disappeared. The rings had turned edge-on to Earth, and they are so thin that they almost vanished.",
        quiz: {
          question: "What are Saturn's rings made of?",
          choices: [
            "One giant solid hoop of metal",
            "Gas, like clouds",
            "Countless pieces of ice, from dust to house-sized chunks",
          ],
          correctIndex: 2,
          explanation:
            "The rings are made of many separate pieces of ice, and each one circles Saturn on its own.",
        },
        previewQuestion: "Guess: are Saturn's rings one solid hoop or lots of little pieces?",
        tryAtHome: {
          title: "Make the rings disappear",
          materials: ["A paper plate", "An orange or a small ball", "A small lump of play dough"],
          steps: [
            "Press the orange gently onto the play dough in the middle of the plate so it does not roll. The orange is Saturn and the plate is its rings.",
            "Hold the plate flat at tummy height and look down at it. You can see the whole ring around Saturn.",
            "Slowly raise the plate up to your eyes, keeping it flat. Watch the ring get thinner and thinner.",
            "When the plate is level with your eyes, the ring is just a thin line. Saturn's real rings are so thin that they almost vanish when Earth sees them edge-on.",
          ],
        },
      },
      explorer: {
        title: "How a cloud of ice became a thin, flat disk",
        dek: "Collisions calm the up-and-down bobbing of ring pieces, while their orbits keep them spread wide around Saturn's equator.",
        body: "Saturn's main rings stretch about 270,000 kilometers from edge to edge, wider than 20 Earths in a row. Yet in many places they are thought to be only about 10 meters thick, and even the highest estimates are only around a kilometer. They are made of countless pieces of nearly pure water ice, from tiny grains to chunks as big as a house. Each one orbits Saturn like a small moon.\n\nA chunk on a tilted orbit pops above the ring and dips below it on every lap, crashing through its neighbors as it goes. The crashes are gentle, but each one turns a little of that bobbing energy into heat and broken ice. Circling Saturn is different. The total amount of circling motion, called angular momentum, cannot be lost in crashes. So over time the bobbing dies away while the circling stays, and the cloud of ice flattens into a thin disk.\n\nWhy does the disk sit right around Saturn's equator? Saturn spins once in about 10 and a half hours, so fast that its middle bulges out. The bulge makes tilted orbits wobble slowly, and chunks at different distances wobble at different speeds. They keep colliding until they all line up with the bulge, right above the equator.\n\nThe rings also have gaps. The biggest, the Cassini Division, sits where ring chunks would orbit exactly twice for every orbit of the moon Mimas. Those regular tugs, always at the same spots, have cleared out much of the material there.",
        keyTakeaways: [
          "Saturn's rings are countless icy pieces, spread very wide but packed into a very thin layer.",
          "Collisions damp out up-and-down motion, but the circling motion survives, so the rings flatten.",
          "Saturn's bulging equator lines the rings up, and moons like Mimas carve gaps such as the Cassini Division.",
        ],
        didYouKnow:
          "The F ring, a narrow outer ring, has two small moons on either side, Prometheus and Pandora. Each time Prometheus swings close, it pulls thin streamers of ice out of the ring.",
        quiz: {
          question: "What makes ring pieces stop bobbing up and down?",
          choices: [
            "Gentle collisions with other pieces",
            "Saturn's winds blowing them flat",
            "Sunlight pushing them down",
          ],
          correctIndex: 0,
          explanation:
            "Each collision wastes a little of the bobbing energy, while the circling motion around Saturn is kept.",
        },
        previewQuestion:
          "If ring pieces once moved every which way, what squeezed them into a flat disk?",
        tryAtHome: {
          title: "The 2:1 rhythm walk",
          materials: ["Chalk", "A friend", "A flat, safe open space, like a playground"],
          steps: [
            "Draw a big chalk circle, then a smaller circle inside it.",
            "Your friend plays the moon Mimas and walks slowly around the big circle. You are a ring chunk on the small circle. Walk so that you finish exactly two laps while your friend finishes one.",
            "Watch where you pass each other. It happens at the same spot every time.",
            "In space, Mimas gives ring chunks a small gravity tug at those same spots again and again. Like pushes on a swing at just the right moment, the tugs add up and help clear a gap.",
          ],
        },
      },
      adult: {
        title: "What holds Saturn's rings in a thin sheet?",
        dek: "Collisions, Saturn's bulging equator, and tidal forces explain the shape. The rings' age is still argued.",
        body: "Saturn's main rings span roughly 270,000 kilometers, about two-thirds of the distance from Earth to the Moon, yet in many places their thickness is estimated at only about 10 meters, with some estimates reaching about a kilometer. They are not solid. They are made of countless particles of mostly water ice, from dust grains to boulders as big as a house, each on its own orbit. The particles race around Saturn at roughly 17 to 23 kilometers per second, but neighbors drift past one another at only millimeters to centimeters per second.\n\nThe flatness comes from collisions. A particle on a tilted or stretched orbit cuts through the crowd and sooner or later hits something. Collisions between icy particles are inelastic: each one turns some energy into heat and fragments. What collisions cannot remove is the swarm's total angular momentum, its overall circling around Saturn. Up-and-down and in-and-out motions are damped, the orderly circling survives, and a cloud of debris settles into a thin disk of nearly circular orbits. Saturn's equatorial bulge chooses the plane. The planet is about 10 percent wider at the equator than from pole to pole, and that extra mass makes tilted orbits precess at rates that depend on distance. Collisions between the misaligned orbits drive the particles into the equatorial plane.\n\nThe main rings lie largely within Saturn's Roche limit, where the planet's tidal pull on the near side of a clump beats the clump's own gravity. Particles still gather into temporary clumps, but tides tear them apart before they can become a moon. Moons inside and outside the rings sculpt them. The Cassini Division, a gap about 4,800 kilometers wide, has its inner edge at the 2:1 resonance with Mimas, and the small moons Prometheus and Pandora flank the narrow F ring.\n\nNASA's Cassini spacecraft orbited Saturn from 2004 to 2017 and ended with a Grand Finale of 22 dives through the gap between the planet and its rings. It found the rings surprisingly clean and lighter than expected, about 40 percent of the mass of Mimas. Because dust from space should slowly darken ice, many researchers concluded the rings are young, perhaps a few hundred million years old. Others argue that most incoming dust vaporises and fails to stick, so the rings could be about 4.5 billion years old, as old as Saturn. Cassini also measured ice falling from the rings into Saturn, called ring rain, so the rings may slowly drain away. Every 13 to 16 years Earth passes through the ring plane and the rings almost vanish from view, as they last did in March 2025.",
        keyTakeaways: [
          "The rings are countless icy particles spread over about 270,000 kilometers but often only about 10 meters thick.",
          "Collisions damp random motion while angular momentum keeps the swarm circling, and Saturn's bulge sets the plane.",
          "Whether the rings are young or as old as Saturn is still debated, and ring rain is slowly draining them.",
        ],
        didYouKnow:
          "In 2009, NASA's Spitzer Space Telescope found an enormous, faint ring far beyond the main rings. It is linked to the moon Phoebe and tilted about 27 degrees to the main rings.",
        quiz: {
          question: "Why don't the particles in Saturn's main rings gather into a moon?",
          choices: [
            "They are too cold to stick together",
            "Saturn's tides pull clumps apart inside the Roche limit",
            "Sunlight pushes them apart",
          ],
          correctIndex: 1,
          explanation:
            "Inside the Roche limit, Saturn's tidal pull on a clump beats the clump's own gravity, so clumps form and break apart again.",
        },
        previewQuestion: "Are Saturn's rings as old as the planet, or a recent addition?",
      },
      deep_dive: {
        title: "Dissipation, resonance, and the age of Saturn's rings",
        dek: "Collisions flatten the disk, Saturn's oblateness aligns it, moons carve it, and its age remains one of planetary science's liveliest arguments.",
        body: "A swarm of particles orbiting a planet conserves its total angular momentum but not its energy. Inelastic collisions turn the energy of random motions, the eccentricities and inclinations of individual orbits, into heat and fragments. For a fixed angular momentum, the lowest-energy arrangement is a thin disk of nearly circular orbits, so a colliding swarm flattens quickly by astronomical standards. In Saturn's main rings the leftover random speeds are only millimeters per second. Together with particle sizes of centimeters to meters, that gives a typical thickness often estimated at around 10 meters, though estimates differ by region and method. Near Saturn's 2009 equinox, when sunlight skimmed the ring plane, Cassini saw long shadows showing that some structures at ring edges rise a few kilometers.\n\nThe plane is chosen by Saturn's oblateness. The planet's flattened shape, described by its J2 gravity term, makes inclined orbits precess around the spin axis at rates that depend on distance. A ring tilted out of the equator would be twisted into a warped, self-intersecting sheet, and collisions would settle it into the local Laplace plane, which near Saturn is the equator. Far from the planet the Sun's pull dominates and the Laplace plane tips toward Saturn's orbit. That is why the faint, enormous Phoebe ring, found in 2009, is tilted about 27 degrees from the main rings.\n\nInside the Roche limit, tidal stretching beats the self-gravity of loose aggregates. The limit is a zone rather than a line, since it depends on particle density and strength, and for icy material the main rings lie largely within it. Particles still clump. In the A ring, self-gravity draws them into elongated, transient wakes tens of meters across, which shear and tides keep tearing apart. Resonances do much of the sculpting. The outer edge of the B ring sits at Mimas's 2:1 resonance, forming the inner boundary of the Cassini Division, and the outer edge of the A ring is held by a 7:6 resonance with the co-orbital moons Janus and Epimetheus. Small moons such as Pan and Daphnis open gaps in the A ring, while Prometheus and Pandora flank the F ring, though how strongly they confine it is still argued.\n\nThe rings' age is the sharpest open question. During the 2017 Grand Finale, tracking Cassini as it flew between planet and rings let scientists weigh the rings at about 1.5 × 10¹⁹ kilograms, roughly 40 percent of the mass of Mimas. In 2023, an analysis of data from Cassini's Cosmic Dust Analyzer measured how fast interplanetary dust strikes the rings. Combined with the rings' low mass and their purity of more than 95 percent water ice, it pointed to an exposure age of no more than a few hundred million years. Young-ring scenarios include a moon or large comet torn apart by tides, and one 2022 proposal links a lost moon, nicknamed Chrysalis, to both the rings and Saturn's tilt. Advocates of ancient rings reply that the darkening clock rests on assumptions. Simulations published in late 2024 suggested that fast impactors largely vaporise when they hit ring particles and are not retained, so rings formed about 4.5 billion years ago could still look clean. Others argue that a much more massive early ring could have evolved down to today's mass. Neither side has decisive evidence.\n\nWhatever their age, the rings are losing material. Observations of Saturn's upper atmosphere from Earth, and Cassini's measurements during the Grand Finale, show charged ice grains and molecules falling into Saturn along magnetic field lines and near the equator. Published loss rates differ by more than a factor of ten, and it is unclear how much of the infalling material comes from the main rings, so estimates of their remaining lifetime run from under a hundred million to several hundred million years.",
        keyTakeaways: [
          "Inelastic collisions remove random motion but conserve angular momentum, so a ring swarm settles into a thin disk.",
          "Saturn's oblateness places the disk in the equatorial Laplace plane, and resonances with moons carve its edges and gaps.",
          "Cassini's mass and purity measurements favor young rings, but whether impact pollution really dates them is disputed.",
        ],
        didYouKnow:
          "Waves in Saturn's C ring are driven by vibrations inside the planet itself. Using them, a technique called kronoseismology, scientists have probed Saturn's interior and pinned its day at about 10 hours and 33 minutes.",
        quiz: {
          question: "Why can collisions flatten a ring without making it fall into Saturn?",
          choices: [
            "Collisions give the particles extra energy",
            "Saturn's magnetic field holds the particles up",
            "Collisions remove random motion but conserve total angular momentum",
          ],
          correctIndex: 2,
          explanation:
            "Energy is lost in each inelastic collision, but the swarm's angular momentum stays, so the particles keep orbiting in a thin disk.",
        },
        previewQuestion: "If Saturn's rings are young, where did they come from?",
        openQuestions: [
          "Are Saturn's main rings a few hundred million years old, or as old as the planet and kept clean by processes we do not yet understand?",
          "What made the rings: a moon torn apart, a shattered comet, or material left over from Saturn's formation?",
          "How fast is ring rain draining the rings, and how much of the infalling material comes from the main rings themselves?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Vì sao Sao Thổ có vành đai phẳng?",
        dek: "Vành đai Sao Thổ gồm vô số mẩu băng, cùng bay vòng quanh hành tinh thành một lớp mỏng và phẳng.",
        body: "Nhìn qua kính thiên văn, vành đai Sao Thổ trông như một chiếc vòng liền. Nhưng thật ra nó gồm vô số mẩu băng, có mẩu bé như hạt bụi, có mẩu to bằng cả ngôi nhà. Mẩu nào cũng tự bay vòng quanh Sao Thổ, giống như một mặt trăng tí hon.\n\nVậy sao vành đai lại phẳng đến thế? Ngày xưa, các mẩu băng có lẽ bay lộn xộn đủ hướng, lúc nhô lên, lúc chúi xuống, lúc lượn ngang. Mẩu nào nhấp nhô lên xuống thì cứ va phải các mẩu khác. Mỗi cú chạm nhẹ làm chúng bớt nhấp nhô một chút. Còn chuyển động lượn vòng quanh Sao Thổ thì khó mất đi hơn nhiều, nên các mẩu băng vẫn bay vòng mãi. Sau một thời gian rất, rất dài, chỉ còn lại những vòng bay đều, và cả đám băng nằm gọn thành một lớp mỏng, phẳng.\n\nVành đai rộng đến mức hơn 20 Trái Đất xếp thành hàng mới đủ chiều ngang. Vậy mà ở nhiều chỗ, các nhà khoa học cho rằng nó chỉ dày cỡ một ngôi nhà ba tầng. Nếu thu nhỏ vành đai bằng chiếc bánh pizza, nó sẽ mỏng hơn tờ giấy hàng nghìn lần!",
        keyTakeaways: [
          "Vành đai Sao Thổ gồm vô số mẩu băng, từ hạt bụi đến tảng to bằng ngôi nhà.",
          "Những cú va chạm nhẹ làm các mẩu băng thôi nhấp nhô, nên vành đai trở nên phẳng.",
          "Vành đai rộng mênh mông nhưng lại mỏng vô cùng.",
        ],
        didYouKnow:
          "Hơn 400 năm trước, nhà thiên văn Galileo từng ngơ ngác khi thấy “hai cái tai” của Sao Thổ biến mất. Thật ra vành đai chỉ quay cạnh mỏng về phía Trái Đất, mỏng đến mức gần như không nhìn thấy nữa.",
        quiz: {
          question: "Vành đai Sao Thổ được tạo nên từ gì?",
          choices: [
            "Một chiếc vòng kim loại liền khối khổng lồ",
            "Khí, giống như mây",
            "Vô số mẩu băng, từ hạt bụi đến tảng to bằng ngôi nhà",
          ],
          correctIndex: 2,
          explanation:
            "Vành đai gồm rất nhiều mẩu băng riêng lẻ, mẩu nào cũng tự bay vòng quanh Sao Thổ.",
        },
        previewQuestion:
          "Đoán xem: vành đai Sao Thổ là một chiếc vòng liền hay gồm rất nhiều mẩu nhỏ?",
        tryAtHome: {
          title: "Làm vành đai biến mất",
          materials: ["Một chiếc đĩa giấy", "Một quả cam hoặc quả bóng nhỏ", "Một cục đất nặn nhỏ"],
          steps: [
            "Đặt cục đất nặn giữa đĩa giấy rồi ấn nhẹ quả cam lên trên để cam không lăn. Quả cam là Sao Thổ, còn chiếc đĩa là vành đai.",
            "Cầm đĩa thật phẳng ngang bụng rồi nhìn xuống. Bạn thấy cả vòng vành đai bao quanh Sao Thổ.",
            "Từ từ nâng đĩa lên ngang tầm mắt, nhớ giữ đĩa phẳng. Để ý xem vành đai mỏng dần đi thế nào.",
            "Khi đĩa ngang đúng tầm mắt, vành đai chỉ còn là một đường kẻ mảnh. Vành đai thật còn mỏng hơn nhiều, nên khi Trái Đất nhìn thẳng vào cạnh của nó, vành đai gần như biến mất.",
          ],
        },
      },
      explorer: {
        title: "Từ đám mây băng thành chiếc đĩa mỏng tang",
        dek: "Va chạm dập tắt kiểu nhấp nhô lên xuống của các mẩu băng, còn chuyển động quanh quỹ đạo giữ chúng trải rộng quanh xích đạo Sao Thổ.",
        body: "Các vành đai chính của Sao Thổ trải rộng khoảng 270.000 kilômét từ mép này sang mép kia, dài hơn 20 Trái Đất xếp hàng. Vậy mà ở nhiều chỗ, người ta ước tính chúng chỉ dày khoảng 10 mét, và ngay cả những ước tính cao nhất cũng chỉ vào khoảng một kilômét. Vành đai gồm vô số mẩu băng nước gần như tinh khiết, từ hạt li ti đến tảng to bằng ngôi nhà. Mỗi mẩu bay quanh Sao Thổ như một vệ tinh nhỏ.\n\nMột mẩu băng có quỹ đạo nghiêng sẽ nhô lên trên mặt vành đai rồi chúi xuống dưới sau mỗi vòng bay, và cứ thế đâm vào các mẩu bên cạnh. Những cú va chạm này rất nhẹ, nhưng mỗi lần lại biến một ít năng lượng nhấp nhô thành nhiệt và vụn băng. Chuyển động vòng quanh Sao Thổ thì khác. Tổng lượng chuyển động quay vòng ấy, gọi là mô men động lượng, không thể mất đi qua va chạm. Vì vậy theo thời gian, kiểu nhấp nhô tắt dần, còn chuyển động vòng vẫn ở lại, và đám mây băng xẹp xuống thành một chiếc đĩa mỏng.\n\nVì sao chiếc đĩa nằm đúng quanh xích đạo Sao Thổ? Sao Thổ tự quay một vòng chỉ mất khoảng 10 tiếng rưỡi, nhanh đến mức phần giữa phình ra. Phần phình ấy làm các quỹ đạo nghiêng lắc lư chầm chậm, mà mẩu băng ở khoảng cách khác nhau lại lắc theo nhịp khác nhau. Chúng cứ va vào nhau cho tới khi tất cả xếp thẳng hàng với phần phình, tức là nằm ngay trên xích đạo.\n\nVành đai còn có những khe hở. Khe lớn nhất, khe Cassini, nằm ở nơi các mẩu băng bay đúng hai vòng trong lúc vệ tinh Mimas bay một vòng. Những cú kéo đều đặn ấy, lúc nào cũng rơi vào cùng vị trí, đã dọn đi phần lớn vật chất ở đó.",
        keyTakeaways: [
          "Vành đai Sao Thổ gồm vô số mẩu băng, trải rất rộng nhưng nằm gọn trong một lớp rất mỏng.",
          "Va chạm dập tắt chuyển động lên xuống, còn chuyển động vòng quanh được giữ lại, nên vành đai dẹt dần.",
          "Phần phình ở xích đạo Sao Thổ xếp vành đai thẳng hàng, còn các vệ tinh như Mimas khoét nên những khe như khe Cassini.",
        ],
        didYouKnow:
          "Vành F, một vành hẹp ở phía ngoài, có hai vệ tinh nhỏ bay hai bên là Prometheus và Pandora. Mỗi lần bay sát, Prometheus lại kéo ra từ vành những dải băng mảnh như sợi chỉ.",
        quiz: {
          question: "Điều gì khiến các mẩu băng thôi nhấp nhô lên xuống?",
          choices: [
            "Những cú va chạm nhẹ với các mẩu khác",
            "Gió trên Sao Thổ thổi chúng nằm phẳng",
            "Ánh nắng Mặt Trời đẩy chúng xuống",
          ],
          correctIndex: 0,
          explanation:
            "Mỗi cú va chạm làm hao đi một ít năng lượng nhấp nhô, còn chuyển động vòng quanh Sao Thổ thì được giữ lại.",
        },
        previewQuestion:
          "Nếu các mẩu băng từng bay lộn xộn đủ hướng, điều gì đã ép chúng thành một chiếc đĩa phẳng?",
        tryAtHome: {
          title: "Đi bộ theo nhịp 2:1",
          materials: ["Phấn vẽ", "Một người bạn", "Một khoảng sân rộng, bằng phẳng và an toàn"],
          steps: [
            "Dùng phấn vẽ một vòng tròn lớn, rồi vẽ một vòng nhỏ hơn ở bên trong.",
            "Người kia đóng vai vệ tinh Mimas, đi chậm quanh vòng lớn. Bạn là một mẩu băng trong vành đai, đi trên vòng nhỏ sao cho bạn đi đủ hai vòng đúng lúc người kia đi xong một vòng.",
            "Để ý chỗ hai người đi ngang qua nhau. Lần nào cũng gặp nhau ở cùng một chỗ.",
            "Ngoài vũ trụ, Mimas kéo nhẹ các mẩu băng ở đúng những chỗ ấy hết lần này đến lần khác. Giống như đẩy xích đu đúng nhịp, các cú kéo cộng dồn lại và giúp khoét nên một khe hở.",
          ],
        },
      },
      adult: {
        title: "Điều gì giữ vành đai Sao Thổ thành một lớp mỏng?",
        dek: "Va chạm, phần phình xích đạo của Sao Thổ và lực thủy triều giải thích hình dạng của vành đai. Tuổi của chúng thì vẫn còn tranh cãi.",
        body: "Các vành đai chính của Sao Thổ trải rộng khoảng 270.000 kilômét, bằng chừng hai phần ba khoảng cách từ Trái Đất đến Mặt Trăng, vậy mà ở nhiều chỗ độ dày ước tính chỉ khoảng 10 mét, có ước tính lên tới cỡ một kilômét. Vành đai không phải một khối liền. Nó gồm vô số hạt, chủ yếu là băng nước, từ hạt bụi đến những tảng to bằng ngôi nhà, mỗi hạt đi trên quỹ đạo riêng. Dù lao quanh Sao Thổ với tốc độ khoảng 17 đến 23 kilômét mỗi giây, các hạt nằm cạnh nhau chỉ trôi qua nhau với vận tốc vài milimét đến vài centimét mỗi giây.\n\nĐộ phẳng ấy là kết quả của va chạm. Một hạt có quỹ đạo nghiêng hay méo sẽ cắt ngang đám đông và sớm muộn cũng đụng phải hạt khác. Va chạm giữa các hạt băng là va chạm không đàn hồi: mỗi lần, một phần năng lượng biến thành nhiệt và mảnh vụn. Thứ va chạm không thể lấy đi là tổng mô men động lượng, tức chuyển động quay chung của cả bầy hạt quanh Sao Thổ. Chuyển động lên xuống và ra vào bị dập tắt, chuyển động vòng tròn ngăn nắp được giữ lại, và một đám mảnh vụn sẽ lắng thành chiếc đĩa mỏng gồm những quỹ đạo gần tròn. Mặt phẳng của đĩa do phần phình xích đạo quyết định. Bề ngang Sao Thổ ở xích đạo lớn hơn khoảng 10% so với chiều từ cực đến cực, và khối lượng dôi ra ấy làm các quỹ đạo nghiêng xoay hướng từ từ, gọi là tuế sai, với tốc độ khác nhau tùy khoảng cách. Va chạm giữa những quỹ đạo lệch nhau ấy dồn các hạt về mặt phẳng xích đạo.\n\nVành chính phần lớn nằm trong giới hạn Roche của Sao Thổ, vùng mà lực thủy triều của hành tinh kéo phía gần của một cụm vật chất mạnh hơn sức hút của chính cụm đó. Các hạt vẫn có thể dính thành cụm tạm thời, nhưng thủy triều xé chúng ra trước khi kịp thành vệ tinh. Các vệ tinh ở cả bên trong lẫn bên ngoài vành đai nhào nặn nên hình dạng của nó. Khe Cassini rộng chừng 4.800 kilômét có mép trong nằm đúng chỗ cộng hưởng 2:1 với Mimas, còn hai vệ tinh nhỏ Prometheus và Pandora bay kẹp hai bên vành F hẹp.\n\nTàu Cassini của NASA bay quanh Sao Thổ từ năm 2004 đến 2017 và khép lại sứ mệnh bằng chuỗi Grand Finale, 22 lần lao qua khoảng trống giữa hành tinh và vành đai. Tàu thấy vành đai sạch đến bất ngờ và nhẹ hơn dự đoán, chỉ khoảng 40% khối lượng vệ tinh Mimas. Vì bụi từ vũ trụ lẽ ra phải làm băng xỉn màu dần, nhiều nhà nghiên cứu kết luận vành đai còn trẻ, có lẽ chỉ vài trăm triệu năm tuổi. Những người khác cho rằng phần lớn bụi bay tới bị bốc hơi và không bám lại, nên vành đai vẫn có thể đã tồn tại khoảng 4,5 tỉ năm, già bằng chính Sao Thổ. Cassini cũng đo được băng từ vành đai rơi xuống Sao Thổ, gọi là mưa vành đai, nên vành đai có thể cạn dần theo thời gian. Cứ khoảng 13 đến 16 năm, Trái Đất lại đi qua mặt phẳng vành đai và vành đai gần như biến mất khỏi tầm nhìn, lần gần nhất là vào tháng 3 năm 2025.",
        keyTakeaways: [
          "Vành đai gồm vô số hạt băng trải rộng khoảng 270.000 kilômét nhưng ở nhiều chỗ chỉ dày cỡ 10 mét.",
          "Va chạm dập tắt chuyển động hỗn loạn, mô men động lượng giữ cả bầy hạt bay vòng, còn phần phình của Sao Thổ chọn mặt phẳng cho vành đai.",
          "Vành đai còn trẻ hay già bằng Sao Thổ vẫn đang được tranh luận, và mưa vành đai đang rút dần vật chất của chúng.",
        ],
        didYouKnow:
          "Năm 2009, kính viễn vọng không gian Spitzer của NASA phát hiện một vành đai khổng lồ và rất mờ, nằm xa ngoài các vành chính. Vành này gắn với vệ tinh Phoebe và nghiêng khoảng 27 độ so với các vành chính.",
        quiz: {
          question: "Vì sao các hạt trong vành chính của Sao Thổ không kết lại thành một vệ tinh?",
          choices: [
            "Chúng quá lạnh nên không dính vào nhau",
            "Lực thủy triều của Sao Thổ xé các cụm hạt ra khi chúng nằm trong giới hạn Roche",
            "Ánh sáng Mặt Trời đẩy chúng ra xa nhau",
          ],
          correctIndex: 1,
          explanation:
            "Trong giới hạn Roche, lực thủy triều của Sao Thổ kéo một cụm hạt mạnh hơn sức hút của chính cụm đó, nên cụm hạt vừa hình thành đã bị xé ra.",
        },
        previewQuestion: "Vành đai Sao Thổ già như chính hành tinh, hay chỉ mới xuất hiện gần đây?",
      },
      deep_dive: {
        title: "Tiêu tán, cộng hưởng và tuổi của vành đai Sao Thổ",
        dek: "Va chạm làm dẹt chiếc đĩa, độ dẹt của Sao Thổ định hướng nó, các vệ tinh khắc tạc nó, còn tuổi của nó vẫn là một trong những cuộc tranh luận sôi nổi nhất của khoa học hành tinh.",
        body: "Một bầy hạt bay quanh hành tinh bảo toàn tổng mô men động lượng nhưng không bảo toàn năng lượng. Va chạm không đàn hồi biến năng lượng của các chuyển động hỗn loạn, tức độ lệch tâm và độ nghiêng của từng quỹ đạo, thành nhiệt và mảnh vụn. Với một mô men động lượng cho trước, trạng thái năng lượng thấp nhất là một chiếc đĩa mỏng gồm các quỹ đạo gần tròn, nên một bầy hạt va chạm lẫn nhau sẽ dẹt xuống rất nhanh theo thước đo thiên văn. Trong các vành chính của Sao Thổ, vận tốc hỗn loạn còn sót lại chỉ vài milimét mỗi giây. Cộng với kích thước hạt từ vài centimét đến vài mét, điều đó cho độ dày điển hình thường được ước tính khoảng 10 mét, dù con số thay đổi tùy vùng và tùy phương pháp đo. Quanh điểm phân năm 2009 của Sao Thổ, khi ánh nắng chiếu sượt mặt phẳng vành đai, Cassini thấy những bóng đổ dài, cho thấy một số cấu trúc ở mép vành nhô cao tới vài kilômét.\n\nMặt phẳng của đĩa do độ dẹt của Sao Thổ quyết định. Hình dạng bẹt của hành tinh, được mô tả bằng hệ số hấp dẫn J2, làm các quỹ đạo nghiêng tuế sai quanh trục quay với tốc độ phụ thuộc vào khoảng cách. Một vành đai lệch khỏi xích đạo sẽ bị xoắn thành một tấm cong vênh, tự cắt qua chính nó, và va chạm sẽ ép nó về mặt phẳng Laplace tại chỗ, mà ở gần Sao Thổ thì trùng với xích đạo. Ở rất xa hành tinh, lực kéo của Mặt Trời chiếm ưu thế và mặt phẳng Laplace nghiêng dần về phía mặt phẳng quỹ đạo của Sao Thổ. Đó là lý do vành Phoebe khổng lồ và rất mờ, được phát hiện năm 2009, nghiêng khoảng 27 độ so với các vành chính.\n\nBên trong giới hạn Roche, lực kéo giãn của thủy triều thắng lực tự hấp dẫn của các khối vật chất lỏng lẻo. Giới hạn này là một vùng chứ không phải một đường kẻ, vì nó phụ thuộc vào mật độ và độ bền của hạt, và với vật chất băng thì vành chính phần lớn nằm bên trong nó. Các hạt vẫn tụ lại thành cụm. Trong vành A, lực tự hấp dẫn kéo chúng thành những vệt thuôn dài, rộng vài chục mét, tồn tại chốc lát rồi bị sự trượt giữa các quỹ đạo và lực thủy triều xé ra. Cộng hưởng làm phần lớn công việc khắc tạc. Mép ngoài vành B nằm đúng chỗ cộng hưởng 2:1 với Mimas, tạo thành ranh giới trong của khe Cassini, còn mép ngoài vành A được giữ nhờ cộng hưởng 7:6 với cặp vệ tinh cùng quỹ đạo Janus và Epimetheus. Những vệ tinh nhỏ như Pan và Daphnis mở ra các khe trong vành A, còn Prometheus và Pandora bay kẹp hai bên vành F, dù chúng giữ vành này chặt đến đâu vẫn còn tranh cãi.\n\nTuổi của vành đai là câu hỏi gay gắt nhất. Trong chuỗi Grand Finale năm 2017, việc theo dõi chuyển động của Cassini khi bay giữa hành tinh và vành đai đã giúp các nhà khoa học cân được vành đai: khoảng 1,5 × 10¹⁹ kilôgam, chừng 40% khối lượng Mimas. Năm 2023, một phân tích dữ liệu từ máy phân tích bụi vũ trụ trên tàu Cassini đã đo tốc độ bụi liên hành tinh rơi xuống vành đai. Kết hợp với khối lượng nhỏ và độ tinh khiết trên 95% băng nước của vành đai, kết quả gợi ý vành đai mới phơi mình trong vũ trụ không quá vài trăm triệu năm. Các kịch bản vành đai trẻ bao gồm một vệ tinh hay một sao chổi lớn bị thủy triều xé vụn, và một đề xuất năm 2022 còn gắn một vệ tinh đã mất, được đặt biệt danh là Chrysalis, với cả vành đai lẫn độ nghiêng trục của Sao Thổ. Phe ủng hộ vành đai cổ xưa đáp lại rằng chiếc đồng hồ đo bằng độ xỉn màu dựa trên nhiều giả định. Các mô phỏng công bố cuối năm 2024 cho thấy những hạt bụi lao tới rất nhanh phần lớn bốc hơi khi va vào hạt vành đai và không bám lại, nên vành đai hình thành từ khoảng 4,5 tỉ năm trước vẫn có thể trông sạch sẽ. Những người khác lập luận rằng một vành đai thuở đầu nặng hơn nhiều có thể đã tiến hóa dần về khối lượng như ngày nay. Chưa bên nào có bằng chứng quyết định.\n\nDù già hay trẻ, vành đai cũng đang mất dần vật chất. Các quan sát tầng khí quyển trên cao của Sao Thổ từ Trái Đất, cùng các phép đo của Cassini trong chuỗi Grand Finale, cho thấy hạt băng tích điện và phân tử đang rơi vào Sao Thổ, dọc theo các đường sức từ và ở gần xích đạo. Tốc độ hao hụt trong các công bố chênh nhau hơn mười lần, và chưa rõ bao nhiêu phần vật chất rơi xuống đến từ chính vành chính, nên ước tính về quãng đời còn lại của vành đai trải từ dưới một trăm triệu đến vài trăm triệu năm.",
        keyTakeaways: [
          "Va chạm không đàn hồi lấy đi chuyển động hỗn loạn nhưng bảo toàn mô men động lượng, nên bầy hạt lắng thành một chiếc đĩa mỏng.",
          "Độ dẹt của Sao Thổ đặt chiếc đĩa vào mặt phẳng Laplace ở xích đạo, còn cộng hưởng với các vệ tinh khắc nên mép và khe của nó.",
          "Số đo khối lượng và độ tinh khiết của Cassini nghiêng về vành đai trẻ, nhưng liệu độ bám bụi có thật sự cho biết tuổi hay không vẫn còn tranh cãi.",
        ],
        didYouKnow:
          "Những con sóng trong vành C sinh ra từ dao động bên trong chính Sao Thổ. Dựa vào chúng, bằng một kỹ thuật gọi là địa chấn học Sao Thổ, các nhà khoa học đã dò cấu trúc bên trong hành tinh và xác định một ngày trên Sao Thổ dài khoảng 10 giờ 33 phút.",
        quiz: {
          question: "Vì sao va chạm có thể làm vành đai dẹt xuống mà không khiến nó rơi vào Sao Thổ?",
          choices: [
            "Va chạm truyền thêm năng lượng cho các hạt",
            "Từ trường Sao Thổ nâng đỡ các hạt",
            "Va chạm lấy đi chuyển động hỗn loạn nhưng bảo toàn tổng mô men động lượng",
          ],
          correctIndex: 2,
          explanation:
            "Mỗi va chạm không đàn hồi làm mất một ít năng lượng, nhưng mô men động lượng của cả bầy hạt vẫn còn nguyên, nên các hạt tiếp tục bay quanh trong một chiếc đĩa mỏng.",
        },
        previewQuestion: "Nếu vành đai Sao Thổ còn trẻ, chúng từ đâu mà ra?",
        openQuestions: [
          "Vành chính của Sao Thổ mới vài trăm triệu năm tuổi, hay già bằng hành tinh và được giữ sạch nhờ những quá trình ta chưa hiểu hết?",
          "Vành đai sinh ra từ đâu: một vệ tinh bị xé vụn, một sao chổi bị phá hủy, hay vật chất còn sót lại từ thuở Sao Thổ hình thành?",
          "Mưa vành đai đang làm vành đai cạn đi nhanh đến mức nào, và bao nhiêu phần vật chất rơi xuống đến từ chính vành chính?",
        ],
      },
    },
  },
});
