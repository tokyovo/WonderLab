import { describe, expect, it } from "vitest";
import { toOneSpelling, vietnameseIssues } from "./vietnamese.ts";

describe("one spelling for each word", () => {
  it.each([
    ["Khoảng 4,5 tỷ năm trước", "tỉ", "tỷ"],
    ["Tỷ lệ này cao hơn", "tỉ", "Tỷ"],
    ["dài 3 ki-lô-mét", "kilômét", "ki-lô-mét"],
    ["rộng 60 xăng-ti-mét.", "xentimét", "xăng-ti-mét"],
    ["cao 2 centimét", "xentimét", "centimét"],
    ["dày 1 mi-li-mét", "milimét", "mi-li-mét"],
    ["nặng 90 ki-lô-gam", "kilôgam", "ki-lô-gam"],
    ["gần 900 mi-li-gam bùn", "miligam", "mi-li-gam"],
    ["Trong mây giông có điện", "dông", "giông"],
    ["một lỗ đen nặng gấp bốn triệu lần Mặt Trời", "hố đen", "lỗ đen"],
    ["Rô-bốt chở các đĩa", "robot", "Rô-bốt"],
    ["núi lửa lớn nhất Hệ Mặt Trời", "hệ Mặt Trời", "Hệ Mặt Trời"],
    ["trong hệ mặt trời", "hệ Mặt Trời", "hệ mặt trời"],
    ["giống kăng-gu-ru", "chuột túi", "kăng-gu-ru"],
  ])("%s", (text, write, not) => {
    expect(vietnameseIssues(text)).toEqual([`write "${write}", not "${not}"`]);
  });

  it.each([
    "Họ tỉ mỉ đo 3 kilômét, tức 4,5 tỉ milimét.",
    "Kỳ giông axolotl là loài kỳ giông hay cười.",
    'Tên lấy từ vở kịch “Giông tố”.',
    "Lỗ đen ở giữa mắt cho ánh sáng đi vào.",
    "Hệ Mặt Trời rất rộng. Hệ Mặt Trời có tám hành tinh.\n\nHệ Mặt Trời ở trong Ngân Hà.",
  ])("leaves alone: %s", (text) => {
    expect(vietnameseIssues(text)).toEqual([]);
  });

  it("looks past an exception for a real one, and names each spelling once", () => {
    expect(vietnameseIssues("Con kỳ giông nghe cơn giông, rồi thêm một cơn giông nữa.")).toEqual(['write "dông", not "giông"']);
  });

  it("finds a letter and its accent written apart", () => {
    expect(vietnameseIssues("4 tỷ năm".normalize("NFD"))).toHaveLength(1);
  });
});

describe("the names of substances", () => {
  it.each([
    ["Axit sunfuric và axit amin tan trong nước.", "Sulfuric acid và amino acid tan trong nước."],
    ["Oxy già không phải là oxy.", "Oxy già không phải là oxygen."],
    ["Sắt bị oxy hóa. Hiđrô nhẹ hơn heli.", "Sắt bị oxy hóa. Hydrogen nhẹ hơn helium."],
    ["Cây nhả khí cacbonic, tức cacbon đioxit.", "Cây nhả khí carbonic, tức carbon dioxide."],
    ["Goliath, Flo, Fifi và khí flo", "Goliath, Flo, Fifi và khí fluorine"],
    ["Thế kỉ 19, một kĩ sư vật lí kì lạ", "Thế kỷ 19, một kỹ sư vật lý kỳ lạ"],
    ["Nói lí nhí về 4 tỉ hạt li ti", "Nói lí nhí về 4 tỉ hạt li ti"],
    ["Mặt trời mọc. Tấm pin mặt trời hướng về mặt trời.", "Mặt Trời mọc. Tấm pin mặt trời hướng về Mặt Trời."],
    ["Than antraxit và ADN", "Than antraxit và DNA"],
  ])("%s", (text, written) => {
    expect(toOneSpelling(text)).toBe(written);
    expect(vietnameseIssues(written)).toEqual([]);
  });
});

describe("the reader", () => {
  it.each(["Vì sao bụng em kêu ọc ọc?", "Em có biết không?", "Trái Đất to bằng ngần này so với em"])("is not em: %s", (text) => {
    expect(vietnameseIssues(text)).toEqual([expect.stringContaining('the reader is "bạn"')]);
  });

  it.each(["Bạn có biết không?", "Em bé khóc. Mẹ bế em lên.", "Trong 100 trẻ, khoảng 5 em bị hen.", "Người em bay trước.", "Chị dắt em đi học.", "Trưng Trắc, con gái Lạc tướng Mê Linh, cùng em là Trưng Nhị nổi dậy.", "Nó xem ti vi."])("is not every em: %s", (text) => {
    expect(vietnameseIssues(text)).toEqual([]);
  });
});
