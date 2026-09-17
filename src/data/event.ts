// Single source of truth for all event content.
// Edit values here — components read from this file, nothing is hardcoded in the UI.

export const site = {
  name: "Expert Summit 20·26",
  organizer: "Creative Expert",
  tagline: "לפעמים כל מה שצריך זה לעלות גבוה, לקבל פרספקטיבה אחרת ולהסתכל מלמעלה.",
};

export const whatsapp = {
  number: "972509973665",
  message: "היי! רוצה לבדוק מקום ל-Expert Summit 20·26.", // edit this line anytime to change the pre-filled message
  get link() {
    return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`;
  },
};

export const eventDate = {
  iso: "2026-09-22T09:30:00+03:00", // 22.09.2026, 09:30 Israel time
  displayShort: "22.09.2026",
  displayFull: "22.09.2026 · עזריאלי שרונה · תל אביב",
  rsvpDeadline: "15.09.2026",
};

export const restaurant = {
  name: "וויסקי בר",
  url: "https://www.whiskeybm.co.il/",
};

export const venue = {
  name: "עזריאלי שרונה",
  city: "תל אביב",
  floor: "61",
  floorLabel: "קומה 61",
  trainStation: "תחנת תל אביב השלום",
};

export const roomHighlight = {
  title: "BOARDROOM",
  subtitle: `${venue.name} · ${venue.city}`,
  text: "החדר שבו נעצור, נסתכל על השנה ונבנה את Q4.",
};

export const beforeYouArrive = {
  title: "כמה הוראות חשובות לפני שמגיעים",
  items: [
    "פתיחת דלתות ב־09:30",
    "מתחילים ב־10:30",
    "יש להגיע עם תעודה מזהה",
    "מומלץ להגיע ברכבת",
    venue.trainStation,
    "מומלץ להביא מחשב",
  ],
};

export const heroBadges = [
  { label: "עד 20 משתתפים" },
  { label: "יום אחד" },
  { label: "2 סדנאות" },
  { label: "קומה 61, תל אביב" },
];

export const seats = {
  total: 20,
  taken: 15,
  get remaining() {
    return this.total - this.taken;
  },
};

export const nave = {
  name: "נווה מרציאנו",
  quote: "לפעמים כל מה שצריך זה לעלות גבוה, לקבל פרספקטיבה אחרת ולהסתכל מלמעלה.",
  signatureText: "נווה",
  videoIntro: {
    title: "הודעה קצרה מנווה",
    subtitle: "22.09.2026 · פתיחת דלתות 09:30",
  },
};

export const guest = {
  label: "אורח מיוחד",
  name: "אביב סמדר",
  role: "בעל סטודיו Vizual למיתוג וקראייטיב ומרצה לשעבר בסטודיו 6B",
  talkTitle: "ממעצב שמבצע — למעצב שמוביל",
  workshopBlurb: [
    "הלקוחות שלכם לא מחפשים רק מישהו שיעשה עבודה טובה. הם מחפשים מישהו שיוכל להוביל אותם בביטחון.",
    "בהרצאה אביב יראה לכם איך לבנות אמון כבר מהשיחה הראשונה, לנהל את התקשורת מול הלקוח בלי לפחד או להתכווץ — וליצור קשרים שהופכים לפרויקטים ארוכים, טובים ורווחיים יותר.",
  ],
  closingLine:
    "כי כשאתם יודעים להוביל אנשים — הם סומכים עליכם, מקשיבים לכם ורוצים להמשיך לעבוד איתכם.",
};

export type ScheduleItem = {
  time: string;
  title: string;
};

export type ScheduleBlock = {
  id: "morning" | "afternoon" | "after";
  label: string;
  range: string;
  items: ScheduleItem[];
};

// Full-day schedule — kept complete and unabridged across three tabs.
export const schedule: ScheduleBlock[] = [
  {
    id: "morning",
    label: "בוקר",
    range: "09:30–13:00",
    items: [
      { time: "09:30–10:30", title: "התכנסות, פטפוטים, קפה ונשנושים" },
      { time: "10:30–11:15", title: "הניצחונות מהשנה, הענקת דרגות וחגיגה" },
      { time: "11:15–12:15", title: "הרצאת אורח" },
      {
        time: "12:15–13:00",
        title: "הסתכלות אחורה על הרבעון האחרון וזיהוי צוואר הבקבוק",
      },
    ],
  },
  {
    id: "afternoon",
    label: "צהריים",
    range: "13:00–16:30",
    items: [
      { time: "13:00–14:00", title: "ארוחת צהריים חלבית כשרה, קפה וחיבורים" },
      { time: "14:00–16:00", title: "תכנון פרקטי לרבעון האחרון של השנה — Q4" },
      { time: "16:00–16:30", title: "צילומים למשתתפים" },
    ],
  },
  {
    id: "after",
    label: "אחרי האירוע",
    range: "16:30–21:00",
    items: [
      { time: "16:30–17:30", title: "פעילות גיבוש בחוץ" },
      {
        time: "19:00–21:00",
        title:
          "מסעדת וויסקי בר, שרונה (כרגע השעה המתוכננת — אנחנו ממתינים לראות אם יתפנה מקום מוקדם יותר, ואם כן נקדים)",
      },
    ],
  },
];

export const scheduleMeta = {
  title: "היום, שלב אחר שלב",
  subtitle: "יום אחד · 09:30–19:30",
};

export type Workshop = {
  number: string;
  title: string;
  description: string;
};

export const workshops: Workshop[] = [
  {
    number: "01",
    title: "להסתכל אחורה כדי להתקדם",
    description:
      "ננתח את הרבעון האחרון, נבין מה באמת עבד ונחלץ את המסקנות שצריך לקחת קדימה.",
  },
  {
    number: "02",
    title: "לתכנן את Q4",
    description: "נבנה תוכנית ברורה ומעשית לרבעון האחרון של 2026.",
  },
];

export const workshopsMeta = {
  titleLines: ["שתי סדנאות.", "רבעון אחד לסיים חזק."],
};

export type PricingTier = {
  id: "active" | "alumni";
  label: string;
  price: string;
  note: string;
};

export const pricing: PricingTier[] = [
  {
    id: "active",
    label: "תלמידים פעילים",
    price: "₪0",
    note: "כלול כחלק מהתוכנית",
  },
  {
    id: "alumni",
    label: "תלמידי עבר",
    price: "₪300",
    note: "5 מקומות בלבד",
  },
];

export const pricingIncludes = [
  "כל התוכן והסדנאות",
  "קפה ושתייה",
  "אוכל חלבי כשר",
  "פעילות הגיבוש",
  "צילום לאורך היום",
];

export const pricingNote = "הארוחה במסעדה בתשלום עצמאי.";

export const whoFor = {
  fits: [
    "תלמידים פעילים ב־Creative Expert",
    "תלמידי עבר שרוצים להתחבר מחדש",
    "מי שרוצה לסכם את הרבעון ולהפיק ממנו מסקנות",
    "מי שרוצה לצאת עם תוכנית ברורה ל־Q4",
    "מי שמבין שהאנשים בחדר חשובים לא פחות מהתוכן",
  ],
  notFits: [
    "מי שלא היה תלמיד בתוכנית",
    "מי שמחפש רק לשבת ולהקשיב בלי ליישם",
    "מי שלא מעוניין לקחת חלק פעיל ביום",
    "מי שלא פנוי להישאר לפחות עד 16:30",
  ],
};

export const verticalAtmosphere = {
  titleLines: ["מעל תל אביב."],
  subtitle: `${venue.floorLabel} · ${eventDate.displayShort}`,
  caption: site.tagline,
};

export const wideExperience = {
  title: "יום אחד לעצור ולהסתכל אחרת.",
  description: "מסכמים את הדרך שעברנו ובונים כיוון ברור לרבעון האחרון של השנה.",
};

export type Experience = {
  number: string;
  title: string;
  description: string;
};

export const experiences: Experience[] = [
  { number: "01", title: "קפה וחיבורים", description: "מתחילים באנשים." },
  { number: "02", title: "סדנאות", description: "עוצרים, מנתחים ומתכננים." },
  { number: "03", title: "ארוחה", description: "אוכל חלבי כשר." },
  { number: "04", title: "הפתעה", description: "פעילות משותפת מחוץ לחדר." },
  { number: "05", title: "וויסקי בר", description: "מסיימים את היום יחד." },
];

export const experiencesMeta = {
  titleLines: ["יום אחד.", "חמש חוויות."],
};

export const soundCard = {
  title: "האווירה בקומה 61",
  description: "רוח שקטה מעל תל אביב",
};

export const venueCardSimple = {
  name: restaurant.name,
  title: "מסיימים את היום ביחד.",
  details: "מסעדת וויסקי בר, שרונה · המקום שבו סוגרים את הערב",
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "מתי מגיעים?",
    answer: "פתיחת הדלתות ב־09:30. התוכן מתחיל ב־10:30.",
  },
  {
    question: "איפה נפגשים?",
    answer: "עזריאלי שרונה, קומה 61, תל אביב.",
  },
  {
    question: "איך מומלץ להגיע?",
    answer: "מומלץ להגיע ברכבת ולרדת בתחנת תל אביב השלום.",
  },
  {
    question: "מה להביא?",
    answer: "יש להגיע עם תעודה מזהה. מומלץ להביא גם מחשב.",
  },
  {
    question: "מה אוכלים?",
    answer: "במהלך היום יוגש אוכל חלבי כשר, לצד קפה ושתייה.",
  },
  {
    question: "מה קורה אחרי 16:30?",
    answer: "יוצאים יחד לפעילות גיבוש בחוץ, ולאחר מכן ממשיכים למסעדת וויסקי בר בשרונה.",
  },
  {
    question: "הארוחה במסעדה כלולה?",
    answer: "לא. ההגעה משותפת, אבל התשלום במסעדה עצמאי.",
  },
  {
    question: "עד מתי אפשר להירשם?",
    answer: "אפשר לאשר השתתפות עד 15.09.2026 או עד שכל המקומות יתמלאו.",
  },
];

export const media = {
  images: {
    naveVideoPoster: "/images/nave/video-poster.jpg",
    soundAmbience: "/images/venue/ambience.jpg",
    atmosphere: "/images/venue/tel-aviv-above.jpg",
    teamActivity: "/images/activities/mystery.jpg",
    venueExterior: "/images/venue/azrieli-exterior.jpg",
    venueInterior: "/images/venue/floor-61-interior.jpg",
    guestPhoto: "/images/guest/aviv-smadar.jpg",
    navePhoto: "/images/nave/nave-portrait.jpg",
    brandLogo: "/images/brand/creative-expert-logo.png",
    logoIcon: "/images/brand/logo-icon.png",
    communityPhoto: "/images/community/students.jpg",
    experienceWide: "/images/venue/experience-wide.jpg",
    whiskeyBar: "/images/venue/whiskey-bar.jpg",
  },
  audio: {
    calmWind: "/audio/calm-wind.mp3",
  },
  videos: {
    naveIntro: "/videos/nave-intro.mp4",
  },
};

export const closing = {
  eyebrow: `הרשמה פתוחה · נותרו ${seats.remaining} מקומות`,
  titleLines: [
    "אתם לא צריכים עוד יום מול המחשב.",
    "אתם צריכים לעלות גבוה, לעצור ולראות את העסק אחרת.",
  ],
  rightLines: ["יום אחד.", "20 אנשים.", "תוכנית אחת ברורה ל־Q4."],
};

export const footer = {
  copyright: "© Creative Expert · Expert Summit 20·26",
  dateLine: "22.09.2026 · עזריאלי שרונה · קומה 61",
};
