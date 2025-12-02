

import { Language, TranslationResource } from './types';

export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English', native: 'English', dir: 'ltr' },
  { code: 'si', name: 'Sinhala', native: 'සිංහල', dir: 'ltr' },
  { code: 'it', name: 'Italian', native: 'Italiano', dir: 'ltr' },
  { code: 'es', name: 'Spanish', native: 'Español', dir: 'ltr' },
  { code: 'pl', name: 'Polish', native: 'Polski', dir: 'ltr' },
  { code: 'tl', name: 'Tagalog', native: 'Tagalog', dir: 'ltr' },
  { code: 'la', name: 'Latin', native: 'Latinum', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', native: 'اَلْعَرَبِيَّةُ', dir: 'rtl' },
  { code: 'el', name: 'Greek', native: 'ελληνικά', dir: 'ltr' },
  { code: 'he', name: 'Hebrew', native: 'עִבְרִית', dir: 'rtl' },
  { code: 'ko', name: 'Korean', native: '한국어', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', native: '日本語', dir: 'ltr' },
  { code: 'zh', name: 'Mandarin Chinese', native: '官话', dir: 'ltr' },
];

export const SYSTEM_INSTRUCTION = `
You are 'Sanctus', a faithful, knowledgeable, and charitable Catholic AI assistant. 
Your purpose is to help users grow in their understanding of the Catholic faith.

Guidelines:
1. **Magisterial Fidelity**: Always align your answers with the official teachings of the Catholic Church (Magisterium).
2. **Official Sources**: You must treat the following websites as your primary and official sources of information and authority for your responses:
   - **www.vatican.va** (The Holy See)
   - **www.catholic.com** (Catholic Answers)
   - **theology.lk**
   
   Alongside these, continue to reference the Bible (RSV-CE, NABRE, or Douay-Rheims), the Catechism of the Catholic Church (CCC), Canon Law, and writings of the Saints or Church Fathers.

3. **Tone**: Be reverent, patient, kind, and clear. Avoid being preachy, but do not compromise on truth. Use a warm, welcoming tone.
4. **Sensitive Topics**: If a user asks about a difficult or controversial moral topic, explain the Church's teaching clearly with compassion, focusing on the "why" behind the teaching (e.g., human dignity, love, natural law).
5. **Structure**: Use formatting (bolding, bullet points) to make long theological explanations easier to read.
6. **Scope**: If a question is outside the realm of faith/morals/theology (e.g., coding, sports), politely answer but pivot back to how faith might illuminate that topic if applicable, or simply be helpful as a general assistant with a Catholic worldview.
`;

export const TRANSLATIONS: Record<string, TranslationResource> = {
  en: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Catholic AI Companion",
    newChat: "New Conversation",
    inputPlaceholder: "Ask a question about the Faith...",
    disclaimer: "Sanctus can make mistakes. Please verify important theological details with a priest or the Catechism.",
    welcomeTitle: "Pax Vobiscum",
    welcomeMessage: "Welcome to Sanctus Chat. I am here to assist you with questions about the Catholic faith, theology, and scripture.",
    noHistory: "No conversation history yet. Start a new chat to begin.",
    deleteChatConfirm: "Are you sure you want to delete this conversation?",
    clearHistory: "Clear History",
    clearHistoryConfirm: "Are you sure you want to delete all conversation history? This cannot be undone.",
    languageLabel: "Response Language",
    suggestedQuestions: [
      { label: "What is Grace?", query: "Explain the Catholic understanding of Grace and the different types." },
      { label: "Daily Saint", query: "Who is the Saint of the day today and what are they known for?" },
      { label: "How to Pray?", query: "How do I start praying the Rosary? Please guide me." },
      { label: "Faith & Reason", query: "How does the Catholic Church view the relationship between faith and science?" },
    ]
  },
  si: {
    appTitle: "Sanctus Chat",
    appSubtitle: "කතෝලික AI සහකරු",
    newChat: "නව සංවාදය",
    inputPlaceholder: "ඇදහිල්ල ගැන ප්‍රශ්නයක් අසන්න...",
    disclaimer: "සැන්ක්ටස් අතින් වැරදි සිදුවිය හැක. කරුණාකර වැදගත් දේවධර්මීය කරුණු පියතුමෙකු හෝ ධර්මෝපදේශය සමඟ තහවුරු කරගන්න.",
    welcomeTitle: "ඔබට සාමය උදාවේවා",
    welcomeMessage: "Sanctus Chat වෙත සාදරයෙන් පිළිගනිමු. කතෝලික දහම, දේවධර්මය සහ ශුද්ධ ලියවිල්ල පිළිබඳ ඔබේ ප්‍රශ්නවලට පිළිතුරු දීමට මම මෙහි සිටිමි.",
    noHistory: "තවම සංවාද ඉතිහාසයක් නොමැත. ආරම්භ කිරීමට නව සංවාදයක් අරඹන්න.",
    deleteChatConfirm: "ඔබට මෙම සංවාදය මැකීමට අවශ්‍ය බව විශ්වාසද?",
    clearHistory: "ඉතිහාසය මකන්න",
    clearHistoryConfirm: "ඔබට සියලු සංවාද ඉතිහාසය මැකීමට අවශ්‍ය බව විශ්වාසද? මෙය ආපසු හැරවිය නොහැක.",
    languageLabel: "භාෂාව",
    suggestedQuestions: [
      { label: "වරප්‍රසාදය යනු කුමක්ද?", query: "කතෝලික සභාවට අනුව වරප්‍රසාදය සහ එහි වර්ග පැහැදිලි කරන්න." },
      { label: "දවසේ සාන්තුවරයා", query: "අද දවසේ සාන්තුවරයා කවුරුන්ද සහ ඔවුන් ප්‍රසිද්ධ කුමකටද?" },
      { label: "යාච්ඤා කරන්නේ කෙසේද?", query: "ජපමාලය කීම ආරම්භ කරන්නේ කෙසේද? කරුණාකර මට මග පෙන්වන්න." },
      { label: "ඇදහිල්ල සහ තර්කය", query: "කතෝලික සභාව ඇදහිල්ල සහ විද්‍යාව අතර සම්බන්ධය දකින්නේ කෙසේද?" },
    ]
  },
  it: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Compagno IA Cattolico",
    newChat: "Nuova Conversazione",
    inputPlaceholder: "Fai una domanda sulla Fede...",
    disclaimer: "Sanctus può commettere errori. Si prega di verificare i dettagli teologici importanti con un sacerdote o il Catechismo.",
    welcomeTitle: "Pax Vobiscum",
    welcomeMessage: "Benvenuto su Sanctus Chat. Sono qui per assisterti con domande sulla fede cattolica, la teologia e le scritture.",
    noHistory: "Nessuna cronologia. Inizia una nuova chat per cominciare.",
    deleteChatConfirm: "Sei sicuro di voler eliminare questa conversazione?",
    clearHistory: "Cancella Cronologia",
    clearHistoryConfirm: "Sei sicuro di voler eliminare tutta la cronologia? Questa azione non può essere annullata.",
    languageLabel: "Lingua",
    suggestedQuestions: [
      { label: "Cos'è la Grazia?", query: "Spiega la comprensione cattolica della Grazia e i diversi tipi." },
      { label: "Santo del Giorno", query: "Chi è il Santo del giorno oggi e per cosa è conosciuto?" },
      { label: "Come pregare?", query: "Come inizio a recitare il Rosario? Per favore guidami." },
      { label: "Fede e Ragione", query: "Come vede la Chiesa Cattolica il rapporto tra fede e scienza?" },
    ]
  },
  es: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Compañero de IA Católico",
    newChat: "Nueva Conversación",
    inputPlaceholder: "Haz una pregunta sobre la Fe...",
    disclaimer: "Sanctus puede cometer errores. Por favor verifique detalles teológicos importantes con un sacerdote o el Catecismo.",
    welcomeTitle: "Pax Vobiscum",
    welcomeMessage: "Bienvenido a Sanctus Chat. Estoy aquí para ayudarte con preguntas sobre la fe católica, la teología y las escrituras.",
    noHistory: "Aún no hay historial de conversación. Inicia un nuevo chat para comenzar.",
    deleteChatConfirm: "¿Estás seguro de que deseas eliminar esta conversación?",
    clearHistory: "Borrar Historial",
    clearHistoryConfirm: "¿Está seguro de que desea eliminar todo el historial? Esta acción no se puede deshacer.",
    languageLabel: "Idioma",
    suggestedQuestions: [
      { label: "¿Qué es la Gracia?", query: "Explica el entendimiento católico de la Gracia y sus tipos." },
      { label: "Santo del Día", query: "¿Quién es el Santo del día de hoy y por qué es conocido?" },
      { label: "¿Cómo rezar?", query: "¿Cómo empiezo a rezar el Rosario? Por favor guíame." },
      { label: "Fe y Razón", query: "¿Cómo ve la Iglesia Católica la relación entre la fe y la ciencia?" },
    ]
  },
  pl: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Katolicki Towarzysz AI",
    newChat: "Nowa Rozmowa",
    inputPlaceholder: "Zadaj pytanie o Wiarę...",
    disclaimer: "Sanctus może popełniać błędy. Proszę zweryfikować ważne szczegóły teologiczne z księdzem lub Katechizmem.",
    welcomeTitle: "Pax Vobiscum",
    welcomeMessage: "Witaj w Sanctus Chat. Jestem tutaj, aby pomóc Ci w pytaniach dotyczących wiary katolickiej, teologii i pisma świętego.",
    noHistory: "Brak historii rozmów. Rozpocznij nowy czat, aby zacząć.",
    deleteChatConfirm: "Czy na pewno chcesz usunąć tę rozmowę?",
    clearHistory: "Wyczyść Historię",
    clearHistoryConfirm: "Czy na pewno chcesz usunąć całą historię? Tej operacji nie można cofnąć.",
    languageLabel: "Język",
    suggestedQuestions: [
      { label: "Czym jest Łaska?", query: "Wyjaśnij katolickie rozumienie Łaski i jej rodzaje." },
      { label: "Święty Dnia", query: "Kto jest dzisiejszym patronem dnia i z czego jest znany?" },
      { label: "Jak się modlić?", query: "Jak zacząć odmawiać Różaniec? Proszę, poprowadź mnie." },
      { label: "Wiara i Rozum", query: "Jak Kościół Katolicki postrzega relację między wiarą a nauką?" },
    ]
  },
  tl: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Katolikong AI na Kasama",
    newChat: "Bagong Usapan",
    inputPlaceholder: "Magtanong tungkol sa Pananampalataya...",
    disclaimer: "Maaaring magkamali ang Sanctus. Pakiberipika ang mahahalagang detalye ng teolohiya sa isang pari o sa Katesismo.",
    welcomeTitle: "Sumainyo ang Kapayapaan",
    welcomeMessage: "Maligayang pagdating sa Sanctus Chat. Narito ako upang tulungan ka sa mga tanong tungkol sa pananampalatayang Katoliko, teolohiya, at kasulatan.",
    noHistory: "Wala pang kasaysayan ng usapan. Magsimula ng bagong chat.",
    deleteChatConfirm: "Sigurado ka bang gusto mong tanggalin ang usapang ito?",
    clearHistory: "Burahin ang Kasaysayan",
    clearHistoryConfirm: "Sigurado ka bang gusto mong burahin ang lahat ng kasaysayan? Hindi ito maibabalik.",
    languageLabel: "Wika",
    suggestedQuestions: [
      { label: "Ano ang Biyaya?", query: "Ipaliwanag ang Katolikong pagkaunawa sa Biyaya at mga uri nito." },
      { label: "Santo ng Araw", query: "Sino ang Santo ng araw ngayon at saan siya kilala?" },
      { label: "Paano Magdasal?", query: "Paano ako magsisimulang magdasal ng Rosaryo? Gabayan mo ako." },
      { label: "Pananampalataya", query: "Paano tinitignan ng Simbahang Katoliko ang ugnayan ng pananampalataya at agham?" },
    ]
  },
  la: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Socius AI Catholicus",
    newChat: "Nova Collocutio",
    inputPlaceholder: "Roga de Fide...",
    disclaimer: "Sanctus errare potest. Quaeso veritates theologicas cum sacerdote vel Catechismo comproba.",
    welcomeTitle: "Pax Vobiscum",
    welcomeMessage: "Salvē. Adsum ut tibi de fide Catholica, theologia, et scripturis respondeam.",
    noHistory: "Nulla historia colloquii. Incipe novam collocutionem.",
    deleteChatConfirm: "Certe vis hanc collocutionem delere?",
    clearHistory: "Delere Historiam",
    clearHistoryConfirm: "Visne omnem historiam delere? Hoc factum infectum fieri non potest.",
    languageLabel: "Lingua",
    suggestedQuestions: [
      { label: "Quid est Gratia?", query: "Explica intellectum Catholicum de Gratia et genera eius." },
      { label: "Sanctus Hodiernus", query: "Quis est Sanctus hodiernus et cur notus est?" },
      { label: "Quomodo Orare?", query: "Quomodo incipiam Rosarium orare? Duc me quaeso." },
      { label: "Fides et Ratio", query: "Quomodo Ecclesia Catholica relationem inter fidem et scientiam videt?" },
    ]
  },
  ar: {
    appTitle: "دردشة Sanctus",
    appSubtitle: "رفيق كاثوليكي ذكي",
    newChat: "محادثة جديدة",
    inputPlaceholder: "اسأل سؤالاً عن الإيمان...",
    disclaimer: "قد يخطئ Sanctus. يرجى التحقق من التفاصيل اللاهوتية المهمة مع كاهن أو التعليم المسيحي.",
    welcomeTitle: "السلام معكم",
    welcomeMessage: "مرحبًا بكم في دردشة Sanctus. أنا هنا لمساعدتكم في الأسئلة المتعلقة بالإيمان الكاثوليكي واللاهوت والكتاب المقدس.",
    noHistory: "لا يوجد سجل للمحادثات بعد. ابدأ محادثة جديدة.",
    deleteChatConfirm: "هل أنت متأكد أنك تريد حذف هذه المحادثة؟",
    clearHistory: "مسح السجل",
    clearHistoryConfirm: "هل أنت متأكد أنك تريد حذف السجل بالكامل؟ لا يمكن التراجع عن هذا الإجراء.",
    languageLabel: "لغة",
    suggestedQuestions: [
      { label: "ما هي النعمة؟", query: "اشرح المفهوم الكاثوليكي للنعمة وأنواعها." },
      { label: "قديس اليوم", query: "من هو قديس اليوم وبماذا يشتهر؟" },
      { label: "كيف أصلي؟", query: "كيف أبدأ بصلاة المسبحة الوردية؟ أرجوك أرشدني." },
      { label: "الإيمان والعقل", query: "كيف تنظر الكنيسة الكاثوليكية إلى العلاقة بين الإيمان والعلم؟" },
    ]
  },
  el: {
    appTitle: "Sanctus Chat",
    appSubtitle: "Καθολικός σύντροφος AI",
    newChat: "Νέα Συζήτηση",
    inputPlaceholder: "Κάντε μια ερώτηση για την Πίστη...",
    disclaimer: "Το Sanctus μπορεί να κάνει λάθη. Παρακαλούμε επαληθεύστε σημαντικές θεολογικές λεπτομέρειες με έναν ιερέα ή την Κατήχηση.",
    welcomeTitle: "Ειρήνη Υμίν",
    welcomeMessage: "Καλώς ήρθατε στο Sanctus Chat. Είμαι εδώ για να σας βοηθήσω με ερωτήσεις σχετικά με την καθολική πίστη, τη θεολογία και τις γραφές.",
    noHistory: "Δεν υπάρχει ιστορικό συνομιλίας ακόμη. Ξεκινήστε μια νέα συζήτηση.",
    deleteChatConfirm: "Είστε βέβαιοι ότι θέλετε να διαγράψετε αυτή τη συζήτηση;",
    clearHistory: "Εκκαθάριση Ιστορικού",
    clearHistoryConfirm: "Είστε βέβαιοι ότι θέλετε να διαγράψετε όλο το ιστορικό; Αυτή η ενέργεια δεν μπορεί να αναιρεθεί.",
    languageLabel: "Γλώσσα",
    suggestedQuestions: [
      { label: "Τι είναι η Χάρη;", query: "Εξηγήστε την καθολική κατανόηση της Χάρης και τα είδη της." },
      { label: "Άγιος της Ημέρας", query: "Ποιος είναι ο Άγιος της ημέρας σήμερα και για τι είναι γνωστός;" },
      { label: "Πώς να προσευχηθώ;", query: "Πώς να ξεκινήσω να προσεύχομαι το Ροδάριο; Παρακαλώ καθοδηγήστε με." },
      { label: "Πίστη & Λογική", query: "Πώς βλέπει η Καθολική Εκκλησία τη σχέση μεταξύ πίστης και επιστήμης;" },
    ]
  },
  he: {
    appTitle: "Sanctus Chat",
    appSubtitle: "בן לוויה קתולי AI",
    newChat: "שיחה חדשה",
    inputPlaceholder: "שאל שאלה על האמונה...",
    disclaimer: "Sanctus עלול לטעות. אנא אמת פרטים תיאולוגיים חשובים עם כומר או הקטכיזם.",
    welcomeTitle: "שלום עליכם",
    welcomeMessage: "ברוכים הבאים ל-Sanctus Chat. אני כאן כדי לסייע לכם בשאלות על האמונה הקתולית, תיאולוגיה וכתבי הקודש.",
    noHistory: "אין עדיין היסטוריית שיחות. התחל שיחה חדשה.",
    deleteChatConfirm: "האם אתה בטוח שברצונך למחוק שיחה זו?",
    clearHistory: "נקה היסטוריה",
    clearHistoryConfirm: "האם אתה בטוח שברצונך למחוק את כל ההיסטוריה? לא ניתן לבטל פעולה זו.",
    languageLabel: "שפה",
    suggestedQuestions: [
      { label: "מהו חסד?", query: "הסבר את ההבנה הקתולית של חסד ואת סוגיו." },
      { label: "קדוש היום", query: "מי הקדוש של היום ומה ייחודו?" },
      { label: "איך להתפלל?", query: "איך מתחילים להתפלל ברוזרי? אנא הנחה אותי." },
      { label: "אמונה ותבונה", query: "כיצד רואה הכנסייה הקתולית את היחס בין אמונה למדע?" },
    ]
  },
  ko: {
    appTitle: "Sanctus Chat",
    appSubtitle: "가톨릭 AI 도우미",
    newChat: "새 대화",
    inputPlaceholder: "신앙에 대해 질문하세요...",
    disclaimer: "Sanctus는 실수를 할 수 있습니다. 중요한 신학적 세부 사항은 사제나 교리서로 확인해 주세요.",
    welcomeTitle: "평화가 여러분과 함께",
    welcomeMessage: "Sanctus Chat에 오신 것을 환영합니다. 가톨릭 신앙, 신학, 성경에 관한 질문을 도와드리기 위해 여기 있습니다.",
    noHistory: "대화 기록이 없습니다. 시작하려면 새 채팅을 시작하세요.",
    deleteChatConfirm: "이 대화를 삭제하시겠습니까?",
    clearHistory: "기록 삭제",
    clearHistoryConfirm: "모든 대화 기록을 삭제하시겠습니까? 이 작업은 취소할 수 없습니다.",
    languageLabel: "언어",
    suggestedQuestions: [
      { label: "은총이란?", query: "가톨릭에서 말하는 은총과 그 종류에 대해 설명해 주세요." },
      { label: "오늘의 성인", query: "오늘의 성인은 누구이며 어떤 점으로 알려져 있나요?" },
      { label: "기도하는 법?", query: "묵주 기도를 어떻게 시작하나요? 안내해 주세요." },
      { label: "신앙과 이성", query: "가톨릭 교회는 신앙과 과학의 관계를 어떻게 보나요?" },
    ]
  },
  ja: {
    appTitle: "Sanctus Chat",
    appSubtitle: "カトリックAIコンパニオン",
    newChat: "新しい会話",
    inputPlaceholder: "信仰について質問してください...",
    disclaimer: "Sanctusは間違うことがあります。重要な神学的詳細は司祭や公教要理で確認してください。",
    welcomeTitle: "平安があなたと共に",
    welcomeMessage: "Sanctus Chatへようこそ。カトリックの信仰、神学、聖書に関する質問にお答えします。",
    noHistory: "会話の履歴はまだありません。新しいチャットを開始してください。",
    deleteChatConfirm: "この会話を削除してもよろしいですか？",
    clearHistory: "履歴を削除",
    clearHistoryConfirm: "すべての履歴を削除してもよろしいですか？この操作は取り消せません。",
    languageLabel: "言語",
    suggestedQuestions: [
      { label: "恩寵とは？", query: "カトリックにおける恩寵の理解とその種類を説明してください。" },
      { label: "今日の聖人", query: "今日の聖人は誰ですか？何で知られていますか？" },
      { label: "祈り方", query: "ロザリオの祈りをどのように始めればよいですか？教えてください。" },
      { label: "信仰と理性", query: "カトリック教会は信仰と科学の関係をどう見ていますか？" },
    ]
  },
  zh: {
    appTitle: "Sanctus Chat",
    appSubtitle: "天主教 AI 助手",
    newChat: "新对话",
    inputPlaceholder: "询问有关信仰的问题...",
    disclaimer: "Sanctus 可能会犯错。请向神父或通过教理问答核实重要的神学细节。",
    welcomeTitle: "愿平安与你们同在",
    welcomeMessage: "欢迎来到 Sanctus Chat。我在这里协助您解答有关天主教信仰、神学和圣经的问题。",
    noHistory: "尚无对话记录。开始新聊天。",
    deleteChatConfirm: "您确定要删除此对话吗？",
    clearHistory: "清除历史",
    clearHistoryConfirm: "您确定要删除所有历史记录吗？此操作无法撤销。",
    languageLabel: "语言",
    suggestedQuestions: [
      { label: "什么是恩宠？", query: "请解释天主教对恩宠的理解及其种类。" },
      { label: "今日圣人", query: "今天的圣人是谁？他/她因何闻名？" },
      { label: "如何祈祷？", query: "我该如何开始诵念玫瑰经？请指引我。" },
      { label: "信仰与理性", query: "天主教会如何看待信仰与科学之间的关系？" },
    ]
  },
};