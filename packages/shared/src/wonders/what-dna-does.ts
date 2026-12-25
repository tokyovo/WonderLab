import { defineWonder, t } from "../wonder.ts";

export const whatDnaDoes = defineWonder({
  slug: "what-dna-does",
  color: "ocean",
  icon: "🧬",
  title: t("The Recipe Messenger", "Người đưa công thức"),
  hook: t("Your cells cook from a secret recipe book. Get the order right!", "Tế bào của bạn nấu theo sách công thức bí mật. Hãy xếp đúng thứ tự!"),
  guess: {
    question: t("DNA is kept in the middle of the cell. The builders work outside. How do they get the recipe?", "DNA nằm giữa tế bào, còn thợ xây làm việc bên ngoài. Thợ lấy công thức bằng cách nào?"),
    choices: [t("A small copy is sent out", "Một bản chép nhỏ được gửi ra"), t("The DNA travels out to them", "DNA tự mình đi ra tận nơi gặp thợ"), t("They know it by heart", "Thợ đã thuộc lòng")],
    correct: 0,
    why: t("The DNA stays safe inside. The cell copies just one recipe and sends the copy.", "DNA ở yên bên trong cho an toàn. Tế bào chỉ chép một công thức rồi gửi bản chép đi."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "order",
      first: t("Recipe in the book", "Công thức trong sách"),
      last: t("Protein at work", "Protein bắt tay vào việc"),
      items: [
        { icon: "🧬", name: t("The DNA ladder opens", "Chiếc thang DNA mở ra"), note: t("Only the part with the right recipe, called a gene, unzips.", "Chỉ đoạn có công thức cần dùng, gọi là gen, được mở ra.") },
        { icon: "📝", name: t("A copy is written", "Một bản chép được viết"), note: t("Letter by letter, the cell writes a copy called messenger RNA.", "Từng chữ một, tế bào viết ra bản chép gọi là RNA thông tin.") },
        { icon: "🏃", name: t("The messenger leaves", "Người đưa tin lên đường"), note: t("The copy slips out of the nucleus. The DNA stays home.", "Bản chép ra khỏi nhân tế bào. DNA vẫn ở nhà.") },
        { icon: "🔎", name: t("A builder reads three letters", "Thợ xây đọc ba chữ một"), note: t("The ribosome reads the copy. Every three letters name one bead.", "Ribosome đọc bản chép. Cứ ba chữ là tên của một hạt cườm.") },
        { icon: "📿", name: t("Beads join into a chain", "Các hạt nối thành chuỗi"), note: t("The beads are amino acids. There are 20 types to choose from.", "Các hạt là amino acid. Có 20 loại để chọn.") },
        { icon: "🧶", name: t("The chain folds up", "Chuỗi cuộn gập lại"), note: t("Now it has its own shape. It's a protein, ready to work!", "Giờ nó có hình dạng riêng. Đó là protein, sẵn sàng làm việc!") },
      ],
    },
    missions: [
      { text: t("Put 3 steps in the right place", "Xếp đúng chỗ 3 bước"), goal: { kind: "right", count: 3 } },
      { text: t("Go all the way from recipe to protein", "Đi trọn đường từ công thức đến protein"), goal: { kind: "all" } },
      { text: t("Get every step right in 2 checks or fewer", "Xếp đúng hết với nhiều nhất 2 lần kiểm tra"), goal: { kind: "all", maxChecks: 2 } },
    ],
    kids: [
      { text: t("Find the right place for 2 cards", "Tìm đúng chỗ cho 2 thẻ"), goal: { kind: "right", count: 2 } },
      { text: t("Put 4 steps where they belong", "Đặt 4 bước vào đúng chỗ của chúng"), goal: { kind: "right", count: 4 } },
      { text: t("Follow the recipe right to the end", "Làm theo công thức cho đến cuối cùng"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      null,
      { slots: [0, 1, 2, 3, 4, 5], checks: 1 },
      null,
    ],
  },
  story: [
    { icon: "🪜", title: t("A twisted ladder", "Chiếc thang xoắn"), body: t("DNA looks like a twisted ladder. Its steps use just four letters: A, T, C and G. A always holds hands with T, and C with G.", "DNA giống một chiếc thang xoắn. Các bậc thang chỉ dùng bốn chữ: A, T, C và G. A luôn nắm tay T, còn C nắm tay G.") },
    { icon: "📚", title: t("Four letters, one huge book", "Bốn chữ, một cuốn sách khổng lồ"), body: t("Your DNA has about 3 billion letters in a row. Their order is the message, just as letters make words. Printed out, they would fill more than a thousand 200-page books!", "DNA của bạn có khoảng 3 tỉ chữ nối nhau. Thứ tự các chữ chính là lời nhắn, giống như chữ cái ghép thành từ. In ra sẽ đầy hơn một nghìn cuốn sách 200 trang!") },
    { icon: "🛠️", title: t("Proteins do the jobs", "Protein làm mọi việc"), body: t("DNA doesn't build anything by itself. It holds the recipes. Proteins do most of the work in your body, from moving muscles to breaking down food.", "DNA không tự tay xây gì cả. Nó chỉ giữ công thức. Protein mới làm phần lớn công việc trong cơ thể, từ cử động cơ bắp đến tiêu hóa thức ăn.") },
    { icon: "🤝", title: t("Almost the same as everyone", "Gần giống hệt mọi người"), body: t("Any two people have more than 99% of their DNA letters the same. Tiny differences help make you you. So do your family, your food and everything you learn.", "Hai người bất kỳ giống nhau hơn 99% số chữ DNA. Những khác biệt nhỏ góp phần làm nên bạn. Gia đình, bữa ăn và mọi điều bạn học cũng vậy.") },
  ],
  prove: [
    {
      question: t("One side of the ladder reads A, C, T. What is on the other side?", "Một bên thang ghi A, C, T. Bên kia là gì?"),
      choices: [t("A, C, T", "A, C, T"), t("T, G, A", "T, G, A"), t("G, T, C", "G, T, C")],
      correct: 1,
      why: t("A pairs with T, and C pairs with G. So you can always work out the other side.", "A đi với T, C đi với G. Vì vậy biết một bên là đoán được bên kia."),
    },
    {
      question: t("Why does the cell send a copy and not the DNA itself?", "Vì sao tế bào gửi bản chép chứ không gửi chính DNA?"),
      choices: [t("DNA is too shy", "DNA quá nhút nhát"), t("Copies taste better with a little salt", "Bản chép ngon hơn khi chấm muối"), t("The one big book stays safe", "Cuốn sách gốc được giữ an toàn")],
      correct: 2,
      why: t("The full book is needed again and again. A short copy is enough for one job.", "Cuốn sách gốc còn dùng nhiều lần. Một bản chép ngắn là đủ cho một việc."),
    },
  ],
  badge: t("Recipe Keeper", "Người giữ công thức"),
  together: t("Make a secret code: three letters for each word, such as ACT for “jump”. Write a message for someone in your family to read and act out.", "Cả nhà tạo mật mã: cứ ba chữ là một từ, ví dụ ACT là “nhảy”. Viết một lời nhắn để người khác đọc và làm theo."),
  sources: [
    { title: "NHGRI: DNA Fact Sheet", url: "https://www.genome.gov/about-genomics/fact-sheets/Deoxyribonucleic-Acid-Fact-Sheet" },
    { title: "MedlinePlus Genetics: What is DNA?", url: "https://medlineplus.gov/genetics/understanding/basics/dna/" },
    { title: "MedlinePlus Genetics: How do genes direct proteins?", url: "https://medlineplus.gov/genetics/understanding/howgeneswork/makingprotein/" },
    { title: "NHGRI: Human Genomic Variation", url: "https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genomic-variation" },
    { title: "University of Utah: What are DNA and Genes?", url: "https://learn.genetics.utah.edu/content/basics/dna/" },
    { title: "OpenStax Biology: Basics of DNA Replication", url: "https://openstax.org/books/biology-2e/pages/14-3-basics-of-dna-replication" },
  ],
});
