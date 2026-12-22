import { Redirect, useLocalSearchParams } from "expo-router";
import { WONDERS } from "../../play/content.ts";
import { Player } from "../../play/player.tsx";

export default function PlayScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const wonder = WONDERS.find((w) => w.id === id);
  return wonder ? <Player key={wonder.id} wonder={wonder} /> : <Redirect href="/" />;
}
