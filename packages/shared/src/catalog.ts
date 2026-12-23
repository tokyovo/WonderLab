import { CATEGORIES, DEPTH_LEVELS, LOCALES, type Category, type Topic } from "./domain.ts";
import { enrichTopic } from "./enrich.ts";
import { enrichmentFor } from "./enrichments.ts";
import { parseTopic } from "./validate.ts";
import { antikytheraMechanism } from "./topics/antikythera-mechanism.ts";
import { auroraLights } from "./topics/aurora-lights.ts";
import { bloodFallsAntarctica } from "./topics/blood-falls-antarctica.ts";
import { boilingRiverAmazon } from "./topics/boiling-river-amazon.ts";
import { conDaoSeaTurtles } from "./topics/con-dao-sea-turtles.ts";
import { deathValleySailingStones } from "./topics/death-valley-sailing-stones.ts";
import { dongSonBronzeDrums } from "./topics/dong-son-bronze-drums.ts";
import { glowingOceans } from "./topics/glowing-oceans.ts";
import { greatBarrierReefCorals } from "./topics/great-barrier-reef-corals.ts";
import { greatPyramid } from "./topics/great-pyramid.ts";
import { haLongBayKarstTowers } from "./topics/ha-long-bay-karst-towers.ts";
import { hoiAnJapaneseBridge } from "./topics/hoi-an-japanese-bridge.ts";
import { howAirplanesStayUp } from "./topics/how-airplanes-stay-up.ts";
import { howCutsHeal } from "./topics/how-cuts-heal.ts";
import { howDoRocketsLaunch } from "./topics/how-do-rockets-launch.ts";
import { howEclipsesHappen } from "./topics/how-eclipses-happen.ts";
import { howEyesSeeColor } from "./topics/how-eyes-see-color.ts";
import { howLightningForms } from "./topics/how-lightning-forms.ts";
import { howRainbowsForm } from "./topics/how-rainbows-form.ts";
import { howSoapWorks } from "./topics/how-soap-works.ts";
import { lakeHillierPinkLake } from "./topics/lake-hillier-pink-lake.ts";
import { mekongDeltaFloods } from "./topics/mekong-delta-floods.ts";
import { midAutumnMoonTides } from "./topics/mid-autumn-moon-tides.ts";
import { muCangChaiRiceTerraces } from "./topics/mu-cang-chai-rice-terraces.ts";
import { mySonChamTowers } from "./topics/my-son-cham-towers.ts";
import { namibiaFairyCircles } from "./topics/namibia-fairy-circles.ts";
import { octopusRnaAndColor } from "./topics/octopus-rna-and-color.ts";
import { phoBrothChemistry } from "./topics/pho-broth-chemistry.ts";
import { polynesianWayfinding } from "./topics/polynesian-wayfinding.ts";
import { romanConcrete } from "./topics/roman-concrete.ts";
import { singingSandDunes } from "./topics/singing-sand-dunes.ts";
import { sonDoongCaveJungle } from "./topics/son-doong-cave-jungle.ts";
import { tardigradesInSpace } from "./topics/tardigrades-in-space.ts";
import { tetLunarCalendar } from "./topics/tet-lunar-calendar.ts";
import { theMoonKeepsOneFace } from "./topics/the-moon-keeps-one-face.ts";
import { timeNearBlackHoles } from "./topics/time-near-black-holes.ts";
import { vaccinesTrainImmunity } from "./topics/vaccines-train-immunity.ts";
import { vietnameseWaterPuppetry } from "./topics/vietnamese-water-puppetry.ts";
import { whatAreShootingStars } from "./topics/what-are-shooting-stars.ts";
import { whyBreadRises } from "./topics/why-bread-rises.ts";
import { whyCoffeeWakesYouUp } from "./topics/why-coffee-wakes-you-up.ts";
import { whyDidLakeNyosExplode } from "./topics/why-did-lake-nyos-explode.ts";
import { whyDoCatsPurr } from "./topics/why-do-cats-purr.ts";
import { whyDoEarthquakesHappen } from "./topics/why-do-earthquakes-happen.ts";
import { whyDoKnucklesCrack } from "./topics/why-do-knuckles-crack.ts";
import { whyFingersWrinkleInWater } from "./topics/why-fingers-wrinkle-in-water.ts";
import { whyIceFloats } from "./topics/why-ice-floats.ts";
import { whyIsTheOceanBlue } from "./topics/why-is-the-ocean-blue.ts";
import { whyMagnetsStick } from "./topics/why-magnets-stick.ts";
import { whyMarsIsRed } from "./topics/why-mars-is-red.ts";
import { whyPopcornPops } from "./topics/why-popcorn-pops.ts";
import { whySaturnHasFlatRings } from "./topics/why-saturn-has-flat-rings.ts";
import { whyTheSkyIsBlue } from "./topics/why-the-sky-is-blue.ts";
import { whyTheSunShines } from "./topics/why-the-sun-shines.ts";
import { whyVenusIsSoHot } from "./topics/why-venus-is-so-hot.ts";
import { whyWeDream } from "./topics/why-we-dream.ts";
import { whyWeGetDejaVu } from "./topics/why-we-get-deja-vu.ts";
import { whyWeGetGoosebumps } from "./topics/why-we-get-goosebumps.ts";
import { whyWeHiccup } from "./topics/why-we-hiccup.ts";
import { whyWeYawn } from "./topics/why-we-yawn.ts";

const PHASE1_CORES = [
  whyTheSkyIsBlue,
  howAirplanesStayUp,
  timeNearBlackHoles,
  theMoonKeepsOneFace,
  octopusRnaAndColor,
  tardigradesInSpace,
  glowingOceans,
  auroraLights,
  greatPyramid,
  romanConcrete,
  whyWeDream,
  vaccinesTrainImmunity,
] as const;

export const PHASE1_SLUGS = PHASE1_CORES.map((topic) => topic.slug);

const NEW_TOPICS: readonly Topic[] = [
  whyDoCatsPurr,
  whyIsTheOceanBlue,
  whyDoEarthquakesHappen,
  howDoRocketsLaunch,
  tetLunarCalendar,
  midAutumnMoonTides,
  mekongDeltaFloods,
  phoBrothChemistry,
  haLongBayKarstTowers,
  sonDoongCaveJungle,
  whyIceFloats,
  howSoapWorks,
  whyMarsIsRed,
  bloodFallsAntarctica,
  singingSandDunes,
  dongSonBronzeDrums,
  whyWeGetGoosebumps,
  howCutsHeal,
  whyPopcornPops,
  whySaturnHasFlatRings,
  whatAreShootingStars,
  whyWeGetDejaVu,
  whyDidLakeNyosExplode,
  polynesianWayfinding,
  vietnameseWaterPuppetry,
  muCangChaiRiceTerraces,
  whyCoffeeWakesYouUp,
  whyDoKnucklesCrack,
  howLightningForms,
  whyMagnetsStick,
  whyTheSunShines,
  whyVenusIsSoHot,
  conDaoSeaTurtles,
  namibiaFairyCircles,
  deathValleySailingStones,
  mySonChamTowers,
  whyWeHiccup,
  howEyesSeeColor,
  howRainbowsForm,
  whyBreadRises,
  howEclipsesHappen,
  greatBarrierReefCorals,
  lakeHillierPinkLake,
  boilingRiverAmazon,
  hoiAnJapaneseBridge,
  antikytheraMechanism,
  whyFingersWrinkleInWater,
  whyWeYawn,
];

const RAW_TOPICS: readonly Topic[] = [
  ...PHASE1_CORES.map((core) => enrichTopic(core, enrichmentFor(core.slug))),
  ...NEW_TOPICS,
];

export const TOPICS: readonly Topic[] = RAW_TOPICS.map((topic) => {
  const parsed = parseTopic(topic);
  if (!parsed.ok) {
    throw new Error(`Catalog topic failed validation: ${topic.slug}`);
  }
  return parsed.value;
});

export function getTopicBySlug(slug: string): Topic | undefined {
  return TOPICS.find((topic) => topic.slug === slug);
}

export function catalogCategories(): readonly Category[] {
  return CATEGORIES;
}

export function relatedTopics(topic: Topic, catalog: readonly Topic[] = TOPICS): Topic[] {
  return topic.relatedSlugs.map((slug) => {
    const related = catalog.find((item) => item.slug === slug);
    if (!related) {
      throw new Error(`Missing related topic ${slug} for ${topic.slug}`);
    }
    return related;
  });
}

export function assertCatalogComplete(topics: readonly Topic[] = TOPICS): void {
  if (topics.length !== 60) {
    throw new Error(`Expected 60 topics, found ${topics.length}`);
  }
  const slugs = new Set<string>();
  const categories = new Set<Category>();
  for (const slug of PHASE1_SLUGS) {
    if (!topics.some((topic) => topic.slug === slug)) {
      throw new Error(`Missing Phase 1 topic ${slug}`);
    }
  }
  for (const topic of topics) {
    if (slugs.has(topic.slug)) {
      throw new Error(`Duplicate slug ${topic.slug}`);
    }
    slugs.add(topic.slug);
    categories.add(topic.category);
    if (topic.vocabulary.length < 3 || topic.vocabulary.length > 6) {
      throw new Error(`${topic.slug} needs 3 to 6 vocabulary terms`);
    }
    for (const related of topic.relatedSlugs) {
      if (!topics.some((item) => item.slug === related)) {
        throw new Error(`${topic.slug} related slug ${related} is missing`);
      }
      if (related === topic.slug) {
        throw new Error(`${topic.slug} cannot relate to itself`);
      }
    }
    for (const locale of LOCALES) {
      for (const level of DEPTH_LEVELS) {
        const variant = topic.content[locale][level];
        if (variant.body.length < 80) {
          throw new Error(`${topic.slug} ${locale} ${level} body is too short`);
        }
        if (!variant.previewQuestion) {
          throw new Error(`${topic.slug} ${locale} ${level} missing preview question`);
        }
      }
      const kids = topic.content[locale].kids;
      const explorer = topic.content[locale].explorer;
      const deep = topic.content[locale].deep_dive;
      if (!kids.tryAtHome || !explorer.tryAtHome) {
        throw new Error(`${topic.slug} ${locale} missing try-at-home`);
      }
      if (deep.openQuestions.length !== 3) {
        throw new Error(`${topic.slug} ${locale} needs three open questions`);
      }
      if (kids.body === deep.body) {
        throw new Error(`${topic.slug} ${locale} reuses kids copy for deep dive`);
      }
    }
    if (topic.content.en.adult.title === topic.content.vi.adult.title) {
      throw new Error(`${topic.slug} uses the same adult title in en and vi`);
    }
  }
  for (const category of CATEGORIES) {
    if (!categories.has(category)) {
      throw new Error(`Catalog missing category ${category}`);
    }
  }
}
