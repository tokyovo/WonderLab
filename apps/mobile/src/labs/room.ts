import { createContext } from "react";

// What the play screen gives a lab. Without it a lab is as tall as it likes,
// as on the Plus page and the story cards.
export type LabRoom = {
  // The picture shrinks until the whole lab fits this height. If the controls
  // are still too tall, they scroll under the picture.
  readonly height: number;
  // Hears every setting, so a hint can start from where the child is.
  readonly onInput: (input: unknown) => void;
};
export const LabRoomContext = createContext<LabRoom | null>(null);
