export type LanguageCode =
  | 'en'
  | 'es'
  | 'pt'
  | 'zh'
  | 'ru'
  | 'ar'
  | 'bn'
  | 'ja'
  | 'ur'
  | 'hi'
  | 'fr'
  | 'de'
  | 'it';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'fr', nativeName: 'Français', englishName: 'French' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian' },
];

export interface TranslationStrings {
  continueBtn: string;
  poweredBy: string;
  workoutSettings: string;
  totalTrainingLength: string;
  roundDuration: string;
  restDuration: string;
  numberOfRounds: string;
  warmupDuration: string;
  minutes: string;
  minute: string;
  seconds: string;
  hourShort: string;
  minShort: string;
  secShort: string;
  training: string;
  getReady: string;
  fight: string;
  rest: string;
  paused: string;
  workoutComplete: string;
  roundsCompleted: string;
  trainAgain: string;
  done: string;
  quitTitle: string;
  quitMessage: string;
  quitContinue: string;
  quitConfirm: string;
  settings: string;
  sound: string;
  soundDesc: string;
  vibration: string;
  vibrationDesc: string;
  screenRotation: string;
  screenRotationDesc: string;
  language: string;
  languageDesc: string;
  chooseLanguage: string;
  theme: string;
  themeDesc: string;
  themeSystem: string;
  themeLight: string;
  themeDark: string;
  premiumMessage: string;
  premiumPrice: string;
  premiumTitle: string;
  premiumDialogMessage: string;
  restorePurchases: string;
  restorePurchasesDesc: string;
  premiumActive: string;
  premiumActiveDesc: string;
  purchaseSuccessTitle: string;
  purchaseSuccessMsg: string;
  restoreSuccessMsg: string;
  restoreNoneMsg: string;
  purchaseUnavailableTitle: string;
  purchaseUnavailableMsg: string;
  cancel: string;
  ok: string;
}

const en: TranslationStrings = {
  continueBtn: 'Continue',
  poweredBy: 'Powered by',
  workoutSettings: 'Workout Settings',
  totalTrainingLength: 'Total Training Length',
  roundDuration: 'Round Duration',
  restDuration: 'Rest Duration',
  numberOfRounds: 'Number of Rounds',
  warmupDuration: 'Get Ready',
  minutes: 'Minutes',
  minute: 'Minute',
  seconds: 'Seconds',
  hourShort: 'h',
  minShort: 'm',
  secShort: 's',
  training: 'Training',
  getReady: 'Get Ready',
  fight: 'Fight',
  rest: 'Rest',
  paused: 'Paused',
  workoutComplete: 'Workout Complete!',
  roundsCompleted: 'rounds completed',
  trainAgain: 'Train Again',
  done: 'Done',
  quitTitle: 'Are You Sure?',
  quitMessage: 'Do you really want to give up?',
  quitContinue: 'I can do it',
  quitConfirm: 'Yes',
  settings: 'Settings',
  sound: 'Sound',
  soundDesc: 'Bell & 3-second countdown alerts',
  vibration: 'Vibration',
  vibrationDesc: 'Vibrate on phase changes',
  screenRotation: 'Screen Rotation',
  screenRotationDesc: 'Allow landscape full-screen timer',
  language: 'Language',
  languageDesc: 'Choose your preferred language',
  chooseLanguage: 'Choose Language',
  theme: 'Theme',
  themeDesc: 'Choose app appearance',
  themeSystem: 'System',
  themeLight: 'Light',
  themeDark: 'Dark',
  premiumMessage: 'Get rid of the annoying ads!',
  premiumPrice: 'For 0.99 USD',
  premiumTitle: 'Boxing Timer Pro',
  premiumDialogMessage: 'Enjoy ad-free training! In-app purchases will be enabled in the Play Store release.',
  restorePurchases: 'Restore Purchases',
  restorePurchasesDesc: 'Restore previous ad-free purchase',
  premiumActive: 'Ad-Free Pro Active',
  premiumActiveDesc: 'Thank you for supporting Boxing Timer!',
  purchaseSuccessTitle: 'Ads Removed!',
  purchaseSuccessMsg: 'Thank you! Boxing Timer is now completely ad-free.',
  restoreSuccessMsg: 'Your ad-free purchase has been restored.',
  restoreNoneMsg: 'No previous ad-free purchase was found for this account.',
  purchaseUnavailableTitle: 'Google Play Required',
  purchaseUnavailableMsg:
    'In-app purchases require the app to be installed from Google Play (or Play Console Internal Testing) with the "remove_ads" product configured.',
  cancel: 'Cancel',
  ok: 'OK',
};

const es: TranslationStrings = {
  ...en,
  continueBtn: 'Continuar',
  poweredBy: 'Desarrollado por',
  workoutSettings: 'Ajustes de Entrenamiento',
  totalTrainingLength: 'Duración Total',
  roundDuration: 'Duración del Asalto',
  restDuration: 'Descanso',
  numberOfRounds: 'Número de Asaltos',
  warmupDuration: 'Prepárate',
  minutes: 'Minutos',
  minute: 'Minuto',
  seconds: 'Segundos',
  training: 'Entrenamiento',
  getReady: 'Prepárate',
  fight: 'Pelea',
  rest: 'Descanso',
  paused: 'Pausado',
  workoutComplete: '¡Entrenamiento Completo!',
  roundsCompleted: 'asaltos completados',
  trainAgain: 'Entrenar de nuevo',
  done: 'Listo',
  quitTitle: '¿Estás seguro?',
  quitMessage: '¿De verdad quieres rendirte?',
  quitContinue: 'Puedo hacerlo',
  quitConfirm: 'Sí',
  settings: 'Ajustes',
  sound: 'Sonido',
  soundDesc: 'Campana y alerta de 3 segundos',
  vibration: 'Vibración',
  vibrationDesc: 'Vibrar al cambiar de fase',
  screenRotation: 'Rotación de pantalla',
  screenRotationDesc: 'Permitir temporizador horizontal',
  language: 'Idioma',
  languageDesc: 'Elige tu idioma preferido',
  chooseLanguage: 'Elegir Idioma',
  theme: 'Tema',
  themeDesc: 'Elige la apariencia',
  themeSystem: 'Sistema',
  themeLight: 'Claro',
  themeDark: 'Oscuro',
  premiumMessage: '¡Elimina los anuncios molestos!',
  premiumPrice: 'Por 0.99 USD',
  cancel: 'Cancelar',
};

const pt: TranslationStrings = {
  ...en,
  continueBtn: 'Continuar',
  workoutSettings: 'Configurar Treino',
  totalTrainingLength: 'Duração Total',
  roundDuration: 'Duração do Round',
  restDuration: 'Descanso',
  numberOfRounds: 'Número de Rounds',
  warmupDuration: 'Prepare-se',
  minutes: 'Minutos',
  minute: 'Minuto',
  training: 'Treino',
  getReady: 'Prepare-se',
  fight: 'Luta',
  rest: 'Descanso',
  paused: 'Pausado',
  workoutComplete: 'Treino Concluído!',
  roundsCompleted: 'rounds concluídos',
  trainAgain: 'Treinar novamente',
  done: 'Concluir',
  quitTitle: 'Tem certeza?',
  quitMessage: 'Você realmente quer desistir?',
  quitContinue: 'Eu consigo',
  quitConfirm: 'Sim',
  settings: 'Configurações',
  sound: 'Som',
  vibration: 'Vibração',
  screenRotation: 'Rotação de tela',
  language: 'Idioma',
  chooseLanguage: 'Escolher Idioma',
  theme: 'Tema',
  themeSystem: 'Sistema',
  themeLight: 'Claro',
  themeDark: 'Escuro',
  premiumMessage: 'Livre-se dos anúncios irritantes!',
  premiumPrice: 'Por 0.99 USD',
  cancel: 'Cancelar',
};

const fr: TranslationStrings = {
  ...en,
  continueBtn: 'Continuer',
  workoutSettings: 'Paramètres',
  totalTrainingLength: 'Durée Totale',
  roundDuration: 'Durée du Round',
  restDuration: 'Repos',
  numberOfRounds: 'Nombre de Rounds',
  warmupDuration: 'Préparation',
  minutes: 'Minutes',
  minute: 'Minute',
  training: 'Entraînement',
  getReady: 'Prêt',
  fight: 'Combat',
  rest: 'Repos',
  paused: 'En pause',
  workoutComplete: 'Entraînement terminé !',
  roundsCompleted: 'rounds terminés',
  trainAgain: 'Recommencer',
  done: 'Terminé',
  quitTitle: 'Êtes-vous sûr ?',
  quitMessage: 'Voulez-vous vraiment abandonner ?',
  quitContinue: 'Je peux le faire',
  quitConfirm: 'Oui',
  settings: 'Réglages',
  sound: 'Son',
  vibration: 'Vibration',
  screenRotation: 'Rotation écran',
  language: 'Langue',
  chooseLanguage: 'Choisir la langue',
  theme: 'Thème',
  themeSystem: 'Système',
  themeLight: 'Clair',
  themeDark: 'Sombre',
  premiumMessage: 'Supprimez les publicités gênantes !',
  cancel: 'Annuler',
};

const de: TranslationStrings = {
  ...en,
  continueBtn: 'Weiter',
  workoutSettings: 'Trainingseinstellungen',
  totalTrainingLength: 'Gesamtdauer',
  roundDuration: 'Rundendauer',
  restDuration: 'Pause',
  numberOfRounds: 'Anzahl der Runden',
  warmupDuration: 'Mach dich bereit',
  minutes: 'Minuten',
  minute: 'Minute',
  training: 'Training',
  getReady: 'Bereit machen',
  fight: 'Kampf',
  rest: 'Pause',
  paused: 'Pausiert',
  workoutComplete: 'Training beendet!',
  roundsCompleted: 'Runden absolviert',
  trainAgain: 'Nochmal trainieren',
  done: 'Fertig',
  quitTitle: 'Bist du sicher?',
  quitMessage: 'Willst du wirklich aufgeben?',
  quitContinue: 'Ich schaffe das',
  quitConfirm: 'Ja',
  settings: 'Einstellungen',
  sound: 'Ton',
  vibration: 'Vibration',
  screenRotation: 'Bildschirm drehen',
  language: 'Sprache',
  chooseLanguage: 'Sprache wählen',
  theme: 'Design',
  themeSystem: 'System',
  themeLight: 'Hell',
  themeDark: 'Dunkel',
  cancel: 'Abbrechen',
};

const it: TranslationStrings = {
  ...en,
  continueBtn: 'Continua',
  workoutSettings: 'Impostazioni Allenamento',
  totalTrainingLength: 'Durata Totale',
  roundDuration: 'Durata Round',
  restDuration: 'Riposo',
  numberOfRounds: 'Numero di Round',
  warmupDuration: 'Preparati',
  minutes: 'Minuti',
  minute: 'Minuto',
  training: 'Allenamento',
  getReady: 'Preparati',
  fight: 'Combatti',
  rest: 'Riposo',
  paused: 'In pausa',
  workoutComplete: 'Allenamento completato!',
  roundsCompleted: 'round completati',
  trainAgain: 'Allenati di nuovo',
  done: 'Fatto',
  quitTitle: 'Sei sicuro?',
  quitMessage: 'Vuoi davvero mollare?',
  quitContinue: 'Posso farcela',
  quitConfirm: 'Sì',
  settings: 'Impostazioni',
  sound: 'Suono',
  vibration: 'Vibrazione',
  screenRotation: 'Rotazione schermo',
  language: 'Lingua',
  chooseLanguage: 'Scegli Lingua',
  theme: 'Tema',
  themeSystem: 'Sistema',
  themeLight: 'Chiaro',
  themeDark: 'Scuro',
  cancel: 'Annulla',
};

const ru: TranslationStrings = {
  ...en,
  continueBtn: 'Продолжить',
  workoutSettings: 'Настройки тренировки',
  totalTrainingLength: 'Общее время',
  roundDuration: 'Длительность раунда',
  restDuration: 'Отдых',
  numberOfRounds: 'Количество раундов',
  warmupDuration: 'Приготовьтесь',
  minutes: 'минут',
  minute: 'минута',
  training: 'Тренировка',
  getReady: 'Приготовьтесь',
  fight: 'Бой',
  rest: 'Отдых',
  paused: 'Пауза',
  workoutComplete: 'Тренировка завершена!',
  roundsCompleted: 'раундов завершено',
  trainAgain: 'Ещё раз',
  done: 'Готово',
  quitTitle: 'Вы уверены?',
  quitMessage: 'Вы действительно хотите сдаться?',
  quitContinue: 'Я смогу',
  quitConfirm: 'Да',
  settings: 'Настройки',
  sound: 'Звук',
  vibration: 'Вибрация',
  screenRotation: 'Поворот экрана',
  language: 'Язык',
  chooseLanguage: 'Выберите язык',
  theme: 'Тема',
  themeSystem: 'Система',
  themeLight: 'Светлая',
  themeDark: 'Тёмная',
  premiumMessage: 'Уберите надоедливую рекламу!',
  cancel: 'Отмена',
};

const zh: TranslationStrings = {
  ...en,
  continueBtn: '继续',
  workoutSettings: '训练设置',
  totalTrainingLength: '总训练时长',
  roundDuration: '回合时长',
  restDuration: '休息时长',
  numberOfRounds: '回合数',
  warmupDuration: '准备时间',
  minutes: '分钟',
  minute: '分钟',
  training: '训练中',
  getReady: '准备',
  fight: '战斗',
  rest: '休息',
  paused: '已暂停',
  workoutComplete: '训练完成！',
  roundsCompleted: '回合已完成',
  trainAgain: '再次训练',
  done: '完成',
  quitTitle: '确定要退出吗？',
  quitMessage: '你真的想放弃吗？',
  quitContinue: '我能做到',
  quitConfirm: '是的',
  settings: '设置',
  sound: '声音',
  vibration: '震动',
  screenRotation: '屏幕旋转',
  language: '语言',
  chooseLanguage: '选择语言',
  theme: '主题',
  themeSystem: '跟随系统',
  themeLight: '浅色',
  themeDark: '深色',
  cancel: '取消',
};

const ja: TranslationStrings = {
  ...en,
  continueBtn: '続ける',
  workoutSettings: 'ワークアウト設定',
  totalTrainingLength: '合計時間',
  roundDuration: 'ラウンド時間',
  restDuration: '休憩時間',
  numberOfRounds: 'ラウンド数',
  warmupDuration: '準備時間',
  minutes: '分',
  minute: '分',
  training: 'トレーニング',
  getReady: '準備',
  fight: 'ファイト',
  rest: '休憩',
  paused: '一時停止',
  workoutComplete: 'トレーニング完了！',
  roundsCompleted: 'ラウンド完了',
  trainAgain: 'もう一度',
  done: '完了',
  quitTitle: '本当によろしいですか？',
  quitMessage: '本当にあきらめますか？',
  quitContinue: 'まだできる',
  quitConfirm: 'はい',
  settings: '設定',
  sound: 'サウンド',
  vibration: 'バイブレーション',
  screenRotation: '画面回転',
  language: '言語',
  chooseLanguage: '言語を選択',
  theme: 'テーマ',
  themeSystem: 'システム',
  themeLight: 'ライト',
  themeDark: 'ダーク',
  cancel: 'キャンセル',
};

const ar: TranslationStrings = {
  ...en,
  continueBtn: 'متابعة',
  workoutSettings: 'إعدادات التمرين',
  totalTrainingLength: 'إجمالي مدة التمرين',
  roundDuration: 'مدة الجولة',
  restDuration: 'مدة الراحة',
  numberOfRounds: 'عدد الجولات',
  warmupDuration: 'استعد',
  minutes: 'دقيقة',
  minute: 'دقيقة',
  training: 'التمرين',
  getReady: 'استعد',
  fight: 'قتال',
  rest: 'راحة',
  paused: 'متوقف مؤقتاً',
  workoutComplete: 'اكتمل التمرين!',
  roundsCompleted: 'جولات مكتملة',
  trainAgain: 'تمرن مجدداً',
  done: 'تم',
  quitTitle: 'هل أنت متأكد؟',
  quitMessage: 'هل تريد حقاً الاستسلام؟',
  quitContinue: 'أستطيع فعلها',
  quitConfirm: 'نعم',
  settings: 'الإعدادات',
  sound: 'الصوت',
  vibration: 'الاهتزاز',
  screenRotation: 'تدوير الشاشة',
  language: 'اللغة',
  chooseLanguage: 'اختر اللغة',
  theme: 'المظهر',
  themeSystem: 'النظام',
  themeLight: 'فاتح',
  themeDark: 'داكن',
  cancel: 'إلغاء',
};

const hi: TranslationStrings = {
  ...en,
  continueBtn: 'जारी रखें',
  workoutSettings: 'वर्कआउट सेटिंग्स',
  totalTrainingLength: 'कुल समय',
  roundDuration: 'राउंड अवधि',
  restDuration: 'आराम अवधि',
  numberOfRounds: 'राउंड की संख्या',
  warmupDuration: 'तैयार हो जाएं',
  minutes: 'मिनट',
  minute: 'मिनट',
  training: 'ट्रेनिंग',
  getReady: 'तैयार हो जाएं',
  fight: 'फाइट',
  rest: 'आराम',
  paused: 'रुका हुआ',
  workoutComplete: 'वर्कआउट पूरा हुआ!',
  roundsCompleted: 'राउंड पूरे हुए',
  trainAgain: 'फिर से शुरू करें',
  done: 'हो गया',
  quitTitle: 'क्या आप निश्चित हैं?',
  quitMessage: 'क्या आप सच में हार मानना चाहते हैं?',
  quitContinue: 'मैं कर सकता हूँ',
  quitConfirm: 'हाँ',
  settings: 'सेटिंग्स',
  sound: 'ध्वनि',
  vibration: 'कंपन',
  screenRotation: 'स्क्रीन रोटेशन',
  language: 'भाषा',
  chooseLanguage: 'भाषा चुनें',
  theme: 'थीम',
  themeSystem: 'सिस्टम',
  themeLight: 'लाइट',
  themeDark: 'डार्क',
  cancel: 'रद्द करें',
};

const bn: TranslationStrings = {
  ...en,
  continueBtn: 'চালিয়ে যান',
  workoutSettings: 'ওয়ার্কআউট সেটিংস',
  totalTrainingLength: 'মোট সময়',
  roundDuration: 'রাউন্ডের সময়',
  restDuration: 'বিরতির সময়',
  numberOfRounds: 'রাউন্ড সংখ্যা',
  warmupDuration: 'প্রস্তুত হোন',
  training: 'ট্রেনিং',
  getReady: 'প্রস্তুত হোন',
  fight: 'ফাইট',
  rest: 'বিরতি',
  settings: 'সেটিংস',
  language: 'ভাষা',
  chooseLanguage: 'ভাষা নির্বাচন করুন',
  theme: 'থিম',
  themeSystem: 'সিস্টেম',
  themeLight: 'লাইট',
  themeDark: 'ডার্ক',
  cancel: 'বাতিল',
};

const ur: TranslationStrings = {
  ...en,
  continueBtn: 'جاری رکھیں',
  workoutSettings: 'ورک آؤٹ سیٹنگز',
  totalTrainingLength: 'کل دورانیہ',
  roundDuration: 'راؤنڈ کا وقت',
  restDuration: 'آرام کا وقت',
  numberOfRounds: 'راؤنڈز کی تعداد',
  warmupDuration: 'تیار ہو جائیں',
  training: 'ٹریننگ',
  getReady: 'تیار ہو جائیں',
  fight: 'فائٹ',
  rest: 'آرام',
  settings: 'سیٹنگز',
  language: 'زبان',
  chooseLanguage: 'زبان منتخب کریں',
  theme: 'تھیم',
  themeSystem: 'سسٹم',
  themeLight: 'لائٹ',
  themeDark: 'ڈارک',
  cancel: 'منسوخ',
};

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en,
  es,
  pt,
  zh,
  ru,
  ar,
  bn,
  ja,
  ur,
  hi,
  fr,
  de,
  it,
};

export function getTranslations(code: LanguageCode): TranslationStrings {
  return TRANSLATIONS[code] ?? en;
}

export function getLanguageDisplayName(code: LanguageCode): string {
  const match = LANGUAGES.find((item) => item.code === code);
  return match ? match.nativeName : 'English';
}
