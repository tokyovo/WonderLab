import { defineTopic } from "../define.ts";

export const tetLunarCalendar = defineTopic({
  slug: "tet-lunar-calendar",
  category: "history",
  widgetId: null,
  illustrationSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 200\" role=\"img\" aria-hidden=\"true\"><rect width=\"320\" height=\"200\" fill=\"#9B2226\"/><circle cx=\"230\" cy=\"60\" r=\"28\" fill=\"#F6C453\"/><rect x=\"40\" y=\"90\" width=\"90\" height=\"70\" rx=\"8\" fill=\"#C44536\"/><rect x=\"150\" y=\"110\" width=\"70\" height=\"50\" rx=\"8\" fill=\"#E9C46A\"/><circle cx=\"85\" cy=\"70\" r=\"16\" fill=\"#F4A261\"/></svg>",
  relatedSlugs: [
    "mid-autumn-moon-tides",
    "the-moon-keeps-one-face",
    "great-pyramid",
  ],
  vocabulary: [
    {
      id: "lunar",
      term: {
        en: "lunar month",
        vi: "tháng âm",
      },
      explanation: {
        en: "A month counted by the Moon's cycle, about 29.5 days.",
        vi: "Tháng đếm theo chu kỳ Mặt Trăng, khoảng 29,5 ngày.",
      },
    },
    {
      id: "solar",
      term: {
        en: "solar year",
        vi: "năm mặt trời",
      },
      explanation: {
        en: "The year of seasons, about 365.24 days.",
        vi: "Năm của mùa, khoảng 365,24 ngày.",
      },
    },
    {
      id: "intercalary",
      term: {
        en: "leap month",
        vi: "tháng nhuận",
      },
      explanation: {
        en: "An extra month added so lunar months stay in step with seasons.",
        vi: "Tháng thêm vào để tháng âm vẫn khớp mùa.",
      },
    },
    {
      id: "new-moon",
      term: {
        en: "new moon",
        vi: "trăng non / sóc",
      },
      explanation: {
        en: "The dark Moon that starts a lunar month.",
        vi: "Mặt Trăng tối bắt đầu một tháng âm.",
      },
    },
  ],
  mythReality: {
    en: {
      myth: "Tết is always on the same Gregorian date, like 1 January.",
      reality: "Tết follows the lunisolar calendar. It usually falls between late January and mid-February because leap months keep lunar New Year near the start of spring.",
    },
    vi: {
      myth: "Tết luôn rơi đúng một ngày dương lịch, giống 1 tháng 1.",
      reality: "Tết theo lịch âm dương. Thường rơi từ cuối tháng 1 đến giữa tháng 2 vì tháng nhuận giữ năm mới âm gần đầu xuân.",
    },
  },
  prediction: {
    en: {
      question: "Guess first: why does Tết move on the solar calendar?",
      choices: [
        "The government picks a random day",
        "It follows a lunisolar calendar",
        "It follows only the Moon with no seasons",
      ],
      correctIndex: 1,
      explanation: "Tết starts on a new moon near the beginning of spring, so the solar date shifts.",
    },
    vi: {
      question: "Đoán trước: vì sao Tết đổi ngày trên lịch dương?",
      choices: [
        "Nhà nước chọn ngày ngẫu nhiên",
        "Tết theo lịch âm dương",
        "Chỉ theo Mặt Trăng, không theo mùa",
      ],
      correctIndex: 1,
      explanation: "Tết bắt đầu vào sóc gần đầu xuân, nên ngày dương dịch chuyển.",
    },
  },
  coReadPrompts: {
    en: [
      "Look at a calendar. Where is the Moon mentioned?",
      "Why might farmers care about both Moon and seasons?",
      "How many days are in a Moon cycle?",
    ],
    vi: [
      "Nhìn lịch. Mặt Trăng được nhắc ở đâu?",
      "Vì sao nhà nông cần cả trăng lẫn mùa?",
      "Một vòng trăng khoảng bao nhiêu ngày?",
    ],
  },
  content: {
    en: {
      kids: {
        title: "How does the Tết calendar work?",
        dek: "Tết follows the Moon and still stays near spring.",
        body: "Tết is Vietnamese New Year. It does not always land on the same day of the January calendar. Families watch the Moon.\n\nA lunar month starts when the Moon looks dark, the new moon. Twelve lunar months are shorter than a season year. So the calendar sometimes adds a leap month. That keeps Tết near the start of spring, when peach blossoms and bánh chưng fill the house. Grandparents often keep both calendars on the wall.",
        keyTakeaways: [
          "Tết starts with a new moon.",
          "Lunar months are shorter than solar months.",
          "A leap month keeps Tết near spring.",
        ],
        didYouKnow: "The Mid-Autumn Festival also follows the lunar calendar, on the full moon of the eighth month.",
        quiz: {
          question: "What starts a lunar month?",
          choices: [
            "A full moon",
            "A new moon",
            "The first Monday",
          ],
          correctIndex: 1,
          explanation: "Lunar months begin at the new moon.",
        },
        previewQuestion: "Why doesn't Tết stay on one January date?",
        tryAtHome: {
          title: "Moon diary for a week",
          materials: [
            "Paper",
            "A pencil",
          ],
          steps: [
            "Each night, draw the Moon's shape.",
            "Notice it changes. A month on the Tết calendar follows that cycle.",
          ],
        },
      },
      explorer: {
        title: "A lunisolar calendar for Tết",
        dek: "Months follow the Moon; years stay tied to the Sun.",
        body: "The Vietnamese calendar used for Tết is lunisolar. Months track lunations of about 29.53 days. Twelve such months make about 354 days, roughly 11 days short of the tropical year.\n\nTo stop New Year from sliding through the seasons, the calendar inserts a leap month in some years. Rules also keep solar terms, including the start of spring, in view. Tết begins on the new moon that opens the first lunar month. Astronomers compute those new moons for Vietnam's time zone, which is why official dates are published in advance.",
        keyTakeaways: [
          "A lunation is about 29.5 days.",
          "Twelve lunar months are shorter than a solar year.",
          "Leap months realign the calendar with seasons.",
        ],
        didYouKnow: "Vietnam's official lunar dates use the UTC+7 time zone, so they can differ from calendars computed for China.",
        quiz: {
          question: "Why add a leap month?",
          choices: [
            "To make every year 400 days",
            "To keep lunar New Year near the same season",
            "To skip winter",
          ],
          correctIndex: 1,
          explanation: "Without leap months, Tết would drift through the seasons.",
        },
        previewQuestion: "Why must a Moon calendar add leap months?",
        tryAtHome: {
          title: "Count 29 and 30 day months",
          materials: [
            "Paper",
          ],
          steps: [
            "Write twelve months alternating 29 and 30 days and add them.",
            "Compare with 365. The gap is why a leap month appears.",
          ],
        },
      },
      adult: {
        title: "How the Tết lunisolar calendar works",
        dek: "New moons, solar terms, leap months, and a time-zone rule.",
        body: "Tết Nguyên Đán begins on the first new moon of the lunar year. Because Vietnam uses a lunisolar system, that new moon is chosen so the year stays locked to the seasons. The tropical year is about 365.242 days; twelve synodic months are about 354.37 days. The 11-day gap is closed by inserting seven leap months in a 19-year Metonic-like cycle, with local rules for which month repeats.\n\nSolar terms divide the Sun's yearly path and help place leap months. Computation uses Vietnam Standard Time. A new moon just before midnight in Hanoi already falls on the next date in Beijing, one hour ahead, which is why Vietnamese and Chinese New Year dates occasionally differ. The calendar is astronomy plus a cultural decision to greet spring with the first lunar month.",
        keyTakeaways: [
          "Tết is the new moon opening lunar month one.",
          "Leap months close the gap with the solar year.",
          "Time zone can shift the civil date of a new moon.",
        ],
        didYouKnow: "In 1985 Vietnam welcomed Tết on 21 January, about a month before Chinese New Year on 20 February.",
        quiz: {
          question: "What astronomical event starts Tết?",
          choices: [
            "The winter solstice",
            "The new moon of the first lunar month",
            "The first full moon of January",
          ],
          correctIndex: 1,
          explanation: "Tết begins at the new moon that opens the lunar year.",
        },
        previewQuestion: "Why can Vietnam and China sometimes celebrate New Year on different days?",
      },
      deep_dive: {
        title: "Computing a lunisolar New Year",
        dek: "Synodic months, solar terms, and the leap-month rule.",
        body: "A modern Vietnamese lunisolar calendar is an astronomical computation, not a lookup of folklore alone. Each month begins on the day of a new moon, when Moon and Sun share the same ecliptic longitude. The average cycle is 29.5306 days, so twelve months last about 354.37 days. That is almost eleven days short of the 365.2422-day solar year.\n\nThe Sun supplies the rest of the rule. Twelve principal terms, including the equinoxes and solstices, divide its yearly path. The month that contains the December solstice is always month 11. Now count from one month 11 to the next. If there are twelve months, nothing is added. If there are thirteen, one is a leap month: the first after the solstice with no principal term. It takes the number of the month before it. Seven leap months in 19 years nearly close the gap, because 235 lunar months almost equal 19 solar years. That cycle is only an approximation, so modern calendars compute each new moon and term directly.\n\nThe civil date also depends on the time zone. Vietnam uses UTC+7 and China uses UTC+8. A new moon at 23:24 in Hanoi falls at 00:24 the next day in Beijing. So Tết in 2007 was on 17 February, and Chinese New Year was on the 18th. The same one-day gap returns in 2030 and 2053.\n\nIn 1985 the gap was a whole month. The solstice of December 1984 came at 23:22 on the 21st in Hanoi, which was 00:22 on the 22nd in Beijing. A new moon also fell on the 22nd. In China, then, the solstice belonged to the month starting that day. In Vietnam it belonged to the month just ending. Tết came on 21 January, and Chinese New Year on 20 February. The calendars agreed again after Vietnam added a leap month that spring.\n\nNobody disagreed about the Moon. Close calls like these show why calendar makers need accurate tables: a few minutes near midnight can move a whole month.",
        keyTakeaways: [
          "New moon dates are conjunctions converted to a civil time zone.",
          "Leap months are placed with solar-term rules.",
          "The 19-year cycle approximates, and ephemerides correct it.",
        ],
        didYouKnow: "A synodic month averages 29.530588 days, but true lunations vary by hours.",
        quiz: {
          question: "Why can Tết fall on different civil dates in Vietnam and China?",
          choices: [
            "The Moon skips a day",
            "A new moon can fall on different local dates in UTC+7 and UTC+8",
            "Vietnam uses only the solar calendar",
          ],
          correctIndex: 1,
          explanation: "The same conjunction can belong to different local dates.",
        },
        previewQuestion: "How do solar terms decide a leap month?",
        openQuestions: [
          "How should software document historical leap-month rule changes?",
          "What public tools best show solar terms beside lunar dates for farmers?",
          "How will leap-second and time-zone debates affect future civil new-moon dates?",
        ],
      },
    },
    vi: {
      kids: {
        title: "Lịch Tết hoạt động thế nào?",
        dek: "Tết theo Mặt Trăng và vẫn ở gần mùa xuân.",
        body: "Tết là năm mới của Việt Nam. Tết không luôn rơi cùng một ngày trên lịch tháng 1. Các gia đình nhìn Mặt Trăng.\n\nTháng âm bắt đầu khi trăng tối, tức sóc. Mười hai tháng âm ngắn hơn năm mùa. Vì thế lịch đôi khi thêm tháng nhuận. Việc đó giữ Tết gần đầu xuân, lúc hoa đào và bánh chưng đầy nhà. Ông bà thường treo cả hai cuốn lịch trên tường.",
        keyTakeaways: [
          "Tết bắt đầu vào ngày sóc.",
          "Tháng âm ngắn hơn tháng dương.",
          "Tháng nhuận giữ Tết gần mùa xuân.",
        ],
        didYouKnow: "Tết Trung thu cũng theo lịch âm, vào đêm rằm tháng tám.",
        quiz: {
          question: "Điều gì mở đầu tháng âm?",
          choices: [
            "Trăng rằm",
            "Trăng sóc",
            "Thứ Hai đầu tiên",
          ],
          correctIndex: 1,
          explanation: "Tháng âm bắt đầu lúc sóc.",
        },
        previewQuestion: "Vì sao Tết không đứng yên một ngày tháng 1?",
        tryAtHome: {
          title: "Nhật ký trăng một tuần",
          materials: [
            "Giấy",
            "Bút chì",
          ],
          steps: [
            "Mỗi tối, vẽ hình Mặt Trăng.",
            "Thấy hình đổi. Tháng trên lịch Tết đi theo vòng đó.",
          ],
        },
      },
      explorer: {
        title: "Lịch âm dương cho ngày Tết",
        dek: "Tháng theo trăng; năm vẫn gắn với mặt trời.",
        body: "Lịch Việt dùng cho Tết là lịch âm dương. Tháng theo tuần trăng khoảng 29,53 ngày. Mười hai tháng như vậy khoảng 354 ngày, ngắn hơn năm chí tuyến chừng 11 ngày.\n\nĐể năm mới không trôi qua các mùa, lịch xen tháng nhuận vào một số năm. Quy tắc cũng giữ tiết khí, kể cả lập xuân. Tết bắt đầu vào sóc mở tháng giêng. Nhà thiên văn tính sóc theo múi giờ Việt Nam, nên ngày chính thức được công bố trước.",
        keyTakeaways: [
          "Một tuần trăng khoảng 29,5 ngày.",
          "Mười hai tháng âm ngắn hơn năm mặt trời.",
          "Tháng nhuận kéo lịch khớp lại với mùa.",
        ],
        didYouKnow: "Ngày âm chính thức của Việt Nam dùng múi giờ UTC+7, nên có thể khác lịch tính cho Trung Quốc.",
        quiz: {
          question: "Vì sao thêm tháng nhuận?",
          choices: [
            "Để năm nào cũng 400 ngày",
            "Để năm mới âm gần cùng một mùa",
            "Để bỏ mùa đông",
          ],
          correctIndex: 1,
          explanation: "Không có tháng nhuận, Tết sẽ trôi qua các mùa.",
        },
        previewQuestion: "Vì sao lịch trăng phải thêm tháng nhuận?",
        tryAtHome: {
          title: "Đếm tháng 29 và 30 ngày",
          materials: [
            "Giấy",
          ],
          steps: [
            "Viết mười hai tháng xen 29 và 30 ngày rồi cộng.",
            "So với 365. Khoảng lệch là lý do có tháng nhuận.",
          ],
        },
      },
      adult: {
        title: "Lịch âm dương Tết hoạt động thế nào",
        dek: "Sóc, tiết khí, tháng nhuận, và quy tắc múi giờ.",
        body: "Tết Nguyên Đán bắt đầu vào sóc đầu năm âm. Vì Việt Nam dùng hệ âm dương, sóc ấy được chọn sao cho năm vẫn khóa với mùa. Năm chí tuyến khoảng 365,242 ngày; mười hai tháng giao hội khoảng 354,37 ngày. Khoảng lệch 11 ngày được khép bằng cách xen bảy tháng nhuận trong chu kỳ gần 19 năm kiểu Meton, với quy tắc địa phương về tháng nào lặp.\n\nTiết khí chia đường năm của Mặt Trời và giúp đặt tháng nhuận. Phép tính dùng giờ Việt Nam. Sóc rơi ngay trước nửa đêm ở Hà Nội thì ở Bắc Kinh, nhanh hơn một giờ, đã sang ngày hôm sau, nên Tết Việt và Tết Trung đôi khi lệch ngày. Lịch là thiên văn cộng quyết định văn hóa đón xuân bằng tháng giêng.",
        keyTakeaways: [
          "Tết là sóc mở tháng giêng.",
          "Tháng nhuận khép khoảng lệch với năm mặt trời.",
          "Múi giờ có thể đổi ngày dân sự của sóc.",
        ],
        didYouKnow: "Năm 1985, Việt Nam đón Tết vào ngày 21 tháng 1, sớm hơn Tết Trung Quốc (20 tháng 2) khoảng một tháng.",
        quiz: {
          question: "Sự kiện thiên văn nào mở Tết?",
          choices: [
            "Đông chí",
            "Sóc tháng giêng",
            "Rằm đầu tiên của tháng 1",
          ],
          correctIndex: 1,
          explanation: "Tết bắt đầu lúc sóc mở năm âm.",
        },
        previewQuestion: "Vì sao Việt Nam và Trung Quốc đôi khi đón năm mới khác ngày?",
      },
      deep_dive: {
        title: "Tính năm mới âm dương",
        dek: "Tháng giao hội, tiết khí, và quy tắc tháng nhuận.",
        body: "Lịch âm dương Việt Nam ngày nay là kết quả tính toán thiên văn, không chỉ là kinh nghiệm dân gian. Mỗi tháng bắt đầu vào ngày sóc, khi Mặt Trăng và Mặt Trời có cùng kinh độ hoàng đạo. Chu kỳ trung bình là 29,5306 ngày, nên mười hai tháng dài khoảng 354,37 ngày. Như vậy là thiếu gần mười một ngày so với năm mặt trời dài 365,2422 ngày.\n\nPhần còn lại của quy tắc dựa vào Mặt Trời. Mười hai trung khí, trong đó có xuân phân, hạ chí, thu phân và đông chí, chia đều đường đi trong năm của Mặt Trời. Tháng chứa đông chí luôn là tháng 11. Từ đó, ta đếm từ tháng 11 này đến tháng 11 sau. Nếu có mười hai tháng thì không phải thêm gì. Nếu có mười ba tháng thì năm ấy nhuận: tháng đầu tiên sau đông chí không chứa trung khí là tháng nhuận, và nó mang số của tháng liền trước. Bảy tháng nhuận trong 19 năm gần như lấp đầy khoảng lệch, vì 235 tháng âm dài gần bằng 19 năm mặt trời. Chu kỳ này chỉ là gần đúng, nên lịch hiện đại tính trực tiếp từng ngày sóc và từng trung khí.\n\nNgày trên lịch còn tùy múi giờ. Việt Nam dùng UTC+7, Trung Quốc dùng UTC+8. Nếu sóc rơi vào 23 giờ 24 phút ở Hà Nội thì ở Bắc Kinh đã là 0 giờ 24 phút hôm sau. Vì thế Tết năm 2007 của ta là ngày 17 tháng 2, còn Tết Trung Quốc là ngày 18. Khoảng lệch một ngày ấy sẽ lặp lại vào năm 2030 và 2053.\n\nNăm 1985, hai bên lệch nhau cả tháng. Đông chí tháng 12 năm 1984 rơi vào 23 giờ 22 phút ngày 21 ở Hà Nội, tức 0 giờ 22 phút ngày 22 ở Bắc Kinh. Đúng ngày 22 cũng có sóc. Vậy là ở Trung Quốc, đông chí thuộc về tháng vừa bắt đầu hôm đó. Còn ở Việt Nam, đông chí thuộc về tháng vừa kết thúc. Ta ăn Tết ngày 21 tháng 1, Trung Quốc ngày 20 tháng 2. Mùa xuân năm ấy, lịch Việt Nam thêm một tháng nhuận và hai lịch lại khớp nhau.\n\nChẳng ai bất đồng về Mặt Trăng cả. Những lần sát nút như thế cho thấy vì sao người làm lịch cần số liệu thật chính xác: chỉ vài phút quanh nửa đêm cũng có thể dời cả một tháng.",
        keyTakeaways: [
          "Ngày sóc là hội sóc đổi sang múi giờ dân sự.",
          "Tháng nhuận được đặt bằng quy tắc tiết khí.",
          "Chu kỳ 19 năm chỉ xấp xỉ, lịch thiên văn sửa lại.",
        ],
        didYouKnow: "Tháng giao hội trung bình 29,530588 ngày, nhưng tuần trăng thật lệch nhau hàng giờ.",
        quiz: {
          question: "Vì sao Tết có thể khác ngày dân sự giữa Việt Nam và Trung Quốc?",
          choices: [
            "Mặt Trăng bỏ một ngày",
            "Sóc có thể rơi vào ngày địa phương khác ở UTC+7 và UTC+8",
            "Việt Nam chỉ dùng lịch dương",
          ],
          correctIndex: 1,
          explanation: "Cùng một hội sóc có thể thuộc hai ngày địa phương khác nhau.",
        },
        previewQuestion: "Tiết khí quyết định tháng nhuận thế nào?",
        openQuestions: [
          "Phần mềm nên ghi lại đổi quy tắc tháng nhuận lịch sử thế nào?",
          "Công cụ công cộng nào hiện tiết khí cạnh ngày âm cho nhà nông tốt nhất?",
          "Tranh luận giây nhuận và múi giờ sẽ ảnh hưởng ngày sóc dân sự tương lai ra sao?",
        ],
      },
    },
  },
});
