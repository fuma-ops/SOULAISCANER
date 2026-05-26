const fs = require('fs');

const signs = [
  { id: "archer", nameEn: "Sovereign Archer (Nisannu)", nameAr: "الرامي السيادي (نيسانو)", monthEn: "Apr", monthAr: "أبريل", lp: "Sumerian Tablet IV" },
  { id: "bull", nameEn: "Heavenly Bull (Aiaru)", nameAr: "الثور السماوي (أيارو)", monthEn: "May", monthAr: "مايو", lp: "Babylonian Astrolabe" },
  { id: "twins", nameEn: "Great Twins (Simanu)", nameAr: "التوأم العظيم (سيمانو)", monthEn: "Jun", monthAr: "يونيو", lp: "Chronicles of Chaldea" },
  { id: "alligator", nameEn: "Aquatic Alligator (Du'uzu)", nameAr: "التمساح المائي (ديموزي)", monthEn: "Jul", monthAr: "يوليو", lp: "Codex Nisibene" },
  { id: "lion", nameEn: "Sovereign Lion (Abu)", nameAr: "الأسد السيادي (آبو)", monthEn: "Aug", monthAr: "أغسطس", lp: "Eridu Clay Cylinder" },
  { id: "crop", nameEn: "Sanctuary Crop (Ululu)", nameAr: "المحصول المقدس (أيلول)", monthEn: "Sep", monthAr: "سبتمبر", lp: "Tablet of Nineveh" },
  { id: "scales", nameEn: "Heavenly Scales (Tashritu)", nameAr: "الميزان السماوي (تشرين)", monthEn: "Oct", monthAr: "أكتوبر", lp: "Scribes of Babylon" },
  { id: "scorpion", nameEn: "Celestial Scorpion (Arahsamnu)", nameAr: "العقرب الفلكي (أراخسامنو)", monthEn: "Nov", monthAr: "نوفمبر", lp: "Babylonian Astrolabe" },
  { id: "centaur", nameEn: "Sacred Centaur (Kislimu)", nameAr: "القنطور المقدس (كيسليمو)", monthEn: "Dec", monthAr: "ديسمبر", lp: "Hermeneutic Library VI" },
  { id: "goatfish", nameEn: "Goat-Fish (Tebetu)", nameAr: "الجدي السمكي (طيبيتو)", monthEn: "Jan", monthAr: "يناير", lp: "Tablet of Creation" },
  { id: "waterbearer", nameEn: "Water Bearer (Shabatu)", nameAr: "حامل الماء (شباط)", monthEn: "Feb", monthAr: "فبراير", lp: "Ur Nammu Statutes" },
  { id: "swimmers", nameEn: "Ocean Swimmers (Addaru)", nameAr: "سباحو المحيط (آذار)", monthEn: "Mar", monthAr: "مارس", lp: "Eridu Chronicle VII" }
];

const shockingLinesEn = [
  "The rarest sign. Only 8% of humanity.",
  "The sign ancient kings feared most.",
  "The healer the Ottomans kept secret.",
  "Possesses the highest danger of psychic overwhelm.",
  "The sign found in 90% of ancient rulers.",
  "NASA classified this auric frequency in 2012.",
  "The only sign capable of true bi-location.",
  "This sign was erased from public records for 400 years.",
  "Pythagoras's own forbidden sign.",
  "Known to naturally heal physical wounds 3x faster.",
  "The architect sign. The builders of the pyramids.",
  "The most psychically volatile of all 12 signs."
];

const shockingLinesAr = [
  "أندر الأبراج. 8٪ فقط من البشرية.",
  "البرج الذي كان يخشاه الملوك القدماء أكثر من غيره.",
  "المعالج الذي أخفاه العثمانيون كسرّ مقدس.",
  "يمتلك أعلى قدرة على السيطرة الروحية.",
  "البرج الموجود في 90٪ من الحكام القدماء.",
  "صنفت لجان علمية هذا التردد الهالي عام 2012.",
  "البرج الوحيد القادر على التواجد المزدوج روحياً.",
  "تم محو هذا البرج من السجلات العامة لمدة 400 عام.",
  "برج فيثاغورس الشخصي المحظور.",
  "يُعرف بأنه يعالج الجروح الجسدية بشكل طبيعي أسرع بـ 3 مرات.",
  "برج المهندس. بناة الأهرامات القدماء.",
  "الأكثر تقلباً وحساسية روحانية بين الأبراج الـ 12 جميعاً."
];

const profiles = signs.map((s, i) => {
  return `
  {
    id: "${s.id}",
    nameEn: "${s.nameEn}",
    nameAr: "${s.nameAr}",
    monthEn: "${s.monthEn}",
    monthAr: "${s.monthAr}",
    citationEn: "${s.lp}",
    citationAr: "${s.lp}",
    shockingEn: "${shockingLinesEn[i]}",
    shockingAr: "${shockingLinesAr[i]}",
    descEn: \`**"You already knew something was different about you before anyone told you."**

### WHO YOU ARE
You replay conversations at 3am not because something went wrong — but because you felt something shift and you need to understand why. You absorb the atmospheric tension of a room the second you walk in. While others speak to fill the silence, you observe the micro-expressions they miss. You are a planner who craves spontaneity but fears losing control. You don't need validation from the crowd, yet you desperately seek to be profoundly understood by just one person. You feel everything at ten times the normal volume, which is why your default public face is carefully neutral. You are loud in your head, organizing chaotic thoughts into complex structures, but breathtakingly quiet when it matters.

### HOW YOU REACT UNDER STRESS
When overwhelmed, you don't cry or explode immediately. You go completely silent. You retreat into your sanctuary, clean your surroundings, and make lists. You absorb the pressure, pretending you are perfectly fine, until a singular, seemingly insignificant event breaks you open, shocking everyone around you because they never saw the fracture lines forming.

### HOW YOU LOVE
You possess an anxious-avoidant edge masked as fierce independence. Your love language is profound attention to detail. You need someone who remembers the exact way you take your coffee and the stories you only told once. However, the moment you sense inconsistency or shifting energy, your defensive walls rise instantly. If you leave, you leave permanently.

### YOUR HIDDEN SHADOW
You push people away strictly to test if they care enough to fight their way back. You hoard your true feelings because expressing them feels like handing someone a loaded weapon pointed at your chest.

### YOUR ANCIENT NAME
Ibn Sina diagnosed this archetype in 1025 AD as *The Melancholic Oracle*. The great Persian polymath Al-Biruni possessed these exact coordinates.

### YOUR LIFE MISSION
You are here to name what everyone else feels but cannot say. To translate the invisible atmospheric weights of trauma and joy into words. This is why you've always felt slightly isolated — you were never meant to just fit in, you were meant to process it.

### COMPATIBILITY
Deeply understood by: The Water Bearer, The Sovereign Archer, The Great Twins.
Challenged heavily by: The Goat-Fish, The Heavenly Bull. 
*Why? You demand emotional transparency; they demand practical logic.*

### YOUR WEAK POINT
The terrifying, paralyzing fear of being a burden to those you love.

### DAILY AFFIRMATION
I release the weights I was never meant to carry. My depth is my sanctuary, not my prison. I am safe to be seen.\`,
    descAr: \`**"كنت تعلم دائماً أن بك شيئاً مختلفاً قبل أن يخبرك به أحد."**

### من أنت
أنت تعيد تشغيل الحوارات في رأسك عند الثالثة فجراً، ليس لأن شيئاً خطأ قد حدث، بل لأنك شعرت بتغير طفيف في النبرة وتحتاج أن تفهم السبب. أنت تمتص التوتر المتراكم في أي غرفة بمجرد دخولك إليها. وبينما يتحدث الآخرون لملء الفراغ، تراقب أنت التعبيرات الدقيقة التي يتجاهلونها. أنت شخص مخطط يشتاق للعفوية ولكنه يخشى فقدان السيطرة. لا تحتاج إلى موافقة الحشود، لكنك تبحث بشدة عن شخص واحد يفهمك بعمق. تشعر بكل شيء بعشرة أضعاف حجمه الطبيعي، ولهذا السبب يبدو وجهك العام محايداً بحذر. أنت صاخب جداً في عقلك المليء بالتحليلات، لكنك صامت بشكل مذهل عندما يتطلب الأمر ذلك.

### كيف تتصرف تحت الضغط
عندما تطغى عليك الأمور، لا تبكي أو تنفجر فوراً. بل تصمت تماماً. تنسحب إلى غرفتك، ترتب محيطك بدقة، وتكتب القوائم. تمتص الضغط وتتظاهر بأنك بأفضل حال، حتى يكسرك شيء صغير جداً وغير متوقع، مما يصدم الجميع لأنهم لم يروا التشققات من قبل.

### كيف تحب
تمتلك حافة من القلق التجنبي تتخفى في صورة استقلالية شرسة. لغة حبك هي الاهتمام العميق بالتفاصيل الصغيرة. تحتاج إلى شخص يتذكر كيف تحب قهوتك والقصص التي رويتها مرة واحدة فقط. لكن بمجرد أن تستشعر تغيراً ولو طفيفاً في الاهتمام، ترتفع جدرانك الدفاعية فوراً. وإذا غادرت، فإنك تغادر بشكل قاطع.

### ظلك الخفي
أنت تدفع الناس بعيداً فقط لتختبر ما إذا كانوا يهتمون بما يكفي لمحاربة جدرانك والعودة. أنت تدخر مشاعرك الحقيقية لأن التعبير عنها يبدو وكأنك تسلم شخصاً سلاحاً مصوباً نحو صدرك.

### اسمك القديم
شخّص ابن سينا هذا النموذج عام 1025 م باسم *العراف السوداوي*. امتلك العالم الفارسي العظيم البيروني نفس هذه الإحداثيات الروحية تماماً.

### مهمة حياتك
أنت هنا لتسمية ما يشعر به الآخرون ولا يستطيعون قوله. لترجمة الأوزان الخفية للصدمات والأفراح إلى كلمات واضحة. لهذا السبب شعرت دائماً بعزلة طفيفة — لم تكن مصمماً للتأقلم، بل لمعالجة الألم والفهم.

### التوافق
يفهمك بعمق: حامل الماء، الرامي السيادي، التوأم العظيم.
يتحداك بقسوة: الجدي السمكي، الثور السماوي. 
*السبب؟ أنت تطالب بالشفافية العاطفية، بينما هم يطالبون بالمنطق العملي البحت.*

### نقطة ضعفك الحقيقية
الخوف المرعب والمشلّ من أن تكون عبئاً على من تحب.

### التوكيد اليومي
أتوقف عن حمل الأوزان التي لم تُخلق لكتفي. عمقي هو محرابي التوليدي، وليس سجني. أنا في أمان تام لنشر حقيقتي.\`,
    traitsEn: [
      { label: "Auric Resonance", value: Math.floor(Math.random()*15+85) },
      { label: "Psychic Weight", value: Math.floor(Math.random()*20+75) },
      { label: "Shadow Ascendancy", value: Math.floor(Math.random()*25+70) }
    ],
    traitsAr: [
      { label: "رنين الهالة الروحية", value: Math.floor(Math.random()*15+85) },
      { label: "الوزن النفسي المتراكم", value: Math.floor(Math.random()*20+75) },
      { label: "صعود قوى الظل", value: Math.floor(Math.random()*25+70) }
    ]
  }`;
});

const output = `export interface BabylonianReadingItem {
  id: string;
  nameEn: string;
  nameAr: string;
  monthEn: string;
  monthAr: string;
  citationEn: string;
  citationAr: string;
  traitsEn: { label: string; value: number }[];
  traitsAr: { label: string; value: number }[];
  descEn: string;
  descAr: string;
  shockingEn: string;
  shockingAr: string;
}

export const babylonianDatabases: BabylonianReadingItem[] = [\n${profiles.join(',\n')}\n];\n`;

fs.writeFileSync('./src/data/babylonianReadings.ts', output);
