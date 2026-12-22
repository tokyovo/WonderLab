// PROTOTYPE copy for three playable wonders.
import type { Localized } from "@wonderlab/shared";

type L = Localized<string>;
export type Question = { q: L; choices: readonly [L, L, L]; correct: 0 | 1 | 2; why: L };
export type WonderId = "ice" | "rocket" | "moon";
export type Wonder = {
  id: WonderId;
  slug: string;
  bg: string;
  accent: string;
  icon: string;
  title: L;
  hook: L;
  guess: Question;
  missions: readonly [L, L, L];
  cards: readonly { icon: string; title: L; body: L }[];
  prove: readonly [Question, Question];
  badge: L;
  tell: L;
};
const l = (en: string, vi: string): L => ({ en, vi });

export const WONDERS: readonly Wonder[] = [
  {
    id: "ice",
    slug: "why-ice-floats",
    bg: "#0F4C75",
    accent: "#FFD166",
    icon: "🐧",
    title: l("Penguin Rescue", "Giải cứu chim cánh cụt"),
    hook: l("How many penguins can one piece of ice carry?", "Một tảng băng chở được bao nhiêu chim cánh cụt?"),
    guess: {
      q: l("A big piece of ice floats in the sea. How much of it is hiding under the water?", "Một tảng băng lớn nổi trên biển. Bao nhiêu phần của nó chìm dưới nước?"),
      choices: [l("Only a little", "Chỉ một chút"), l("About half", "Khoảng một nửa"), l("Nearly all of it", "Gần như toàn bộ")],
      correct: 2,
      why: l("About nine tenths of the ice is under the water.", "Khoảng chín phần mười tảng băng nằm dưới nước."),
    },
    missions: [
      l("Add penguins until the ice sinks", "Thêm chim cánh cụt đến khi băng chìm"),
      l("Carry 10 penguins safely", "Chở an toàn 10 chú chim cánh cụt"),
      l("Carry 10 on the smallest ice you can", "Chở 10 chú trên tảng băng nhỏ nhất có thể"),
    ],
    cards: [
      { icon: "🧊", title: l("Ice is roomy", "Băng có nhiều khoảng trống"), body: l("When water freezes, its tiny pieces line up in rings with gaps between them. The same water now takes up more space.", "Khi nước đóng băng, các hạt nước tí hon xếp thành vòng và chừa ra khoảng trống. Vẫn lượng nước đó nhưng giờ chiếm nhiều chỗ hơn.") },
      { icon: "⚖️", title: l("Lighter than the water around it", "Nhẹ hơn phần nước xung quanh"), body: l("A block of ice weighs a little less than the same amount of sea water. So the sea can hold it up, with just the top peeking out.", "Một khối băng nhẹ hơn một chút so với cùng thể tích nước biển. Vì vậy biển nâng được nó, chỉ để ló phần đỉnh.") },
      { icon: "🐧", title: l("Every penguin pushes it down", "Mỗi chú chim lại ấn băng xuống"), body: l("Extra weight makes the ice sit lower. When it can push no more water aside, it goes under.", "Thêm sức nặng thì tảng băng chìm sâu hơn. Khi không thể đẩy thêm nước ra nữa, nó chìm hẳn.") },
      { icon: "🐟", title: l("Good news for fish", "Tin vui cho đàn cá"), body: l("Ice floats, so a pond freezes from the top. Fish can live in the water below all winter.", "Vì băng nổi nên ao đóng băng từ trên mặt. Cá có thể sống trong lớp nước bên dưới suốt mùa đông.") },
    ],
    prove: [
      {
        q: l("Rock is much heavier than the same amount of water. What does a rock raft do?", "Đá nặng hơn nhiều so với cùng thể tích nước. Bè bằng đá sẽ thế nào?"),
        choices: [l("Floats high", "Nổi cao"), l("Sinks", "Chìm"), l("Floats just below the top", "Lơ lửng ngay dưới mặt nước")],
        correct: 1,
        why: l("The water it pushes aside weighs less than the rock, so the sea can't hold it up.", "Phần nước bị đẩy ra nhẹ hơn khối đá, nên biển không nâng nổi."),
      },
      {
        q: l("You need to carry more penguins. What helps?", "Bạn cần chở thêm chim cánh cụt. Cách nào giúp được?"),
        choices: [l("A bigger piece of ice", "Tảng băng lớn hơn"), l("A smaller piece of ice", "Tảng băng nhỏ hơn"), l("Colder penguins", "Chim cánh cụt lạnh hơn")],
        correct: 0,
        why: l("Bigger ice can push more water aside, so it can hold up more weight.", "Băng lớn hơn đẩy được nhiều nước hơn, nên nâng được nhiều hơn."),
      },
    ],
    badge: l("Iceberg Captain", "Thuyền trưởng băng trôi"),
    tell: l("Drop an ice cube in a glass of water together. How much of it pokes out?", "Cùng thả một viên đá vào cốc nước. Bao nhiêu phần nhô lên trên?"),
  },
  {
    id: "rocket",
    slug: "how-do-rockets-launch",
    bg: "#2B1B4D",
    accent: "#FF8A5B",
    icon: "🚀",
    title: l("Reach for Space", "Bay tới vũ trụ"),
    hook: l("Build a rocket that crosses the edge of space.", "Lắp một tên lửa vượt qua ranh giới vũ trụ."),
    guess: {
      q: l("A small rocket has one engine. You give it lots more fuel. What happens?", "Tên lửa nhỏ có một động cơ. Bạn đổ thêm thật nhiều nhiên liệu. Điều gì xảy ra?"),
      choices: [l("It always flies higher", "Luôn bay cao hơn"), l("It may not take off at all", "Có thể không cất cánh nổi"), l("Nothing changes", "Không có gì thay đổi")],
      correct: 1,
      why: l("Fuel is heavy. With too much of it, one engine can't lift the rocket.", "Nhiên liệu rất nặng. Nếu quá nhiều, một động cơ không nhấc nổi tên lửa."),
    },
    missions: [
      l("Get off the ground", "Rời khỏi mặt đất"),
      l("Cross the edge of space at 100 km", "Vượt ranh giới vũ trụ ở 100 km"),
      l("Reach space with only 4 parts", "Tới vũ trụ chỉ với 4 bộ phận"),
    ],
    cards: [
      { icon: "🔥", title: l("Push down, go up", "Đẩy xuống, bay lên"), body: l("The engine throws hot gas down very fast. The gas pushes back and the rocket goes up.", "Động cơ phụt khí nóng xuống rất nhanh. Khí đẩy ngược lại và tên lửa bay lên.") },
      { icon: "🛢️", title: l("Fuel is heavy", "Nhiên liệu rất nặng"), body: l("More fuel burns for longer, but the engines must lift it first. Rocket builders look for the right balance.", "Nhiều nhiên liệu thì cháy lâu hơn, nhưng động cơ phải nhấc được nó trước đã. Người chế tạo phải tìm sự cân bằng.") },
      { icon: "🪶", title: l("Lighter every second", "Nhẹ dần từng giây"), body: l("As fuel burns away, the rocket gets lighter and speeds up. Big rockets drop their empty parts too.", "Nhiên liệu cháy dần, tên lửa nhẹ đi và tăng tốc. Tên lửa lớn còn thả bỏ những phần đã cạn.") },
      { icon: "🛰️", title: l("Up is not enough", "Bay lên thôi chưa đủ"), body: l("To stay in space, a rocket must also race sideways at about 28,000 km an hour. Then it keeps falling around the Earth.", "Muốn ở lại vũ trụ, tên lửa còn phải lao ngang khoảng 28.000 km mỗi giờ. Khi đó nó cứ rơi vòng quanh Trái Đất.") },
    ],
    prove: [
      {
        q: l("Your rocket roars but stays on the ground. What would help?", "Tên lửa gầm vang nhưng vẫn nằm trên mặt đất. Cách nào giúp được?"),
        choices: [l("Add another fuel tank", "Thêm một bình nhiên liệu"), l("Paint it red", "Sơn màu đỏ"), l("Add another engine", "Thêm một động cơ")],
        correct: 2,
        why: l("The push must be stronger than the rocket's weight.", "Lực đẩy phải lớn hơn trọng lượng của tên lửa."),
      },
      {
        q: l("What pushes a rocket when it is already in space?", "Khi đã ở ngoài vũ trụ, cái gì đẩy tên lửa đi?"),
        choices: [l("Its own gas shooting out", "Khí của chính nó phụt ra"), l("The air behind it", "Không khí phía sau"), l("The launch pad", "Bệ phóng")],
        correct: 0,
        why: l("A rocket pushes on its own gas, so it doesn't need any air.", "Tên lửa đẩy vào chính luồng khí của mình nên không cần không khí."),
      },
    ],
    badge: l("Space Engineer", "Kỹ sư vũ trụ"),
    tell: l("Blow up a balloon and let it go. Which way does the air go, and which way does the balloon go?", "Thổi một quả bóng bay rồi thả ra. Không khí bay về phía nào, còn quả bóng bay về phía nào?"),
  },
  {
    id: "moon",
    slug: "mid-autumn-moon-tides",
    bg: "#14213D",
    accent: "#F9C74F",
    icon: "🌕",
    title: l("Move the Moon", "Dời Mặt Trăng"),
    hook: l("Can you make a full Moon for the lantern festival?", "Bạn có tạo được trăng tròn cho đêm rước đèn không?"),
    guess: {
      q: l("Why does the Moon seem to change shape?", "Vì sao Mặt Trăng dường như thay đổi hình dạng?"),
      choices: [l("Earth's shadow covers it", "Bóng Trái Đất che nó"), l("Clouds cover part of it", "Mây che mất một phần"), l("We see more or less of its sunny side", "Ta thấy nhiều hay ít phần được Mặt Trời chiếu")],
      correct: 2,
      why: l("The Sun always lights half of the Moon. How much we see depends on where the Moon is.", "Mặt Trời luôn chiếu sáng một nửa Mặt Trăng. Ta thấy bao nhiêu là tùy vị trí của Mặt Trăng."),
    },
    missions: [
      l("Make a full Moon for the lantern festival", "Tạo trăng tròn cho đêm rước đèn"),
      l("Make a half Moon", "Tạo trăng bán nguyệt"),
      l("Make the Moon disappear", "Làm Mặt Trăng biến mất"),
    ],
    cards: [
      { icon: "☀️", title: l("Always half lit", "Luôn sáng một nửa"), body: l("The Moon makes no light of its own. Sunlight falls on one half of it, all the time.", "Mặt Trăng không tự phát sáng. Ánh nắng luôn chiếu vào một nửa của nó.") },
      { icon: "🌕", title: l("Full Moon", "Trăng tròn"), body: l("When Earth is between the Sun and the Moon, we see the whole sunny half.", "Khi Trái Đất ở giữa Mặt Trời và Mặt Trăng, ta thấy trọn nửa được chiếu sáng.") },
      { icon: "🌑", title: l("New Moon", "Trăng mới"), body: l("When the Moon is on the Sun's side, its sunny half faces away from us. The Moon is still there!", "Khi Mặt Trăng ở phía Mặt Trời, nửa sáng quay đi khỏi ta. Mặt Trăng vẫn còn đó!") },
      { icon: "🏮", title: l("The Moon is a calendar", "Mặt Trăng là cuốn lịch"), body: l("The shapes repeat about every 29 and a half days. Mid-Autumn Festival is on day 15 of a lunar month, close to the full Moon.", "Các hình dạng lặp lại sau khoảng 29 ngày rưỡi. Tết Trung Thu vào ngày 15 âm lịch, gần đúng lúc trăng tròn.") },
    ],
    prove: [
      {
        q: l("On a full Moon night, where is Earth?", "Vào đêm trăng tròn, Trái Đất ở đâu?"),
        choices: [l("Between the Sun and the Moon", "Giữa Mặt Trời và Mặt Trăng"), l("Behind the Sun", "Phía sau Mặt Trời"), l("Behind the Moon", "Phía sau Mặt Trăng")],
        correct: 0,
        why: l("From there we look straight at the sunny side of the Moon.", "Từ đó ta nhìn thẳng vào nửa được chiếu sáng của Mặt Trăng."),
      },
      {
        q: l("At new Moon, how much of the Moon does the Sun light?", "Vào ngày trăng mới, Mặt Trời chiếu sáng bao nhiêu phần Mặt Trăng?"),
        choices: [l("None", "Không phần nào"), l("Half", "Một nửa"), l("All of it", "Toàn bộ")],
        correct: 1,
        why: l("Still half. We just can't see that half from Earth.", "Vẫn là một nửa. Chỉ là từ Trái Đất ta không nhìn thấy nửa đó."),
      },
    ],
    badge: l("Moon Keeper", "Người giữ trăng"),
    tell: l("Look for the Moon tonight. Draw its shape, then look again in three days.", "Tối nay hãy tìm Mặt Trăng. Vẽ lại hình của nó rồi ba ngày sau nhìn lại."),
  },
];
