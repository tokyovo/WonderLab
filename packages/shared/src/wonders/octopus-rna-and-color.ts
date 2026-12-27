import { defineWonder, t } from "../wonder.ts";

export const octopusRnaAndColor = defineWonder({
  slug: "octopus-rna-and-color",
  color: "berry",
  icon: "🐙",
  title: t("Vanish Like an Octopus", "Tàng hình như bạch tuộc"),
  hook: t("A shark is coming! Help the octopus change color in time.", "Cá mập đến rồi! Giúp bạch tuộc đổi màu cho kịp nhé."),
  guess: {
    question: t("An octopus has tiny bags of color in its skin. How does it turn dark so fast?", "Da bạch tuộc có những túi màu tí hon. Làm sao nó sẫm màu nhanh thế?"),
    choices: [t("It fills the bags with new color", "Nó bơm thêm màu vào túi"), t("Muscles pull the bags wide open", "Cơ kéo các túi mở rộng ra"), t("It drops its old skin", "Nó lột bỏ lớp da cũ")],
    correct: 1,
    why: t("The color is there all the time. Pulling the bags wide lets it show.", "Màu lúc nào cũng có sẵn. Kéo rộng túi ra thì màu mới lộ rõ."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Danger!", "Nguy hiểm!"),
      last: t("Safe again", "An toàn rồi"),
      items: [
        { icon: "👁️", name: t("Eyes spot a shark", "Mắt thấy cá mập"), note: t("Everything starts with a look around.", "Mọi việc bắt đầu từ cái nhìn quanh.") },
        { icon: "🧠", name: t("The brain sends a signal", "Não gửi tín hiệu"), note: t("Nerves carry it straight to the skin.", "Dây thần kinh đưa tín hiệu thẳng đến da.") },
        { icon: "💪", name: t("Tiny muscles pull", "Các cơ tí hon kéo"), note: t("They sit around each color bag like the points of a star.", "Chúng xếp quanh mỗi túi màu như các cánh của ngôi sao.") },
        { icon: "🟤", name: t("Color bags stretch wide", "Các túi màu căng rộng"), note: t("A dot too small to see becomes a big brown spot.", "Chấm nhỏ khó thấy thành đốm nâu to.") },
        { icon: "⛰️", name: t("The octopus looks like a rock", "Bạch tuộc trông như tảng đá"), note: t("Thousands of spots together make a pattern.", "Hàng nghìn đốm cùng tạo thành hoa văn.") },
        { icon: "😌", name: t("Muscles relax, bags shrink", "Cơ thả lỏng, túi co lại"), note: t("The bags are stretchy, so they spring back and the color hides.", "Túi có tính đàn hồi nên tự co lại và màu ẩn đi.") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Đặt đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Put all 6 steps in order", "Xếp đúng cả 6 bước"), goal: { kind: "all" } },
      { text: t("Get all 6 right with only 2 checks", "Xếp đúng cả 6 bước mà chỉ kiểm tra tối đa 2 lần"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Put 2 steps in the right box", "Đặt 2 bước vào đúng ô"), goal: { kind: "right", count: 2 } },
      { text: t("Get 4 steps of the trick right", "Xếp đúng 4 bước của trò biến hình"), goal: { kind: "right", count: 4 } },
      { text: t("Hide the octopus, then bring it back", "Giúp bạch tuộc trốn rồi hiện ra lại"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, null, null, null, null], checks: 1 },
      { slots: [0, 1, 2, 3, 4, null], checks: 1 },
      null,
    ],
  },
  story: [
    { icon: "🟤", title: t("Pull to show, relax to hide", "Kéo là hiện, thả là ẩn"), body: t("Each color bag has a ring of muscles. When they pull, the bag opens wide and you see its color. When they relax, it shrinks to a dot.", "Mỗi túi màu có một vòng cơ bao quanh. Khi cơ kéo, túi mở rộng và ta thấy màu. Khi cơ thả lỏng, túi co lại thành một chấm.") },
    { icon: "⚡", title: t("Faster than a costume", "Nhanh hơn thay áo"), body: t("The brain is wired straight to these muscles. That's why a new pattern can appear in less than a second.", "Não nối thẳng với các cơ này bằng dây thần kinh. Vì vậy hoa văn mới có thể hiện ra trong chưa đầy một giây.") },
    { icon: "🕶️", title: t("A color artist who may not see color", "Họa sĩ có lẽ không thấy màu"), body: t("Most scientists think octopuses are color-blind. Yet they match rocks and sand very well. Their skin can sense light too. How they do it is still a puzzle!", "Phần lớn nhà khoa học cho rằng bạch tuộc bị mù màu. Vậy mà chúng hòa vào đá và cát rất giỏi. Da chúng cũng cảm nhận được ánh sáng. Bí mật này vẫn chưa được giải hết!") },
    { icon: "📝", title: t("Changing the message", "Sửa lời nhắn"), body: t("Octopuses have another trick. Cells copy instructions from DNA into messages called RNA. In cold water, an octopus edits many of these messages. This may keep its nerves working well.", "Bạch tuộc còn một mẹo nữa. Tế bào chép chỉ dẫn từ DNA thành lời nhắn gọi là RNA. Khi nước lạnh, bạch tuộc sửa nhiều lời nhắn này, có lẽ để dây thần kinh vẫn chạy tốt.") },
  ],
  prove: [
    {
      question: t("All the muscles around the color bags relax. What does the octopus look like?", "Mọi cơ quanh các túi màu đều thả lỏng. Bạch tuộc trông thế nào?"),
      choices: [t("Paler", "Nhạt màu hơn"), t("Darker", "Sẫm màu hơn"), t("Striped", "Có sọc")],
      correct: 0,
      why: t("The bags shrink to tiny dots, so less color shows.", "Các túi co lại thành chấm tí hon nên màu lộ ra ít hơn."),
    },
    {
      question: t("The sea gets colder. What does an octopus change inside its nerve cells?", "Nước biển lạnh đi. Bạch tuộc sửa gì trong tế bào thần kinh?"),
      choices: [t("Its DNA", "DNA của nó"), t("The number of its arms", "Số xúc tu của nó"), t("Its RNA messages", "Các lời nhắn RNA")],
      correct: 2,
      why: t("The DNA stays the same. Only the copied messages are edited.", "DNA vẫn giữ nguyên. Chỉ những lời nhắn chép ra mới được sửa."),
    },
  ],
  badge: t("Master of Disguise", "Bậc thầy ngụy trang"),
  together: t("Draw a small dot on a balloon with a felt pen. Ask a grown-up to help you blow it up, then let the air out. What happens to the dot?", "Dùng bút dạ vẽ một chấm nhỏ lên quả bóng bay. Nhờ người lớn giúp thổi bóng lên rồi xả hơi ra. Cái chấm thay đổi thế nào?"),
  togetherGrownUp: t("Draw a small dot on a balloon with a felt pen. Blow it up, then let the air out. What happens to the dot? Keep balloons away from small children, who can choke on them.", "Dùng bút dạ vẽ một chấm nhỏ lên quả bóng bay. Thổi bóng lên rồi xả hơi ra. Cái chấm thay đổi thế nào? Để bóng bay xa tầm tay trẻ nhỏ vì trẻ có thể bị hóc."),
  sources: [
    { title: "University of Texas Marine Science Institute: Communicating with Color", url: "https://utmsi.utexas.edu/science-and-the-sea/print-article/communicating-with-color/" },
    { title: "Ocean Conservancy: How Do Octopuses Change Color?", url: "https://oceanconservancy.org/blog/2019/10/07/octopuses-change-color/" },
    { title: "Live Science: How Do Octopuses Change Color?", url: "https://www.livescience.com/how-do-octopuses-change-color" },
    { title: "NSF: Octopuses Adjust to Cold by Editing Their RNA", url: "https://www.nsf.gov/news/masters-acclimation-octopuses-adjust-cold-editing-their-rna" },
  ],
});
