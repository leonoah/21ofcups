export type World = "body" | "mind" | "soul" | "community";

export type Practice = {
  id: string;
  title: string;
  kind: "yoga" | "breath" | "meditation" | "sound";
  minutes: number;
  level: "מתחילות" | "כל הרמות" | "מתקדמות";
  time: "בוקר" | "ערב" | "בכל שעה";
  image: string;
  description: string;
  steps: string[];
};

export const KIND_LABEL: Record<Practice["kind"], string> = {
  yoga: "יוגה",
  breath: "נשימה",
  meditation: "מדיטציה",
  sound: "Sound Healing",
};

export const PRACTICES: Practice[] = [
  { id: "bowls-evening", title: "קערות טיבטיות לסוף היום", kind: "sound", minutes: 20, level: "כל הרמות", time: "ערב", image: "bowl", description: "שכיבה, שמיכה ורצף של קערות טיבטיות. הצליל עושה את העבודה, ואת רק נשארת.", steps: ["התמקמות ושחרור משקל", "קערה ראשונה: אגן ובטן", "קערה שנייה: לב", "שקט וחזרה איטית"] },
  { id: "morning-flow", title: "Vinyasa רך לבוקר", kind: "yoga", minutes: 15, level: "כל הרמות", time: "בוקר", image: "grass", description: "רצף קצר שמעיר את עמוד השדרה ופותח את הכתפיים, לפני הקפה.", steps: ["חתול־פרה", "ברכות שמש איטיות", "לוחמת שנייה", "כיפוף לפנים ונשימה"] },
  { id: "first-steps", title: "יוגה מהתחלה: הבסיס", kind: "yoga", minutes: 25, level: "מתחילות", time: "בכל שעה", image: "flower", description: "שש תנוחות יסוד, לאט ובהסבר מלא. מתאים גם למי שלא עלתה על מזרן אף פעם.", steps: ["עמידת הר", "כלב מביט מטה", "לוחמת ראשונה", "תנוחת הילד", "סוואסנה"] },
  { id: "breath-four", title: "נשימת ארבע", kind: "breath", minutes: 5, level: "מתחילות", time: "בכל שעה", image: "ripples", description: "שאיפה, החזקה, נשיפה, החזקה. ארבע ספירות לכל שלב, חמש דקות, בכל מקום.", steps: ["התיישבות", "קצב של ארבע", "נשימה חופשית"] },
  { id: "moon-meditation", title: "מדיטציית ירח", kind: "meditation", minutes: 12, level: "כל הרמות", time: "ערב", image: "moon", description: "דמיון מודרך קצר לשחרור היום שהיה ולכוונה אחת ללילה.", steps: ["סריקת גוף", "אור הירח", "כוונה ללילה"] },
  { id: "evening-stretch", title: "מתיחות ערב לגב תחתון", kind: "yoga", minutes: 10, level: "מתחילות", time: "ערב", image: "lantern", description: "ארבע מתיחות על הרצפה, בלי מאמץ, למי שישבה כל היום.", steps: ["ברכיים לחזה", "פיתול בשכיבה", "פרפר", "רגליים על הקיר"] },
  { id: "strong-flow", title: "Vinyasa Flow: כוח ואיזון", kind: "yoga", minutes: 40, level: "מתקדמות", time: "בוקר", image: "plum", description: "שיעור מלא עם תנוחות איזון, בטן עמוקה ומעברים רציפים.", steps: ["חימום", "רצף עמידה", "איזונים", "גשר וגלגל", "סוואסנה"] },
  { id: "bowl-reset", title: "קערה אחת, שלוש דקות", kind: "sound", minutes: 3, level: "כל הרמות", time: "בכל שעה", image: "bowl", description: "הפסקה קצרה באמצע היום. שלוש הקשות, ולהקשיב עד שהצליל נעלם.", steps: ["הקשה ראשונה", "הקשה שנייה", "הקשה שלישית"] },
];

export type Article = { slug: string; title: string; category: string; minutes: number; image: string; lead: string; body: string[]; exercise?: string[]; custom?: boolean };

export const CATEGORIES = ["טארוט", "ירח ומחזוריות", "נומרולוגיה", "צ'אקרות ואנרגיה", "כתיבה אינטואיטיבית", "Manifestation"];

export const ARTICLES: Article[] = [
  { slug: "first-reading", title: "איך לשאול את הקלפים שאלה טובה", category: "טארוט", minutes: 4, image: "lantern", lead: "הקלפים עונים בנדיבות על שאלות פתוחות, ומשתתקים מול שאלות של כן או לא.", body: ["״האם הוא יחזור?״ היא שאלה שמשאירה אותך לחכות. ״מה אני צריכה לראות בקשר הזה?״ היא שאלה שאפשר לעשות איתה משהו. ההבדל הוא מי מחזיקה את ההגה.", "לפני שפותחים קלף, כדאי לכתוב את השאלה. הכתיבה מאטה, ולפעמים השאלה האמיתית מתגלה רק בשורה השלישית.", "אחרי שהקלף נפתח, תארי קודם את מה שאת רואה: צבע, תנועה, מבט. רק אחר כך פני לפירוש. מה שתפס לך את העין הוא חלק מהתשובה."], exercise: ["כתבי שאלה שמעסיקה אותך עכשיו.", "נסחי אותה מחדש כך שתתחיל במילה ״מה״ או ״איך״.", "שלפי קלף וכתבי שלוש שורות בלי לעצור."] },
  { slug: "moon-cycle", title: "ארבע תחנות בחודש: לחיות עם הירח", category: "ירח ומחזוריות", minutes: 5, image: "moon", lead: "מולד, מילוי, מלא, התמעטות. לוח שנה עדין שלא דורש אפליקציה.", body: ["במולד הירח השמיים חשוכים, וזה זמן טוב לכוונה אחת. לא רשימה. משפט.", "כשהירח מתמלא, פועלים. צעדים קטנים, שיחות, ניסיונות. בירח מלא עוצרים להסתכל: מה גדל, ומה מואר עכשיו שלא ראית קודם?", "בהתמעטות משחררים. מנקים מגירה, מבטלים התחייבות, ישנים יותר. אחרי חודשיים או שלושה מתחילים להרגיש את הקצב גם בלי להסתכל למעלה."], exercise: ["כוונה אחת למולד הקרוב:", "צעד אחד שאעשה כשהירח מתמלא:", "דבר אחד שאשחרר כשהוא מתמעט:"] },
  { slug: "birth-number", title: "מספר הגורל שלך, ומה עושים איתו", category: "נומרולוגיה", minutes: 3, image: "flower", lead: "חיבור פשוט של תאריך הלידה, ונקודת מבט חדשה על דפוסים מוכרים.", body: ["מחברים את כל ספרות תאריך הלידה עד שנשארת ספרה אחת. למשל, 14.6.1995 הוא 1+4+6+1+9+9+5, כלומר 35, ואז 3+5, כלומר 8.", "כל מספר מתאר נטייה: אחת יוזמת, שתיים מקשיבה, שלוש יוצרת, ארבע בונה, חמש חוקרת, שש מטפלת, שבע מעמיקה, שמונה מובילה, תשע נותנת.", "המספר הוא לא גזר דין. הוא הזמנה לשאול איפה הנטייה הזאת משרתת אותך, ואיפה היא מנהלת אותך."] },
  { slug: "chakra-map", title: "מפת הצ'אקרות למתחילות", category: "צ'אקרות ואנרגיה", minutes: 6, image: "ripples", lead: "שבע תחנות לאורך הגוף, ושאלה אחת לכל תחנה.", body: ["צ'אקרת הבסיס שואלת: האם אני בטוחה? צ'אקרת המין: מה אני מרגישה? מקלעת השמש: מה אני רוצה? הלב: למה אני פתוחה?", "הגרון שואל: מה אני אומרת בקול? העין השלישית: מה אני רואה? והכתר: למה אני מחוברת?", "אפשר לעבור על השאלות בשכיבה, יד על כל אזור, נשימה אחת לכל שאלה. אם אחת מהן מעוררת אי נוחות, שם כדאי להישאר עוד רגע."] },
  { slug: "morning-pages", title: "שלושה עמודים לפני שהיום מתחיל", category: "כתיבה אינטואיטיבית", minutes: 3, image: "grass", lead: "כתיבה בלי מחיקות, בלי קוראת ובלי מטרה.", body: ["כתיבה אינטואיטיבית מתחילה כשמפסיקים לנסח. היד זזה, והמחשבה רצה אחריה. אם אין מה לכתוב, כותבות ״אין לי מה לכתוב״ עד שיש.", "אל תקראי את זה באותו יום. חכי שבוע. ממרחק קל יותר לראות מה חוזר.", "הקלף היומי הוא פתיח נוח: העתיקי את שאלת ההתבוננות לראש הדף, והתחילי משם."], exercise: ["הדבר הראשון שעולה בי עכשיו:", "מה שלא אמרתי אתמול:", "אם הגוף שלי היה כותב, הוא היה כותב:"] },
  { slug: "manifest-honestly", title: "Manifestation בלי קסמים", category: "Manifestation", minutes: 4, image: "plum", lead: "לדמיין זה חצי. החצי השני הוא לפנות לזה מקום ביומן.", body: ["כוונה טובה היא מוחשית: איפה את, מי לידך, מה את עושה ביום שלישי בבוקר. ככל שהתמונה פשוטה יותר, כך קל יותר לזהות את הצעד הראשון אליה.", "אחרי שראית את התמונה, שאלי מה כבר קיים ממנה. כמעט תמיד יש משהו, וכדאי להתחיל לחזק דווקא אותו.", "ואז קבעי ביומן פעולה אחת של עשרים דקות. הכוונה נשארת חיה כשיש לה שעה."], exercise: ["יום רגיל בחיים שאני רוצה נראה כך:", "מה מתוך זה כבר קיים:", "הפעולה הראשונה, והשעה שלה:"] },
];

export const TOPICS = ["Tarot Talks", "Mind & Soul", "Yoga & Wellness", "Daily Reflections", "Ask the Community"] as const;

export type Reply = { author: string; text: string };
export type Post = { id: string; topic: string; author: string; when: string; title: string; text: string; likes: number; replies: Reply[]; mine?: boolean };

// Fictional members, for the demo only.
export const POSTS: Post[] = [
  { id: "p1", topic: "Daily Reflections", author: "תמר", when: "לפני שעתיים", title: "הקלף של היום תפס אותי באמצע פקק", text: "קראתי את השאלה ופשוט ישבתי איתה כל הדרך הביתה. מישהי עוד כתבה עליה היום? מסקרן אותי מה עלה לכן.", likes: 14, replies: [{ author: "יעל", text: "אני! כתבתי שני עמודים ורק בסוף הבנתי על מה." }, { author: "מיכל", text: "שומרת אותה לערב, עם תה." }] },
  { id: "p2", topic: "Tarot Talks", author: "שירה", when: "אתמול", title: "כשאותו קלף חוזר שוב ושוב", text: "המגדל יצא לי שלוש פעמים החודש. איך אתן מתייחסות לקלף שחוזר?", likes: 21, replies: [{ author: "דנה", text: "אני כותבת בכל פעם מה קרה באותו יום. אחרי שלוש פעמים רואים את החוט." }] },
  { id: "p3", topic: "Yoga & Wellness", author: "נועה", when: "אתמול", title: "מתרגלות בוקר, איך אתן מצליחות?", text: "ערב זורם לי, בבוקר אני לא קמה. מה עזר לכן להתחיל?", likes: 9, replies: [{ author: "רוני", text: "המזרן נשאר פתוח ליד המיטה. זהו, זה כל הסוד." }] },
  { id: "p4", topic: "Ask the Community", author: "ליאת", when: "לפני 3 ימים", title: "מחפשת מחברת טובה לכתיבה", text: "משהו שנפתח שטוח, בלי שורות. יש המלצות?", likes: 6, replies: [] },
  { id: "p5", topic: "Mind & Soul", author: "אביגיל", when: "לפני 4 ימים", title: "שבוע בלי טלפון בחדר השינה", text: "ניסיתי, וזה שינה לי את הערב. ממליצה להתחיל בלילה אחד.", likes: 32, replies: [{ author: "תמר", text: "מצטרפת מהיום." }] },
];

export type Session = { id: string; title: string; minutes: number; price: number; text: string };
export const SESSIONS: Session[] = [
  { id: "short", title: "שאלה אחת", minutes: 30, price: 180, text: "פתיחה ממוקדת סביב שאלה או החלטה אחת." },
  { id: "full", title: "קריאה מלאה", minutes: 60, price: 320, text: "מבט רחב על התקופה, עם כלים להמשך." },
  { id: "bowls", title: "קלפים וקערות", minutes: 75, price: 380, text: "קריאה, ואחריה הרפיה בצלילי קערות טיבטיות." },
];

export const PRICE = 89;
export const SLOTS = ["09:30", "11:00", "16:30", "18:00", "20:00"];

/** Floating contact button. Phone in international format, digits only. */
export const WHATSAPP = { phone: "972558829348", text: "היי נויה, הגעתי מהאתר של 21ofcups ואשמח לשמוע עוד" };
