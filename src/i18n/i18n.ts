import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n.use(Backend) // Загружает переводы по HTTP
	.use(LanguageDetector) // Определяет язык браузера
	.use(initReactI18next)
	.init({
		fallbackLng: 'en',
		debug: true, // Полезно для отладки
		interpolation: {
			escapeValue: false, // React уже защищает от XSS
		},
		backend: {
			// loadPath определяет, откуда загружать JSON-файлы
			loadPath: '/locales/{{lng}}/{{ns}}.json',
		},
	});

export default i18n;
