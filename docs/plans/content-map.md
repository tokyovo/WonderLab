# Content map for WonderLab 1.0

`*` marks a topic that exists. Its article stays; it needs a wonder file.
Engine names are the labs in `packages/shared/src/labs`.
The engine is a suggestion. Pick another if it teaches the idea better.

## Batch A: Space and sky
why-ice-floats* float (done), how-do-rockets-launch* launch (done), mid-autumn-moon-tides* orbit phase (done),
the-moon-keeps-one-face* orbit, why-saturn-has-flat-rings* tune, why-mars-is-red* mix, what-are-shooting-stars* tune,
time-near-black-holes* tune, aurora-lights* mix, why-the-sky-is-blue* waves

## Batch B: Existing science and nature
how-soap-works* mix, why-popcorn-pops* particles, how-airplanes-stay-up* tune, why-is-the-ocean-blue* tune light,
why-do-earthquakes-happen* waves ground, glowing-oceans* mix, octopus-rna-and-color* arrange, tardigrades-in-space* particles,
singing-sand-dunes* waves, blood-falls-antarctica* mix

## Batch C: Existing body and Vietnam
why-we-dream* arrange, vaccines-train-immunity* grow, why-we-get-goosebumps* arrange, how-cuts-heal* arrange,
why-coffee-wakes-you-up* tune body, why-do-knuckles-crack* tune pressure, why-we-get-deja-vu* arrange, why-do-cats-purr* waves,
tet-lunar-calendar* orbit, pho-broth-chemistry* particles

## Batch D: Existing places and history
mekong-delta-floods* tune valley, ha-long-bay-karst-towers* tune, son-doong-cave-jungle* scale, dong-son-bronze-drums* mix,
vietnamese-water-puppetry* tune balance, mu-cang-chai-rice-terraces* tune flow, great-pyramid* tune balance, roman-concrete* mix,
polynesian-wayfinding* arrange, why-did-lake-nyos-explode* tune pressure

## New topics (each needs an article and a wonder)

N1 space: how-big-is-space scale, why-we-have-seasons orbit season, what-is-a-solar-eclipse orbit eclipse, why-the-sun-shines particles,
living-on-the-space-station arrange, why-jupiter-has-a-giant-storm tune
N2 space and light: how-telescopes-see-the-past scale years, why-pluto-is-a-dwarf-planet arrange, could-we-live-on-mars tune,
how-rainbows-form waves light, why-stars-twinkle tune light, what-is-gravity launch
N3 animals: how-birds-migrate arrange, why-bees-dance tune, how-chameleons-change-color waves light, how-whales-talk waves,
why-fireflies-glow mix, how-geckos-climb-walls tune
N4 plants and life: how-plants-eat-sunlight mix, why-leaves-change-color particles, how-seeds-travel arrange, how-evolution-works grow,
how-mushrooms-connect-forests grow, why-dinosaurs-disappeared arrange
N5 earth: how-volcanoes-erupt tune pressure, how-lightning-forms tune, how-typhoons-form tune, why-the-sea-is-salty float,
how-mountains-grow tune, how-fossils-form arrange
N6 everyday science: how-magnets-work tune, how-batteries-work mix, why-bridges-stand tune balance, how-music-makes-sound waves,
why-bread-rises particles, how-fireworks-get-colors mix
N7 body: how-your-heart-works tune body, how-you-taste-food arrange, why-you-yawn arrange, how-muscles-get-strong tune body,
how-your-eyes-see tune light, why-you-sneeze waves
N8 body and small things: how-germs-spread grow, how-memory-works tune, how-small-is-an-atom scale, what-dna-does arrange,
why-we-sleep tune body, how-your-stomach-digests mix
N9 Vietnam and Asia: how-fish-sauce-is-made grow, how-floating-markets-work float, trung-sisters-and-ancient-vietnam arrange,
how-silk-is-made arrange, cu-chi-tunnels-engineering tune cutaway, how-angkor-managed-water tune flow
N10 history and strange: how-writing-began arrange, how-maps-got-better arrange, why-the-titanic-sank float,
bermuda-triangle-myths arrange, how-ships-of-steel-float float, the-deepest-place-on-earth scale

## Open fact questions for the checker

- SETTLED why-the-sky-is-blue, adult: "Dust and pollution can deepen those colors". NOAA disagrees for low haze; the UCR Physics FAQ agrees.
- SETTLED blood-falls-antarctica, adult and deep dive: is Taylor Glacier "largely frozen to its bed"? Sources disagree.
- Two older articles credited named people with things no source supports
  (both fixed). Check every named person in the 40 older articles.
- SETTLED son-doong-cave-jungle: the Great Wall of Vietnam is about 90 m (Oxalis) or 200 feet (National Geographic).
- SETTLED why-stars-twinkle: the twinkle score is a made-up game score. Say so in the text a child sees.
- SETTLED could-we-live-on-mars: 5.2% (ice and soil gas) and 7% (with rocks) both appear. Check a child is not confused.
- SETTLED why-jupiter-has-a-giant-storm, deep dive: "smaller storms feed the Great Red Spot" and "gains energy by turning with the winds beside it" have no opened source.
- SETTLED why-we-have-seasons: Hà Nội and Hồ Chí Minh City sun heights, day lengths and "about a week longer" were calculated by the writer. Recalculate them.
- why-is-the-ocean-blue, kids: "Scientists even read the sea's color from satellites, because tiny floating plants make the water greener" needs an opened source.

## Switching on the 60 new topics (lead, after N10)

New topics link to each other, so `content:sync` waits until all 60 are committed.
Then update the 40-topic counts and category balance in catalog.test.ts.
- SETTLED how-birds-migrate: the 11-day, 13,560 km godwit record is from Wikipedia only. Find a second source.
- how-birds-migrate and how-chameleons-change-color: check the Vietnamese animal names "chim sẻ chàm" and "tắc kè hoa báo".
- SETTLED why-bees-dance: one second per kilometre is for the western honey bee. Check the text says so.
- SETTLED Wikipedia only, find a second source or soften: sandbox tree seeds at 250 km/h, cây bàng leaf colours (marked citation needed), van Helmont's willow figures.
- how-mushrooms-connect-forests: "fungus partners do not pay off for young trees in rich soil" is the writer's simplification.
- SETTLED why-bread-rises: yeast death point is about 60 °C (Hamelman) or "about 120 degrees" (Washington State University, probably °F).
- SETTLED how-fireworks-get-colors, adult: the Vietnamese rule comes from a news report on Decree 137/2020. Check it is still in force and correctly stated.
- SETTLED how-music-makes-sound: confirm which way blown-bottle and tapped-glass pitch moves with water level.
- SETTLED why-the-sea-is-salty: sodium and chloride are about 85% (NOAA) or over 90% (USGS) of dissolved ions. The text says 85%.
- SETTLED how-lightning-forms: confirm 115 as Vietnam's ambulance number, and all safety advice, against an official source.
- SETTLED how-fossils-form: Đồng Văn fossils "over 500 million years old" rests on Wikipedia.
- SETTLED how-your-heart-works: the 4, 7 and 14 litres a minute bands are the writer's rounding. Check them against a source.
- SETTLED why-you-sneeze: the order of steps and "eyes can stay open" rest on Wikipedia.
- SETTLED how-your-eyes-see: the 2 to 8 mm pupil range rests on Wikipedia.
- SETTLED how-small-is-an-atom: gold nucleus size (about 10^-14 m) and the 6 mm rice grain need sources.
- SETTLED trung-sisters-and-ancient-vietnam: does the 1479 chronicle mention the Hát River? Are elephants absent from the oldest record?
- SETTLED how-fish-sauce-is-made: "later extractions give weaker sauce", "smells within a day or two" and histamine surviving cooking need opened sources.
- SETTLED how-floating-markets-work: cây bẹo rests on Wikipedia only.

## Decisions for the final Vietnamese edit (all 100 topics)

- Chemical names: use the current school curriculum's terms everywhere: carbon dioxide, oxygen, acid, hydrogen, nitrogen. In Kids text, the first mention may add the familiar name, for example "khí carbon dioxide (khí cacbonic)".
- Provinces: use the names since July 2025, with the older name in brackets where a family would look for it.
- Medical emergencies: "115 hoặc 113". 113 is replacing 115, so recheck in 2027.
- Address: call the child "bạn" everywhere, as the app and the labs do. Never "con" or "em" for the reader. Keep "con" where it is a classifier or a family word ("con mèo", "mẹ con"), so edit by hand, not by search and replace. When a parent speaks to a child inside a story or a co-reading prompt, "con" may stay.
- English spelling: American everywhere (color, meter, gray, neighbor, practice). `spelling.mts` in the lead's scratch folder does it by script.
- Names of scientists and units: write them as the school curriculum does, in their original form (Archimedes, not Ác-si-mét).
- Lead's last pass, once all editors finish: "oxide" not "oxit"; "sodium", "potassium", "calcium" and "magnesium" as in the school curriculum (with the old name in brackets once where families know it better, such as "sodium (natri)"); keep "oxy hóa"; one spelling for each written-out unit.
- Written-out units (lead's last pass): kilômét, centimét, milimét, micrômét, nanômét.
