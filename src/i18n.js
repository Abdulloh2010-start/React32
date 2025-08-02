// src/i18n.js

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Импортируем наши JSON-файлы с переводами
import translationEN from './locales/en/translation.json';
import translationRU from './locales/ru/translation.json';
import translationUZ from './locales/uz/translation.json';

// Объект с ресурсами
const resources = {
  en: {
    translation: translationEN
  },
  ru: {
    translation: translationRU
  },
  uz: {
    translation: translationUZ
  }
};

i18n
  .use(LanguageDetector) // Автоматически определяет язык браузера
  .use(initReactI18next) // Передает экземпляр i18n в react-i18next
  .init({
    resources, // Подключаем наши переводы
    fallbackLng: 'en', // Язык по умолчанию, если не удалось определить другой
    debug: true, // Выводит полезные сообщения в консоль для отладки

    interpolation: {
      escapeValue: false, // React уже защищен от XSS
    }
  });

export default i18n;