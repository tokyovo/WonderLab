# WonderLab Google Play store listing (EN and VI)

Copy for the Tokyovo Play Console listing of `com.tokyovo.wonderlab`
v1.0.0 (versionCode 3). Every limited field sits in a fenced block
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
| Website (optional) | https://wonderlab.tokyovo.workers.dev |
| Privacy policy URL | https://wonderlab.tokyovo.workers.dev/privacy |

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
Guess it. Play it. Know it. 100 science wonders in English and Vietnamese.
```

<!-- field: short-vi max=80 -->
```text
Đoán, chơi, hiểu: 100 điều kỳ diệu khoa học bằng tiếng Việt và tiếng Anh.
```

| Field | Code points | Limit |
| --- | --- | --- |
| short-en | 74 | 80 |
| short-vi | 73 | 80 |

## Full description (max 4000)

<!-- field: full-en max=4000 -->
```text
Can you launch a rocket into space? Dance like a bee? Make a volcano go pop?

WonderLab turns 100 big questions into science you can play with. Children aged 6 to 14 guess first, try it with their own hands, and then find out why. Everything is in English and Vietnamese.

HOW A WONDER WORKS
• Guess: what do you think will happen?
• Play: drag, mix, launch, tune and test in a hands-on lab with three missions
• Discover: picture cards show the lab again and explain what you just saw
• Prove it: a few quick questions, then a badge for your collection
• Try it together: something to do away from the screen with your family

100 WONDERS TO PLAY
Rockets, black holes, volcanoes, typhoons, whales, dinosaurs, your own heart and brain. Discover Vietnam too: Hạ Long Bay, Sơn Đoòng cave, water puppets, Đông Sơn drums, phở and Tết.

MADE FOR FAMILIES
• Missions that fit the player's age, and a hint when you are stuck
• Up to four profiles on one phone, each with its own badges
• A family quiz to play together
• Twelve learning paths, so there is always a next step
• Quick Remember rounds bring back what you learned, days and weeks later
• Settings and purchases sit behind a grown-up check

READ AS DEEP AS YOU LIKE
Every wonder has a full article at four levels: Kids 6–9, Explorer 10–14, Everyday Adult and Deep Dive. Read in English, Vietnamese or both side by side. Listen with your device's voice. Every wonder lists its sources.

COMFORTABLE FOR EVERYONE
Larger text, a high-contrast mode, reduced motion, and sounds you can turn off. The wonders are built into the app, so you can play without the internet.

FREE, WITH ONE OPTIONAL PURCHASE
20 wonders are free to play and read, and Today's Wonder is free every day. WonderLab Plus opens all 100 with a single payment. It is not a subscription.

PRIVATE BY DESIGN
No accounts. No ads. No analytics or tracking. Names, badges and progress are saved on your device, and we never receive them.

WonderLab is published by Tokyovo. Questions or ideas for new topics? Email mr.nhatvo@gmail.com.
```

<!-- field: full-vi max=4000 -->
```text
Bạn có phóng được tên lửa lên vũ trụ không? Có biết nhảy điệu của loài ong? Có làm núi lửa phun được không?

WonderLab biến 100 câu hỏi lớn thành những trò chơi khoa học. Trẻ từ 6 đến 14 tuổi đoán trước, tự tay thử, rồi khám phá vì sao. Tất cả đều có tiếng Việt và tiếng Anh.

MỖI ĐIỀU KỲ DIỆU CHƠI THẾ NÀO?
• Đoán: bạn nghĩ chuyện gì sẽ xảy ra?
• Chơi: kéo, trộn, phóng, chỉnh và thử trong phòng thí nghiệm với ba nhiệm vụ
• Khám phá: những thẻ hình cho xem lại thí nghiệm và giải thích điều bạn vừa thấy
• Thử tài: vài câu hỏi nhanh, rồi nhận huy hiệu cho bộ sưu tập
• Cùng làm: một hoạt động rời màn hình dành cho cả nhà

100 ĐIỀU KỲ DIỆU ĐỂ CHƠI
Tên lửa, hố đen, núi lửa, bão, cá voi, khủng long, trái tim và bộ não của chính bạn. Và cả Việt Nam: vịnh Hạ Long, hang Sơn Đoòng, múa rối nước, trống đồng Đông Sơn, phở và Tết.

DÀNH CHO GIA ĐÌNH
• Nhiệm vụ vừa sức từng lứa tuổi, bí thì có gợi ý
• Tối đa bốn hồ sơ trên một điện thoại, mỗi bạn có huy hiệu riêng
• Câu đố gia đình để cả nhà cùng chơi
• Mười hai lộ trình học, lúc nào cũng có bước tiếp theo
• Những lượt ôn ngắn giúp nhớ lại điều đã học sau vài ngày, vài tuần
• Cài đặt và mua hàng nằm sau bước kiểm tra dành cho người lớn

ĐỌC SÂU TỚI ĐÂU TÙY BẠN
Mỗi điều kỳ diệu có một bài viết đầy đủ ở bốn mức: Thiếu nhi 6–9, Khám phá 10–14, Người lớn và Đào sâu. Đọc tiếng Việt, tiếng Anh hoặc cả hai cạnh nhau. Nghe đọc bằng giọng của thiết bị. Mỗi điều kỳ diệu đều ghi rõ nguồn tham khảo.

THOẢI MÁI CHO MỌI NGƯỜI
Chữ lớn hơn, chế độ tương phản cao, giảm chuyển động và âm thanh có thể tắt. Các điều kỳ diệu có sẵn trong ứng dụng, nên không có mạng vẫn chơi được.

MIỄN PHÍ, KÈM MỘT LỰA CHỌN MUA THÊM
20 điều kỳ diệu được chơi và đọc miễn phí, và Kỳ diệu hôm nay miễn phí mỗi ngày. WonderLab Plus mở cả 100 chỉ với một lần thanh toán, không phải gói thuê bao.

TÔN TRỌNG QUYỀN RIÊNG TƯ
Không tài khoản. Không quảng cáo. Không phân tích hay theo dõi. Tên, huy hiệu và tiến trình được lưu trên thiết bị của bạn, chúng tôi không bao giờ nhận được.

WonderLab do Tokyovo phát hành. Có câu hỏi hoặc ý tưởng cho chủ đề mới? Hãy gửi email tới mr.nhatvo@gmail.com.
```

| Field | Code points | Limit |
| --- | --- | --- |
| full-en | 2051 | 4000 |
| full-vi | 2113 | 4000 |

## Graphics

| Asset | File | Status |
| --- | --- | --- |
| App icon, 512×512 PNG | `docs/play-store/app-icon-512.png`, downscaled from `apps/mobile/assets/icon.png` (1024×1024) | Ready |
| Feature graphic, 1024×500 PNG | `docs/play-store/feature-graphic-1024x500.png` | This folder; rebuild with `make-feature-graphic.py <captures folder>` |
| Phone screenshots, 2 to 8 | `docs/play-store/screenshots/en/` and `screenshots/vi/` (8 files each, 1080×1920, 9:16, in the order of their numbers) | Rebuild with `capture-screens.mjs`, then `make-screenshots.py <captures folder>` |

The English set goes with en-US and en-AU, the Vietnamese set with vi. Play asks
for alt text of at most 140 characters with each picture:

| File | English | Vietnamese |
| --- | --- | --- |
| `01-rocket.png` | Rocket lab: the rocket has passed the edge of space and won three stars. | Thí nghiệm tên lửa: tên lửa đã vượt ranh giới vũ trụ và giành ba sao. |
| `02-popcorn.png` | Popcorn lab: at 190 °C the pot is full of popped corn. | Thí nghiệm bỏng ngô: ở 190 °C, nồi đầy bỏng đã nổ. |
| `03-home.png` | Home with Today's Wonder, a sleeping cat, and a Play button. | Trang Nhà với Kỳ diệu hôm nay, một chú mèo đang ngủ và nút Chơi. |
| `04-story.png` | A picture card explains how tiny muscles raise the hairs on your skin. | Thẻ hình giải thích cơ tí hon kéo lông trên da dựng lên thế nào. |
| `05-article.png` | A volcano article with its four reading levels, from Kids to Deep Dive. | Bài viết về núi lửa với bốn mức đọc, từ Thiếu nhi đến Đào sâu. |
| `06-badges.png` | Badges page with nine picture badges and their stars. | Trang Huy hiệu với chín huy hiệu hình và số sao. |
| `07-path.png` | The Wonders of Vietnam path, with Tết, phở and water puppets. | Lộ trình Kỳ diệu Việt Nam, có Tết, phở và múa rối nước. |
| `08-penguins.png` | Iceberg lab: five penguins stand on a block of floating ice. | Thí nghiệm băng trôi: năm chú chim cánh cụt đứng trên tảng băng nổi. |
| Feature graphic | WonderLab, with pictures of a cat, popcorn and penguins from the app. | WonderLab, với hình mèo, bỏng ngô và chim cánh cụt trong ứng dụng. |

## Data safety answers

These answers match the policy at `/privacy`
(source: `apps/api/src/privacy-page.ts`).

| Play Console question | Answer |
| --- | --- |
| Does your app collect or share any of the required user data types? | **Yes**, one: crash logs |
| Data collected | **App info and performance > Crash logs** |
| Crash logs: collected, shared or both? | **Collected** only. Sentry stores them for us, and Google does not count a service provider as sharing. |
| Crash logs: processed ephemerally? | **No** |
| Crash logs: required, or can users choose? | **Users can choose.** Off until a grown-up turns it on in Settings. |
| Crash logs: why? | **App functionality** (finding and fixing crashes) |
| Data shared with third parties | **No data shared with third parties** |
| Is all of the user data collected by your app encrypted in transit? | **Yes** |
| Do you provide a way for users to request that their data is deleted? | **No.** A report says nothing about who sent it, so we cannot find one person's reports. All are deleted after 90 days at most. |
| Account creation | The app does not let users create an account |

Why nothing else is collected:

- Player names, badges, answers, settings and saved topics live in
  AsyncStorage on the device. The app never sends them to us or to anyone
  else. If the family has Android backup on, Android copies app data to
  their own Google account. We keep that on, because it saves a child's
  progress when the phone changes, and the policy says so.
- The wonders and their articles are built into the app. The app contacts
  the WonderLab Worker for the list of Discoveries, for the small photo of
  each card that comes on the screen, for a Discovery and its picture when one
  is opened, and for a topic link that this version does not contain. A
  request names the Discovery, never the player.
- At each start the app also asks our Worker whether there is an update of
  its JavaScript and pictures. The request holds the version of the app. The
  installation number that `expo-updates` would add is blanked in `app.json`.
- Read-aloud uses the on-device Android text-to-speech engine through
  expo-speech. The app does not record or upload audio. `app.json`
  blocks the overlay and shared-storage permissions that the Expo template
  adds.
- The review reminder is a local notification that the phone makes. It is
  off until a grown-up turns it on. `apps/mobile/modules/reminder` asks for
  two permissions, `POST_NOTIFICATIONS` and `RECEIVE_BOOT_COMPLETED`, and
  adds no library. There is no push service, Firebase or exact alarm.
- The app has no ads, analytics or attribution SDKs. Its one SDK that sends
  anything is Sentry's, for crash reports. `apps/mobile/src/crash-report.ts`
  and `modules/crash-reports` build each report from a short list of fields:
  the error, the place in our code, the time, and the versions of the app and
  of Android. No device model and no identifier.
- WonderLab Plus uses Google Play Billing through `expo-iap`. The app
  reads the purchase on the device and sends it nowhere. It does not use
  the library's optional hosted receipt check, which would share data
  with a third party.

What our server keeps, for Nhat to know before sending the form:

- Cloudflare handles the IP address, the user agent and the address asked
  for, which names the Discovery, to deliver each request. We keep no log of
  it. `apps/api/wrangler.jsonc` turns Workers logs, traces and issues off,
  and a test fails if that file and the privacy page disagree.
- Cloudflare still shows us usage figures. The ones for R2, where the
  pictures are, can be split by picture and time for up to 31 days. They
  show that a picture was read, not by whom. No setting to turn them off is
  in the documentation we read.
- Google counts data as "collected" when the app sends it off the device. Its
  help page is not consistent about data used only to answer a request and
  held only in memory. One part says to put it in the form, where it is then
  not shown on Google Play. Another says to leave it out. The answers above
  follow the second for everything but crash logs. The page is
  <https://support.google.com/googleplay/android-developer/answer/10787469>.
- This is true only once the Worker with these settings is deployed. The
  release checklist has the step.

## Ads

"Does your app contain ads?" **No.**

## App access

There is no login. Some topics need the WonderLab Plus purchase, so
choose the option that says part of the app is restricted. Tell the
reviewer that 20 topics are free and that `wonderlab_plus` unlocks the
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

## Target audience

Declare **6–8, 9–12 and 13–15**, and say yes to the Families policy
questions. WonderLab 1.0 is made for children aged 6 to 14 and says so in
its listing, so 13+ alone would be untrue and Play would likely reject it.
Nhat makes the declaration in Play Console.

What the Families policy asks, and where the app stands:

| Requirement | WonderLab 1.0 |
| --- | --- |
| Content suitable for children | 100 science topics. War and disaster topics use a calm, factual tone. |
| No unsuitable ads | No ads and no ad SDKs |
| Children's data | No accounts, no data sent to us, no advertising ID, no location |
| Privacy policy | Linked in the listing and in the app |
| Purchases | One non-consumable, behind a grown-up check, with no prompts aimed at the child |

Expect a longer review than for a general app. Any later ad, sign-in or
analytics tool must also meet the Families policy.

## Release notes for v1.0.0, Closed testing (max 500)

<!-- field: notes-en max=500 -->
```text
WonderLab 1.0 is a new way to discover:
• 100 wonders to play: guess, try it in a hands-on lab, then find out why
• Badges, learning paths, a family quiz and up to four profiles
• 20 wonders are free, and Today's Wonder is free every day
• WonderLab Plus opens all 100 with one payment. No subscription, no ads.
Please report bugs, purchase problems or translation issues to mr.nhatvo@gmail.com.
```

<!-- field: notes-vi max=500 -->
```text
WonderLab 1.0, một cách khám phá hoàn toàn mới:
• 100 điều kỳ diệu để chơi: đoán, tự tay thử, rồi tìm hiểu vì sao
• Huy hiệu, lộ trình học, câu đố gia đình và tối đa bốn hồ sơ
• 20 điều kỳ diệu miễn phí, Kỳ diệu hôm nay miễn phí mỗi ngày
• WonderLab Plus mở cả 100 với một lần thanh toán. Không thuê bao, không quảng cáo.
Hãy báo lỗi, sự cố mua hàng hoặc lỗi dịch tới mr.nhatvo@gmail.com.
```

| Field | Code points | Limit |
| --- | --- | --- |
| notes-en | 395 | 500 |
| notes-vi | 388 | 500 |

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
