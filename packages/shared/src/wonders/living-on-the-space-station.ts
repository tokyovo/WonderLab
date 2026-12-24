import { defineWonder, t } from "../wonder.ts";

export const livingOnTheSpaceStation = defineWonder({
  slug: "living-on-the-space-station",
  color: "sky",
  icon: "🧑‍🚀",
  title: t("A Day Without Falling Down", "Một ngày không rơi xuống"),
  hook: t("Nothing drops up here! What will hold everything in place?", "Ở đây chẳng có gì rơi xuống! Lấy gì giữ mọi thứ lại?"),
  guess: {
    question: t("Why do astronauts float on the space station?", "Vì sao phi hành gia lơ lửng trên trạm vũ trụ?"),
    choices: [t("There is no gravity up there", "Trên đó không có trọng lực"), t("They are falling around Earth, along with the station", "Họ đang cùng trạm rơi vòng quanh Trái Đất"), t("Their suits are filled with light gas", "Bộ đồ của họ chứa khí nhẹ")],
    correct: 1,
    why: t("Gravity up there is still about 90 percent as strong. The station and everyone in it fall together, so nobody presses on the floor.", "Trọng lực trên đó vẫn mạnh bằng khoảng 90% ở mặt đất. Trạm và người cùng rơi như nhau, nên không ai đè lên sàn."),
  },
  lab: {
    engine: "arrange",
    config: {
      mode: "bins",
      bins: [t("Moving air", "Luồng gió hút"), t("Straps", "Dây buộc"), t("Same as at home", "Giống ở nhà")],
      items: [
        { icon: "🚽", name: t("Use the toilet", "Đi vệ sinh"), note: t("Nothing falls into the bowl, so a fan pulls it in.", "Chẳng có gì rơi xuống bồn, nên phải có quạt hút vào."), bin: 0 },
        { icon: "😴", name: t("Stay put while you sleep", "Ngủ mà không trôi đi"), note: t("A sleeping bag is hooked to the wall, or you would drift and bump into things.", "Túi ngủ được móc vào tường, nếu không bạn sẽ trôi và va lung tung."), bin: 1 },
        { icon: "🪥", name: t("Choose a toothpaste", "Chọn kem đánh răng"), note: t("Astronauts can use the same kind of toothpaste as on Earth.", "Phi hành gia dùng được loại kem đánh răng như ở Trái Đất."), bin: 2 },
        { icon: "💇", name: t("Get a haircut", "Cắt tóc"), note: t("Loose hair would float into eyes and machines, so the clippers suck it up.", "Tóc vụn sẽ bay vào mắt và máy móc, nên tông đơ phải hút luôn tóc."), bin: 0 },
        { icon: "🏃", name: t("Run on the treadmill", "Chạy trên máy chạy bộ"), note: t("One push would send you flying. Straps hold you down so your legs can work.", "Đạp một cái là bạn bay vèo đi. Dây giữ bạn lại để đôi chân được làm việc."), bin: 1 },
        { icon: "📧", name: t("Write an email to your family", "Viết thư điện tử cho gia đình"), note: t("Astronauts write emails home in their free time, just like you might.", "Lúc rảnh, phi hành gia viết thư điện tử về nhà, y như bạn vậy."), bin: 2 },
      ],
    },
    missions: [
      { text: t("Sort at least 4 jobs correctly", "Xếp đúng ít nhất 4 việc"), goal: { kind: "right", count: 4 } },
      { text: t("Sort all 6 jobs", "Xếp đúng cả 6 việc"), goal: { kind: "all" } },
      { text: t("Get all 6 right on your first check", "Đúng cả 6 việc ngay lần kiểm tra đầu"), goal: { kind: "all", maxChecks: 1 } },
    ],
    kids: [
      { text: t("Help the astronaut with 2 jobs", "Giúp phi hành gia làm đúng 2 việc"), goal: { kind: "right", count: 2 } },
      { text: t("Find what 4 jobs need", "Tìm đúng thứ cần cho 4 việc"), goal: { kind: "right", count: 4 } },
      { text: t("Finish every job on the station", "Làm đúng hết mọi việc trên trạm"), goal: { kind: "all" } },
    ],
    shots: [
      null,
      { slots: [null, null, null, null, 1, null], checks: 1 },
      null,
      null,
    ],
  },
  story: [
    { icon: "🌬️", title: t("Air does gravity's job", "Gió làm thay trọng lực"), body: t("At home, crumbs and water fall down. On the station they would float off. So fans make air flow, and the air carries things where they should go.", "Ở nhà, vụn bánh và nước rơi xuống. Trên trạm, chúng bay lung tung. Vì thế quạt tạo ra luồng gió, và gió đưa mọi thứ về đúng chỗ.") },
    { icon: "💪", title: t("Two hours of sport", "Hai giờ thể dục"), body: t("Floating is easy on the legs. Too easy! Without work, muscles and bones grow weak. So astronauts exercise for about two hours every day.", "Lơ lửng thì đôi chân nhàn lắm. Nhàn quá mức! Không làm việc, cơ và xương sẽ yếu đi. Vì vậy phi hành gia tập khoảng hai giờ mỗi ngày.") },
    { icon: "🌅", title: t("Sixteen sunrises", "Mười sáu lần bình minh"), body: t("The station flies around Earth in about 90 minutes. In one day the crew passes about 16 sunrises. They follow a clock, not the Sun, to know bedtime.", "Trạm bay một vòng quanh Trái Đất hết khoảng 90 phút. Mỗi ngày phi hành đoàn gặp chừng 16 lần bình minh. Họ nhìn đồng hồ, không nhìn Mặt Trời, để biết giờ ngủ.") },
    { icon: "💧", title: t("Yesterday's sweat, today's drink", "Mồ hôi hôm qua, nước uống hôm nay"), body: t("Water is heavy to send up. Machines catch the water in breath, sweat and even pee, then clean it until it is safe to drink. In tests they saved 98 percent of it.", "Chở nước lên trạm rất tốn sức. Máy gom nước trong hơi thở, mồ hôi và cả nước tiểu, rồi lọc sạch để uống lại. Khi thử nghiệm, máy giữ lại được 98% lượng nước.") },
  ],
  prove: [
    {
      question: t("Why must astronauts sleep near a fan?", "Vì sao phi hành gia phải ngủ gần quạt thông gió?"),
      choices: [t("The fan keeps mosquitoes away", "Quạt đuổi muỗi đi"), t("The noise helps them dream", "Tiếng quạt giúp họ mơ đẹp"), t("Their used breath would stay around their head", "Hơi thở ra sẽ quẩn quanh đầu họ")],
      correct: 2,
      why: t("Warm breath does not rise in orbit. Moving air must carry it off and bring fresh air.", "Trên quỹ đạo, hơi ấm không bay lên. Phải có gió đưa khí cũ đi và mang khí mới tới."),
    },
    {
      question: t("You let go of a spoon on the station. What happens?", "Trên trạm, bạn buông một chiếc thìa. Điều gì xảy ra?"),
      choices: [t("It floats beside you", "Nó lơ lửng cạnh bạn"), t("It drops to the floor", "Nó rơi xuống sàn"), t("It shoots up to the ceiling", "Nó vọt lên trần")],
      correct: 0,
      why: t("The spoon, you and the station all fall around Earth together, so it stays by your side.", "Thìa, bạn và cả trạm cùng rơi quanh Trái Đất, nên thìa vẫn ở cạnh bạn."),
    },
  ],
  badge: t("Station Crew Member", "Thành viên trạm vũ trụ"),
  together: t("Pick one job, like brushing your teeth. Act it out together as if nothing could fall. What would you tie down?", "Chọn một việc, như đánh răng. Cả nhà diễn lại như thể chẳng có gì rơi xuống được. Bạn sẽ phải buộc những gì?"),
  sources: [
    { title: "NASA: Space Station Facts and Figures", url: "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/" },
    { title: "ESA: Daily life in space", url: "https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Astronauts/Daily_life" },
    { title: "Canadian Space Agency: Personal hygiene in space", url: "https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/personal-hygiene-in-space.asp" },
    { title: "NASA: What Is Microgravity?", url: "https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/" },
    { title: "NASA: Water recovery milestone", url: "https://www.nasa.gov/missions/station/iss-research/nasa-achieves-water-recovery-milestone-on-international-space-station/" },
    { title: "NASA: Counteracting bone and muscle loss", url: "https://www.nasa.gov/missions/station/iss-research/counteracting-bone-and-muscle-loss-in-microgravity/" },
    { title: "Canadian Space Agency: Eating in space", url: "https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/eating-in-space.asp" },
  ],
});
