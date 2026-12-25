import { defineWonder, t } from "../wonder.ts";

export const howSmallIsAnAtom = defineWonder({
  slug: "how-small-is-an-atom",
  color: "space",
  icon: "⚛️",
  title: t("Shrink to an Atom", "Thu nhỏ bằng nguyên tử"),
  hook: t("Shrink past a hair, past a virus, and into a speck of gold.", "Thu nhỏ hơn sợi tóc, hơn cả virus, rồi chui vào một hạt vàng."),
  guess: {
    question: t("You line up gold atoms across one hair. How many fit from side to side?", "Xếp các nguyên tử vàng thành hàng ngang qua một sợi tóc. Cần bao nhiêu?"),
    choices: [t("About one hundred", "Khoảng một trăm"), t("More than two hundred thousand", "Hơn hai trăm nghìn"), t("Five thousand, packed in tight", "Khoảng năm nghìn")],
    correct: 1,
    why: t("A gold atom is about a third of a nanometer wide. A hair is 80,000 nanometers or more.", "Nguyên tử vàng rộng khoảng một phần ba nanômét. Sợi tóc rộng từ 80.000 nanômét trở lên."),
  },
  lab: {
    engine: "scale",
    config: {
      measure: "metres",
      startPower: 0,
      objects: [
        { icon: "🧒", name: t("You", "Bạn"), power: 0.1, note: t("A bit more than 1 meter tall. Now start shrinking!", "Cao hơn 1 mét một chút. Bắt đầu thu nhỏ nào!") },
        { icon: "🍚", name: t("A grain of rice", "Hạt gạo"), power: -2.2, note: t("About 6 millimeters long. You can still pick it up.", "Dài khoảng 6 milimét. Bạn vẫn nhặt được bằng tay.") },
        { icon: "💇", name: t("The width of a hair", "Bề ngang sợi tóc"), power: -4, note: t("About a tenth of a millimeter. Your eyes can't see much smaller than this.", "Khoảng một phần mười milimét. Nhỏ hơn nữa thì mắt thường khó thấy.") },
        { icon: "🩸", name: t("A red blood cell", "Tế bào hồng cầu"), power: -5.1, note: t("About 8 micrometers. A dozen would fit across a hair.", "Khoảng 8 micrômét. Xếp chừng một tá là kín bề ngang sợi tóc.") },
        { icon: "🦠", name: t("A virus", "Virus"), power: -7, note: t("About 100 nanometers. Ordinary microscopes can't show it.", "Khoảng 100 nanômét. Kính hiển vi thường không nhìn thấy được.") },
        { icon: "🧬", name: t("The width of DNA", "Bề ngang sợi DNA"), power: -8.6, note: t("About 2.5 nanometers. Fewer than ten gold atoms would fit across.", "Khoảng 2,5 nanômét. Xếp ngang chưa tới mười nguyên tử vàng là đã kín.") },
        { icon: "🥇", name: t("A gold atom", "Nguyên tử vàng"), power: -9.5, note: t("About a third of a nanometer. Is this the end? Keep shrinking!", "Khoảng một phần ba nanômét. Hết chưa nhỉ? Cứ thu nhỏ tiếp!") },
        { icon: "🎯", name: t("The nucleus inside it", "Hạt nhân bên trong"), power: -14, note: t("Tens of thousands of times narrower than the atom. Nearly all the atom's weight is here.", "Hẹp hơn nguyên tử hàng chục nghìn lần. Gần như toàn bộ khối lượng nguyên tử nằm ở đây.") },
      ],
    },
    missions: [
      { text: t("Find the smallest width your eyes can still see", "Tìm bề ngang nhỏ nhất mà mắt còn thấy được"), goal: { kind: "find", index: 2 } },
      { text: t("Shrink to a single gold atom", "Thu nhỏ bằng một nguyên tử vàng"), goal: { kind: "find", index: 6 } },
      { text: t("Cross the empty part and find where the atom's weight hides", "Vượt qua khoảng trống, tìm nơi giấu khối lượng của nguyên tử"), goal: { kind: "find", index: 7 } },
    ],
    kids: [
      { text: t("Shrink down to a grain of rice", "Thu nhỏ lại bằng một hạt gạo"), goal: { kind: "find", index: 1 } },
      { text: t("Shrink more, down to one hair", "Nhỏ nữa, bằng bề ngang sợi tóc"), goal: { kind: "find", index: 2 } },
      { text: t("Keep shrinking to one tiny gold atom", "Nhỏ mãi, đến một nguyên tử vàng"), goal: { kind: "find", index: 6 } },
    ],
    shots: [
      null,
      null,
      { power: -14 },
      { power: -9.5 },
    ],
  },
  story: [
    { icon: "🧱", title: t("Everything is made of atoms", "Mọi vật đều từ nguyên tử"), body: t("Your nose, a spoon, the air and this screen are all built from atoms. There are only about a hundred or so kinds, joined in countless ways.", "Mũi của bạn, cái thìa, không khí và màn hình này đều làm từ nguyên tử. Chỉ có hơn một trăm loại, nhưng chúng ghép với nhau theo vô số cách.") },
    { icon: "💧", title: t("A crowd in a drop", "Đám đông trong giọt nước"), body: t("Share one small drop of water among all the people on Earth. Each person would get more than 100 billion molecules! And each water molecule has three atoms.", "Chia một giọt nước nhỏ cho tất cả mọi người trên Trái Đất. Mỗi người sẽ được hơn 100 tỉ phân tử! Mà mỗi phân tử nước lại có ba nguyên tử.") },
    { icon: "🏟️", title: t("A blueberry in a stadium", "Quả việt quất giữa sân vận động"), body: t("The middle of an atom is the nucleus. If the nucleus were as big as a blueberry, the atom would be as big as a football stadium! Tiny electrons fill the rest of the space.", "Ở giữa nguyên tử là hạt nhân. Nếu hạt nhân to bằng quả việt quất thì nguyên tử to bằng cả sân vận động! Phần còn lại là chỗ của các electron tí xíu.") },
    { icon: "🔬", title: t("How do we see one?", "Làm sao nhìn thấy?"), body: t("Atoms are smaller than waves of light, so ordinary microscopes can't show them. A special microscope with a super-fine tip feels its way over a surface and draws the bumps.", "Nguyên tử nhỏ hơn cả bước sóng ánh sáng nên kính hiển vi thường không thấy được. Có loại kính đặc biệt dùng một đầu kim cực nhọn dò trên bề mặt rồi vẽ lại từng chỗ nhô lên.") },
  ],
  prove: [
    {
      question: t("Put these in order from big to small. Which list is right?", "Xếp từ to đến nhỏ. Dãy nào đúng?"),
      choices: [t("Atom, virus, hair", "Nguyên tử, virus, sợi tóc"), t("Hair, atom, virus", "Sợi tóc, nguyên tử, virus"), t("Hair, virus, atom", "Sợi tóc, virus, nguyên tử")],
      correct: 2,
      why: t("A hair is about 1,000 times wider than a virus. A virus is hundreds of times wider than an atom.", "Sợi tóc rộng gấp khoảng 1.000 lần virus. Virus lại rộng gấp hàng trăm lần nguyên tử."),
    },
    {
      question: t("Where is nearly all the weight of an atom?", "Gần như toàn bộ khối lượng nguyên tử nằm ở đâu?"),
      choices: [t("In the tiny nucleus", "Trong hạt nhân tí hon"), t("In the electrons around it", "Ở các electron xung quanh"), t("Spread evenly all over", "Rải đều khắp nơi")],
      correct: 0,
      why: t("The nucleus holds heavy protons and neutrons. Electrons are far lighter.", "Hạt nhân có proton và neutron nặng. Electron nhẹ hơn rất nhiều."),
    },
  ],
  badge: t("Atom Explorer", "Nhà thám hiểm nguyên tử"),
  together: t("Cut a strip of paper in half, then in half again. How many cuts can you make? You would need about 30 to reach the size of an atom!", "Cắt đôi một dải giấy, rồi lại cắt đôi tiếp. Cả nhà cắt được mấy lần? Phải cắt khoảng 30 lần mới nhỏ bằng một nguyên tử!"),
  sources: [
    { title: "National Nanotechnology Initiative: Just How Small Is Nano?", url: "https://www.nano.gov/about-nanotechnology/just-how-small-is-nano" },
    { title: "OpenStax Chemistry: Atomic Structure and Symbolism", url: "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism" },
    { title: "University of Utah: Cell Size and Scale", url: "https://learn.genetics.utah.edu/content/cells/scale/" },
    { title: "OpenStax Microbiology: Types of Microorganisms", url: "https://openstax.org/books/microbiology/pages/1-3-types-of-microorganisms" },
    { title: "OpenStax Anatomy and Physiology: Erythrocytes", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/18-3-erythrocytes" },
    { title: "OpenStax Chemistry: Formula Mass and the Mole Concept", url: "https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept" },
    { title: "NIST: Scanning Tunneling Microscope", url: "https://www.nist.gov/pml/scanning-tunneling-microscope" },
    { title: "OpenStax College Physics: Substructure of the Nucleus", url: "https://openstax.org/books/college-physics-2e/pages/31-3-substructure-of-the-nucleus" },
    { title: "Wikipedia: Atomic nucleus", url: "https://en.wikipedia.org/wiki/Atomic_nucleus" },
  ],
});
