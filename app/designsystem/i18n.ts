import i18n from "i18next";
import { initReactI18next } from "react-i18next";

/*
 * @flatpay-dk/designsystem uses react-i18next for a few built-in strings
 * (table pagination, quick actions). Provide the English copy it asks for.
 */
/*
 * The designsystem formats amounts and dates using the language stored in
 * localStorage ("i18nextLng"). Default to Danish so numbers read 1.249,50.
 */
if (typeof window !== "undefined" && !window.localStorage.getItem("i18nextLng")) {
  window.localStorage.setItem("i18nextLng", "da");
}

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
          Global: { of: "of" },
        },
      },
    },
  });
}

export default i18n;
