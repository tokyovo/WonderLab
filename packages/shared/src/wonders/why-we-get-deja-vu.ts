import { defineWonder, t } from "../wonder.ts";

export const whyWeGetDejaVu = defineWonder({
  slug: "why-we-get-deja-vu",
  color: "berry",
  icon: "🌀",
  title: t("Cook Up a Déjà Vu", "Pha chế déjà vu"),
  hook: t("Mix a place and a memory to trick a brain.", "Trộn một nơi chốn với một ký ức để đánh lừa bộ não."),
  guess: {
    question: t("You walk into a new room and feel you have been there before. What may be fooling you?", "Bạn bước vào căn phòng lạ mà thấy như từng đến rồi. Điều gì có thể đã đánh lừa bạn?"),
    choices: [t("You saw the future in a dream", "Bạn đã mơ thấy tương lai"), t("You lived there in another life", "Bạn từng sống ở đó kiếp trước"), t("It is arranged like a place you forgot", "Nó được sắp xếp giống một nơi bạn đã quên")],
    correct: 2,
    why: t("In experiments, a new scene laid out like a forgotten one made déjà vu more likely.", "Trong thí nghiệm, cảnh mới có cách sắp xếp giống một cảnh đã quên làm người ta dễ bị déjà vu hơn."),
  },
  lab: {
    engine: "mix",
    config: {
      place: "brain",
      vessel: "cell",
      baseColor: "#5E548E",
      ingredients: [
        { icon: "🚪", name: t("A brand new room", "Căn phòng mới toanh") },
        { icon: "💡", name: t("The old memory pops up", "Ký ức cũ hiện ra") },
        { icon: "🛏️", name: t("Your own bedroom", "Phòng ngủ của bạn") },
        { icon: "🛋️", name: t("Furniture placed like an old room", "Bàn ghế kê giống một phòng cũ") },
      ],
      results: [
        { needs: [0], name: t("The brain says: this is new!", "Não nói: chỗ này mới!"), effect: "calm", color: "#90E0EF" },
        { needs: [0, 3], name: t("Déjà vu! It feels known, but why?", "Déjà vu! Quen lắm, mà sao lại quen?"), effect: "swirl", color: "#C77DFF" },
        { needs: [0, 1, 3], name: t("Aha! It's set up like Grandma's room", "À! Kê y như phòng của bà"), effect: "burst", color: "#FFD166" },
        { needs: [1, 2], name: t("Of course you know this place", "Tất nhiên là bạn biết chỗ này"), effect: "calm", color: "#80ED99" },
        { needs: [2], name: t("Home sweet home", "Phòng mình đây mà"), effect: "calm", color: "#80ED99" },
      ],
      otherwise: t("The brain just shrugs. Try another mix", "Não chỉ nhún vai. Thử cách trộn khác nhé"),
    },
    missions: [
      { text: t("Make the brain say: of course I know this place", "Làm cho não nói: tất nhiên là biết chỗ này"), goal: { kind: "result", index: 3 } },
      { text: t("Cook up a déjà vu", "Pha chế một cơn déjà vu"), goal: { kind: "result", index: 1 } },
      { text: t("Solve it: turn the déjà vu into an Aha!", "Giải mã: biến déjà vu thành tiếng “À!”"), goal: { kind: "result", index: 2 } },
    ],
    shots: [
      null,
      { added: [0, 3] },
      null,
      null,
    ],
  },
  story: [
    { icon: "🇫🇷", title: t("Already seen", "Đã thấy rồi"), body: t("Déjà vu is French for “already seen”. It lasts a few seconds. About two in three people say they have felt it.", "Déjà vu là tiếng Pháp, nghĩa là “đã thấy rồi”. Nó chỉ kéo dài vài giây. Cứ ba người thì khoảng hai người nói mình từng bị.") },
    { icon: "🔔", title: t("Two parts of memory", "Hai phần của trí nhớ"), body: t("One part of remembering rings a bell: I know this! Another part finds the story: where and when. In déjà vu, the bell may ring but no story comes.", "Khi nhớ, một phần rung chuông: mình biết cái này! Phần kia tìm câu chuyện: ở đâu, khi nào. Lúc bị déjà vu, có thể chuông đã rung mà câu chuyện chẳng thấy đâu.") },
    { icon: "🥽", title: t("Tested in pretend worlds", "Thử trong thế giới ảo"), body: t("Scientists let people explore rooms in virtual reality. Some new rooms secretly copied an older room's layout. People felt more déjà vu when they couldn't recall the first room.", "Các nhà khoa học cho người ta dạo trong những căn phòng thực tế ảo. Vài phòng mới lén kê đồ y như phòng trước. Ai không nhớ ra phòng trước thì dễ bị déjà vu hơn.") },
    { icon: "🔮", title: t("Not a crystal ball", "Không phải quả cầu tiên tri"), body: t("It can feel as if you know what comes next. When scientists tested this, people only guessed by luck. A matching layout is one cause, and there may be others.", "Lúc ấy bạn có thể thấy như mình biết trước điều sắp xảy ra. Nhưng khi thử nghiệm, người ta chỉ đoán hú họa. Cách sắp xếp giống nhau là một nguyên nhân, có thể còn những nguyên nhân khác.") },
  ],
  prove: [
    {
      question: t("Which new café is most likely to give you déjà vu?", "Quán nước mới nào dễ làm bạn bị déjà vu nhất?"),
      choices: [t("One set out like a shop you forgot", "Quán bày trí giống một tiệm bạn đã quên"), t("One unlike anywhere you have been", "Quán chẳng giống nơi nào bạn từng đến"), t("One you remember visiting yesterday", "Quán bạn nhớ rõ vừa ghé hôm qua")],
      correct: 0,
      why: t("Your brain feels the match but can't find the old memory.", "Não thấy có gì đó khớp nhưng không tìm ra ký ức cũ."),
    },
    {
      question: t("During déjà vu you suddenly remember the old place. What happens to the mystery?", "Đang bị déjà vu, bạn chợt nhớ ra nơi cũ. Điều bí ẩn sẽ thế nào?"),
      choices: [t("It gets stranger", "Càng lạ lùng hơn"), t("It is solved", "Được giải đáp"), t("You can see the future", "Bạn thấy được tương lai")],
      correct: 1,
      why: t("Now you know why the place feels known, so it isn't strange anymore.", "Giờ bạn đã biết vì sao nơi ấy trông quen, nên nó không còn lạ nữa."),
    },
  ],
  badge: t("Memory Mixer", "Nhà pha chế ký ức"),
  together: t("Each of you draws a room you both know, using only plain boxes for the furniture. Swap papers. Can you name the room?", "Mỗi người vẽ một căn phòng cả hai cùng biết, chỉ dùng ô vuông thay cho đồ đạc. Đổi giấy cho nhau. Bạn có đoán ra phòng nào không?"),
  sources: [
    { title: "Anne Cleary, The Conversation: What is déjà vu?", url: "https://theconversation.com/what-is-deja-vu-psychologists-are-exploring-this-creepy-feeling-of-having-already-lived-through-an-experience-before-187746" },
    { title: "Colorado State University: Déjà vu and feelings of prediction", url: "https://newsmediarelations.colostate.edu/2018/03/01/deja-vu-and-feelings-of-prediction-theyre-just-feelings/" },
    { title: "Wikipedia: Déjà vu", url: "https://en.wikipedia.org/wiki/D%C3%A9j%C3%A0_vu" },
  ],
});
