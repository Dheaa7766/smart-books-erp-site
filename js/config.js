/**
 * =====================================================================
 *  Smart Books ERP — ملف الإعدادات المركزي / Centralized Configuration
 * =====================================================================
 *  عدّل القيم أدناه لتحديث رقم WhatsApp ورابط التحميل والبريد الإلكتروني
 *  والباقات وصور البرنامج دون الحاجة لتعديل بقية ملفات الموقع.
 */

window.SMART_BOOKS_CONFIG = {
  // 1. WhatsApp Settings / إعدادات واتساب
  whatsappNumber: "967717718424",

  whatsappMessages: {
    subscribe: {
      ar: "السلام عليكم، أرغب في الاشتراك والحصول على ترخيص Smart Books ERP. أرجو تزويدي بالتفاصيل وطريقة التفعيل.",
      en: "Hello, I would like to subscribe and obtain a Smart Books ERP license. Please share the details and activation instructions."
    },
    general: {
      ar: "السلام عليكم، أود الاستفسار عن نظام Smart Books ERP.",
      en: "Hello, I would like to inquire about Smart Books ERP."
    }
  },

  // 2. Windows Installer / ملف تحميل البرنامج لنظام Windows
  installerUrl: "https://github.com/Dheaa7766/smart-books-erp-releases/releases/download/v1.0.1/SmartBooksERP_Setup_1.0.1.exe",

  installerMeta: {
    version: "1.0.1",
    fileSize: "",       // يمكنك كتابة الحجم الدقيق هنا مثال: "85 MB"
    requirements: {
      ar: "Windows 10 / 11 (64-bit)",
      en: "Windows 10 / 11 (64-bit)"
    },
    lastUpdated: ""     // يمكنك كتابة تاريخ الإصدار هنا مثال: "2026-12-23"
  },

  // 3. Contact Email / البريد الإلكتروني للتواصل
  contactEmail: "deaaanwar7755@gmail.com",

  // 4. Privacy Policy / سياسة الخصوصية
  privacyPolicyUrl: "privacy.html",

  // 5. Subscription Plans / باقات الاشتراك
  plans: [
    {
      id: "monthly",
      price: "$19",
      featured: false
    },
    {
      id: "semiannual",
      price: "$59",
      featured: true
    },
    {
      id: "annual",
      price: "$99",
      featured: false
    }
  ],

  // 6. Real Software Screenshots / صور البرنامج الحقيقية
  screenshots: {
    dashboard: "assets/screenshots/dashboard.png",
    pos: "assets/screenshots/pos.png",
    accounts: "assets/screenshots/accounts.png",
    treasury: "assets/screenshots/treasury.png",
    customers: "assets/screenshots/customers.png",
    companies: "assets/screenshots/companies.png"
  }
};
