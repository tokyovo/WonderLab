# WonderLab Google Play store listing (EN and VI)

Copy for the Tokyovo Play Console listing of `com.tokyovo.wonderlab`
v0.4.0 (versionCode 2). Every limited field sits in a fenced block
under a `<!-- field: … -->` marker. To check lengths, run this:

```bash
python3 docs/play-store/check-listing.py
```

The script counts Unicode code points, prints each count, and exits
non-zero if a field is over its limit. The counts below are its output
from the last edit.

## App details

| Field | Value |
| --- | --- |
| App name | WonderLab |
| Default language | English (United States), en-US |
| Translations | English (Australia), en-AU; Vietnamese, vi |
| App or game | App |
| Free or paid | Free, with one in-app purchase (`wonderlab_plus`) |
| Category | Education |
| Tags (pick up to 5 in Console) | Education, Science, Reference, Kids, Learning |
| Contact email | mr.nhatvo@gmail.com |
| Website (optional) | https://wonderlab.mr-nhatvo.workers.dev |
| Privacy policy URL | https://wonderlab.mr-nhatvo.workers.dev/privacy |

en-AU uses the same text as en-US. The copy avoids spellings that
differ between the two, such as "color" and "colour".

## Title (max 30)

<!-- field: title-en max=30 -->
```text
WonderLab
```

<!-- field: title-vi max=30 -->
```text
WonderLab
```

## Short description (max 80)

<!-- field: short-en max=80 -->
```text
Science and wonder in English and Vietnamese, from Kids to Deep Dive.
```

<!-- field: short-vi max=80 -->
```text
Khoa học và điều kỳ thú song ngữ Anh – Việt, từ Thiếu nhi đến Đào sâu.
```

| Field | Code points | Limit |
| --- | --- | --- |
| short-en | 69 | 80 |
| short-vi | 70 | 80 |

## Full description (max 4000)

<!-- field: full-en max=4000 -->
```text
Why do cats purr? Why is the ocean blue? What makes the ground shake in an earthquake?

WonderLab answers 40 big questions about science, space, nature, the human body, history, and strange phenomena. Every topic is written in English and Vietnamese, and at four depth levels, so the whole family can read about the same idea together.

FOUR DEPTH LEVELS
• Kids 6–9: short, warm explanations with simple words and a try-at-home activity
• Explorer 10–14: more detail, plus an experiment to try at home
• Everyday Adult: clear answers for curious grown-ups
• Deep Dive: the real science, plus the questions researchers are still asking

Each level is written for its own readers. Kids copy is never reused for Deep Dive.

TWO LANGUAGES, SIDE BY SIDE
Read English and Vietnamese together, or pick one. It works well for bilingual families, language learners, and anyone curious in either language.

MADE FOR CURIOUS MINDS
• A daily topic, with a "guess first" question before you read
• Illustrations for every topic
• Search in English or Vietnamese, with or without accents: "ha long" finds "Hạ Long"
• Filter by subject with one tap, or let Surprise me pick a wonder you haven't read yet
• Save topics and science words to come back to
• A short quiz at every level
• Curiosity Passport: earn a stamp for each subject you explore, and climb all four levels of a topic
• Curiosity Map: see which categories you have explored
• Keep Exploring: three next wonders at the end of every topic, starting with ones you haven't read
• Read-aloud in English and Vietnamese with your device's voice, at the speed you choose
• Larger text and a high-contrast mode for comfortable reading
• Topics you have opened stay readable offline

FREE, WITH ONE OPTIONAL PURCHASE
15 topics are free at all four levels and in both languages, and Today's Wonder is free to read every day. WonderLab Plus opens the whole library with a single payment. It is not a subscription.

PRIVATE BY DESIGN
No accounts. No ads. No analytics or tracking. Your settings, saved topics, and passport stay on your device.

WonderLab is published by Tokyovo. Questions or ideas for new topics? Email mr.nhatvo@gmail.com.
```

<!-- field: full-vi max=4000 -->
```text
Vì sao mèo kêu rừ rừ? Vì sao biển có màu xanh? Điều gì khiến mặt đất rung chuyển khi động đất?

WonderLab trả lời 40 câu hỏi lớn về khoa học, vũ trụ, thiên nhiên, cơ thể người, lịch sử và những hiện tượng kỳ lạ. Mỗi chủ đề được viết bằng tiếng Anh và tiếng Việt, ở bốn mức độ sâu, để cả gia đình cùng đọc về một điều thú vị.

BỐN MỨC ĐỘ SÂU
• Thiếu nhi 6–9: giải thích ngắn gọn, ấm áp, dùng từ đơn giản, kèm một hoạt động thử ở nhà
• Khám phá 10–14: chi tiết hơn, kèm thí nghiệm để thử ở nhà
• Người lớn: câu trả lời rõ ràng cho người lớn ham tìm hiểu
• Đào sâu: khoa học thật sự, cùng những câu hỏi các nhà nghiên cứu vẫn đang tìm lời giải

Mỗi mức độ được viết riêng cho người đọc của nó. Nội dung Thiếu nhi không bao giờ được dùng lại cho mức Đào sâu.

HAI NGÔN NGỮ, ĐẶT CẠNH NHAU
Đọc song song tiếng Anh và tiếng Việt, hoặc chọn một ngôn ngữ. Rất hợp với gia đình song ngữ, người học ngoại ngữ và bất kỳ ai tò mò, bằng ngôn ngữ nào cũng được.

DÀNH CHO NHỮNG TÂM HỒN TÒ MÒ
• Chủ đề mỗi ngày, kèm câu hỏi "đoán trước" trước khi đọc
• Hình minh họa cho mọi chủ đề
• Tìm kiếm bằng tiếng Việt hoặc tiếng Anh, có dấu hay không dấu đều được: "ha long" vẫn ra "Hạ Long"
• Lọc theo lĩnh vực chỉ với một chạm, hoặc để nút Bất ngờ cho tôi chọn giúp một chủ đề bạn chưa đọc
• Lưu chủ đề và từ khoa học để xem lại
• Câu đố ngắn ở mọi mức độ
• Hộ chiếu Khám phá: nhận con dấu cho mỗi lĩnh vực bạn khám phá, và leo đủ bốn mức của một chủ đề
• Bản đồ Tò mò: xem bạn đã khám phá những lĩnh vực nào
• Khám phá tiếp: ba điều kỳ diệu tiếp theo ở cuối mỗi chủ đề, ưu tiên những gì bạn chưa đọc
• Nghe đọc bằng tiếng Anh và tiếng Việt với giọng đọc của thiết bị, theo tốc độ bạn chọn
• Chữ lớn hơn và chế độ tương phản cao để đọc thoải mái
• Các chủ đề đã mở vẫn đọc được khi không có mạng

MIỄN PHÍ, KÈM MỘT LỰA CHỌN MUA THÊM
15 chủ đề miễn phí ở cả bốn mức độ và hai ngôn ngữ, và Kỳ diệu hôm nay luôn đọc miễn phí mỗi ngày. WonderLab Plus mở toàn bộ thư viện chỉ với một lần thanh toán, không phải gói thuê bao.

TÔN TRỌNG QUYỀN RIÊNG TƯ
Không tài khoản. Không quảng cáo. Không phân tích hay theo dõi. Cài đặt, chủ đề đã lưu và hộ chiếu của bạn chỉ nằm trên thiết bị.

WonderLab do Tokyovo phát hành. Có câu hỏi hoặc ý tưởng cho chủ đề mới? Hãy gửi email tới mr.nhatvo@gmail.com.
```

| Field | Code points | Limit |
| --- | --- | --- |
| full-en | 2179 | 4000 |
| full-vi | 2264 | 4000 |

## Graphics

| Asset | File | Status |
| --- | --- | --- |
| App icon, 512×512 PNG | `docs/play-store/app-icon-512.png`, downscaled from `apps/mobile/assets/icon.png` (1024×1024) | Ready |
| Feature graphic, 1024×500 PNG | `docs/play-store/feature-graphic-1024x500.png` | This folder; rebuild with `make-feature-graphic.py` |
| Phone screenshots, 2 to 8 | `docs/play-store/screenshots/01-discover-en.png` … `05-saved-curiosity-map.png` (5 files, 1080×1920, 9:16) | Ready; rebuild with `make-screenshots.py`. `05` still shows the 30-topic map counts: recapture it from the v0.3.0 (40-topic) Android E2E artifacts and rebuild |

## Data safety answers

These answers match the policy at `/privacy`
(source: `apps/api/src/privacy-page.ts`).

| Play Console question | Answer |
| --- | --- |
| Does your app collect or share any of the required user data types? | **No** |
| Data collected | **No data collected** |
| Data shared with third parties | **No data shared with third parties** |
| Is all of the user data collected by your app encrypted in transit? | Not asked once you answer "No" above. All traffic uses HTTPS anyway. |
| Do you provide a way for users to request that their data is deleted? | Not asked, because nothing is collected. Uninstalling the app removes all local data. |
| Account creation | The app does not let users create an account |

Why "No" is accurate:

- Settings, saved topics, saved words, passport progress and the
  offline cache live only in AsyncStorage on the device. Nothing is sent
  off the device.
- The app requests topic text from the WonderLab Worker. Those requests
  carry no user data, only the topic slug, locale and level.
- Read-aloud uses the on-device Android text-to-speech engine through
  expo-speech. The app does not record or upload audio. `app.json`
  requests no extra permissions and blocks the overlay and shared-storage
  permissions that the Expo template adds.
- The app has no ads, analytics, crash-reporting or attribution SDKs.
- WonderLab Plus uses Google Play Billing through `expo-iap`. The app
  reads the purchase on the device and sends it nowhere. It does not use
  the library's optional hosted receipt check, which would share data
  with a third party.

One caveat for Nhat to know: Cloudflare sees the IP address and user
agent of each request, and `apps/api/wrangler.jsonc` enables Workers
observability logs. Google's Data safety guidance treats data that is
transmitted off the device as "collected". It excludes data that is
processed only ephemerally or kept for operational purposes such as
security. Standard server request logs that are not used to identify or
profile users are commonly declared as "No data collected", and the
privacy policy discloses them. If you prefer the strictest reading,
disable `observability` in `wrangler.jsonc` before you submit.

## Ads

"Does your app contain ads?" **No.**

## App access

There is no login. Some topics need the WonderLab Plus purchase, so
choose the option that says part of the app is restricted. Tell the
reviewer that 15 topics are free and that `wonderlab_plus` unlocks the
rest through Google Play.

## Content rating (IARC questionnaire)

- Category: **Reference, News, or Educational**.
- Answer **No** to violence, fear, sexual content, profanity, drugs,
  alcohol, tobacco, gambling and simulated gambling. The history and
  natural-disaster topics are factual and written for children at the
  Kids level.
- Digital purchases: **Yes**. The app sells one non-consumable unlock
  with no random items.
- User interaction: **No** to user-to-user communication and sharing
  location. The share button only opens the
  Android share sheet, and the app has no chat or user-generated content.
- Expected outcome: Everyone, PEGI 3, or the local equivalent. IARC
  assigns the final rating, not us.

## Target audience: a decision for Nhat

Facts first:

- WonderLab is a general family and education app. **Kids 6–9** is one
  of four reading levels. The app is not a children's app, and its
  audience is all ages.
- The app collects no data, has no ads, has no accounts and links
  out to nothing except the email address.

Play Console asks for target age groups (5 and under, 6–8, 9–12, 13–15,
16–17, 18+). The choice has consequences:

| Option | What follows |
| --- | --- |
| **Include an under-13 group (6–8 and/or 9–12)** | The app falls under the **Families policy** (Designed for Families). You must meet its requirements: content suitable for children, a privacy policy, no ads unless from Families-certified SDKs, compliance with COPPA and similar laws, no precise location, and no account creation without a parent. WonderLab already meets these by design, but expect extra policy review on each release, and future features (ads, sign-in, analytics) must stay Families-compliant. |
| **13+ only (for example 13–15, 16–17, 18+)** | The Families policy requirements do not apply. However, Play asks whether the store listing could **unintentionally appeal to children**. The listing names a "Kids 6–9" level, so a reviewer may decide it does. If so, Play can require changes or treat the app as child-directed. |

Recommendation from the code's point of view: the app already meets the
Families requirements. Choosing **all ages, including 6–8 and 9–12**,
is the honest description of the audience and the lower-risk review
path. Choosing 13+ avoids the Families obligations but conflicts with
the "Kids 6–9" wording in the listing. **Nhat decides.** Update this
section with the choice.

## Release notes for v0.4.0, Closed testing (max 500)

<!-- field: notes-en max=500 -->
```text
New in WonderLab 0.4.0:
• WonderLab Plus: one payment opens the whole library of 40 topics. No subscription, no ads.
• 15 topics stay free at every level in both languages, and Today's Wonder is free every day
• Restore your purchase from the Saved tab
Please report bugs, purchase problems or translation issues to mr.nhatvo@gmail.com.
```

<!-- field: notes-vi max=500 -->
```text
Có gì mới trong WonderLab 0.4.0:
• WonderLab Plus: một lần thanh toán mở toàn bộ thư viện 40 chủ đề. Không thuê bao, không quảng cáo.
• 15 chủ đề vẫn miễn phí ở mọi mức độ và cả hai ngôn ngữ, Kỳ diệu hôm nay miễn phí mỗi ngày
• Khôi phục giao dịch mua trong thẻ Đã lưu
Hãy báo lỗi, sự cố mua hàng hoặc lỗi dịch tới mr.nhatvo@gmail.com.
```

| Field | Code points | Limit |
| --- | --- | --- |
| notes-en | 336 | 500 |
| notes-vi | 335 | 500 |

In the Play Console release notes box, wrap each block in language
tags, then paste:

```text
<en-US>
…notes-en…
</en-US>
<en-AU>
…notes-en…
</en-AU>
<vi>
…notes-vi…
</vi>
```
