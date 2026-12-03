import i18n from "i18next";
import { initReactI18next } from "react-i18next";

/*
 * @flatpay-dk/designsystem uses react-i18next for a few built-in strings
 * (table pagination, modal buttons). Provide the English copy it asks for.
 */
if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    lng: "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    resources: {
      en: {
        translation: {
          Components: {
            Table: {
              toFirstPage: "First page",
              toPreviousPage: "Previous page",
              toNextPage: "Next page",
              toLastPage: "Last page",
              quickActions: "Quick actions",
            },
          },
          Global: { of: "of", cancel: "Cancel", close: "Close", back: "Back" },
        },
      },
    },
  });
}

export default i18n;
