import { createContext, useContext } from "react";

// What the play screen gives a lab. Without it a lab is as tall as it likes,
// as on the Plus page and the story cards.
export type LabRoom = {
  // The picture shrinks until the whole lab fits this height. If the controls
  // are still too tall, they scroll under the picture.
  readonly height: number;
  // Hears every setting, so a hint can start from where the child is.
  readonly onInput: (input: unknown) => void;
  // Hears each try that counts: a setting left alone, a flight that ended, a check.
  readonly onTry: (input: unknown) => void;
};
export const LabRoomContext = createContext<LabRoom | null>(null);

// A lab shown only as a picture, at this input: the scene alone, with no
// controls, sound or missions. It glides when the input changes if it `moves`,
// and otherwise stands still.
export type LabStill = { readonly input: unknown; readonly moves: boolean };
export const LabStillContext = createContext<LabStill | null>(null);
export const useStill = (): boolean => useContext(LabStillContext) !== null;
