import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("language");

    return saved === "hi" ? "hi" : "en";
  });

  const isHindi = language === "hi";

  const toggleLanguage = () => {
    setLanguage((prev) => (
      prev === "en" ? "hi" : "en"
    ));
  };

  useEffect(() => {
    localStorage.setItem("language", language);

    document.documentElement.lang = language;
  }, [language]);

  // Translation function
  const t = (english, hindi) => {
    return isHindi ? hindi : english;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        isHindi,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  return useContext(LanguageContext);
};