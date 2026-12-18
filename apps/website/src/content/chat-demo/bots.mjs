// Knowledge for the simulated chatbot demo (Phase 1, no AI, no server). Every price and rule below is copied from the
// matching concept page so the demo and the sample website never disagree:
//   Lặng  → src/components/concepts/spa/TreatmentPicker.tsx, src/app/[lang]/concepts/lang-spa/page.tsx
//   Sương → src/components/concepts/suong/Store.tsx, Ingredients.tsx, src/app/[lang]/concepts/suong/page.tsx
//   Mộc   → src/components/concepts/moc/TastingMenu.tsx, Reservation.tsx, src/app/[lang]/concepts/moc/page.tsx
// All three are fictional brands; prices are illustrative. BizForge facts describe what exists today (Phase 1).
//
// Fact: keys = phrases matched on lowercase text without Vietnamese diacritics (Japanese matched as-is).
// generic = broad intent (price list, hours); used only when no specific fact matches. {n} = number of live samples.

const vnd = (n) => ({ vi: `${n.toLocaleString("vi-VN")}đ`, en: `${n.toLocaleString("en-US")} VND`, ja: `${n.toLocaleString("ja-JP")}ドン` });

// ---------- Lặng · spa (Đà Lạt) ----------
const T = {
  stone: { vi: "Đá nóng bazan", en: "Basalt hot stone", ja: "玄武岩のホットストーン", min: 90, price: 1250000 },
  herb: { vi: "Thảo mộc cao nguyên", en: "Highland herbs", ja: "高原ハーブ", min: 75, price: 980000 },
  calm: { vi: "Tĩnh tâm", en: "Stillness", ja: "静心", min: 60, price: 750000 },
  retreat: { vi: "Retreat nửa ngày", en: "Half-day retreat", ja: "半日リトリート", min: 240, price: 2900000 },
};
const dur = (m) => (m >= 120 ? { vi: `${m / 60} giờ`, en: `${m / 60} hours`, ja: `${m / 60}時間` } : { vi: `${m} phút`, en: `${m} minutes`, ja: `${m}分` });
const tr = (t, incl) => ({
  vi: `${t.vi}: ${dur(t.min).vi}, ${vnd(t.price).vi}. Gồm ${incl.vi}.`,
  en: `${t.en}: ${dur(t.min).en}, ${vnd(t.price).en}. Includes ${incl.en}.`,
  ja: `${t.ja}：${dur(t.min).ja}、${vnd(t.price).ja}。内容：${incl.ja}。`,
});
const SRC_TREAT = { vi: "Bảng liệu trình", en: "Treatment list", ja: "施術メニュー" };

const lang = {
  id: "lang", name: "Lặng", concept: "/vi/concepts/lang-spa",
  industry: { vi: "Spa", en: "Spa", ja: "スパ" },
  greeting: { vi: "Chào chị/anh, em là trợ lý của Lặng Spa & Retreat ở Đà Lạt. Chị/anh cần hỏi về liệu trình, giá hay giờ mở cửa ạ?", en: "Hello, I'm the assistant for Lặng Spa & Retreat in Đà Lạt. Ask me about treatments, prices or opening hours.", ja: "こんにちは。ダラットのLặng Spa & Retreatのアシスタントです。施術、料金、営業時間についてお尋ねください。" },
  suggest: {
    vi: ["Liệu trình đá nóng bao nhiêu tiền?", "Chủ nhật có mở cửa không?", "Có dịch vụ cho bà bầu không?"],
    en: ["How much is the hot stone treatment?", "Are you open on Sunday?", "Do you have treatments for pregnant women?"],
    ja: ["ホットストーンの料金は？", "日曜日は営業していますか？", "妊婦向けの施術はありますか？"],
  },
  facts: [
    { id: "stone", keys: ["da nong", "bazan", "hot stone", "stone", "ホットストーン", "玄武岩"], a: tr(T.stone, { vi: "trà gừng mật ong, ngâm chân muối khoáng, massage toàn thân với đá làm ấm khoảng 52°C", en: "ginger honey tea, a mineral-salt foot soak and a full-body massage with stones warmed to about 52°C", ja: "ジンジャーハニーティー、ミネラルソルトの足湯、約52℃に温めた石での全身マッサージ" }), src: SRC_TREAT },
    { id: "herb", keys: ["thao moc", "chuom", "herb", "herbal", "ハーブ"], a: tr(T.herb, { vi: "xông thảo mộc, chườm túi thảo dược (sả, gừng, lá bưởi), massage cổ vai gáy", en: "an herbal steam, a warm compress of lemongrass, ginger and pomelo leaf, and a neck-and-shoulder massage", ja: "ハーブスチーム、レモングラス・生姜・ザボンの葉の温湿布、首と肩のマッサージ" }), src: SRC_TREAT },
    { id: "calm", keys: ["tinh tam", "kho ngu", "mat ngu", "stillness", "sleep", "insomnia", "静心", "眠れ", "睡眠"], a: tr(T.calm, { vi: "15 phút hướng dẫn hít thở, massage đầu và mặt, trà hoa cúc; dành cho người khó ngủ", en: "15 minutes of guided breathing, a head and face massage and chamomile tea; made for people who sleep badly", ja: "15分間の呼吸ガイド、頭と顔のマッサージ、カモミールティー。眠りの浅い方向け" }), src: SRC_TREAT },
    { id: "retreat", keys: ["retreat", "nua ngay", "half day", "half-day", "リトリート", "半日"], a: tr(T.retreat, { vi: "tắm thảo mộc, liệu trình đá nóng, bữa trưa chay nhẹ và phòng nghỉ riêng", en: "an herbal bath, the hot stone treatment, a light vegetarian lunch and a private rest room", ja: "ハーブバス、ホットストーン、軽い精進ランチ、個室での休憩" }), src: SRC_TREAT },
    { id: "prices", generic: true, keys: ["bang gia", "gia", "bao nhieu", "tien", "chi phi", "price", "prices", "cost", "how much", "料金", "値段", "いくら", "価格"],
      a: {
        vi: `Lặng có bốn liệu trình: ${Object.values(T).map((t) => `${t.vi} ${dur(t.min).vi} ${vnd(t.price).vi}`).join("; ")}.`,
        en: `Lặng has four treatments: ${Object.values(T).map((t) => `${t.en} ${dur(t.min).en} ${vnd(t.price).en}`).join("; ")}.`,
        ja: `Lặngの施術は4種類です：${Object.values(T).map((t) => `${t.ja} ${dur(t.min).ja} ${vnd(t.price).ja}`).join("、")}。`,
      }, src: SRC_TREAT },
    { id: "hours", generic: true, keys: ["gio mo cua", "mo cua", "may gio", "chu nhat", "thu bay", "cuoi tuan", "ngay le", "hours", "open", "opening", "sunday", "weekend", "営業", "何時", "日曜", "週末"],
      a: { vi: "Lặng mở cửa 9:00–21:00 mỗi ngày, kể cả cuối tuần, và chỉ nhận khách đặt lịch trước.", en: "Lặng is open 9:00–21:00 every day, weekends included, by appointment only.", ja: "Lặngは毎日9:00〜21:00営業（週末含む）、完全予約制です。" },
      src: { vi: "Thông tin chung · giờ mở cửa", en: "General info · opening hours", ja: "基本情報・営業時間" } },
    { id: "book", keys: ["dat lich", "dat cho", "dat hen", "book", "booking", "appointment", "reserve", "予約"],
      a: { vi: "Chị/anh đặt lịch ở mục “Đặt lịch” trên website: chọn liệu trình, ngày giờ còn trống và để lại thông tin. Nhân viên Lặng xác nhận lại trước buổi hẹn.", en: "Book in the “Book” section of the website: choose a treatment, a free slot and leave your details. Lặng's staff confirm before the visit.", ja: "ウェブサイトの「予約」から施術と空き時間を選び、連絡先をご入力ください。来店前にスタッフが確認のご連絡をします。" },
      src: { vi: "Quy trình đặt lịch", en: "Booking process", ja: "予約の流れ" } },
    { id: "visit", keys: ["mot buoi", "bao lau", "thoi gian", "quy trinh", "how long", "duration", "所要時間", "流れ"],
      a: { vi: "Một buổi liệu trình 60 phút: 10 phút trà gừng mật ong và hít thở, 60 phút liệu trình trong phòng riêng, 15 phút nghỉ và thay đồ, 10 phút dặn dò chăm sóc tại nhà.", en: "A 60-minute treatment visit: 10 minutes of ginger tea and breathing, 60 minutes in a private room, 15 minutes to rest and change, 10 minutes of home-care advice.", ja: "60分施術の流れ：ジンジャーティーと呼吸10分、個室で施術60分、休憩と着替え15分、ホームケアの説明10分。" },
      src: { vi: "Một buổi ở Lặng", en: "A visit to Lặng", ja: "Lặngでの過ごし方" } },
    { id: "couple", keys: ["hai nguoi", "2 nguoi", "cap doi", "lieu trinh doi", "couple", "two people", "カップル", "2人", "二人"],
      a: { vi: "Mỗi phòng chỉ một khách, hoặc hai người khi đặt liệu trình đôi.", en: "Each room takes one guest, or two people for a couple's booking.", ja: "1室につきお客様1名、ペア予約の場合は2名です。" },
      src: { vi: "Phòng liệu trình", en: "Treatment room", ja: "施術室" } },
  ],
};

// ---------- Sương · skincare ----------
const P = {
  mist: { vi: "Xịt khoáng Sương sớm", en: "Morning Mist facial spray", ja: "朝霧ミスト", sizes: [[100, 420000], [200, 650000]] },
  serum: { vi: "Serum Phục hồi", en: "Recovery Serum", ja: "リカバリーセラム", sizes: [[30, 690000], [50, 990000]] },
  cream: { vi: "Kem dưỡng Ẩm mượt", en: "Silky Moisture Cream", ja: "しっとり保湿クリーム", sizes: [[50, 760000]] },
};
const sz = (p, l) => p.sizes.map(([ml, pr]) => `${ml} ml ${vnd(pr)[l]}`).join(l === "ja" ? "、" : ", ");
const prod = (p) => ({ vi: `${p.vi}: ${sz(p, "vi")}.`, en: `${p.en}: ${sz(p, "en")}.`, ja: `${p.ja}：${sz(p, "ja")}。` });
const SRC_SHOP = { vi: "Danh mục sản phẩm", en: "Product catalogue", ja: "商品一覧" };

const suong = {
  id: "suong", name: "Sương", concept: "/vi/concepts/suong",
  industry: { vi: "Mỹ phẩm", en: "Skincare", ja: "スキンケア" },
  greeting: { vi: "Chào chị, em là trợ lý của Sương. Em trả lời về sản phẩm, giá, giao hàng và đổi trả ạ.", en: "Hi, I'm Sương's assistant. Ask me about products, prices, delivery and returns.", ja: "こんにちは、Sươngのアシスタントです。商品、価格、配送、返品についてお答えします。" },
  suggest: {
    vi: ["Serum giá bao nhiêu?", "Đơn bao nhiêu thì được miễn phí giao hàng?", "Kem có trị mụn không?"],
    en: ["How much is the serum?", "When is delivery free?", "Does the cream treat acne?"],
    ja: ["セラムの価格は？", "送料無料はいくらから？", "クリームはニキビに効きますか？"],
  },
  facts: [
    { id: "mist", keys: ["xit khoang", "suong som", "mist", "spray", "toner", "ミスト"], a: { ...prod(P.mist), vi: `${prod(P.mist).vi} Cách dùng: hai lần xịt cách mặt 20 cm, để khô tự nhiên.`, en: `${prod(P.mist).en} Use: two sprays from 20 cm, let it dry naturally.`, ja: `${prod(P.mist).ja} 使い方：顔から20cm離して2回スプレーし、自然に乾かします。` }, src: SRC_SHOP },
    { id: "serum", keys: ["serum", "phuc hoi", "セラム", "美容液"], a: prod(P.serum), src: SRC_SHOP },
    { id: "cream", keys: ["kem", "kem duong", "am muot", "cream", "moisturiser", "moisturizer", "クリーム"], a: prod(P.cream), src: SRC_SHOP },
    { id: "prices", generic: true, keys: ["bang gia", "gia", "bao nhieu", "tien", "price", "prices", "cost", "how much", "価格", "値段", "いくら", "料金"],
      a: { vi: Object.values(P).map((p) => prod(p).vi).join(" "), en: Object.values(P).map((p) => prod(p).en).join(" "), ja: Object.values(P).map((p) => prod(p).ja).join("") }, src: SRC_SHOP },
    { id: "ship", keys: ["giao hang", "ship", "van chuyen", "phi ship", "mien phi", "delivery", "shipping", "free", "配送", "送料"],
      a: { vi: `Miễn phí giao hàng cho đơn từ ${vnd(1000000).vi}.`, en: `Delivery is free for orders from ${vnd(1000000).en}.`, ja: `${vnd(1000000).ja}以上のご注文で送料無料です。` },
      src: { vi: "Chính sách giao hàng", en: "Delivery policy", ja: "配送ポリシー" } },
    { id: "return", keys: ["doi tra", "tra hang", "doi hang", "hoan tien", "return", "returns", "refund", "exchange", "返品", "交換", "返金"],
      a: { vi: "Sương nhận đổi trả trong 14 ngày nếu sản phẩm chưa mở nắp.", en: "Returns are accepted within 14 days if the product is unopened.", ja: "未開封であれば14日以内に返品・交換できます。" },
      src: { vi: "Chính sách đổi trả", en: "Return policy", ja: "返品ポリシー" } },
    { id: "routine", keys: ["3 buoc", "ba buoc", "cach dung", "thu tu", "quy trinh", "routine", "order", "how to use", "steps", "使い方", "順番", "ステップ"],
      a: { vi: "Bộ dưỡng ẩm 3 bước: xịt khoáng → serum → kem dưỡng.", en: "The 3-step moisture routine: facial mist → serum → cream.", ja: "保湿3ステップ：ミスト → セラム → クリーム。" },
      src: { vi: "Bộ dưỡng ẩm 3 bước", en: "3-step routine", ja: "3ステップケア" } },
    { id: "ingredients", keys: ["thanh phan", "rau ma", "niacinamide", "ceramide", "tra xanh", "ingredient", "ingredients", "成分"],
      a: { vi: "Thành phần chính: chiết xuất rau má 2%, niacinamide 4%, ceramide 1%, chiết xuất trà xanh 1,5%.", en: "Key ingredients: centella extract 2%, niacinamide 4%, ceramide 1%, green tea extract 1.5%.", ja: "主な成分：ツボクサエキス2%、ナイアシンアミド4%、セラミド1%、緑茶エキス1.5%。" },
      src: { vi: "Bảng thành phần", en: "Ingredient list", ja: "成分表" } },
    { id: "shelf", keys: ["han dung", "sau mo nap", "bao quan", "shelf life", "expiry", "after opening", "使用期限", "開封後"],
      a: { vi: "Dùng trong 12 tháng sau khi mở nắp.", en: "Use within 12 months after opening.", ja: "開封後12か月以内にお使いください。" },
      src: { vi: "Thông tin sản phẩm", en: "Product details", ja: "商品情報" } },
  ],
};

// ---------- Mộc · tasting restaurant (Sài Gòn) ----------
const moc = {
  id: "moc", name: "Mộc", concept: "/vi/concepts/moc",
  industry: { vi: "Nhà hàng", en: "Restaurant", ja: "レストラン" },
  greeting: { vi: "Chào anh/chị, em là trợ lý của Mộc, phòng nếm Việt ở Sài Gòn. Em trả lời về thực đơn, giá và giữ chỗ ạ.", en: "Hello, I'm the assistant for Mộc, a Vietnamese tasting room in Saigon. Ask me about the menu, prices and reservations.", ja: "こんにちは。サイゴンのベトナム料理テイスティングルーム、Mộcのアシスタントです。メニュー、料金、予約についてお答えします。" },
  suggest: {
    vi: ["Thực đơn nếm bao nhiêu một người?", "Thứ Hai có mở cửa không?", "Có món chay không?"],
    en: ["How much is the tasting menu per person?", "Are you open on Monday?", "Do you have vegetarian dishes?"],
    ja: ["コースは1人いくら？", "月曜日は営業していますか？", "ベジタリアン料理はありますか？"],
  },
  facts: [
    { id: "menu", keys: ["thuc don", "thuc don nem", "menu", "mon", "tasting", "course", "コース", "メニュー"],
      a: { vi: `Thực đơn nếm 9 món, khoảng 2 giờ, đổi theo mùa: ${vnd(1650000).vi}/khách. Kết hợp trà Việt thêm ${vnd(450000).vi}.`, en: `A 9-course tasting menu, about 2 hours, changing with the seasons: ${vnd(1650000).en} per guest. Vietnamese tea pairing adds ${vnd(450000).en}.`, ja: `季節で変わる9品のテイスティングコース（約2時間）：お一人様${vnd(1650000).ja}。ベトナム茶のペアリングは${vnd(450000).ja}追加。` },
      src: { vi: "Thực đơn nếm", en: "Tasting menu", ja: "テイスティングメニュー" } },
    { id: "prices", generic: true, keys: ["gia", "bao nhieu", "tien", "mot nguoi", "price", "cost", "how much", "per person", "料金", "値段", "いくら"],
      a: { vi: `Thực đơn nếm 9 món: ${vnd(1650000).vi}/khách. Kết hợp trà Việt: thêm ${vnd(450000).vi}.`, en: `9-course tasting menu: ${vnd(1650000).en} per guest. Vietnamese tea pairing: ${vnd(450000).en} extra.`, ja: `9品のコース：お一人様${vnd(1650000).ja}。ベトナム茶ペアリング：${vnd(450000).ja}追加。` },
      src: { vi: "Thực đơn nếm", en: "Tasting menu", ja: "テイスティングメニュー" } },
    { id: "hours", generic: true, keys: ["gio mo cua", "mo cua", "may gio", "thu hai", "thu ba", "chu nhat", "luot", "hours", "open", "monday", "sunday", "seating", "営業", "何時", "月曜", "日曜"],
      a: { vi: "Mộc mở cửa Thứ Ba đến Chủ Nhật (nghỉ Thứ Hai), mỗi tối 2 lượt: 18:00 và 20:30.", en: "Mộc is open Tuesday to Sunday (closed Monday), with two seatings a night: 18:00 and 20:30.", ja: "火曜〜日曜営業（月曜定休）、毎晩2部制：18:00と20:30。" },
      src: { vi: "Thông tin chung · giờ mở cửa", en: "General info · hours", ja: "基本情報・営業時間" } },
    { id: "book", keys: ["dat ban", "dat cho", "giu cho", "dat truoc", "book", "booking", "reserve", "reservation", "table", "予約"],
      a: { vi: "Anh/chị giữ chỗ ở mục “Giữ chỗ” trên website: chọn ngày, chỗ ngồi (quầy bếp hoặc bàn riêng), lượt 18:00 hoặc 20:30 và số khách. Mộc có 24 chỗ mỗi lượt.", en: "Reserve in the website's booking section: pick a date, a seat (kitchen counter or private table), the 18:00 or 20:30 seating and the number of guests. Mộc seats 24 per seating.", ja: "ウェブサイトの予約欄で日付、席（キッチンカウンターまたは個別テーブル）、18:00か20:30の回、人数を選んでください。各回24席です。" },
      src: { vi: "Giữ chỗ", en: "Reservations", ja: "予約" } },
    { id: "night", keys: ["mot toi", "lich trinh", "bao lau", "how long", "evening", "流れ", "所要時間"],
      a: { vi: "Một tối ở Mộc: 17:45 đón khách với trà sen, 18:00 món 1–4, 18:50 món 5–8, 19:40 món thứ chín (cơm), 20:00 tráng miệng và trà.", en: "An evening at Mộc: 17:45 welcome with lotus tea, 18:00 courses 1–4, 18:50 courses 5–8, 19:40 the ninth course (rice), 20:00 dessert and tea.", ja: "Mộcの一夜：17:45 蓮茶でお迎え、18:00 1〜4品目、18:50 5〜8品目、19:40 9品目（ご飯）、20:00 デザートとお茶。" },
      src: { vi: "Một tối ở Mộc", en: "An evening at Mộc", ja: "Mộcの一夜" } },
    { id: "rice", keys: ["gao", "com", "bon mua", "rice", "season", "お米", "季節"],
      a: { vi: "Món thứ chín là cơm. Mộc dùng bốn loại gạo theo bốn mùa, ví dụ mùa xuân là gạo lứt đỏ ngâm 6 giờ.", en: "The ninth course is rice. Mộc uses four rices for four seasons; in spring, red brown rice soaked for 6 hours.", ja: "9品目はご飯です。季節ごとに4種類のお米を使い、春は6時間浸水した赤玄米です。" },
      src: { vi: "Bốn mùa, bốn loại gạo", en: "Four seasons, four rices", ja: "四季と4つのお米" } },
  ],
};

// ---------- BizForge Assistant ----------
const bizforge = {
  id: "bizforge", name: "BizForge Assistant", concept: null,
  industry: { vi: "BizForge", en: "BizForge", ja: "BizForge" },
  greeting: { vi: "Chào anh/chị, em là trợ lý của BizForge. Em trả lời về chatbot AI, thiết kế website và tư vấn ứng dụng AI.", en: "Hi, I'm BizForge's assistant. Ask me about AI chatbots, website design and AI consulting.", ja: "こんにちは、BizForgeのアシスタントです。AIチャットボット、ウェブサイト制作、AI導入相談についてお答えします。" },
  suggest: {
    vi: ["Chatbot của BizForge giá bao nhiêu?", "Đã kết nối được Zalo chưa?", "Thiết kế website gồm những cấp nào?"],
    en: ["How much does the chatbot cost?", "Does it work with Zalo yet?", "What website levels do you offer?"],
    ja: ["チャットボットの料金は？", "Zaloにはもう対応していますか？", "ウェブサイト制作のレベルは？"],
  },
  facts: [
    { id: "chat-price", keys: ["chatbot", "chat bot", "bot", "gia chatbot", "チャットボット"],
      a: { vi: "Bảng giá chatbot đang được hoàn thiện và chưa công bố. Anh/chị có thể đăng ký dùng thử sớm để nhận báo giá khi mở bán. Chatbot hiện ở giai đoạn phát triển; khung chat này là demo mô phỏng.", en: "Chatbot pricing is being finalised and not published yet. Sign up for early access to get a quote at launch. The chatbot is in development; this window is a simulated demo.", ja: "チャットボットの料金は現在準備中で、まだ公開していません。先行登録いただくと公開時にお見積りをお送りします。チャットボットは開発中で、この画面はシミュレーションのデモです。" },
      src: { vi: "Bảng giá chatbot · trạng thái", en: "Chatbot pricing · status", ja: "チャットボット料金・状況" } },
    { id: "channels", keys: ["zalo", "messenger", "facebook", "tiktok", "kenh", "tich hop", "ket noi", "website widget", "channel", "channels", "integration", "チャネル", "連携"],
      a: { vi: "Trạng thái kênh: Website đang phát triển; Facebook Messenger, Zalo OA và TikTok đang ở dạng dự kiến, chưa kết nối. BizForge chỉ dùng kết nối chính thức của từng nền tảng.", en: "Channel status: Website is in development; Facebook Messenger, Zalo OA and TikTok are planned, not connected yet. BizForge only uses each platform's official API.", ja: "チャネルの状況：ウェブサイトは開発中、Facebook Messenger・Zalo OA・TikTokは予定で、まだ未接続です。各プラットフォームの公式APIのみを使用します。" },
      src: { vi: "Trạng thái tính năng", en: "Feature status", ja: "機能の状況" } },
    { id: "data", keys: ["du lieu", "tai lieu", "faq", "bia", "sai", "chinh xac", "nguon", "data", "documents", "accurate", "hallucinat", "make up", "データ", "資料", "正確"],
      a: { vi: "Bot chỉ trả lời từ dữ liệu doanh nghiệp đã duyệt (bảng giá, chính sách, FAQ, tài liệu) và ghi nguồn cho mỗi câu. Câu nào thiếu dữ liệu, bot chuyển cho nhân viên thay vì đoán.", en: "The bot answers only from data the business has approved (prices, policies, FAQ, documents) and shows a source for each answer. When data is missing it hands over to staff instead of guessing.", ja: "ボットは事業者が承認したデータ（料金、ポリシー、FAQ、資料）のみで回答し、各回答に出典を表示します。データがない場合は推測せずスタッフに引き継ぎます。" },
      src: { vi: "Cách chatbot BizForge trả lời", en: "How BizForge answers", ja: "BizForgeの回答方法" } },
    { id: "privacy", keys: ["bao mat", "rieng tu", "doanh nghiep khac", "privacy", "security", "other businesses", "セキュリティ", "プライバシー"],
      a: { vi: "Mỗi doanh nghiệp có kho dữ liệu riêng, tách ở mọi tầng; dữ liệu của doanh nghiệp này không dùng để trả lời khách của doanh nghiệp khác.", en: "Each business has its own data store, separated at every layer; one business's data is never used to answer another's customers.", ja: "事業者ごとにデータを全レイヤーで分離し、他社の顧客対応に使うことはありません。" },
      src: { vi: "Nguyên tắc dữ liệu", en: "Data principles", ja: "データ方針" } },
    { id: "levels", keys: ["thiet ke website", "lam website", "website", "starter", "l1", "l2", "l3", "l4", "cap", "web design", "levels", "ウェブサイト", "ホームページ"],
      a: { vi: "BizForge thiết kế website theo 5 cấp: Starter, L1, L2, L3, L4 (L4 có cảnh 3D tương tác). Showroom có {n} mẫu concept chạy thật để xem trước khi chọn.", en: "BizForge builds websites at 5 levels: Starter, L1, L2, L3 and L4 (L4 has an interactive 3D scene). The Showroom has {n} working concept samples to try first.", ja: "BizForgeのウェブサイト制作はStarter、L1、L2、L3、L4の5段階です（L4はインタラクティブな3D）。ショールームで{n}件の動くコンセプトサンプルを試せます。" },
      src: { vi: "Dịch vụ thiết kế website", en: "Website design service", ja: "ウェブ制作サービス" } },
    { id: "web-price", keys: ["gia website", "website bao nhieu", "tinh gia", "website cost", "website price", "ウェブサイトの料金", "制作費"],
      a: { vi: "Giá website tính theo cấp và mô hình hợp đồng. Anh/chị xem ở trang Tính giá; bảng giá đang là đề xuất, chờ duyệt chính thức.", en: "Website pricing depends on the level and contract model; see the price calculator. The price table is still a proposal awaiting final approval.", ja: "ウェブサイトの料金はレベルと契約形態で決まります。料金計算ページをご覧ください。料金表はまだ提案段階です。" },
      src: { vi: "Trang Tính giá website", en: "Website price calculator", ja: "料金計算ページ" } },
    { id: "process", keys: ["quy trinh", "trien khai", "bat dau", "can chuan bi", "chuan bi gi", "process", "get started", "how does it work", "prepare", "流れ", "準備"],
      a: { vi: "Triển khai chatbot 4 bước: (1) gửi tài liệu, bảng giá, FAQ; (2) BizForge dựng bot và kiểm tra bằng bộ câu hỏi của ngành; (3) anh/chị duyệt dữ liệu và nhắn thử; (4) gắn lên website và bổ sung dữ liệu hằng tuần.", en: "Chatbot setup in 4 steps: (1) send documents, prices and FAQ; (2) BizForge builds the bot and tests it with industry questions; (3) you approve the data and try the bot; (4) it goes live on your website and data is updated weekly.", ja: "導入は4ステップ：(1)資料・料金・FAQを送付、(2)BizForgeがボットを構築し業界の質問でテスト、(3)データを承認して試用、(4)ウェブサイトに設置し毎週データを更新。" },
      src: { vi: "Quy trình triển khai", en: "Setup process", ja: "導入の流れ" } },
    { id: "consult", keys: ["tu van ai", "ung dung ai", "tu dong hoa", "dao tao", "ai consulting", "automation", "training", "AI導入", "自動化", "研修"],
      a: { vi: "Tư vấn ứng dụng AI gồm: xem quy trình hiện tại và chọn 1–2 việc nên tự động hoá, làm thử trên một việc nhỏ, và hướng dẫn đội ngũ dùng AI an toàn với dữ liệu khách.", en: "AI consulting covers: reviewing your current process to pick 1–2 tasks worth automating, a small pilot, and training your team to use AI safely with customer data.", ja: "AI導入相談：現在の業務を見て自動化すべき1〜2件を選ぶ、小さく試す、顧客データを安全に扱うためのチーム研修。" },
      src: { vi: "Dịch vụ tư vấn AI", en: "AI consulting service", ja: "AI導入相談" } },
    { id: "trial", keys: ["dung thu", "thu mien phi", "dang ky", "trial", "free trial", "early access", "sign up", "試用", "無料", "登録"],
      a: { vi: "Chatbot chưa mở dùng thử vì đang phát triển. Anh/chị có thể đăng ký dùng thử sớm ở cuối trang; BizForge sẽ liên hệ khi mở.", en: "The chatbot is not open for trials yet; it is in development. Sign up for early access at the bottom of the page and BizForge will contact you at launch.", ja: "チャットボットは開発中のため、まだ試用できません。ページ下部から先行登録いただくと、公開時にご連絡します。" },
      src: { vi: "Trạng thái tính năng", en: "Feature status", ja: "機能の状況" } },
  ],
};

export const bots = [bizforge, lang, suong, moc];
/** Planned demos, shown as “coming soon”; they have concept websites but no chatbot data yet. */
export const comingSoon = [
  { id: "gara-ben", name: "Gara Bền", industry: { vi: "Gara ô tô", en: "Car garage", ja: "自動車整備" } },
  { id: "hoa-ngo", name: "Hoa Ngõ", industry: { vi: "Tiệm hoa", en: "Florist", ja: "花屋" } },
  { id: "vai-tho", name: "Vải Thô", industry: { vi: "Thời trang", en: "Fashion", ja: "ファッション" } },
];
