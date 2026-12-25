// Before the guess, a wonder shows its own picture. These pictures draw the right
// answer, so there the wonder's emoji stands in for them.
//
// `answer` is the right choice in English, as it was when the picture was judged.
// The test fails when the guess changes, so somebody looks at the picture again.
type Giveaway = { readonly answer: string; readonly shows: string };

export const GIVEAWAYS: Readonly<Record<string, Giveaway>> = {
  "glowing-oceans": { answer: "Something bumps them", shows: "The water glows where the boat and the child stir it." },
  "how-batteries-work": { answer: "Two different metals in salty water", shows: "Two different metals in water light a bulb." },
  "how-evolution-works": { answer: "Birds missed the dark ones, so they had more young", shows: "A bird sees the pale moth on dark bark and misses the dark ones." },
  "how-floating-markets-work": { answer: "The hollow boat", shows: "A hollow boat is loaded with pineapples." },
  "how-geckos-climb-walls": { answer: "Masses of tiny hairs", shows: "The toe is enlarged, and it is full of tiny hairs." },
  "how-lightning-forms": { answer: "Bits of ice", shows: "Ice crystals bump inside the cloud." },
  "how-mountains-grow": { answer: "That rock was once under the sea", shows: "Shells ride up with the rock from the layers below." },
  "how-muscles-get-strong": { answer: "Brain and muscles learned to team up", shows: "Nerves run from the brain into the arm." },
  "how-seeds-travel": { answer: "A bird", shows: "A bird flies off with a chilli." },
  "how-ships-of-steel-float": { answer: "The air inside its shape", shows: "The hull is full of air." },
  "how-silk-is-made": { answer: "One very long thread", shows: "One thread runs from the cocoon to the reel." },
  "how-writing-began": { answer: "Counting things like grain", shows: "The clay tablet has counting marks beside an ear of grain." },
  "how-your-stomach-digests": { answer: "Acid and a tiny cutter", shows: "Scissors cut the egg in a pool of acid." },
  "tardigrades-in-space": { answer: "Dry out almost completely", shows: "The water bear shrivels as a drop leaves it." },
  "the-deepest-place-on-earth": { answer: "It ends 2 km under water", shows: "The mountain stands in the trench with its top under water." },
  "time-near-black-holes": { answer: "Many hours", shows: "The clock at home has run far longer than the one on the ship." },
  "what-dna-does": { answer: "A small copy is sent out", shows: "A short copy leaves for the builder, along an arrow." },
  "why-do-earthquakes-happen": { answer: "The very tall tower", shows: "The tall tower sways." },
  "why-is-the-ocean-blue": { answer: "Almost black", shows: "The red fish turns black on its way down." },
  "why-leaves-change-color": { answer: "It was hiding in the leaf all summer", shows: "Yellow spots sit in the green leaf." },
  "why-the-sea-is-salty": { answer: "Rocks on land", shows: "A river carries salt down from the mountain." },
  "why-the-sky-is-blue": { answer: "The air bounced it away", shows: "Blue light bounces off the air in all directions." },
  "why-the-sun-shines": { answer: "Tiny bits of hydrogen join together", shows: "Two bits of hydrogen meet and give off light." },
  "why-we-dream": { answer: "Almost like an awake brain's", shows: "The sleeper's brain waves are quick and small." },
  "why-we-get-deja-vu": { answer: "It is arranged like a place you forgot", shows: "The outline of another place lies over this one." },
  "why-we-sleep": { answer: "A sleepy signal in your brain", shows: "The thought bubble holds a sleepy brain." },
  "why-you-yawn": { answer: "Scientists are still not sure", shows: "The thought bubble holds a question mark, and oxygen crossed out." },
};

export const showsPicture = (slug: string): boolean => !Object.hasOwn(GIVEAWAYS, slug);
