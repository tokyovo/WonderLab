// The WonderLab privacy policy, served at /privacy by the Worker and copied to
// apps/web/public/privacy.html for static-asset hosting. Edit it here, then
// run `pnpm privacy:sync`; a test fails if the two copies drift.
//
// Every claim below matches the code: AsyncStorage / localStorage, and files for
// Discoveries (apps/mobile/src/discovery-library.ts for the opened ones,
// apps/mobile/src/discovery-covers.ts for the small photos in the list), no
// accounts, ads, analytics, or cookies; expo-speech / Web Speech API for
// read-aloud; apps/mobile/modules/reminder for the reminder; Google Fonts on the
// web app; request logs and traces off in wrangler.jsonc, which
// scripts/request-logs.test.ts compares with this page; app updates, whose request
// headers are set in apps/mobile/app.json and checked by scripts/app-update.test.ts;
// crash reports, whose fields are in apps/mobile/src/crash-report.ts and CrashReport.kt.

export const PRIVACY_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>WonderLab Privacy Policy · Chính sách quyền riêng tư</title>
<meta name="description" content="WonderLab privacy policy in English and Vietnamese. Chính sách quyền riêng tư của WonderLab bằng tiếng Anh và tiếng Việt.">
<meta name="robots" content="index, follow">
<style>
  :root {
    --cream: #FAF6EE;
    --card: #FFFDF8;
    --indigo: #1E3A5F;
    --terracotta: #B84A27;
    --line: #E2D8C6;
    --muted: #4A5568;
  }
  * { box-sizing: border-box; }
  html { -webkit-text-size-adjust: 100%; }
  body {
    margin: 0;
    background: var(--cream);
    color: var(--indigo);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Helvetica Neue", Arial, sans-serif;
    font-size: 1.0625rem;
    line-height: 1.65;
  }
  a { color: var(--terracotta); text-decoration-thickness: 0.08em; text-underline-offset: 0.18em; }
  a:hover { color: var(--indigo); }
  a:focus-visible { outline: 3px solid var(--terracotta); outline-offset: 3px; border-radius: 4px; }
  .skip { position: absolute; left: -999px; top: 0; background: var(--indigo); color: var(--cream); padding: 0.5rem 1rem; }
  .skip:focus { left: 1rem; top: 1rem; color: var(--cream); }
  header, main, footer { max-width: 46rem; margin: 0 auto; padding: 0 1.25rem; }
  header { padding-top: 2.5rem; padding-bottom: 1rem; }
  .brand { display: inline-block; font-weight: 800; letter-spacing: 0.02em; color: var(--indigo); text-decoration: none; font-size: 1.1rem; }
  h1 { font-size: clamp(1.75rem, 5vw, 2.4rem); line-height: 1.2; margin: 0.75rem 0 0.5rem; }
  .meta { color: var(--muted); margin: 0; }
  nav.lang { display: flex; flex-wrap: wrap; gap: 0.75rem; margin: 1.25rem 0 0; padding: 0; list-style: none; }
  nav.lang a {
    display: inline-flex; align-items: center; min-height: 48px; padding: 0 1.1rem;
    border: 2px solid var(--indigo); border-radius: 999px; color: var(--indigo);
    font-weight: 700; text-decoration: none; background: var(--card);
  }
  nav.lang a:hover { background: var(--indigo); color: var(--cream); }
  section.policy {
    background: var(--card); border: 1px solid var(--line); border-radius: 18px;
    padding: 1.5rem 1.25rem; margin: 1.5rem 0;
  }
  @media (min-width: 40rem) { section.policy { padding: 2rem 2.25rem; } }
  h2 { font-size: 1.55rem; line-height: 1.25; margin: 0 0 0.25rem; }
  h3 { font-size: 1.15rem; color: var(--terracotta); margin: 1.75rem 0 0.4rem; }
  p, ul { margin: 0.5rem 0; }
  ul { padding-left: 1.25rem; }
  li { margin: 0.3rem 0; }
  .summary { border-left: 5px solid var(--terracotta); padding: 0.25rem 0 0.25rem 1rem; margin: 1rem 0; }
  footer { padding-bottom: 3rem; }
  .home {
    display: inline-flex; align-items: center; min-height: 48px; padding: 0 1.25rem;
    background: var(--indigo); color: var(--cream); border-radius: 999px;
    font-weight: 700; text-decoration: none;
  }
  .home:hover { background: var(--terracotta); color: var(--cream); }
  @media (prefers-contrast: more) {
    :root { --line: var(--indigo); --muted: var(--indigo); }
    section.policy { border-width: 2px; }
  }
  @media print {
    body { background: #fff; }
    nav.lang, .home, .skip { display: none; }
    section.policy { border: 0; padding: 0; }
  }
</style>
</head>
<body>
<a class="skip" href="#en">Skip to the policy</a>
<header>
  <a class="brand" href="/">WonderLab</a>
  <h1>Privacy Policy <span lang="vi">· Chính sách quyền riêng tư</span></h1>
  <p class="meta">Last updated: 26 December 2026 · <span lang="vi">Cập nhật lần cuối: 26 tháng 12 năm 2026</span></p>
  <nav class="lang" aria-label="Language / Ngôn ngữ">
    <a href="#en" hreflang="en">English</a>
    <a href="#vi" hreflang="vi" lang="vi">Tiếng Việt</a>
  </nav>
</header>
<main>
<section class="policy" id="en" lang="en" aria-labelledby="en-title">
  <h2 id="en-title">English</h2>
  <p class="meta">Last updated: 26 December 2026</p>
  <div class="summary">
    <p><strong>In short:</strong> WonderLab has no accounts, no ads, and no analytics or tracking. We do not collect personal information. Names, settings and progress are kept on your device, and we never receive them.</p>
  </div>

  <h3>Who we are</h3>
  <p>WonderLab is a bilingual English and Vietnamese science app for children and families, with labs to play and articles to read, for Android and the web. It is published by Tokyovo. You can reach us at <a href="mailto:mr.nhatvo@gmail.com">mr.nhatvo@gmail.com</a>.</p>

  <h3>What we do not do</h3>
  <ul>
    <li>No user accounts and no login.</li>
    <li>No advertising.</li>
    <li>No third-party analytics, tracking, or advertising SDKs.</li>
    <li>WonderLab does not set cookies.</li>
    <li>We do not sell or share personal information, and we do not build profiles of readers.</li>
  </ul>

  <h3>What stays on your device</h3>
  <p>WonderLab stores these on your device: in AsyncStorage on Android, and in your browser's local storage and cache on the web.</p>
  <ul>
    <li>Reading comfort settings: language, depth level, text size, high contrast, and read-aloud speed.</li>
    <li>Bookmarked topics and saved science words.</li>
    <li>Curiosity Passport progress: which topics and levels you have explored.</li>
    <li>On Android, for each player: the name typed in, if any, the animal and reading level chosen, guesses, badges, stars, review answers, and any wonder left half finished. A name can be a nickname, and it is optional.</li>
    <li>On the web, copies of topic content kept for offline reading.</li>
    <li>On Android, whether WonderLab Plus is unlocked on this device.</li>
    <li>On Android, whether the review reminder is on, and the next days it may appear.</li>
    <li>On Android, whether crash reports are on.</li>
  </ul>
  <p>This information is never sent to us. The Android app also keeps files on your device so that they work without the internet: the list of Discoveries, the small photos you have seen in it, the Discoveries you opened most recently, with their pictures, and updates of the app. The part that fetches updates also makes a random number on your device, which the app never sends. Uninstalling the Android app, clearing the app's storage, or clearing your browser's site data removes it from the device.</p>
  <p>If backup is turned on in your phone's settings, Android may also save a copy of the app's data to your own Google account, so progress can return on a new phone. We cannot see that copy. You can turn backup off or delete it in your phone's Google settings.</p>

  <h3>Topic content and our server</h3>
  <p>The Android app contains its wonders and their articles, so playing and reading those need no connection to us. It contacts our server only in these cases:</p>
  <ul>
    <li>You open the Discoveries tab or a Discovery. The app asks for the list of Discoveries, or whether it has changed.</li>
    <li>You look through the list of Discoveries. When a card with a small photo comes on the screen and the photo is not saved on your device, the app asks for it, so these requests show our server which cards came on the screen.</li>
    <li>You open a Discovery that is not saved on your device, or that has changed. The app asks for that one Discovery and its picture, so the request shows our server which Discovery it is.</li>
    <li>You open a link to a topic that your version of the app does not contain.</li>
    <li>You start the app while there is internet. It asks whether there is an update of the app, and downloads one if so. The request says which version you have, and nothing that tells one phone from another.</li>
    <li>You open this privacy policy.</li>
  </ul>
  <p>The web version downloads topic content. Both use HTTPS and <code>wonderlab.tokyovo.workers.dev</code>, which runs on Cloudflare. To deliver each request, Cloudflare handles standard technical data, such as your IP address, browser or device type (user agent), and the address asked for. We keep no log of these requests: request logs and traces are turned off for our server. Cloudflare does show us usage figures for about the past month, such as how many requests failed, and when and how often each picture or update was read. Those figures do not say who asked. WonderLab does not use any of this data to identify you or build a profile of you. A request for a list of topics on the web includes the language and reading level, so the right text comes back. Requests never include names, bookmarks, answers, or progress. A request for a Discovery or a small photo does not say which player is reading or at which level.</p>

  <h3>Crash reports</h3>
  <p>When the Android app crashes or something in it breaks, it can send a short technical report so that we can fix it. A grown-up can turn this on or off in Settings at any time. In the version from Google Play it is off until a grown-up turns it on. In test versions that we give out ourselves it is on until someone turns it off.</p>
  <p>A report says what kind of error it was, where in the app's code it happened and when, which version of the app and of Android it was, and whether it was a test version. It never says who is playing. It holds no names, answers, searches or pages read, and nothing that tells one phone from another. It does not name the model of the phone.</p>
  <p>Reports go over HTTPS to Sentry, a company that stores them for us in the European Union and deletes them after 90 days at most. As with any request, Sentry's server sees your IP address when a report arrives. We have told Sentry not to store it, and the app asks it not to look up where the report came from. A report that cannot be sent without the internet waits on your device. Turning crash reports off deletes it. The part that sends reports also makes a random number on your device, which the app never sends.</p>

  <h3>Purchases</h3>
  <p>The Android app offers one optional purchase, WonderLab Plus. Google Play handles the payment under <a href="https://policies.google.com/privacy" rel="noopener">Google's Privacy Policy</a>. We never see your card or bank details. The app asks Google Play on your device whether Plus has been bought, and it does not send the answer to our server. As the seller, Tokyovo can see order records in Google Play Console, such as the order number, date, country, and amount. We use them only for refunds, support, and accounting.</p>

  <h3>Read-aloud</h3>
  <p>The Listen feature uses the text-to-speech engine built into your device or browser: Android's speech engine through expo-speech, or the Web Speech API on the web. WonderLab does not record, store, or upload audio, and it never uses the microphone. The speech engine itself is provided by your device or browser vendor and follows their privacy terms. Some voices may process the text being read online.</p>

  <h3>Review reminder</h3>
  <p>The Android app can show one quiet reminder a day, and only when a question is ready to review. It is off until a grown-up turns it on in Settings. On Android 13 and later, your phone then asks whether WonderLab may send notifications. Your phone makes the reminder by itself: it does not come from us, Google, or any messaging service, and we do not know whether it is on or was opened. It never shows a player's name. You can turn it off in WonderLab or in your phone's settings at any time.</p>

  <h3>Fonts on the web version</h3>
  <p>The web version of WonderLab loads its fonts from Google Fonts (<code>fonts.googleapis.com</code> and <code>fonts.gstatic.com</code>). When your browser downloads them, Google receives standard request data such as your IP address and user agent, as described in <a href="https://policies.google.com/privacy" rel="noopener">Google's Privacy Policy</a>. The Android app uses your device's built-in fonts and does not contact Google Fonts.</p>

  <h3>Sharing</h3>
  <p>When you choose to share a topic, WonderLab hands it to your device's share menu, or downloads an image in the browser. The content goes only where you send it. WonderLab does not see or keep a copy.</p>

  <h3>Children</h3>
  <p>WonderLab is made for children and the adults who play with them. It has no accounts and collects no personal information from anyone, including children. Names, badges, and answers stay with your family as described above. In the Android app, purchases, settings, and links that leave the app are behind a check for grown-ups. Purchases go through Google Play, where a parent can require approval or a password.</p>

  <h3>Changes to this policy</h3>
  <p>If WonderLab's data practices change, we will update this page and the "Last updated" date before the change takes effect.</p>

  <h3>Contact</h3>
  <p>Questions about privacy? Email Tokyovo at <a href="mailto:mr.nhatvo@gmail.com">mr.nhatvo@gmail.com</a>.</p>
</section>

<section class="policy" id="vi" lang="vi" aria-labelledby="vi-title">
  <h2 id="vi-title">Tiếng Việt</h2>
  <p class="meta">Cập nhật lần cuối: 26 tháng 12 năm 2026</p>
  <div class="summary">
    <p><strong>Tóm tắt:</strong> WonderLab không có tài khoản, không quảng cáo và không dùng công cụ phân tích hay theo dõi. Chúng tôi không thu thập thông tin cá nhân. Tên, cài đặt và tiến trình được lưu trên thiết bị của bạn, chúng tôi không bao giờ nhận được.</p>
  </div>

  <h3>Chúng tôi là ai</h3>
  <p>WonderLab là ứng dụng khoa học song ngữ Anh – Việt cho trẻ em và gia đình, có phòng thí nghiệm để chơi và bài để đọc, dành cho Android và web. Ứng dụng do Tokyovo phát hành. Bạn có thể liên hệ qua <a href="mailto:mr.nhatvo@gmail.com">mr.nhatvo@gmail.com</a>.</p>

  <h3>Những điều chúng tôi không làm</h3>
  <ul>
    <li>Không có tài khoản người dùng, không cần đăng nhập.</li>
    <li>Không có quảng cáo.</li>
    <li>Không dùng SDK phân tích, theo dõi hay quảng cáo của bên thứ ba.</li>
    <li>WonderLab không đặt cookie.</li>
    <li>Chúng tôi không bán hay chia sẻ thông tin cá nhân và không lập hồ sơ người đọc.</li>
  </ul>

  <h3>Dữ liệu chỉ lưu trên thiết bị của bạn</h3>
  <p>WonderLab lưu những thông tin sau trên thiết bị của bạn: trong AsyncStorage trên Android, và trong bộ nhớ cục bộ cùng bộ nhớ đệm của trình duyệt trên web.</p>
  <ul>
    <li>Cài đặt đọc dễ chịu: ngôn ngữ, mức độ sâu, cỡ chữ, chế độ tương phản cao và tốc độ nghe đọc.</li>
    <li>Các chủ đề đã đánh dấu và từ khoa học đã lưu.</li>
    <li>Tiến trình Hộ chiếu Khám phá: những chủ đề và mức độ bạn đã khám phá.</li>
    <li>Trên Android, với mỗi người chơi: tên đã nhập (nếu có), con vật và mức đọc đã chọn, các câu đoán, huy hiệu, ngôi sao, câu trả lời ôn tập và phần đang chơi dở. Tên có thể là biệt danh và không bắt buộc.</li>
    <li>Trên web, bản sao nội dung để đọc khi không có mạng.</li>
    <li>Trên Android, trạng thái mở khóa WonderLab Plus trên thiết bị này.</li>
    <li>Trên Android, lời nhắc ôn lại đang bật hay tắt và những ngày sắp tới có thể nhắc.</li>
    <li>Trên Android, báo cáo sự cố đang bật hay tắt.</li>
  </ul>
  <p>Những thông tin này không bao giờ được gửi cho chúng tôi. Ứng dụng Android còn lưu một số tệp trên thiết bị để dùng được khi không có mạng: danh sách bài Khám phá, các ảnh nhỏ bạn đã thấy trong danh sách, những bài bạn mở gần đây nhất, kèm hình ảnh, và các bản cập nhật của ứng dụng. Phần tải bản cập nhật còn tạo một số ngẫu nhiên trên thiết bị, và ứng dụng không bao giờ gửi số này đi. Gỡ cài đặt ứng dụng Android, xóa dữ liệu của ứng dụng, hoặc xóa dữ liệu trang web trong trình duyệt sẽ xóa chúng khỏi thiết bị.</p>
  <p>Nếu điện thoại của bạn đang bật tính năng sao lưu, Android cũng có thể lưu một bản dữ liệu của ứng dụng vào tài khoản Google của chính bạn, để tiến trình trở lại khi bạn đổi máy. Chúng tôi không xem được bản sao đó. Bạn có thể tắt sao lưu hoặc xóa bản sao trong phần cài đặt Google của điện thoại.</p>

  <h3>Nội dung bài đọc và máy chủ của chúng tôi</h3>
  <p>Ứng dụng Android có sẵn các điều kỳ diệu cùng bài đọc của chúng, nên việc chơi và đọc những phần này không cần kết nối với chúng tôi. Ứng dụng chỉ liên hệ với máy chủ trong các trường hợp sau:</p>
  <ul>
    <li>Bạn mở mục Khám phá hoặc một bài Khám phá. Ứng dụng hỏi lấy danh sách bài, hoặc hỏi xem danh sách có thay đổi không.</li>
    <li>Bạn xem danh sách bài Khám phá. Khi một thẻ có ảnh nhỏ hiện ra trên màn hình mà ảnh đó chưa lưu trên thiết bị, ứng dụng hỏi lấy ảnh, nên qua các yêu cầu này máy chủ của chúng tôi biết những thẻ nào đã hiện ra.</li>
    <li>Bạn mở một bài Khám phá chưa lưu trên thiết bị hoặc đã được cập nhật. Ứng dụng hỏi lấy đúng bài đó và hình ảnh của bài, nên qua yêu cầu này máy chủ của chúng tôi biết đó là bài nào.</li>
    <li>Bạn mở liên kết đến một chủ đề chưa có trong phiên bản của bạn.</li>
    <li>Bạn mở ứng dụng khi có mạng. Ứng dụng hỏi xem có bản cập nhật không và tải về nếu có. Yêu cầu này cho biết bạn đang dùng phiên bản nào và không có gì để phân biệt điện thoại này với điện thoại khác.</li>
    <li>Bạn mở trang chính sách này.</li>
  </ul>
  <p>Bản web tải nội dung chủ đề về. Cả hai dùng HTTPS và địa chỉ <code>wonderlab.tokyovo.workers.dev</code>, chạy trên Cloudflare. Để trả lời mỗi yêu cầu, Cloudflare xử lý dữ liệu kỹ thuật thông thường, như địa chỉ IP, loại trình duyệt hoặc thiết bị (user agent) và địa chỉ được yêu cầu. Chúng tôi không lưu nhật ký các yêu cầu này: nhật ký và dấu vết yêu cầu đã được tắt trên máy chủ của chúng tôi. Cloudflare có cho chúng tôi xem số liệu sử dụng trong khoảng một tháng gần nhất, như có bao nhiêu yêu cầu bị lỗi, và mỗi hình ảnh hay bản cập nhật được tải khi nào, bao nhiêu lần. Các số liệu đó không cho biết ai đã yêu cầu. WonderLab không dùng những dữ liệu này để nhận diện hay lập hồ sơ về bạn. Trên web, yêu cầu tải danh sách chủ đề có kèm ngôn ngữ và mức đọc để trả về đúng nội dung. Các yêu cầu không bao giờ kèm tên, bài đã đánh dấu, câu trả lời hay tiến trình. Yêu cầu tải một bài Khám phá hay một ảnh nhỏ không cho biết người chơi nào đang đọc hay đọc ở mức nào.</p>

  <h3>Báo cáo sự cố</h3>
  <p>Khi ứng dụng Android bị văng hoặc gặp lỗi, ứng dụng có thể gửi một báo cáo kỹ thuật ngắn để chúng tôi sửa. Người lớn có thể bật hoặc tắt bất cứ lúc nào trong phần Cài đặt. Ở phiên bản từ Google Play, báo cáo luôn tắt cho đến khi người lớn bật. Ở các bản thử do chính chúng tôi gửi, báo cáo bật cho đến khi có người tắt.</p>
  <p>Báo cáo cho biết đó là loại lỗi gì, xảy ra ở đâu trong mã của ứng dụng và lúc nào, phiên bản nào của ứng dụng và Android, và đó có phải bản thử hay không. Báo cáo không bao giờ cho biết ai đang chơi. Trong đó không có tên, câu trả lời, từ đã tìm hay bài đã đọc, và không có gì để phân biệt điện thoại này với điện thoại khác. Báo cáo cũng không nêu kiểu điện thoại.</p>
  <p>Báo cáo được gửi qua HTTPS đến Sentry, công ty lưu báo cáo cho chúng tôi tại Liên minh châu Âu và xóa sau tối đa 90 ngày. Như với mọi yêu cầu, máy chủ của Sentry thấy địa chỉ IP của bạn khi báo cáo đến nơi. Chúng tôi đã yêu cầu Sentry không lưu địa chỉ này, và ứng dụng yêu cầu Sentry không tra xem báo cáo đến từ đâu. Báo cáo chưa gửi được vì không có mạng sẽ chờ trên thiết bị. Khi bạn tắt báo cáo sự cố, báo cáo đang chờ sẽ bị xóa. Phần gửi báo cáo còn tạo một số ngẫu nhiên trên thiết bị, và ứng dụng không bao giờ gửi số này đi.</p>

  <h3>Mua hàng</h3>
  <p>Ứng dụng Android có một lựa chọn mua không bắt buộc là WonderLab Plus. Google Play xử lý thanh toán theo <a href="https://policies.google.com/privacy?hl=vi" rel="noopener" hreflang="vi">Chính sách quyền riêng tư của Google</a>. Chúng tôi không bao giờ thấy thông tin thẻ hay tài khoản ngân hàng của bạn. Ứng dụng hỏi Google Play ngay trên thiết bị xem Plus đã được mua chưa và không gửi kết quả về máy chủ của chúng tôi. Với vai trò người bán, Tokyovo có thể xem hồ sơ đơn hàng trong Google Play Console, như mã đơn, ngày mua, quốc gia và số tiền. Chúng tôi chỉ dùng các thông tin này để hoàn tiền, hỗ trợ và làm kế toán.</p>

  <h3>Nghe đọc</h3>
  <p>Tính năng Nghe đọc dùng bộ chuyển văn bản thành giọng nói có sẵn trên thiết bị hoặc trình duyệt: bộ đọc của Android thông qua expo-speech, hoặc Web Speech API trên web. WonderLab không ghi âm, không lưu và không tải âm thanh lên, và không bao giờ dùng micrô. Bộ đọc do nhà cung cấp thiết bị hoặc trình duyệt cung cấp và tuân theo điều khoản quyền riêng tư của họ. Một số giọng đọc có thể xử lý văn bản qua mạng.</p>

  <h3>Lời nhắc ôn lại</h3>
  <p>Ứng dụng Android có thể hiện một lời nhắc nhẹ nhàng mỗi ngày, và chỉ khi có câu hỏi cần ôn lại. Lời nhắc luôn tắt cho đến khi người lớn bật trong phần Cài đặt. Trên Android 13 trở lên, lúc đó điện thoại sẽ hỏi bạn có cho WonderLab gửi thông báo không. Điện thoại tự tạo lời nhắc: lời nhắc không đến từ chúng tôi, Google hay dịch vụ tin nhắn nào, và chúng tôi không biết bạn có bật hay mở lời nhắc hay không. Lời nhắc không bao giờ hiện tên người chơi. Bạn có thể tắt bất cứ lúc nào trong WonderLab hoặc trong cài đặt của điện thoại.</p>

  <h3>Phông chữ trên bản web</h3>
  <p>Bản web của WonderLab tải phông chữ từ Google Fonts (<code>fonts.googleapis.com</code> và <code>fonts.gstatic.com</code>). Khi trình duyệt tải phông chữ, Google nhận dữ liệu yêu cầu thông thường như địa chỉ IP và user agent, theo <a href="https://policies.google.com/privacy?hl=vi" rel="noopener" hreflang="vi">Chính sách quyền riêng tư của Google</a>. Ứng dụng Android dùng phông chữ có sẵn trên thiết bị và không kết nối với Google Fonts.</p>

  <h3>Chia sẻ</h3>
  <p>Khi bạn chọn chia sẻ một chủ đề, WonderLab chuyển nội dung đó cho menu chia sẻ của thiết bị, hoặc tải một hình ảnh xuống trong trình duyệt. Nội dung chỉ đến nơi bạn gửi. WonderLab không xem và không giữ bản sao.</p>

  <h3>Trẻ em</h3>
  <p>WonderLab được làm cho trẻ em và người lớn cùng chơi với các em. Ứng dụng không có tài khoản và không thu thập thông tin cá nhân của bất kỳ ai, kể cả trẻ em. Tên, huy hiệu và câu trả lời ở lại với gia đình bạn như đã nêu ở trên. Trong ứng dụng Android, việc mua hàng, cài đặt và các liên kết ra ngoài ứng dụng đều nằm sau bước kiểm tra dành cho người lớn. Việc mua hàng đi qua Google Play, nơi phụ huynh có thể đặt yêu cầu phê duyệt hoặc mật khẩu.</p>

  <h3>Thay đổi chính sách</h3>
  <p>Nếu cách WonderLab xử lý dữ liệu thay đổi, chúng tôi sẽ cập nhật trang này và ngày "Cập nhật lần cuối" trước khi thay đổi có hiệu lực.</p>

  <h3>Liên hệ</h3>
  <p>Bạn có câu hỏi về quyền riêng tư? Hãy gửi email cho Tokyovo tại <a href="mailto:mr.nhatvo@gmail.com">mr.nhatvo@gmail.com</a>.</p>
</section>
</main>
<footer>
  <p><a class="home" href="/">← Back to WonderLab · <span lang="vi">Về WonderLab</span></a></p>
</footer>
</body>
</html>
`;
