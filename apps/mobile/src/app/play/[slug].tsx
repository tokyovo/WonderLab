import { getTopicBySlug, type Wonder } from "@wonderlab/shared";
import { useLocalSearchParams } from "expo-router";
import { useAccess, useApp } from "../../app-provider.tsx";
import { UI } from "../../copy.ts";
import { Ideas } from "../../ideas.tsx";
import { LockedWonder } from "../../locked.tsx";
import { Player } from "../../play-screen.tsx";
import { PlainScreen } from "../../reading-screen.tsx";
import { Art, Txt } from "../../ui.tsx";
import { getWonder } from "../../wonders.ts";

export default function PlayScreen() {
  const { locale } = useApp();
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const wonder = typeof slug === "string" ? getWonder(slug) : null;
  if (wonder) return <Gate key={wonder.slug} wonder={wonder} />;
  return (
    <PlainScreen testID="screen-play-not-found">
      <Txt>{UI[locale].notFound}</Txt>
      <Ideas />
    </PlainScreen>
  );
}

function Gate({ wonder }: { wonder: Wonder }) {
  const { locale } = useApp();
  const access = useAccess(wonder.slug);
  if (access === "open") return <Player wonder={wonder} />;
  const picture = getTopicBySlug(wonder.slug)?.illustrationSvg;
  return (
    <LockedWonder
      testID="screen-play-locked"
      wonder={wonder}
      art={picture ? <Art svg={picture} /> : null}
      title={wonder.title[locale]}
      dek={wonder.hook[locale]}
      question={wonder.guess.question[locale]}
    />
  );
}
