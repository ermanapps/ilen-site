// ============================================================
//  CARGO EMPIRE · UYGULAMA AYARLARI
//  Mağazaya yüklemeden önce sadece bu dosyadaki değerleri değiştirmen yeterli.
//  Değiştirdikten sonra Terminal'de:  npm run sync
// ============================================================
window.CE_CONFIG = {
  // true: Geliştirici modu açık (para/seviye hileleri). Mağaza sürümünde MUTLAKA false.
  devMode: false,

  // Sürüm (Xcode Version / Android versionName ile aynı tut)
  version: '1.0.0',

  // Gizlilik politikası adresi (App Store ve Google Play zorunlu tutuyor).
  // Hazır sayfa: privacy/index.html. Yayına alma adımları: YAYIN-ONCESI-KONTROL-LISTESI.md, bölüm 2.
  privacyUrl: 'https://ilengames.com/privacy/',

  // Oyuncuların "Geri bildirim → E-posta yaz" ile ulaşacağı adres. Boş kalırsa e-posta düğmesi gizlenir.
  supportEmail: 'ilengames.dev@gmail.com',

  // Paylaşım kartıyla birlikte gönderilecek indirme linki (mağaza sayfan ya da kısa link). Boş kalabilir.
  shareUrl: '',

  // ---- REKLAMLAR (Google AdMob) ----
  // testing: true iken Google'ın TEST reklamları gösterilir. Gerçek reklam birimlerini girince false yap.
  // Not: Kendi telefonunda gerçek reklamlara tıklama, AdMob hesabın kapatılabilir.
  admob: {
    testing: true,   // Kapalı test boyunca true; herkese açık yayından hemen önce false yap
    ios: {
      reward: 'ca-app-pub-3940256099942544/1712485313',   // Ödüllü reklam birimi (iOS)
      inter:  'ca-app-pub-3940256099942544/4411468910'    // Geçiş reklamı birimi (iOS)
    },
    android: {
      reward: 'ca-app-pub-9371762685634158/9091906741',   // Ödüllü reklam birimi (Android) · "Odullu - Android"
      inter:  'ca-app-pub-9371762685634158/8873908181'    // Geçiş reklamı birimi (Android) · "Gecis - Android"
    },
    // Kendi telefonlarının reklam kimlikleri: bu cihazlarda gerçek birimlerle bile hep TEST reklamı çıkar.
    // Kimlik, uygulama ilk açıldığında Android Studio Logcat'te "setTestDeviceIds" satırında yazar.
    testDevices: []
  },

  // ---- SATIN ALMA (RevenueCat) ----
  // RevenueCat panelindeki "Public API key" değerleri. Boş kalırsa satın alma kapalı olur.
  revenuecat: {
    ios: '',       // appl_ ile başlar
    android: ''    // goog_ ile başlar
  },
  // App Store Connect ve Google Play Console'da açacağın ürün kimliği
  products: { noads: 'cargo_noads' },
  // RevenueCat'te oluşturacağın "entitlement" adı
  entitlements: { noads: 'noads' },

  // ---- ANALİZ VE HATA RAPORU (GameAnalytics) ----
  // gameanalytics.com'da iOS ve Android için ayrı iki "game" aç; her birinin Game Key ve Secret Key değerlerini yapıştır.
  // Boş kalırsa analiz kapalı olur, oyun normal çalışır.
  gameanalytics: {
    ios:     { key: '', secret: '' },
    android: { key: '', secret: '' },
    log: false   // true: Xcode / Android Studio konsolunda gönderilen olayları gösterir (deneme için)
  }
};
