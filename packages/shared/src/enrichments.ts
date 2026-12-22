import type { TopicEnrichment, LevelEnrichment } from "./enrich.ts";
import type { TryAtHome } from "./domain.ts";

function vocab(
  id: string,
  en: string,
  vi: string,
  explanationEn: string,
  explanationVi: string,
) {
  return {
    id,
    term: { en, vi },
    explanation: { en: explanationEn, vi: explanationVi },
  };
}

function tryAtHome(
  title: string,
  materials: [string, ...string[]],
  steps: [string, string, ...string[]],
): TryAtHome {
  return { title, materials, steps };
}

function pack(input: {
  vocabulary: TopicEnrichment["vocabulary"];
  myth: TopicEnrichment["mythReality"];
  prediction: TopicEnrichment["prediction"];
  relatedSlugs: TopicEnrichment["relatedSlugs"];
  prompts: TopicEnrichment["coReadPrompts"];
  widgetId?: TopicEnrichment["widgetId"];
  en: {
    kidsQ: string;
    explorerQ: string;
    adultQ: string;
    deepQ: string;
    open: readonly [string, string, string];
    kidsTry: TryAtHome;
    explorerTry: TryAtHome;
  };
  vi: {
    kidsQ: string;
    explorerQ: string;
    adultQ: string;
    deepQ: string;
    open: readonly [string, string, string];
    kidsTry: TryAtHome;
    explorerTry: TryAtHome;
  };
}): TopicEnrichment {
  const localeLevels = (block: typeof input.en): Record<
    "kids" | "explorer" | "adult" | "deep_dive",
    LevelEnrichment
  > => ({
    kids: { previewQuestion: block.kidsQ, tryAtHome: block.kidsTry },
    explorer: { previewQuestion: block.explorerQ, tryAtHome: block.explorerTry },
    adult: { previewQuestion: block.adultQ },
    deep_dive: { previewQuestion: block.deepQ, openQuestions: block.open },
  });
  return {
    vocabulary: input.vocabulary,
    mythReality: input.myth,
    prediction: input.prediction,
    relatedSlugs: input.relatedSlugs,
    coReadPrompts: input.prompts,
    widgetId: input.widgetId ?? null,
    levels: {
      en: localeLevels(input.en),
      vi: localeLevels(input.vi),
    },
  };
}

export const PHASE1_ENRICHMENTS: Record<string, TopicEnrichment> = {
  "why-the-sky-is-blue": pack({
    vocabulary: [
      vocab("rayleigh", "Rayleigh scattering", "tán xạ Rayleigh", "Air molecules scatter short blue wavelengths more than long red ones.", "Phân tử không khí tán xạ bước sóng xanh ngắn mạnh hơn bước sóng đỏ dài."),
      vocab("scatter", "scattering", "tán xạ", "Light changing direction when it meets tiny particles or molecules.", "Ánh sáng đổi hướng khi gặp hạt hoặc phân tử nhỏ."),
      vocab("sunset", "sunset path", "đường đi của nắng lúc hoàng hôn", "The long route sunlight takes through air when the sun is low.", "Đoạn đường dài mà ánh nắng phải đi qua không khí khi Mặt Trời xuống thấp."),
      vocab("wavelength", "wavelength", "bước sóng", "Blue light has a shorter wavelength than red light.", "Ánh xanh có bước sóng ngắn hơn ánh đỏ."),
    ],
    myth: {
      en: { myth: "The sky is blue because it mirrors the ocean.", reality: "Air scatters blue sunlight. The ocean looks blue mostly because water absorbs red light and scatters blue, not because the sky paints it." },
      vi: { myth: "Trời xanh vì phản chiếu màu của đại dương.", reality: "Không khí tán xạ ánh nắng xanh. Biển xanh chủ yếu vì nước hấp thụ ánh đỏ và tán xạ ánh xanh, chứ không phải vì trời nhuộm màu cho biển." },
    },
    prediction: {
      en: { question: "Guess first: why is the sky blue?", choices: ["Clouds dye the air", "Air scatters blue light", "The sun is blue"], correctIndex: 1, explanation: "Air molecules scatter short blue wavelengths toward your eyes." },
      vi: { question: "Đoán trước: vì sao trời xanh?", choices: ["Mây nhuộm không khí", "Không khí tán xạ ánh xanh", "Mặt Trời màu xanh"], correctIndex: 1, explanation: "Phân tử không khí tán xạ ánh sáng xanh, loại có bước sóng ngắn, về phía mắt bạn." },
    },
    relatedSlugs: ["why-is-the-ocean-blue", "aurora-lights", "how-airplanes-stay-up"],
    widgetId: "sky-scattering",
    prompts: {
      en: ["What color is the sky right now, and what color is the sun?", "Where do you think the blue light is coming from?", "What might change at sunset?"],
      vi: ["Bây giờ trời màu gì, còn Mặt Trời màu gì?", "Con nghĩ ánh xanh đang đến từ đâu?", "Đến lúc hoàng hôn, điều gì có thể thay đổi?"],
    },
    en: {
      kidsQ: "If sunlight is white, why does the sky look blue?",
      explorerQ: "Which wavelengths does air scatter most strongly?",
      adultQ: "Why can sunset look red while noon looks blue?",
      deepQ: "Why is the real sky spectrum not a pure 1/λ^4 curve?",
      open: ["How do mixed aerosols shift sky color over cities from day to day?", "How much of twilight blue comes from ozone versus scattering?", "How do exoplanet atmospheres with different gases color their skies?"],
      kidsTry: tryAtHome("Flashlight sky in a glass", ["A clear glass of water", "A flashlight", "A drop of milk"], ["Shine the flashlight through the plain water and look from the side.", "Add one drop of milk, stir, and shine again. The beam looks bluish from the side and warmer from the far end."]),
      explorerTry: tryAtHome("Compare short and long light paths", ["A flashlight", "A glass of milky water"], ["Shine straight through a short path of milky water.", "Shine along a longer path and notice the transmitted light warming toward orange."]),
    },
    vi: {
      kidsQ: "Ánh nắng màu trắng, vậy sao trời lại xanh?",
      explorerQ: "Không khí tán xạ bước sóng nào mạnh nhất?",
      adultQ: "Vì sao hoàng hôn đỏ trong khi buổi trưa trời xanh?",
      deepQ: "Vì sao quang phổ của bầu trời thật không theo đúng đường cong 1/λ^4?",
      open: ["Nhiều loại sol khí trộn lẫn làm màu trời thành phố thay đổi từng ngày ra sao?", "Bao nhiêu phần màu xanh chạng vạng đến từ ozone, bao nhiêu từ tán xạ?", "Ở những ngoại hành tinh có khí quyển khác ta, bầu trời sẽ mang màu gì?"],
      kidsTry: tryAtHome("Bầu trời trong ly nước", ["Một ly nước trong", "Một đèn pin", "Một giọt sữa"], ["Chiếu đèn pin xuyên qua ly nước và nhìn từ bên cạnh.", "Nhỏ một giọt sữa, khuấy đều, rồi chiếu lại. Nhìn từ bên cạnh, chùm sáng hơi xanh. Nhìn từ đầu bên kia, nó ngả vàng cam hơn."]),
      explorerTry: tryAtHome("So sánh đường đi ngắn và dài", ["Một đèn pin", "Một ly nước pha sữa"], ["Chiếu thẳng qua đoạn nước sữa ngắn.", "Chiếu qua đoạn dài hơn và để ý ánh sáng lọt qua ngả dần sang màu cam."]),
    },
  }),
  "how-airplanes-stay-up": pack({
    vocabulary: [
      vocab("lift", "lift", "lực nâng", "The upward force from air moving around a wing.", "Lực hướng lên do không khí chảy quanh cánh."),
      vocab("airfoil", "airfoil", "biên dạng cánh", "The curved wing shape that turns airflow and creates lift.", "Hình cánh cong làm đổi hướng dòng khí và tạo lực nâng."),
      vocab("drag", "drag", "lực cản", "The backward force of air resisting the plane.", "Lực ngược chiều chuyển động khi không khí cản máy bay."),
    ],
    myth: {
      en: { myth: "Planes fly only because the wing top is longer, so air must meet at the back.", reality: "Lift comes from the wing turning air downward and creating a pressure difference. Equal transit time is not required." },
      vi: { myth: "Máy bay bay được chỉ vì mặt trên cánh dài hơn, nên hai luồng khí phải gặp lại nhau ở mép sau.", reality: "Lực nâng sinh ra khi cánh hướng không khí xuống dưới và tạo chênh lệch áp suất. Hai luồng khí không cần gặp lại nhau cùng lúc." },
    },
    prediction: {
      en: { question: "What mainly keeps a plane in the air?", choices: ["Hot air inside the cabin", "Wings turning airflow to make lift", "Engines pushing straight up"], correctIndex: 1, explanation: "Wings redirect air and create a pressure difference that lifts the plane." },
      vi: { question: "Điều gì chủ yếu giữ máy bay trên không?", choices: ["Khí nóng trong cabin", "Cánh đổi hướng dòng khí để tạo lực nâng", "Động cơ đẩy thẳng lên"], correctIndex: 1, explanation: "Cánh đổi hướng không khí và tạo chênh lệch áp suất, nhờ đó nâng được máy bay." },
    },
    relatedSlugs: ["how-do-rockets-launch", "why-the-sky-is-blue", "tardigrades-in-space"],
    prompts: {
      en: ["What happens if you tilt a paper plane's nose up?", "Where does the air go when a wing moves?", "Why do birds change wing shape?"],
      vi: ["Nếu ngẩng mũi máy bay giấy thì chuyện gì xảy ra?", "Khi cánh chuyển động, không khí đi đâu?", "Vì sao chim đổi hình cánh?"],
    },
    en: {
      kidsQ: "How can a heavy plane stay up in the air?",
      explorerQ: "How does a wing create a pressure difference?",
      adultQ: "Why is the equal-transit-time story wrong?",
      deepQ: "How do circulation and downwash explain lift?",
      open: ["How should textbooks teach lift without the equal-transit myth?", "How do flexible bird wings control unsteady lift in gusts?", "What limits electric aircraft climb with today's batteries?"],
      kidsTry: tryAtHome("Paper wing in a breeze", ["A strip of paper", "Your breath"], ["Hold one short end just below your lips, so the strip bends over and droops.", "Blow gently over the top. The drooping end lifts."]),
      explorerTry: tryAtHome("Spoon lift under a tap", ["A metal spoon", "A gentle tap stream"], ["Hold the spoon loosely by the tip.", "Bring the curved back into the stream and feel it pull toward the water."]),
    },
    vi: {
      kidsQ: "Máy bay nặng như thế, làm sao ở được trên trời?",
      explorerQ: "Cánh tạo ra chênh lệch áp suất bằng cách nào?",
      adultQ: "Vì sao nói không khí trên và dưới cánh phải gặp lại cùng lúc là sai?",
      deepQ: "Hoàn lưu và dòng khí dạt xuống giải thích lực nâng thế nào?",
      open: ["Sách giáo khoa nên dạy lực nâng thế nào để tránh hiểu lầm về hai luồng khí gặp lại cùng lúc?", "Khi gặp gió giật, lực nâng thay đổi liên tục. Đôi cánh mềm của chim điều khiển nó ra sao?", "Pin hiện nay hạn chế khả năng bay lên cao của máy bay điện thế nào?"],
      kidsTry: tryAtHome("Cánh giấy trước gió", ["Một dải giấy", "Hơi thở của bạn"], ["Cầm một đầu ngắn ngay dưới môi, để dải giấy cong và rủ xuống.", "Thổi nhẹ qua mặt trên. Đầu giấy đang rủ sẽ nâng lên."]),
      explorerTry: tryAtHome("Thìa bị kéo dưới vòi nước", ["Một thìa kim loại", "Dòng nước vòi nhẹ"], ["Cầm lỏng đầu thìa.", "Đưa mặt cong vào dòng nước và cảm nhận thìa bị kéo về phía nước."]),
    },
  }),
  "time-near-black-holes": pack({
    vocabulary: [
      vocab("gravity", "gravity", "lực hấp dẫn", "The pull between masses. In Einstein's theory it is a curve in spacetime.", "Lực hút giữa các khối lượng. Trong thuyết Einstein đó là độ cong của không-thời gian."),
      vocab("spacetime", "spacetime", "không-thời gian", "Space and time treated as one fabric that mass can bend.", "Không gian và thời gian như một tấm vải mà khối lượng có thể uốn."),
      vocab("event-horizon", "event horizon", "chân trời sự kiện", "The boundary around a black hole beyond which light cannot escape.", "Ranh giới quanh hố đen mà ánh sáng không thoát ra được."),
    ],
    myth: {
      en: { myth: "Time stops for everyone when you look at a black hole.", reality: "A distant observer sees nearby clocks slow. A falling observer's own clock still ticks normally for them." },
      vi: { myth: "Nhìn hố đen thì thời gian dừng với mọi người.", reality: "Người ở xa thấy đồng hồ gần hố đen chậm lại. Người đang rơi vẫn thấy đồng hồ của mình chạy bình thường." },
    },
    prediction: {
      en: { question: "Seen from far away, a clock near a black hole...", choices: ["Ticks faster", "Ticks slower", "Runs backward"], correctIndex: 1, explanation: "Strong gravity slows clocks relative to distant observers." },
      vi: { question: "Nhìn từ xa, đồng hồ gần hố đen...", choices: ["Chạy nhanh hơn", "Chạy chậm hơn", "Chạy ngược"], correctIndex: 1, explanation: "Hấp dẫn mạnh làm đồng hồ chậm lại so với người quan sát ở xa." },
    },
    relatedSlugs: ["how-do-rockets-launch", "the-moon-keeps-one-face", "mid-autumn-moon-tides"],
    prompts: {
      en: ["If your clock slowed, would you feel slow?", "What would a friend far away see?", "Why can light fail to escape?"],
      vi: ["Nếu đồng hồ chậm, con có thấy mình chậm không?", "Bạn ở xa sẽ thấy gì?", "Vì sao ánh sáng có thể không thoát ra?"],
    },
    en: {
      kidsQ: "Why would a clock near a black hole disagree with a distant clock?",
      explorerQ: "How does gravity change the flow of time?",
      adultQ: "What does gravitational time dilation mean for GPS and black holes?",
      deepQ: "How can observers disagree without anyone feeling time stop?",
      open: ["How should we picture a black-hole interior without complete quantum gravity?", "What happens to information that falls past the horizon?", "How can more precise clocks test strong-field gravity?"],
      kidsTry: tryAtHome("Watch a spinning coin", ["A coin"], ["Spin the coin and watch from close up.", "Step back. You still see the spin, but details get harder to follow."]),
      explorerTry: tryAtHome("Compare two timers", ["Two phone timers"], ["Start both timers together.", "Carry one timer to another room and compare. Everyday clocks match, which is why black-hole differences feel surprising."]),
    },
    vi: {
      kidsQ: "Vì sao đồng hồ gần hố đen lệch với đồng hồ ở xa?",
      explorerQ: "Hấp dẫn đổi dòng thời gian thế nào?",
      adultQ: "Giãn thời gian hấp dẫn nghĩa là gì với GPS và hố đen?",
      deepQ: "Vì sao người quan sát bất đồng mà không ai thấy thời gian dừng?",
      open: ["Làm sao hình dung bên trong hố đen khi chưa có thuyết hấp dẫn lượng tử đầy đủ?", "Thông tin rơi qua chân trời sự kiện thì đi đâu?", "Đồng hồ chính xác hơn kiểm tra hấp dẫn trường mạnh thế nào?"],
      kidsTry: tryAtHome("Xem đồng xu quay", ["Một đồng xu"], ["Quay đồng xu và nhìn gần.", "Lùi ra xa. Vẫn thấy nó quay, nhưng chi tiết khó theo dõi hơn."]),
      explorerTry: tryAtHome("So hai đồng hồ bấm giờ", ["Hai đồng hồ trên điện thoại"], ["Bấm hai đồng hồ cùng lúc.", "Mang một máy sang phòng khác rồi so. Đồng hồ đời thường khớp nhau, nên khác biệt gần hố đen mới gây bất ngờ."]),
    },
  }),
  "the-moon-keeps-one-face": pack({
    vocabulary: [
      vocab("tidal-locking", "tidal locking", "khóa thủy triều", "A spin that matches the orbit, so one face stays toward the partner.", "Vòng quay khớp với quỹ đạo, nên một mặt luôn hướng về bạn đồng hành."),
      vocab("orbit", "orbit", "quỹ đạo", "The path one body follows around another.", "Đường đi của một thiên thể quanh thiên thể khác."),
      vocab("gravity", "gravity", "lực hấp dẫn", "The pull that raised tides in the young Moon and slowed its spin.", "Lực hút đã tạo thủy triều trên Mặt Trăng thuở còn trẻ và làm chậm vòng quay."),
    ],
    myth: {
      en: { myth: "The far side of the Moon is always dark.", reality: "The far side gets two weeks of sunlight each orbit. We simply cannot see it from Earth." },
      vi: { myth: "Mặt xa của Mặt Trăng luôn tối.", reality: "Mặt xa vẫn nhận khoảng hai tuần ánh nắng mỗi vòng. Từ Trái Đất ta chỉ không nhìn thấy mặt đó." },
    },
    prediction: {
      en: { question: "Why do we see only one face of the Moon?", choices: ["The Moon never spins", "It spins once per orbit", "The far side is always dark"], correctIndex: 1, explanation: "Tidal locking matches rotation period to orbital period." },
      vi: { question: "Vì sao ta chỉ thấy một mặt Mặt Trăng?", choices: ["Mặt Trăng không quay", "Nó quay một vòng mỗi quỹ đạo", "Mặt xa luôn tối"], correctIndex: 1, explanation: "Khóa thủy triều khớp chu kỳ quay với chu kỳ quỹ đạo." },
    },
    relatedSlugs: ["mid-autumn-moon-tides", "why-do-earthquakes-happen", "how-do-rockets-launch"],
    prompts: {
      en: ["If the Moon spins, why does one face stay toward us?", "Does the far side get sunlight?", "How is a month tied to the Moon?"],
      vi: ["Nếu Mặt Trăng quay, vì sao một mặt vẫn hướng về ta?", "Mặt xa có nhận ánh nắng không?", "Tháng liên quan Mặt Trăng thế nào?"],
    },
    en: {
      kidsQ: "Does the Moon spin, and if so why do we see one face?",
      explorerQ: "How did tides lock the Moon's spin?",
      adultQ: "Why is the far side hidden but not forever dark?",
      deepQ: "How does spin-orbit resonance settle after tidal evolution?",
      open: ["How quickly did the early Moon lose spin energy?", "Why do some moons lock into other resonances?", "How do tides reshape icy moons around giant planets?"],
      kidsTry: tryAtHome("Walk a circle while facing a lamp", ["A lamp in the middle of a room"], ["Put a lamp in the center.", "Walk a circle while always facing the lamp. You turn once each lap, like the Moon."]),
      explorerTry: tryAtHome("Coin orbit with one face inward", ["A coin", "A cup"], ["Put a cup in the center. Make a small mark on the edge of the coin.", "Slide the coin around the cup while keeping the mark pointed at the cup."]),
    },
    vi: {
      kidsQ: "Mặt Trăng có quay không, và vì sao ta chỉ thấy một mặt?",
      explorerQ: "Thủy triều khóa vòng quay Mặt Trăng thế nào?",
      adultQ: "Vì sao mặt xa bị khuất nhưng không tối mãi?",
      deepQ: "Cộng hưởng quay-quỹ đạo ổn định sau tiến hóa thủy triều ra sao?",
      open: ["Mặt Trăng sơ khai mất năng lượng quay nhanh đến mức nào?", "Vì sao một số vệ tinh khóa vào cộng hưởng khác?", "Thủy triều nắn vệ tinh băng quanh hành tinh khổng lồ thế nào?"],
      kidsTry: tryAtHome("Đi vòng quanh đèn và luôn nhìn đèn", ["Một đèn ở giữa phòng"], ["Đặt đèn ở giữa.", "Đi một vòng và luôn quay mặt về đèn. Mỗi vòng bạn cũng xoay một vòng, giống Mặt Trăng."]),
      explorerTry: tryAtHome("Đồng xu quay quanh cốc", ["Một đồng xu", "Một cái cốc"], ["Đặt cốc ở giữa. Đánh một dấu nhỏ ở mép đồng xu.", "Trượt đồng xu quanh cốc và luôn giữ cho dấu ấy hướng về cốc."]),
    },
  }),
  "octopus-rna-and-color": pack({
    vocabulary: [
      vocab("chromatophore", "chromatophore", "tế bào sắc tố", "A skin cell with a pigment sac that can stretch open or squeeze shut.", "Tế bào da có túi sắc tố có thể giãn ra hoặc co lại."),
      vocab("rna", "RNA", "RNA", "A working copy of genetic instructions that cells use to make proteins.", "Bản sao làm việc của chỉ dẫn di truyền mà tế bào dùng để tạo protein."),
      vocab("camouflage", "camouflage", "ngụy trang", "A change in color or pattern that helps an animal blend in.", "Sự đổi màu hoặc hoa văn giúp con vật hòa vào nền."),
    ],
    myth: {
      en: { myth: "Octopuses change color only by painting their skin.", reality: "Muscles stretch pigment sacs, and other cells reflect light. The change is mechanical and fast." },
      vi: { myth: "Bạch tuộc đổi màu chỉ bằng cách sơn da.", reality: "Cơ kéo túi sắc tố, và tế bào khác phản chiếu ánh sáng. Sự đổi màu là cơ học và rất nhanh." },
    },
    prediction: {
      en: { question: "What lets an octopus change color quickly?", choices: ["Fur", "Chromatophores", "Scales"], correctIndex: 1, explanation: "Chromatophores expand and shrink pigment sacs." },
      vi: { question: "Điều gì giúp bạch tuộc đổi màu nhanh?", choices: ["Lông", "Tế bào sắc tố", "Vảy"], correctIndex: 1, explanation: "Tế bào sắc tố giãn và co túi màu." },
    },
    relatedSlugs: ["glowing-oceans", "why-is-the-ocean-blue", "vaccines-train-immunity"],
    prompts: {
      en: ["How could skin work like a costume?", "Why might cold water need different nerve proteins?", "What would you hide from if you lived on a reef?"],
      vi: ["Da có thể hoạt động như bộ đồ hóa trang thế nào?", "Vì sao nước lạnh cần protein thần kinh khác?", "Nếu sống trên rạn san hô, con sẽ trốn ai?"],
    },
    en: {
      kidsQ: "How can an octopus vanish against a rock?",
      explorerQ: "How do chromatophores and RNA editing help an octopus?",
      adultQ: "Why is octopus RNA editing unusual among animals?",
      deepQ: "How do ADAR edits recode proteins without changing DNA?",
      open: ["How many octopus RNA sites are edited in the wild versus the lab?", "How do skin circuits choose a pattern in a split second?", "Can cephalopod edits inspire new RNA medicines?"],
      kidsTry: tryAtHome("Stretch a balloon pigment bag", ["A balloon", "A marker"], ["Draw dots on a limp balloon.", "Blow it up. The dots spread, like pigment sacs opening."]),
      explorerTry: tryAtHome("Mirror flash with foil", ["Aluminum foil", "A flashlight"], ["Crumple foil, then flatten part of it.", "Shine a light. Flat foil reflects more, like iridescent octopus cells."]),
    },
    vi: {
      kidsQ: "Bạch tuộc biến mất trên tảng đá bằng cách nào?",
      explorerQ: "Tế bào sắc tố và sửa RNA giúp bạch tuộc ra sao?",
      adultQ: "Vì sao sửa RNA ở bạch tuộc là chuyện hiếm ở động vật?",
      deepQ: "ADAR mã hóa lại protein mà không đổi DNA thế nào?",
      open: ["Ngoài tự nhiên, bao nhiêu vị trí RNA bạch tuộc được sửa so với phòng thí nghiệm?", "Mạch da chọn hoa văn trong tích tắc thế nào?", "Sửa RNA của chân đầu có gợi ý thuốc RNA mới không?"],
      kidsTry: tryAtHome("Kéo túi màu bằng bóng bay", ["Một quả bóng bay", "Một cây bút lông"], ["Vẽ chấm lên bóng chưa thổi.", "Thổi bóng. Các chấm giãn ra, giống túi sắc tố mở."]),
      explorerTry: tryAtHome("Giấy bạc phản chiếu đèn", ["Giấy nhôm", "Một đèn pin"], ["Vo giấy bạc, rồi vuốt phẳng một phần.", "Chiếu đèn. Phần phẳng phản chiếu mạnh hơn, giống tế bào óng ánh của bạch tuộc."]),
    },
  }),
  "tardigrades-in-space": pack({
    vocabulary: [
      vocab("tardigrade", "tardigrade", "gấu nước", "A microscopic animal that can dry into a tun and wait.", "Động vật siêu nhỏ có thể khô thành hạt tun và chờ nước trở lại."),
      vocab("tun", "tun", "tun", "The shriveled, dried state of a tardigrade.", "Trạng thái co rút, khô của gấu nước."),
      vocab("vacuum", "vacuum", "chân không", "A space with almost no air, like much of outer space.", "Khoảng gần như không có không khí, giống phần lớn vũ trụ."),
    ],
    myth: {
      en: { myth: "Tardigrades are immortal and cannot be harmed.", reality: "They survive extremes by drying into a tun. Active tardigrades can still be killed by ordinary hazards." },
      vi: { myth: "Gấu nước bất tử và không bị hại.", reality: "Chúng chịu cực hạn bằng cách khô thành tun. Gấu nước đang hoạt động vẫn có thể chết vì nguy hiểm thông thường." },
    },
    prediction: {
      en: { question: "How do tardigrades survive drying out?", choices: ["They grow thicker fur", "They form a tun", "They turn into plants"], correctIndex: 1, explanation: "A tun is a dried, paused body that can revive when water returns." },
      vi: { question: "Gấu nước sống sót khi khô bằng cách nào?", choices: ["Mọc lông dày hơn", "Tạo thành tun", "Biến thành cây"], correctIndex: 1, explanation: "Tun là cơ thể khô, tạm dừng, có thể hồi khi nước trở lại." },
    },
    relatedSlugs: ["how-do-rockets-launch", "vaccines-train-immunity", "why-we-dream"],
    prompts: {
      en: ["What happens to a raisin when it dries, and how is a tun similar?", "Where on Earth might moss hide tardigrades?", "Why is space hard for most animals?"],
      vi: ["Nho khô lại thì sao, và tun giống chỗ nào?", "Trên Trái Đất, rêu có thể giấu gấu nước ở đâu?", "Vì sao vũ trụ khó sống với hầu hết động vật?"],
    },
    en: {
      kidsQ: "How can a tiny water bear wait out a dry spell?",
      explorerQ: "What is a tun, and what extremes can it survive?",
      adultQ: "How do anhydrobiosis and protective proteins help tardigrades?",
      deepQ: "What did orbital exposure experiments actually show?",
      open: ["Which molecules protect DNA during drying and radiation?", "How long can a tun remain viable in nature?", "Could tardigrade proteins help preserve vaccines without a cold chain?"],
      kidsTry: tryAtHome("Raisin to grape in water", ["A raisin", "A cup of water"], ["Look at a dry raisin.", "Soak it. It plumps up, a kitchen picture of rehydration."]),
      explorerTry: tryAtHome("Salt and sugar dry fruit", ["Apple slices", "Salt or sugar"], ["Leave one apple slice in air.", "Cover another with salt or sugar and watch water leave the fruit."]),
    },
    vi: {
      kidsQ: "Gấu nước nhỏ xíu chờ qua mùa khô thế nào?",
      explorerQ: "Tun là gì, và nó chịu được cực hạn nào?",
      adultQ: "Anhydrobiosis và protein bảo vệ giúp gấu nước ra sao?",
      deepQ: "Thí nghiệm phơi ngoài quỹ đạo thật sự cho thấy điều gì?",
      open: ["Phân tử nào bảo vệ DNA khi khô và khi bị bức xạ?", "Tun sống được bao lâu ngoài tự nhiên?", "Protein gấu nước có giúp bảo quản vắc xin không cần dây chuyền lạnh không?"],
      kidsTry: tryAtHome("Nho khô gặp nước", ["Một quả nho khô", "Một cốc nước"], ["Nhìn quả nho khô.", "Ngâm nước. Quả căng lại, giống như gấu nước khi gặp nước trở lại."]),
      explorerTry: tryAtHome("Muối và đường làm khô trái cây", ["Lát táo", "Muối hoặc đường"], ["Để một lát táo ngoài không khí.", "Phủ lát kia bằng muối hoặc đường và xem nước rời khỏi quả."]),
    },
  }),
  "glowing-oceans": pack({
    vocabulary: [
      vocab("bioluminescence", "bioluminescence", "phát quang sinh học", "Living light made by a chemical reaction inside an organism.", "Ánh sáng do phản ứng hóa học bên trong cơ thể sinh vật tạo ra."),
      vocab("plankton", "plankton", "sinh vật phù du", "Tiny drifters in water, some of which flash when disturbed.", "Những sinh vật nhỏ trôi theo dòng nước. Một số loài lóe sáng khi nước bị khuấy động."),
      vocab("luciferin", "luciferin", "luciferin", "A light-making molecule used in many glowing creatures.", "Phân tử giúp nhiều loài sinh vật phát ra ánh sáng."),
    ],
    myth: {
      en: { myth: "Glowing waves are moonlight trapped in the water.", reality: "The flash is chemical light from living plankton or other organisms, not stored moonlight." },
      vi: { myth: "Sóng phát sáng vì ánh trăng bị giữ lại trong nước.", reality: "Tia lóe là ánh sáng do sinh vật phù du hoặc sinh vật khác tạo ra bằng phản ứng hóa học, không phải ánh trăng giữ lại." },
    },
    prediction: {
      en: { question: "What often makes night waves sparkle?", choices: ["Moon dust", "Glowing plankton", "Hot sand"], correctIndex: 1, explanation: "Disturbed dinoflagellates and other plankton can flash with bioluminescence." },
      vi: { question: "Điều gì thường làm sóng biển lấp lánh ban đêm?", choices: ["Bụi mặt trăng", "Sinh vật phù du phát sáng", "Cát nóng"], correctIndex: 1, explanation: "Tảo hai roi và những sinh vật phù du khác có thể lóe sáng khi nước bị khuấy động." },
    },
    relatedSlugs: ["why-is-the-ocean-blue", "octopus-rna-and-color", "mekong-delta-floods"],
    prompts: {
      en: ["Have you seen a firefly? How is ocean glow similar?", "Why might a flash scare a tiny predator?", "Where in Vietnam could plankton bloom?"],
      vi: ["Con đã thấy đom đóm chưa? Biển phát sáng giống đom đóm ở điểm nào?", "Vì sao tia lóe có thể làm kẻ săn mồi nhỏ giật mình?", "Ở Việt Nam, sinh vật phù du có thể sinh sôi dày đặc ở đâu?"],
    },
    en: {
      kidsQ: "Why can a night wave sparkle blue?",
      explorerQ: "How do living cells make light without fire?",
      adultQ: "What chemistry and ecology sit behind glowing bays?",
      deepQ: "How do luciferin reactions and plankton blooms interact?",
      open: ["What triggers some blooms and not others?", "How does coastal light pollution change glowing displays?", "Can marine luciferases become safer classroom sensors?"],
      kidsTry: tryAtHome("Glow stick chemistry, not fire", ["A glow stick"], ["Bend the glow stick to mix the liquids. Never cut it or bite it.", "See light without heat. Living glow is also chemical light."]),
      explorerTry: tryAtHome("Make tonic water glow", ["A clear glass of tonic water", "A UV flashlight (blacklight)", "An adult helper"], ["With an adult, shine the UV light on the tonic water in a dim room. Never point it at anyone's eyes.", "Quinine can glow blue. It is not plankton, but it shows light from molecules."]),
    },
    vi: {
      kidsQ: "Vì sao sóng biển ban đêm có thể lấp lánh ánh xanh?",
      explorerQ: "Làm sao tế bào sống phát sáng được mà không cần lửa?",
      adultQ: "Phản ứng hóa học và quan hệ sinh thái nào đứng sau những vịnh phát sáng?",
      deepQ: "Phản ứng luciferin và các đợt tảo nở hoa liên quan với nhau ra sao?",
      open: ["Vì sao có lúc tảo nở hoa, có lúc thì không?", "Ô nhiễm ánh sáng ven bờ làm thay đổi cảnh biển phát sáng thế nào?", "Luciferase từ sinh vật biển có thể dùng làm cảm biến an toàn hơn cho lớp học không?"],
      kidsTry: tryAtHome("Que phát sáng, không phải lửa", ["Một que phát sáng"], ["Bẻ cong que để các chất lỏng bên trong trộn vào nhau. Đừng cắt hay cắn que nhé.", "Que sáng lên mà không nóng. Sinh vật phát sáng cũng nhờ phản ứng hóa học."]),
      explorerTry: tryAtHome("Làm nước tonic phát sáng", ["Một ly trong đựng nước tonic", "Một đèn pin tia cực tím (UV)", "Một người lớn giúp đỡ"], ["Cùng người lớn chiếu đèn UV vào nước tonic trong phòng tối. Đừng bao giờ chiếu đèn vào mắt ai.", "Chất quinine trong nước tonic có thể phát sáng xanh lam. Đó không phải sinh vật phù du, nhưng cho thấy các phân tử có thể phát sáng."]),
    },
  }),
  "aurora-lights": pack({
    vocabulary: [
      vocab("aurora", "aurora", "cực quang", "Glowing curtains of light near Earth's magnetic poles.", "Những tấm màn sáng gần cực từ của Trái Đất."),
      vocab("solar-wind", "solar wind", "gió mặt trời", "A stream of charged particles flowing out from the Sun.", "Dòng hạt mang điện thổi ra từ Mặt Trời."),
      vocab("magnetic-field", "magnetic field", "từ trường", "Earth's magnetic shield that steers solar particles toward the poles.", "Vùng có lực từ quanh Trái Đất, như một lá chắn dẫn các hạt từ Mặt Trời về phía hai cực."),
    ],
    myth: {
      en: { myth: "Auroras are reflections of polar ice.", reality: "Solar particles hit oxygen and nitrogen high in the air and make those gases glow." },
      vi: { myth: "Cực quang là ánh sáng phản chiếu từ băng ở hai cực.", reality: "Các hạt từ Mặt Trời va vào oxy và nitơ trên cao, làm những khí đó phát sáng." },
    },
    prediction: {
      en: { question: "What starts the northern lights?", choices: ["Ice mirrors", "Particles from the Sun hitting air", "City lights"], correctIndex: 1, explanation: "Solar particles guided by Earth's magnetic field make atmospheric gases glow." },
      vi: { question: "Cực quang phương Bắc bắt đầu từ đâu?", choices: ["Những tấm gương băng", "Hạt từ Mặt Trời va vào không khí", "Đèn thành phố"], correctIndex: 1, explanation: "Từ trường Trái Đất dẫn các hạt từ Mặt Trời tới, và chúng làm không khí phát sáng." },
    },
    relatedSlugs: ["why-the-sky-is-blue", "how-do-rockets-launch", "time-near-black-holes"],
    prompts: {
      en: ["What colors have you seen in photos of auroras?", "Why would lights gather near the poles?", "How is a neon sign a little like glowing air?"],
      vi: ["Con đã thấy màu gì trong ảnh cực quang?", "Vì sao ánh sáng tụ gần hai cực?", "Đèn neon giống không khí phát sáng ở điểm nào?"],
    },
    en: {
      kidsQ: "How can the night sky wear green curtains?",
      explorerQ: "How do solar wind and Earth's magnetism paint auroras?",
      adultQ: "Why do auroras favor polar skies and certain colors?",
      deepQ: "How does magnetosphere coupling set auroral spectra?",
      open: ["How well can we forecast aurora strength from solar storms?", "Why do some storms make red auroras visible far from the poles?", "How do other planets with magnetic fields make their own auroras?"],
      kidsTry: tryAtHome("Iron filings and a magnet", ["A magnet", "Iron filings or a compass"], ["With a grown-up, place a magnet under a sheet of paper. Keep magnets and filings away from mouths and eyes.", "Sprinkle filings or move a compass and see the invisible field lines."]),
      explorerTry: tryAtHome("Static balloon and hair", ["A balloon", "Clean dry hair"], ["Rub the balloon on hair.", "Bring it close and see hair lift, a household hint of electric forces."]),
    },
    vi: {
      kidsQ: "Vì sao bầu trời đêm khoác được tấm rèm xanh lục?",
      explorerQ: "Gió mặt trời và từ trường Trái Đất vẽ nên cực quang ra sao?",
      adultQ: "Vì sao cực quang hay xuất hiện ở vùng cực và chỉ có một số màu nhất định?",
      deepQ: "Tương tác giữa từ quyển và tầng điện ly quyết định quang phổ cực quang thế nào?",
      open: ["Từ bão mặt trời, ta dự báo độ mạnh của cực quang chính xác đến đâu?", "Vì sao có những cơn bão làm cực quang đỏ xuất hiện ở nơi xa hai cực?", "Các hành tinh khác có từ trường tạo ra cực quang của riêng mình thế nào?"],
      kidsTry: tryAtHome("Mạt sắt và nam châm", ["Một nam châm", "Mạt sắt hoặc la bàn"], ["Cùng người lớn đặt nam châm dưới một tờ giấy. Đừng để nam châm và mạt sắt dính vào miệng hay mắt.", "Rắc mạt sắt lên giấy hoặc đưa la bàn lại gần để thấy những đường sức từ vô hình."]),
      explorerTry: tryAtHome("Bóng bay tĩnh điện và tóc", ["Một quả bóng bay", "Tóc khô sạch"], ["Cọ quả bóng lên tóc.", "Đưa bóng lại gần và xem tóc dựng lên. Đó là lực điện ngay trong nhà bạn."]),
    },
  }),
  "great-pyramid": pack({
    vocabulary: [
      vocab("limestone", "limestone", "đá vôi", "A building stone cut near Giza for most of the pyramid.", "Loại đá được khai thác gần Giza để xây phần lớn kim tự tháp."),
      vocab("ramp", "ramp", "đường dốc", "A sloping path that helped workers raise heavy blocks.", "Lối đi nghiêng giúp thợ đưa các khối đá nặng lên cao."),
      vocab("sledge", "sledge", "xe trượt", "A wooden sled used to drag stone, perhaps over wet sand.", "Tấm trượt bằng gỗ dùng để kéo đá, có thể trên cát ướt."),
    ],
    myth: {
      en: { myth: "The Great Pyramid was built by magic or visitors from space.", reality: "Archaeology shows quarries, tools, worker villages, ramps, and Nile transport. It was a huge human project." },
      vi: { myth: "Kim tự tháp lớn được xây bằng phép thuật hoặc người ngoài hành tinh.", reality: "Các nhà khảo cổ đã tìm thấy mỏ đá, dụng cụ, làng thợ, dấu vết đường dốc và bằng chứng chở đá trên sông Nile. Đó là công trình khổng lồ do con người làm nên." },
    },
    prediction: {
      en: { question: "How were pyramid stones most likely moved?", choices: ["Anti-gravity machines", "Sledges, boats, and ramps", "They grew from seeds"], correctIndex: 1, explanation: "Evidence points to organized labor, sledges, river transport, and ramps." },
      vi: { question: "Người xưa nhiều khả năng đã chuyển đá xây kim tự tháp bằng gì?", choices: ["Máy phản trọng lực", "Xe trượt, thuyền và đường dốc", "Đá mọc từ hạt"], correctIndex: 1, explanation: "Bằng chứng cho thấy người xưa làm việc có tổ chức, dùng xe trượt, thuyền trên sông và đường dốc." },
    },
    relatedSlugs: ["roman-concrete", "tet-lunar-calendar", "pho-broth-chemistry"],
    prompts: {
      en: ["How would you move a heavy box without a crane?", "Why would a river help a building site?", "What jobs besides lifting stone would workers need?"],
      vi: ["Nếu không có cần cẩu, con sẽ chuyển một chiếc hộp nặng bằng cách nào?", "Vì sao có dòng sông ở gần lại tiện cho công trường?", "Ngoài kéo đá, thợ còn cần những việc gì?"],
    },
    en: {
      kidsQ: "How did people raise millions of stone blocks?",
      explorerQ: "What tools and routes built Khufu's pyramid?",
      adultQ: "What logistics made Giza possible?",
      deepQ: "Which ramp ideas fit the survey and quarry evidence?",
      open: ["Which ramp layout best matches remaining archaeology?", "How many workers were seasonal versus permanent?", "How precise were the surveying methods, and how do we know?"],
      kidsTry: tryAtHome("Drag a box over dry and damp sand", ["A small flat box with a few stones inside", "String", "A tray of dry sand", "A little water"], ["Tie the string to the box and pull it over the dry sand. Watch the sand pile up in front.", "Mix in a little water until the sand is damp and firm, press it flat, and pull again. Too much water makes it hard again."]),
      explorerTry: tryAtHome("Ramp versus lift", ["A toy car or block", "A board"], ["Lift the block straight up.", "Roll or slide it up a board ramp and compare the effort."]),
    },
    vi: {
      kidsQ: "Người xưa nâng hàng triệu khối đá lên cao bằng cách nào?",
      explorerQ: "Thợ đã dùng dụng cụ nào và đường nào để xây kim tự tháp Khufu?",
      adultQ: "Cách tổ chức và tiếp tế nào đã giúp xây được kim tự tháp Giza?",
      deepQ: "Ý tưởng đường dốc nào khớp với bằng chứng từ đo đạc và mỏ đá?",
      open: ["Kiểu đường dốc nào khớp nhất với những dấu tích còn lại?", "Có bao nhiêu thợ làm theo mùa, bao nhiêu thợ làm quanh năm?", "Người xưa đo đạc chính xác đến đâu, và nhờ đâu ta biết điều đó?"],
      kidsTry: tryAtHome("Kéo hộp trên cát khô và cát ẩm", ["Một hộp nhỏ đáy phẳng, bên trong có vài viên đá", "Sợi dây", "Một khay cát khô", "Một ít nước"], ["Buộc dây vào hộp rồi kéo trên cát khô. Xem cát dồn đống phía trước.", "Trộn một ít nước cho cát ẩm và chắc, ấn phẳng rồi kéo lại. Nhiều nước quá thì kéo lại nặng."]),
      explorerTry: tryAtHome("Kéo lên dốc hay nhấc thẳng?", ["Một xe đồ chơi hoặc khối gỗ", "Một tấm ván"], ["Nhấc khối thẳng lên.", "Lăn hoặc đẩy nó lên tấm ván dốc. Cách nào nhẹ tay hơn?"]),
    },
  }),
  "roman-concrete": pack({
    vocabulary: [
      vocab("pozzolan", "pozzolan", "puzolan", "Volcanic ash that reacts with lime to make a durable binder.", "Tro núi lửa phản ứng với vôi để tạo chất kết dính bền."),
      vocab("lime", "lime", "vôi", "A binder made by heating limestone, used in Roman mortar.", "Chất kết dính làm bằng cách nung đá vôi, dùng trong vữa La Mã."),
      vocab("self-healing", "self-healing", "tự lành", "Crack filling when water helps new minerals grow in the mix.", "Vết nứt được lấp khi nước giúp khoáng mới mọc trong hỗn hợp."),
    ],
    myth: {
      en: { myth: "Roman concrete lasts because it is harder than any modern mix.", reality: "Some modern concretes are stronger at first. Roman harbor concrete endures because seawater and ash minerals can heal cracks." },
      vi: { myth: "Bê tông La Mã bền vì cứng hơn mọi hỗn hợp hiện đại.", reality: "Một số bê tông hiện đại lúc đầu chắc hơn. Bê tông cảng La Mã bền vì nước biển và khoáng từ tro có thể lấp vết nứt." },
    },
    prediction: {
      en: { question: "What helped some Roman concrete last?", choices: ["Plastic fibers", "Volcanic ash and lime", "Steel bars"], correctIndex: 1, explanation: "Pozzolanic ash and lime made a binder that can keep reacting, even in seawater." },
      vi: { question: "Điều gì giúp một số bê tông La Mã bền?", choices: ["Sợi nhựa", "Tro núi lửa và vôi", "Thanh thép"], correctIndex: 1, explanation: "Tro puzolan và vôi tạo chất kết dính còn phản ứng tiếp, kể cả trong nước biển." },
    },
    relatedSlugs: ["great-pyramid", "pho-broth-chemistry", "mekong-delta-floods"],
    prompts: {
      en: ["What happens to a sandcastle when waves hit?", "Why might seawater help some old harbors?", "Where have you seen cracked modern concrete?"],
      vi: ["Lâu đài cát gặp sóng thì sao?", "Vì sao nước biển có thể giúp một số cảng cổ?", "Con đã thấy bê tông hiện đại nứt ở đâu?"],
    },
    en: {
      kidsQ: "Why are some Roman harbors still standing?",
      explorerQ: "How can water help Roman concrete heal?",
      adultQ: "Why is durability not the same as early strength?",
      deepQ: "Which minerals grow inside Roman marine concrete?",
      open: ["Can modern mixes copy Roman self-healing without losing early strength?", "How do lime clasts start crack filling after centuries?", "Which ancient recipes used local ash outside Italy?"],
      kidsTry: tryAtHome("Grow crystals in a dish", ["Salt", "Warm tap water", "A wide dish"], ["With a grown-up, stir salt into warm water until no more will dissolve. Pour a thin layer into the dish.", "Leave it for a few days and watch crystals grow as the water dries. Minerals in concrete can also grow into gaps."]),
      explorerTry: tryAtHome("Can crystals glue sand together?", ["Clean sand", "Salt", "Water", "Two small paper cups"], ["Dampen one cup of sand with plain water and the other with very salty water. Press both down, then tip them out like sandcastles.", "Let them dry for a few days, then press each one gently. Salt crystals should hold the salty one together better. Concrete uses other minerals, but they also lock grains together."]),
    },
    vi: {
      kidsQ: "Vì sao một số cảng La Mã vẫn đứng vững?",
      explorerQ: "Nước giúp bê tông La Mã lành vết nứt thế nào?",
      adultQ: "Vì sao bền lâu không giống với chắc sớm lúc mới đổ?",
      deepQ: "Khoáng nào mọc bên trong bê tông biển La Mã?",
      open: ["Bê tông hiện đại có thể tự lành như bê tông La Mã mà vẫn chắc sớm không?", "Hạt vôi khởi động lấp nứt sau hàng thế kỷ thế nào?", "Công thức cổ nào dùng tro địa phương ngoài Italy?"],
      kidsTry: tryAtHome("Nuôi tinh thể trong đĩa", ["Muối", "Nước ấm từ vòi", "Một cái đĩa rộng"], ["Cùng người lớn khuấy muối vào nước ấm đến khi muối không tan thêm nữa. Rót một lớp mỏng ra đĩa.", "Để vài ngày và xem tinh thể mọc khi nước cạn dần. Khoáng trong bê tông cũng có thể mọc vào khe nứt."]),
      explorerTry: tryAtHome("Tinh thể có dán được cát không?", ["Cát sạch", "Muối", "Nước", "Hai cốc giấy nhỏ"], ["Làm ẩm một cốc cát bằng nước thường, cốc kia bằng nước thật mặn. Nén chặt rồi úp ra như lâu đài cát.", "Để khô vài ngày rồi ấn nhẹ từng khối. Khối cát mặn thường chắc hơn vì tinh thể muối giữ các hạt cát lại. Bê tông dùng khoáng khác, nhưng chúng cũng gắn các hạt với nhau."]),
    },
  }),
  "why-we-dream": pack({
    vocabulary: [
      vocab("rem", "REM sleep", "giấc ngủ REM", "A sleep stage with rapid eye movements, when vivid dreams are common.", "Giai đoạn ngủ mà mắt chuyển động nhanh, cũng là lúc hay có những giấc mơ sống động."),
      vocab("memory", "memory", "ký ức", "Dreams may help the brain sort and store the day's experiences.", "Giấc mơ có thể giúp não sắp xếp và lưu lại những trải nghiệm trong ngày."),
      vocab("neuron", "neuron", "nơ-ron", "A nerve cell that carries signals in the brain.", "Tế bào thần kinh mang tín hiệu trong não."),
    ],
    myth: {
      en: { myth: "Dreams happen only for a split second when you wake.", reality: "Dreams unfold during sleep, especially REM, and can last many minutes." },
      vi: { myth: "Giấc mơ chỉ xảy ra trong tích tắc lúc thức dậy.", reality: "Giấc mơ diễn ra trong lúc ngủ, nhất là REM, và có thể kéo dài nhiều phút." },
    },
    prediction: {
      en: { question: "When are vivid dreams most common?", choices: ["Only at breakfast", "During REM sleep", "Only when you skip sleep"], correctIndex: 1, explanation: "REM sleep is strongly linked with vivid dreaming." },
      vi: { question: "Giấc mơ sống động thường đến lúc nào?", choices: ["Chỉ lúc ăn sáng", "Trong giấc ngủ REM", "Chỉ khi thức trắng đêm"], correctIndex: 1, explanation: "Giấc ngủ REM gắn chặt với những giấc mơ sống động." },
    },
    relatedSlugs: ["vaccines-train-immunity", "octopus-rna-and-color", "tardigrades-in-space"],
    prompts: {
      en: ["What did you dream last, if you remember?", "Why might the brain practice feelings at night?", "How does sleep help you learn?"],
      vi: ["Con có nhớ giấc mơ gần đây nhất không? Con mơ thấy gì?", "Vì sao ban đêm não lại có thể luyện tập cảm xúc?", "Giấc ngủ giúp ta học thế nào?"],
    },
    en: {
      kidsQ: "What is the brain doing while you sleep?",
      explorerQ: "How are REM sleep, dreams, and memory linked?",
      adultQ: "Why is there still no single winning dream theory?",
      deepQ: "What can neuroscience say without overclaiming dream purpose?",
      open: ["Do dreams mainly simulate threats, clean memories, or neither?", "How do lucid dreamers switch brain networks?", "Why do some people recall dreams often and others rarely?"],
      kidsTry: tryAtHome("Dream notebook by the bed", ["Paper", "A pencil"], ["Keep paper by the bed.", "If you remember a dream, draw one picture before the details fade."]),
      explorerTry: tryAtHome("Sleep and memory cards", ["Two different lists of ten words"], ["Learn the first list in the morning and see how many words you recall that evening.", "Learn the second list at bedtime, sleep, and test yourself in the morning. Compare. One try is not proof, so repeat it with new lists."]),
    },
    vi: {
      kidsQ: "Não làm gì khi bạn đang ngủ?",
      explorerQ: "Giấc ngủ REM, giấc mơ và ký ức liên quan với nhau thế nào?",
      adultQ: "Vì sao đến nay vẫn chưa giả thuyết nào về giấc mơ thắng thế?",
      deepQ: "Khoa học thần kinh nói được gì về mục đích của giấc mơ mà không phóng đại?",
      open: ["Giấc mơ chủ yếu để tập đối phó nguy hiểm, để dọn dẹp ký ức, hay không phải cả hai?", "Não của người mơ tỉnh chuyển từ mạng này sang mạng khác thế nào?", "Vì sao có người hay nhớ giấc mơ, có người lại hiếm khi nhớ?"],
      kidsTry: tryAtHome("Sổ mơ cạnh giường", ["Giấy", "Bút chì"], ["Để giấy cạnh giường.", "Nếu nhớ được giấc mơ, hãy vẽ ngay một hình trước khi quên mất chi tiết."]),
      explorerTry: tryAtHome("Giấc ngủ và trò nhớ từ", ["Hai danh sách khác nhau, mỗi danh sách mười từ"], ["Buổi sáng học danh sách thứ nhất, đến tối xem bạn nhớ được mấy từ.", "Trước khi ngủ học danh sách thứ hai, sáng dậy tự kiểm tra rồi so sánh. Thử một lần chưa đủ để kết luận, nên bạn hãy làm lại với từ mới."]),
    },
  }),
  "vaccines-train-immunity": pack({
    vocabulary: [
      vocab("vaccine", "vaccine", "vắc xin", "A safe preview that trains immune memory.", "Bản xem trước an toàn giúp luyện trí nhớ miễn dịch."),
      vocab("antibody", "antibody", "kháng thể", "A protein that can recognize and help stop a germ.", "Protein nhận ra và giúp chặn mầm bệnh."),
      vocab("immune-memory", "immune memory", "trí nhớ miễn dịch", "The immune system's ability to respond faster the second time.", "Khả năng hệ miễn dịch đáp ứng nhanh hơn ở lần gặp sau."),
    ],
    myth: {
      en: { myth: "A vaccine gives you the full disease so you can fight it.", reality: "Vaccines use a harmless piece, a weakened germ, or instructions for a harmless piece. They train memory without causing the full illness." },
      vi: { myth: "Vắc xin làm con mắc bệnh thật để cơ thể tự chống lại.", reality: "Vắc xin dùng mảnh vô hại, mầm bệnh làm yếu, hoặc chỉ dẫn tạo mảnh vô hại. Chúng luyện trí nhớ mà không gây bệnh đầy đủ." },
    },
    prediction: {
      en: { question: "What does a vaccine show the immune system?", choices: ["A safe preview of a germ", "A bag of sugar", "Only vitamins"], correctIndex: 0, explanation: "The preview lets the body build memory before a real infection." },
      vi: { question: "Vắc xin cho hệ miễn dịch xem gì?", choices: ["Bản xem trước an toàn của mầm bệnh", "Một túi đường", "Chỉ vitamin"], correctIndex: 0, explanation: "Bản xem trước giúp cơ thể tạo trí nhớ trước khi nhiễm thật." },
    },
    relatedSlugs: ["why-we-dream", "octopus-rna-and-color", "pho-broth-chemistry"],
    prompts: {
      en: ["How is a fire drill like a vaccine?", "What does your body remember after practice?", "Why do some vaccines need more than one dose?"],
      vi: ["Diễn tập cháy giống vắc xin ở điểm nào?", "Sau khi luyện, cơ thể nhớ gì?", "Vì sao một số vắc xin cần hơn một liều?"],
    },
    en: {
      kidsQ: "How can a practice drill protect you later?",
      explorerQ: "How do antibodies and memory cells work after a vaccine?",
      adultQ: "Why can vaccines prevent severe illness without causing the disease?",
      deepQ: "How do different vaccine platforms present antigens?",
      open: ["How long does memory last for each vaccine type?", "How can vaccines be updated faster for changing viruses?", "What delivery methods could avoid needles for more people?"],
      kidsTry: tryAtHome("Practice drill with a recipe card", ["A simple recipe that needs no cooking", "A grown-up helper"], ["Make the recipe once with a grown-up.", "Make it again another day and notice you remember the steps faster."]),
      explorerTry: tryAtHome("Lock and key with paper shapes", ["Paper", "Child-safe scissors"], ["Cut a key shape and a matching lock hole.", "Try a wrong key. Antibodies work a bit like matching shapes."]),
    },
    vi: {
      kidsQ: "Một buổi diễn tập bảo vệ con sau này thế nào?",
      explorerQ: "Kháng thể và tế bào nhớ làm việc sau vắc xin ra sao?",
      adultQ: "Vì sao vắc xin ngừa bệnh nặng mà không gây bệnh?",
      deepQ: "Các nền tảng vắc xin trình kháng nguyên khác nhau thế nào?",
      open: ["Trí nhớ kéo dài bao lâu với từng loại vắc xin?", "Làm sao cập nhật vắc xin nhanh hơn khi virus đổi?", "Cách đưa vắc xin nào có thể tránh kim tiêm cho nhiều người hơn?"],
      kidsTry: tryAtHome("Diễn tập với thẻ công thức", ["Một công thức đơn giản, không cần nấu", "Một người lớn cùng làm"], ["Cùng người lớn làm món đó một lần.", "Hôm khác làm lại và xem con nhớ các bước nhanh hơn thế nào."]),
      explorerTry: tryAtHome("Ổ khóa và chìa bằng giấy", ["Giấy", "Kéo an toàn cho trẻ em"], ["Cắt hình chìa và lỗ khóa khớp nhau.", "Thử chìa sai. Kháng thể hơi giống hình khớp nhau."]),
    },
  }),
};

export function enrichmentFor(slug: string): TopicEnrichment {
  const found = PHASE1_ENRICHMENTS[slug];
  if (!found) {
    throw new Error(`Missing Phase 1 enrichment for ${slug}`);
  }
  return found;
}
