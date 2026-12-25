export type Language = 'en' | 'hi';

export interface TranslationDictionary {
  tabs: {
    home: string;
    currentAffairs: string;
    bookmarks: string;
  };
  greetings: {
    morning: string;
    afternoon: string;
    evening: string;
  };
  common: {
    all: string;
    viewAll: string;
    save: string;
    saved: string;
    minRead: string;
    comingNext: string;
    sourceLabel: string;
    previewNote: string;
    featured: string;
  };
  home: {
    todaysAffairsTitle: string;
    exploreCategoriesTitle: string;
    recentlyAddedTitle: string;
    profileAction: string;
    settingsAction: string;
    languageToggle: string;
  };
  currentAffairs: {
    title: string;
    subtitle: string;
    todaysTab: string;
    historicalTab: string;
    yearLabel: string;
    monthLabel: string;
    categoryLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    historicalEmptyTitle: string;
    historicalEmptyDescription: string;
    articlesCount: string;
  };
  articleDetail: {
    overviewTitle: string;
    detailedTitle: string;
    factsTitle: string;
    whyItMattersTitle: string;
    originalSourceTitle: string;
    eventDateLabel: string;
    openSourceButton: string;
    notFoundTitle: string;
    notFoundDescription: string;
    headerTitle: string;
  };
  bookmarks: {
    title: string;
    subtitle: string;
    savedCount: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  profile: {
    title: string;
    subtitle: string;
    preparingSince: string;
    statsTitle: string;
    articlesRead: string;
    savedArticles: string;
    readingStreak: string;
    categoriesExplored: string;
    days: string;
    openSettings: string;
  };
  settings: {
    title: string;
    languageSection: string;
    languageLabel: string;
    languageDescription: string;
    english: string;
    hindi: string;
    preferencesSection: string;
    notificationsLabel: string;
    notificationsDescription: string;
    offlineReadingLabel: string;
    offlineReadingDescription: string;
    aboutSection: string;
    versionLabel: string;
    aboutNote: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    tabs: {
      home: 'Home',
      currentAffairs: 'Current Affairs',
      bookmarks: 'Bookmarks',
    },
    greetings: {
      morning: 'Good Morning',
      afternoon: 'Good Afternoon',
      evening: 'Good Evening',
    },
    common: {
      all: 'All',
      viewAll: 'View All',
      save: 'Save',
      saved: 'Saved',
      minRead: 'min read',
      comingNext: 'Soon',
      sourceLabel: 'Source',
      previewNote: 'Curated preview data · Live news feed integration planned next',
      featured: 'Featured',
    },
    home: {
      todaysAffairsTitle: "Today's Current Affairs",
      exploreCategoriesTitle: 'Explore Categories',
      recentlyAddedTitle: 'Recently Added',
      profileAction: 'Profile',
      settingsAction: 'Settings',
      languageToggle: 'Switch Language',
    },
    currentAffairs: {
      title: 'Current Affairs',
      subtitle: 'Structured daily updates organized by subject for focused revision.',
      todaysTab: "Today's Affairs",
      historicalTab: 'Historical Affairs',
      yearLabel: 'Year',
      monthLabel: 'Month',
      categoryLabel: 'Category',
      emptyTitle: 'No articles in this category',
      emptyDescription: 'Select another subject chip above to browse more updates.',
      historicalEmptyTitle: 'No historical events found',
      historicalEmptyDescription: 'Try selecting a different year, month, or category.',
      articlesCount: 'articles',
    },
    articleDetail: {
      overviewTitle: 'Quick Overview',
      detailedTitle: 'Detailed Explanation',
      factsTitle: 'Important Facts to Remember',
      whyItMattersTitle: 'Why This News Matters',
      originalSourceTitle: 'Original Source & Reference',
      eventDateLabel: 'Event Date',
      openSourceButton: 'Open Original Source',
      notFoundTitle: 'Article not found',
      notFoundDescription: 'This article may have been moved or is unavailable right now.',
      headerTitle: 'Article',
    },
    bookmarks: {
      title: 'Bookmarks',
      subtitle: 'Saved current affairs for quick revision anytime.',
      savedCount: 'saved',
      emptyTitle: 'No saved articles yet',
      emptyDescription: 'Tap the bookmark icon on any article to keep it here for revision.',
    },
    profile: {
      title: 'Profile',
      subtitle: 'Daily reader · General Awareness & Current Affairs',
      preparingSince: 'Reading since',
      statsTitle: 'Reading Overview',
      articlesRead: 'Articles Read',
      savedArticles: 'Saved Notes',
      readingStreak: 'Reading Streak',
      categoriesExplored: 'Subjects Explored',
      days: 'days',
      openSettings: 'Open Settings',
    },
    settings: {
      title: 'Settings',
      languageSection: 'Language',
      languageLabel: 'Reading Language',
      languageDescription: 'Switch seamlessly between English and Hindi across ExamPulse.',
      english: 'English',
      hindi: 'हिन्दी (Hindi)',
      preferencesSection: 'Preferences',
      notificationsLabel: 'Daily Digest Alerts',
      notificationsDescription: 'Morning summary notifications planned for the next phase.',
      offlineReadingLabel: 'Offline Revision Pack',
      offlineReadingDescription: 'Download daily summaries to read without internet.',
      aboutSection: 'About',
      versionLabel: 'App Version',
      aboutNote: 'ExamPulse — Minimal dark-mode Current Affairs learning companion.',
    },
  },
  hi: {
    tabs: {
      home: 'होम',
      currentAffairs: 'करेंट अफेयर्स',
      bookmarks: 'बुकमार्क',
    },
    greetings: {
      morning: 'सुप्रभात',
      afternoon: 'नमस्कार',
      evening: 'शुभ संध्या',
    },
    common: {
      all: 'सभी',
      viewAll: 'सभी देखें',
      save: 'सेव करें',
      saved: 'सेव किया गया',
      minRead: 'मिनट पठन',
      comingNext: 'जल्द',
      sourceLabel: 'स्रोत',
      previewNote: 'प्रीव्यू डेटा · लाइव न्यूज़ फ़ीड अगले चरण में जोड़ा जाएगा',
      featured: 'प्रमुख',
    },
    home: {
      todaysAffairsTitle: 'आज के करेंट अफेयर्स',
      exploreCategoriesTitle: 'विषय देखें',
      recentlyAddedTitle: 'हाल ही में जोड़े गए',
      profileAction: 'प्रोफ़ाइल',
      settingsAction: 'सेटिंग्स',
      languageToggle: 'भाषा बदलें',
    },
    currentAffairs: {
      title: 'करेंट अफेयर्स',
      subtitle: 'त्वरित रिवीज़न के लिए विषय-वार संरचित दैनिक समाचार।',
      todaysTab: 'आज के समाचार',
      historicalTab: 'ऐतिहासिक घटनाएँ',
      yearLabel: 'वर्ष',
      monthLabel: 'महीना',
      categoryLabel: 'विषय',
      emptyTitle: 'इस विषय में कोई लेख नहीं',
      emptyDescription: 'अन्य समाचार देखने के लिए ऊपर कोई दूसरा विषय चुनें।',
      historicalEmptyTitle: 'कोई ऐतिहासिक घटना नहीं मिली',
      historicalEmptyDescription: 'कृपया कोई दूसरा वर्ष, महीना या विषय चुनें।',
      articlesCount: 'लेख',
    },
    articleDetail: {
      overviewTitle: 'संक्षिप्त सारांश',
      detailedTitle: 'विस्तृत व्याख्या',
      factsTitle: 'याद रखने योग्य मुख्य तथ्य',
      whyItMattersTitle: 'यह समाचार क्यों महत्वपूर्ण है',
      originalSourceTitle: 'मूल स्रोत और संदर्भ',
      eventDateLabel: 'घटना तिथि',
      openSourceButton: 'मूल स्रोत खोलें',
      notFoundTitle: 'लेख नहीं मिला',
      notFoundDescription: 'यह लेख वर्तमान में उपलब्ध नहीं है।',
      headerTitle: 'लेख',
    },
    bookmarks: {
      title: 'बुकमार्क',
      subtitle: 'त्वरित रिवीज़न के लिए आपके सहेजे गए करेंट अफेयर्स लेख।',
      savedCount: 'सहेजे गए',
      emptyTitle: 'अभी कोई बुकमार्क नहीं',
      emptyDescription: 'रिवीज़न के लिए किसी भी लेख पर बुकमार्क आइकन दबाएँ।',
    },
    profile: {
      title: 'प्रोफ़ाइल',
      subtitle: 'नियमित पाठक · सामान्य जागरूकता और करेंट अफेयर्स',
      preparingSince: 'पठन शुरू',
      statsTitle: 'पठन सारांश',
      articlesRead: 'पढ़े गए लेख',
      savedArticles: 'सहेजे गए लेख',
      readingStreak: 'लगातार दिन',
      categoriesExplored: 'देखे गए विषय',
      days: 'दिन',
      openSettings: 'सेटिंग्स खोलें',
    },
    settings: {
      title: 'सेटिंग्स',
      languageSection: 'भाषा',
      languageLabel: 'पठन भाषा',
      languageDescription: 'ExamPulse में अंग्रेज़ी और हिन्दी के बीच आसानी से स्विच करें।',
      english: 'English',
      hindi: 'हिन्दी (Hindi)',
      preferencesSection: 'प्राथमिकताएँ',
      notificationsLabel: 'दैनिक समाचार अलर्ट',
      notificationsDescription: 'सुबह के सारांश नोटिफिकेशन अगले चरण में उपलब्ध होंगे।',
      offlineReadingLabel: 'ऑफ़लाइन रिवीज़न पैक',
      offlineReadingDescription: 'बिना इंटरनेट पढ़ने के लिए दैनिक सारांश डाउनलोड करें।',
      aboutSection: 'ऐप के बारे में',
      versionLabel: 'ऐप संस्करण',
      aboutNote: 'ExamPulse — करेंट अफेयर्स पढ़ने का स्वच्छ डार्क-मोड माध्यम।',
    },
  },
};
