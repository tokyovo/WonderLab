import { defineTopic, svg } from "../../define.ts";

export const howWritingBegan = defineTopic({
  slug: "how-writing-began",
  category: "history",
  widgetId: null,
  illustrationSvg: svg(
    `<circle cx="160" cy="70" r="96" fill="#F7E1B5" opacity="0.55"/>
     <path d="M0 150 Q80 138 160 148 T320 144 V200 H0 Z" fill="#B5764A"/>
     <path d="M0 166 Q90 156 180 166 T320 160 V200 H0 Z" fill="#8F5636"/>
     <polygon points="24,128 33,108 42,128" fill="#C97B4A"/>
     <circle cx="56" cy="121" r="8" fill="#D98E5F"/>
     <ellipse cx="33" cy="140" rx="10" ry="7" fill="#A85F38"/>
     <circle cx="58" cy="140" r="5" fill="#C97B4A"/>
     <path d="M30 134 v12 M36 134 v12" stroke="#7A4326" stroke-width="1.2"/>
     <path d="M72 128 l12 0 M80 124 l5 4 l-5 4" stroke="#7A4326" stroke-width="2.4" fill="none" stroke-linecap="round"/>
     <path d="M94 88 Q94 80 102 80 L146 82 Q153 82 152 90 L149 146 Q148 153 140 152 L98 150 Q91 150 92 142 Z" fill="#D9A066"/>
     <path d="M94 88 Q94 80 102 80 L146 82 Q153 82 152 90 L151 96 Q122 90 94 94 Z" fill="#EBBE8A"/>
     <path d="M94 109 L151 111 M93 130 L150 132 M122 82 L120 151" stroke="#A86F3C" stroke-width="1.6"/>
     <g fill="#6B3E1E">
       <polygon points="100,98 108,98 104,107"/><polygon points="110,98 118,98 114,107"/>
       <polygon points="100,116 108,116 104,126"/><polygon points="110,116 118,116 114,126"/><circle cx="104" cy="141" r="4"/><circle cx="114" cy="141" r="4"/>
     </g>
     <g stroke="#6B3E1E" stroke-width="2" fill="none" stroke-linecap="round">
       <path d="M136 105 V94 M136 100 l-5 -5 M136 100 l5 -5 M136 104 l-5 -5 M136 104 l5 -5"/>
       <path d="M130 117 h11 M132 117 q-5 6 3 11 q9 -5 4 -11"/>
       <path d="M135 137 v11 M129 142 h12 M131 138 l8 9 M139 138 l-8 9"/>
     </g>
     <path d="M158 116 l12 0 M166 112 l5 4 l-5 4" stroke="#7A4326" stroke-width="2.4" fill="none" stroke-linecap="round"/>
     <path d="M178 70 Q184 64 190 70 V146 Q184 152 178 146 Z" fill="#D8B26B"/>
     <rect x="184" y="70" width="56" height="78" fill="#FBF0D2"/>
     <path d="M234 70 Q240 64 246 70 V146 Q240 152 234 146 Z" fill="#D8B26B"/>
     <g stroke="#2B2D42" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
       <path d="M202 84 L212 100 L222 84 M206 91 H218"/>
       <path d="M203 136 L212 112 L221 136 M206 128 H218"/>
     </g>
     <path d="M212 102 v6" stroke="#E07A5F" stroke-width="2" stroke-dasharray="2 2"/>
     <rect x="254" y="56" width="50" height="92" rx="3" fill="#C1121F"/>
     <rect x="259" y="61" width="40" height="82" fill="#FFF8E7"/>
     <g stroke="#1D1D1F" stroke-width="3.2" fill="none" stroke-linecap="round">
       <path d="M266 70 L265 94 M266 70 H276 V95 M267 78 H275 M267 86 H275"/>
       <path d="M281 73 H295 M288 68 V80 M280 80 H296 M285 84 L281 90 M290 84 L295 89 M286 90 Q292 92 282 98 M286 92 L295 98"/>
     </g>
     <g stroke="#1D3557" stroke-width="3" fill="none" stroke-linecap="round">
       <circle cx="277" cy="126" r="8"/><path d="M285 117 V132 q0 3 4 2 M270 106 q7 9 14 0"/>
     </g>
     <path d="M296 40 Q312 20 316 6 Q300 14 290 34 Z" fill="#457B9D"/>
     <path d="M291 38 L284 52" stroke="#2B2D42" stroke-width="2.4" stroke-linecap="round"/>
     <circle cx="34" cy="34" r="15" fill="#F6B042"/>
     <path d="M62 40 q9 -10 19 -2 q12 -8 18 4 h-40 z" fill="#FFF8E7" opacity="0.8"/>`,
    "#F3C98B",
  ),
  relatedSlugs: ["how-maps-got-better", "dong-son-bronze-drums", "trung-sisters-and-ancient-vietnam"],
  vocabulary: [
    { id: "cuneiform", term: { en: "cuneiform", vi: "chữ hình nêm" }, explanation: { en: "Writing made by pressing wedge-shaped marks into wet clay. It began in what is now Iraq.", vi: "Loại chữ ấn những vết hình cái nêm lên đất sét ướt. Chữ này ra đời ở vùng nay là Iraq." } },
    { id: "token", term: { en: "token", vi: "thẻ đếm đất sét" }, explanation: { en: "A small clay shape used for counting. One shape may have stood for a jar of oil.", vi: "Mẩu đất sét nhỏ dùng để đếm. Mỗi hình có lẽ thay cho một món đồ, ví dụ một vò dầu." } },
    { id: "alphabet", term: { en: "alphabet", vi: "bảng chữ cái" }, explanation: { en: "A small set of letters in which each letter stands for a sound.", vi: "Một bộ ít chữ, mỗi chữ dùng để ghi một âm." } },
    { id: "chu-nom", term: { en: "chữ Nôm", vi: "chữ Nôm" }, explanation: { en: "A script built from Chinese characters and new characters made in Vietnam, used to write spoken Vietnamese.", vi: "Chữ viết ghi tiếng nói của người Việt, gồm chữ Hán mượn dùng và những chữ mới do người Việt tạo ra." } },
    { id: "chu-quoc-ngu", term: { en: "chữ Quốc ngữ", vi: "chữ Quốc ngữ" }, explanation: { en: "Vietnamese written in Latin letters with extra marks. It is the script used in Vietnam today.", vi: "Chữ viết tiếng Việt bằng chữ cái Latinh và các dấu. Đây là chữ người Việt dùng ngày nay." } },
  ],
  mythReality: {
    en: { myth: "Writing was invented so people could write down stories.", reality: "The oldest writing we know, from Mesopotamia, lists goods such as grain and oil. It was used almost only for accounts for hundreds of years before anyone wrote down prayers or tales." },
    vi: { myth: "Người ta phát minh ra chữ viết để chép truyện.", reality: "Những chữ viết cổ nhất ta biết, ở vùng Lưỡng Hà, là danh sách hàng hóa như thóc và dầu. Suốt hàng trăm năm, chữ hầu như chỉ dùng để ghi sổ, rồi sau mới có người chép lời cầu nguyện và truyện kể." },
  },
  prediction: {
    en: { question: "Guess first: which of these was on the earliest clay tablets?", choices: ["A love poem", "A list of goods", "A map of the stars"], correctIndex: 1, explanation: "The first tablets were records of goods that came in or went out." },
    vi: { question: "Đoán trước nhé: trên những tấm đất sét đầu tiên có ghi gì?", choices: ["Một bài thơ tình thật dài", "Một danh sách hàng hóa", "Một bản đồ các vì sao"], correctIndex: 1, explanation: "Những tấm đất sét đầu tiên là sổ ghi hàng hóa nhập vào và xuất ra." },
  },
  coReadPrompts: {
    en: ["If you had no letters, how would you write a friend's name?", "What do people in our home write most often: lists, messages or stories?", "Which mark in your name changes how it sounds?"],
    vi: ["Nếu không có chữ cái, con sẽ ghi tên một người bạn bằng cách nào?", "Nhà mình hay viết gì nhất: danh sách, tin nhắn hay truyện?", "Trong tên con, dấu nào làm cho tiếng đọc khác đi?"],
  },
  content: {
    en: {
      kids: {
        title: "Who wrote the first words?",
        dek: "The first writing was not a story. It was a list!",
        body: "Long ago in the land now called Iraq, people kept small clay shapes to help them count. One shape may have meant one jar of oil. Later they pressed marks into wet clay instead. Many experts think that is how writing began!\n\nThen people learned to write sounds, so they could write names and stories. In Vietnam, people first wrote with Chinese characters. Then they made their own, called chữ Nôm. Today Vietnamese uses letters with little marks, called chữ Quốc ngữ.",
        keyTakeaways: ["The first writing was used for counting things.", "Signs for sounds let people write anything they could say.", "Vietnamese was written in chữ Nôm before chữ Quốc ngữ."],
        didYouKnow: "The letter A began as a picture of an ox head. Turn it upside down and you can see the horns!",
        quiz: { question: "What did people press the first writing into?", choices: ["Wet clay", "Paper", "Ice"], correctIndex: 0, explanation: "Wet clay takes a mark easily, and it keeps the mark when it dries." },
        previewQuestion: "Guess: what was the very first writing about?",
        tryAtHome: { title: "Write on clay", materials: ["Modelling clay", "A drinking straw", "A few toys to count"], steps: ["Press the clay into a flat tile.", "Choose one shape of mark for each kind of toy.", "Count your toys and press one mark for each.", "Ask someone to read your list. Can they tell how many toys you have?"] },
      },
      explorer: {
        title: "From clay counters to your ABC",
        dek: "Writing grew out of counting. Then somebody had the idea of writing sounds.",
        body: "About 10,000 years ago, farmers in the Near East used clay tokens to count goods. A cone may have stood for a small measure of grain, and an egg shape for a jar of oil. By about 3200 BC, people were pressing marks into clay tablets instead. Many scholars think the tokens led to those marks, though they still debate how.\n\nBut how do you write a name? Scribes borrowed pictures for their sounds, like drawing an eye for the word “I”. Now writing could follow speech. By about 1500 BC, and perhaps centuries earlier, came an even simpler idea: an alphabet of about two dozen letters, one for each sound.\n\nIn Vietnam, scholars first used Chinese characters. To write their own spoken words, Vietnamese people made chữ Nôm, which often joins a part for meaning and a part for sound. In the 1600s, European priests and the Vietnamese who worked with them began to use Latin letters. That script grew into today's chữ Quốc ngữ.",
        keyTakeaways: ["Clay tokens for counting came before writing.", "Writing sounds made it possible to write names and stories.", "Chữ Nôm and chữ Quốc ngữ are two ways to write the same language."],
        didYouKnow: "The word “trứng” (egg) had two spellings in the 1651 dictionary by Alexandre de Rhodes. One began with “tr” and the other with “tl”.",
        quiz: { question: "Why did scribes start to use signs for sounds?", choices: ["They ran out of clay", "They wanted prettier tablets", "They needed to write people's names"], correctIndex: 2, explanation: "A name is not a thing you can draw. Signs for sounds solved that." },
        previewQuestion: "How would you write a name with pictures only?",
        tryAtHome: { title: "Make a picture puzzle", materials: ["Paper", "Colored pencils"], steps: ["Pick a word that sounds like two smaller words, such as “sunflower”.", "Draw one picture for each part.", "Try a harder one: use a picture only for its sound, like a bee for “be”.", "Swap puzzles with a friend and read them aloud."] },
      },
      adult: {
        title: "How accounts became literature",
        dek: "The oldest known script began as bookkeeping, and Vietnamese has been written in three different scripts since.",
        body: "In Mesopotamia, clay tokens were used to track goods from about 8000 BC. Tokens for a debt were later sealed in hollow clay balls. Because that hid them, accountants pressed the shapes on the outside first. By about 3200 BC, solid tablets with marks had replaced the balls. The scholar Denise Schmandt-Besserat argues that this was the road to cuneiform.\n\nThe great change came around 3000 BC. Officials had to record names, so signs were used for their sounds. By about 2700 to 2600 BC, short inscriptions in the royal tombs at Ur had nothing to do with goods at all. Writing also arose separately in China and in Mesoamerica.\n\nVietnam's story is one of three scripts. Chữ Hán, classical Chinese, was long the language of the court and exams. Chữ Nôm wrote spoken Vietnamese with borrowed and newly built characters. One character for trăng, the moon, joins a sign that means “moon” to one read “lăng”. The Tale of Kiều was written this way. Few could read it, but many heard it read aloud.\n\nChữ Quốc ngữ began with Jesuits such as Francisco de Pina in the 1620s. Alexandre de Rhodes printed a dictionary in Rome in 1651. It stayed mostly within Catholic communities for some 200 years and became the general script in the early 20th century.",
        keyTakeaways: ["Early Mesopotamian writing was used almost only for accounts.", "Recording names pushed scribes to write sounds.", "Vietnamese has been written with chữ Hán, chữ Nôm and chữ Quốc ngữ."],
        didYouKnow: "Before modern times only a small share of people in Vietnam could read. Yet nearly every village had someone who could read chữ Nôm aloud to the others.",
        quiz: { question: "How does the chữ Nôm character for “trăng” described here work?", choices: ["It is a small drawing of the full Moon", "One part is meaning, one is sound", "It spells the word letter by letter"], correctIndex: 1, explanation: "One part means moon and the other gives a similar sound, lăng." },
        previewQuestion: "What do a tax record and a poem have in common?",
      },
      deep_dive: {
        title: "Tokens, sounds and scripts: what the evidence shows",
        dek: "From impressed clay to the alphabet, and from chữ Nôm to chữ Quốc ngữ, each script solved the same problem in a different way.",
        body: "Mesopotamia offers the longest record of a script taking shape. Schmandt-Besserat describes four stages: tokens (about 8000 to 3500 BC), two-dimensional signs used for accounts (3500 to 3000 BC), phonetic signs (3000 to 1500 BC), and the alphabet. Around 3100 BC scribes also separated number from thing. Instead of 33 jar signs, they wrote a sign for “jar” after numerals for 33. Her token theory is widely taught, but the exact link between individual tokens and later signs is debated.\n\nPhonetic writing came through the rebus. Sumerian had many one-syllable words, so a picture could stand for its sound. By the middle of the third millennium BC, about 400 signs could write any subject. The alphabet, about 1500 BC in this account, cut the set to 22 consonants. Other scholars date the earliest alphabetic signs, found in Egypt and Sinai, as early as the 19th century BC. Greek writers later added vowels. In this view, most alphabets in use today descend from that one invention.\n\nChữ Nôm took the opposite path. It grew by adding signs. The stone inscription of Báo Ân pagoda, dated to about 1210, is in Chinese but holds 24 Nôm characters for names of people and places. Eighteen are borrowed Chinese characters and six are newly built. Many characters join a sound part and a meaning part. A reader therefore needed to know Chinese characters first. The script was never fully standardised, yet it carried the poetry of Nguyễn Du and Hồ Xuân Hương.\n\nChữ Quốc ngữ was a shared work. Francisco de Pina was writing Vietnamese in Latin letters by the early 1620s. Rhodes built his 1651 dictionary on earlier ones by Gaspar do Amaral and António Barbosa. Kim-Bảo Đặng's study of Jesuit papers points out that writing down sounds is not yet a script. The study dates its birth to 1651, when a whole catechism was set in it, or 1659, when Vietnamese writers used it for their own letters. A decree of 1906 put essays in it into the regional exams. The last classical Chinese exam was held in 1919, and the new script went on to replace the older ones in daily life.",
        keyTakeaways: ["Separating numbers from things was an early step in abstraction.", "The alphabet shrank the number of signs, while chữ Nôm added new ones.", "Chữ Quốc ngữ was made by many people over decades, not by one inventor."],
        didYouKnow: "Written Chinese has a continuous record of over 3,000 years. The oldest inscriptions, on ox bones and turtle shells, date from the late second millennium BC.",
        quiz: { question: "Why might 1659 be called the birth of chữ Quốc ngữ as a script?", choices: ["Vietnamese people wrote letters in it", "The first printing press reached Asia", "Chữ Nôm was banned that very year"], correctIndex: 0, explanation: "Writers were now using it for their own thoughts. That is more than copying sounds." },
        previewQuestion: "When does a way of noting sounds become a real script?",
        openQuestions: ["How directly did individual clay tokens turn into cuneiform signs?", "When was chữ Nôm first used, given how few early texts survive?", "Can undeciphered signs, such as those of the Indus Valley, be shown to write a language?"],
      },
    },
    vi: {
      kids: {
        title: "Ai viết những chữ đầu tiên?",
        dek: "Chữ viết đầu tiên không phải là truyện. Đó là một danh sách!",
        body: "Ngày xửa ngày xưa, ở vùng đất nay là Iraq, người ta giữ những mẩu đất sét nhỏ để đếm đồ. Có lẽ một mẩu nghĩa là một vò dầu. Về sau, họ ấn dấu lên đất sét ướt cho tiện. Nhiều nhà nghiên cứu cho rằng chữ viết bắt đầu từ đó!\n\nRồi người ta học cách ghi âm thanh. Nhờ vậy họ viết được tên người và cả truyện kể. Ở Việt Nam, ban đầu ông bà mình viết bằng chữ Hán. Sau đó người Việt tạo ra chữ riêng, gọi là chữ Nôm. Ngày nay chúng mình dùng chữ Quốc ngữ, có chữ cái và các dấu nhỏ xinh.",
        keyTakeaways: ["Chữ viết đầu tiên dùng để đếm đồ vật.", "Ghi được âm thanh thì nói gì cũng viết ra được.", "Trước chữ Quốc ngữ, người Việt từng dùng chữ Nôm."],
        didYouKnow: "Chữ A bắt đầu từ hình một cái đầu bò. Lật ngược chữ A lại, bạn sẽ thấy hai cái sừng!",
        quiz: { question: "Người xưa ấn những chữ đầu tiên lên thứ gì?", choices: ["Đất sét ướt", "Giấy", "Nước đá"], correctIndex: 0, explanation: "Đất sét ướt dễ in dấu, khi khô thì dấu vẫn còn nguyên." },
        previewQuestion: "Đoán xem: những chữ viết đầu tiên nói về chuyện gì?",
        tryAtHome: { title: "Viết chữ lên đất nặn", materials: ["Đất nặn", "Một ống hút", "Vài món đồ chơi để đếm"], steps: ["Ấn đất nặn thành một miếng phẳng.", "Chọn một kiểu dấu cho mỗi loại đồ chơi.", "Đếm đồ chơi, mỗi món ấn một dấu.", "Nhờ người khác đọc danh sách. Họ có biết bạn có mấy món không?"] },
      },
      explorer: {
        title: "Từ mẩu đất sét đến bảng chữ cái",
        dek: "Chữ viết lớn lên từ việc đếm. Rồi có người nghĩ ra cách ghi âm thanh.",
        body: "Khoảng 10.000 năm trước, nhà nông ở vùng Cận Đông dùng những mẩu đất sét để đếm hàng. Hình nón có lẽ là một đấu thóc nhỏ, hình quả trứng là một vò dầu. Đến khoảng năm 3200 trước Công nguyên, người ta ấn dấu lên tấm đất sét cho gọn. Nhiều học giả cho rằng những mẩu đất đã dẫn tới các dấu ấy, nhưng bằng cách nào thì vẫn còn bàn cãi.\n\nNhưng làm sao viết một cái tên? Người chép chữ mượn hình vẽ để ghi âm, giống như ta vẽ quả na để ghi tên bạn Na. Từ đó chữ viết đi theo được tiếng nói. Muộn nhất là khoảng năm 1500 trước Công nguyên, có thể sớm hơn vài thế kỷ, một ý tưởng đơn giản hơn ra đời: bảng chữ cái chỉ có hơn hai chục chữ, mỗi chữ một âm.\n\nỞ Việt Nam, người có học ban đầu dùng chữ Hán. Để ghi lời ăn tiếng nói của mình, người Việt tạo ra chữ Nôm, nhiều chữ ghép một phần chỉ nghĩa với một phần chỉ âm. Thế kỷ 17, các giáo sĩ châu Âu cùng những người Việt cộng tác bắt đầu dùng chữ cái Latinh. Lối viết ấy dần trở thành chữ Quốc ngữ ngày nay.",
        keyTakeaways: ["Trước khi có chữ viết đã có những mẩu đất sét để đếm.", "Ghi được âm thanh nên mới viết được tên người và truyện kể.", "Chữ Nôm và chữ Quốc ngữ là hai cách viết cùng một thứ tiếng."],
        didYouKnow: "Trong cuốn từ điển năm 1651 của Alexandre de Rhodes, từ “trứng” có tới hai cách viết: một cách bắt đầu bằng “tr”, một cách bằng “tl”.",
        quiz: { question: "Vì sao người chép chữ bắt đầu dùng dấu để ghi âm?", choices: ["Vì hết đất sét", "Vì muốn tấm đất đẹp hơn", "Vì cần ghi tên người"], correctIndex: 2, explanation: "Tên người không phải đồ vật để vẽ ra được. Dấu ghi âm giải quyết chuyện đó." },
        previewQuestion: "Chỉ dùng hình vẽ, bạn sẽ ghi một cái tên thế nào?",
        tryAtHome: { title: "Đố chữ bằng hình", materials: ["Giấy", "Bút màu"], steps: ["Chọn một từ gồm hai tiếng, ví dụ “cá ngựa”.", "Vẽ mỗi tiếng một hình.", "Thử câu khó hơn: mượn hình chỉ để lấy âm, như vẽ quả na để ghi tên Na.", "Đổi câu đố với bạn và đọc to lên."] },
      },
      adult: {
        title: "Từ sổ sách đến văn chương",
        dek: "Thứ chữ cổ nhất ta biết khởi đầu từ việc ghi sổ. Còn tiếng Việt thì đã đi qua ba loại chữ.",
        body: "Ở Lưỡng Hà, từ khoảng năm 8000 trước Công nguyên người ta đã dùng thẻ đất sét để theo dõi hàng hóa. Về sau, thẻ ghi một món nợ được bọc kín trong quả cầu đất sét rỗng. Vì không nhìn thấy bên trong, người giữ sổ ấn hình các thẻ lên mặt ngoài trước khi bọc lại. Đến khoảng năm 3200 trước Công nguyên, những tấm đất sét đặc có in dấu đã thay thế quả cầu. Học giả Denise Schmandt-Besserat cho rằng đó chính là con đường dẫn tới chữ hình nêm.\n\nBước ngoặt đến vào khoảng năm 3000 trước Công nguyên. Quan lại phải ghi tên người, nên các dấu được dùng để ghi âm. Khoảng năm 2700 đến 2600 trước Công nguyên, những dòng chữ ngắn trong lăng mộ hoàng gia ở Ur đã không còn liên quan gì tới hàng hóa. Chữ viết cũng ra đời độc lập ở Trung Quốc và Trung Mỹ.\n\nViệt Nam có câu chuyện của ba loại chữ. Chữ Hán suốt nhiều thế kỷ là chữ của triều đình và khoa cử. Chữ Nôm ghi tiếng nói của người Việt bằng chữ mượn và chữ tự tạo. Chẳng hạn, một chữ “trăng” ghép một phần có nghĩa là Mặt Trăng với một phần đọc là “lăng”. Truyện Kiều được viết bằng chữ Nôm. Ít người đọc được, nhưng rất nhiều người được nghe đọc.\n\nChữ Quốc ngữ bắt đầu từ các giáo sĩ dòng Tên như Francisco de Pina vào những năm 1620. Alexandre de Rhodes in một cuốn từ điển ở Roma năm 1651. Suốt khoảng 200 năm, chữ này chủ yếu dùng trong cộng đồng Công giáo, rồi trở thành chữ viết chung vào đầu thế kỷ 20.",
        keyTakeaways: ["Chữ viết sớm nhất ở Lưỡng Hà hầu như chỉ dùng để ghi sổ.", "Nhu cầu ghi tên người đã thúc đẩy việc ghi âm.", "Tiếng Việt từng được viết bằng chữ Hán, chữ Nôm và chữ Quốc ngữ."],
        didYouKnow: "Thời xưa ở Việt Nam chỉ một phần nhỏ dân số biết chữ. Thế nhưng gần như làng nào cũng có người đọc được chữ Nôm cho cả làng nghe.",
        quiz: { question: "Chữ Nôm “trăng” nói trong bài được tạo ra như thế nào?", choices: ["Vẽ lại hình trăng tròn đêm rằm", "Một phần chỉ nghĩa, một phần chỉ âm", "Đánh vần từng chữ cái một"], correctIndex: 1, explanation: "Một phần có nghĩa là Mặt Trăng, phần kia cho âm gần giống là “lăng”." },
        previewQuestion: "Một cuốn sổ thuế và một bài thơ có gì chung?",
      },
      deep_dive: {
        title: "Thẻ đếm, âm thanh và chữ viết: bằng chứng nói gì",
        dek: "Từ đất sét in dấu đến bảng chữ cái, từ chữ Nôm đến chữ Quốc ngữ, mỗi loại chữ giải cùng một bài toán theo cách riêng.",
        body: "Lưỡng Hà để lại hồ sơ dài nhất về quá trình một thứ chữ hình thành. Schmandt-Besserat mô tả bốn giai đoạn: thẻ đếm (khoảng 8000 đến 3500 trước Công nguyên), dấu phẳng dùng để ghi sổ (3500 đến 3000), dấu ghi âm (3000 đến 1500), rồi bảng chữ cái. Khoảng năm 3100 trước Công nguyên, người chép chữ còn tách con số ra khỏi đồ vật. Thay vì vẽ 33 cái vò, họ viết số 33 rồi thêm một dấu “vò”. Thuyết thẻ đếm của bà được giảng dạy rộng rãi, nhưng mối nối cụ thể giữa từng loại thẻ với từng dấu chữ về sau vẫn còn được bàn cãi.\n\nChữ ghi âm ra đời nhờ lối mượn hình lấy tiếng. Tiếng Sumer có nhiều từ một âm tiết, nên một hình vẽ có thể thay cho âm của nó. Đến giữa thiên niên kỷ thứ ba trước Công nguyên, khoảng 400 dấu đã đủ để viết về mọi chủ đề. Theo cách trình bày này, bảng chữ cái xuất hiện khoảng năm 1500 trước Công nguyên và rút số dấu xuống còn 22 phụ âm. Những học giả khác cho rằng các dấu chữ cái sớm nhất, tìm thấy ở Ai Cập và bán đảo Sinai, có thể có từ thế kỷ 19 trước Công nguyên. Về sau người Hy Lạp thêm nguyên âm. Cũng theo quan điểm này, hầu hết các bảng chữ cái ngày nay đều bắt nguồn từ phát minh duy nhất ấy.\n\nChữ Nôm đi theo hướng ngược lại, tức là lớn lên bằng cách thêm chữ. Bia chùa Báo Ân, có niên đại khoảng năm 1210, viết bằng chữ Hán nhưng xen 24 chữ Nôm ghi tên người và tên đất. Trong đó 18 chữ mượn từ chữ Hán và 6 chữ tự tạo. Nhiều chữ ghép một phần chỉ âm với một phần chỉ nghĩa, nên người đọc phải biết chữ Hán trước đã. Chữ Nôm chưa bao giờ được chuẩn hóa hoàn toàn, vậy mà vẫn chuyên chở thơ của Nguyễn Du và Hồ Xuân Hương.\n\nChữ Quốc ngữ là công trình của nhiều người. Đầu những năm 1620, Francisco de Pina đã ghi tiếng Việt bằng chữ Latinh. Rhodes soạn từ điển năm 1651 dựa trên các cuốn trước đó của Gaspar do Amaral và António Barbosa. Nghiên cứu của Kim-Bảo Đặng về tài liệu dòng Tên lưu ý rằng ghi lại âm thanh thì chưa phải là có chữ viết. Tác giả đặt mốc ra đời vào năm 1651, khi cả một cuốn giáo lý được viết bằng chữ này, hoặc năm 1659, khi chính người Việt dùng nó để viết thư. Quy định năm 1906 đưa bài luận viết bằng chữ Quốc ngữ vào kỳ thi Hương. Khoa thi chữ Hán cuối cùng diễn ra năm 1919, rồi chữ Quốc ngữ dần thay thế các loại chữ cũ trong đời sống hằng ngày.",
        keyTakeaways: ["Tách con số khỏi đồ vật là một bước trừu tượng hóa rất sớm.", "Bảng chữ cái giảm số dấu, còn chữ Nôm thì thêm chữ mới.", "Chữ Quốc ngữ do nhiều người góp công qua nhiều thập niên, không phải của riêng một người."],
        didYouKnow: "Chữ viết Trung Quốc có lịch sử liên tục hơn 3.000 năm. Những dòng chữ cổ nhất, khắc trên xương bò và mai rùa, có từ cuối thiên niên kỷ thứ hai trước Công nguyên.",
        quiz: { question: "Vì sao có thể coi năm 1659 là lúc chữ Quốc ngữ thật sự ra đời?", choices: ["Người Việt đã dùng nó để viết thư", "Máy in đầu tiên đến được châu Á", "Chữ Nôm bị cấm vào đúng năm đó"], correctIndex: 0, explanation: "Dùng chữ để viết ra suy nghĩ của mình thì hơn hẳn việc chỉ chép lại âm thanh." },
        previewQuestion: "Khi nào thì một cách ghi âm trở thành chữ viết thật sự?",
        openQuestions: ["Từng loại thẻ đất sét biến thành chữ hình nêm trực tiếp đến mức nào?", "Chữ Nôm ra đời từ bao giờ, khi văn bản sớm còn lại quá ít?", "Có thể chứng minh những ký hiệu chưa giải mã, như ở lưu vực sông Ấn, là chữ ghi một ngôn ngữ không?"],
      },
    },
  },
});
