import { defineWonder, t } from "../wonder.ts";

export const whyYouSneeze = defineWonder({
  slug: "why-you-sneeze",
  color: "earth",
  icon: "🤧",
  title: t("Build an Achoo!", "Lắp ráp một cú hắt xì"),
  hook: t("A speck of dust, a secret message, a big blast. Get the order right!", "Một hạt bụi, một lời nhắn bí mật, một cú nổ. Xếp đúng thứ tự nhé!"),
  guess: {
    question: t("Dust tickles your nose. What does your chest do just before the “choo”?", "Bụi làm mũi bạn ngứa. Ngay trước tiếng “xì!”, lồng ngực làm gì?"),
    choices: [t("Pulls in a big breath", "Hít vào một hơi thật sâu"), t("Pushes all the air out", "Đẩy hết không khí ra"), t("Nothing, the nose does it all", "Không làm gì, mũi lo hết")],
    correct: 0,
    why: t("“Ah” comes before “choo”. You need air inside before you can blast it out.", "“Hắt” rồi mới “xì”. Phải có không khí bên trong thì mới thổi mạnh ra được."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("It starts here", "Bắt đầu từ đây"),
      last: t("Achoo!", "Hắt xì!"),
      items: [
        { icon: "🌫️", name: t("Dust lands inside the nose", "Bụi bay vào trong mũi"), note: t("Pollen, pepper or a cold can do it too.", "Phấn hoa, hạt tiêu hay cảm lạnh cũng vậy.") },
        { icon: "⚡", name: t("A nerve sends a message", "Dây thần kinh gửi lời nhắn"), note: t("It runs from your nose to the bottom of your brain.", "Nó chạy từ mũi đến phần dưới của não.") },
        { icon: "🧠", name: t("The brainstem gives the order", "Thân não ra lệnh"), note: t("It doesn't ask you first!", "Nó chẳng hỏi ý bạn đâu!") },
        { icon: "🎈", name: t("You breathe in deeply", "Bạn hít vào thật sâu"), note: t("Aaah... your lungs fill up.", "Hắt... phổi căng đầy không khí.") },
        { icon: "🗜️", name: t("Chest and belly muscles squeeze", "Cơ ngực và cơ bụng ép lại"), note: t("Your eyes usually shut now.", "Lúc này mắt thường nhắm lại.") },
        { icon: "💨", name: t("Air bursts out", "Không khí phụt ra"), note: t("Out go dust and tiny drops. Use your elbow!", "Bụi và giọt nhỏ bay ra. Che bằng khuỷu tay nhé!") },
      ],
    },
    missions: [
      { text: t("Get at least 3 steps in the right place", "Đặt đúng chỗ ít nhất 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Build the whole sneeze", "Lắp xong cả cú hắt xì"), goal: { kind: "all" } },
      { text: t("Build it with only one check", "Lắp xong chỉ với một lần kiểm tra"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Put 2 bits of the sneeze in place", "Đặt đúng 2 phần của cú hắt xì"), goal: { kind: "right", count: 2 } },
      { text: t("Get 4 bits of the sneeze right", "Xếp đúng 4 phần của cú hắt xì"), goal: { kind: "right", count: 4 } },
      { text: t("Build the whole sneeze. Achoo!", "Lắp xong cả cú hắt xì. Ắt xì!"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [0, 1, 2, null, null, null], checks: 1 },
      { slots: [0, 1, 2, 3, 4, 5], checks: 1 },
      null,
    ],
  },
  story: [
    { icon: "🧹", title: t("A broom made of air", "Cây chổi bằng không khí"), body: t("Your nose is the doorway for air. When something bothers its soft lining, a sneeze helps sweep it out.", "Mũi là cửa đón không khí vào. Khi có thứ gì làm khó chịu lớp lót mềm bên trong, cú hắt xì giúp quét nó ra ngoài.") },
    { icon: "🤖", title: t("You are not the boss", "Bạn không phải người chỉ huy"), body: t("A sneeze is a reflex. The message goes to the brainstem, deep at the bottom of your brain, and your muscles are told to act before you decide anything.", "Hắt xì là một phản xạ. Lời nhắn chạy tới thân não, nằm sâu phía dưới não, và các cơ nhận lệnh trước khi bạn kịp quyết định gì.") },
    { icon: "🎥", title: t("Fast, but not a storm", "Nhanh, nhưng không phải bão"), body: t("People say a sneeze flies at 160 km an hour. When scientists filmed six people, the fastest puff was about 16 km an hour. That's more like a bike ride!", "Người ta hay nói cú hắt xì bay 160 km một giờ. Khi các nhà khoa học quay phim sáu người, luồng hơi nhanh nhất chỉ khoảng 16 km một giờ, giống đi xe đạp hơn!") },
    { icon: "🤧", title: t("The cloud goes far", "Đám mây bay xa"), body: t("A sneeze makes a warm, swirling cloud. It carries the tiniest drops much farther than they could fly alone. A bent elbow or a tissue stops them early.", "Cú hắt xì tạo một đám mây ấm, cuộn xoáy. Nó mang những giọt nhỏ nhất đi xa hơn nhiều so với khi chúng bay một mình. Khuỷu tay hay khăn giấy chặn chúng lại từ sớm.") },
  ],
  prove: [
    {
      question: t("What pushes the air out in a sneeze?", "Thứ gì đẩy không khí ra khi hắt xì?"),
      choices: [t("The hairs in your nose", "Lông mũi"), t("The dust itself", "Chính hạt bụi bé xíu đó"), t("Chest and belly muscles", "Cơ ngực và cơ bụng")],
      correct: 2,
      why: t("Your nose starts it, but the big push comes from much lower down.", "Mũi khởi đầu, nhưng cú đẩy mạnh đến từ phía dưới."),
    },
    {
      question: t("Some people step into sunshine and sneeze. What do scientists think happens?", "Có người vừa bước ra nắng là hắt xì. Các nhà khoa học nghĩ chuyện gì xảy ra?"),
      choices: [t("Sunlight is full of tiny bits of pepper", "Ánh nắng chứa đầy hạt tiêu"), t("Eye and nose messages get mixed up", "Tín hiệu mắt và mũi bị lẫn"), t("Their noses melt a little", "Mũi họ bị chảy ra một chút")],
      correct: 1,
      why: t("The nerves lie close together, so the brain may mistake bright light for a tickle. It isn't proven yet.", "Hai dây thần kinh nằm gần nhau, nên não có thể nhầm ánh sáng chói với cơn ngứa mũi. Điều này chưa được chứng minh."),
    },
  ],
  badge: t("Achoo Engineer", "Kỹ sư hắt xì"),
  together: t("Act out a slow-motion sneeze together. One person is the dust, one the nerve, one the brain, one the muscles. End with everyone sneezing into an elbow!", "Cùng diễn một cú hắt xì quay chậm. Một người làm hạt bụi, một người làm dây thần kinh, một người làm não, một người làm cơ. Kết thúc, cả nhà cùng hắt xì vào khuỷu tay!"),
  sources: [
    { title: "MedlinePlus (NIH): Sneezing", url: "https://medlineplus.gov/ency/article/003060.htm" },
    { title: "PLOS ONE: Airflow Dynamics of Human Jets, Sneezing and Breathing", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0059970" },
    { title: "Washington University: What makes us sneeze?", url: "https://source.washu.edu/2021/06/what-makes-us-sneeze/" },
    { title: "MIT News: How coughs and sneezes float farther than you think", url: "https://news.mit.edu/2014/coughs-and-sneezes-float-farther-you-think" },
    { title: "Scientific American: Looking at the Sun Can Trigger a Sneeze", url: "https://www.scientificamerican.com/article/looking-at-the-sun-can-trigger-a-sneeze/" },
    { title: "Cleveland Clinic: Sneezing", url: "https://my.clevelandclinic.org/health/body/sneezing" },
    { title: "Frontiers in Neuroscience 2025: The sneeze reflex, a mini review", url: "https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2025.1598027/full" },
  ],
});
