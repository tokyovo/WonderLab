import type { EngineId, LabOf, Text } from "../labs/index.ts";

// One more "What if...?" for a child who has all three stars. It gives nothing
// and saves nothing. bonus.test.ts proves each one can be won and is new.
type GoalOf<E extends EngineId> = LabOf<E>["missions"][number]["goal"];
type BonusOf<E extends EngineId> = { readonly engine: E; readonly text: Text; readonly goal: GoalOf<E> };
export type Bonus = { [E in EngineId]: BonusOf<E> }[EngineId];

const ask =
  <E extends EngineId>(engine: E) =>
  (en: string, vi: string, goal: GoalOf<E>): BonusOf<E> => ({ engine, text: { en, vi }, goal });
const arrange = ask("arrange");
const float = ask("float");
const grow = ask("grow");
const launch = ask("launch");
const mix = ask("mix");
const orbit = ask("orbit");
const particles = ask("particles");
const scale = ask("scale");
const tune = ask("tune");
const waves = ask("waves");

// A sorting lab can ask for nothing harder than "all right on the first check".
// Where a level has that as a star, bonusLab leaves the bonus out.
export const BONUSES: Readonly<Record<string, Bonus | null>> = {
  "aurora-lights": mix("What if the sky glows red and pink, but not green at all?", "Nếu trời sáng đỏ và hồng, không chút xanh lục thì sao?", { kind: "result", index: 6 }),
  "bermuda-triangle-myths": arrange("What if a detective sorts every clue in just one check?", "Nếu thám tử xếp đúng hết chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
  "blood-falls-antarctica": mix("What if Blood Falls never met any air?", "Nếu Thác Máu không bao giờ gặp không khí thì sao?", { kind: "result", index: 5 }),
  "could-we-live-on-mars": tune("What if the pump gives only 5%? Don't let your spit boil!", "Nếu máy bơm chỉ chạy 5% thì sao? Đừng để nước bọt sôi nhé!", { kind: "band", index: 1, where: [{ slider: 2, max: 5 }] }),
  "cu-chi-tunnels-engineering": tune("What if 8 people want a very airy room?", "Nếu 8 người cùng muốn một căn phòng rất thoáng thì sao?", { kind: "band", index: 2, where: [{ slider: 2, min: 8 }] }),
  "dong-son-bronze-drums": mix("What if the drum maker ran out of tin? Cast a drum anyway.", "Nếu hết thiếc thì sao? Vẫn đúc một chiếc trống nhé!", { kind: "result", index: 4 }),
  "glowing-oceans": mix("What if the wave came by in the daytime?", "Nếu con sóng ập đến giữa ban ngày thì sao?", { kind: "result", index: 5 }),
  "great-pyramid": tune("What if the sand has 3% water, but the stone is still stuck?", "Nếu cát đã có 3% nước mà đá vẫn kẹt thì sao?", { kind: "band", index: 2, where: [{ slider: 1, min: 3 }] }),
  "ha-long-bay-karst-towers": tune("What if the sea rises 120 m, but no islands appear?", "Nếu biển dâng 120 m mà vẫn không có đảo nào thì sao?", { kind: "band", index: 0, where: [{ slider: 1, min: 120 }] }),
  "how-airplanes-stay-up": tune("What if the wings shrink to 10 m²? Keep flying level!", "Nếu cánh chỉ còn 10 m² thì sao? Vẫn phải bay ngang nhé!", { kind: "band", index: 1, where: [{ slider: 2, max: 10 }] }),
  "how-angkor-managed-water": tune("What if water is 2 m deep, yet sand still blocks the canal?", "Nếu nước sâu 2 m mà cát vẫn lắng làm tắc kênh thì sao?", { kind: "band", index: 0, where: [{ slider: 1, min: 2 }] }),
  "how-batteries-work": mix("What if the tall pile that lit the lamp dried out?", "Nếu chồng pin cao bị khô thì đèn còn sáng không?", { kind: "result", index: 5 }),
  "how-big-is-space": scale("What if you keep going, as far as we could ever see?", "Nếu đi mãi, đến tận cùng những gì ta có thể thấy thì sao?", { kind: "find", index: 7 }),
  "how-birds-migrate": arrange("What if you plan the whole flight with just one check?", "Nếu xếp đúng cả chuyến bay chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
  "how-chameleons-change-color": waves("What if an orange chameleon goes dark to soak up sunshine?", "Nếu tắc kè hoa màu cam cho da tối đi để hứng nắng ấm thì sao?", { kind: "landmark", index: 2, maxStrength: 1 }),
  "how-cuts-heal": scale("What if you could see which helpers reach the cut first?", "Nếu được xem ai đến giúp vết đứt trước tiên thì sao?", { kind: "find", index: 0 }),
  "how-do-rockets-launch": launch("What if you only have 5 parts? Fly past 130 km!", "Nếu chỉ có 5 bộ phận thì sao? Hãy bay qua 130 km nhé!", { kind: "reach", km: 130, maxParts: 5 }),
  "how-evolution-works": grow("What if the pale moths all vanish? Find out where, and wait.", "Nếu bướm màu nhạt mất hết thì sao? Tìm đúng rừng rồi chờ nhé!", { kind: "gone", of: 0 }),
  "how-fireworks-get-colors": mix("What if you want an orange burst? Which metals will you mix?", "Nếu bạn muốn pháo hoa màu cam thì trộn những kim loại nào?", { kind: "result", index: 6 }),
  "how-fish-sauce-is-made": grow("What if someone forgets the salt? Wait and see who wins.", "Nếu ai đó quên bỏ muối thì sao? Chờ xem ai thắng nhé.", { kind: "share", of: 0, atLeast: 0.95 }),
  "how-floating-markets-work": float("What if the boat fills with water? Can it carry 2 loads?", "Nếu ghe ngập nước, nó còn chở nổi 2 sọt dứa không?", { kind: "carry", count: 2, material: 2 }),
  "how-fossils-form": arrange("What if you tell the bone's whole story in just one check?", "Nếu kể trọn chuyện khúc xương, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "how-geckos-climb-walls": tune("What if only two feet grip? Can it still hold the mango?", "Nếu chỉ bám hai chân, tắc kè có giữ nổi quả xoài không?", { kind: "band", index: 2, where: [{ slider: 0, max: 2 }] }),
  "how-germs-spread": grow("What if not one germ is left on the handles and toys?", "Nếu tay nắm cửa và đồ chơi không còn vi trùng nào thì sao?", { kind: "gone", of: 1 }),
  "how-lightning-forms": tune("What if the cloud is full of ice, at 10, but stays quiet?", "Nếu mây đầy băng, ở mức 10, mà vẫn yên ắng thì sao?", { kind: "band", index: 0, where: [{ slider: 1, min: 10 }] }),
  "how-magnets-work": tune("What if the clips are 3 mm away? Can you grab a whole bunch?", "Nếu kẹp giấy ở xa 3 mm, nam châm có hút được cả chùm không?", { kind: "band", index: 2, where: [{ slider: 1, min: 3 }] }),
  "how-maps-got-better": arrange("What if you line up every map idea in just one check?", "Nếu xếp đúng cả 6 ý tưởng chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
  "how-memory-works": tune("What if you wait 30 days? Can you still remember it well?", "Nếu 30 ngày không ôn lại, làm sao vẫn nhớ thật rõ?", { kind: "band", index: 2, where: [{ slider: 0, min: 30 }] }),
  "how-mountains-grow": tune("What if the land rises 8 mm a year, but the peak wears down?", "Nếu mỗi năm đất nâng 8 mm mà núi vẫn mòn dần thì sao?", { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] }),
  "how-muscles-get-strong": tune("What if only half the teams wake up? Lift the box anyway!", "Nếu chỉ một nửa số đội thức dậy thì sao? Vẫn nhấc thùng nhé!", { kind: "band", index: 2, where: [{ slider: 0, max: 50 }] }),
  "how-mushrooms-connect-forests": grow("What if the fungus loses every tree, but is still alive?", "Nếu nấm mất hết bạn cây mà vẫn còn sống thì sao?", { kind: "share", of: 2, atLeast: 0.95 }),
  "how-music-makes-sound": waves("What if the double bass whispers its deepest note?", "Nếu đàn contrabass thì thầm nốt trầm nhất của mình thì sao?", { kind: "landmark", index: 0, maxStrength: 2 }),
  "how-plants-eat-sunlight": mix("What if the strong plant ran out of carbon dioxide?", "Nếu cây khỏe mạnh ấy hết khí carbon dioxide thì sao?", { kind: "result", index: 5 }),
  "how-rainbows-form": waves("What if you step just inside the red edge? Find that color.", "Nếu bước vào ngay phía trong mép đỏ thì bạn gặp màu gì?", { kind: "landmark", index: 1 }),
  "how-seeds-travel": arrange("What if all 6 seeds catch their ride in just one check?", "Nếu cả 6 hạt đi đúng chuyến, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "how-ships-of-steel-float": float("What if you want solid wood to sink? Find a way!", "Nếu muốn khối gỗ đặc chìm xuống thì sao? Thử tìm cách nhé!", { kind: "sink", material: 1 }),
  "how-silk-is-made": arrange("What if you go from tiny eggs to silk in just one check?", "Nếu đi từ trứng tằm đến tấm lụa, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "how-small-is-an-atom": scale("What if twelve of something fit across a hair? What is it?", "Nếu 12 thứ này xếp vừa kín bề ngang sợi tóc thì nó là gì?", { kind: "find", index: 3 }),
  "how-soap-works": mix("What if you shake the oil and water, but forget the soap?", "Nếu lắc dầu với nước mà quên xà phòng thì sao?", { kind: "result", index: 1 }),
  "how-telescopes-see-the-past": scale("What if light got here before you finished saying hello?", "Nếu bạn chưa chào xong mà ánh sáng đã tới nơi thì sao?", { kind: "find", index: 0 }),
  "how-typhoons-form": tune("What if high winds blow at 40? Can a storm still spin?", "Nếu gió trên cao thổi tới 40, bão có còn xoáy được không?", { kind: "band", index: 1, where: [{ slider: 1, min: 40 }] }),
  "how-volcanoes-erupt": tune("What if the magma is super sticky, at 10, yet flows calmly?", "Nếu magma đặc quánh, mức 10, mà vẫn chảy êm thì sao?", { kind: "band", index: 0, where: [{ slider: 1, min: 10 }] }),
  "how-whales-talk": waves("What if a whale tried to talk like a grown-up?", "Nếu cá voi thử nói giọng như người lớn thì sao?", { kind: "landmark", index: 2 }),
  "how-writing-began": arrange("What if you go from clay to letters in just one check?", "Nếu đi từ đất sét đến chữ viết, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "how-you-taste-food": arrange("What if every food finds its helper in just one check?", "Nếu ghép đúng hết các món, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "how-your-eyes-see": tune("What if the pupil is tiny, 2.5 mm, but light still dazzles?", "Nếu đồng tử chỉ rộng 2,5 mm mà mắt vẫn bị chói thì sao?", { kind: "band", index: 2, where: [{ slider: 1, max: 2.5 }] }),
  "how-your-heart-works": tune("What if each beat pumps just 80 mL? Run hard anyway!", "Nếu mỗi nhịp chỉ bơm 80 mL thì sao? Vẫn chạy hết mình nhé!", { kind: "band", index: 3, where: [{ slider: 1, max: 80 }] }),
  "how-your-stomach-digests": mix("What if the wide-awake cutter meets only rice?", "Nếu chiếc kéo đã thức mà chỉ gặp cơm thì sao?", { kind: "result", index: 5 }),
  "living-on-the-space-station": arrange("What if you finish every space job with just one check?", "Nếu làm đúng mọi việc trên trạm, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "mekong-delta-floods": tune("What if the wetlands were all gone? Keep the flood good.", "Nếu không còn vùng đất ngập nước, làm sao giữ lũ vẫn đẹp?", { kind: "band", index: 1, where: [{ slider: 2, max: 0 }] }),
  "mid-autumn-moon-tides": orbit("What if the Moon is more than half lit, but not full?", "Nếu trăng sáng hơn một nửa mà chưa tròn thì sao?", { kind: "arc", arcs: [3, 5] }),
  "mu-cang-chai-rice-terraces": tune("What if the stream is at 8, but the rice is still thirsty?", "Nếu suối chảy ở mức 8 mà lúa vẫn khát nước thì sao?", { kind: "band", index: 0, where: [{ slider: 0, min: 8 }] }),
  "octopus-rna-and-color": arrange("What if the octopus hides and returns in just one check?", "Nếu bạch tuộc trốn rồi hiện lại, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "pho-broth-chemistry": particles("What if the cook lets the pot boil wildly?", "Nếu người nấu để nồi sôi sùng sục thì sao?", { kind: "stage", index: 3 }),
  "polynesian-wayfinding": arrange("What if you find the hidden island with just one check?", "Nếu tìm ra hòn đảo chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
  "roman-concrete": mix("What if the Romans had put steel bars in their wall?", "Nếu người La Mã đặt thanh thép vào tường thì sao?", { kind: "result", index: 6 }),
  "singing-sand-dunes": waves("What if a dune could hum middle C, like a piano?", "Nếu cồn cát hát được nốt Đô giữa của đàn piano thì sao?", { kind: "landmark", index: 1 }),
  "son-doong-cave-jungle": scale("What if dripping water made a round stone? Go and find it.", "Nếu nước nhỏ giọt tạo ra viên đá tròn thì sao? Tìm nó nhé!", { kind: "find", index: 2 }),
  "tardigrades-in-space": particles("What if you add water, but stop just before it wakes up?", "Nếu thêm nước nhưng dừng ngay trước khi chú tỉnh thì sao?", { kind: "between", from: 77, to: 79 }),
  "tet-lunar-calendar": orbit("What if only a thin Moon is left, just before Tết?", "Nếu chỉ còn vầng trăng thật mỏng ngay trước Tết thì sao?", { kind: "arc", arcs: [7] }),
  "the-deepest-place-on-earth": scale("What if you were a sea plant? Where is it too dark to grow?", "Nếu bạn là cây dưới biển, xuống đến đâu thì quá tối để mọc?", { kind: "find", index: 3 }),
  "the-moon-keeps-one-face": orbit("What if the far side is mostly sunny, but not all sunny?", "Nếu mặt xa phần lớn có nắng, nhưng chưa ngập nắng thì sao?", { kind: "arc", arcs: [1, 7] }),
  "time-near-black-holes": tune("What if you fly 12 hours, but less than a day passes at home?", "Nếu bạn bay 12 giờ mà ở nhà chưa qua một ngày thì sao?", { kind: "band", index: 0, where: [{ slider: 1, min: 12 }] }),
  "trung-sisters-and-ancient-vietnam": arrange("What if you tell records from legends in just one check?", "Nếu phân biệt đúng hết, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "vaccines-train-immunity": grow("What if the body trains only for spiky germs? Wait and see.", "Nếu cơ thể chỉ tập chống vi trùng gai thì sao? Chờ xem nhé!", { kind: "share", of: 0, atLeast: 0.9 }),
  "vietnamese-water-puppetry": tune("What if your hands are 100 cm apart? Can the puppet dance?", "Nếu hai tay cách nhau 100 cm, con rối có múa được không?", { kind: "band", index: 1, where: [{ slider: 2, min: 100 }] }),
  "what-are-shooting-stars": tune("What if a big 4 mm rock makes only a tiny zap?", "Nếu mẩu đá to 4 mm mà chỉ lóe lên một chút thì sao?", { kind: "band", index: 0, where: [{ slider: 0, min: 4 }] }),
  "what-dna-does": arrange("What if you build the protein with just one check?", "Nếu làm ra protein chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
  // Only "no eclipse" is left to find, and the lab starts there.
  "what-is-a-solar-eclipse": null,
  "what-is-gravity": tune("What if a planet half as wide as Earth feels like home?", "Nếu hành tinh rộng bằng nửa Trái Đất mà y như ở nhà thì sao?", { kind: "band", index: 2, where: [{ slider: 1, max: 0.5 }] }),
  "why-bees-dance": tune("What if flowers are 5 km off, a quarter turn left of the Sun?", "Nếu hoa cách 5 km, lệch trái Mặt Trời một góc vuông thì sao?", { kind: "band", index: 2, where: [{ slider: 0, min: 5 }, { slider: 1, min: -90, max: -90 }] }),
  "why-bread-rises": particles("What if the dough gets too hot, but the yeast stays alive?", "Nếu bột nóng quá mà men vẫn chưa chết thì sao?", { kind: "stage", index: 3 }),
  "why-bridges-stand": tune("What if the plank is only 3 cm thick? Keep the bridge firm!", "Nếu tấm ván chỉ dày 3 cm, làm sao cho cầu vẫn vững?", { kind: "band", index: 0, where: [{ slider: 1, max: 3 }] }),
  "why-coffee-wakes-you-up": tune("What if caffeine leaves 70% of spots open, but sleep wins?", "Nếu caffeine chừa 70% chỗ đậu mà vẫn díu mắt thì sao?", { kind: "band", index: 2, where: [{ slider: 1, max: 70 }] }),
  "why-did-lake-nyos-explode": tune("What if the water is nearly full of gas, but doesn't fizz?", "Nếu nước gần đầy khí mà vẫn chưa sủi bọt thì sao?", { kind: "band", index: 1 }),
  "why-dinosaurs-disappeared": arrange("What if you go from rock to bird in just one check?", "Nếu kể từ tảng đá đến chú chim, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "why-do-cats-purr": waves("What if your cat purrs as softly as it can?", "Nếu mèo gừ gừ khẽ hết mức thì sao?", { kind: "landmark", index: 0, maxStrength: 1 }),
  "why-do-earthquakes-happen": waves("What if the ground matches the beat of the 5-floor flats?", "Nếu mặt đất rung đúng nhịp của khu tập thể 5 tầng thì sao?", { kind: "landmark", index: 2 }),
  "why-do-knuckles-crack": tune("What if only 16 minutes have passed? Make the model pop!", "Nếu mới qua 16 phút thì sao? Làm khớp mô hình kêu “rắc” nhé!", { kind: "band", index: 2, where: [{ slider: 1, max: 16 }] }),
  "why-fireflies-glow": mix("What if the lamp's helper takes a day off?", "Nếu chất giúp việc nghỉ một ngày thì đèn có sáng không?", { kind: "result", index: 5 }),
  "why-ice-floats": float("What if the raft is wood? Carry 10 penguins on just 1 m³!", "Nếu bè bằng gỗ thì sao? Chở 10 chim cánh cụt trên 1 m³ nhé!", { kind: "carry", count: 10, material: 1, maxCubicMetres: 1 }),
  "why-is-the-ocean-blue": tune("What if the fish is 4 m away? Keep it bright red!", "Nếu cá cách bạn 4 m thì sao? Giữ cho cá vẫn đỏ tươi nhé!", { kind: "band", index: 0, where: [{ slider: 1, min: 4 }] }),
  "why-jupiter-has-a-giant-storm": tune("What if winds hit 500, yet the storm lasts only a few years?", "Nếu gió thổi 500 km/h mà bão chỉ xoáy được vài năm thì sao?", { kind: "band", index: 1, where: [{ slider: 1, min: 500 }] }),
  "why-leaves-change-color": particles("What if you stop just before the leaf turns pure gold?", "Nếu dừng ngay trước khi chiếc lá vàng rực thì sao?", { kind: "between", from: 10, to: 12 }),
  "why-mars-is-red": mix("What if Mars had wind, but no rust at all?", "Nếu Sao Hỏa có gió mà không hề bị gỉ thì sao?", { kind: "result", index: 4 }),
  "why-pluto-is-a-dwarf-planet": arrange("What if all 6 worlds find their home in just one check?", "Nếu cả 6 thiên thể về đúng nhà, chỉ kiểm tra một lần thì sao?", { kind: "all", maxChecks: 1 }),
  "why-popcorn-pops": particles("What if you stop one tiny step before the pop?", "Nếu dừng chỉ một nấc trước khi hạt nổ thì sao?", { kind: "between", from: 175, to: 175 }),
  "why-saturn-has-flat-rings": tune("What if the ice bobs at 10 mm/s? Keep it under 100 meters!", "Nếu băng nhấp nhô 10 mm/s thì sao? Giữ dưới 100 mét nhé!", { kind: "band", index: 1, where: [{ slider: 0, min: 10 }] }),
  "why-stars-twinkle": tune("What if even Jupiter, 41 wide, starts to twinkle?", "Nếu cả Sao Mộc, rộng 41, cũng lấp lánh thì sao?", { kind: "band", index: 1, where: [{ slider: 2, min: 41 }] }),
  "why-the-sea-is-salty": mix("What if the salty sea never got any hot sun?", "Nếu biển mặn không bao giờ có nắng nóng thì sao?", { kind: "result", index: 4 }),
  "why-the-sky-is-blue": tune("What if nearly all green light, 560 or less, goes straight?", "Nếu ánh sáng lục, từ 560 trở xuống, hầu hết đi thẳng thì sao?", { kind: "band", index: 0, where: [{ slider: 0, max: 560 }] }),
  "why-the-sun-shines": particles("What if the center gets even hotter than our Sun's?", "Nếu tâm ngôi sao nóng hơn cả tâm Mặt Trời thì sao?", { kind: "between", from: 16.5, to: 20 }),
  "why-the-titanic-sank": float("What if the model has a heavy load? Flood 2 rooms and float.", "Nếu mô hình chở nặng thì sao? Cho 2 khoang ngập mà vẫn nổi!", { kind: "carry", count: 2, material: 2 }),
  "why-we-dream": waves("What if you catch the moment someone drifts off to sleep?", "Nếu bắt đúng lúc ai đó đang thiu thiu ngủ thì sao?", { kind: "landmark", index: 1 }),
  "why-we-get-deja-vu": mix("What if the new room is like no place you know?", "Nếu căn phòng mới không giống nơi nào bạn biết thì sao?", { kind: "result", index: 0 }),
  "why-we-get-goosebumps": tune("What if the hairs rise only 40%? Make it cosy anyway!", "Nếu lông chỉ dựng lên 40% thì sao? Vẫn giữ cho ấm nhé!", { kind: "band", index: 2, where: [{ slider: 1, max: 40 }] }),
  "why-we-have-seasons": orbit("What if Earth is as far from the Sun as it ever gets?", "Nếu Trái Đất ở xa Mặt Trời nhất thì nửa bắc đang là mùa nào?", { kind: "arc", arcs: [0] }),
  "why-we-sleep": tune("What if this child slept 12 hours? When do the yawns come?", "Nếu đêm qua ngủ 12 giờ, khi nào bạn nhỏ mới bắt đầu ngáp?", { kind: "band", index: 1, where: [{ slider: 1, min: 12 }] }),
  "why-you-sneeze": arrange("What if you build the whole sneeze in just one check?", "Nếu lắp xong cú hắt xì chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
  "why-you-yawn": arrange("What if you crack the yawn case in just one check?", "Nếu phá vụ án cái ngáp chỉ với một lần kiểm tra thì sao?", { kind: "all", maxChecks: 1 }),
};
