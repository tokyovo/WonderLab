// What Home tells a family once after a big change. Newest first. A small fix
// gets no entry and stays silent.
import type { Locale } from "@wonderlab/shared";

type Lines = readonly [string] | readonly [string, string] | readonly [string, string, string];
type Words = { readonly title: string; readonly lines: Lines };

// The id is the day the entry was written. A second one on the same day gets a
// "b" after it. Later ids sort after earlier ones, which unseenNews needs.
export type News = { readonly id: string } & Readonly<Record<Locale, Words>>;

export const NEWS: readonly [News, ...News[]] = [
  {
    id: "2026-12-28",
    en: {
      title: "Your animal comes along!",
      lines: [
        "It cheers when you win a star, and thinks along when a question is tricky.",
        "Winning a badge is now a real celebration.",
        "Nothing found, or a locked wonder? There is always something to try.",
      ],
    },
    vi: {
      title: "Bạn thú của bạn cùng chơi!",
      lines: [
        "Bạn ấy reo vui khi bạn được sao, và cùng nghĩ khi gặp câu khó.",
        "Giành huy hiệu giờ vui như một bữa tiệc nhỏ.",
        "Tìm chưa thấy, hay gặp bài còn khóa? Lúc nào cũng có thứ để thử.",
      ],
    },
  },
  {
    id: "2026-12-26",
    en: {
      title: "WonderLab now updates itself",
      lines: [
        "When the phone is online, new things arrive by themselves. You see them the next time you open the app.",
        "The app has a new icon: a W reaching for a star.",
        "For grown-ups: Settings has a switch for crash reports.",
      ],
    },
    vi: {
      title: "WonderLab giờ tự cập nhật",
      lines: [
        "Khi điện thoại có mạng, những điều mới sẽ tự về. Lần sau mở ứng dụng là bạn thấy.",
        "Ứng dụng có biểu tượng mới: chữ W vươn tới một ngôi sao.",
        "Dành cho người lớn: phần Cài đặt có nút bật tắt báo cáo sự cố.",
      ],
    },
  },
];

const NEWS_ID = /^\d{4}-\d\d-\d\d[a-z]?$/;
export const isNewsId = (value: unknown): value is string => typeof value === "string" && NEWS_ID.test(value);

export const newestNews = (news: typeof NEWS = NEWS): string => news[0].id;

// Only ever the newest: a family that missed three hears of one. After a way
// back to an older version its news is older than what was seen, so it is quiet.
export function unseenNews(seen: string | null, news: typeof NEWS = NEWS): News | null {
  return seen === null || seen < news[0].id ? news[0] : null;
}
