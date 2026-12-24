// Learning paths: every topic in docs/plans/content-map.md, grouped by theme
// and ordered from easy to hard, with
// no two labs of the same kind side by side where that can be helped. A path shows only wonders that exist, so it
// grows as content lands.
import { t, type Text, type Wonder, type WonderColor } from "@wonderlab/shared";

export type LearningPath = {
  readonly id: string;
  readonly icon: string;
  readonly color: WonderColor;
  readonly name: Text;
  readonly slugs: readonly string[];
};

export const PATHS: readonly LearningPath[] = [
  {
    id: "planets",
    icon: "🚀",
    color: "space",
    name: t("Rockets and Planets", "Tên lửa và hành tinh"),
    slugs: [
      "how-do-rockets-launch",
      "mid-autumn-moon-tides",
      "what-is-gravity",
      "the-moon-keeps-one-face",
      "living-on-the-space-station",
      "what-is-a-solar-eclipse",
      "why-mars-is-red",
      "could-we-live-on-mars",
      "why-we-have-seasons",
      "why-saturn-has-flat-rings",
      "why-pluto-is-a-dwarf-planet",
      "why-jupiter-has-a-giant-storm",
    ],
  },
  {
    id: "water",
    icon: "🌊",
    color: "ocean",
    name: t("Water and Oceans", "Nước và đại dương"),
    slugs: [
      "why-ice-floats",
      "why-is-the-ocean-blue",
      "why-the-sea-is-salty",
      "how-ships-of-steel-float",
      "glowing-oceans",
      "why-the-titanic-sank",
      "the-deepest-place-on-earth",
      "polynesian-wayfinding",
      "blood-falls-antarctica",
      "bermuda-triangle-myths",
    ],
  },
  {
    id: "vietnam",
    icon: "🏮",
    color: "ember",
    name: t("Wonders of Vietnam", "Kỳ diệu Việt Nam"),
    slugs: [
      "tet-lunar-calendar",
      "pho-broth-chemistry",
      "vietnamese-water-puppetry",
      "mekong-delta-floods",
      "how-floating-markets-work",
      "how-fish-sauce-is-made",
      "ha-long-bay-karst-towers",
      "son-doong-cave-jungle",
      "mu-cang-chai-rice-terraces",
      "dong-son-bronze-drums",
      "trung-sisters-and-ancient-vietnam",
      "cu-chi-tunnels-engineering",
    ],
  },
  {
    id: "body",
    icon: "💪",
    color: "berry",
    name: t("Your Amazing Body", "Cơ thể kỳ diệu"),
    slugs: [
      "why-we-get-goosebumps",
      "how-you-taste-food",
      "how-your-heart-works",
      "how-your-eyes-see",
      "how-your-stomach-digests",
      "how-muscles-get-strong",
      "why-you-sneeze",
      "why-do-knuckles-crack",
      "why-you-yawn",
      "how-germs-spread",
      "how-cuts-heal",
      "vaccines-train-immunity",
    ],
  },
  {
    id: "brain",
    icon: "🧠",
    color: "night",
    name: t("Brain and Sleep", "Bộ não và giấc ngủ"),
    slugs: [
      "why-we-get-deja-vu",
      "how-memory-works",
      "why-we-dream",
      "why-we-sleep",
      "why-coffee-wakes-you-up",
    ],
  },
  {
    id: "animals",
    icon: "🐾",
    color: "forest",
    name: t("Clever Animals", "Động vật tài ba"),
    slugs: [
      "why-do-cats-purr",
      "why-bees-dance",
      "how-birds-migrate",
      "why-fireflies-glow",
      "how-geckos-climb-walls",
      "how-chameleons-change-color",
      "octopus-rna-and-color",
      "how-whales-talk",
      "how-fossils-form",
      "tardigrades-in-space",
      "why-dinosaurs-disappeared",
    ],
  },
  {
    id: "life",
    icon: "🌱",
    color: "forest",
    name: t("How Life Grows", "Sự sống lớn lên"),
    slugs: [
      "how-plants-eat-sunlight",
      "why-leaves-change-color",
      "how-mushrooms-connect-forests",
      "how-seeds-travel",
      "how-evolution-works",
      "what-dna-does",
    ],
  },
  {
    id: "earth",
    icon: "🌋",
    color: "earth",
    name: t("Restless Earth", "Trái Đất chuyển mình"),
    slugs: [
      "why-do-earthquakes-happen",
      "how-volcanoes-erupt",
      "how-lightning-forms",
      "how-typhoons-form",
      "how-mountains-grow",
      "singing-sand-dunes",
      "why-did-lake-nyos-explode",
    ],
  },
  {
    id: "light",
    icon: "🌈",
    color: "sky",
    name: t("Light, Color and Sound", "Ánh sáng, màu sắc, âm thanh"),
    slugs: [
      "why-the-sky-is-blue",
      "how-music-makes-sound",
      "how-fireworks-get-colors",
      "how-rainbows-form",
      "aurora-lights",
    ],
  },
  {
    id: "everyday",
    icon: "🍿",
    color: "ember",
    name: t("Everyday Magic", "Phép màu quanh ta"),
    slugs: [
      "why-popcorn-pops",
      "how-soap-works",
      "how-magnets-work",
      "why-bread-rises",
      "how-airplanes-stay-up",
      "how-batteries-work",
      "how-small-is-an-atom",
    ],
  },
  {
    id: "builders",
    icon: "🏛️",
    color: "earth",
    name: t("Builders and Inventors", "Nhà xây dựng và phát minh"),
    slugs: [
      "roman-concrete",
      "great-pyramid",
      "how-silk-is-made",
      "why-bridges-stand",
      "how-writing-began",
      "how-angkor-managed-water",
      "how-maps-got-better",
    ],
  },
  {
    id: "stars",
    icon: "✨",
    color: "night",
    name: t("Stars and Big Mysteries", "Sao và bí ẩn lớn"),
    slugs: [
      "what-are-shooting-stars",
      "why-stars-twinkle",
      "how-big-is-space",
      "why-the-sun-shines",
      "how-telescopes-see-the-past",
      "time-near-black-holes",
    ],
  },
];

export type ReadyPath = LearningPath & { readonly wonders: readonly [Wonder, ...Wonder[]] };

// The paths that have something to play, each with its wonders in path order.
export function readyPaths(wonders: readonly Wonder[], paths: readonly LearningPath[] = PATHS): readonly ReadyPath[] {
  const bySlug = new Map<string, Wonder>(wonders.map((wonder) => [wonder.slug, wonder]));
  return paths.flatMap((path) => {
    const [first, ...rest] = path.slugs.flatMap((slug) => bySlug.get(slug) ?? []);
    return first ? [{ ...path, wonders: [first, ...rest] as const }] : [];
  });
}
