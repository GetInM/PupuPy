import type { Locale, Track, Level } from '../types/schema';

export interface LanguageOption {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'am', shortLabel: 'አማ', nativeName: 'አማርኛ', englishName: 'Amharic', dir: 'ltr' },
  { code: 'ar', shortLabel: 'عربي', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
];

export function getLocaleDir(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export interface TranslationDictionary {
  nav: {
    tracks: string;
    school: string;
    pricing: string;
    community: string;
    login: string;
    startLearningFree: string;
    startShort: string;
    freeTier: string;
    myLearningPath: string;
    plusSubscription: string;
    upgrade: string;
    signOut: string;
    pupuPyPlus: string;
    admin: string;
    learner: string;
    languageLabel: string;
  };
  hero: {
    schoolName: string;
    progressiveCurriculum: string;
    levelsRangePrefix: string;
    title: string;
    subtitle: string;
    freeTierLabel: string;
    freeTierValue: string;
    unlocked: string;
    plusLabel: string;
    plusValuePrefix: string;
    certificates: string;
    interactiveEngine: string;
  };
  tracksSection: {
    heading: string;
    trackCounterPrefix: string;
    trackBadgePrefix: string;
    beginnerFreeBadge: string;
    levelsSuffix: string;
    clickHint: string;
    freeTierBadge: string;
    plusUnlockedBadge: string;
    plusPassBadge: string;
    levelLabel: string;
    progressLabel: string;
    chaptersWord: string;
    lessonsWord: string;
    viewSyllabus: string;
    preview: string;
    resumeBannerTitle: string;
    resumeButton: string;
  };
  promo: {
    badge: string;
    headingPrefix: string;
    headingSuffix: string;
    description: string;
    ctaPrefix: string;
    ctaSuffix: string;
    footnote: string;
  };
  tracksTab: {
    title: string;
    subtitle: string;
    trackPrefix: string;
    levelsLabel: string;
    step4CapstoneSuffix: string;
    explorePrefix: string;
  };
  pricingTab: {
    title: string;
    subtitle: string;
    etbLabel: string;
    usdLabel: string;
    popularBadge: string;
    monthTitle: string;
    monthDesc: string;
    per30Days: string;
    yearTitle: string;
    yearDesc: string;
    per365Days: string;
    lifetimeTitle: string;
    lifetimeDesc: string;
    oneTime: string;
    payTelebirr: string;
    unlockPlusTelebirr: string;
    getLifetimeTelebirr: string;
    footerNote: string;
    featureAllUnlockedPrefix: string;
    featureInBrowserPyodide: string;
    featureExercisesHints: string;
    featureLevelQuizzes: string;
    featureCertificates: string;
    featureFutureUpdates: string;
    featureDirectSupport: string;
    featureEarlyAccess: string;
  };
  communityTab: {
    title: string;
    subtitle: string;
    replies: string;
  };
  paywall: {
    title: string;
    targetPrefix: string;
    targetBody: string;
    fallbackBody: string;
    bulletTracks: string;
    bulletCertificates: string;
    bulletServer: string;
    continuePreviewing: string;
    continueFreeTier: string;
    viewPlans: string;
  };
  levelDetail: {
    backToAllLevels: string;
    lockedBannerTitle: string;
    lockedBannerBody: string;
    unlockWithPlus: string;
    unlockLevelWithPlus: string;
    startFirstLesson: string;
    resumeLevel: string;
    curriculumChapters: string;
    completedOf: string;
    levelQuizPassed: string;
    graduationChallengeSuffix: string;
    quizPassedDesc: string;
    quizReadyDesc: string;
    plusRequired: string;
    retakeQuiz: string;
    takeQuiz: string;
    unlock: string;
    review: string;
    start: string;
    min: string;
  };
  lesson: {
    levelOverview: string;
    levelProgress: string;
    lessonsButton: string;
    lessonsCompletedSuffix: string;
    minRead: string;
    completed: string;
    theHook: string;
    codeInAction: string;
    tryItYourself: string;
    hintLabel: string;
    prevPrefix: string;
    nextPrefix: string;
    completedContinue: string;
    markAsComplete: string;
    takeLevelQuiz: string;
    onThisPage: string;
    tocHook: string;
    tocConcept: string;
    tocExample: string;
    tocTryIt: string;
    tocActivity: string;
    tocTakeaways: string;
    tocQuiz: string;
    needHelp: string;
    needHelpBody: string;
  };
  activities: {
    lessonBadge: string;
    lessonTitle: string;
    lessonPrompt: string;
    moveUp: string;
    moveDown: string;
    checkOrder: string;
    resetOrder: string;
    solvedMessage: string;
    tryAgainMessage: string;
    levelHeading: string;
    masteredLabel: string;
    showAnswer: string;
    hideAnswer: string;
    markMastered: string;
    masteredChip: string;
    prevCard: string;
    nextCard: string;
    cardCounterOf: string;
    openDeck: string;
    closeDeck: string;
    plusPreviewNote: string;
  };
  auth: {
    welcomeBack: string;
    joinSchool: string;
    signInSub: string;
    signUpSub: string;
    signInTab: string;
    createAccountTab: string;
    googleButton: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
    namePlaceholder: string;
    signInSubmit: string;
    createAccountSubmit: string;
    orEmail: string;
  };
  footer: {
    tagline: string;
    curriculum: string;
    pricing: string;
    community: string;
    copyright: string;
  };
  collapsible: {
    menuAndSettings: string;
    navigationMenu: string;
    settings: string;
    themeLabel: string;
    lightMode: string;
    darkMode: string;
    currencyLabel: string;
    accountSection: string;
    switchTrack: string;
    tracksCountSuffix: string;
    labTools: string;
  };
}

export const UI_STRINGS: Record<Locale, TranslationDictionary> = {
  en: {
    nav: {
      tracks: 'Tracks',
      school: 'School of Pupu',
      pricing: 'Plus Pass',
      community: 'Community',
      login: 'Log In',
      startLearningFree: 'Start Learning Free',
      startShort: 'Start',
      freeTier: 'Free Tier',
      myLearningPath: 'My Learning Path',
      plusSubscription: 'PupuPy Plus Subscription',
      upgrade: 'Upgrade',
      signOut: 'Sign Out',
      pupuPyPlus: 'PupuPy Plus',
      admin: 'Admin',
      learner: 'Learner',
      languageLabel: 'Language',
    },
    hero: {
      schoolName: 'School of Pupu',
      progressiveCurriculum: 'Progressive Curriculum',
      levelsRangePrefix: 'Levels 1 to',
      title: 'School of Pupu',
      subtitle:
        'Structured in bite-sized 5–10 minute lessons modeled on the proven multi-level school system. Progress from Beginner fundamentals to Master Class capstones with sandboxed live coding and growth labs.',
      freeTierLabel: 'Free Tier:',
      freeTierValue: 'All Beginner Levels',
      unlocked: 'Unlocked',
      plusLabel: 'PupuPy Plus:',
      plusValuePrefix: 'All',
      certificates: '& Certificates',
      interactiveEngine: 'Interactive CodeMirror & Pyodide',
    },
    tracksSection: {
      heading: 'Tracks',
      trackCounterPrefix: 'Track',
      trackBadgePrefix: 'Track 0',
      beginnerFreeBadge: 'Beginner Free',
      levelsSuffix: 'Levels',
      clickHint: 'Click any level card to view chapters, lessons, and interactive sandboxes.',
      freeTierBadge: 'Free Tier',
      plusUnlockedBadge: 'Plus Unlocked',
      plusPassBadge: 'Plus Pass',
      levelLabel: 'Level',
      progressLabel: 'Progress',
      chaptersWord: 'Chapters',
      lessonsWord: 'Lessons',
      viewSyllabus: 'View Syllabus',
      preview: 'Preview',
      resumeBannerTitle: 'Continue where you left off',
      resumeButton: 'Resume Lesson',
    },
    promo: {
      badge: 'PupuPy Plus Membership',
      headingPrefix: 'PupuPy',
      headingSuffix: 'Plus',
      description:
        'Get unlimited access to HTML, CSS3, JavaScript, Python, and Digital Marketing tracks, interactive Pyodide Python sandboxes, downloadable PDF level certificates, and community reviews.',
      ctaPrefix: 'View Plus Passes from 499',
      ctaSuffix: 'ETB',
      footnote: 'Fixed-duration passes with manual renewal · No surprise charges',
    },
    tracksTab: {
      title: 'Tracks',
      subtitle:
        'Every PupuPy learner progresses through a deliberate sequence of coding and growth disciplines to build real-world websites, applications, and digital campaigns.',
      trackPrefix: 'Track',
      levelsLabel: 'Levels:',
      step4CapstoneSuffix: '& Capstone',
      explorePrefix: 'Explore',
    },
    pricingTab: {
      title: 'PupuPy Plus',
      subtitle:
        'Start learning for free on every Beginner level. Upgrade with a fixed-duration Telebirr pass whenever you are ready for Intermediate, Advanced, and Master Class levels.',
      etbLabel: 'Ethiopian Birr (ETB)',
      usdLabel: 'US Dollars (USD) · Ref Only',
      popularBadge: 'Most Popular · Save 58%',
      monthTitle: '1 Month Pass',
      monthDesc: 'Ideal for sprint learning and exam prep.',
      per30Days: '/ 30 days',
      yearTitle: '1 Year Pass',
      yearDesc: 'Full year of unrestricted learning across all tracks.',
      per365Days: '/ 365 days',
      lifetimeTitle: 'Lifetime Mastery',
      lifetimeDesc: 'Pay once and learn forever with no renewals.',
      oneTime: '/ one-time',
      payTelebirr: 'Pay',
      unlockPlusTelebirr: 'Upgrade',
      getLifetimeTelebirr: 'Pay',
      footerNote:
        'We accept valid Commercial Bank of Ethiopia (CBE) and Telebirr (Ethio telecom) payment receipts alongside Payer Full name, Phone number, and Email. Incoming receipts are authenticated instantly by our Gemini AI Fake Receipt Filter.',
      featureAllUnlockedPrefix: 'All',
      featureInBrowserPyodide: 'In-browser Pyodide Python console',
      featureExercisesHints: 'Code exercises & hints',
      featureLevelQuizzes: 'All Level Graduation Quizzes',
      featureCertificates: 'Downloadable PDF Track Certificates',
      featureFutureUpdates: 'All future tracks & AI lab updates',
      featureDirectSupport: 'Direct community mentor support',
      featureEarlyAccess: 'Early access to new curriculum labs',
    },
    communityTab: {
      title: 'Community',
      subtitle:
        'Ask questions, share code snippets, and help fellow Ethiopian and global learners succeed.',
      replies: 'replies',
    },
    paywall: {
      title: 'PupuPy Plus',
      targetPrefix: '',
      targetBody:
        "is a PupuPy Plus level. Free tier includes every track's Beginner level. Upgrade to PupuPy Plus to unlock Intermediate, Advanced, and Master Class levels.",
      fallbackBody:
        'Upgrade to PupuPy Plus to unlock all 20 levels across HTML, CSS3, JavaScript, Python, and Digital Marketing.',
      bulletTracks: 'Unlimited access to all 5 tracks (HTML, CSS3, JS, Python, Digital Marketing)',
      bulletCertificates: 'Official PDF level and track certificates',
      bulletServer: 'Server-enforced access & ad-free experience',
      continuePreviewing: 'Continue Previewing',
      continueFreeTier: 'Continue on Free Tier',
      viewPlans: 'View Plans (from 499 ETB)',
    },
    levelDetail: {
      backToAllLevels: 'Back to All School Levels',
      lockedBannerTitle: 'PupuPy Plus Syllabus Preview',
      lockedBannerBody:
        'You can browse all chapters, lesson titles, and learning summaries below. Upgrade to PupuPy Plus to open interactive lessons, sandboxes, and graduation quizzes.',
      unlockWithPlus: 'Unlock with Plus',
      unlockLevelWithPlus: 'Unlock Level with Plus',
      startFirstLesson: 'Start First Lesson',
      resumeLevel: 'Resume Level',
      curriculumChapters: 'Curriculum Chapters',
      completedOf: 'Completed',
      levelQuizPassed: 'Level Quiz Passed',
      graduationChallengeSuffix: 'Graduation Challenge',
      quizPassedDesc: 'Graduation quiz passed! Retake anytime for practice.',
      quizReadyDesc: 'Score at least 70% to pass the level quiz and earn +100 bonus XP.',
      plusRequired: 'Plus Required',
      retakeQuiz: 'Retake Quiz',
      takeQuiz: 'Take Quiz',
      unlock: 'Unlock',
      review: 'Review',
      start: 'Start',
      min: 'min',
    },
    lesson: {
      levelOverview: 'Level Overview',
      levelProgress: 'Level Progress:',
      lessonsButton: 'Lessons',
      lessonsCompletedSuffix: 'lessons completed',
      minRead: 'min read',
      completed: 'Completed',
      theHook: 'The Hook',
      codeInAction: 'Code in Action',
      tryItYourself: 'Try It Yourself',
      hintLabel: 'Hint:',
      prevPrefix: 'Prev:',
      nextPrefix: 'Next:',
      completedContinue: 'Completed! Continue',
      markAsComplete: 'Mark as Complete',
      takeLevelQuiz: 'Take Level Quiz',
      onThisPage: 'On This Page',
      tocHook: '1. The Hook',
      tocConcept: '2. Core Concept',
      tocExample: '3. Code in Action',
      tocTryIt: '4. Try It Yourself',
      tocActivity: '5. Order Activity',
      tocTakeaways: '6. Key Takeaways',
      tocQuiz: '7. Concept Check',
      needHelp: 'Need Help?',
      needHelpBody: 'Stuck on a concept? Check the community tab for discussions.',
    },
    activities: {
      lessonBadge: 'Interactive Activity',
      lessonTitle: 'Sequence Builder',
      lessonPrompt: 'Arrange these key engineering steps into their logical workflow order.',
      moveUp: 'Move up',
      moveDown: 'Move down',
      checkOrder: 'Check Order',
      resetOrder: 'Reset',
      solvedMessage: 'Sequence verified! Workflow order is spot on.',
      tryAgainMessage: 'Not quite in order yet — adjust the steps and try again.',
      levelHeading: 'Practice Deck',
      masteredLabel: 'mastered',
      showAnswer: 'Reveal Answer',
      hideAnswer: 'Hide Answer',
      markMastered: 'Mark Got It',
      masteredChip: 'Mastered',
      prevCard: 'Prev',
      nextCard: 'Next',
      cardCounterOf: 'of',
      openDeck: 'Open Deck',
      closeDeck: 'Hide Deck',
      plusPreviewNote: 'Upgrade to Plus to practice every card in this level.',
    },
    auth: {
      welcomeBack: 'Sign In',
      joinSchool: 'Sign Up',
      signInSub: 'Log in to sync your coding streak, XP, and lesson progress.',
      signUpSub: 'Start your progressive coding path from Beginner to Master Class.',
      signInTab: 'Sign In',
      createAccountTab: 'Create Account',
      googleButton: 'Continue with Google',
      emailPlaceholder: 'you@example.com',
      passwordPlaceholder: '••••••••',
      namePlaceholder: 'Abebe Bikila',
      signInSubmit: 'Sign In to School',
      createAccountSubmit: 'Create Free Account',
      orEmail: 'OR WITH EMAIL',
    },
    footer: {
      tagline: 'Learn · Code · Innovate',
      curriculum: 'Curriculum',
      pricing: 'Pricing',
      community: 'Community',
      copyright: '© 2026 PupuPy School of Code. All rights reserved.',
    },
    collapsible: {
      menuAndSettings: 'Menu & Settings',
      navigationMenu: 'Navigation Menu',
      settings: 'Settings',
      themeLabel: 'Appearance',
      lightMode: 'Light',
      darkMode: 'Dark',
      currencyLabel: 'Display Currency',
      accountSection: 'Account',
      switchTrack: 'Switch Track',
      tracksCountSuffix: 'tracks',
      labTools: 'Lab Tools',
    },
  },

  am: {
    nav: {
      tracks: 'ትምህርቶች',
      school: 'የፑፑ ትምህርት ቤት',
      pricing: 'ፕላስ ፓስ',
      community: 'ማህበረሰብ',
      login: 'ግባ',
      startLearningFree: 'በነጻ ጀምር',
      startShort: 'ጀምር',
      freeTier: 'ነጻ ደረጃ',
      myLearningPath: 'የትምህርት ጉዞዬ',
      plusSubscription: 'የፑፑፓይ ፕላስ አባልነት',
      upgrade: 'አሻሽል',
      signOut: 'ውጣ',
      pupuPyPlus: 'ፑፑፓይ ፕላስ',
      admin: 'አስተዳዳሪ',
      learner: 'ተማሪ',
      languageLabel: 'ቋንቋ',
    },
    hero: {
      schoolName: 'የፑፑ ትምህርት ቤት',
      progressiveCurriculum: 'ደረጃ በደረጃ ስርዓተ-ትምህርት',
      levelsRangePrefix: 'ደረጃ 1 እስከ',
      title: 'የፑፑ ትምህርት ቤት',
      subtitle:
        'በተሳካ የባለብዙ-ደረጃ ትምህርት ቤት ሞዴል የተዘጋጁ ከ5–10 ደቂቃ የሚወስዱ አጫጭር ትምህርቶች። ከጀማሪ መሰረታዊ ዕውቀት እስከ ማስተር ክላስ ፕሮጀክቶች በቀጥታ የኮድ መሞከሪያ ይማሩ።',
      freeTierLabel: 'ነጻ ደረጃ:',
      freeTierValue: 'ሁሉም የጀማሪ ደረጃዎች',
      unlocked: 'ክፍት ናቸው',
      plusLabel: 'ፑፑፓይ ፕላስ:',
      plusValuePrefix: 'ሁሉም',
      certificates: 'ደረጃዎች እና ሰርተፊኬቶች',
      interactiveEngine: 'ቀጥታ CodeMirror እና Pyodide',
    },
    tracksSection: {
      heading: 'ትምህርቶች',
      trackCounterPrefix: 'መስመር',
      trackBadgePrefix: 'መስመር 0',
      beginnerFreeBadge: 'ጀማሪ በነጻ',
      levelsSuffix: 'ደረጃዎች',
      clickHint: 'ምዕራፎችን፣ ትምህርቶችን እና የልምምድ መድረኮችን ለማየት ማንኛውንም ደረጃ ይጫኑ።',
      freeTierBadge: 'ነጻ ደረጃ',
      plusUnlockedBadge: 'በፕላስ ክፍት',
      plusPassBadge: 'ፕላስ ፓስ',
      levelLabel: 'ደረጃ',
      progressLabel: 'ሂደት',
      chaptersWord: 'ምዕራፎች',
      lessonsWord: 'ትምህርቶች',
      viewSyllabus: 'ዝርዝር ይመልከቱ',
      preview: 'ቅድመ-ዕይታ',
      resumeBannerTitle: 'ካቆሙበት ይቀጥሉ',
      resumeButton: 'ትምህርቱን ቀጥል',
    },
    promo: {
      badge: 'የፑፑፓይ ፕላስ አባልነት',
      headingPrefix: 'ፑፑፓይ',
      headingSuffix: 'ፕላስ',
      description:
        'የHTML፣ CSS3፣ JavaScript፣ Python እና Digital Marketing ትምህርቶችን፣ የPyodide ፓይተን መሞከሪያን፣ የሚወርዱ PDF ሰርተፊኬቶችን እና የማህበረሰብ ድጋፍን ያግኙ።',
      ctaPrefix: 'ፕላስ ፓሶችን ከ499',
      ctaSuffix: 'ብር ጀምሮ ይመልከቱ',
      footnote: 'በቋሚ ጊዜ የሚታደስ አባልነት · ምንም ድብቅ ክፍያ የለም',
    },
    tracksTab: {
      title: 'ትምህርቶች',
      subtitle:
        'እያንዳንዱ የፑፑፓይ ተማሪ እውነተኛ ድረገጾችን፣ አፕሊኬሽኖችን እና ዲጂታል ዘመቻዎችን ለመገንባት በተቀናጀ ቅደም ተከተል ይማራል።',
      trackPrefix: 'መስመር',
      levelsLabel: 'ደረጃዎች:',
      step4CapstoneSuffix: 'እና የማጠቃለያ ፕሮጀክት',
      explorePrefix: 'ይመልከቱ',
    },
    pricingTab: {
      title: 'ፑፑፓይ ፕላስ',
      subtitle:
        'በእያንዳንዱ የጀማሪ ደረጃ በነጻ መማር ይጀምሩ። ለመካከለኛ፣ ከፍተኛ እና ማስተር ክላስ ደረጃዎች ዝግጁ ሲሆኑ በቴሌብር የፕላስ ፓስ ያሻሽሉ።',
      etbLabel: 'የኢትዮጵያ ብር (ETB)',
      usdLabel: 'የአሜሪካ ዶላር (USD) · ለማጣቀሻ ብቻ',
      popularBadge: 'በብዛት የሚመረጥ · 58% ይቆጥቡ',
      monthTitle: 'የ1 ወር ፓስ',
      monthDesc: 'ለፈጣን ልምምድ እና ለፈተና ዝግጅት ተስማሚ።',
      per30Days: '/ 30 ቀናት',
      yearTitle: 'የ1 ዓመት ፓስ',
      yearDesc: 'በሁሉም ትምህርቶች ላይ የ1 ዓመት ሙሉ መዳረሻ።',
      per365Days: '/ 365 ቀናት',
      lifetimeTitle: 'የዕድሜ ልክ ባለቤትነት',
      lifetimeDesc: 'አንድ ጊዜ ብቻ ከፍለው ያለምንም እድሳት ለዘላለም ይማሩ።',
      oneTime: '/ አንድ ጊዜ ክፍያ',
      payTelebirr: 'ክፍያ',
      unlockPlusTelebirr: 'አሻሽል',
      getLifetimeTelebirr: 'ክፍያ',
      footerNote:
        'ትክክለኛ የኢትዮጵያ ንግድ ባንክ (CBE) እና የቴሌብር ደረሰኞችን ከከፋዩ ሙሉ ስም፣ ስልክ ቁጥር እና ኢሜይል ጋር እንቀበላለን። የሐሰተኛ ደረሰኝ ማጣሪያ AI ስርዓት ፈትሾ ያረጋግጣል።',
      featureAllUnlockedPrefix: 'ሁሉም',
      featureInBrowserPyodide: 'በብራውዘር ውስጥ የሚሰራ Pyodide ፓይተን መሞከሪያ',
      featureExercisesHints: 'የኮድ ልምምዶች እና ፍንጮች',
      featureLevelQuizzes: 'ሁሉም የደረጃ መመረቂያ ፈተናዎች',
      featureCertificates: 'የሚወርዱ PDF የምስክር ወረቀቶች',
      featureFutureUpdates: 'ወደፊት የሚጨመሩ አዳዲስ ትምህርቶች',
      featureDirectSupport: 'ቀጥተኛ የማህበረሰብ አማካሪ ድጋፍ',
      featureEarlyAccess: 'ለአዳዲስ የትምህርት ላቦች ቀዳሚ መዳረሻ',
    },
    communityTab: {
      title: 'ማህበረሰብ',
      subtitle: 'ጥያቄዎችን ይጠይቁ፣ ኮዶችን ያጋሩ እና ከሌሎች ተማሪዎች ጋር ይተጋገዙ።',
      replies: 'መልሶች',
    },
    paywall: {
      title: 'ፑፑፓይ ፕላስ',
      targetPrefix: '',
      targetBody:
        'የፑፑፓይ ፕላስ ደረጃ ነው። ነጻው አገልግሎት የእያንዳንዱን ትምህርት ጀማሪ ደረጃ ያካትታል። መካከለኛ፣ ከፍተኛ እና ማስተር ክላስ ደረጃዎችን ለመክፈት ወደ ፕላስ ያሳድጉ።',
      fallbackBody:
        'በHTML፣ CSS3፣ JavaScript፣ Python እና Digital Marketing ውስጥ ያሉትን 20 ደረጃዎች ለመክፈት ወደ ፑፑፓይ ፕላስ ያሳድጉ።',
      bulletTracks: 'ለ5ቱም ትምህርቶች ገደብ የሌለው መዳረሻ',
      bulletCertificates: 'ኦፊሴላዊ የPDF ደረጃ እና የትምህርት መስመር ሰርተፊኬቶች',
      bulletServer: 'ደህንነቱ የተጠበቀ መዳረሻ እና ያለ ማስታወቂያ መማር',
      continuePreviewing: 'ቅድመ-ዕይታ ቀጥል',
      continueFreeTier: 'በነጻ ደረጃ ቀጥል',
      viewPlans: 'ዕቅዶችን ይመልከቱ (ከ499 ብር)',
    },
    levelDetail: {
      backToAllLevels: 'ወደ ሁሉም ደረጃዎች ተመለስ',
      lockedBannerTitle: 'የፑፑፓይ ፕላስ ቅድመ-ዕይታ',
      lockedBannerBody:
        'ከዚህ በታች ያሉትን ምዕራፎች እና የትምህርት ማጠቃለያዎች ማንበብ ይችላሉ። የልምምድ መድረኮችን እና ፈተናዎችን ለመክፈት ወደ ፕላስ ያሳድጉ።',
      unlockWithPlus: 'በፕላስ ይክፈቱ',
      unlockLevelWithPlus: 'ደረጃውን በፕላስ ይክፈቱ',
      startFirstLesson: 'የመጀመሪያውን ትምህርት ጀምር',
      resumeLevel: 'ደረጃውን ቀጥል',
      curriculumChapters: 'የስርዓተ-ትምህርት ምዕራፎች',
      completedOf: 'ተጠናቋል',
      levelQuizPassed: 'የደረጃ ፈተና ታልፏል',
      graduationChallengeSuffix: 'የመመረቂያ ፈተና',
      quizPassedDesc: 'የመመረቂያ ፈተናውን አልፈዋል! ለልምምድ እንደገና መውሰድ ይችላሉ።',
      quizReadyDesc: 'ቢያንስ 70% በማምጣት ፈተናውን ያልፉ እና +100 ተጨማሪ XP ያግኙ።',
      plusRequired: 'ፕላስ ያስፈልጋል',
      retakeQuiz: 'ፈተናውን እንደገና ውሰድ',
      takeQuiz: 'ፈተና ውሰድ',
      unlock: 'ክፈት',
      review: 'ክለሳ',
      start: 'ጀምር',
      min: 'ደቂቃ',
    },
    lesson: {
      levelOverview: 'የደረጃ ማጠቃለያ',
      levelProgress: 'የደረጃ ሂደት:',
      lessonsButton: 'ትምህርቶች',
      lessonsCompletedSuffix: 'ትምህርቶች ተጠናቀዋል',
      minRead: 'ደቂቃ ንባብ',
      completed: 'ተጠናቋል',
      theHook: 'መግቢያ (Hook)',
      codeInAction: 'ኮድ በተግባር',
      tryItYourself: 'ራስዎ ይሞክሩት',
      hintLabel: 'ፍንጭ:',
      prevPrefix: 'ቀዳሚ:',
      nextPrefix: 'ቀጣይ:',
      completedContinue: 'ተጠናቋል! ቀጥል',
      markAsComplete: 'እንደተጠናቀቀ ምልክት አድርግ',
      takeLevelQuiz: 'የደረጃ ፈተና ውሰድ',
      onThisPage: 'በዚህ ገጽ ላይ',
      tocHook: '1. መግቢያ',
      tocConcept: '2. ዋና ጽንሰ-ሀሳብ',
      tocExample: '3. ኮድ በተግባር',
      tocTryIt: '4. ራስዎ ይሞክሩት',
      tocActivity: '5. ተግባራዊ ቅደም-ተከተል',
      tocTakeaways: '6. ቁልፍ ነጥቦች',
      tocQuiz: '7. የጽንሰ-ሀሳብ ፈተና',
      needHelp: 'እርዳታ ይፈልጋሉ?',
      needHelpBody: 'አንድ ሀሳብ ላይ ከተቸገሩ የማህበረሰብ ክፍሉን ይመልከቱ።',
    },
    activities: {
      lessonBadge: 'ተግባራዊ ልምምድ',
      lessonTitle: 'የቅደም-ተከተል ልምምድ',
      lessonPrompt: 'እነዚህን ቁልፍ ነጥቦች በትክክለኛ የስራ ቅደም ተከተል ያስቀምጡ።',
      moveUp: 'ወደ ላይ ውሰድ',
      moveDown: 'ወደ ታች ውሰድ',
      checkOrder: 'ቅደም ተከተል አረጋግጥ',
      resetOrder: 'እንደገና ጀምር',
      solvedMessage: 'ትክክል ነው! ቅደም ተከተሉ በሚገባ ተስተካክሏል።',
      tryAgainMessage: 'ገና ትክክለኛ ቅደም ተከተል አይደለም — ነጥቦቹን አስተካክለው ይሞክሩ።',
      levelHeading: 'የልምምድ ካርዶች',
      masteredLabel: 'ተችለዋል',
      showAnswer: 'መልስ አሳይ',
      hideAnswer: 'መልስ ደብቅ',
      markMastered: 'ገብቶኛል',
      masteredChip: 'ተችሏል',
      prevCard: 'ቀዳሚ',
      nextCard: 'ቀጣይ',
      cardCounterOf: 'ከ',
      openDeck: 'ካርዶችን ክፈት',
      closeDeck: 'ካርዶችን ደብቅ',
      plusPreviewNote: 'በዚህ ደረጃ ያሉትን ሁሉንም ካርዶች ለመለማመድ ወደ ፕላስ ያሳድጉ።',
    },
    auth: {
      welcomeBack: 'ግባ',
      joinSchool: 'ተመዝገብ',
      signInSub: 'የትምህርት ሂደትዎን እና XPዎን ለማስቀመጥ ይግቡ።',
      signUpSub: 'ከጀማሪ እስከ ማስተር ክላስ የሚዘልቀውን የኮዲንግ ጉዞዎን ይጀምሩ።',
      signInTab: 'ግባ',
      createAccountTab: 'መለያ ፍጠር',
      googleButton: 'በGoogle ይቀጥሉ',
      emailPlaceholder: 'you@example.com',
      passwordPlaceholder: '••••••••',
      namePlaceholder: 'አበበ ቢቂላ',
      signInSubmit: 'ወደ ትምህርት ቤት ግባ',
      createAccountSubmit: 'ነጻ መለያ ፍጠር',
      orEmail: 'ወይም በኢሜል',
    },
    footer: {
      tagline: 'ተማር · ኮድ አድርግ · ፍጠር',
      curriculum: 'ስርዓተ-ትምህርት',
      pricing: 'ዋጋዎች',
      community: 'ማህበረሰብ',
      copyright: '© 2026 PupuPy የኮድ ትምህርት ቤት። መብቱ በህግ የተጠበቀ ነው።',
    },
    collapsible: {
      menuAndSettings: 'ምናሌ እና ቅንብሮች',
      navigationMenu: 'የአሰሳ ምናሌ',
      settings: 'ቅንብሮች',
      themeLabel: 'ገጽታ',
      lightMode: 'ብርሃን',
      darkMode: 'ጨለማ',
      currencyLabel: 'የመገበያያ ገንዘብ',
      accountSection: 'መለያ',
      switchTrack: 'መስመር ቀይር',
      tracksCountSuffix: 'መስመሮች',
      labTools: 'የልምምድ መሣሪያዎች',
    },
  },

  ar: {
    nav: {
      tracks: 'المسارات',
      school: 'مدرسة بوبو',
      pricing: 'اشتراك بلس',
      community: 'المجتمع',
      login: 'تسجيل الدخول',
      startLearningFree: 'ابدأ التعلم مجاناً',
      startShort: 'ابدأ',
      freeTier: 'المستوى المجاني',
      myLearningPath: 'مساري التعليمي',
      plusSubscription: 'اشتراك بوبو باي بلس',
      upgrade: 'ترقية',
      signOut: 'تسجيل الخروج',
      pupuPyPlus: 'بوبو باي بلس',
      admin: 'مدير',
      learner: 'متعلم',
      languageLabel: 'اللغة',
    },
    hero: {
      schoolName: 'مدرسة بوبو',
      progressiveCurriculum: 'منهج تدريجي متكامل',
      levelsRangePrefix: 'المستويات 1 إلى',
      title: 'مدرسة بوبو',
      subtitle:
        'دروس مركّزة من 5 إلى 10 دقائق مصممة وفق نظام تعليمي متدرج. تقدّم من أساسيات المبتدئين إلى مشاريع الماستر كلاس مع محرر كود تفاعلي ومختبرات نمو عملية.',
      freeTierLabel: 'الباقة المجانية:',
      freeTierValue: 'جميع مستويات المبتدئين',
      unlocked: 'مفتوحة',
      plusLabel: 'بوبو باي بلس:',
      plusValuePrefix: 'جميع',
      certificates: 'المستويات والشهادات',
      interactiveEngine: 'محرر CodeMirror و Pyodide التفاعلي',
    },
    tracksSection: {
      heading: 'المسارات',
      trackCounterPrefix: 'المسار',
      trackBadgePrefix: 'المسار 0',
      beginnerFreeBadge: 'المبتدئ مجاناً',
      levelsSuffix: 'المستويات',
      clickHint: 'اضغط على أي بطاقة مستوى لاستعراض الفصول والدروس والمختبرات التفاعلية.',
      freeTierBadge: 'باقة مجانية',
      plusUnlockedBadge: 'مفتوح ببلس',
      plusPassBadge: 'عضوية بلس',
      levelLabel: 'المستوى',
      progressLabel: 'التقدم',
      chaptersWord: 'فصول',
      lessonsWord: 'دروس',
      viewSyllabus: 'عرض المنهج',
      preview: 'معاينة',
      resumeBannerTitle: 'تابع من حيث توقفت',
      resumeButton: 'استئناف الدرس',
    },
    promo: {
      badge: 'عضوية بوبو باي بلس',
      headingPrefix: 'بوبو باي',
      headingSuffix: 'بلس',
      description:
        'احصل على وصول غير محدود لمسارات HTML وCSS3 وJavaScript وPython والتسويق الرقمي، مع محرر Pyodide وشهادات PDF قابلة للتحميل ومراجعات المجتمع.',
      ctaPrefix: 'استعرض باقات بلس ابتداءً من 499',
      ctaSuffix: 'ETB',
      footnote: 'باقات محددة المدة بتجديد يدوي · بدون رسوم مفاجئة',
    },
    tracksTab: {
      title: 'المسارات',
      subtitle:
        'يتقدم كل متعلم في بوبو باي عبر تسلسل مدروس من تخصصات البرمجة والنمو الرقمي لبناء مواقع وتطبيقات وحملات تسويقية حقيقية.',
      trackPrefix: 'المسار',
      levelsLabel: 'المستويات:',
      step4CapstoneSuffix: 'والمشروع النهائي',
      explorePrefix: 'استكشف',
    },
    pricingTab: {
      title: 'بوبو باي بلس',
      subtitle:
        'ابدأ التعلم مجاناً في كل مستوى مبتدئ. قم بالترقية عبر تيليبير (Telebirr) عندما تكون مستعداً لمستويات المتوسط والمتقدم والماستر كلاس.',
      etbLabel: 'البر الإثيوبي (ETB)',
      usdLabel: 'الدولار الأمريكي (USD) · مرجعي فقط',
      popularBadge: 'الأكثر شيوعاً · وفّر 58%',
      monthTitle: 'اشتراك شهر واحد',
      monthDesc: 'مثالي للتعلم السريع والتحضير للاختبارات.',
      per30Days: '/ 30 يوماً',
      yearTitle: 'اشتراك سنة كاملة',
      yearDesc: 'عام كامل من التعلم غير المحدود عبر جميع المسارات.',
      per365Days: '/ 365 يوماً',
      lifetimeTitle: 'العضوية الدائمة',
      lifetimeDesc: 'ادفع مرة واحدة وتعلّم للأبد بدون تجديد.',
      oneTime: '/ دفعة واحدة',
      payTelebirr: 'ادفع',
      unlockPlusTelebirr: 'ترقية',
      getLifetimeTelebirr: 'ادفع',
      footerNote:
        'نقبل إيصالات التحويل الصالحة من البنك التجاري الإثيوبي (CBE) وتيليبير مع الاسم الكامل ورقم الهاتف والبريد الإلكتروني للدافع. يتم فحص الإيصالات تلقائياً بنظام الذكاء الاصطناعي لكشف التزوير.',
      featureAllUnlockedPrefix: 'جميع',
      featureInBrowserPyodide: 'بيئة بايثون Pyodide داخل المتصفح',
      featureExercisesHints: 'تمارين برمجية وتلميحات ذكية',
      featureLevelQuizzes: 'جميع اختبارات التخرج للمستويات',
      featureCertificates: 'شهادات مسار PDF قابلة للتحميل',
      featureFutureUpdates: 'جميع المسارات المستقبلية وتحديثات المختبرات',
      featureDirectSupport: 'دعم مباشر من مرشدي المجتمع',
      featureEarlyAccess: 'وصول مبكر لمختبرات المناهج الجديدة',
    },
    communityTab: {
      title: 'المجتمع',
      subtitle: 'اطرح الأسئلة، شارك الأكواد، وساعد المتعلمين الآخرين على النجاح.',
      replies: 'ردود',
    },
    paywall: {
      title: 'بوبو باي بلس',
      targetPrefix: '',
      targetBody:
        'هو مستوى مدفوع في بلس. تشمل الباقة المجانية مستوى المبتدئ في كل مسار. قم بالترقية إلى بوبو باي بلس لفتح مستويات المتوسط والمتقدم والماستر كلاس.',
      fallbackBody:
        'قم بالترقية إلى بوبو باي بلس لفتح جميع المستويات الـ 20 في HTML وCSS3 وJavaScript وPython والتسويق الرقمي.',
      bulletTracks: 'وصول غير محدود لجميع المسارات الـ 5',
      bulletCertificates: 'شهادات رسمية بصيغة PDF لكل مستوى ومسار',
      bulletServer: 'وصول موثق عبر الخادم وتجربة بدون إعلانات',
      continuePreviewing: 'متابعة المعاينة',
      continueFreeTier: 'الاستمرار بالباقة المجانية',
      viewPlans: 'عرض الباقات (ابتداءً من 499 ETB)',
    },
    levelDetail: {
      backToAllLevels: 'العودة إلى جميع المستويات',
      lockedBannerTitle: 'معاينة منهج بوبو باي بلس',
      lockedBannerBody:
        'يمكنك تصفح جميع الفصول وعناوين الدروس وملخصات التعلم أدناه. قم بالترقية إلى بلس لفتح الدروس التفاعلية والمختبرات واختبارات التخرج.',
      unlockWithPlus: 'افتح عبر بلس',
      unlockLevelWithPlus: 'افتح المستوى عبر بلس',
      startFirstLesson: 'ابدأ الدرس الأول',
      resumeLevel: 'استكمل المستوى',
      curriculumChapters: 'فصول المنهج',
      completedOf: 'مكتمل',
      levelQuizPassed: 'تم اجتياز اختبار المستوى',
      graduationChallengeSuffix: 'تحدي التخرج',
      quizPassedDesc: 'تم اجتياز اختبار التخرج! يمكنك إعادته للمراجعة في أي وقت.',
      quizReadyDesc: 'احصل على 70% على الأقل لاجتياز اختبار المستوى وكسب +100 نقطة خبرة.',
      plusRequired: 'يتطلب بلس',
      retakeQuiz: 'إعادة الاختبار',
      takeQuiz: 'ابدأ الاختبار',
      unlock: 'فتح',
      review: 'مراجعة',
      start: 'ابدأ',
      min: 'دقيقة',
    },
    lesson: {
      levelOverview: 'نظرة عامة على المستوى',
      levelProgress: 'تقدم المستوى:',
      lessonsButton: 'الدروس',
      lessonsCompletedSuffix: 'دروس مكتملة',
      minRead: 'دقائق قراءة',
      completed: 'مكتمل',
      theHook: 'التمهيد',
      codeInAction: 'التطبيق العملي',
      tryItYourself: 'جرّب بنفسك',
      hintLabel: 'تلميح:',
      prevPrefix: 'السابق:',
      nextPrefix: 'التالي:',
      completedContinue: 'مكتمل! متابعة',
      markAsComplete: 'تحديد كمكتمل',
      takeLevelQuiz: 'ابدأ اختبار المستوى',
      onThisPage: 'في هذه الصفحة',
      tocHook: '1. التمهيد',
      tocConcept: '2. المفهوم الأساسي',
      tocExample: '3. التطبيق العملي',
      tocTryIt: '4. جرّب بنفسك',
      tocActivity: '5. نشاط الترتيب',
      tocTakeaways: '6. أبرز الخلاصات',
      tocQuiz: '7. اختبار الفهم',
      needHelp: 'تحتاج مساعدة؟',
      needHelpBody: 'هل واجهت صعوبة في مفهوم ما؟ تصفح قسم المجتمع للنقاشات.',
    },
    activities: {
      lessonBadge: 'نشاط تفاعلي',
      lessonTitle: 'رتّب الخطوات',
      lessonPrompt: 'رتّب خطوات التنفيذ التالية بالترتيب المنطقي الصحيح.',
      moveUp: 'نقل للأعلى',
      moveDown: 'نقل للأسفل',
      checkOrder: 'تحقق من الترتيب',
      resetOrder: 'إعادة تعيين',
      solvedMessage: 'عمل رائع! الترتيب الهندسي صحيح تماماً.',
      tryAgainMessage: 'الترتيب غير مكتمل بعد — عدّل الخطوات وحاول مجدداً.',
      levelHeading: 'بطاقات التدريب',
      masteredLabel: 'متقنة',
      showAnswer: 'إظهار الإجابة',
      hideAnswer: 'إخفاء الإجابة',
      markMastered: 'تم الفهم',
      masteredChip: 'متقن',
      prevCard: 'السابق',
      nextCard: 'التالي',
      cardCounterOf: 'من',
      openDeck: 'فتح البطاقات',
      closeDeck: 'إخفاء البطاقات',
      plusPreviewNote: 'قم بالترقية إلى بلس للتدرب على جميع بطاقات هذا المستوى.',
    },
    auth: {
      welcomeBack: 'تسجيل الدخول',
      joinSchool: 'إنشاء حساب',
      signInSub: 'سجّل الدخول لمزامنة سلسلة أيامك ونقاط الخبرة وتقدم الدروس.',
      signUpSub: 'ابدأ مسارك البرمجي التدريجي من المبتدئ حتى الماستر كلاس.',
      signInTab: 'تسجيل الدخول',
      createAccountTab: 'إنشاء حساب',
      googleButton: 'المتابعة باستخدام Google',
      emailPlaceholder: 'you@example.com',
      passwordPlaceholder: '••••••••',
      namePlaceholder: 'عبد العزيز أليمو',
      signInSubmit: 'تسجيل الدخول للمدرسة',
      createAccountSubmit: 'إنشاء حساب مجاني',
      orEmail: 'أو عبر البريد الإلكتروني',
    },
    footer: {
      tagline: 'تعلّم · برمج · ابتكر',
      curriculum: 'المناهج',
      pricing: 'الباقات',
      community: 'المجتمع',
      copyright: '© 2026 مدرسة بوبو باي للبرمجة. جميع الحقوق محفوظة.',
    },
    collapsible: {
      menuAndSettings: 'القائمة والإعدادات',
      navigationMenu: 'قائمة التنقل',
      settings: 'الإعدادات',
      themeLabel: 'المظهر',
      lightMode: 'فاتح',
      darkMode: 'داكن',
      currencyLabel: 'عملة العرض',
      accountSection: 'الحساب',
      switchTrack: 'تبديل المسار',
      tracksCountSuffix: 'مسارات',
      labTools: 'أدوات المختبر',
    },
  },
};

export const TRACK_COPY: Record<
  string,
  Record<Locale, { title: string; description: string }>
> = {
  track_html: {
    en: {
      title: 'HTML Foundations',
      description:
        'Learn the architectural skeleton of the web: semantic structure, accessible forms, audio/video media, and WCAG AA accessibility standards.',
    },
    am: {
      title: 'የኤችቲኤምኤል መሰረቶች',
      description:
        'የድረገፅ መዋቅራዊ አጽም ይማሩ፡ ትርጉም ያለው HTML፣ ተደራሽ ቅጾች፣ ድምጽ/ቪዲዮ እና የWCAG AA ተደራሽነት መስፈርቶች።',
    },
    ar: {
      title: 'أساسيات HTML',
      description:
        'تعلّم الهيكل المعماري للويب: البنية الدلالية، النماذج الميسّرة، وسائط الصوت والفيديو، ومعايير إتاحة الوصول WCAG AA.',
    },
  },
  track_css3: {
    en: {
      title: 'CSS3 & Modern Layouts',
      description:
        'Master visual styling, the box model, Flexbox, CSS Grid, custom properties, responsive breakpoints, and fluid animations.',
    },
    am: {
      title: 'ሲኤስኤስ 3 እና ዘመናዊ ዲዛይን',
      description:
        'የውበት ቅንብርን፣ Box Model፣ Flexbox፣ CSS Grid፣ ተለዋዋጭ ቀለሞችን፣ ምላሽ ሰጪ ዲዛይን እና ለስላሳ አኒሜሽኖችን ይማሩ።',
    },
    ar: {
      title: 'CSS3 والتخطيطات الحديثة',
      description:
        'أتقن التنسيق البصري ونموذج الصندوق وFlexbox وCSS Grid والمتغيرات المخصصة والتصميم المتجاوب والرسوم المتحركة السلسة.',
    },
  },
  track_javascript: {
    en: {
      title: 'JavaScript & Web Interactivity',
      description:
        'Bring pages to life with modern ES6+, DOM manipulation, event loops, async/fetch API calls, client-side state, and mini applications.',
    },
    am: {
      title: 'ጃቫስክሪፕት እና የድረገፅ እንቅስቃሴ',
      description:
        'ድረገጾችን በዘመናዊ ES6+፣ DOM መቆጣጠሪያ፣ ክስተቶች፣ async/fetch APIs እና አነስተኛ የድረገፅ መተግበሪያዎች ህይወት ይዝሩባቸው።',
    },
    ar: {
      title: 'جافاسكريبت وتفاعلية الويب',
      description:
        'امنح الصفحات حياة عبر ES6+ الحديثة، التلاعب بالـ DOM، معالجة الأحداث، استدعاءات Fetch غير المتزامنة، والتطبيقات المصغرة.',
    },
  },
  track_python: {
    en: {
      title: 'Python Core & Automation',
      description:
        'From syntax to data structures, functional paradigms, OOP, file handling, data analysis, and browser-sandboxed Pyodide execution.',
    },
    am: {
      title: 'ፓይተን ኮር እና አውቶሜሽን',
      description:
        'ከመሰረታዊ አጻጻፍ እስከ የመረጃ አወቃቀሮች፣ ተግባራዊ ፕሮግራሚንግ፣ OOP፣ የመረጃ ትንተና እና በብራውዘር ውስጥ በPyodide ማስኬድ።',
    },
    ar: {
      title: 'أساسيات بايثون والأتمتة',
      description:
        'من القواعد إلى هياكل البيانات، البرمجة الوظيفية والكائنية، معالجة الملفات، تحليل البيانات، والتشغيل الآمن عبر Pyodide.',
    },
  },
  track_digital_marketing: {
    en: {
      title: 'Digital Marketing & Growth',
      description:
        'Master buyer personas, conversion funnels, SEO, social & paid campaigns, UTM analytics, A/B experimentation, and ETB growth ROI modeling.',
    },
    am: {
      title: 'ዲጂታል ማርኬቲንግ እና ዕድገት',
      description:
        'የደንበኛ መገለጫዎችን፣ የሽያጭ ፈነሎችን፣ SEO፣ የማህበራዊ ሚዲያ እና የሚከፈልባቸው ማስታወቂያዎችን፣ UTM ትንተናን እና የብር ROI ስሌትን ይማሩ።',
    },
    ar: {
      title: 'التسويق الرقمي والنمو',
      description:
        'أتقن شخصيات العملاء، مسارات التحويل، SEO، الحملات المدفوعة والاجتماعية، تحليلات UTM، اختبارات A/B، ونمذجة عائد الاستثمار.',
    },
  },
};

export const LEVEL_TIER_COPY: Record<
  number,
  Record<Locale, { title: string; summary: string }>
> = {
  1: {
    en: {
      title: 'Beginner',
      summary: 'Core fundamentals, mental models, and guided first builds.',
    },
    am: {
      title: 'ጀማሪ',
      summary: 'መሰረታዊ ጽንሰ-ሀሳቦች፣ የአስተሳሰብ ሞዴሎች እና የመጀመሪያ ተግባራዊ ልምምዶች።',
    },
    ar: {
      title: 'مبتدئ',
      summary: 'الأساسيات الجوهرية والنماذج الذهنية وأول التطبيقات الموجهة.',
    },
  },
  2: {
    en: {
      title: 'Intermediate',
      summary: 'Structured architecture, reusable patterns, and workflow fluency.',
    },
    am: {
      title: 'መካከለኛ',
      summary: 'የተደራጀ አወቃቀር፣ እንደገና ጥቅም ላይ የሚውሉ ዘዴዎች እና የስራ ፍሰት ብቃት።',
    },
    ar: {
      title: 'متوسط',
      summary: 'بنية منظمة وأنماط قابلة لإعادة الاستخدام وسلاسة في التنفيذ.',
    },
  },
  3: {
    en: {
      title: 'Advanced',
      summary: 'Interactive systems, optimization, and real-world edge cases.',
    },
    am: {
      title: 'ከፍተኛ',
      summary: 'ተግባቢ ሲስተሞች፣ አፈጻጸም ማሻሻል እና እውነተኛ የልምምድ ፈተናዎች።',
    },
    ar: {
      title: 'متقدم',
      summary: 'أنظمة تفاعلية وتحسين الأداء ومعالجة الحالات العملية المعقدة.',
    },
  },
  4: {
    en: {
      title: 'Master Class',
      summary: 'Production architecture, analytics, and your graduation capstone.',
    },
    am: {
      title: 'ማስተር ክላስ',
      summary: 'ሙያዊ ደረጃ አወቃቀር፣ ትንተና እና የመመረቂያ ካፕስቶን ፕሮጀክት።',
    },
    ar: {
      title: 'الماستر كلاس',
      summary: 'معمارية احترافية، تحليلات متقدمة، ومشروع التخرج النهائي.',
    },
  },
};

export function getLocalizedTrack(
  track: Track,
  locale: Locale
): { title: string; description: string } {
  const custom = TRACK_COPY[track.id]?.[locale];
  if (custom) return custom;
  if (locale === 'am' && track.titleAm) {
    return { title: track.titleAm, description: track.description };
  }
  if (locale === 'ar' && track.titleAr) {
    return { title: track.titleAr, description: track.description };
  }
  return { title: track.title, description: track.description };
}

export function getLocalizedLevel(
  level: Level,
  locale: Locale
): { title: string; description: string } {
  const tier = LEVEL_TIER_COPY[level.orderInTrack]?.[locale];
  if (locale === 'en') {
    return { title: level.title, description: level.description };
  }
  if (locale === 'am') {
    return {
      title: level.titleAm || tier?.title || level.title,
      description: tier?.summary || level.description,
    };
  }
  return {
    title: level.titleAr || tier?.title || level.title,
    description: tier?.summary || level.description,
  };
}
