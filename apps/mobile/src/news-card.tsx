import { useApp } from "./app-provider.tsx";
import { UI } from "./copy.ts";
import { unseenNews } from "./news.ts";
import { Button, Card, Heading, Txt } from "./ui.tsx";

export function NewsCard() {
  const { family, dispatch, locale } = useApp();
  const t = UI[locale];
  const news = unseenNews(family.newsSeen);
  if (!news) return null;
  const { title, lines } = news[locale];
  return (
    <Card testID="news">
      <Txt size={15} bold tone="accent">
        {t.news}
      </Txt>
      <Heading>{title}</Heading>
      {lines.map((line) => (
        <Txt key={line}>{line}</Txt>
      ))}
      <Button testID="news-close" label={t.close} accessibilityLabel={`${t.close}: ${t.news}`} onPress={() => dispatch({ type: "closeNews" })} />
    </Card>
  );
}
