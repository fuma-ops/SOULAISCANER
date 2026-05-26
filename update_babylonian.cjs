const fs = require('fs');

const path = './src/data/babylonianReadings.ts';
let content = fs.readFileSync(path, 'utf8');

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

let currentIndex = 0;

content = content.replace(/descAr:\s*".*?"/g, (match) => {
  const en = shockingLinesEn[currentIndex];
  const ar = shockingLinesAr[currentIndex];
  currentIndex++;
  return `${match},\n    shockingEn: "${en}",\n    shockingAr: "${ar}"`;
});

fs.writeFileSync(path, content);
